from __future__ import annotations

"""
O2 Partitioned Parquet + DuckDB Quant Data Warehouse.

Layout under `<store_dir>/parquet/`:
  bars/market=<MARKET>/year=<YYYY>.parquet
  daily_basic/year=<YYYY>.parquet
  stk_limit/year=<YYYY>.parquet
  fundamentals/year=<YYYY>.parquet

Design guarantees:
1. Raw OHLC + adj_factor storage (`is_raw=True`) for newly synced A-share daily bars:
   DuckDB dynamically computes forward-adjusted OHLC (`price * adj_factor / latest_adj_factor`)
   at query time, so daily incremental updates never need to re-download history after dividends/splits.
   Legacy migrated / Yahoo Finance rows (`is_raw=False`) are served as-is without double-adjustment.
2. Atomic partition upserts (write to temp parquet with ZSTD compression + os.replace) so
   canceling or crashing mid-sync never corrupts existing partitions.
3. Point-in-Time (PIT) fundamentals alignment using `ann_date <= trade_date` via DuckDB ASOF JOIN
   to prevent lookahead bias in factor evaluation and backtesting.
4. One-time lossless migration from legacy `o2.sqlite` (`market_bars`, `market_daily_basic`,
   `market_stk_limit`) into Parquet partitions so previously synced data is preserved.
"""

import contextlib
import glob
import os
import sqlite3
import threading
import time
from typing import Any

import numpy as np
import pandas as pd

try:
    import duckdb
except Exception:
    duckdb = None

try:
    import pyarrow as pa
    import pyarrow.parquet as pq
except Exception:
    pa = None
    pq = None


_WRITE_LOCK = threading.RLock()
_DUCK_TLS = threading.local()
_DELTA_SEQ = 0
_DELTA_MIN_BASE_BYTES = 4 * 1024 * 1024  # 4 MB: avoid rewriting large annual files on small incremental batches
_DELTA_AUTO_COMPACT_COUNT = 8
_DQ_STATS_LOCK = threading.Lock()
_LAST_DQ_STATS: dict[str, Any] = {
    "updated_at": 0,
    "input_rows": 0,
    "kept_rows": 0,
    "dropped_invalid": 0,
    "repaired_ohlc": 0,
    "dropped_bad_tick": 0,
    "seam_rejected_rows": 0,
    "seam_stitched_rows": 0,
    "seam_warnings": [],
    "delta_writes": 0,
    "full_writes": 0,
}


def get_last_dq_stats() -> dict[str, Any]:
    with _DQ_STATS_LOCK:
        return dict(_LAST_DQ_STATS)


def _record_dq_stats(
    dq: dict[str, Any] | None = None,
    seam: dict[str, Any] | None = None,
    *,
    delta_writes: int = 0,
    full_writes: int = 0,
) -> None:
    with _DQ_STATS_LOCK:
        _LAST_DQ_STATS["updated_at"] = int(time.time())
        if dq:
            for k in ("input_rows", "kept_rows", "dropped_invalid", "repaired_ohlc", "dropped_bad_tick"):
                _LAST_DQ_STATS[k] = int(_LAST_DQ_STATS.get(k, 0)) + int(dq.get(k, 0))
        if seam:
            _LAST_DQ_STATS["seam_rejected_rows"] = int(_LAST_DQ_STATS.get("seam_rejected_rows", 0)) + int(seam.get("seam_rejected_rows", 0))
            _LAST_DQ_STATS["seam_stitched_rows"] = int(_LAST_DQ_STATS.get("seam_stitched_rows", 0)) + int(seam.get("seam_stitched_rows", 0))
            if seam.get("seam_warnings"):
                cur_w = list(_LAST_DQ_STATS.get("seam_warnings") or [])
                cur_w.extend(seam["seam_warnings"])
                _LAST_DQ_STATS["seam_warnings"] = cur_w[-30:]
        _LAST_DQ_STATS["delta_writes"] = int(_LAST_DQ_STATS.get("delta_writes", 0)) + int(delta_writes)
        _LAST_DQ_STATS["full_writes"] = int(_LAST_DQ_STATS.get("full_writes", 0)) + int(full_writes)

BAR_COLUMNS = [
    "symbol", "secid", "trade_date", "name", "market", "industry",
    "open", "high", "low", "close", "volume", "amount",
    "adj_factor", "pct_chg", "source", "is_raw",
]

BARS_5M_COLUMNS = [
    "symbol", "secid", "trade_time", "name", "market", "industry",
    "open", "high", "low", "close", "volume", "amount",
    "adj_factor", "pct_chg", "source", "is_raw",
]

BASIC_COLUMNS = [
    "symbol", "trade_date", "pe_ttm", "pb", "ps_ttm", "dv_ttm",
    "total_mv", "circ_mv", "turnover_rate_f", "volume_ratio",
]

LIMIT_COLUMNS = [
    "symbol", "trade_date", "up_limit", "down_limit",
]

FUNDAMENTAL_COLUMNS = [
    "symbol", "ann_date", "end_date",
    "roe", "roe_dt", "roa", "grossprofit_margin", "netprofit_margin",
    "debt_to_assets", "current_ratio", "or_yoy", "netprofit_yoy",
    "ocfps", "eps", "bps",
]

FUNDAMENTAL_VALUE_COLS = [
    "roe", "roe_dt", "roa", "grossprofit_margin", "netprofit_margin",
    "debt_to_assets", "current_ratio", "or_yoy", "netprofit_yoy",
    "ocfps", "eps", "bps",
]

MONEYFLOW_COLUMNS = [
    "symbol", "trade_date",
    "main_net_inflow", "main_net_pct", "super_large_net",
    "large_net", "medium_net", "small_net", "source",
]

ANNOUNCEMENT_COLUMNS = [
    "symbol", "ann_id", "title", "ann_date", "publish_time", "category", "url", "source",
]

CORP_ACTION_COLUMNS = [
    "symbol", "ex_date", "market", "cash_div", "bonus_share",
    "rights_issue", "rights_price", "split_ratio", "adj_factor", "source",
]

CONSTITUENT_COLUMNS = [
    "index_code", "symbol", "effective_date", "expire_date", "weight", "source",
]


def parquet_available() -> bool:
    return duckdb is not None and pa is not None and pq is not None


def parquet_root(store_dir: str) -> str:
    return os.path.join(os.path.abspath(store_dir), "parquet")


def _bars_glob(store_dir: str, market: str = "") -> str:
    root = parquet_root(store_dir)
    if market:
        return os.path.join(root, "bars", f"market={market}", "year=*.parquet")
    return os.path.join(root, "bars", "market=*", "year=*.parquet")


def _bars_5m_glob(store_dir: str, market: str = "") -> str:
    root = parquet_root(store_dir)
    if market:
        return os.path.join(root, "bars_5m", f"market={market}", "year=*", "month=*.parquet")
    return os.path.join(root, "bars_5m", "market=*", "year=*", "month=*.parquet")


def _dataset_glob(store_dir: str, dataset: str) -> str:
    return os.path.join(parquet_root(store_dir), dataset, "year=*.parquet")


def _corp_actions_glob(store_dir: str, market: str = "") -> str:
    root = parquet_root(store_dir)
    if market:
        return os.path.join(root, "corporate_actions", f"market={market}.parquet")
    return os.path.join(root, "corporate_actions", "market=*.parquet")


def _constituents_glob(store_dir: str, index_code: str = "") -> str:
    root = parquet_root(store_dir)
    if index_code:
        safe = str(index_code).strip().replace("/", "_").replace("\\", "_").replace("^", "_")
        return os.path.join(root, "index_constituents", f"index={safe}.parquet")
    return os.path.join(root, "index_constituents", "index=*.parquet")


def _corp_actions_cte_sql(store_dir: str, raw_cte: str, date_expr: str) -> tuple[str, str]:
    """
    Build DuckDB CTE SQL that enriches `is_raw=True` bars with dynamic adjustment factors
    from `parquet/corporate_actions/` via ASOF LEFT JOIN (`ca.ex_date <= bar_date`).

    Returns `(extra_cte_sql, enriched_cte_name)` so callers get zero-overhead passthrough
    when no `corporate_actions` files exist yet, and authoritative dynamic adjustment
    whenever corporate action events are present.
    """
    ca_pat = _corp_actions_glob(store_dir)
    if not _has_files(ca_pat):
        return (
            f"""latest AS (
                    SELECT symbol,
                           COALESCE(MAX(adj_factor) FILTER (WHERE is_raw AND adj_factor > 0), 1.0) AS latest_af
                    FROM {raw_cte}
                    GROUP BY symbol
                )""",
            raw_cte,
        )
    ca_src = _source_sql(ca_pat, ("symbol", "ex_date"), union_by_name=True)
    cte_sql = f"""_ca_raw AS (
                    SELECT symbol, ex_date,
                           COALESCE(adj_factor, 1.0) AS ca_af
                    FROM {ca_src}
                    WHERE adj_factor IS NOT NULL AND adj_factor > 0
                ),
                _ca_latest AS (
                    SELECT symbol,
                           MAX(ca_af) AS ca_max_af
                    FROM _ca_raw
                    GROUP BY symbol
                ),
                {raw_cte}_adj AS (
                    SELECT b.* EXCLUDE (adj_factor),
                           CASE
                             WHEN b.is_raw AND ca.ca_af IS NOT NULL AND ca.ca_af > 0 THEN ca.ca_af
                             WHEN b.is_raw AND cl.ca_max_af IS NOT NULL AND b.adj_factor <= 1.000001 THEN 1.0
                             ELSE b.adj_factor
                           END AS adj_factor
                    FROM {raw_cte} b
                    ASOF LEFT JOIN _ca_raw ca
                      ON b.symbol = ca.symbol AND {date_expr} >= ca.ex_date
                    LEFT JOIN _ca_latest cl
                      ON b.symbol = cl.symbol
                ),
                latest AS (
                    SELECT r.symbol,
                           GREATEST(
                               COALESCE(MAX(r.adj_factor) FILTER (WHERE r.is_raw AND r.adj_factor > 0), 1.0),
                               COALESCE(MAX(cl.ca_max_af), 1.0)
                           ) AS latest_af
                    FROM {raw_cte}_adj r
                    LEFT JOIN _ca_latest cl ON r.symbol = cl.symbol
                    GROUP BY r.symbol
                )"""
    return cte_sql, f"{raw_cte}_adj"


def _has_files(pattern: str) -> bool:
    return bool(glob.glob(pattern))


def _has_deltas(pattern: str) -> bool:
    return any("__delta_" in p for p in glob.glob(pattern))


def _sql_path(pattern: str) -> str:
    return pattern.replace("\\", "/").replace("'", "''")


def _source_sql(
    pattern: str,
    dedup_keys: tuple[str, ...],
    *,
    union_by_name: bool = True,
) -> str:
    """
    Build a DuckDB FROM-source expression for a Parquet glob.
    - When no `__delta_` files exist: direct zero-overhead `read_parquet(...)`.
    - When uncompacted `__delta_` files exist: deduplicate preferring the newest delta filename
      (`year=2026.parquet` < `year=2026__delta_<ts>_<seq>.parquet` lexicographically).
    """
    ubn = ", union_by_name=true" if union_by_name else ""
    sp = _sql_path(pattern)
    if not _has_deltas(pattern):
        return f"read_parquet('{sp}'{ubn})"
    keys = ", ".join(dedup_keys)
    return (
        f"(SELECT * EXCLUDE (filename) "
        f"FROM read_parquet('{sp}'{ubn}, filename=true) "
        f"QUALIFY ROW_NUMBER() OVER (PARTITION BY {keys} ORDER BY filename DESC) = 1)"
    )


def _duck_con():
    if duckdb is None:
        raise RuntimeError("DuckDB 未安装，无法查询 Parquet 数据仓")
    con = duckdb.connect(":memory:")
    try:
        con.execute("SET threads TO 4")
    except Exception:
        pass
    return con


def _shared_duck_con():
    """Thread-local persistent in-memory DuckDB connection for sub-millisecond dashboard reads."""
    if duckdb is None:
        raise RuntimeError("DuckDB 未安装，无法查询 Parquet 数据仓")
    con = getattr(_DUCK_TLS, "con", None)
    if con is None:
        con = duckdb.connect(":memory:")
        try:
            con.execute("SET threads TO 4")
        except Exception:
            pass
        _DUCK_TLS.con = con
    return con


def _reset_shared_duck_con() -> None:
    con = getattr(_DUCK_TLS, "con", None)
    _DUCK_TLS.con = None
    if con is not None:
        try:
            con.close()
        except Exception:
            pass


def _write_parquet_atomic(df: pd.DataFrame, path: str) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = f"{path}.tmp.{os.getpid()}.{threading.get_ident()}"
    try:
        table = pa.Table.from_pandas(df, preserve_index=False)
        pq.write_table(table, tmp, compression="zstd")
        # Retry briefly on Windows when concurrent DuckDB readers momentarily hold file handles
        for attempt in range(5):
            try:
                os.replace(tmp, path)
                break
            except PermissionError:
                if attempt == 4:
                    raise
                time.sleep(0.05 * (attempt + 1))
    finally:
        if os.path.isfile(tmp):
            try:
                os.remove(tmp)
            except OSError:
                pass


@contextlib.contextmanager
def _cross_process_lock(target_path: str):
    """Advisory cross-process file lock so server & .venv_quant worker never corrupt Parquet partitions."""
    lock_dir = os.path.dirname(target_path) or "."
    os.makedirs(lock_dir, exist_ok=True)
    lock_file = os.path.join(lock_dir, ".parquet.lock")
    fh = open(lock_file, "a+b")
    locked = False
    try:
        if os.name == "nt":
            import msvcrt
            for _ in range(200):
                try:
                    fh.seek(0)
                    msvcrt.locking(fh.fileno(), msvcrt.LK_NBLCK, 1)
                    locked = True
                    break
                except OSError:
                    time.sleep(0.05)
        else:
            import fcntl
            fcntl.flock(fh.fileno(), fcntl.LOCK_EX)
            locked = True
        yield
    finally:
        if locked:
            try:
                if os.name == "nt":
                    import msvcrt
                    fh.seek(0)
                    msvcrt.locking(fh.fileno(), msvcrt.LK_UNLCK, 1)
                else:
                    import fcntl
                    fcntl.flock(fh.fileno(), fcntl.LOCK_UN)
            except OSError:
                pass
        try:
            fh.close()
        except OSError:
            pass


def _delta_glob_for_base(part_path: str) -> str:
    stem = part_path[:-8] if part_path.endswith(".parquet") else part_path
    return f"{stem}__delta_*.parquet"


def _compact_partition(
    part_path: str,
    cols: list[str],
    dedup_keys: list[str],
    sort_cols: list[str],
    *,
    ascending: bool | list[bool] = True,
    normalizer=None,
    extra_chunk: pd.DataFrame | None = None,
) -> int:
    """Merge base partition + all `__delta_*.parquet` (+ optional extra_chunk) into one clean file."""
    delta_files = sorted(glob.glob(_delta_glob_for_base(part_path)))
    frames: list[pd.DataFrame] = []
    if os.path.isfile(part_path):
        try:
            old = pd.read_parquet(part_path)
            if normalizer is not None:
                old = normalizer(old)
            else:
                old = old[cols]
            if not old.empty:
                frames.append(old)
        except Exception:
            pass
    for dfp in delta_files:
        try:
            ddf = pd.read_parquet(dfp)
            if normalizer is not None:
                ddf = normalizer(ddf)
            else:
                ddf = ddf[cols]
            if not ddf.empty:
                frames.append(ddf)
        except Exception:
            continue
    if extra_chunk is not None and not extra_chunk.empty:
        frames.append(extra_chunk[cols].copy())
    if not frames:
        return 0
    merged = pd.concat(frames, ignore_index=True) if len(frames) > 1 else frames[0].copy()
    merged = merged.drop_duplicates(subset=dedup_keys, keep="last")
    merged = merged.sort_values(sort_cols, ascending=ascending, kind="mergesort")
    _write_parquet_atomic(merged, part_path)
    removed = 0
    for dfp in delta_files:
        try:
            os.remove(dfp)
            removed += 1
        except OSError:
            pass
    return removed


def _upsert_partition_smart(
    part_path: str,
    chunk: pd.DataFrame,
    cols: list[str],
    dedup_keys: list[str],
    sort_cols: list[str],
    *,
    ascending: bool | list[bool] = True,
    normalizer=None,
) -> bool:
    """
    Write-amplification-aware partition upsert (must be called under `_WRITE_LOCK`).
    Returns True if written as a lightweight delta file, False if full-partition merged.
    """
    global _DELTA_SEQ
    use_delta = False
    if os.path.isfile(part_path):
        try:
            base_sz = os.path.getsize(part_path)
            if base_sz >= _DELTA_MIN_BASE_BYTES and len(chunk) < 250_000:
                use_delta = True
        except OSError:
            use_delta = False

    with _cross_process_lock(part_path):
        if use_delta:
            clean_chunk = chunk[cols].drop_duplicates(subset=dedup_keys, keep="last")
            clean_chunk = clean_chunk.sort_values(sort_cols, ascending=ascending, kind="mergesort")
            _DELTA_SEQ = (_DELTA_SEQ + 1) % 10000
            stem = part_path[:-8] if part_path.endswith(".parquet") else part_path
            delta_path = f"{stem}__delta_{int(time.time() * 1000)}_{os.getpid()}_{_DELTA_SEQ:04d}.parquet"
            _write_parquet_atomic(clean_chunk, delta_path)
            _record_dq_stats(delta_writes=1)
            # Auto-compact once enough deltas accumulate on this partition
            if len(glob.glob(_delta_glob_for_base(part_path))) >= _DELTA_AUTO_COMPACT_COUNT:
                _compact_partition(
                    part_path, cols, dedup_keys, sort_cols, ascending=ascending, normalizer=normalizer
                )
            return True

        _compact_partition(
            part_path,
            cols,
            dedup_keys,
            sort_cols,
            ascending=ascending,
            normalizer=normalizer,
            extra_chunk=chunk,
        )
        _record_dq_stats(full_writes=1)
        return False


def compact_warehouse(store_dir: str, *, min_deltas: int = 1) -> dict[str, Any]:
    """Compact all pending `*__delta_*.parquet` partitions into clean sorted annual/monthly files."""
    t0 = time.perf_counter()
    root = parquet_root(store_dir)
    if not parquet_available() or not os.path.isdir(root):
        return {"ok": True, "compacted_partitions": 0, "removed_deltas": 0, "elapsed_ms": 0.0}

    groups: dict[str, list[str]] = {}
    for dirpath, _, filenames in os.walk(root):
        for fn in filenames:
            if "__delta_" in fn and fn.endswith(".parquet"):
                base_fn = fn.split("__delta_", 1)[0] + ".parquet"
                base_path = os.path.join(dirpath, base_fn)
                groups.setdefault(base_path, []).append(os.path.join(dirpath, fn))

    compacted = 0
    removed = 0
    with _WRITE_LOCK:
        for base_path, dfiles in groups.items():
            if len(dfiles) < max(1, int(min_deltas)):
                continue
            rel = os.path.relpath(base_path, root).replace("\\", "/")
            if rel.startswith("bars/"):
                rem = _compact_partition(
                    base_path, BAR_COLUMNS, ["symbol", "trade_date"], ["trade_date", "symbol"],
                    normalizer=_normalize_bars_df,
                )
            elif rel.startswith("bars_5m/"):
                rem = _compact_partition(
                    base_path, BARS_5M_COLUMNS, ["symbol", "trade_time"], ["trade_time", "symbol"],
                    normalizer=_normalize_bars_5m_df,
                )
            elif rel.startswith("daily_basic/"):
                rem = _compact_partition(
                    base_path, BASIC_COLUMNS, ["symbol", "trade_date"], ["trade_date", "symbol"],
                )
            elif rel.startswith("stk_limit/"):
                rem = _compact_partition(
                    base_path, LIMIT_COLUMNS, ["symbol", "trade_date"], ["trade_date", "symbol"],
                )
            elif rel.startswith("fundamentals/"):
                rem = _compact_partition(
                    base_path, FUNDAMENTAL_COLUMNS, ["symbol", "end_date", "ann_date"],
                    ["ann_date", "end_date", "symbol"],
                )
            elif rel.startswith("moneyflow/"):
                rem = _compact_partition(
                    base_path, MONEYFLOW_COLUMNS, ["symbol", "trade_date"], ["trade_date", "symbol"],
                )
            elif rel.startswith("announcements/"):
                rem = _compact_partition(
                    base_path, ANNOUNCEMENT_COLUMNS, ["symbol", "ann_id"], ["ann_date", "symbol"],
                    ascending=[False, True],
                )
            else:
                continue
            compacted += 1
            removed += rem

    return {
        "ok": True,
        "compacted_partitions": compacted,
        "removed_deltas": removed,
        "elapsed_ms": round((time.perf_counter() - t0) * 1000.0, 1),
    }


def _load_existing_seam_meta(store_dir: str, symbols: list[str]) -> dict[str, dict[str, Any]]:
    """Fetch compact per-symbol boundary metadata from existing Parquet bars for Silver seam validation."""
    if not symbols or not parquet_available():
        return {}
    bars_pat = _bars_glob(store_dir)
    if not _has_files(bars_pat):
        return {}
    clean_syms = list(dict.fromkeys(str(s).strip() for s in symbols if str(s).strip()))
    if not clean_syms:
        return {}
    src_sql = _source_sql(bars_pat, ("symbol", "trade_date"), union_by_name=True)
    con = _duck_con()
    try:
        con.register("_seam_syms", pd.DataFrame({"sym": clean_syms}))
        rows = con.execute(
            f"""SELECT symbol,
                       BOOL_OR(COALESCE(is_raw, false)) AS has_raw,
                       MAX(trade_date) AS last_date,
                       ARG_MAX(close, trade_date) FILTER (WHERE COALESCE(is_raw, false)) AS last_raw_close,
                       MAX(COALESCE(adj_factor, 1.0)) FILTER (WHERE COALESCE(is_raw, false) AND adj_factor > 0) AS last_adj_factor,
                       ARG_MAX(close, trade_date) FILTER (WHERE NOT COALESCE(is_raw, false)) AS last_nonraw_close
                FROM {src_sql}
                WHERE symbol IN (SELECT sym FROM _seam_syms)
                GROUP BY symbol"""
        ).fetchall()
        meta: dict[str, dict[str, Any]] = {}
        for r in rows:
            if not r[0]:
                continue
            meta[str(r[0])] = {
                "has_raw": bool(r[1]),
                "last_date": str(r[2] or "")[:10],
                "last_time": str(r[2] or "")[:10],
                "last_raw_close": float(r[3] or 0.0),
                "last_adj_factor": float(r[4] or 1.0),
                "last_nonraw_close": float(r[5] or 0.0),
            }
        return meta
    except Exception:
        return {}
    finally:
        con.close()


def _load_existing_5m_seam_meta(store_dir: str, symbols: list[str]) -> dict[str, dict[str, Any]]:
    """Fetch compact per-symbol boundary metadata from existing 5m Parquet bars for Silver seam validation."""
    if not symbols or not parquet_available():
        return {}
    bars_pat = _bars_5m_glob(store_dir)
    if not _has_files(bars_pat):
        return {}
    clean_syms = list(dict.fromkeys(str(s).strip() for s in symbols if str(s).strip()))
    if not clean_syms:
        return {}
    src_sql = _source_sql(bars_pat, ("symbol", "trade_time"), union_by_name=True)
    con = _duck_con()
    try:
        con.register("_seam_syms_5m", pd.DataFrame({"sym": clean_syms}))
        rows = con.execute(
            f"""SELECT symbol,
                       BOOL_OR(COALESCE(is_raw, false)) AS has_raw,
                       MAX(trade_time) AS last_time,
                       ARG_MAX(close, trade_time) FILTER (WHERE COALESCE(is_raw, false)) AS last_raw_close,
                       MAX(COALESCE(adj_factor, 1.0)) FILTER (WHERE COALESCE(is_raw, false) AND adj_factor > 0) AS last_adj_factor,
                       ARG_MAX(close, trade_time) FILTER (WHERE NOT COALESCE(is_raw, false)) AS last_nonraw_close
                FROM {src_sql}
                WHERE symbol IN (SELECT sym FROM _seam_syms_5m)
                GROUP BY symbol"""
        ).fetchall()
        meta: dict[str, dict[str, Any]] = {}
        for r in rows:
            if not r[0]:
                continue
            lt = str(r[2] or "")[:19]
            meta[str(r[0])] = {
                "has_raw": bool(r[1]),
                "last_date": lt[:10],
                "last_time": lt,
                "last_raw_close": float(r[3] or 0.0),
                "last_adj_factor": float(r[4] or 1.0),
                "last_nonraw_close": float(r[5] or 0.0),
            }
        return meta
    except Exception:
        return {}
    finally:
        con.close()


def get_symbol_raw_flags(store_dir: str, *, interval: str = "1d") -> dict[str, bool]:
    """Return {symbol: has_raw} from Parquet warehouse so sync preserves each symbol's adjustment basis."""
    if not parquet_available():
        return {}
    is_5m = str(interval or "1d").strip() == "5m"
    pat = _bars_5m_glob(store_dir) if is_5m else _bars_glob(store_dir)
    if not _has_files(pat):
        return {}
    tcol = "trade_time" if is_5m else "trade_date"
    src_sql = _source_sql(pat, ("symbol", tcol), union_by_name=True)
    con = _duck_con()
    try:
        rows = con.execute(
            f"SELECT symbol, BOOL_OR(COALESCE(is_raw, false)) FROM {src_sql} GROUP BY symbol"
        ).fetchall()
        return {str(r[0]): bool(r[1]) for r in rows if r[0]}
    except Exception:
        return {}
    finally:
        con.close()


def _normalize_bars_df(rows_or_df: list[dict] | pd.DataFrame) -> pd.DataFrame:
    df = rows_or_df.copy() if isinstance(rows_or_df, pd.DataFrame) else pd.DataFrame(rows_or_df)
    if df.empty:
        return pd.DataFrame(columns=BAR_COLUMNS)
    for c in ("symbol", "secid", "trade_date", "name", "market", "industry", "source"):
        if c not in df.columns:
            df[c] = ""
        df[c] = df[c].fillna("").astype(str)
    df["trade_date"] = df["trade_date"].str.slice(0, 10)
    df = df[(df["symbol"] != "") & (df["trade_date"].str.len() == 10)]
    if df.empty:
        return pd.DataFrame(columns=BAR_COLUMNS)
    for c in ("open", "high", "low", "close", "volume", "amount", "adj_factor", "pct_chg"):
        if c not in df.columns:
            df[c] = 1.0 if c == "adj_factor" else 0.0
        df[c] = pd.to_numeric(df[c], errors="coerce")
    df["adj_factor"] = df["adj_factor"].fillna(1.0)
    df.loc[df["adj_factor"] <= 0, "adj_factor"] = 1.0
    if "is_raw" not in df.columns:
        df["is_raw"] = False
    df["is_raw"] = df["is_raw"].fillna(False).astype(bool)
    df.loc[df["market"] == "", "market"] = "UNKNOWN"
    return df[BAR_COLUMNS]


def upsert_bars(
    store_dir: str,
    rows_or_df: list[dict] | pd.DataFrame,
    *,
    validate_seam: bool = True,
) -> int:
    """
    Upsert daily OHLCV bars into `parquet/bars/market=<M>/year=<Y>.parquet`.
    Applies Silver-layer OHLCV sanity cleaning + cross-source adjustment seam guard
    and uses delta partitioning on large (>4 MB) base partitions to avoid write amplification.
    """
    if not parquet_available():
        return 0
    df = _normalize_bars_df(rows_or_df)
    if df.empty:
        return 0

    # Silver-layer OHLCV sanity cleaning
    try:
        from data_hub.silver_dq import clean_bars_silver, guard_adjustment_seam
        df, dq_rep = clean_bars_silver(df, time_col="trade_date")
        _record_dq_stats(dq=dq_rep)
    except Exception:
        guard_adjustment_seam = None  # type: ignore[assignment]

    if df.empty:
        return 0

    # Cross-source adjustment seam guard for ALL incoming symbols (guards raw downgrade,
    # missing-factor cliffs, non-raw split cliffs, and raw-into-nonraw mix-ups).
    if validate_seam and guard_adjustment_seam is not None:
        try:
            check_syms = df["symbol"].unique().tolist()
            if check_syms:
                existing_meta = _load_existing_seam_meta(store_dir, check_syms)
                if existing_meta:
                    df, seam_rep = guard_adjustment_seam(df, existing_meta, time_col="trade_date")
                    _record_dq_stats(seam=seam_rep)
        except Exception:
            pass

    if df.empty:
        return 0

    df["_year"] = df["trade_date"].str.slice(0, 4)
    total_written = 0
    with _WRITE_LOCK:
        for (mkt, yr), grp in df.groupby(["market", "_year"], sort=False):
            if not yr or len(yr) != 4:
                continue
            safe_mkt = str(mkt or "UNKNOWN").replace("/", "_").replace("\\", "_")
            part_path = os.path.join(parquet_root(store_dir), "bars", f"market={safe_mkt}", f"year={yr}.parquet")
            chunk = grp[BAR_COLUMNS].copy()
            total_written += len(chunk)
            _upsert_partition_smart(
                part_path,
                chunk,
                BAR_COLUMNS,
                ["symbol", "trade_date"],
                ["trade_date", "symbol"],
                normalizer=_normalize_bars_df,
            )
    return total_written


def upsert_daily_basic(store_dir: str, rows_or_df: list[dict] | pd.DataFrame) -> int:
    if not parquet_available():
        return 0
    df = rows_or_df.copy() if isinstance(rows_or_df, pd.DataFrame) else pd.DataFrame(rows_or_df)
    if df.empty:
        return 0
    for c in ("symbol", "trade_date"):
        if c not in df.columns:
            return 0
        df[c] = df[c].fillna("").astype(str)
    df["trade_date"] = df["trade_date"].str.slice(0, 10)
    df = df[(df["symbol"] != "") & (df["trade_date"].str.len() == 10)]
    if df.empty:
        return 0
    for c in BASIC_COLUMNS[2:]:
        if c not in df.columns:
            df[c] = np.nan
        df[c] = pd.to_numeric(df[c], errors="coerce")
    df = df[BASIC_COLUMNS]
    df["_year"] = df["trade_date"].str.slice(0, 4)
    written = 0
    with _WRITE_LOCK:
        for yr, grp in df.groupby("_year", sort=False):
            if not yr or len(yr) != 4:
                continue
            part_path = os.path.join(parquet_root(store_dir), "daily_basic", f"year={yr}.parquet")
            chunk = grp[BASIC_COLUMNS].copy()
            written += len(chunk)
            _upsert_partition_smart(
                part_path,
                chunk,
                BASIC_COLUMNS,
                ["symbol", "trade_date"],
                ["trade_date", "symbol"],
            )
    return written


def upsert_stk_limit(store_dir: str, rows_or_df: list[dict] | pd.DataFrame) -> int:
    if not parquet_available():
        return 0
    df = rows_or_df.copy() if isinstance(rows_or_df, pd.DataFrame) else pd.DataFrame(rows_or_df)
    if df.empty:
        return 0
    for c in ("symbol", "trade_date"):
        if c not in df.columns:
            return 0
        df[c] = df[c].fillna("").astype(str)
    df["trade_date"] = df["trade_date"].str.slice(0, 10)
    df = df[(df["symbol"] != "") & (df["trade_date"].str.len() == 10)]
    if df.empty:
        return 0
    for c in ("up_limit", "down_limit"):
        if c not in df.columns:
            df[c] = np.nan
        df[c] = pd.to_numeric(df[c], errors="coerce")
    df = df[LIMIT_COLUMNS]
    df["_year"] = df["trade_date"].str.slice(0, 4)
    written = 0
    with _WRITE_LOCK:
        for yr, grp in df.groupby("_year", sort=False):
            if not yr or len(yr) != 4:
                continue
            part_path = os.path.join(parquet_root(store_dir), "stk_limit", f"year={yr}.parquet")
            chunk = grp[LIMIT_COLUMNS].copy()
            written += len(chunk)
            _upsert_partition_smart(
                part_path,
                chunk,
                LIMIT_COLUMNS,
                ["symbol", "trade_date"],
                ["trade_date", "symbol"],
            )
    return written


def upsert_fundamentals(store_dir: str, rows_or_df: list[dict] | pd.DataFrame) -> int:
    if not parquet_available():
        return 0
    df = rows_or_df.copy() if isinstance(rows_or_df, pd.DataFrame) else pd.DataFrame(rows_or_df)
    if df.empty:
        return 0
    for c in ("symbol", "ann_date", "end_date"):
        if c not in df.columns:
            return 0
        df[c] = df[c].fillna("").astype(str).str.slice(0, 10)
    df = df[(df["symbol"] != "") & (df["end_date"].str.len() == 10)]
    if df.empty:
        return 0
    # Fallback ann_date to end_date + 45d if missing (never earlier than report period end)
    missing_ann = df["ann_date"].str.len() != 10
    if missing_ann.any():
        est = pd.to_datetime(df.loc[missing_ann, "end_date"], errors="coerce") + pd.Timedelta(days=45)
        df.loc[missing_ann, "ann_date"] = est.dt.strftime("%Y-%m-%d").fillna(df.loc[missing_ann, "end_date"])
    for c in FUNDAMENTAL_VALUE_COLS:
        if c not in df.columns:
            df[c] = np.nan
        df[c] = pd.to_numeric(df[c], errors="coerce")
    df = df[FUNDAMENTAL_COLUMNS]
    df["_year"] = df["end_date"].str.slice(0, 4)
    written = 0
    with _WRITE_LOCK:
        for yr, grp in df.groupby("_year", sort=False):
            if not yr or len(yr) != 4:
                continue
            part_path = os.path.join(parquet_root(store_dir), "fundamentals", f"year={yr}.parquet")
            chunk = grp[FUNDAMENTAL_COLUMNS].copy()
            written += len(chunk)
            _upsert_partition_smart(
                part_path,
                chunk,
                FUNDAMENTAL_COLUMNS,
                ["symbol", "end_date", "ann_date"],
                ["ann_date", "end_date", "symbol"],
            )
    return written


def _normalize_bars_5m_df(rows_or_df: list[dict] | pd.DataFrame) -> pd.DataFrame:
    df = rows_or_df.copy() if isinstance(rows_or_df, pd.DataFrame) else pd.DataFrame(rows_or_df)
    if df.empty:
        return pd.DataFrame(columns=BARS_5M_COLUMNS)
    if "trade_time" not in df.columns and "time" in df.columns:
        df["trade_time"] = df["time"]
    for c in ("symbol", "secid", "trade_time", "name", "market", "industry", "source"):
        if c not in df.columns:
            df[c] = ""
        df[c] = df[c].fillna("").astype(str)
    df["trade_time"] = df["trade_time"].str.slice(0, 19)
    df = df[(df["symbol"] != "") & (df["trade_time"].str.len() >= 16)]
    if df.empty:
        return pd.DataFrame(columns=BARS_5M_COLUMNS)
    for c in ("open", "high", "low", "close", "volume", "amount", "adj_factor", "pct_chg"):
        if c not in df.columns:
            df[c] = 1.0 if c == "adj_factor" else 0.0
        df[c] = pd.to_numeric(df[c], errors="coerce")
    df["adj_factor"] = df["adj_factor"].fillna(1.0)
    df.loc[df["adj_factor"] <= 0, "adj_factor"] = 1.0
    if "is_raw" not in df.columns:
        df["is_raw"] = False
    df["is_raw"] = df["is_raw"].fillna(False).astype(bool)
    df.loc[df["market"] == "", "market"] = "UNKNOWN"
    return df[BARS_5M_COLUMNS]


def upsert_bars_5m(
    store_dir: str,
    rows_or_df: list[dict] | pd.DataFrame,
    *,
    validate_seam: bool = True,
) -> int:
    """Upsert 5-minute OHLCV bars into `parquet/bars_5m/market=<M>/year=<Y>/month=<MM>.parquet`."""
    if not parquet_available():
        return 0
    df = _normalize_bars_5m_df(rows_or_df)
    if df.empty:
        return 0
    try:
        from data_hub.silver_dq import clean_bars_silver, guard_adjustment_seam
        df, dq_rep = clean_bars_silver(df, time_col="trade_time")
        _record_dq_stats(dq=dq_rep)
    except Exception:
        guard_adjustment_seam = None  # type: ignore[assignment]
    if df.empty:
        return 0
    if validate_seam and guard_adjustment_seam is not None:
        try:
            check_syms = df["symbol"].unique().tolist()
            if check_syms:
                existing_meta = _load_existing_5m_seam_meta(store_dir, check_syms)
                if existing_meta:
                    df, seam_rep = guard_adjustment_seam(df, existing_meta, time_col="trade_time")
                    _record_dq_stats(seam=seam_rep)
        except Exception:
            pass
    if df.empty:
        return 0
    df["_year"] = df["trade_time"].str.slice(0, 4)
    df["_month"] = df["trade_time"].str.slice(5, 7)
    written = 0
    with _WRITE_LOCK:
        for (mkt, yr, mo), grp in df.groupby(["market", "_year", "_month"], sort=False):
            if len(yr) != 4 or len(mo) != 2:
                continue
            safe_mkt = str(mkt or "UNKNOWN").replace("/", "_").replace("\\", "_")
            part_path = os.path.join(
                parquet_root(store_dir), "bars_5m", f"market={safe_mkt}", f"year={yr}", f"month={mo}.parquet"
            )
            chunk = grp[BARS_5M_COLUMNS].copy()
            written += len(chunk)
            _upsert_partition_smart(
                part_path,
                chunk,
                BARS_5M_COLUMNS,
                ["symbol", "trade_time"],
                ["trade_time", "symbol"],
                normalizer=_normalize_bars_5m_df,
            )
    return written


def upsert_corporate_actions(store_dir: str, rows_or_df: list[dict] | pd.DataFrame) -> int:
    """Upsert corporate action events (dividends, splits, rights issues, cumulative adj_factor) into Parquet."""
    if not parquet_available():
        return 0
    df = rows_or_df.copy() if isinstance(rows_or_df, pd.DataFrame) else pd.DataFrame(rows_or_df)
    if df.empty:
        return 0
    for c in ("symbol", "ex_date", "market", "source"):
        if c not in df.columns:
            df[c] = ""
        df[c] = df[c].fillna("").astype(str)
    df["ex_date"] = df["ex_date"].str.slice(0, 10)
    df = df[(df["symbol"] != "") & (df["ex_date"].str.len() == 10)]
    if df.empty:
        return 0
    for c in ("cash_div", "bonus_share", "rights_issue", "rights_price", "split_ratio", "adj_factor"):
        if c not in df.columns:
            df[c] = 1.0 if c in ("split_ratio", "adj_factor") else 0.0
        df[c] = pd.to_numeric(df[c], errors="coerce")
    df["split_ratio"] = df["split_ratio"].fillna(1.0)
    df.loc[df["split_ratio"] <= 0, "split_ratio"] = 1.0
    df["adj_factor"] = df["adj_factor"].fillna(1.0)
    df.loc[df["adj_factor"] <= 0, "adj_factor"] = 1.0
    for c in ("cash_div", "bonus_share", "rights_issue", "rights_price"):
        df[c] = df[c].fillna(0.0)
    df.loc[df["market"] == "", "market"] = "UNKNOWN"

    written = 0
    with _WRITE_LOCK:
        for mkt, grp in df.groupby("market", sort=False):
            safe_mkt = str(mkt or "UNKNOWN").replace("/", "_").replace("\\", "_")
            part_path = os.path.join(parquet_root(store_dir), "corporate_actions", f"market={safe_mkt}.parquet")
            chunk = grp[CORP_ACTION_COLUMNS].copy()
            written += len(chunk)
            _upsert_partition_smart(
                part_path,
                chunk,
                CORP_ACTION_COLUMNS,
                ["symbol", "ex_date"],
                ["symbol", "ex_date"],
            )
    return written


def query_corporate_actions(
    store_dir: str,
    symbol: str,
    *,
    start_date: str = "",
    end_date: str = "",
) -> list[dict[str, Any]]:
    """Query stored corporate actions for a single symbol."""
    if not parquet_available() or not symbol:
        return []
    pat = _corp_actions_glob(store_dir)
    if not _has_files(pat):
        return []
    con = _shared_duck_con()
    try:
        where = ["symbol = ?"]
        params: list[Any] = [str(symbol).strip()]
        if start_date:
            where.append("ex_date >= ?")
            params.append(start_date[:10])
        if end_date:
            where.append("ex_date <= ?")
            params.append(end_date[:10])
        df = con.execute(
            f"""SELECT {", ".join(CORP_ACTION_COLUMNS)}
                FROM {_source_sql(pat, ("symbol", "ex_date"), union_by_name=True)}
                WHERE {" AND ".join(where)}
                ORDER BY ex_date ASC""",
            params,
        ).df()
        return df.to_dict(orient="records") if not df.empty else []
    except Exception:
        return []


def upsert_index_constituents(store_dir: str, rows_or_df: list[dict] | pd.DataFrame) -> int:
    """Upsert Point-in-Time historical index constituent snapshots into `parquet/index_constituents/`."""
    if not parquet_available():
        return 0
    df = rows_or_df.copy() if isinstance(rows_or_df, pd.DataFrame) else pd.DataFrame(rows_or_df)
    if df.empty:
        return 0
    for c in ("index_code", "symbol", "effective_date", "expire_date", "source"):
        if c not in df.columns:
            df[c] = ""
        df[c] = df[c].fillna("").astype(str)
    df["effective_date"] = df["effective_date"].str.slice(0, 10)
    df["expire_date"] = df["expire_date"].str.slice(0, 10)
    df = df[(df["index_code"] != "") & (df["symbol"] != "") & (df["effective_date"].str.len() == 10)]
    if df.empty:
        return 0
    if "weight" not in df.columns:
        df["weight"] = 0.0
    df["weight"] = pd.to_numeric(df["weight"], errors="coerce").fillna(0.0)

    written = 0
    with _WRITE_LOCK:
        for idx_code, grp in df.groupby("index_code", sort=False):
            safe_idx = str(idx_code).strip().replace("/", "_").replace("\\", "_").replace("^", "_")
            part_path = os.path.join(parquet_root(store_dir), "index_constituents", f"index={safe_idx}.parquet")
            chunk = grp[CONSTITUENT_COLUMNS].copy()
            written += len(chunk)
            _upsert_partition_smart(
                part_path,
                chunk,
                CONSTITUENT_COLUMNS,
                ["index_code", "symbol", "effective_date"],
                ["effective_date", "symbol"],
            )
    return written


def _normalize_index_code(index_or_universe: str) -> str:
    k = str(index_or_universe or "").strip().upper()
    return {
        "HS300": "000300.SH",
        "HS300_FULL": "000300.SH",
        "000300": "000300.SH",
        "000300.SH": "000300.SH",
        "ZZ500": "000905.SH",
        "000905": "000905.SH",
        "000905.SH": "000905.SH",
        "SZ50": "000016.SH",
        "000016": "000016.SH",
        "000016.SH": "000016.SH",
        "SP500": "^GSPC",
        "NDX100": "^NDX",
        "HSI": "^HSI",
    }.get(k, str(index_or_universe or "").strip())


def query_index_constituents_as_of(store_dir: str, index_code: str, as_of_date: str) -> list[str]:
    """Return exact Point-in-Time constituent symbols of `index_code` active on `as_of_date`."""
    if not parquet_available():
        return []
    idx = _normalize_index_code(index_code)
    pat = _constituents_glob(store_dir, idx)
    if not _has_files(pat):
        return []
    as_of = str(as_of_date or "")[:10]
    con = _shared_duck_con()
    try:
        src = _source_sql(pat, ("index_code", "symbol", "effective_date"), union_by_name=True)
        row_d = con.execute(
            f"""SELECT MAX(effective_date) FROM {src}
                WHERE index_code = ? AND effective_date <= ?""",
            [idx, as_of],
        ).fetchone()
        snap_d = str(row_d[0] or "") if row_d else ""
        if not snap_d:
            # Earliest available snapshot if query precedes first rebalance date
            row_e = con.execute(
                f"SELECT MIN(effective_date) FROM {src} WHERE index_code = ?",
                [idx],
            ).fetchone()
            snap_d = str(row_e[0] or "") if row_e else ""
        if not snap_d:
            return []
        rows = con.execute(
            f"""SELECT DISTINCT symbol FROM {src}
                WHERE index_code = ? AND effective_date = ?
                  AND (expire_date = '' OR expire_date >= ?)
                ORDER BY symbol""",
            [idx, snap_d, as_of],
        ).fetchall()
        return [str(r[0]) for r in rows if r[0]]
    except Exception:
        return []


def query_index_constituents_union(
    store_dir: str,
    index_code: str,
    *,
    start_date: str = "",
    end_date: str = "",
) -> list[str]:
    """Return union of ALL symbols that were ever constituents of `index_code` over `[start_date, end_date]`."""
    if not parquet_available():
        return []
    idx = _normalize_index_code(index_code)
    pat = _constituents_glob(store_dir, idx)
    if not _has_files(pat):
        return []
    con = _shared_duck_con()
    try:
        src = _source_sql(pat, ("index_code", "symbol", "effective_date"), union_by_name=True)
        snaps = [
            str(r[0])
            for r in con.execute(
                f"SELECT DISTINCT effective_date FROM {src} WHERE index_code = ? ORDER BY effective_date ASC",
                [idx],
            ).fetchall()
            if r[0]
        ]
        if not snaps:
            return []
        sd = str(start_date or "")[:10]
        ed = str(end_date or "")[:10]
        # Keep the latest snapshot <= start_date plus all snapshots inside [start_date, end_date]
        chosen: list[str] = []
        prior = [d for d in snaps if (not sd or d <= sd)]
        if prior:
            chosen.append(prior[-1])
        for d in snaps:
            if (not sd or d >= sd) and (not ed or d <= ed) and d not in chosen:
                chosen.append(d)
        if not chosen:
            chosen = [snaps[0]]
        ph = ",".join("?" for _ in chosen)
        rows = con.execute(
            f"""SELECT DISTINCT symbol FROM {src}
                WHERE index_code = ? AND effective_date IN ({ph})
                ORDER BY symbol""",
            [idx] + chosen,
        ).fetchall()
        return [str(r[0]) for r in rows if r[0]]
    except Exception:
        return []


def build_pit_constituent_mask(
    store_dir: str,
    index_code: str,
    dates_index: pd.DatetimeIndex,
    symbols: list[str],
) -> pd.DataFrame | None:
    """
    Build a survivorship-bias-free boolean DataFrame `(dates_index x symbols)` where
    `mask.loc[dt, sym]` is True iff `sym` belonged to `index_code` on date `dt`.
    Returns None if no historical snapshots exist for `index_code`.
    """
    if not parquet_available() or len(dates_index) == 0 or not symbols:
        return None
    idx = _normalize_index_code(index_code)
    pat = _constituents_glob(store_dir, idx)
    if not _has_files(pat):
        return None
    con = _shared_duck_con()
    try:
        src = _source_sql(pat, ("index_code", "symbol", "effective_date"), union_by_name=True)
        df = con.execute(
            f"""SELECT effective_date, expire_date, symbol
                FROM {src}
                WHERE index_code = ?
                ORDER BY effective_date ASC""",
            [idx],
        ).df()
    except Exception:
        return None
    if df.empty:
        return None

    # Group snapshot dates -> set of member symbols
    snap_dates: list[str] = []
    snap_members: list[set[str]] = []
    for eff_d, grp in df.groupby("effective_date", sort=True):
        snap_dates.append(str(eff_d)[:10])
        snap_members.append(set(grp["symbol"].astype(str).tolist()))
    if not snap_dates:
        return None

    sym_to_col = {str(s): i for i, s in enumerate(symbols)}
    mat = np.zeros((len(dates_index), len(symbols)), dtype=bool)
    date_strs = [pd.Timestamp(d).strftime("%Y-%m-%d") for d in dates_index]

    import bisect as _bisect

    for r_i, ds in enumerate(date_strs):
        pos = _bisect.bisect_right(snap_dates, ds) - 1
        if pos < 0:
            pos = 0
        for s in snap_members[pos]:
            c_i = sym_to_col.get(s)
            if c_i is not None:
                mat[r_i, c_i] = True
    return pd.DataFrame(mat, index=dates_index, columns=symbols)


def upsert_moneyflow(store_dir: str, rows_or_df: list[dict] | pd.DataFrame) -> int:
    if not parquet_available():
        return 0
    df = rows_or_df.copy() if isinstance(rows_or_df, pd.DataFrame) else pd.DataFrame(rows_or_df)
    if df.empty:
        return 0
    for c in ("symbol", "trade_date", "source"):
        if c not in df.columns:
            df[c] = ""
        df[c] = df[c].fillna("").astype(str)
    df["trade_date"] = df["trade_date"].str.slice(0, 10)
    df = df[(df["symbol"] != "") & (df["trade_date"].str.len() == 10)]
    if df.empty:
        return 0
    for c in ("main_net_inflow", "main_net_pct", "super_large_net", "large_net", "medium_net", "small_net"):
        if c not in df.columns:
            df[c] = 0.0
        df[c] = pd.to_numeric(df[c], errors="coerce").fillna(0.0)
    df = df[MONEYFLOW_COLUMNS]
    df["_year"] = df["trade_date"].str.slice(0, 4)
    written = 0
    with _WRITE_LOCK:
        for yr, grp in df.groupby("_year", sort=False):
            if len(yr) != 4:
                continue
            part_path = os.path.join(parquet_root(store_dir), "moneyflow", f"year={yr}.parquet")
            chunk = grp[MONEYFLOW_COLUMNS].copy()
            written += len(chunk)
            _upsert_partition_smart(
                part_path,
                chunk,
                MONEYFLOW_COLUMNS,
                ["symbol", "trade_date"],
                ["trade_date", "symbol"],
            )
    return written


def upsert_announcements(store_dir: str, rows_or_df: list[dict] | pd.DataFrame) -> int:
    if not parquet_available():
        return 0
    df = rows_or_df.copy() if isinstance(rows_or_df, pd.DataFrame) else pd.DataFrame(rows_or_df)
    if df.empty:
        return 0
    for c in ANNOUNCEMENT_COLUMNS:
        if c not in df.columns:
            df[c] = ""
        df[c] = df[c].fillna("").astype(str)
    df["ann_date"] = df["ann_date"].str.slice(0, 10)
    df = df[(df["symbol"] != "") & (df["ann_date"].str.len() == 10) & (df["title"] != "")]
    if df.empty:
        return 0
    df = df[ANNOUNCEMENT_COLUMNS]
    df["_year"] = df["ann_date"].str.slice(0, 4)
    written = 0
    with _WRITE_LOCK:
        for yr, grp in df.groupby("_year", sort=False):
            if len(yr) != 4:
                continue
            part_path = os.path.join(parquet_root(store_dir), "announcements", f"year={yr}.parquet")
            chunk = grp[ANNOUNCEMENT_COLUMNS].copy()
            written += len(chunk)
            _upsert_partition_smart(
                part_path,
                chunk,
                ANNOUNCEMENT_COLUMNS,
                ["symbol", "ann_id"],
                ["ann_date", "symbol"],
                ascending=[False, True],
            )
    return written


def save_raw_snapshot(store_dir: str, source: str, dataset: str, date_str: str, rows: list[dict[str, Any]]) -> str:
    """Optional ODS Raw Landing Zone archive (`raw/{source}/{dataset}/{date}.jsonl`)."""
    if not rows:
        return ""
    import json as _json
    safe_src = str(source or "unknown").replace(":", "_").replace("/", "_")
    safe_ds = str(dataset or "data").replace("/", "_")
    safe_d = str(date_str or time.strftime("%Y-%m-%d"))[:10]
    raw_dir = os.path.join(os.path.abspath(store_dir), "raw", safe_src, safe_ds)
    os.makedirs(raw_dir, exist_ok=True)
    path = os.path.join(raw_dir, f"{safe_d}.jsonl")
    with open(path, "a", encoding="utf-8") as f:
        for r in rows:
            f.write(_json.dumps(r, ensure_ascii=False, default=str) + "\n")
    return path


def migrate_sqlite_to_parquet_once(db_path: str, store_dir: str) -> dict[str, Any]:
    """Losslessly copy existing SQLite quant tables into Parquet partitions once."""
    if not parquet_available() or not db_path or not os.path.isfile(db_path):
        return {"migrated": False, "reason": "unavailable"}

    con = sqlite3.connect(db_path, timeout=30.0)
    con.row_factory = sqlite3.Row
    try:
        con.execute(
            """CREATE TABLE IF NOT EXISTS o2_migrations (
                   name TEXT PRIMARY KEY,
                   applied_at INTEGER NOT NULL,
                   note TEXT NOT NULL DEFAULT ''
               )"""
        )
        done = con.execute(
            "SELECT 1 FROM o2_migrations WHERE name='migrate_sqlite_to_parquet_v2'"
        ).fetchone()
        if done and _has_files(_bars_glob(store_dir)):
            return {"migrated": False, "reason": "already_done"}

        bars_migrated = 0
        basic_migrated = 0
        limit_migrated = 0

        # Check if SQLite has market_bars
        tbls = {r[0] for r in con.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()}
        if "market_bars" in tbls:
            years = [
                str(r[0]) for r in con.execute(
                    "SELECT DISTINCT substr(trade_date, 1, 4) FROM market_bars WHERE interval='1d' ORDER BY 1"
                ).fetchall()
                if r[0] and len(str(r[0])) == 4
            ]
            for yr in years:
                df = pd.read_sql_query(
                    """SELECT symbol, secid, trade_date, name, market, industry,
                              open, high, low, close, volume, amount, adj_factor, pct_chg, source
                       FROM market_bars
                       WHERE interval='1d' AND trade_date >= ? AND trade_date <= ?""",
                    con,
                    params=[f"{yr}-01-01", f"{yr}-12-31"],
                )
                if not df.empty:
                    df["is_raw"] = False
                    bars_migrated += upsert_bars(store_dir, df)

        if "market_daily_basic" in tbls:
            years = [
                str(r[0]) for r in con.execute(
                    "SELECT DISTINCT substr(trade_date, 1, 4) FROM market_daily_basic ORDER BY 1"
                ).fetchall()
                if r[0] and len(str(r[0])) == 4
            ]
            for yr in years:
                df = pd.read_sql_query(
                    """SELECT symbol, trade_date, pe_ttm, pb, ps_ttm, dv_ttm,
                              total_mv, circ_mv, turnover_rate_f, volume_ratio
                       FROM market_daily_basic
                       WHERE trade_date >= ? AND trade_date <= ?""",
                    con,
                    params=[f"{yr}-01-01", f"{yr}-12-31"],
                )
                if not df.empty:
                    basic_migrated += upsert_daily_basic(store_dir, df)

        if "market_stk_limit" in tbls:
            years = [
                str(r[0]) for r in con.execute(
                    "SELECT DISTINCT substr(trade_date, 1, 4) FROM market_stk_limit ORDER BY 1"
                ).fetchall()
                if r[0] and len(str(r[0])) == 4
            ]
            for yr in years:
                df = pd.read_sql_query(
                    """SELECT symbol, trade_date, up_limit, down_limit
                       FROM market_stk_limit
                       WHERE trade_date >= ? AND trade_date <= ?""",
                    con,
                    params=[f"{yr}-01-01", f"{yr}-12-31"],
                )
                if not df.empty:
                    limit_migrated += upsert_stk_limit(store_dir, df)

        note = f"bars={bars_migrated};basic={basic_migrated};limit={limit_migrated}"
        con.execute(
            "INSERT OR REPLACE INTO o2_migrations(name, applied_at, note) VALUES ('migrate_sqlite_to_parquet_v2', ?, ?)",
            (int(time.time()), note),
        )
        con.commit()
        return {"migrated": True, "bars": bars_migrated, "basic": basic_migrated, "limit": limit_migrated}
    finally:
        con.close()


def disk_usage_mb(store_dir: str) -> float:
    root = parquet_root(store_dir)
    if not os.path.isdir(root):
        return 0.0
    total = 0
    for dirpath, _, filenames in os.walk(root):
        for fn in filenames:
            if fn.endswith(".parquet"):
                try:
                    total += os.path.getsize(os.path.join(dirpath, fn))
                except OSError:
                    pass
    return round(total / (1024 * 1024), 2)


def get_store_stats(store_dir: str) -> dict[str, Any]:
    out = {
        "exists": False,
        "engine": "Parquet + DuckDB",
        "total_rows": 0,
        "symbols": 0,
        "min_date": "",
        "max_date": "",
        "bars_5m_rows": 0,
        "bars_5m_symbols": 0,
        "bars_5m_min_date": "",
        "bars_5m_max_date": "",
        "basic_rows": 0,
        "limit_rows": 0,
        "fundamental_rows": 0,
        "fundamental_symbols": 0,
        "fundamental_max_period": "",
        "moneyflow_rows": 0,
        "announcement_rows": 0,
        "disk_mb": disk_usage_mb(store_dir),
        "markets": {},
    }
    if not parquet_available():
        return out
    bars_pat = _bars_glob(store_dir)
    bars_5m_pat = _bars_5m_glob(store_dir)
    has_1d = _has_files(bars_pat)
    has_5m = _has_files(bars_5m_pat)
    if not has_1d and not has_5m:
        return out

    con = _duck_con()
    try:
        if has_1d:
            bars_src = _source_sql(bars_pat, ("symbol", "trade_date"), union_by_name=True)
            rows = con.execute(
                f"""SELECT market, COUNT(*), COUNT(DISTINCT symbol), MIN(trade_date), MAX(trade_date),
                           GROUPING(market) AS is_total
                    FROM {bars_src}
                    GROUP BY GROUPING SETS ((), (market))
                    ORDER BY is_total DESC, market"""
            ).fetchall()
            for r in rows:
                if int(r[5] or 0) == 1:
                    if r[1]:
                        out["exists"] = True
                        out["total_rows"] = int(r[1] or 0)
                        out["symbols"] = int(r[2] or 0)
                        out["min_date"] = str(r[3] or "")[:10]
                        out["max_date"] = str(r[4] or "")[:10]
                else:
                    out["markets"][str(r[0] or "")] = {
                        "symbols": int(r[2] or 0),
                        "rows": int(r[1] or 0),
                        "min_date": str(r[3] or "")[:10],
                        "max_date": str(r[4] or "")[:10],
                    }

        if has_5m:
            m5_src = _source_sql(bars_5m_pat, ("symbol", "trade_time"), union_by_name=True)
            r5 = con.execute(
                f"""SELECT COUNT(*), COUNT(DISTINCT symbol), MIN(trade_time), MAX(trade_time)
                    FROM {m5_src}"""
            ).fetchone()
            if r5 and r5[0]:
                out["exists"] = True
                out["bars_5m_rows"] = int(r5[0] or 0)
                out["bars_5m_symbols"] = int(r5[1] or 0)
                out["bars_5m_min_date"] = str(r5[2] or "")[:10]
                out["bars_5m_max_date"] = str(r5[3] or "")[:10]

        basic_pat = _dataset_glob(store_dir, "daily_basic")
        if _has_files(basic_pat):
            out["basic_rows"] = int(
                con.execute(f"SELECT COUNT(*) FROM {_source_sql(basic_pat, ('symbol', 'trade_date'), union_by_name=False)}").fetchone()[0] or 0
            )
        limit_pat = _dataset_glob(store_dir, "stk_limit")
        if _has_files(limit_pat):
            out["limit_rows"] = int(
                con.execute(f"SELECT COUNT(*) FROM {_source_sql(limit_pat, ('symbol', 'trade_date'), union_by_name=False)}").fetchone()[0] or 0
            )
        fund_pat = _dataset_glob(store_dir, "fundamentals")
        if _has_files(fund_pat):
            fr = con.execute(
                f"SELECT COUNT(*), COUNT(DISTINCT symbol), MAX(end_date) FROM {_source_sql(fund_pat, ('symbol', 'end_date', 'ann_date'), union_by_name=False)}"
            ).fetchone()
            if fr:
                out["fundamental_rows"] = int(fr[0] or 0)
                out["fundamental_symbols"] = int(fr[1] or 0)
                out["fundamental_max_period"] = str(fr[2] or "")[:10]
        mf_pat = _dataset_glob(store_dir, "moneyflow")
        if _has_files(mf_pat):
            out["moneyflow_rows"] = int(
                con.execute(f"SELECT COUNT(*) FROM {_source_sql(mf_pat, ('symbol', 'trade_date'), union_by_name=False)}").fetchone()[0] or 0
            )
        ann_pat = _dataset_glob(store_dir, "announcements")
        if _has_files(ann_pat):
            out["announcement_rows"] = int(
                con.execute(f"SELECT COUNT(*) FROM {_source_sql(ann_pat, ('symbol', 'ann_id'), union_by_name=False)}").fetchone()[0] or 0
            )
    finally:
        con.close()
    return out


def get_cn_covered_dates(store_dir: str, min_symbols: int = 1800) -> set[str]:
    """Return CN_STOCK trade_dates that already have full-market raw bars (and basic) in Parquet."""
    if not parquet_available():
        return set()
    cn_pat = _bars_glob(store_dir, "CN_STOCK")
    if not _has_files(cn_pat):
        return set()
    con = _duck_con()
    try:
        rows = con.execute(
            f"""SELECT trade_date
                FROM {_source_sql(cn_pat, ('symbol', 'trade_date'), union_by_name=True)}
                WHERE COALESCE(is_raw, false) = true
                GROUP BY trade_date
                HAVING COUNT(DISTINCT symbol) >= ?""",
            [int(min_symbols)],
        ).fetchall()
        bar_dates = {str(r[0])[:10] for r in rows if r[0]}
        basic_pat = _dataset_glob(store_dir, "daily_basic")
        if not _has_files(basic_pat):
            return set()
        brows = con.execute(
            f"""SELECT trade_date
                FROM {_source_sql(basic_pat, ('symbol', 'trade_date'), union_by_name=False)}
                GROUP BY trade_date
                HAVING COUNT(DISTINCT symbol) >= ?""",
            [int(min_symbols)],
        ).fetchall()
        basic_dates = {str(r[0])[:10] for r in brows if r[0]}
        return bar_dates & basic_dates
    except Exception:
        return set()
    finally:
        con.close()


def get_covered_fundamental_periods(store_dir: str, min_symbols: int = 1200) -> set[str]:
    """Return report end_dates (YYYYMMDD) that already have broad A-share financial coverage."""
    if not parquet_available():
        return set()
    fund_pat = _dataset_glob(store_dir, "fundamentals")
    if not _has_files(fund_pat):
        return set()
    con = _duck_con()
    try:
        rows = con.execute(
            f"""SELECT replace(end_date, '-', '')
                FROM read_parquet('{_sql_path(fund_pat)}')
                GROUP BY end_date
                HAVING COUNT(DISTINCT symbol) >= ?""",
            [int(min_symbols)],
        ).fetchall()
        return {str(r[0]) for r in rows if r[0]}
    except Exception:
        return set()
    finally:
        con.close()


def get_symbol_coverage(store_dir: str) -> dict[str, tuple[str, str, int]]:
    """Return {symbol: (min_date, max_date, row_count)} across all Parquet daily bar partitions."""
    if not parquet_available():
        return {}
    bars_pat = _bars_glob(store_dir)
    if not _has_files(bars_pat):
        return {}
    con = _duck_con()
    try:
        rows = con.execute(
            f"""SELECT symbol, MIN(trade_date), MAX(trade_date), COUNT(*)
                FROM {_source_sql(bars_pat, ('symbol', 'trade_date'), union_by_name=True)}
                GROUP BY symbol"""
        ).fetchall()
        return {
            str(r[0]): (str(r[1] or "")[:10], str(r[2] or "")[:10], int(r[3] or 0))
            for r in rows
            if r[0]
        }
    except Exception:
        return {}
    finally:
        con.close()


def get_symbol_5m_coverage(store_dir: str) -> dict[str, tuple[str, str, int]]:
    """Return {symbol: (min_date, max_date, row_count)} across all Parquet 5m bar partitions."""
    if not parquet_available():
        return {}
    pat = _bars_5m_glob(store_dir)
    if not _has_files(pat):
        return {}
    con = _duck_con()
    try:
        rows = con.execute(
            f"""SELECT symbol, MIN(substr(trade_time, 1, 10)), MAX(substr(trade_time, 1, 10)), COUNT(*)
                FROM {_source_sql(pat, ('symbol', 'trade_time'), union_by_name=True)}
                GROUP BY symbol"""
        ).fetchall()
        return {
            str(r[0]): (str(r[1] or "")[:10], str(r[2] or "")[:10], int(r[3] or 0))
            for r in rows
            if r[0]
        }
    except Exception:
        return {}
    finally:
        con.close()


def list_symbols_by_market(store_dir: str) -> dict[str, list[str]]:
    if not parquet_available():
        return {}
    bars_pat = _bars_glob(store_dir)
    if not _has_files(bars_pat):
        return {}
    con = _duck_con()
    try:
        rows = con.execute(
            f"""SELECT DISTINCT market, symbol
                FROM read_parquet('{_sql_path(bars_pat)}', union_by_name=true)
                ORDER BY market, symbol"""
        ).fetchall()
        out: dict[str, list[str]] = {}
        for m, s in rows:
            out.setdefault(str(m or ""), []).append(str(s))
        return out
    finally:
        con.close()


def list_store_symbols(store_dir: str, limit: int = 0) -> list[dict[str, Any]]:
    if not parquet_available():
        return []
    bars_pat = _bars_glob(store_dir)
    if not _has_files(bars_pat):
        return []
    con = _duck_con()
    try:
        lim_sql = f" LIMIT {int(limit)}" if limit and limit > 0 else ""
        rows = con.execute(
            f"""SELECT symbol,
                       ARG_MAX(secid, trade_date) AS secid,
                       ARG_MAX(name, trade_date) AS name,
                       ARG_MAX(market, trade_date) AS market,
                       ARG_MAX(industry, trade_date) AS industry,
                       COUNT(*) AS rows,
                       MIN(trade_date) AS min_date,
                       MAX(trade_date) AS max_date
                FROM {_source_sql(bars_pat, ('symbol', 'trade_date'), union_by_name=True)}
                GROUP BY symbol
                ORDER BY market, symbol{lim_sql}"""
        ).fetchall()

        basic_syms: set[str] = set()
        basic_pat = _dataset_glob(store_dir, "daily_basic")
        if _has_files(basic_pat):
            basic_syms = {
                str(r[0]) for r in con.execute(
                    f"SELECT DISTINCT symbol FROM read_parquet('{_sql_path(basic_pat)}')"
                ).fetchall()
            }

        limit_syms: set[str] = set()
        limit_pat = _dataset_glob(store_dir, "stk_limit")
        if _has_files(limit_pat):
            limit_syms = {
                str(r[0]) for r in con.execute(
                    f"SELECT DISTINCT symbol FROM read_parquet('{_sql_path(limit_pat)}')"
                ).fetchall()
            }

        fund_syms: set[str] = set()
        fund_pat = _dataset_glob(store_dir, "fundamentals")
        if _has_files(fund_pat):
            fund_syms = {
                str(r[0]) for r in con.execute(
                    f"SELECT DISTINCT symbol FROM read_parquet('{_sql_path(fund_pat)}')"
                ).fetchall()
            }

        m5_counts: dict[str, int] = {}
        m5_pat = _bars_5m_glob(store_dir)
        if _has_files(m5_pat):
            try:
                for r5 in con.execute(
                    f"SELECT symbol, COUNT(*) FROM read_parquet('{_sql_path(m5_pat)}', union_by_name=true) GROUP BY symbol"
                ).fetchall():
                    if r5[0]:
                        m5_counts[str(r5[0])] = int(r5[1] or 0)
            except Exception:
                pass
    finally:
        con.close()

    items = []
    for r in rows:
        s = str(r[0])
        c5 = m5_counts.get(s, 0)
        items.append({
            "symbol": s,
            "secid": str(r[1] or s),
            "name": str(r[2] or s),
            "market": str(r[3] or ""),
            "industry": str(r[4] or ""),
            "rows": int(r[5] or 0),
            "rows_5m": c5,
            "has_5m": c5 > 0,
            "min_date": str(r[6] or "")[:10],
            "max_date": str(r[7] or "")[:10],
            "has_basic": s in basic_syms,
            "has_limit": s in limit_syms,
            "has_fundamental": s in fund_syms,
        })
    return items


def _adj_price_sql(col: str, adj: str) -> str:
    mode = (adj or "qfq").strip().lower()
    if mode in ("raw", "none", "bfq"):
        return f"CASE WHEN NOT a.is_raw AND a.adj_factor > 0 THEN a.{col} / a.adj_factor ELSE a.{col} END"
    if mode == "hfq":
        return f"CASE WHEN a.is_raw AND a.adj_factor > 0 THEN a.{col} * a.adj_factor ELSE a.{col} END"
    # default qfq (forward-adjusted to latest_af)
    return f"CASE WHEN a.is_raw AND l.latest_af > 0 THEN a.{col} * (a.adj_factor / l.latest_af) ELSE a.{col} END"


def _prune_year_files(
    files: list[str],
    *,
    start_date: str = "",
    end_date: str = "",
    limit: int = 0,
    interval: str = "1d",
) -> list[str]:
    """
    Prune irrelevant `year=YYYY*.parquet` files when querying bounded windows (`start_date`/`end_date`/`limit`),
    always keeping the newest year file so `latest_af` stays 100% exact for forward adjustment (qfq).
    """
    if not files:
        return files
    min_yr = 0
    max_yr = 9999
    anchor_yr = time.localtime().tm_year
    if end_date and len(end_date) >= 4 and end_date[:4].isdigit():
        anchor_yr = int(end_date[:4])
        max_yr = anchor_yr
    if start_date and len(start_date) >= 4 and start_date[:4].isdigit():
        min_yr = int(start_date[:4])
    elif limit and limit > 0:
        if interval == "1d":
            years_needed = max(2, int(limit // 220) + 2)
            min_yr = anchor_yr - years_needed
        elif interval in ("5m", "15m", "30m", "60m"):
            # ~11,600 5m bars/year (~48/day * 242 days); keep at least 2 years cushion
            mult = {"5m": 1, "15m": 3, "30m": 6, "60m": 12}.get(interval, 1)
            years_needed = max(2, int((limit * mult) // 9000) + 2)
            min_yr = anchor_yr - years_needed
    if min_yr <= 0 and max_yr >= 9999:
        return files
    # Find the highest available year so latest_af is always anchored to true latest adj_factor
    newest_yr = 0
    for p in files:
        bn = os.path.basename(p)
        if bn.startswith("year=") and len(bn) >= 9 and bn[5:9].isdigit():
            newest_yr = max(newest_yr, int(bn[5:9]))
    kept: list[str] = []
    for p in files:
        bn = os.path.basename(p)
        if bn.startswith("year=") and len(bn) >= 9 and bn[5:9].isdigit():
            yr = int(bn[5:9])
            if (min_yr <= yr <= max_yr) or (newest_yr and yr == newest_yr):
                kept.append(p)
        else:
            kept.append(p)
    return kept or files


def _files_source_sql(
    files: list[str],
    dedup_keys: tuple[str, ...],
    *,
    union_by_name: bool = True,
    pre_where: str = "",
) -> str:
    ubn = ", union_by_name=true" if union_by_name else ""
    fl_sql = "[" + ", ".join(f"'{_sql_path(p)}'" for p in files) + "]"
    where_clause = f" WHERE {pre_where}" if pre_where else ""
    if not any("__delta_" in p for p in files):
        if not where_clause:
            return f"read_parquet({fl_sql}{ubn})"
        return f"(SELECT * FROM read_parquet({fl_sql}{ubn}){where_clause})"
    keys = ", ".join(dedup_keys)
    return (
        f"(SELECT * EXCLUDE (filename) "
        f"FROM read_parquet({fl_sql}{ubn}, filename=true)"
        f"{where_clause} "
        f"QUALIFY ROW_NUMBER() OVER (PARTITION BY {keys} ORDER BY filename DESC) = 1)"
    )


def _pick_winning_symbol(df: pd.DataFrame, exact_candidates: list[str], time_col: str) -> str:
    """
    When multiple warehouse symbols share a `secid` (e.g. `GC=F` & `XAUUSD.FXCM` both having
    `secid='101.GC00Y'`), deterministically select ONE winning symbol so bars never interleave.
    """
    if df.empty or "symbol" not in df.columns:
        return ""
    uniq = df["symbol"].dropna().unique().tolist()
    if len(uniq) <= 1:
        return str(uniq[0]) if uniq else ""
    cand_rank = {c: idx for idx, c in enumerate(exact_candidates)}
    best_sym = ""
    best_key: tuple[int, str, int] = (-1, "", -1)
    for s, grp in df.groupby("symbol", sort=False):
        ss = str(s)
        exact_pri = 1000 - cand_rank[ss] if ss in cand_rank else 0
        max_t = str(grp[time_col].max() or "")
        cnt = int(len(grp))
        key = (exact_pri, max_t, cnt)
        if key > best_key:
            best_key = key
            best_sym = ss
    return best_sym


def query_symbol_bars(
    store_dir: str,
    symbol: str,
    start_date: str = "",
    end_date: str = "",
    *,
    before: str = "",
    interval: str = "1d",
    adj: str = "qfq",
    alt_symbols: list[str] | None = None,
    market: str = "",
    limit: int = 0,
) -> tuple[str, list[dict[str, Any]]]:
    """
    Query dynamically adjusted OHLCV for a single symbol via thread-local DuckDB.
    Supports intervals: '1d', '1w', '1M', '5m', '15m', '30m', '60m', adj: 'qfq', 'hfq', 'raw',
    and strict backward cursor pagination via `before`.
    """
    if not parquet_available():
        return symbol, []
    sym = str(symbol or "").strip()
    if not sym:
        return "", []
    cands = list(dict.fromkeys([sym] + [str(x).strip() for x in (alt_symbols or []) if str(x).strip()]))
    ph = ",".join("?" for _ in cands)
    iv = (interval or "1d").strip()
    is_intraday = iv in ("5m", "15m", "30m", "60m")
    before_s = str(before or "").strip()
    eff_end = before_s[:10] if (before_s and not end_date) else end_date

    if is_intraday:
        file_sets_5m: list[list[str]] = []
        if market:
            m_files_5m = _prune_year_files(
                sorted(glob.glob(_bars_5m_glob(store_dir, market))),
                start_date=start_date,
                end_date=eff_end,
                limit=limit,
                interval=iv,
            )
            if m_files_5m:
                file_sets_5m.append(m_files_5m)
        all_files_5m = _prune_year_files(
            sorted(glob.glob(_bars_5m_glob(store_dir))),
            start_date=start_date,
            end_date=eff_end,
            limit=limit,
            interval=iv,
        )
        if all_files_5m and (not file_sets_5m or all_files_5m != file_sets_5m[0]):
            file_sets_5m.append(all_files_5m)
        if not file_sets_5m:
            return sym, []
        before_ts = before_s[:19] if len(before_s) >= 16 else (f"{before_s[:10]} 00:00:00" if len(before_s) >= 10 else "")
        df = pd.DataFrame()
        for fset in file_sets_5m:
            sym_literals = ", ".join("'" + c.replace("'", "''") + "'" for c in cands)
            sym_pre_where = f"(symbol IN ({sym_literals}) OR secid IN ({sym_literals}))"
            src_sql = _files_source_sql(fset, ("symbol", "trade_time"), union_by_name=True, pre_where=sym_pre_where)
            con = _shared_duck_con()
            params = []
            where_extra = []
            if start_date:
                where_extra.append("AND substr(a.trade_time, 1, 10) >= ?")
                params.append(start_date[:10])
            if end_date:
                where_extra.append("AND substr(a.trade_time, 1, 10) <= ?")
                params.append(end_date[:10])
            if before_ts:
                where_extra.append("AND substr(a.trade_time, 1, 19) < ?")
                params.append(before_ts)
            try:
                ca_cte_sql, enriched_cte = _corp_actions_cte_sql(store_dir, "all_sym", "substr(b.trade_time, 1, 10)")
                df = con.execute(
                    f"""WITH all_sym AS (
                            SELECT symbol, trade_time, name, open, high, low, close, volume, amount,
                                   COALESCE(adj_factor, 1.0) AS adj_factor,
                                   COALESCE(is_raw, false) AS is_raw
                            FROM {src_sql}
                        ),
                        {ca_cte_sql}
                        SELECT a.symbol, a.trade_time, a.name,
                               {_adj_price_sql('open', adj)} AS open,
                               {_adj_price_sql('high', adj)} AS high,
                               {_adj_price_sql('low', adj)} AS low,
                               {_adj_price_sql('close', adj)} AS close,
                               a.volume, a.amount
                        FROM {enriched_cte} a
                        JOIN latest l ON a.symbol = l.symbol
                        WHERE 1=1
                          {" ".join(where_extra)}
                        ORDER BY a.trade_time ASC""",
                    params,
                ).df()
            except Exception:
                _reset_shared_duck_con()
                df = pd.DataFrame()
            if not df.empty:
                break
        if df.empty:
            return sym, []
        win_sym = _pick_winning_symbol(df, cands, "trade_time")
        if win_sym:
            df = df[df["symbol"] == win_sym]
        df = df.drop_duplicates(subset=["trade_time"], keep="last").sort_values("trade_time")
        name = str(df["name"].dropna().iloc[-1] or sym) if "name" in df.columns and len(df["name"].dropna()) else sym
        bars = []
        for row in df.itertuples(index=False):
            cl = float(row.close or 0.0)
            bars.append({
                "time": str(row.trade_time)[:19],
                "open": round(float(row.open if pd.notna(row.open) else cl), 4),
                "high": round(float(row.high if pd.notna(row.high) else cl), 4),
                "low": round(float(row.low if pd.notna(row.low) else cl), 4),
                "close": round(cl, 4),
                "volume": round(float(row.volume or 0.0), 2),
                "amount": round(float(row.amount or 0.0), 2),
            })
        if iv != "5m":
            from data_hub.manager import resample_bars_list
            bars = resample_bars_list(bars, iv)
        if before_ts:
            bars = [b for b in bars if str(b.get("time") or "")[:19] < before_ts]
        if limit and len(bars) > limit:
            bars = bars[-limit:]
        return name, bars

    # Daily / Weekly / Monthly (with smart year-partition pruning when limit/start_date/end_date is set)
    ap = _bars_glob(store_dir)
    all_files = sorted(glob.glob(ap))
    if not all_files:
        return sym, []
    pruned_all = _prune_year_files(
        all_files,
        start_date=start_date,
        end_date=eff_end,
        limit=(limit if iv == "1d" else 0),
        interval=iv,
    )
    file_sets: list[list[str]] = []
    if market:
        mp = _bars_glob(store_dir, market)
        m_files = _prune_year_files(
            sorted(glob.glob(mp)),
            start_date=start_date,
            end_date=eff_end,
            limit=(limit if iv == "1d" else 0),
            interval=iv,
        )
        # Fast path: scan the symbol's own market partition first (avoids scanning 10M CN_STOCK rows for US/HK/ETF!)
        if m_files and market in ("CN_STOCK", "HK_STOCK", "US_STOCK", "US_ETF", "CN_ETF", "CN_INDEX", "GLOBAL"):
            file_sets.append(m_files)
    file_sets.append(pruned_all)

    before_day = before_s[:10] if len(before_s) >= 10 else ""
    sym_literals = ", ".join("'" + c.replace("'", "''") + "'" for c in cands)
    sym_pre_where = f"(symbol IN ({sym_literals}) OR secid IN ({sym_literals}))"
    df = pd.DataFrame()
    for fset in file_sets:
        src_sql = _files_source_sql(fset, ("symbol", "trade_date"), union_by_name=True, pre_where=sym_pre_where)
        con = _shared_duck_con()
        params = []
        where_extra = []
        if start_date:
            where_extra.append("AND a.trade_date >= ?")
            params.append(start_date[:10])
        if end_date:
            where_extra.append("AND a.trade_date <= ?")
            params.append(end_date[:10])
        if before_day:
            where_extra.append("AND a.trade_date < ?")
            params.append(before_day)
        try:
            ca_cte_sql, enriched_cte = _corp_actions_cte_sql(store_dir, "all_sym", "b.trade_date")
            df = con.execute(
                f"""WITH all_sym AS (
                        SELECT symbol, trade_date, name, open, high, low, close, volume, amount,
                               COALESCE(adj_factor, 1.0) AS adj_factor,
                               COALESCE(is_raw, false) AS is_raw
                        FROM {src_sql}
                    ),
                    {ca_cte_sql}
                    SELECT a.symbol, a.trade_date, a.name,
                           {_adj_price_sql('open', adj)} AS open,
                           {_adj_price_sql('high', adj)} AS high,
                           {_adj_price_sql('low', adj)} AS low,
                           {_adj_price_sql('close', adj)} AS close,
                           a.volume, a.amount
                    FROM {enriched_cte} a
                    JOIN latest l ON a.symbol = l.symbol
                    WHERE 1=1
                      {" ".join(where_extra)}
                    ORDER BY a.trade_date ASC""",
                params,
            ).df()
        except Exception:
            _reset_shared_duck_con()
            df = pd.DataFrame()
        if not df.empty:
            break

    if df.empty:
        return sym, []
    win_sym = _pick_winning_symbol(df, cands, "trade_date")
    if win_sym:
        df = df[df["symbol"] == win_sym]
    df = df.drop_duplicates(subset=["trade_date"], keep="last").sort_values("trade_date")
    name = str(df["name"].dropna().iloc[-1] or sym) if "name" in df.columns and len(df["name"].dropna()) else sym
    bars = []
    for row in df.itertuples(index=False):
        cl = float(row.close or 0.0)
        bars.append({
            "time": str(row.trade_date)[:10],
            "open": round(float(row.open if pd.notna(row.open) else cl), 4),
            "high": round(float(row.high if pd.notna(row.high) else cl), 4),
            "low": round(float(row.low if pd.notna(row.low) else cl), 4),
            "close": round(cl, 4),
            "volume": round(float(row.volume or 0.0), 2),
            "amount": round(float(row.amount or 0.0), 2),
        })
    if iv in ("1w", "1M"):
        from data_hub.manager import resample_bars_list
        bars = resample_bars_list(bars, iv)
    if before_day:
        bars = [b for b in bars if str(b.get("time") or "")[:10] < before_day]
    if limit and len(bars) > limit:
        bars = bars[-limit:]
    return name, bars


def query_multi_symbol_bars(
    store_dir: str,
    symbol_specs: list[dict[str, Any]],
    *,
    start_date: str = "",
    end_date: str = "",
    limit: int = 240,
    adj: str = "qfq",
    markets: list[str] | None = None,
) -> dict[str, dict[str, Any]]:
    """
    Batch DuckDB loader for multi-asset dashboard widgets (Risk Radar, Macro Clock, Style Factor,
    Correlation Matrix). Fetches all locally-present assets in a SINGLE Parquet scan (~40-100ms).

    Each spec in `symbol_specs`: `{"key": "<req_id>", "candidates": ["^GSPC", "100.SPX", ...]}`.
    Returns `{req_key: {"symbol": matched_sym, "name": name, "bars": [...]}}`.
    """
    if not parquet_available() or not symbol_specs:
        return {}

    # Honor explicit market filter when provided; fall back to all markets if none matched
    if markets:
        all_files: list[str] = []
        for mk in markets:
            mk_s = str(mk or "").strip()
            if mk_s:
                all_files.extend(glob.glob(_bars_glob(store_dir, mk_s)))
        all_files = sorted(set(all_files))
        if not all_files:
            all_files = sorted(glob.glob(_bars_glob(store_dir)))
    else:
        all_files = sorted(glob.glob(_bars_glob(store_dir)))
    file_list = _prune_year_files(all_files, start_date=start_date, limit=limit, interval="1d")
    if not file_list:
        return {}

    all_cands: list[str] = []
    for sp in symbol_specs:
        for c in (sp.get("candidates") or []):
            cs = str(c).strip()
            if cs:
                all_cands.append(cs)
    all_cands = list(dict.fromkeys(all_cands))
    if not all_cands:
        return {}

    ph = ",".join("?" for _ in all_cands)
    # Push predicate INSIDE QUALIFY so DuckDB filters Parquet row groups before window dedup
    src_sql = _files_source_sql(
        file_list,
        ("symbol", "trade_date"),
        union_by_name=True,
        pre_where=f"symbol IN ({ph}) OR secid IN ({ph})",
    )
    con = _shared_duck_con()
    try:
        ca_cte_sql, enriched_cte = _corp_actions_cte_sql(store_dir, "all_sym", "b.trade_date")
        df = con.execute(
            f"""WITH all_sym AS (
                    SELECT symbol, secid, trade_date, name, open, high, low, close, volume, amount,
                           COALESCE(adj_factor, 1.0) AS adj_factor,
                           COALESCE(is_raw, false) AS is_raw
                    FROM {src_sql}
                ),
                {ca_cte_sql}
                SELECT a.symbol, a.secid, a.trade_date, a.name,
                       {_adj_price_sql('open', adj)} AS open,
                       {_adj_price_sql('high', adj)} AS high,
                       {_adj_price_sql('low', adj)} AS low,
                       {_adj_price_sql('close', adj)} AS close,
                       a.volume, a.amount
                FROM {enriched_cte} a
                JOIN latest l ON a.symbol = l.symbol
                WHERE 1=1
                  {"AND a.trade_date >= ?" if start_date else ""}
                  {"AND a.trade_date <= ?" if end_date else ""}
                ORDER BY a.symbol, a.trade_date ASC""",
            all_cands + all_cands + ([start_date[:10]] if start_date else []) + ([end_date[:10]] if end_date else []),
        ).df()
    except Exception:
        _reset_shared_duck_con()
        return {}

    if df.empty:
        return {}

    # Pre-group by canonical warehouse symbol
    by_sym: dict[str, pd.DataFrame] = {}
    secid_to_syms: dict[str, set[str]] = {}
    for s, grp in df.groupby("symbol", sort=False):
        ss = str(s)
        g_clean = grp.drop_duplicates(subset=["trade_date"], keep="last").sort_values("trade_date")
        by_sym[ss] = g_clean
        for sid in g_clean["secid"].dropna().unique():
            sid_s = str(sid).strip()
            if sid_s:
                secid_to_syms.setdefault(sid_s, set()).add(ss)

    out: dict[str, dict[str, Any]] = {}
    for sp in symbol_specs:
        req_key = str(sp.get("key") or "")
        cands = [str(x).strip() for x in (sp.get("candidates") or []) if str(x).strip()]
        if not req_key or not cands:
            continue
        matched_syms: list[str] = []
        for c in cands:
            if c in by_sym and c not in matched_syms:
                matched_syms.append(c)
        if not matched_syms:
            for c in cands:
                for ms in secid_to_syms.get(c, ()):
                    if ms not in matched_syms:
                        matched_syms.append(ms)
        if not matched_syms:
            continue
        # Pick best single symbol if multiple matched via secid
        if len(matched_syms) == 1:
            win = matched_syms[0]
        else:
            cand_rank = {c: idx for idx, c in enumerate(cands)}
            win = max(
                matched_syms,
                key=lambda s: (
                    1000 - cand_rank[s] if s in cand_rank else 0,
                    str(by_sym[s]["trade_date"].iloc[-1]),
                    len(by_sym[s]),
                ),
            )
        gdf = by_sym[win]
        if limit and len(gdf) > limit:
            gdf = gdf.iloc[-limit:]
        nm = str(gdf["name"].dropna().iloc[-1] or win) if len(gdf["name"].dropna()) else win
        bars = []
        for row in gdf.itertuples(index=False):
            cl = float(row.close or 0.0)
            bars.append({
                "time": str(row.trade_date)[:10],
                "open": round(float(row.open if pd.notna(row.open) else cl), 4),
                "high": round(float(row.high if pd.notna(row.high) else cl), 4),
                "low": round(float(row.low if pd.notna(row.low) else cl), 4),
                "close": round(cl, 4),
                "volume": round(float(row.volume or 0.0), 2),
                "amount": round(float(row.amount or 0.0), 2),
            })
        out[req_key] = {"symbol": win, "name": nm, "bars": bars}
    return out


def _load_intraday_panels_duckdb(
    store_dir: str,
    interval: str,
    target_syms: list[str] | None = None,
    market_filter: str = "",
    start_date: str = "",
    end_date: str = "",
    adj: str = "qfq",
) -> tuple[dict[str, pd.DataFrame], dict[str, dict]]:
    pat = _bars_5m_glob(store_dir, market_filter if (market_filter and not target_syms) else "")
    if not _has_files(pat):
        pat = _bars_5m_glob(store_dir)
    if not _has_files(pat):
        return {}, {}
    con = _duck_con()
    try:
        where_parts = []
        params: list[Any] = []
        if target_syms:
            clean_syms = list(dict.fromkeys(str(s).strip() for s in target_syms if str(s).strip()))
            con.register("_target_syms", pd.DataFrame({"sym": clean_syms}))
            where_parts.append("(symbol IN (SELECT sym FROM _target_syms) OR secid IN (SELECT sym FROM _target_syms))")
        elif market_filter:
            where_parts.append("market = ?")
            params.append(market_filter)
        base_where = ("WHERE " + " AND ".join(where_parts)) if where_parts else ""
        date_parts = []
        date_params: list[Any] = []
        if start_date:
            date_parts.append("substr(a.trade_time, 1, 10) >= ?")
            date_params.append(start_date[:10])
        if end_date:
            date_parts.append("substr(a.trade_time, 1, 10) <= ?")
            date_params.append(end_date[:10])
        date_where = ("WHERE " + " AND ".join(date_parts)) if date_parts else ""
        ca_cte_sql, enriched_cte = _corp_actions_cte_sql(store_dir, "scoped", "substr(b.trade_time, 1, 10)")
        df = con.execute(
            f"""WITH scoped AS (
                    SELECT symbol, secid, trade_time, name, market, industry,
                           open, high, low, close, volume, amount, pct_chg,
                           COALESCE(adj_factor, 1.0) AS adj_factor,
                           COALESCE(is_raw, false) AS is_raw
                    FROM {_source_sql(pat, ('symbol', 'trade_time'), union_by_name=True)}
                    {base_where}
                ),
                {ca_cte_sql}
                SELECT a.trade_time, a.symbol, a.secid, a.name, a.market, a.industry,
                       {_adj_price_sql('open', adj)} AS open,
                       {_adj_price_sql('high', adj)} AS high,
                       {_adj_price_sql('low', adj)} AS low,
                       {_adj_price_sql('close', adj)} AS close,
                       a.volume, a.amount, a.pct_chg
                FROM {enriched_cte} a
                JOIN latest l ON a.symbol = l.symbol
                {date_where}
                ORDER BY a.trade_time, a.symbol""",
            params + date_params,
        ).df()
    finally:
        con.close()

    if df.empty:
        return {}, {}
    df["trade_time"] = pd.to_datetime(df["trade_time"])
    df = df.drop_duplicates(subset=["trade_time", "symbol"], keep="last")
    last_meta = df.drop_duplicates(subset=["symbol"], keep="last")
    meta_map = {
        str(r.symbol): {
            "symbol": str(r.symbol),
            "secid": str(r.secid or r.symbol),
            "name": str(r.name or r.symbol),
            "market": str(r.market or ""),
            "industry": str(r.industry or "综合"),
        }
        for r in last_meta.itertuples(index=False)
    }
    panels: dict[str, pd.DataFrame] = {}
    for col in ("open", "high", "low", "close", "volume", "amount", "pct_chg"):
        if col in df.columns:
            panels[col] = df.pivot(index="trade_time", columns="symbol", values=col).sort_index()

    rule_map = {"15m": "15min", "30m": "30min", "60m": "60min"}
    rule = rule_map.get(interval)
    if rule and "close" in panels and not panels["close"].empty:
        panels["open"] = panels["open"].resample(rule, label="right", closed="right").first().dropna(how="all")
        panels["high"] = panels["high"].resample(rule, label="right", closed="right").max().dropna(how="all")
        panels["low"] = panels["low"].resample(rule, label="right", closed="right").min().dropna(how="all")
        panels["close"] = panels["close"].resample(rule, label="right", closed="right").last().dropna(how="all")
        idx = panels["close"].index
        panels["volume"] = panels["volume"].resample(rule, label="right", closed="right").sum().reindex(idx)
        panels["amount"] = panels["amount"].resample(rule, label="right", closed="right").sum().reindex(idx)
        panels["pct_chg"] = panels["close"].pct_change() * 100.0
    return panels, meta_map


def load_panels_duckdb(
    store_dir: str,
    target_syms: list[str] | None = None,
    market_filter: str = "",
    start_date: str = "",
    end_date: str = "",
    include_fundamentals: bool = True,
    interval: str = "1d",
    adj: str = "qfq",
) -> tuple[dict[str, pd.DataFrame], dict[str, dict]]:
    """
    Fast DuckDB panel loader supporting daily ('1d') AND intraday ('5m','15m','30m','60m'):
    - Dynamic forward/backward/raw adjustment (`adj='qfq'|'hfq'|'raw'`)
    - `daily_basic` valuation panels
    - `stk_limit` limit-up/down panels
    - `moneyflow` main_net_inflow panel
    - PIT `fundamentals` panels aligned strictly by `ann_date <= trade_date` (zero lookahead bias)
    """
    iv = (interval or "1d").strip()
    if iv in ("5m", "15m", "30m", "60m"):
        return _load_intraday_panels_duckdb(
            store_dir,
            iv,
            target_syms=target_syms,
            market_filter=market_filter,
            start_date=start_date,
            end_date=end_date,
            adj=adj,
        )

    bars_pat = _bars_glob(store_dir, market_filter if (market_filter and not target_syms) else "")
    if not _has_files(bars_pat):
        bars_pat = _bars_glob(store_dir)
    if not _has_files(bars_pat):
        return {}, {}

    con = _duck_con()
    try:
        where_parts = []
        params: list[Any] = []
        if target_syms:
            clean_syms = list(dict.fromkeys(str(s).strip() for s in target_syms if str(s).strip()))
            con.register("_target_syms", pd.DataFrame({"sym": clean_syms}))
            where_parts.append("(symbol IN (SELECT sym FROM _target_syms) OR secid IN (SELECT sym FROM _target_syms))")
        elif market_filter:
            where_parts.append("market = ?")
            params.append(market_filter)

        base_where = ("WHERE " + " AND ".join(where_parts)) if where_parts else ""
        date_parts = []
        date_params: list[Any] = []
        if start_date:
            date_parts.append("a.trade_date >= ?")
            date_params.append(start_date[:10])
        if end_date:
            date_parts.append("a.trade_date <= ?")
            date_params.append(end_date[:10])
        date_where = ("WHERE " + " AND ".join(date_parts)) if date_parts else ""

        ca_cte_sql, enriched_cte = _corp_actions_cte_sql(store_dir, "scoped", "b.trade_date")
        df = con.execute(
            f"""WITH scoped AS (
                    SELECT symbol, secid, trade_date, name, market, industry,
                           open, high, low, close, volume, amount, pct_chg,
                           COALESCE(adj_factor, 1.0) AS adj_factor,
                           COALESCE(is_raw, false) AS is_raw
                    FROM {_source_sql(bars_pat, ('symbol', 'trade_date'), union_by_name=True)}
                    {base_where}
                ),
                {ca_cte_sql}
                SELECT a.trade_date, a.symbol, a.secid, a.name, a.market, a.industry,
                       {_adj_price_sql('open', adj)} AS open,
                       {_adj_price_sql('high', adj)} AS high,
                       {_adj_price_sql('low', adj)} AS low,
                       {_adj_price_sql('close', adj)} AS close,
                       a.volume, a.amount, a.pct_chg
                FROM {enriched_cte} a
                JOIN latest l ON a.symbol = l.symbol
                {date_where}
                ORDER BY a.trade_date, a.symbol""",
            params + date_params,
        ).df()

        if df.empty:
            return {}, {}

        df["trade_date"] = pd.to_datetime(df["trade_date"])
        df = df.drop_duplicates(subset=["trade_date", "symbol"], keep="last")
        # Meta map (vectorized last per symbol)
        last_meta = df.drop_duplicates(subset=["symbol"], keep="last")
        meta_map: dict[str, dict] = {}
        for r in last_meta.itertuples(index=False):
            sym = str(r.symbol)
            meta_map[sym] = {
                "symbol": sym,
                "secid": str(r.secid or sym),
                "name": str(r.name or sym),
                "market": str(r.market or ""),
                "industry": str(r.industry or "综合"),
            }

        panels: dict[str, pd.DataFrame] = {}
        for col in ("open", "high", "low", "close", "volume", "amount", "pct_chg"):
            if col in df.columns:
                panels[col] = df.pivot(index="trade_date", columns="symbol", values=col).sort_index()

        syms_loaded = list(panels["close"].columns)
        idx_dates = panels["close"].index
        if syms_loaded:
            con.register("_loaded_syms", pd.DataFrame({"sym": syms_loaded}))
            d_min = idx_dates[0].strftime("%Y-%m-%d")
            d_max = idx_dates[-1].strftime("%Y-%m-%d")

            basic_pat = _dataset_glob(store_dir, "daily_basic")
            if _has_files(basic_pat):
                try:
                    bdf = con.execute(
                        f"""SELECT trade_date, symbol, pe_ttm, pb, ps_ttm, dv_ttm,
                                   total_mv, circ_mv, turnover_rate_f, volume_ratio
                            FROM {_source_sql(basic_pat, ('symbol', 'trade_date'), union_by_name=True)}
                            WHERE symbol IN (SELECT sym FROM _loaded_syms)
                              AND trade_date >= ? AND trade_date <= ?""",
                        [d_min, d_max],
                    ).df()
                    if not bdf.empty:
                        bdf["trade_date"] = pd.to_datetime(bdf["trade_date"])
                        bdf = bdf.drop_duplicates(subset=["trade_date", "symbol"], keep="last")
                        for col in BASIC_COLUMNS[2:]:
                            if col in bdf.columns:
                                piv = bdf.pivot(index="trade_date", columns="symbol", values=col)
                                panels[col] = piv.reindex(index=idx_dates, columns=syms_loaded)
                except Exception:
                    pass

            limit_pat = _dataset_glob(store_dir, "stk_limit")
            if _has_files(limit_pat):
                try:
                    ldf = con.execute(
                        f"""SELECT trade_date, symbol, up_limit, down_limit
                            FROM {_source_sql(limit_pat, ('symbol', 'trade_date'), union_by_name=True)}
                            WHERE symbol IN (SELECT sym FROM _loaded_syms)
                              AND trade_date >= ? AND trade_date <= ?""",
                        [d_min, d_max],
                    ).df()
                    if not ldf.empty:
                        ldf["trade_date"] = pd.to_datetime(ldf["trade_date"])
                        ldf = ldf.drop_duplicates(subset=["trade_date", "symbol"], keep="last")
                        for col in ("up_limit", "down_limit"):
                            if col in ldf.columns:
                                piv = ldf.pivot(index="trade_date", columns="symbol", values=col)
                                panels[col] = piv.reindex(index=idx_dates, columns=syms_loaded)
                except Exception:
                    pass

            fund_pat = _dataset_glob(store_dir, "fundamentals")
            if include_fundamentals and _has_files(fund_pat):
                try:
                    # Point-in-Time (PIT) alignment: for each (symbol, trade_date), take the
                    # latest financial record with ann_date <= trade_date (zero lookahead bias).
                    fdf = con.execute(
                        f"""SELECT symbol, ann_date, end_date,
                                   roe, roe_dt, roa, grossprofit_margin, netprofit_margin,
                                   debt_to_assets, current_ratio, or_yoy, netprofit_yoy,
                                   ocfps, eps, bps
                            FROM {_source_sql(fund_pat, ('symbol', 'end_date', 'ann_date'), union_by_name=True)}
                            WHERE symbol IN (SELECT sym FROM _loaded_syms)
                              AND ann_date <= ?
                            ORDER BY ann_date, end_date""",
                        [d_max],
                    ).df()
                    if not fdf.empty:
                        fdf["ann_date"] = pd.to_datetime(fdf["ann_date"])
                        # If a company announces multiple periods on the same ann_date, keep latest end_date
                        fdf = fdf.sort_values(["ann_date", "end_date"]).drop_duplicates(
                            subset=["symbol", "ann_date"], keep="last"
                        )
                        union_idx = idx_dates.union(pd.DatetimeIndex(fdf["ann_date"].unique())).sort_values()
                        for col in FUNDAMENTAL_VALUE_COLS:
                            if col in fdf.columns and fdf[col].notna().any():
                                piv = fdf.pivot(index="ann_date", columns="symbol", values=col)
                                aligned = piv.reindex(index=union_idx, columns=syms_loaded).ffill()
                                panels[col] = aligned.reindex(index=idx_dates)
                except Exception:
                    pass

            mf_pat = _dataset_glob(store_dir, "moneyflow")
            if _has_files(mf_pat):
                try:
                    mdf = con.execute(
                        f"""SELECT trade_date, symbol, main_net_inflow, main_net_pct
                            FROM {_source_sql(mf_pat, ('symbol', 'trade_date'), union_by_name=True)}
                            WHERE symbol IN (SELECT sym FROM _loaded_syms)
                              AND trade_date >= ? AND trade_date <= ?""",
                        [d_min, d_max],
                    ).df()
                    if not mdf.empty:
                        mdf["trade_date"] = pd.to_datetime(mdf["trade_date"])
                        mdf = mdf.drop_duplicates(subset=["trade_date", "symbol"], keep="last")
                        for col in ("main_net_inflow", "main_net_pct"):
                            if col in mdf.columns:
                                piv = mdf.pivot(index="trade_date", columns="symbol", values=col)
                                panels[col] = piv.reindex(index=idx_dates, columns=syms_loaded)
                except Exception:
                    pass
    finally:
        con.close()

    return panels, meta_map


def query_fundamentals(store_dir: str, symbol: str, *, limit: int = 24) -> list[dict[str, Any]]:
    if not parquet_available():
        return []
    pat = _dataset_glob(store_dir, "fundamentals")
    if not _has_files(pat):
        return []
    con = _duck_con()
    try:
        df = con.execute(
            f"""SELECT * FROM {_source_sql(pat, ('symbol', 'end_date', 'ann_date'), union_by_name=True)}
                WHERE symbol = ?
                ORDER BY end_date DESC, ann_date DESC
                LIMIT ?""",
            [symbol.strip(), max(1, int(limit or 24))],
        ).df()
    finally:
        con.close()
    if df.empty:
        return []
    return df.where(pd.notna(df), None).to_dict(orient="records")


def query_moneyflow(store_dir: str, symbol: str, *, limit: int = 60) -> list[dict[str, Any]]:
    if not parquet_available():
        return []
    pat = _dataset_glob(store_dir, "moneyflow")
    if not _has_files(pat):
        return []
    con = _duck_con()
    try:
        df = con.execute(
            f"""SELECT * FROM {_source_sql(pat, ('symbol', 'trade_date'), union_by_name=True)}
                WHERE symbol = ?
                ORDER BY trade_date DESC
                LIMIT ?""",
            [symbol.strip(), max(1, int(limit or 60))],
        ).df()
    finally:
        con.close()
    if df.empty:
        return []
    df = df.sort_values("trade_date")
    return df.where(pd.notna(df), None).to_dict(orient="records")


def query_announcements(store_dir: str, symbol: str, *, limit: int = 20) -> list[dict[str, Any]]:
    if not parquet_available():
        return []
    pat = _dataset_glob(store_dir, "announcements")
    if not _has_files(pat):
        return []
    con = _duck_con()
    try:
        df = con.execute(
            f"""SELECT * FROM {_source_sql(pat, ('symbol', 'ann_date', 'title'), union_by_name=True)}
                WHERE symbol = ?
                ORDER BY ann_date DESC
                LIMIT ?""",
            [symbol.strip(), max(1, int(limit or 20))],
        ).df()
    finally:
        con.close()
    if df.empty:
        return []
    return df.where(pd.notna(df), None).to_dict(orient="records")


def run_quality_check(store_dir: str) -> dict[str, Any]:
    """Audit Parquet warehouse for OHLCV anomalies, mixed is_raw seams, and pending delta compaction."""
    stats = get_store_stats(store_dir)
    issues: list[dict[str, Any]] = []
    pending_deltas = 0
    root = parquet_root(store_dir)
    if os.path.isdir(root):
        for _dp, _, fns in os.walk(root):
            for fn in fns:
                if "__delta_" in fn and fn.endswith(".parquet"):
                    pending_deltas += 1
    if not parquet_available() or not stats.get("exists"):
        return {
            "ok": True,
            "healthy": True,
            "stats": stats,
            "issues": [],
            "pending_deltas": pending_deltas,
            "last_ingest_dq": get_last_dq_stats(),
            "checked_at": int(time.time()),
        }
    con = _duck_con()
    try:
        bars_pat = _bars_glob(store_dir)
        if _has_files(bars_pat):
            bsrc = _source_sql(bars_pat, ("symbol", "trade_date"), union_by_name=True)
            bad_px = int(
                con.execute(
                    f"SELECT COUNT(*) FROM {bsrc} WHERE close IS NULL OR close <= 0"
                ).fetchone()[0] or 0
            )
            if bad_px > 0:
                issues.append({"severity": "warning", "dataset": "bars_1d", "type": "non_positive_close", "count": bad_px})
            hi_lo_bad = int(
                con.execute(
                    f"SELECT COUNT(*) FROM {bsrc} WHERE high < low"
                ).fetchone()[0] or 0
            )
            if hi_lo_bad > 0:
                issues.append({"severity": "warning", "dataset": "bars_1d", "type": "high_lt_low", "count": hi_lo_bad})
            mixed_raw = int(
                con.execute(
                    f"""SELECT COUNT(*) FROM (
                            SELECT symbol FROM {bsrc}
                            GROUP BY symbol
                            HAVING COUNT(DISTINCT COALESCE(is_raw, false)) > 1
                        )"""
                ).fetchone()[0] or 0
            )
            if mixed_raw > 0:
                issues.append({
                    "severity": "info",
                    "dataset": "bars_1d",
                    "type": "mixed_is_raw_symbols",
                    "count": mixed_raw,
                })
        m5_pat = _bars_5m_glob(store_dir)
        if _has_files(m5_pat):
            m5src = _source_sql(m5_pat, ("symbol", "trade_time"), union_by_name=True)
            bad_5m = int(
                con.execute(
                    f"SELECT COUNT(*) FROM {m5src} WHERE close IS NULL OR close <= 0"
                ).fetchone()[0] or 0
            )
            if bad_5m > 0:
                issues.append({"severity": "warning", "dataset": "bars_5m", "type": "non_positive_close", "count": bad_5m})
            hi_lo_5m = int(
                con.execute(
                    f"SELECT COUNT(*) FROM {m5src} WHERE high < low"
                ).fetchone()[0] or 0
            )
            if hi_lo_5m > 0:
                issues.append({"severity": "warning", "dataset": "bars_5m", "type": "high_lt_low", "count": hi_lo_5m})
    finally:
        con.close()
    return {
        "ok": True,
        "healthy": all(it.get("severity") != "warning" for it in issues),
        "stats": stats,
        "issues": issues,
        "pending_deltas": pending_deltas,
        "last_ingest_dq": get_last_dq_stats(),
        "checked_at": int(time.time()),
    }


def load_benchmark_duckdb(store_dir: str, benchmark: str, index_dates: pd.DatetimeIndex, *, interval: str = "1d") -> pd.Series | None:
    if not parquet_available():
        return None
    bm = (benchmark or "000300.SH").strip()
    if interval in ("5m", "15m", "30m", "60m"):
        m5_pat = _bars_5m_glob(store_dir)
        if _has_files(m5_pat):
            con = _duck_con()
            try:
                df5 = con.execute(
                    f"""SELECT trade_time, close FROM read_parquet('{_sql_path(m5_pat)}', union_by_name=true)
                        WHERE symbol = ? OR secid = ? ORDER BY trade_time""",
                    [bm, bm],
                ).df()
            finally:
                con.close()
            if not df5.empty:
                s5 = pd.Series(df5["close"].astype(float).values, index=pd.to_datetime(df5["trade_time"]))
                s5 = s5[~s5.index.duplicated(keep="last")].reindex(index_dates, method="ffill").bfill()
                if len(s5) and s5.iloc[0] > 0:
                    return s5 / s5.iloc[0]
    bars_pat = _bars_glob(store_dir)
    if not _has_files(bars_pat):
        return None
    con = _duck_con()
    try:
        df = con.execute(
            f"""WITH all_sym AS (
                    SELECT symbol, trade_date, close,
                           COALESCE(adj_factor, 1.0) AS adj_factor,
                           COALESCE(is_raw, false) AS is_raw
                    FROM {_source_sql(bars_pat, ('symbol', 'trade_date'), union_by_name=True)}
                    WHERE symbol = ? OR secid = ?
                ),
                latest AS (
                    SELECT symbol,
                           COALESCE(MAX(adj_factor) FILTER (WHERE is_raw AND adj_factor > 0), 1.0) AS latest_af
                    FROM all_sym GROUP BY symbol
                )
                SELECT a.trade_date,
                       CASE WHEN a.is_raw AND l.latest_af > 0 THEN a.close * (a.adj_factor / l.latest_af) ELSE a.close END AS close
                FROM all_sym a
                JOIN latest l ON a.symbol = l.symbol
                ORDER BY a.trade_date""",
            [bm, bm],
        ).df()
    finally:
        con.close()
    if df.empty:
        return None
    s = pd.Series(df["close"].astype(float).values, index=pd.to_datetime(df["trade_date"]))
    s = s[~s.index.duplicated(keep="last")]
    if interval in ("5m", "15m", "30m", "60m"):
        # Align daily benchmark smoothly onto intraday timestamps via day key
        day_map = {d.strftime("%Y-%m-%d"): v for d, v in s.items()}
        vals = [day_map.get(ts.strftime("%Y-%m-%d"), np.nan) for ts in index_dates]
        s = pd.Series(vals, index=index_dates).ffill().bfill()
    else:
        s = s.reindex(index_dates).ffill().bfill()
    if len(s) and s.iloc[0] > 0:
        return s / s.iloc[0]
    return None
