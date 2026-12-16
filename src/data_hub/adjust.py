from __future__ import annotations

"""
Live-path price adjustment (前复权 / 不复权 / 后复权) for the data hub.

Different upstream feeds have completely different adjustment natures, and the
UI toggle used to be silently ignored for any live-fetched bars:

  nature                       sources                         how we honour `adj`
  ---------------------------  ------------------------------  ----------------------------------
  native (server-side param)   eastmoney (fqt), tencent        asked upstream, nothing to do
  raw + exact factor           ext:tushare, baostock, bind:*   price * af / af_latest   (qfq)
                                                               price * af               (hfq)
  raw, NO factor               pytdx (TDX TCP), sina           TDX xdxr events (除权除息) -> factors
  pre-adjusted adj-close       yahoo                           none = divide by adjclose ratio;
                                                               qfq/hfq = adj-close (total return)

`apply_adjustment` mutates the bar dicts in-place and reports what was *actually*
delivered so the UI can be honest when the requested basis cannot be produced.
"""

import bisect
from typing import Any

NATIVE_SOURCES = {"eastmoney", "tencent"}
FACTOR_SOURCES = ("ext:tushare", "baostock", "ext:bind:")
RAW_NO_FACTOR_SOURCES = {"pytdx", "sina"}
CN_EQUITY_MARKETS = {"CN_STOCK", "CN_ETF"}
NO_ADJ_MARKETS = {"CN_INDEX", "FX", "CRYPTO", "COMMODITY", "RATE", "MACRO"}


def normalize_adj(adj: str | None) -> str:
    s = (adj or "qfq").strip().lower()
    if s in ("none", "raw", "bfq", "no", "0"):
        return "none"
    if s in ("hfq", "back", "2"):
        return "hfq"
    return "qfq"


def _scale(b: dict[str, Any], k: float) -> None:
    if k == 1.0:
        return
    for key in ("open", "high", "low", "close"):
        v = b.get(key)
        if isinstance(v, (int, float)):
            b[key] = round(float(v) * k, 4)
    vol = b.get("volume")
    # price-adjusted volume is intentionally left raw (matches EastMoney / TradingView behaviour)
    _ = vol


def xdxr_to_factors(events: list[dict[str, Any]], bars: list[dict[str, Any]]) -> list[tuple[str, float]]:
    """Convert TDX xdxr rows into (ex_date, pre-close adjustment ratio) using RAW closes in `bars`."""
    if not events or not bars:
        return []
    dates = [str(b.get("time") or "")[:10] for b in bars]
    # daily close per date (last bar of the day for intraday series)
    day_close: dict[str, float] = {}
    for d, b in zip(dates, bars):
        try:
            day_close[d] = float(b.get("close"))
        except (TypeError, ValueError):
            continue
    ordered = sorted(day_close)
    first, last = ordered[0], ordered[-1]
    out: list[tuple[str, float]] = []
    for ev in events:
        try:
            if int(ev.get("category") or 0) != 1:
                continue
            d = f"{int(ev['year']):04d}-{int(ev['month']):02d}-{int(ev['day']):02d}"
        except (KeyError, TypeError, ValueError):
            continue
        if d <= first or d > last:
            continue
        idx = bisect.bisect_left(ordered, d) - 1
        if idx < 0:
            continue
        pc = day_close.get(ordered[idx]) or 0.0
        if pc <= 0:
            continue
        cash = float(ev.get("fenhong") or 0.0) / 10.0
        bonus = float(ev.get("songzhuangu") or 0.0) / 10.0
        rights = float(ev.get("peigu") or 0.0) / 10.0
        rights_px = float(ev.get("peigujia") or 0.0)
        adj_pc = (pc - cash + rights * rights_px) / (1.0 + bonus + rights)
        if adj_pc <= 0:
            continue
        f = adj_pc / pc
        if not (0.05 < f <= 1.2):
            continue
        out.append((d, f))
    out.sort()
    return out


def _apply_event_factors(bars: list[dict[str, Any]], events: list[tuple[str, float]], adj: str) -> None:
    if not events:
        return
    ex_dates = [e[0] for e in events]
    fs = [e[1] for e in events]
    n = len(events)
    # suffix product for qfq (events strictly after bar date), prefix product for hfq (events <= bar date)
    suffix = [1.0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] * fs[i]
    prefix = [1.0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] * fs[i]
    for b in bars:
        d = str(b.get("time") or "")[:10]
        if adj == "qfq":
            k = suffix[bisect.bisect_right(ex_dates, d)]
        else:
            k = 1.0 / max(1e-9, prefix[bisect.bisect_right(ex_dates, d)])
        _scale(b, k)


def apply_adjustment(
    bars: list[dict[str, Any]],
    ubars: list[Any],
    adj: str,
    src: str,
    market: str,
    symbol: str,
    manager: Any = None,
) -> tuple[str, str]:
    """Mutate `bars` so they match `adj`. Returns (adj_actual, method)."""
    adj = normalize_adj(adj)
    if not bars:
        return adj, "empty"
    if market in NO_ADJ_MARKETS:
        return "n/a", "not_applicable"
    base_src = str(src or "").split("+")[-1]

    intraday = bool(ubars) and str(getattr(ubars[0], "interval", "1d")) not in ("1d", "1w", "1M")
    if base_src in NATIVE_SOURCES and not (base_src == "tencent" and intraday):
        return adj, "native"

    if base_src == "yahoo":
        if adj == "none":
            for b, ub in zip(bars, ubars):
                ratio = float(getattr(ub, "adj_factor", 1.0) or 1.0)
                if ratio > 0:
                    _scale(b, 1.0 / ratio)
            return "none", "yahoo_unadjusted"
        return "qfq", "yahoo_adjclose"

    has_factor = any(abs(float(getattr(u, "adj_factor", 1.0) or 1.0) - 1.0) > 1e-9 for u in ubars)
    is_raw = all(bool(getattr(u, "is_raw", True)) for u in ubars)

    if is_raw and has_factor and (base_src.startswith(FACTOR_SOURCES) or base_src in FACTOR_SOURCES):
        afs = [float(getattr(u, "adj_factor", 1.0) or 1.0) for u in ubars]
        latest = afs[-1] or 1.0
        for b, af in zip(bars, afs):
            if adj == "qfq":
                _scale(b, af / latest)
            elif adj == "hfq":
                _scale(b, af)
        return adj, "factor"

    if is_raw and (base_src in RAW_NO_FACTOR_SOURCES or not has_factor):
        if adj == "none" or market not in CN_EQUITY_MARKETS:
            return ("none" if market in CN_EQUITY_MARKETS else "n/a"), "raw"
        events: list[dict[str, Any]] = []
        try:
            prov = manager.get_provider("pytdx") if manager is not None else None
            if prov is not None and hasattr(prov, "fetch_xdxr"):
                events = prov.fetch_xdxr(symbol) or []
        except Exception:
            events = []
        factors = xdxr_to_factors(events, bars)
        if factors:
            _apply_event_factors(bars, factors, adj)
            return adj, "tdx_xdxr"
        if events:  # events exist but none fell inside the window -> raw series is already continuous
            return adj, "tdx_xdxr_no_event"
        return "none", "raw_unadjusted"

    # pre-adjusted (is_raw False) with unknown basis, e.g. legacy rows: assume forward-adjusted
    return "qfq", "pre_adjusted"
