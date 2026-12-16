from __future__ import annotations

"""
Built-in Free Provider: Tongdaxin Direct TCP (`pytdx`).

Zero-config, binary TCP protocol straight to broker TDX quote servers:
- Completely immune to HTTP web anti-scraping / browser fingerprinting.
- Ultra-fast A-share daily bars, 5-minute K-lines, and real-time quotes.
- Automatically benchmarks and caches the fastest responsive TDX HQ host.
"""

import concurrent.futures
import datetime
import threading
import time
from typing import Any

from ..base import BaseDataProvider
from ..schema import UnifiedBar, UnifiedQuote, convert_tz_datetime_str, normalize_date_str, normalize_datetime_str, safe_float
from ..symbols import canonicalize, to_eastmoney_secid, to_pytdx_code

try:
    from pytdx.hq import TdxHq_API as _TdxHq_API
    from pytdx.config.hosts import hq_hosts as _TDX_HOSTS
except Exception:
    _TdxHq_API = None
    _TDX_HOSTS = []

_TDX_LOCK = threading.RLock()
_BEST_HOST: tuple[str, int] | None = None
_PROBE_FAIL_UNTIL: float = 0.0

_FALLBACK_HOSTS: list[tuple[str, int]] = [
    ("116.205.163.254", 7709),
    ("116.205.171.132", 7709),
    ("116.205.183.150", 7709),
    ("110.41.147.114", 7709),
    ("124.71.9.153", 7709),
    ("124.71.187.122", 7709),
    ("124.71.187.72", 7709),
    ("124.70.199.56", 7709),
    ("121.36.225.169", 7709),
    ("123.60.70.228", 7709),
    ("119.97.185.59", 7709),
    ("180.153.18.170", 7709),
    ("119.147.212.81", 7709),
    ("114.80.63.12", 7709),
]


def _probe_single_host(pair: tuple[str, int]) -> tuple[str, int] | None:
    host, port = pair
    api = _TdxHq_API(heartbeat=False, auto_retry=False, raise_exception=False)
    try:
        if api.connect(host, port, time_out=1.8):
            # Verify K-line binary protocol actually returns bars (avoid false-positive TCP-only nodes)
            sample = api.get_security_bars(9, 1, "600519", 0, 2)
            if sample and len(sample) > 0:
                return (host, port)
    except Exception:
        pass
    finally:
        try:
            api.disconnect()
        except Exception:
            pass
    return None


def _pick_host() -> tuple[str, int] | None:
    global _BEST_HOST, _PROBE_FAIL_UNTIL
    if _TdxHq_API is None:
        return None
    if _BEST_HOST is not None:
        return _BEST_HOST
    if time.monotonic() < _PROBE_FAIL_UNTIL:
        return None
    cands: list[tuple[str, int]] = list(_FALLBACK_HOSTS)
    for h in (_TDX_HOSTS or [])[:12]:
        try:
            pair = (str(h[1]), int(h[2]))
            if pair not in cands:
                cands.append(pair)
        except Exception:
            continue
    # Parallel probe completes in ~2s total instead of stalling 30s+ serially
    with concurrent.futures.ThreadPoolExecutor(max_workers=min(12, len(cands))) as ex:
        futs = [ex.submit(_probe_single_host, pair) for pair in cands]
        for fut in concurrent.futures.as_completed(futs):
            try:
                hit = fut.result()
                if hit:
                    _BEST_HOST = hit
                    for f in futs:
                        f.cancel()
                    return _BEST_HOST
            except Exception:
                continue
    _PROBE_FAIL_UNTIL = time.monotonic() + 600.0
    return None


class PytdxProvider(BaseDataProvider):
    name = "pytdx"
    label = "通达信直连 (内置免费 · TCP)"
    is_builtin = True
    priority = 45
    min_interval_sec = 0.02
    markets = {"CN_STOCK", "CN_ETF", "CN_INDEX"}
    capabilities = {"bars_1d", "bars_5m", "realtime_quote"}

    def is_available(self) -> bool:
        return _TdxHq_API is not None

    def _fetch_bars_category(
        self,
        symbol: str,
        category: int,  # 0=5m, 9=1d
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
    ) -> list[UnifiedBar]:
        global _BEST_HOST
        if not self.is_available():
            return []
        sym, mkt, _ = canonicalize(symbol)
        tdx_info = to_pytdx_code(sym)
        if not tdx_info:
            return []
        tdx_mkt, code6, is_idx = tdx_info
        secid = to_eastmoney_secid(sym)
        iv = {0: "5m", 1: "15m", 2: "30m", 3: "60m"}.get(category, "1d")
        is_intraday = category in (0, 1, 2, 3)
        sd_iso = start_date.isoformat() if start_date else "1990-01-01"
        ed_iso = end_date.isoformat() if end_date else "2099-12-31"
        max_pages = 30 if is_intraday else 8

        raw_rows: list[dict[str, Any]] = []
        with _TDX_LOCK:
            hp = _pick_host()
            if not hp:
                return []
            api = _TdxHq_API(heartbeat=False, auto_retry=False)
            try:
                if not api.connect(hp[0], hp[1], time_out=4.0):
                    _BEST_HOST = None
                    return []
                offset = 0
                for _ in range(max_pages):
                    batch = (
                        api.get_index_bars(category, tdx_mkt, code6, offset, 800)
                        if is_idx
                        else api.get_security_bars(category, tdx_mkt, code6, offset, 800)
                    )
                    if not batch:
                        break
                    raw_rows = list(batch) + raw_rows
                    first_dt = str(batch[0].get("datetime") or "")[:10]
                    if first_dt and first_dt < sd_iso:
                        break
                    if limit and len(raw_rows) >= limit + 40:
                        break
                    if len(batch) < 800:
                        break
                    offset += 800
            except Exception:
                _BEST_HOST = None
                raise
            finally:
                try:
                    api.disconnect()
                except Exception:
                    pass

        out: list[UnifiedBar] = []
        seen: set[str] = set()
        prev_c: float | None = None
        for r in raw_rows:
            dt_raw = r.get("datetime") or ""
            dt_str = convert_tz_datetime_str(normalize_datetime_str(dt_raw), 8.0) if is_intraday else normalize_date_str(dt_raw)
            if not dt_str or dt_str in seen:
                continue
            if dt_str[:10] < sd_iso or dt_str[:10] > ed_iso:
                continue
            c = safe_float(r.get("close"), None)
            if c is None or c <= 0:
                continue
            seen.add(dt_str)
            o = safe_float(r.get("open"), c)
            h = safe_float(r.get("high"), c)
            l = safe_float(r.get("low"), c)
            v = safe_float(r.get("vol"), 0.0) or 0.0
            amt = safe_float(r.get("amount"), 0.0) or 0.0
            pct = round((c / prev_c - 1.0) * 100.0, 4) if (prev_c and prev_c > 0) else 0.0
            prev_c = c
            out.append(
                UnifiedBar(
                    symbol=sym,
                    secid=secid,
                    trade_time=dt_str,
                    interval=iv,
                    open=round(o if o is not None else c, 4),
                    high=round(h if h is not None else c, 4),
                    low=round(l if l is not None else c, 4),
                    close=round(c, 4),
                    volume=round(v, 2),
                    amount=round(amt, 2),
                    adj_factor=1.0,
                    pct_chg=pct,
                    market=mkt,
                    name=sym,
                    source="pytdx",
                    is_raw=True,
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    _XDXR_CACHE: dict[str, tuple[float, list[dict[str, Any]]]] = {}

    def fetch_xdxr(self, symbol: str) -> list[dict[str, Any]]:
        """TDX 除权除息 events (category 1 = dividend / bonus / rights). Cached 6h per symbol.

        TDX serves RAW (不复权) OHLC only, so qfq/hfq must be derived from these events.
        """
        global _BEST_HOST
        if not self.is_available():
            return []
        sym, _mkt, _ = canonicalize(symbol)
        hit = self._XDXR_CACHE.get(sym)
        if hit and time.monotonic() - hit[0] < 6 * 3600:
            return hit[1]
        info = to_pytdx_code(sym)
        if not info or info[2]:  # unknown / index
            return []
        rows: list[dict[str, Any]] = []
        with _TDX_LOCK:
            hp = _pick_host()
            if not hp:
                return []
            api = _TdxHq_API(heartbeat=False, auto_retry=False)
            try:
                if not api.connect(hp[0], hp[1], time_out=4.0):
                    _BEST_HOST = None
                    return []
                rows = [dict(r) for r in (api.get_xdxr_info(info[0], info[1]) or [])]
            except Exception:
                _BEST_HOST = None
                return []
            finally:
                try:
                    api.disconnect()
                except Exception:
                    pass
        self._XDXR_CACHE[sym] = (time.monotonic(), rows)
        return rows

    def fetch_daily_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        return self._fetch_bars_category(symbol, 9, start_date, end_date, limit=limit)

    def fetch_5m_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        iv = str(kwargs.get("interval") or "5m").strip().lower()
        category = {"5m": 0, "15m": 1, "30m": 2, "60m": 3, "1h": 3}.get(iv, 0)
        return self._fetch_bars_category(symbol, category, start_date, end_date, limit=limit)

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        global _BEST_HOST
        if not self.is_available():
            return {}
        reqs: list[tuple[int, str]] = []
        lookup: dict[tuple[int, str], tuple[str, str]] = {}
        for s in symbols:
            sym, mkt, _ = canonicalize(s)
            ti = to_pytdx_code(sym)
            if ti:
                key = (ti[0], ti[1])
                if key not in lookup:
                    lookup[key] = (sym, mkt)
                    reqs.append(key)
        if not reqs:
            return {}

        out: dict[str, UnifiedQuote] = {}
        with _TDX_LOCK:
            hp = _pick_host()
            if not hp:
                return {}
            api = _TdxHq_API(heartbeat=False, auto_retry=False)
            try:
                if not api.connect(hp[0], hp[1], time_out=3.5):
                    _BEST_HOST = None
                    return {}
                for i in range(0, len(reqs), 60):
                    rows = api.get_security_quotes(reqs[i : i + 60]) or []
                    for r in rows:
                        key = (int(r.get("market", -1)), str(r.get("code") or ""))
                        if key not in lookup:
                            continue
                        sym, mkt = lookup[key]
                        price = safe_float(r.get("price"), None)
                        prev = safe_float(r.get("last_close"), None)
                        if price is None or price <= 0:
                            price = prev
                        if price is None:
                            continue
                        chg = round(price - prev, 4) if (prev and prev > 0) else 0.0
                        pct = round((chg / prev) * 100.0, 2) if (prev and prev > 0) else 0.0
                        out[sym] = UnifiedQuote(
                            symbol=sym,
                            secid=to_eastmoney_secid(sym),
                            name=sym,
                            market=mkt,
                            price=round(price, 4),
                            chg=chg,
                            pct=pct,
                            open=safe_float(r.get("open"), None),
                            high=safe_float(r.get("high"), None),
                            low=safe_float(r.get("low"), None),
                            prev_close=prev,
                            volume=safe_float(r.get("vol"), 0.0) or 0.0,
                            amount=safe_float(r.get("amount"), 0.0) or 0.0,
                            bid1=safe_float(r.get("bid1"), None),
                            ask1=safe_float(r.get("ask1"), None),
                            spark=[prev, price] if (prev and price) else [],
                            quote_time=time.strftime("%Y-%m-%d %H:%M:%S"),
                            source="pytdx",
                        )
            except Exception:
                _BEST_HOST = None
                raise
            finally:
                try:
                    api.disconnect()
                except Exception:
                    pass
        return out
