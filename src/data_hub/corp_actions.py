from __future__ import annotations

"""
Corporate Actions & Historical Index Constituents Ingestion Helpers.

Supports O2's institutional-grade warehouse architecture:
1. Raw-Only OHLCV + Independent `corporate_actions` table:
   - Fetches ex-dividend / split / rights-issue events and cumulative monotonic
     `adj_factor` multipliers from Baostock, Pytdx (`xdxr`), Yahoo Finance
     (`events=div,splits`), and Tushare (`adj_factor`).
   - Allows DuckDB to dynamically compute exact `qfq` / `hfq` / `raw` prices at
     query time via `ASOF JOIN` without ever rewriting historical price bars.
2. Survivorship-Bias-Free Historical Index Constituents (`index_constituents`):
   - Fetches semi-annual rebalance snapshots for CSI 300 (`000300.SH`),
     CSI 500 (`000905.SH`), and SSE 50 (`000016.SH`) via Tushare `index_weight`
     or free Baostock `query_hs300_stocks` / `query_zz500_stocks` / `query_sz50_stocks`.
"""

import datetime
import urllib.parse
from typing import Any, Callable

from .adjust import xdxr_to_factors
from .http_client import http_get_json
from .schema import epoch_to_local_date, normalize_date_str, safe_float
from .symbols import canonicalize, to_baostock_code, to_yahoo_symbol


def _rebalance_dates(start_date: datetime.date, end_date: datetime.date) -> list[datetime.date]:
    """Generate CSI semi-annual official rebalance anchor dates (June 20, Dec 20) + end_date."""
    out: list[datetime.date] = []
    for yr in range(start_date.year, end_date.year + 1):
        for mo, dy in ((6, 20), (12, 20)):
            d = datetime.date(yr, mo, dy)
            if start_date <= d <= end_date:
                out.append(d)
    if not out or (end_date - out[-1]).days > 20:
        out.append(end_date)
    return sorted(set(out))


def fetch_yahoo_corporate_actions(
    symbol: str,
    market: str,
    *,
    proxy_url: str = "",
) -> list[dict[str, Any]]:
    """Fetch dividends & splits from Yahoo Finance v8 chart API and build cumulative adj_factor."""
    sym, mkt, _ = canonicalize(symbol)
    yf_sym = to_yahoo_symbol(sym)
    if not yf_sym:
        return []
    qs = urllib.parse.urlencode({
        "interval": "1d",
        "range": "20y",
        "events": "div,splits",
    })
    d = None
    for host in ("query1.finance.yahoo.com", "query2.finance.yahoo.com"):
        try:
            d = http_get_json(
                f"https://{host}/v8/finance/chart/{urllib.parse.quote(yf_sym)}?{qs}",
                timeout=10.0,
                proxy_url=proxy_url,
            )
            if d and ((d.get("chart") or {}).get("result")):
                break
        except Exception:
            continue
    res = ((d or {}).get("chart") or {}).get("result") or []
    if not res:
        return []
    r0 = res[0]
    events = r0.get("events") or {}
    divs = events.get("dividends") or {}
    splits = events.get("splits") or {}
    if not divs and not splits:
        return []

    # Map trading date -> raw close for computing exact dividend price ratio
    ts_list = r0.get("timestamp") or []
    closes = ((((r0.get("indicators") or {}).get("quote") or [{}])[0]).get("close")) or []
    day_close: dict[str, float] = {}
    for i, ts in enumerate(ts_list):
        c = closes[i] if i < len(closes) else None
        if c is not None and float(c) > 0:
            day_close[epoch_to_local_date(int(ts))] = float(c)
    ordered_days = sorted(day_close.keys())

    by_date: dict[str, dict[str, Any]] = {}
    for item in (divs.values() if isinstance(divs, dict) else []):
        if not isinstance(item, dict):
            continue
        ts = item.get("date")
        amt = safe_float(item.get("amount"), 0.0) or 0.0
        if not ts or amt <= 0:
            continue
        ex_d = epoch_to_local_date(int(ts))
        rec = by_date.setdefault(ex_d, {"cash_div": 0.0, "split_ratio": 1.0})
        rec["cash_div"] = round(rec["cash_div"] + amt, 6)

    for item in (splits.values() if isinstance(splits, dict) else []):
        if not isinstance(item, dict):
            continue
        ts = item.get("date")
        num = safe_float(item.get("numerator"), 1.0) or 1.0
        den = safe_float(item.get("denominator"), 1.0) or 1.0
        if not ts or num <= 0 or den <= 0:
            continue
        ex_d = epoch_to_local_date(int(ts))
        rec = by_date.setdefault(ex_d, {"cash_div": 0.0, "split_ratio": 1.0})
        rec["split_ratio"] = round(rec["split_ratio"] * (num / den), 6)

    if not by_date:
        return []

    import bisect as _bisect

    out: list[dict[str, Any]] = []
    cum_af = 1.0
    for ex_d in sorted(by_date.keys()):
        ev = by_date[ex_d]
        cash = float(ev["cash_div"] or 0.0)
        sp = float(ev["split_ratio"] or 1.0)
        if sp <= 0:
            sp = 1.0
        # Backward cumulative multiplier increases on splits and dividends
        step_mult = sp
        if cash > 0 and ordered_days:
            pos = _bisect.bisect_left(ordered_days, ex_d) - 1
            if pos >= 0:
                pc = day_close.get(ordered_days[pos], 0.0)
                if pc > cash > 0:
                    step_mult *= pc / (pc - cash)
        if 0.05 < step_mult < 50.0:
            cum_af *= step_mult
        out.append({
            "symbol": sym,
            "ex_date": ex_d,
            "market": market or mkt,
            "cash_div": round(cash, 6),
            "bonus_share": 0.0,
            "rights_issue": 0.0,
            "rights_price": 0.0,
            "split_ratio": round(sp, 6),
            "adj_factor": round(cum_af, 6),
            "source": "yahoo",
        })
    return out


def fetch_corporate_actions_for_symbol(
    mgr: Any,
    symbol: str,
    market: str = "",
    *,
    raw_bars: list[dict[str, Any]] | None = None,
) -> list[dict[str, Any]]:
    """
    Fetch corporate action events + monotonic cumulative `adj_factor` for a single symbol
    using the best available built-in provider (Baostock / Pytdx / Yahoo).
    """
    sym, mkt, ac = canonicalize(symbol)
    mkt_eff = market or mkt
    if ac in ("INDEX", "FX", "CRYPTO", "COMMODITY") or mkt_eff in ("CN_INDEX", "GLOBAL"):
        return []

    # 1. CN Equities: Baostock official adjust_factor table (monotonic backAdjustFactor)
    if mkt_eff == "CN_STOCK":
        bs_prov = mgr.get_provider("baostock") if mgr is not None else None
        if bs_prov is not None and bs_prov.is_available():
            bs_code = to_baostock_code(sym)
            if bs_code:
                try:
                    from .providers.baostock_provider import _BS_LOCK, _ensure_login
                    with _BS_LOCK:
                        if _ensure_login():
                            factors = bs_prov._query_adjust_factors(
                                bs_code, datetime.date(1990, 1, 1), datetime.date.today()
                            )
                    if factors:
                        return [
                            {
                                "symbol": sym,
                                "ex_date": dt,
                                "market": "CN_STOCK",
                                "cash_div": 0.0,
                                "bonus_share": 0.0,
                                "rights_issue": 0.0,
                                "rights_price": 0.0,
                                "split_ratio": 1.0,
                                "adj_factor": round(float(af), 6),
                                "source": "baostock",
                            }
                            for dt, af in factors
                            if dt and af > 0
                        ]
                except Exception:
                    pass

        # 2. CN Fallback: Pytdx XDXR events -> cumulative adj_factor
        tdx_prov = mgr.get_provider("pytdx") if mgr is not None else None
        if tdx_prov is not None and hasattr(tdx_prov, "fetch_xdxr"):
            try:
                events = tdx_prov.fetch_xdxr(sym) or []
                if events:
                    f_list = xdxr_to_factors(events, raw_bars or []) if raw_bars else []
                    f_map = {d: f for d, f in f_list}
                    out: list[dict[str, Any]] = []
                    cum_af = 1.0
                    for ev in events:
                        if int(ev.get("category") or 0) != 1:
                            continue
                        ex_d = f"{int(ev['year']):04d}-{int(ev['month']):02d}-{int(ev['day']):02d}"
                        f_ratio = f_map.get(ex_d)
                        if f_ratio and 0.05 < f_ratio <= 1.2:
                            cum_af /= f_ratio
                        out.append({
                            "symbol": sym,
                            "ex_date": ex_d,
                            "market": mkt_eff,
                            "cash_div": round(float(ev.get("fenhong") or 0.0) / 10.0, 6),
                            "bonus_share": round(float(ev.get("songzhuangu") or 0.0) / 10.0, 6),
                            "rights_issue": round(float(ev.get("peigu") or 0.0) / 10.0, 6),
                            "rights_price": round(float(ev.get("peigujia") or 0.0), 4),
                            "split_ratio": 1.0,
                            "adj_factor": round(cum_af, 6),
                            "source": "pytdx",
                        })
                    if out:
                        return out
            except Exception:
                pass

    # 3. US / HK Equities & ETFs: Yahoo Finance dividends & splits
    if mkt_eff in ("US_STOCK", "US_ETF", "HK_STOCK"):
        proxy = getattr(mgr, "proxy_url", "") if mgr is not None else ""
        try:
            return fetch_yahoo_corporate_actions(sym, mkt_eff, proxy_url=proxy)
        except Exception:
            return []

    return []


def fetch_index_constituents_history(
    index_code: str,
    start_date: datetime.date,
    end_date: datetime.date,
    *,
    ts_call_fn: Callable[..., list[dict[str, Any]]] | None = None,
) -> list[dict[str, Any]]:
    """
    Fetch Point-in-Time historical index constituent snapshots across `[start_date, end_date]`
    for survivorship-bias-free backtesting (`000300.SH`, `000905.SH`, `000016.SH`).
    """
    idx = str(index_code or "").strip().upper()
    if idx in ("HS300", "000300", "000300.SH"):
        idx = "000300.SH"
    elif idx in ("ZZ500", "000905", "000905.SH"):
        idx = "000905.SH"
    elif idx in ("SZ50", "000016", "000016.SH"):
        idx = "000016.SH"

    rebal_dates = _rebalance_dates(start_date, end_date)
    out: list[dict[str, Any]] = []

    # 1. Optional Tushare `index_weight` monthly/semi-annual snapshots
    if ts_call_fn is not None and idx in ("000300.SH", "000905.SH", "000016.SH"):
        for d in rebal_dates:
            beg = (d - datetime.timedelta(days=25)).strftime("%Y%m%d")
            end = d.strftime("%Y%m%d")
            try:
                rows = ts_call_fn("index_weight", {"index_code": idx, "start_date": beg, "end_date": end})
            except Exception:
                rows = []
            if not rows:
                continue
            latest_td = max(str(r.get("trade_date") or "") for r in rows)
            eff_iso = normalize_date_str(latest_td) or d.isoformat()
            for r in rows:
                if str(r.get("trade_date") or "") != latest_td:
                    continue
                con_code = str(r.get("con_code") or "").strip()
                if not con_code:
                    continue
                cs, _, _ = canonicalize(con_code)
                out.append({
                    "index_code": idx,
                    "symbol": cs or con_code,
                    "effective_date": eff_iso,
                    "expire_date": "",
                    "weight": round(float(safe_float(r.get("weight"), 0.0) or 0.0), 4),
                    "source": "ext:tushare",
                })
        if out:
            return out

    # 2. Free built-in Baostock historical constituents (HS300 / ZZ500 / SZ50)
    bs_method_map = {
        "000300.SH": "query_hs300_stocks",
        "000905.SH": "query_zz500_stocks",
        "000016.SH": "query_sz50_stocks",
    }
    bs_method = bs_method_map.get(idx)
    if bs_method:
        try:
            from .providers.baostock_provider import _BS_LOCK, _bs, _ensure_login, _rs_to_rows
            if _bs is not None:
                with _BS_LOCK:
                    if _ensure_login():
                        fn = getattr(_bs, bs_method, None)
                        if fn is not None:
                            for d in rebal_dates:
                                rs = fn(date=d.isoformat())
                                rows, ok = _rs_to_rows(rs, max_wall_sec=15.0)
                                if not ok or not rows:
                                    continue
                                for r in rows:
                                    raw_code = str(r.get("code") or "").strip()
                                    if not raw_code:
                                        continue
                                    cs, _, _ = canonicalize(raw_code)
                                    upd_d = normalize_date_str(r.get("updateDate")) or d.isoformat()
                                    out.append({
                                        "index_code": idx,
                                        "symbol": cs or raw_code,
                                        "effective_date": upd_d,
                                        "expire_date": "",
                                        "weight": 0.0,
                                        "source": "baostock",
                                    })
        except Exception:
            pass

    return out
