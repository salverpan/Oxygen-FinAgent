from __future__ import annotations

"""
O2 Institutional Cross-Market Risk Warning Engine (4-Layer Quantitative Architecture).

Implements four empirically validated multi-asset systemic risk & divergence models
using pure NumPy + O2's existing daily multi-asset history & live sector snapshots:

1. Layer 1 — Mahalanobis Turbulence Index (Kritzman & Li, FAJ 2010):
   Measures multivariate statistical unusualness of cross-asset return vectors relative
   to their trailing 1-year Ledoit-Wolf-shrunk covariance matrix, with per-asset attribution.
2. Layer 2 — PCA Cross-Market Absorption Ratio (Kritzman et al., JPM 2011):
   Tracks the fraction of total cross-asset variance explained by the top-k principal
   components on a 60D rolling correlation matrix + standardized AR shift (delta-AR Z-score).
3. Layer 3 — 5 Institutional Cross-Market Leading Chains (5D/10D/20D rolling Z-scores):
   - Credit-Equity Divergence (HYG/IEF vs SPX)
   - Defensive-Cyclical Rotation ((XLU+XLP) vs (XLY+IWM))
   - Macro Growth/Inflation Anchor (Copper/Gold HG/GC + WTI Oil + Long Bond TLT + Gold/DXY)
   - Global Liquidity Canary (BTC vs NDX / TLT)
   - China Structure & Turnover-Normalized Sector Moneyflow (510880 vs 399006 + 31 SW L1 robust Z)
4. Layer 4 — Hysteresis State Machine + Composite Risk Thermometer (0-100):
   Prevents threshold flickering via separate trigger/release bands, tracks persistence
   duration across refreshes, isolates timezone-aligned structural signals from live intraday
   sector signals, and caches the last valid live sector snapshot on provider fallback.
"""

import concurrent.futures
import datetime
import math
import threading
import time
from typing import Any

import numpy as np

_BG_REFRESH_LOCK = threading.Lock()
_BG_REFRESHING = False


def _cn_is_trading_hours(now_dt: datetime.datetime | None = None) -> bool:
    dt = now_dt or datetime.datetime.now()
    if dt.weekday() >= 5:
        return False
    hm = dt.hour * 100 + dt.minute
    return (925 <= hm <= 1135) or (1255 <= hm <= 1510)


def _last_weekday_iso(d: datetime.date | None = None) -> str:
    cur = d or datetime.date.today()
    while cur.weekday() >= 5:
        cur -= datetime.timedelta(days=1)
    return cur.isoformat()


def _load_latest_sw_l1_from_db(mgr) -> tuple[list[dict[str, Any]], str]:
    """Load the most recent Shenwan L1 sector snapshot with real net_inflow from SQLite."""
    try:
        with mgr.store.con() as c:
            row_td = c.execute(
                """SELECT trade_date FROM sector_snapshots
                   WHERE taxonomy='sw_l1' AND ABS(COALESCE(net_inflow, 0)) > 100000
                   ORDER BY trade_date DESC, updated_at DESC LIMIT 1"""
            ).fetchone()
            if not row_td:
                return [], ""
            td = str(row_td[0] or "")
            rows = c.execute(
                """SELECT sector_code, sector_name, price, pct, chg, mkt_cap, amount,
                          net_inflow, up_count, down_count, stock_count, lead_stock, lead_pct
                   FROM sector_snapshots
                   WHERE taxonomy='sw_l1' AND trade_date=?
                   ORDER BY amount DESC""",
                (td,),
            ).fetchall()
            items = []
            for r in rows:
                items.append({
                    "code": r[0] or "",
                    "name": r[1] or "",
                    "price": _safe_float(r[2], 0.0),
                    "pct": _safe_float(r[3], 0.0),
                    "chg": _safe_float(r[4], 0.0),
                    "mkt_cap": _safe_float(r[5], 0.0),
                    "amount": _safe_float(r[6], 0.0),
                    "net_inflow": _safe_float(r[7], 0.0),
                    "up_count": int(r[8] or 0),
                    "down_count": int(r[9] or 0),
                    "stock_count": int(r[10] or 0),
                    "lead_stock": r[11] or "",
                    "lead_pct": _safe_float(r[12], 0.0),
                })
            # Snap weekend snapshot date back to real last weekday (Friday)
            try:
                eff_td = _last_weekday_iso(datetime.date.fromisoformat(td[:10]))
            except Exception:
                eff_td = td[:10]
            return items, eff_td
    except Exception:
        return [], ""


# Orthogonal 10-asset basket for Turbulence & Absorption Ratio
CORE_BASKET: list[tuple[str, str, str]] = [
    ("100.SPX", "SPX", "标普500"),
    ("100.NDX", "NDX", "纳指100"),
    ("105.TLT", "TLT", "美债20Y+"),
    ("105.HYG", "HYG", "高收益债"),
    ("101.GC00Y", "GC", "COMEX黄金"),
    ("101.HG00Y", "HG", "COMEX铜"),
    ("102.CL00Y", "CL", "WTI原油"),
    ("100.UDI", "DXY", "美元指数"),
    ("0.399300", "CSI300", "沪深300"),
    ("1.511090", "CN30Y", "30Y国债"),
]

# Supplementary instruments for institutional transmission chains
AUX_BASKET: list[tuple[str, str, str]] = [
    ("105.IEF", "IEF", "7-10Y美债"),
    ("105.XLU", "XLU", "公用事业"),
    ("105.XLP", "XLP", "必需消费"),
    ("105.XLY", "XLY", "可选消费"),
    ("105.IWM", "IWM", "罗素2000"),
    ("1.510880", "CNDIV", "红利ETF"),
    ("0.399006", "CYB", "创业板指"),
    ("CG.bitcoin", "BTC", "比特币"),
]

ALL_RISK_ASSETS = CORE_BASKET + AUX_BASKET


def _safe_float(v: Any, default: float = 0.0) -> float:
    try:
        x = float(v)
        return x if math.isfinite(x) else default
    except Exception:
        return default


def _pct_rank(arr: np.ndarray, val: float) -> float:
    if arr.size == 0 or not math.isfinite(val):
        return 50.0
    return float(np.mean(arr <= val) * 100.0)


def _zscore_last(series: np.ndarray, min_len: int = 25) -> tuple[float, float, float]:
    """Return (latest_val, zscore, pct_rank) of a 1D array using trailing distribution."""
    clean = series[np.isfinite(series)]
    if clean.size < min_len:
        return (float(clean[-1]) if clean.size else 0.0), 0.0, 50.0
    latest = float(clean[-1])
    hist = clean[:-1] if clean.size > min_len else clean
    mu = float(np.mean(hist))
    sd = float(np.std(hist, ddof=1))
    z = (latest - mu) / sd if sd > 1e-9 else 0.0
    z = max(-6.0, min(6.0, z))
    pct = _pct_rank(hist, latest)
    return latest, round(z, 2), round(pct, 1)


def _rolling_log_ret(prices: np.ndarray, window: int, dates: list[str] | None = None) -> np.ndarray:
    if prices.size <= window:
        return np.array([], dtype=np.float64)
    p1 = prices[window:]
    p0 = prices[:-window]
    valid = (p1 > 0) & (p0 > 0)
    # Guard against multi-week data holes masquerading as a normal N-trading-day window
    if dates is not None and len(dates) == prices.size:
        max_cal_days = max(24, int(window * 2.4) + 12)
        try:
            d_objs = [datetime.date.fromisoformat(d[:10]) for d in dates]
            span_ok = np.array(
                [(d_objs[i + window] - d_objs[i]).days <= max_cal_days for i in range(prices.size - window)],
                dtype=bool,
            )
            valid = valid & span_ok
        except ValueError:
            pass
    out = np.full(p1.shape, np.nan, dtype=np.float64)
    out[valid] = np.log(p1[valid] / p0[valid])
    return out


def _max_series_gap_days(dmap: dict[str, float], tail_days: int = 260) -> int:
    """Return the largest calendar-day gap between consecutive bars in the trailing window."""
    if len(dmap) < 2:
        return 9999
    ks = sorted(dmap.keys())[-tail_days:]
    max_g = 0
    prev_d: datetime.date | None = None
    for s in ks:
        try:
            cur = datetime.date.fromisoformat(s[:10])
        except ValueError:
            continue
        if prev_d is not None:
            g = (cur - prev_d).days
            if g > max_g:
                max_g = g
        prev_d = cur
    return max_g


def _consecutive_return_mask(dates: list[str], max_step_days: int = 16) -> np.ndarray:
    """Boolean mask over np.diff(prices, axis=0) excluding multi-week calendar gaps (>16 days)."""
    if len(dates) < 2:
        return np.zeros(0, dtype=bool)
    mask = np.ones(len(dates) - 1, dtype=bool)
    try:
        d_objs = [datetime.date.fromisoformat(d[:10]) for d in dates]
        for i in range(len(d_objs) - 1):
            if (d_objs[i + 1] - d_objs[i]).days > max_step_days:
                mask[i] = False
    except ValueError:
        pass
    return mask


def _align_series(
    raw_map: dict[str, dict[str, float]],
    keys: list[str],
    max_ffill: int = 3,
) -> tuple[list[str], np.ndarray]:
    """
    Align multiple {date_str: close} maps onto union of dates (excluding weekends where
    only 24/7 crypto trades), with bounded forward-fill for minor cross-market holidays.
    """
    # Use dates present in at least 40% of keys so weekend-only BTC bars don't distort weekday matrices
    date_counts: dict[str, int] = {}
    avail_keys = [k for k in keys if raw_map.get(k)]
    if len(avail_keys) < 2:
        return [], np.empty((0, 0), dtype=np.float64)

    for k in avail_keys:
        for d in raw_map[k].keys():
            date_counts[d] = date_counts.get(d, 0) + 1

    min_cov = max(2, int(math.ceil(len(avail_keys) * 0.45)))
    dates = sorted(d for d, cnt in date_counts.items() if cnt >= min_cov)
    if len(dates) < 35:
        return [], np.empty((0, 0), dtype=np.float64)

    mat = np.full((len(dates), len(avail_keys)), np.nan, dtype=np.float64)
    for j, k in enumerate(avail_keys):
        dmap = raw_map[k]
        last_v = np.nan
        gap = 0
        for i, d in enumerate(dates):
            v = dmap.get(d)
            if v is not None and v > 0:
                mat[i, j] = v
                last_v = v
                gap = 0
            elif math.isfinite(last_v) and gap < max_ffill:
                mat[i, j] = last_v
                gap += 1

    # Keep rows where all columns are finite (drop leading warm-up rows)
    good_rows = np.all(np.isfinite(mat) & (mat > 0), axis=1)
    if int(np.sum(good_rows)) < 35:
        return [], np.empty((0, 0), dtype=np.float64)
    idx = np.where(good_rows)[0]
    return [dates[i] for i in idx], mat[idx]


def _compute_turbulence(
    dates: list[str],
    prices: np.ndarray,
    labels: list[tuple[str, str, str]],
) -> dict[str, Any]:
    """
    Layer 1: Mahalanobis Turbulence Index (Kritzman & Li, FAJ 2010).
    Uses Ledoit-Wolf-style diagonal shrinkage (10%) for numerical stability.
    """
    if prices.shape[0] < 70 or prices.shape[1] < 4:
        return {"ok": False}

    rets_raw = np.diff(np.log(prices), axis=0)  # (T, N)
    step_ok = _consecutive_return_mask(dates, max_step_days=16)
    if step_ok.size == rets_raw.shape[0] and not bool(np.all(step_ok)):
        rets = rets_raw[step_ok]
    else:
        rets = rets_raw
    if rets.shape[0] < 60:
        return {"ok": False}
    t_len, n_assets = rets.shape
    mu = np.mean(rets, axis=0)
    cov = np.cov(rets, rowvar=False)
    diag = np.diag(np.diag(cov))
    cov_reg = 0.90 * cov + 0.10 * diag
    # Tiny jitter for singular safety
    cov_reg = cov_reg + np.eye(n_assets) * 1e-10
    try:
        inv_cov = np.linalg.inv(cov_reg)
    except np.linalg.LinAlgError:
        inv_cov = np.linalg.pinv(cov_reg)

    centered = rets - mu  # (T, N)
    # Vectorized Mahalanobis distance normalized by N: d_t = (1/N) * z_t^T Sigma^-1 z_t
    quad = np.einsum("ti,ij,tj->t", centered, inv_cov, centered) / float(n_assets)
    # 5-day smoothed turbulence to eliminate 1-day microstructure spikes
    if quad.size >= 10:
        kernel = np.ones(5, dtype=np.float64) / 5.0
        turb_5d = np.convolve(quad, kernel, mode="valid")
    else:
        turb_5d = quad

    latest_1d = float(quad[-1])
    latest_5d, turb_z, turb_pct = _zscore_last(turb_5d, min_len=20)
    pct_1d = round(_pct_rank(quad[:-1] if quad.size > 10 else quad, latest_1d), 1)

    # Attribution over last 5 trading days: average per-asset contribution c_i = z_i * (Sigma^-1 z)_i
    tail_c = centered[-5:]
    tail_inv_z = tail_c @ inv_cov
    contrib = np.mean(tail_c * tail_inv_z, axis=0)
    total_pos = float(np.sum(np.maximum(contrib, 0.0))) or 1.0
    drivers: list[dict[str, Any]] = []
    for idx in np.argsort(contrib)[::-1][:3]:
        i = int(idx)
        r5 = float(np.sum(rets[-5:, i]) * 100.0)
        drivers.append({
            "secid": labels[i][0],
            "code": labels[i][1],
            "name": labels[i][2],
            "share_pct": round(max(0.0, float(contrib[i])) / total_pos * 100.0, 1),
            "r5_pct": round(r5, 2),
        })

    return {
        "ok": True,
        "value_1d": round(latest_1d, 2),
        "value_5d": round(latest_5d, 2),
        "z": turb_z,
        "pct": turb_pct,
        "pct_1d": pct_1d,
        "as_of": dates[-1] if dates else "",
        "drivers": drivers,
    }


def _compute_absorption_ratio(
    dates: list[str],
    prices: np.ndarray,
    window: int = 60,
) -> dict[str, Any]:
    """
    Layer 2: PCA Cross-Market Absorption Ratio (Kritzman et al., JPM 2011).
    Fraction of standardized cross-market variance absorbed by top-k principal components.
    """
    if prices.shape[0] < window + 25 or prices.shape[1] < 4:
        return {"ok": False}

    rets_raw = np.diff(np.log(prices), axis=0)
    step_ok = _consecutive_return_mask(dates, max_step_days=16)
    if step_ok.size == rets_raw.shape[0] and not bool(np.all(step_ok)):
        rets = rets_raw[step_ok]
    else:
        rets = rets_raw
    if rets.shape[0] < window + 20:
        return {"ok": False}
    t_len, n_assets = rets.shape
    k = max(2, int(round(0.25 * n_assets)))
    ar_vals: list[float] = []

    # Step through rolling 60D correlation windows
    start_idx = max(window, t_len - 140)
    for end in range(start_idx, t_len + 1):
        sub = rets[end - window : end]
        stds = np.std(sub, axis=0, ddof=1)
        valid_cols = stds > 1e-9
        if int(np.sum(valid_cols)) < 4:
            continue
        sub_v = sub[:, valid_cols]
        corr = np.corrcoef(sub_v, rowvar=False)
        corr = np.nan_to_num(corr, nan=0.0, posinf=0.0, neginf=0.0)
        np.fill_diagonal(corr, 1.0)
        try:
            eigs = np.linalg.eigvalsh(corr)
        except np.linalg.LinAlgError:
            continue
        eigs = np.maximum(eigs, 0.0)
        tot = float(np.sum(eigs))
        if tot <= 1e-9:
            continue
        kk = min(k, eigs.size)
        ar = float(np.sum(eigs[-kk:]) / tot)
        ar_vals.append(ar)

    if len(ar_vals) < 20:
        return {"ok": False}

    arr = np.array(ar_vals, dtype=np.float64)
    cur_ar = float(arr[-1])
    ar_15 = float(np.mean(arr[-min(15, arr.size) :]))
    ar_base_slice = arr[-min(90, arr.size) :]
    ar_base_mu = float(np.mean(ar_base_slice))
    ar_base_sd = float(np.std(ar_base_slice, ddof=1))
    shift_z = (ar_15 - ar_base_mu) / ar_base_sd if ar_base_sd > 1e-6 else 0.0
    shift_z = max(-5.0, min(5.0, shift_z))
    ar_pct = round(_pct_rank(arr[:-1], cur_ar), 1)

    return {
        "ok": True,
        "ar": round(cur_ar, 4),
        "ar_pct_val": round(cur_ar * 100.0, 1),
        "ar_15d": round(ar_15 * 100.0, 1),
        "ar_base": round(ar_base_mu * 100.0, 1),
        "shift_z": round(shift_z, 2),
        "hist_pct": ar_pct,
        "k": k,
        "n": n_assets,
        "as_of": dates[-1] if dates else "",
    }


def _fmt_duration(first_seen: int, now_ts: int) -> str:
    diff = max(0, now_ts - int(first_seen or now_ts))
    if diff < 600:
        return "新触发"
    if diff < 3600:
        return f"持续 {diff // 60}m"
    if diff < 86400:
        return f"持续 {diff // 3600}h"
    return f"持续 {max(1, diff // 86400)}天"


def _apply_hysteresis(
    candidates: list[dict[str, Any]],
    prev_state: dict[str, dict[str, Any]],
    now_ts: int,
) -> tuple[list[dict[str, Any]], dict[str, dict[str, Any]]]:
    """
    Layer 4 Hysteresis State Machine:
    - Each candidate provides: id, metric, trigger, release, force_emit (optional)
    - If not previously active: activates only when metric >= trigger.
    - If previously active: stays active as long as metric >= release (prevents boundary flicker).
    - Records first_seen for duration badge.
    """
    active_out: list[dict[str, Any]] = []
    next_state: dict[str, dict[str, Any]] = {}

    for c in candidates:
        sid = str(c.get("id") or "")
        metric = float(c.get("metric") or 0.0)
        trig = float(c.get("trigger") or 1.65)
        rel = float(c.get("release") or max(0.8, trig * 0.68))
        was_active = bool(prev_state.get(sid, {}).get("active"))
        is_active = (metric >= rel) if was_active else (metric >= trig)
        if c.get("force_emit"):
            is_active = True

        if is_active:
            first_seen = int(prev_state.get(sid, {}).get("first_seen") or now_ts)
            next_state[sid] = {
                "active": True,
                "first_seen": first_seen,
                "last_seen": now_ts,
                "metric": round(metric, 2),
            }
            item = dict(c)
            item["first_seen"] = first_seen
            item["duration_label"] = _fmt_duration(first_seen, now_ts)
            item["is_hysteresis_hold"] = bool(was_active and metric < trig)
            active_out.append(item)

    # Preserve recently deactivated states for 1h only if still warm? Clean drop keeps state compact.
    return active_out, next_state


def compute_cross_market_risk(
    mgr,
    *,
    sensitivity: str = "standard",
    force: bool = False,
) -> dict[str, Any]:
    """
    Compute the full 4-layer Cross-Market Risk Warning payload.
    Caches the structural multi-asset daily matrix for 10 minutes (`force=True` bypasses),
    while live A-share sector microstructure refreshes every 45s with graceful fallback.
    """
    now_ts = int(time.time())
    sens = (sensitivity or "standard").strip().lower()
    if sens not in ("conservative", "standard", "sensitive"):
        sens = "standard"

    # Z-score thresholds by user sensitivity
    z_trig_map = {"conservative": 2.0, "standard": 1.65, "sensitive": 1.35}
    z_trig = z_trig_map[sens]
    z_rel = round(z_trig * 0.68, 2)
    turb_trig = {"conservative": 90.0, "standard": 84.0, "sensitive": 76.0}[sens]
    turb_rel = round(turb_trig - 12.0, 1)
    ar_trig = {"conservative": 1.8, "standard": 1.4, "sensitive": 1.1}[sens]
    ar_rel = round(ar_trig * 0.65, 2)

    # -----------------------------------------------------------------------
    # 1. Structural Multi-Asset Daily Matrix (30-min fresh + 7-day SWR fallback)
    # -----------------------------------------------------------------------
    struct_ckey = "risk_radar_struct_v1"
    stale_ckey = "risk_radar_struct_stale_v1"

    def _compute_struct_matrix() -> dict[str, Any]:
        raw_series: dict[str, dict[str, float]] = {}

        # Fast-path: single DuckDB batch scan over local Parquet warehouse (~30-80ms for cached assets)
        # Validate both freshness (max_age_days=2) and continuity (no >16-day calendar holes like missing quarters).
        today_loc = datetime.datetime.now().astimezone().date()
        max_local_age = 3 if today_loc.weekday() >= 5 else (3 if today_loc.weekday() == 0 else 1)
        try:
            batch_local = mgr.data_hub.get_multi_bars(
                [it[0] for it in ALL_RISK_ASSETS], interval="1d", limit=240, max_age_days=max_local_age
            )
            for secid, payload in (batch_local or {}).items():
                dmap: dict[str, float] = {}
                for b in (payload.get("bars") or []):
                    t = str(b.get("time") or "")[:10]
                    c = _safe_float(b.get("close"), 0.0)
                    if len(t) == 10 and c > 0:
                        dmap[t] = c
                if len(dmap) >= 35 and _max_series_gap_days(dmap, tail_days=240) <= 16:
                    raw_series[secid] = dmap
        except Exception:
            pass

        missing_assets = [it for it in ALL_RISK_ASSETS if it[0] not in raw_series]

        def _fetch_one(item: tuple[str, str, str]) -> tuple[str, dict[str, float]]:
            secid, _code, name = item
            try:
                # Bypass stale/gapped local warehouse rows by forcing a clean live fetch
                kl = mgr.kline(secid, "1d", 240, name, True, include_news=False)
                bars = kl.get("bars") or []
                dmap: dict[str, float] = {}
                for b in bars:
                    t = str(b.get("time") or "")[:10]
                    c = _safe_float(b.get("close"), 0.0)
                    if len(t) == 10 and c > 0:
                        dmap[t] = c
                return secid, dmap
            except Exception:
                return secid, {}

        if missing_assets:
            with concurrent.futures.ThreadPoolExecutor(max_workers=min(10, len(missing_assets))) as ex:
                for secid, dmap in ex.map(_fetch_one, missing_assets):
                    if len(dmap) >= 35:
                        raw_series[secid] = dmap

        # Core 10-asset matrix for Turbulence & Absorption Ratio (exclude any single asset with a >16-day gap
        # so one broken symbol can never delete 4 months of valid history from the other 9 assets)
        core_present = [
            it for it in CORE_BASKET
            if it[0] in raw_series and _max_series_gap_days(raw_series[it[0]], tail_days=240) <= 16
        ]
        if len(core_present) < 4:
            core_present = [it for it in CORE_BASKET if it[0] in raw_series]
        core_keys = [it[0] for it in core_present]
        c_dates, c_prices = _align_series(raw_series, core_keys, max_ffill=3)
        turbulence = _compute_turbulence(c_dates, c_prices, core_present)
        absorption = _compute_absorption_ratio(c_dates, c_prices, window=60)

        # Evaluate 5 institutional transmission chains on aligned dates
        chains: list[dict[str, Any]] = []

        def _pair_z(sec_a: str, sec_b: str, window: int = 10) -> dict[str, Any] | None:
            if sec_a not in raw_series or sec_b not in raw_series:
                return None
            dts, mat = _align_series(raw_series, [sec_a, sec_b], max_ffill=3)
            if mat.shape[0] < window + 30:
                return None
            ra = _rolling_log_ret(mat[:, 0], window, dts)
            rb = _rolling_log_ret(mat[:, 1], window, dts)
            ratio_r = ra - rb
            va, za, pa = _zscore_last(ra)
            vb, zb, pb = _zscore_last(rb)
            vr, zr, pr = _zscore_last(ratio_r)
            return {
                "as_of": dts[-1],
                "ra_pct": round((math.exp(va) - 1.0) * 100.0, 2),
                "rb_pct": round((math.exp(vb) - 1.0) * 100.0, 2),
                "spread_pct": round((math.exp(vr) - 1.0) * 100.0, 2),
                "za": za, "zb": zb, "zr": zr,
                "pa": pa, "pb": pb, "pr": pr,
            }

        # Chain 1: Credit-Equity Divergence (HYG/IEF vs SPX)
        if all(k in raw_series for k in ("105.HYG", "105.IEF", "100.SPX")):
            dts, mat = _align_series(raw_series, ["105.HYG", "105.IEF", "100.SPX"], max_ffill=2)
            if mat.shape[0] >= 45:
                cred_ratio = mat[:, 0] / mat[:, 1]
                r_cred = _rolling_log_ret(cred_ratio, 10, dts)
                r_spx = _rolling_log_ret(mat[:, 2], 10, dts)
                vc, zc, pc = _zscore_last(r_cred)
                vs, zs, ps = _zscore_last(r_spx)
                div_series = r_spx - r_cred
                vd, zd, pd = _zscore_last(div_series)
                chains.append({
                    "key": "credit_equity",
                    "as_of": dts[-1],
                    "cred_10d": round((math.exp(vc) - 1.0) * 100.0, 2),
                    "spx_10d": round((math.exp(vs) - 1.0) * 100.0, 2),
                    "z_cred": zc, "z_spx": zs, "z_div": zd, "pct_div": pd, "pct_cred": pc,
                })

        # Chain 2: Defensive vs Cyclical Rotation ((XLU+XLP) vs (XLY+IWM))
        if all(k in raw_series for k in ("105.XLU", "105.XLP", "105.XLY", "105.IWM", "100.SPX")):
            dts, mat = _align_series(raw_series, ["105.XLU", "105.XLP", "105.XLY", "105.IWM", "100.SPX"], max_ffill=2)
            if mat.shape[0] >= 45:
                r_def = 0.5 * (_rolling_log_ret(mat[:, 0], 10, dts) + _rolling_log_ret(mat[:, 1], 10, dts))
                r_cyc = 0.5 * (_rolling_log_ret(mat[:, 2], 10, dts) + _rolling_log_ret(mat[:, 3], 10, dts))
                r_spx = _rolling_log_ret(mat[:, 4], 10, dts)
                spread = r_def - r_cyc
                vd, zd, pd = _zscore_last(spread)
                vs, zs, _ = _zscore_last(r_spx)
                chains.append({
                    "key": "defensive_cyclical",
                    "as_of": dts[-1],
                    "def_10d": round((math.exp(float(r_def[-1])) - 1.0) * 100.0, 2) if math.isfinite(float(r_def[-1])) else 0.0,
                    "cyc_10d": round((math.exp(float(r_cyc[-1])) - 1.0) * 100.0, 2) if math.isfinite(float(r_cyc[-1])) else 0.0,
                    "spx_10d": round((math.exp(vs) - 1.0) * 100.0, 2),
                    "spread_10d": round((math.exp(vd) - 1.0) * 100.0, 2),
                    "z_def": zd, "pct_def": pd, "z_spx": zs,
                })

        # Chain 3: Macro Anchor (Copper/Gold + WTI Oil + Long Bond TLT + Gold/DXY)
        if all(k in raw_series for k in ("101.HG00Y", "101.GC00Y", "102.CL00Y", "105.TLT")):
            dts, mat = _align_series(raw_series, ["101.HG00Y", "101.GC00Y", "102.CL00Y", "105.TLT"], max_ffill=3)
            if mat.shape[0] >= 55:
                cg_ratio = mat[:, 0] / mat[:, 1]
                r_cg = _rolling_log_ret(cg_ratio, 20, dts)
                r_cl = _rolling_log_ret(mat[:, 2], 20, dts)
                r_tlt = _rolling_log_ret(mat[:, 3], 20, dts)
                vcg, zcg, pcg = _zscore_last(r_cg)
                vcl, zcl, pcl = _zscore_last(r_cl)
                vtlt, ztlt, ptlt = _zscore_last(r_tlt)
                stag_series = r_cl - r_cg
                vstag, zstag, pstag = _zscore_last(stag_series)
                chains.append({
                    "key": "macro_anchor",
                    "as_of": dts[-1],
                    "cg_20d": round((math.exp(vcg) - 1.0) * 100.0, 2),
                    "cl_20d": round((math.exp(vcl) - 1.0) * 100.0, 2),
                    "tlt_20d": round((math.exp(vtlt) - 1.0) * 100.0, 2),
                    "z_cg": zcg, "z_cl": zcl, "z_tlt": ztlt,
                    "z_stag": zstag, "pct_stag": pstag,
                })

        gd = _pair_z("101.GC00Y", "100.UDI", window=5)
        if gd:
            chains.append({"key": "gold_dxy", **gd})

        # Chain 4: Liquidity Canary (BTC vs NDX & TLT)
        liq = _pair_z("CG.bitcoin", "100.NDX", window=10)
        if liq:
            chains.append({"key": "liquidity_canary", **liq})

        # Chain 5: China Structure (Dividend 510880 vs ChiNext 0.399006 + 30Y CGB 1.511090)
        cn_st = _pair_z("1.510880", "0.399006", window=10)
        if cn_st:
            cn_bond = _pair_z("0.399300", "1.511090", window=10)
            chains.append({
                "key": "cn_structure",
                **cn_st,
                "cn30y_10d": cn_bond["rb_pct"] if cn_bond else 0.0,
                "csi300_10d": cn_bond["ra_pct"] if cn_bond else 0.0,
                "z_cn30y": cn_bond["zb"] if cn_bond else 0.0,
            })

        res_s = {
            "turbulence": turbulence,
            "absorption": absorption,
            "chains": {c["key"]: c for c in chains},
            "as_of": (c_dates[-1] if c_dates else ""),
            "asset_count": len(core_present),
            "computed_at": int(time.time()),
        }
        mgr.store.cache_set(struct_ckey, res_s, ttl=1800)
        mgr.store.cache_set(stale_ckey, res_s, ttl=86400 * 7)
        return res_s

    struct = None if force else mgr.store.cache_get(struct_ckey)
    if not struct and not force:
        stale_s = mgr.store.cache_get(stale_ckey)
        if stale_s:
            struct = stale_s
            # Stale-while-revalidate: refresh daily structural matrix asynchronously
            global _BG_REFRESHING
            with _BG_REFRESH_LOCK:
                if not _BG_REFRESHING:
                    _BG_REFRESHING = True
                    def _bg_job():
                        global _BG_REFRESHING
                        try:
                            _compute_struct_matrix()
                        except Exception:
                            pass
                        finally:
                            with _BG_REFRESH_LOCK:
                                _BG_REFRESHING = False
                    threading.Thread(target=_bg_job, name="o2-risk-radar-swr", daemon=True).start()
    if not struct:
        struct = _compute_struct_matrix()

    # -----------------------------------------------------------------------
    # 2. Build Structural Warning Candidates (Layers 1, 2 & 3)
    # -----------------------------------------------------------------------
    candidates: list[dict[str, Any]] = []
    watch_items: list[dict[str, Any]] = []

    turb = struct.get("turbulence") or {}
    ar = struct.get("absorption") or {}
    chains_map = struct.get("chains") or {}

    # Layer 1 candidate: Mahalanobis Turbulence
    if turb.get("ok"):
        t_pct = float(turb.get("pct") or 50.0)
        t_z = float(turb.get("z") or 0.0)
        drvs = turb.get("drivers") or []
        drv_txt = "、".join(f"{d['name']}({d['r5_pct']:+.1f}%)" for d in drvs[:2]) if drvs else "多资产协同异动"
        sev = min(98.0, max(10.0, t_pct))
        lvl = "high" if t_pct >= 93.0 else ("warn" if t_pct >= turb_trig else "info")
        cand = {
            "id": "struct:turbulence_5d",
            "layer": "struct",
            "group": "macro",
            "horizon": "5D结构",
            "level": lvl,
            "category": "跨市场湍流",
            "subtag": "极端异动" if t_pct >= 93.0 else ("相关性破裂" if t_pct >= turb_trig else "结构平稳"),
            "tag": "结构预警·跨市场湍流",
            "metric": t_pct,
            "trigger": turb_trig,
            "release": turb_rel,
            "metric_badge": f"{t_pct:.0f}%分位",
            "severity": round(sev, 1),
            "title": f"5D 马氏湍流度 {turb['value_5d']:.2f}（历史 {t_pct:.0f}% 分位）· 主导：{drv_txt}",
            "detail": (
                "跨资产收益向量显著偏离近 1 年协方差结构，历史经验对应波动率扩张与尾部回撤窗口。"
                if t_pct >= turb_trig
                else "当前股债商汇整体联动仍处于近 1 年正常协方差带内，未出现跨市场系统性失序。"
            ),
            "secid": drvs[0]["secid"] if drvs else "100.SPX",
        }
        candidates.append(cand)
        watch_items.append(cand)

    # Layer 2 candidate: PCA Absorption Ratio
    if ar.get("ok"):
        ar_val = float(ar.get("ar_pct_val") or 40.0)
        ar_sz = float(ar.get("shift_z") or 0.0)
        # Stress metric combines sudden coupling jump AND elevated absolute coupling
        ar_stress = max(ar_sz, (ar_val - 50.0) / 8.0 if ar_val >= 56.0 else ar_sz)
        sev = min(96.0, max(15.0, 50.0 + ar_stress * 18.0))
        lvl = "high" if (ar_sz >= ar_trig + 0.6 or ar_val >= 66.0) else ("warn" if ar_stress >= ar_trig else "info")
        cand = {
            "id": "struct:absorption_ratio",
            "layer": "struct",
            "group": "macro",
            "horizon": "60D耦合",
            "level": lvl,
            "category": "系统性耦合",
            "subtag": "分散化失效" if ar_stress >= ar_trig else "风险分散正常",
            "tag": "结构预警·系统性耦合",
            "metric": ar_stress,
            "trigger": ar_trig,
            "release": ar_rel,
            "metric_badge": f"AR {ar_val:.0f}%",
            "severity": round(sev, 1),
            "title": f"前 {ar['k']} 宏观因子吸收 {ar_val:.1f}% 总方差（均值 {ar['ar_base']:.1f}% · 跃升 {ar_sz:+.2f}σ）",
            "detail": (
                "资产相关性向单一宏观因子快速收敛，组合对冲失效、市场处于易受冲击的脆弱状态。"
                if ar_stress >= ar_trig
                else "各资产仍保持相对独立定价，跨市场风险分散机制运转正常。"
            ),
            "secid": "100.SPX",
        }
        candidates.append(cand)
        watch_items.append(cand)

    # Layer 3.1: Credit-Equity Divergence
    ce = chains_map.get("credit_equity")
    if ce:
        z_cred = float(ce["z_cred"])
        z_div = float(ce["z_div"])
        # Case A: Equity rising/holding while credit weakens sharply
        if z_cred <= -0.8 and z_div > 0:
            score_ce = max(z_div, abs(z_cred))
            lvl = "high" if score_ce >= z_trig + 0.5 else "warn"
            candidates.append({
                "id": "struct:credit_equity_div",
                "layer": "struct",
                "group": "macro",
                "horizon": "10D结构",
                "level": lvl,
                "category": "信用-权益背离",
                "subtag": "债市先预警",
                "tag": "宏观背离·信用预警",
                "metric": score_ce,
                "trigger": z_trig,
                "release": z_rel,
                "metric_badge": f"{z_div:+.1f}σ",
                "severity": round(min(97.0, 52.0 + score_ce * 18.0), 1),
                "title": f"高收益债相对国债 {ce['cred_10d']:+.2f}%（{z_cred:+.1f}σ）而标普500 {ce['spx_10d']:+.2f}%",
                "detail": "信用利差走阔但股市尚未反应，历史统计中信用端往往领先权益回撤 1–3 周。",
                "secid": "105.HYG",
            })
        elif z_cred <= -1.2:
            score_cs = abs(z_cred)
            candidates.append({
                "id": "struct:credit_stress",
                "layer": "struct",
                "group": "macro",
                "horizon": "10D结构",
                "level": "high" if score_cs >= z_trig + 0.5 else "warn",
                "category": "信用利差走阔",
                "subtag": "违约/流动性定价",
                "tag": "宏观背离·信用收紧",
                "metric": score_cs,
                "trigger": z_trig,
                "release": z_rel,
                "metric_badge": f"{z_cred:+.1f}σ",
                "severity": round(min(96.0, 52.0 + score_cs * 18.0), 1),
                "title": f"HYG/IEF 10D 相对回落 {ce['cred_10d']:+.2f}%（{z_cred:+.1f}σ · {ce['pct_cred']:.0f}%分位）",
                "detail": "高收益信用债显著跑输国债，反映企业融资成本与信用风险溢价正在抬升。",
                "secid": "105.HYG",
            })
        watch_items.append({
            "id": "watch:credit_equity",
            "layer": "struct",
            "group": "macro",
            "horizon": "10D结构",
            "level": "info",
            "category": "信用-权益锚",
            "subtag": "利差平稳" if abs(z_cred) < 1.2 else ("信用走强" if z_cred > 0 else "轻度承压"),
            "tag": "结构观察·信用锚",
            "metric_badge": f"{z_cred:+.1f}σ",
            "severity": round(20.0 + min(25.0, abs(z_cred) * 10.0), 1),
            "title": f"HYG/IEF 10D {ce['cred_10d']:+.2f}%（{z_cred:+.1f}σ）· 标普500 {ce['spx_10d']:+.2f}%",
            "detail": "高收益债与美股近 10 个交易日走势匹配度正常，暂未出现信用利差剧烈恶化。",
            "secid": "105.HYG",
            "duration_label": "常规监控",
        })

    # Layer 3.2: Defensive vs Cyclical Rotation
    dc = chains_map.get("defensive_cyclical")
    if dc:
        z_def = float(dc["z_def"])
        if z_def > 0.6:
            hidden_rot = float(dc["spx_10d"]) >= -0.5
            candidates.append({
                "id": "struct:defensive_rotation",
                "layer": "struct",
                "group": "macro",
                "horizon": "10D结构",
                "level": "warn" if z_def < z_trig + 0.6 else "high",
                "category": "防御-周期背离" if hidden_rot else "防御风格占优",
                "subtag": "资金暗度陈仓" if hidden_rot else "避险调仓",
                "tag": "跨资产分化·防御切换",
                "metric": z_def,
                "trigger": z_trig,
                "release": z_rel,
                "metric_badge": f"+{z_def:.1f}σ",
                "severity": round(min(93.0, 48.0 + z_def * 18.0), 1),
                "title": f"公用/必需消费跑赢可选/小盘 {dc['spread_10d']:+.2f}%（+{z_def:.1f}σ）· 标普 {dc['spx_10d']:+.2f}%",
                "detail": (
                    "指数表观坚挺但资金正从高弹性周期股撤往公用事业与必需消费，警惕指数补跌。"
                    if hidden_rot
                    else "防御板块显著跑赢小盘与可选消费，机构风险偏好正转向保守防守。"
                ),
                "secid": "105.XLU",
            })

    # Layer 3.3: Macro Anchor (Stagflation / Copper-Gold / Gold-DXY)
    ma = chains_map.get("macro_anchor")
    if ma:
        z_cg = float(ma["z_cg"])
        z_cl = float(ma["z_cl"])
        z_tlt = float(ma["z_tlt"])
        z_stag = float(ma["z_stag"])
        if z_cg <= -0.9 and z_cl >= 0.9:
            candidates.append({
                "id": "struct:stagflation_squeeze",
                "layer": "struct",
                "group": "macro",
                "horizon": "20D宏观",
                "level": "high" if z_stag >= z_trig + 0.5 else "warn",
                "category": "滞胀挤压预警",
                "subtag": "铜金弱 · 油价强",
                "tag": "宏观背离·滞胀挤压",
                "metric": z_stag,
                "trigger": z_trig,
                "release": z_rel,
                "metric_badge": f"+{z_stag:.1f}σ",
                "severity": round(min(96.0, 54.0 + z_stag * 17.0), 1),
                "title": f"铜金比 20D {ma['cg_20d']:+.2f}%（{z_cg:+.1f}σ）而 WTI原油 {ma['cl_20d']:+.2f}%（{z_cl:+.1f}σ）",
                "detail": "实体需求风向标（铜金比）走弱的同时能源供给侧涨价，典型滞胀定价压制股债估值。",
                "secid": "102.CL00Y",
            })
        elif z_cg <= -1.2 and z_tlt <= -0.9:
            score_rec = min(abs(z_cg), abs(z_tlt)) * 0.5 + max(abs(z_cg), abs(z_tlt)) * 0.5
            candidates.append({
                "id": "struct:growth_rate_squeeze",
                "layer": "struct",
                "group": "macro",
                "horizon": "20D宏观",
                "level": "high" if score_rec >= z_trig + 0.4 else "warn",
                "category": "增长与利率双杀",
                "subtag": "铜金与长债齐跌",
                "tag": "宏观背离·流动性冲击",
                "metric": score_rec,
                "trigger": z_trig,
                "release": z_rel,
                "metric_badge": f"-{score_rec:.1f}σ",
                "severity": round(min(95.0, 52.0 + score_rec * 18.0), 1),
                "title": f"铜金比 {ma['cg_20d']:+.2f}%（{z_cg:+.1f}σ）且长债 TLT {ma['tlt_20d']:+.2f}%（{z_tlt:+.1f}σ）",
                "detail": "经济增长预期走弱但长债未能发挥避险对冲，常见于财政担忧或美元流动性紧缩。",
                "secid": "105.TLT",
            })

    gd = chains_map.get("gold_dxy")
    if gd and float(gd["za"]) >= 1.0 and float(gd["zb"]) >= 0.9:
        g_score = 0.5 * (float(gd["za"]) + float(gd["zb"]))
        candidates.append({
            "id": "struct:gold_dxy_co_surge",
            "layer": "struct",
            "group": "macro",
            "horizon": "5D结构",
            "level": "high" if g_score >= z_trig + 0.4 else "warn",
            "category": "避险共振",
            "subtag": "金美同强",
            "tag": "宏观背离·避险共振",
            "metric": g_score,
            "trigger": z_trig,
            "release": z_rel,
            "metric_badge": f"+{g_score:.1f}σ",
            "severity": round(min(94.0, 52.0 + g_score * 18.0), 1),
            "title": f"COMEX黄金 5D {gd['ra_pct']:+.2f}%（+{gd['za']:.1f}σ）与美元 {gd['rb_pct']:+.2f}%（+{gd['zb']:.1f}σ）同涨",
            "detail": "避险买盘压倒美元计价压制，常见于地缘升级或主权信用风险升温阶段。",
            "secid": "101.GC00Y",
        })

    # Layer 3.4: Global Liquidity Canary (BTC vs NDX)
    liq = chains_map.get("liquidity_canary")
    if liq and float(liq["za"]) <= -1.1 and float(liq["zb"]) >= -0.3:
        liq_score = max(abs(float(liq["zr"])), abs(float(liq["za"])))
        candidates.append({
            "id": "struct:liquidity_canary",
            "layer": "struct",
            "group": "macro",
            "horizon": "10D流动性",
            "level": "warn" if liq_score < z_trig + 0.6 else "high",
            "category": "流动性金丝雀",
            "subtag": "高Beta率先失速",
            "tag": "跨资产分化·流动性前哨",
            "metric": liq_score,
            "trigger": z_trig,
            "release": z_rel,
            "metric_badge": f"{liq['zr']:+.1f}σ",
            "severity": round(min(92.0, 46.0 + liq_score * 17.0), 1),
            "title": f"BTC 10D {liq['ra_pct']:+.2f}%（{liq['za']:+.1f}σ）而纳指100 {liq['rb_pct']:+.2f}%（{liq['zb']:+.1f}σ）",
            "detail": "对边际美元流动性最敏感的加密资产率先破位，科技股存在滞后回吐压力。",
            "secid": "CG.bitcoin",
        })

    # Layer 3.5: China Style & Rates Structure
    cn_st = chains_map.get("cn_structure")
    if cn_st:
        zr_cn = float(cn_st["zr"])
        if zr_cn >= 1.1:
            candidates.append({
                "id": "struct:cn_defensive_style",
                "layer": "struct",
                "group": "macro",
                "horizon": "10D结构",
                "level": "medium" if zr_cn < z_trig + 0.6 else "warn",
                "category": "A股防御切换",
                "subtag": "红利占优成长承压",
                "tag": "跨资产分化·A股防御",
                "metric": zr_cn,
                "trigger": z_trig,
                "release": z_rel,
                "metric_badge": f"+{zr_cn:.1f}σ",
                "severity": round(min(88.0, 44.0 + zr_cn * 16.0), 1),
                "title": f"红利ETF 10D {cn_st['ra_pct']:+.2f}% 跑赢创业板 {cn_st['rb_pct']:+.2f}%（+{zr_cn:.1f}σ）· 30Y国债 {cn_st['cn30y_10d']:+.2f}%",
                "detail": "场内风险偏好向高股息防御资产收缩，成长板块弹性受限。",
                "secid": "1.510880",
            })
        elif zr_cn <= -1.3:
            candidates.append({
                "id": "struct:cn_growth_surge",
                "layer": "struct",
                "group": "macro",
                "horizon": "10D结构",
                "level": "ok",
                "category": "A股进攻共振",
                "subtag": "成长显著占优",
                "tag": "跨资产共振·A股进攻",
                "metric": abs(zr_cn),
                "trigger": z_trig,
                "release": z_rel,
                "metric_badge": f"{zr_cn:+.1f}σ",
                "severity": round(min(78.0, 38.0 + abs(zr_cn) * 14.0), 1),
                "title": f"创业板 10D {cn_st['rb_pct']:+.2f}% 跑赢红利ETF {cn_st['ra_pct']:+.2f}%（{abs(zr_cn):.1f}σ）",
                "detail": "资金从防御高股息切换至高弹性成长主线，风险偏好持续修复。",
                "secid": "0.399006",
            })

    # -----------------------------------------------------------------------
    # 3. A-Share Sector Microstructure (Live on Trading Days + Instant Last-Trading-Day DB on Off-Hours/Weekends)
    # -----------------------------------------------------------------------
    in_trading = _cn_is_trading_hours()
    secs: list[dict[str, Any]] = []
    has_flow = False
    sec_trade_date = ""
    sector_stale = False
    sec_cache_key = "risk_radar_last_live_sectors_v1"

    # Off-hours / weekends / holidays: use persistent last-trading-day sw_l1 snapshot directly (instant, zero timeout!)
    if not in_trading:
        db_items, db_td = _load_latest_sw_l1_from_db(mgr)
        if db_items:
            secs = db_items
            sec_trade_date = db_td or struct.get("as_of") or _last_weekday_iso()
            has_flow = True
            sector_stale = True

    if not secs:
        sec_resp = mgr.sectors(limit=36, force=False) or {}
        secs = sec_resp.get("items") or []
        is_live_sw = bool(sec_resp.get("is_live")) and (sec_resp.get("taxonomy") == "sw_l1")
        has_flow = any(abs(_safe_float(s.get("net_inflow"), 0.0)) > 1e5 for s in secs)
        sec_trade_date = str(sec_resp.get("trade_date") or "")[:10]
        try:
            if sec_trade_date:
                sec_trade_date = _last_weekday_iso(datetime.date.fromisoformat(sec_trade_date))
        except Exception:
            sec_trade_date = _last_weekday_iso()

        if is_live_sw and has_flow:
            mgr.store.cache_set(
                sec_cache_key,
                {"items": secs, "saved_at": now_ts, "trade_date": sec_trade_date, "quote_time": sec_resp.get("quote_time", "")},
                ttl=86400 * 14,
            )
        else:
            db_items, db_td = _load_latest_sw_l1_from_db(mgr)
            if db_items:
                secs = db_items
                sec_trade_date = db_td or struct.get("as_of") or _last_weekday_iso()
                has_flow = True
                sector_stale = True
            else:
                prev_sec = mgr.store.cache_get(sec_cache_key)
                if prev_sec and prev_sec.get("items"):
                    secs = prev_sec["items"]
                    sec_trade_date = str(prev_sec.get("trade_date") or struct.get("as_of") or _last_weekday_iso())
                    has_flow = True
                    sector_stale = True

    # Display the true structural matrix as_of date (do not mask stale structure with sector date)
    eff_trade_date = str(struct.get("as_of") or sec_trade_date or _last_weekday_iso())[:10]
    is_non_trading = not in_trading

    down_ratio = 0.0
    if secs:
        pcts_arr = np.array([_safe_float(s.get("pct"), 0.0) for s in secs], dtype=np.float64)
        down_ratio = float(np.mean(pcts_arr < 0.0))
        if has_flow:
            # Normalize net_inflow by sector turnover when available; otherwise robust cross-sectional Z via MAD
            flows_raw = np.array([_safe_float(s.get("net_inflow"), 0.0) for s in secs], dtype=np.float64)
            amts_raw = np.array([_safe_float(s.get("amount") or s.get("turnover"), 0.0) for s in secs], dtype=np.float64)
            use_ratio = bool(np.mean(amts_raw > 1e7) >= 0.7)
            flow_metric = np.where(amts_raw > 1e7, (flows_raw / amts_raw) * 100.0, 0.0) if use_ratio else (flows_raw / 1e8)

            med_p = float(np.median(pcts_arr))
            mad_p = float(np.median(np.abs(pcts_arr - med_p))) * 1.4826 or max(0.5, float(np.std(pcts_arr)))
            med_f = float(np.median(flow_metric))
            mad_f = float(np.median(np.abs(flow_metric - med_f))) * 1.4826 or max(0.5, float(np.std(flow_metric)))

            mmdd = (sec_trade_date[5:10] if len(sec_trade_date) >= 10 else eff_trade_date[5:10])
            hz_lbl = "盘中截面" if (in_trading and not sector_stale) else f"交易日 {mmdd}"
            sec_z_trig = max(1.35, z_trig - 0.15)
            sec_z_rel = round(sec_z_trig * 0.68, 2)

            for i, s in enumerate(secs):
                nm = str(s.get("name") or "")
                if not nm:
                    continue
                pct = float(pcts_arr[i])
                inf_yi = float(flows_raw[i]) / 1e8
                pz = (pct - med_p) / mad_p
                fz = (float(flow_metric[i]) - med_f) / mad_f
                ratio_txt = f"（占成交 {flow_metric[i]:+.1f}%）" if use_ratio else ""

                if pct >= 0.8 and pz >= 0.6 and fz <= -1.2 and inf_yi <= -0.8:
                    score = abs(fz) * 0.65 + max(0.0, pz) * 0.35
                    candidates.append({
                        "id": f"intra:trap:{nm}",
                        "layer": "intraday",
                        "group": "trap",
                        "horizon": hz_lbl,
                        "level": "warn",
                        "category": "量价背离",
                        "subtag": "诱多派发",
                        "tag": "量价背离·诱多",
                        "metric": score,
                        "trigger": sec_z_trig,
                        "release": sec_z_rel,
                        "metric_badge": f"流 {fz:+.1f}σ",
                        "severity": round(min(84.0, 42.0 + score * 14.0), 1),
                        "title": f"{nm} {pct:+.2f}% · 主力净流出 {inf_yi:.2f}亿{ratio_txt}",
                        "detail": "板块涨幅居前但归一化主力资金呈显著截面净撤离，警惕冲高回落与派发。",
                        "secid": "",
                    })
                elif pct <= -0.3 and fz >= 1.3 and inf_yi >= 0.8:
                    score = fz * 0.7 + abs(min(0.0, pz)) * 0.3
                    candidates.append({
                        "id": f"intra:lurk:{nm}",
                        "layer": "intraday",
                        "group": "lurk",
                        "horizon": hz_lbl,
                        "level": "ok",
                        "category": "资金潜伏",
                        "subtag": "逆势吸筹",
                        "tag": "资金潜伏·吸筹",
                        "metric": score,
                        "trigger": sec_z_trig,
                        "release": sec_z_rel,
                        "metric_badge": f"流 +{fz:.1f}σ",
                        "severity": round(min(74.0, 34.0 + score * 12.0), 1),
                        "title": f"{nm} {pct:+.2f}% · 主力逆势净流入 +{inf_yi:.2f}亿{ratio_txt}",
                        "detail": "回调过程中大单资金截面显著正偏离，呈现逆势承接特征。",
                        "secid": "",
                    })
                elif pct >= 1.5 and pz >= 1.0 and fz >= 1.5 and inf_yi >= 2.0:
                    score = 0.5 * (pz + fz)
                    candidates.append({
                        "id": f"intra:res:{nm}",
                        "layer": "intraday",
                        "group": "lurk",
                        "horizon": hz_lbl,
                        "level": "ok",
                        "category": "量价共振",
                        "subtag": "主线强化",
                        "tag": "量价共振·主线强化",
                        "metric": score,
                        "trigger": sec_z_trig + 0.15,
                        "release": sec_z_rel,
                        "metric_badge": f"+{score:.1f}σ",
                        "severity": round(min(72.0, 32.0 + score * 12.0), 1),
                        "title": f"{nm} {pct:+.2f}% · 主力净流入 +{inf_yi:.2f}亿{ratio_txt}",
                        "detail": "价格涨幅与截面归一化资金流入同步突破，属于盘面阻力最小的主攻方向。",
                        "secid": "",
                    })

    # -----------------------------------------------------------------------
    # 4. Apply Hysteresis State Machine & Compute Composite Risk Thermometer
    # -----------------------------------------------------------------------
    hyst_key = f"risk_radar_hyst_v1:{sens}"
    prev_hyst = mgr.store.cache_get(hyst_key) or {}
    active_alerts, next_hyst = _apply_hysteresis(candidates, prev_hyst, now_ts)
    mgr.store.cache_set(hyst_key, next_hyst, ttl=86400 * 7)

    # Sort strictly by statistical severity descending
    active_alerts.sort(key=lambda x: (float(x.get("severity") or 0.0), 1 if x.get("layer") == "struct" else 0), reverse=True)

    # Cap intraday sector cards to at most 4 so structural macro signals are never drowned out
    struct_alerts = [a for a in active_alerts if a.get("layer") == "struct"]
    intra_alerts = [a for a in active_alerts if a.get("layer") == "intraday"][:4]
    merged_alerts = sorted(struct_alerts + intra_alerts, key=lambda x: float(x.get("severity") or 0.0), reverse=True)[:10]

    # Always keep at least 3 consistent structural cards (active alerts first, then calm baseline anchors)
    is_calm_fallback = len(merged_alerts) == 0
    if len(merged_alerts) < 3:
        existing_ids = {str(a.get("id") or "") for a in merged_alerts}
        for w in watch_items:
            if len(merged_alerts) >= 3:
                break
            wid = str(w.get("id") or "")
            if wid in existing_ids:
                continue
            it = dict(w)
            it["level"] = "info"
            it["duration_label"] = "结构基线"
            merged_alerts.append(it)
            existing_ids.add(wid)

    # Composite Risk Score (0-100)
    turb_comp = float(turb.get("pct") or 40.0) if turb.get("ok") else 40.0
    if ar.get("ok"):
        ar_level_s = max(0.0, min(100.0, (float(ar.get("ar_pct_val") or 42.0) - 30.0) * 2.4))
        ar_shift_s = max(0.0, min(100.0, 45.0 + float(ar.get("shift_z") or 0.0) * 20.0))
        ar_comp = 0.55 * ar_level_s + 0.45 * ar_shift_s
    else:
        ar_comp = 40.0

    neg_struct = [
        float(a.get("severity") or 40.0)
        for a in struct_alerts
        if a.get("level") in ("high", "warn", "medium") and a.get("id") not in ("struct:turbulence_5d", "struct:absorption_ratio")
    ]
    chain_comp = (0.7 * max(neg_struct) + 0.3 * (sum(neg_struct) / len(neg_struct))) if neg_struct else 25.0
    intra_warn = [float(a.get("severity") or 30.0) for a in intra_alerts if a.get("level") == "warn"]
    breadth_comp = min(100.0, down_ratio * 90.0 + (15.0 if intra_warn else 0.0))

    risk_score = int(round(max(0.0, min(100.0, 0.35 * turb_comp + 0.25 * ar_comp + 0.25 * chain_comp + 0.15 * breadth_comp))))
    if risk_score >= 80:
        regime, regime_level = "极端紧张", "high"
    elif risk_score >= 60:
        regime, regime_level = "高度警戒", "warn"
    elif risk_score >= 38:
        regime, regime_level = "轻度分化", "info"
    else:
        regime, regime_level = "平静常态", "ok"

    # Strip internal hysteresis fields before JSON output
    clean_alerts = []
    for a in merged_alerts:
        clean_alerts.append({
            "id": a.get("id", ""),
            "layer": a.get("layer", "struct"),
            "group": a.get("group", "macro"),
            "horizon": a.get("horizon", ""),
            "level": a.get("level", "info"),
            "category": a.get("category", "风险预警"),
            "subtag": a.get("subtag", ""),
            "tag": a.get("tag", ""),
            "metric_badge": a.get("metric_badge", ""),
            "severity": a.get("severity", 50.0),
            "duration_label": a.get("duration_label", ""),
            "is_hysteresis_hold": bool(a.get("is_hysteresis_hold")),
            "title": a.get("title", ""),
            "detail": a.get("detail", ""),
            "secid": a.get("secid", ""),
        })

    return {
        "ok": True,
        "model_version": "o2-risk-radar-v2",
        "sensitivity": sens,
        "risk_score": risk_score,
        "regime": regime,
        "regime_level": regime_level,
        "is_calm_fallback": is_calm_fallback,
        "sector_stale": sector_stale,
        "is_non_trading": is_non_trading,
        "as_of": eff_trade_date,
        "sector_trade_date": sec_trade_date,
        "turbulence": {
            "ok": bool(turb.get("ok")),
            "value_5d": turb.get("value_5d", 0.0),
            "pct": turb.get("pct", 50.0),
            "z": turb.get("z", 0.0),
            "drivers": turb.get("drivers", []),
        },
        "absorption": {
            "ok": bool(ar.get("ok")),
            "ar_pct": ar.get("ar_pct_val", 0.0),
            "shift_z": ar.get("shift_z", 0.0),
            "k": ar.get("k", 2),
            "n": ar.get("n", 10),
        },
        "counts": {
            "struct": len(struct_alerts),
            "intraday": len(intra_alerts),
            "total": len(clean_alerts),
        },
        "alerts": clean_alerts,
        "updated_at": now_ts,
    }
