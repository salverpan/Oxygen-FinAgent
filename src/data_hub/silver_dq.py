from __future__ import annotations

"""
Silver-Layer Data Quality (DQ) Cleaning & Cross-Source Adjustment Seam Guard.

Applied on every ingestion/upsert into O2's Parquet warehouse (`quant_store.py`):
1. Vectorized OHLCV sanity cleaning:
   - Drops NaN/Inf/non-positive or absurdly corrupt close prices.
   - Repairs missing open/high/low and inverted wicks (`high >= max(O,C)`, `low <= min(O,C)`).
   - Clamps negative volumes/amounts and filters zero-volume extreme bad ticks.
   - Normalizes invalid `adj_factor` values.
2. Cross-source adjustment seam validation:
   - Prevents `is_raw=False` (pre-adjusted fallback) rows from overwriting canonical
     `is_raw=True` (raw OHLC + adj_factor) history.
   - Guards the boundary between `is_raw=True` history and newer `is_raw=False` rows:
     continuous non-dividend days (within ±22%) are cleanly aligned to `last_adj_factor`
     to avoid mixed-mode `latest_af` cliffs; unexplained >22% seam cliffs are quarantined.
   - Guards `is_raw=False` cross-source appends against >2.5x / <0.35x split-mismatch cliffs.
"""

from typing import Any

import numpy as np
import pandas as pd


def clean_bars_silver(
    df: pd.DataFrame,
    *,
    time_col: str = "trade_date",
) -> tuple[pd.DataFrame, dict[str, int]]:
    """Vectorized Silver-layer OHLCV cleaning. Returns `(cleaned_df, dq_report)`."""
    report = {
        "input_rows": int(len(df)),
        "kept_rows": 0,
        "dropped_invalid": 0,
        "repaired_ohlc": 0,
        "dropped_bad_tick": 0,
    }
    if df is None or df.empty:
        return df, report

    out = df.copy()
    for c in ("open", "high", "low", "close", "volume", "amount", "adj_factor", "pct_chg"):
        if c in out.columns:
            out[c] = pd.to_numeric(out[c], errors="coerce")

    # 1. Drop non-finite / non-positive / absurd close prices
    cl = out["close"].to_numpy(dtype=np.float64, copy=False)
    valid_close = np.isfinite(cl) & (cl > 0.0) & (cl < 1e9)
    dropped_inv = int((~valid_close).sum())
    if dropped_inv > 0:
        out = out.loc[valid_close].copy()
        report["dropped_invalid"] = dropped_inv
    if out.empty:
        return out, report

    # 2. Repair missing/non-positive open, high, low and inverted wicks
    cl_arr = out["close"].to_numpy(dtype=np.float64, copy=True)
    op_arr = out["open"].to_numpy(dtype=np.float64, copy=True)
    hi_arr = out["high"].to_numpy(dtype=np.float64, copy=True)
    lo_arr = out["low"].to_numpy(dtype=np.float64, copy=True)

    bad_op = (~np.isfinite(op_arr)) | (op_arr <= 0.0) | (op_arr > 1e9)
    bad_hi = (~np.isfinite(hi_arr)) | (hi_arr <= 0.0) | (hi_arr > 1e9)
    bad_lo = (~np.isfinite(lo_arr)) | (lo_arr <= 0.0) | (lo_arr > 1e9)

    op_arr[bad_op] = cl_arr[bad_op]
    hi_arr[bad_hi] = np.maximum(op_arr[bad_hi], cl_arr[bad_hi])
    lo_arr[bad_lo] = np.minimum(op_arr[bad_lo], cl_arr[bad_lo])

    true_hi = np.maximum.reduce([op_arr, hi_arr, lo_arr, cl_arr])
    true_lo = np.minimum.reduce([op_arr, hi_arr, lo_arr, cl_arr])
    wick_fix = (true_hi != hi_arr) | (true_lo != lo_arr)
    repaired_cnt = int((bad_op | bad_hi | bad_lo | wick_fix).sum())
    if repaired_cnt > 0:
        out["open"] = op_arr
        out["high"] = true_hi
        out["low"] = true_lo
        report["repaired_ohlc"] = repaired_cnt

    # 3. Clamp negative / NaN volume and amount
    for vc in ("volume", "amount"):
        if vc in out.columns:
            arr = out[vc].to_numpy(dtype=np.float64, copy=True)
            bad_v = (~np.isfinite(arr)) | (arr < 0.0)
            if bad_v.any():
                arr[bad_v] = 0.0
                out[vc] = arr

    # 4. Drop zero-volume extreme bad ticks (e.g. high / low > 5.0 with zero volume)
    vol_arr = out["volume"].to_numpy(dtype=np.float64, copy=False) if "volume" in out.columns else np.zeros(len(out))
    hi_now = out["high"].to_numpy(dtype=np.float64, copy=False)
    lo_now = out["low"].to_numpy(dtype=np.float64, copy=False)
    bad_tick = (vol_arr <= 0.0) & (lo_now > 0.0) & ((hi_now / lo_now) > 5.0)
    if bad_tick.any():
        report["dropped_bad_tick"] = int(bad_tick.sum())
        out = out.loc[~bad_tick].copy()

    # 5. Normalize adj_factor
    if "adj_factor" in out.columns:
        af = out["adj_factor"].to_numpy(dtype=np.float64, copy=True)
        bad_af = (~np.isfinite(af)) | (af <= 0.0) | (af > 1e6)
        if bad_af.any():
            af[bad_af] = 1.0
            out["adj_factor"] = af

    # 6. Drop duplicate keys within the incoming batch itself (keep last)
    if time_col in out.columns and "symbol" in out.columns:
        out = out.drop_duplicates(subset=["symbol", time_col], keep="last")

    report["kept_rows"] = int(len(out))
    return out, report


def guard_adjustment_seam(
    incoming_df: pd.DataFrame,
    existing_meta: dict[str, dict[str, Any]],
    *,
    time_col: str = "trade_date",
) -> tuple[pd.DataFrame, dict[str, Any]]:
    """
    Validate cross-source `is_raw` and price-level continuity against existing warehouse metadata.

    `existing_meta[symbol]` contains:
      - has_raw: bool
      - last_date: str (YYYY-MM-DD)
      - last_raw_close: float
      - last_adj_factor: float
      - last_nonraw_close: float
    """
    seam_report: dict[str, Any] = {
        "seam_rejected_rows": 0,
        "seam_stitched_rows": 0,
        "seam_warnings": [],
    }
    if incoming_df is None or incoming_df.empty or not existing_meta:
        return incoming_df, seam_report

    # Fast path: only inspect symbols that actually exist in `existing_meta`
    inc_syms = set(incoming_df["symbol"].unique())
    overlap_syms = inc_syms & set(existing_meta.keys())
    if not overlap_syms:
        return incoming_df, seam_report

    out = incoming_df.copy()
    keep_mask = np.ones(len(out), dtype=bool)
    idx_values = out.index.to_numpy()

    # Group only the overlapping subset for O(k) validation
    key_len = 19 if time_col == "trade_time" else 10
    sub = out[out["symbol"].isin(overlap_syms)]
    for sym, grp in sub.groupby("symbol", sort=False):
        meta = existing_meta.get(str(sym))
        if not meta:
            continue
        has_raw = bool(meta.get("has_raw"))
        last_key = str(meta.get("last_time") or meta.get("last_date") or "")[:key_len]
        last_raw_close = float(meta.get("last_raw_close") or 0.0)
        last_af = float(meta.get("last_adj_factor") or 1.0)
        last_nonraw_close = float(meta.get("last_nonraw_close") or 0.0)
        mkt = str(grp["market"].iloc[-1] or "").upper() if "market" in grp.columns else ""

        inc_is_raw = grp["is_raw"].astype(bool)
        if has_raw:
            # Rule A: Existing canonical symbol is raw+adj_factor.
            # Never allow pre-adjusted (is_raw=False) rows to overwrite existing history or introduce a cliff.
            nonraw_grp = grp[~inc_is_raw]
            if not nonraw_grp.empty:
                keys_s = nonraw_grp[time_col].astype(str).str.slice(0, key_len)
                # A1: Reject historical overwrite of canonical raw dates/timestamps
                overwrite_idx = nonraw_grp.index[keys_s <= last_key]
                if len(overwrite_idx) > 0:
                    out_mask_drop = out.index.isin(overwrite_idx)
                    keep_mask &= ~out_mask_drop
                    seam_report["seam_rejected_rows"] += int(len(overwrite_idx))
                    if len(seam_report["seam_warnings"]) < 30:
                        seam_report["seam_warnings"].append({
                            "symbol": str(sym),
                            "type": "raw_downgrade_blocked",
                            "rows": int(len(overwrite_idx)),
                        })

                # A2: Check newer non-raw rows appended after last_key
                newer = nonraw_grp[keys_s > last_key].sort_values(time_col)
                if not newer.empty and last_raw_close > 0:
                    first_cl = float(newer["close"].iloc[0] or 0.0)
                    ratio = first_cl / last_raw_close if last_raw_close > 0 else 1.0
                    # Normal non-ex-dividend continuity band (±22%)
                    if 0.78 <= ratio <= 1.22:
                        out.loc[newer.index, "is_raw"] = True
                        out.loc[newer.index, "adj_factor"] = last_af if last_af > 0 else 1.0
                        seam_report["seam_stitched_rows"] += int(len(newer))
                    else:
                        keep_mask &= ~out.index.isin(newer.index)
                        seam_report["seam_rejected_rows"] += int(len(newer))
                        if len(seam_report["seam_warnings"]) < 30:
                            seam_report["seam_warnings"].append({
                                "symbol": str(sym),
                                "type": "raw_seam_cliff_quarantined",
                                "ratio": round(ratio, 4),
                                "rows": int(len(newer)),
                            })

            # Rule C: raw+adj_factor history must keep a monotonic cumulative factor.
            # If incoming raw rows lack a real factor (adj_factor==1.0 while stored last_af > 1.0),
            # verify price continuity (±22%) before carrying forward last_af; quarantine dividend cliffs.
            raw_grp = grp[inc_is_raw]
            if not raw_grp.empty and last_af > 0:
                raw_keys = raw_grp[time_col].astype(str).str.slice(0, key_len)
                newer_raw = raw_grp[raw_keys > last_key].sort_values(time_col)
                if not newer_raw.empty:
                    first_af = float(out.at[newer_raw.index[0], "adj_factor"] or 0.0)
                    missing_factor = (
                        last_af > 1.0 + 1e-6
                        and (not np.isfinite(first_af) or first_af <= 1.0 + 1e-9)
                    )
                    if missing_factor and last_raw_close > 0:
                        first_cl = float(newer_raw["close"].iloc[0] or 0.0)
                        ratio = first_cl / last_raw_close
                        if not (0.78 <= ratio <= 1.22):
                            keep_mask &= ~out.index.isin(newer_raw.index)
                            seam_report["seam_rejected_rows"] += int(len(newer_raw))
                            if len(seam_report["seam_warnings"]) < 30:
                                seam_report["seam_warnings"].append({
                                    "symbol": str(sym),
                                    "type": "raw_missing_factor_cliff_quarantined",
                                    "ratio": round(ratio, 4),
                                    "rows": int(len(newer_raw)),
                                })
                            newer_raw = newer_raw.iloc[0:0]

                    floor_af = last_af
                    fixed_raw = 0
                    for ix in newer_raw.index:
                        try:
                            af_v = float(out.at[ix, "adj_factor"])
                        except (TypeError, ValueError, KeyError):
                            af_v = 0.0
                        if not np.isfinite(af_v) or af_v <= 0.0 or af_v < floor_af * 0.999999:
                            out.at[ix, "adj_factor"] = round(floor_af, 6)
                            fixed_raw += 1
                        else:
                            floor_af = af_v
                    if fixed_raw:
                        seam_report["seam_stitched_rows"] += int(fixed_raw)
                        if len(seam_report["seam_warnings"]) < 30:
                            seam_report["seam_warnings"].append({
                                "symbol": str(sym),
                                "type": "raw_adj_factor_carried_forward",
                                "rows": int(fixed_raw),
                            })
        else:
            # Rule B: Existing symbol is non-raw (e.g. Yahoo / EastMoney fqt=1 / Global).
            keys_s = grp[time_col].astype(str).str.slice(0, key_len)
            # Rule B1: Guard against extreme split-mismatch seam cliffs (>2.5x or <0.35x) on non-raw append.
            if last_nonraw_close >= 0.5 and mkt != "GLOBAL":
                newer = grp[(keys_s > last_key) & (~inc_is_raw)].sort_values(time_col)
                if not newer.empty:
                    first_cl = float(newer["close"].iloc[0] or 0.0)
                    ratio = first_cl / last_nonraw_close
                    if ratio > 2.5 or ratio < 0.35:
                        keep_mask &= ~out.index.isin(newer.index)
                        seam_report["seam_rejected_rows"] += int(len(newer))
                        if len(seam_report["seam_warnings"]) < 30:
                            seam_report["seam_warnings"].append({
                                "symbol": str(sym),
                                "type": "cross_source_cliff_quarantined",
                                "ratio": round(ratio, 4),
                                "rows": int(len(newer)),
                            })

            # Rule B2: Guard against factorless raw fallback (e.g. Sina/Pytdx with adj_factor==1.0)
            # mixing unadjusted bars into an existing pre-adjusted (is_raw=False) series.
            raw_grp = grp[inc_is_raw]
            if not raw_grp.empty:
                has_real_af = bool((raw_grp["adj_factor"].astype(float) - 1.0).abs().gt(1e-6).any())
                if not has_real_af:
                    raw_keys = raw_grp[time_col].astype(str).str.slice(0, key_len)
                    overwrite_idx = raw_grp.index[raw_keys <= last_key]
                    if len(overwrite_idx) > 0:
                        keep_mask &= ~out.index.isin(overwrite_idx)
                        seam_report["seam_rejected_rows"] += int(len(overwrite_idx))
                        if len(seam_report["seam_warnings"]) < 30:
                            seam_report["seam_warnings"].append({
                                "symbol": str(sym),
                                "type": "nonraw_raw_overwrite_blocked",
                                "rows": int(len(overwrite_idx)),
                            })
                    newer_raw = raw_grp[raw_keys > last_key].sort_values(time_col)
                    if not newer_raw.empty:
                        if last_nonraw_close > 0 and mkt != "GLOBAL":
                            first_cl = float(newer_raw["close"].iloc[0] or 0.0)
                            ratio = first_cl / last_nonraw_close
                            if 0.78 <= ratio <= 1.22:
                                out.loc[newer_raw.index, "is_raw"] = False
                                out.loc[newer_raw.index, "adj_factor"] = 1.0
                                seam_report["seam_stitched_rows"] += int(len(newer_raw))
                            else:
                                keep_mask &= ~out.index.isin(newer_raw.index)
                                seam_report["seam_rejected_rows"] += int(len(newer_raw))
                                if len(seam_report["seam_warnings"]) < 30:
                                    seam_report["seam_warnings"].append({
                                        "symbol": str(sym),
                                        "type": "nonraw_seam_cliff_quarantined",
                                        "ratio": round(ratio, 4),
                                        "rows": int(len(newer_raw)),
                                    })
                        else:
                            out.loc[newer_raw.index, "is_raw"] = False
                            out.loc[newer_raw.index, "adj_factor"] = 1.0
                            seam_report["seam_stitched_rows"] += int(len(newer_raw))

    if not keep_mask.all():
        out = out.loc[keep_mask].copy()
    return out, seam_report
