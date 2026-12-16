from __future__ import annotations

"""
One-shot / repeatable repair utility for historical Parquet adjustment factors.

Repairs the three known gaps in `data/quant_store/parquet/`:
1. `bars_5m/market=CN_STOCK` (`sina` rows, `is_raw=True`, `adj_factor=1.0`):
   Joins offline against local `bars/market=CN_STOCK` daily `adj_factor`.
2. `bars/market=CN_ETF` (24 symbols, `ext:tushare` raw prices stored with `is_raw=False, adj_factor=1.0`):
   Fetches Yahoo `adjclose / close` ratio, converts to Tushare-compatible cumulative `adj_factor`,
   and sets `is_raw=True`.
3. `bars/market=HK_STOCK` (60 symbols, `ext:tushare` raw prices stored with `is_raw=False, adj_factor=1.0`):
   Same Yahoo `adjclose / close` ratio backfill + `is_raw=True`.

All Parquet rewrites are atomic (write `.tmp` then `os.replace`).
"""

import concurrent.futures
import datetime
import glob
import os
import sys
from typing import Any

import duckdb
import pandas as pd

_SRC_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if _SRC_DIR not in sys.path:
    sys.path.insert(0, _SRC_DIR)

from data_hub.providers.global_free import YahooProvider


def _atomic_write_parquet(df: pd.DataFrame, path: str) -> None:
    tmp = path + ".repair_tmp.parquet"
    df.to_parquet(tmp, index=False, compression="zstd")
    os.replace(tmp, path)


def repair_sina_5m(store_dir: str) -> dict[str, int]:
    """Backfill `adj_factor` on `sina` 5m bars from local `CN_STOCK` daily bars (100% offline)."""
    daily_glob = os.path.join(store_dir, "parquet", "bars", "market=CN_STOCK", "*.parquet").replace("\\", "/")
    m5_files = sorted(glob.glob(os.path.join(store_dir, "parquet", "bars_5m", "market=CN_STOCK", "**", "*.parquet"), recursive=True))
    if not m5_files:
        return {"files_updated": 0, "rows_updated": 0}

    con = duckdb.connect()
    daily_af: dict[tuple[str, str], float] = {}
    for sym, dt, af in con.execute(
        f"""
        SELECT symbol, trade_date, adj_factor
        FROM read_parquet('{daily_glob}', union_by_name=true)
        WHERE COALESCE(is_raw, false) = true AND adj_factor > 0 AND trade_date >= '2026-01-01'
        """
    ).fetchall():
        daily_af[(str(sym), str(dt)[:10])] = float(af)

    files_updated = 0
    rows_updated = 0
    for fp in m5_files:
        df = pd.read_parquet(fp)
        if df.empty or "source" not in df.columns:
            continue
        mask = (df["source"] == "sina") & (df["adj_factor"].fillna(1.0).sub(1.0).abs() <= 1e-6)
        if not mask.any():
            continue
        changed = 0
        new_afs = df["adj_factor"].to_numpy(dtype="float64", copy=True)
        syms = df["symbol"].astype(str).tolist()
        dts = df["trade_time"].astype(str).str.slice(0, 10).tolist()
        for idx in mask[mask].index:
            af = daily_af.get((syms[idx], dts[idx]))
            if af is not None and af > 0 and abs(af - 1.0) > 1e-6:
                new_afs[idx] = round(af, 6)
                changed += 1
        if changed > 0:
            df["adj_factor"] = new_afs
            _atomic_write_parquet(df, fp)
            files_updated += 1
            rows_updated += changed
    return {"files_updated": files_updated, "rows_updated": rows_updated}


def _fetch_yahoo_cum_factors(yp: YahooProvider, symbol: str) -> tuple[str, dict[str, float]]:
    """Fetch Yahoo daily bars and convert forward ratio (`adjclose/close`) into cumulative `adj_factor`."""
    try:
        bars = yp.fetch_daily_bars(symbol, datetime.date(2016, 1, 1), datetime.date.today())
    except Exception:
        return symbol, {}
    if not bars:
        return symbol, {}
    valid = [(b.trade_time[:10], float(b.adj_factor or 1.0)) for b in bars if (b.adj_factor or 0) > 0]
    if not valid:
        return symbol, {}
    # Normalize so earliest bar starts at 1.0 (matches Tushare cumulative adj_factor semantics):
    # qfq = raw * (af_t / af_latest) = raw * ratio_t = adjclose
    # hfq = raw * af_t = raw * (ratio_t / ratio_first)
    first_ratio = valid[0][1]
    if first_ratio <= 0:
        return symbol, {}
    return symbol, {dt: round(r / first_ratio, 6) for dt, r in valid}


def repair_market_via_yahoo(store_dir: str, market: str, proxy_url: str = "") -> dict[str, Any]:
    """Backfill `adj_factor` + `is_raw=True` for `ext:tushare` raw rows in `CN_ETF` or `HK_STOCK`."""
    mkt_dir = os.path.join(store_dir, "parquet", "bars", f"market={market}")
    files = sorted(glob.glob(os.path.join(mkt_dir, "*.parquet")))
    if not files:
        return {"market": market, "symbols_total": 0, "symbols_repaired": 0, "rows_updated": 0}

    con = duckdb.connect()
    pat = os.path.join(mkt_dir, "*.parquet").replace("\\", "/")
    syms = [
        r[0]
        for r in con.execute(
            f"""
            SELECT DISTINCT symbol
            FROM read_parquet('{pat}', union_by_name=true)
            WHERE source = 'ext:tushare'
            ORDER BY 1
            """
        ).fetchall()
    ]
    if not syms:
        return {"market": market, "symbols_total": 0, "symbols_repaired": 0, "rows_updated": 0}

    yp = YahooProvider(proxy_url=proxy_url)
    sym_factors: dict[str, dict[str, float]] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        futs = [ex.submit(_fetch_yahoo_cum_factors, yp, s) for s in syms]
        for fut in concurrent.futures.as_completed(futs):
            sym, fmap = fut.result()
            if fmap:
                sym_factors[sym] = fmap

    # Build sorted date lists per symbol for nearest-previous lookup (handles holiday date mismatches)
    import bisect

    sym_sorted: dict[str, tuple[list[str], list[float]]] = {}
    for sym, fmap in sym_factors.items():
        items = sorted(fmap.items())
        sym_sorted[sym] = ([k for k, _ in items], [v for _, v in items])

    rows_updated = 0
    files_updated = 0
    for fp in files:
        df = pd.read_parquet(fp)
        if df.empty or "source" not in df.columns:
            continue
        mask = (df["source"] == "ext:tushare") & df["symbol"].isin(sym_sorted)
        if not mask.any():
            continue
        afs = df["adj_factor"].to_numpy(dtype="float64", copy=True)
        raws = df["is_raw"].fillna(False).to_numpy(dtype=bool, copy=True)
        syms_col = df["symbol"].astype(str).tolist()
        dts_col = df["trade_date"].astype(str).str.slice(0, 10).tolist()
        changed = 0
        for idx in mask[mask].index:
            s = syms_col[idx]
            d = dts_col[idx]
            dates, vals = sym_sorted[s]
            pos = bisect.bisect_right(dates, d) - 1
            af = vals[pos] if pos >= 0 else vals[0]
            if af > 0:
                afs[idx] = af
                raws[idx] = True
                changed += 1
        if changed > 0:
            df["adj_factor"] = afs
            df["is_raw"] = raws
            _atomic_write_parquet(df, fp)
            files_updated += 1
            rows_updated += changed

    return {
        "market": market,
        "symbols_total": len(syms),
        "symbols_repaired": len(sym_factors),
        "files_updated": files_updated,
        "rows_updated": rows_updated,
    }


def repair_missing_adj_factor_fallbacks(
    store_dir: str,
    markets: tuple[str, ...] = ("CN_STOCK", "CN_ETF"),
) -> dict[str, Any]:
    """Carry forward cumulative adj_factor where raw rows fell back to 1.0.

    Tushare's `adj_factor` endpoint can lag the daily bar endpoint for the newest
    trading days. Older code defaulted those missing factors to 1.0, which made
    `latest_af` collapse to 1.0 and inflated every older qfq price by the full
    cumulative adjustment ratio (e.g. 600519.SH 1W jumping ~8.65x).

    The cumulative factor is monotonic non-decreasing, so any raw row with
    adj_factor == 1.0 that comes after a >1.0 factor must inherit the previous
    (running max) factor. Rewrites affected Parquet files atomically.
    """
    stats: dict[str, Any] = {
        "files_updated": 0,
        "rows_updated": 0,
        "symbols_updated": 0,
        "markets": {},
    }
    for market in markets:
        mkt_dir = os.path.join(store_dir, "parquet", "bars", f"market={market}")
        files = sorted(glob.glob(os.path.join(mkt_dir, "*.parquet")))
        if not files:
            continue
        con = duckdb.connect()
        pat = os.path.join(mkt_dir, "*.parquet").replace("\\", "/")
        rows = con.execute(
            f"""
            SELECT filename, symbol, trade_date, adj_factor
            FROM read_parquet('{pat}', union_by_name=true, filename=true)
            WHERE COALESCE(is_raw, false) = true
              AND adj_factor > 0
              AND symbol <> '' AND trade_date <> ''
            """
        ).fetchall()
        # Max factor per (symbol, date) handles base+delta duplicates on the same date.
        by_sym: dict[str, dict[str, float]] = {}
        for _fn, sym, dt, af in rows:
            d = str(dt)[:10]
            m = by_sym.setdefault(str(sym), {})
            cur = m.get(d, 0.0)
            if float(af) > cur:
                m[d] = float(af)

        # Compute target factor for every raw row whose factor is the bogus 1.0 default.
        targets: dict[tuple[str, str], float] = {}
        for sym, dmap in by_sym.items():
            run_max = 0.0
            for d in sorted(dmap):
                af = dmap[d]
                if run_max > 1.0001 and abs(af - 1.0) <= 1e-6:
                    targets[(sym, d)] = round(run_max, 6)
                elif af > run_max:
                    run_max = af
        if not targets:
            continue

        # Group fixes by file path; rewrite only files that actually contain affected rows.
        file_to_fixes: dict[str, list[tuple[str, str, float]]] = {}
        for fn, sym, dt, af in rows:
            key = (str(sym), str(dt)[:10])
            if key in targets and abs(float(af) - 1.0) <= 1e-6:
                file_to_fixes.setdefault(str(fn), []).append((key[0], key[1], targets[key]))

        mkt_rows = 0
        mkt_files = 0
        mkt_syms: set[str] = set()
        for fp, fixes in file_to_fixes.items():
            df = pd.read_parquet(fp)
            if df.empty or "symbol" not in df.columns or "trade_date" not in df.columns:
                continue
            sym_col = df["symbol"].astype(str)
            dt_col = df["trade_date"].astype(str).str.slice(0, 10)
            raw_mask = df["is_raw"].fillna(False).astype(bool) if "is_raw" in df.columns else True
            af_col = pd.to_numeric(df["adj_factor"], errors="coerce").to_numpy(dtype="float64", copy=True)
            changed = 0
            fix_map: dict[tuple[str, str], float] = {}
            for sym, dt, val in fixes:
                fix_map[(sym, dt)] = val
            sym_arr = sym_col.to_numpy()
            dt_arr = dt_col.to_numpy()
            raw_arr = raw_mask.to_numpy(dtype=bool)
            for i in range(len(df)):
                if not raw_arr[i]:
                    continue
                key = (str(sym_arr[i]), str(dt_arr[i]))
                val = fix_map.get(key)
                if val is not None and abs(af_col[i] - 1.0) <= 1e-6:
                    af_col[i] = val
                    changed += 1
                    mkt_syms.add(key[0])
            if changed > 0:
                df["adj_factor"] = af_col
                _atomic_write_parquet(df, fp)
                mkt_rows += changed
                mkt_files += 1

        stats["markets"][market] = {
            "files_updated": mkt_files,
            "rows_updated": mkt_rows,
            "symbols_updated": len(mkt_syms),
        }
        stats["files_updated"] += mkt_files
        stats["rows_updated"] += mkt_rows
        stats["symbols_updated"] += len(mkt_syms)
        con.close()
    return stats


def run_all(store_dir: str = "data/quant_store", proxy_url: str = "") -> dict[str, Any]:
    return {
        "sina_5m": repair_sina_5m(store_dir),
        "CN_ETF": repair_market_via_yahoo(store_dir, "CN_ETF", proxy_url=proxy_url),
        "HK_STOCK": repair_market_via_yahoo(store_dir, "HK_STOCK", proxy_url=proxy_url),
        "missing_adj_factor_1": repair_missing_adj_factor_fallbacks(store_dir),
    }


if __name__ == "__main__":
    res = run_all()
    print("REPAIR SUMMARY:", res)
