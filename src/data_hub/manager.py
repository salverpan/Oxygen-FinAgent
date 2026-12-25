from __future__ import annotations

"""
DataProviderManager & DataHub — Unified Multi-Source Orchestration & Serving Layer.

Architecture (combining daily_stock_analysis's resilient failover + OpenBB's unified contract):
1. Built-in zero-config free providers work out of the box with NO external API keys.
2. Optional external APIs (Tushare, FMP, Finnhub, or ANY user connector with `hub_binding`)
   dynamically plug into high-priority slots when configured and healthy.
3. CircuitBreaker guards every provider against timeouts, 429 rate-limits, and broken endpoints,
   failing over transparently along market-aware priority chains.
4. `DataHub` unifies Local Parquet+DuckDB Warehouse + `o2.sqlite` + Live Multi-Source Manager +
   News Engine into a single serving facade for Dashboard, Backtest/Factor Labs, Widgets & AI Agents.
"""

import datetime
import os
import threading
import time
from dataclasses import replace as dc_replace
from typing import Any
from zoneinfo import ZoneInfo

from .adjust import apply_adjustment, normalize_adj
from .base import BaseDataProvider
from .calendars import (
    expected_latest_session as _cal_expected_latest_session,
    has_session_closed_today as _cal_has_session_closed_today,
    latest_session_on_or_before as _cal_latest_session,
)
from .circuit_breaker import CircuitBreaker
from .providers import (
    BaostockProvider,
    BinanceProvider,
    CbrProvider,
    CninfoProvider,
    CoinGeckoProvider,
    EastMoneyProvider,
    NasdaqProvider,
    OkxProvider,
    PytdxProvider,
    SecEdgarProvider,
    SinaProvider,
    StooqProvider,
    TencentProvider,
    TushareExternalProvider,
    XueqiuProvider,
    YahooProvider,
    build_external_providers,
)
from .schema import (
    HUB_BINDING_SCHEMAS,
    UnifiedAnnouncement,
    UnifiedBar,
    UnifiedFundamental,
    UnifiedMoneyFlow,
    UnifiedQuote,
)
from .symbols import canonicalize, resolve_symbol_from_db, to_eastmoney_secid, to_yahoo_symbol


# Market + dataset default priority ordering (provider name prefixes matched in order)
_ROUTE_ORDER: dict[tuple[str, str], list[str]] = {
    # --- CN Equities / ETFs / Indices ---
    ("CN", "bars_1d"): ["ext:tushare", "ext:bind:", "eastmoney", "baostock", "pytdx", "tencent", "sina", "yahoo"],
    ("CN", "bars_5m_deep"): ["ext:bind:", "baostock", "pytdx", "eastmoney", "sina", "tencent"],
    ("CN", "bars_5m_recent"): ["ext:bind:", "eastmoney", "baostock", "pytdx", "sina", "tencent"],
    ("CN", "realtime_quote"): ["tencent", "sina", "eastmoney", "pytdx", "xueqiu", "ext:bind:", "ext:tushare", "yahoo"],
    ("CN", "fundamentals"): ["ext:tushare", "ext:bind:", "eastmoney", "baostock"],
    ("CN", "moneyflow"): ["ext:tushare", "ext:bind:", "eastmoney"],
    ("CN", "announcements"): ["cninfo", "ext:bind:"],
    ("CN", "stock_list"): ["ext:tushare", "eastmoney", "baostock"],
    ("CN", "trade_cal"): ["ext:tushare", "baostock"],
    ("CN", "movers"): ["eastmoney", "sina"],
    ("CN", "sectors"): ["eastmoney", "sina"],
    # --- HK Equities ---
    ("HK", "bars_1d"): ["ext:tushare", "ext:bind:", "yahoo", "eastmoney", "tencent"],
    ("HK", "bars_5m_deep"): ["ext:bind:", "eastmoney", "yahoo", "tencent"],
    ("HK", "bars_5m_recent"): ["ext:bind:", "yahoo", "eastmoney", "tencent"],
    ("HK", "realtime_quote"): ["tencent", "sina", "eastmoney", "yahoo", "xueqiu", "ext:bind:"],
    ("HK", "fundamentals"): ["ext:bind:"],
    ("HK", "announcements"): ["ext:bind:"],
    # --- US Equities / ETFs ---
    ("US", "bars_1d"): ["ext:fmp", "ext:bind:", "eastmoney", "yahoo", "tencent", "stooq", "nasdaq"],
    ("US", "bars_5m_deep"): ["ext:bind:", "eastmoney", "yahoo"],
    ("US", "bars_5m_recent"): ["ext:bind:", "eastmoney", "yahoo"],
    ("US", "realtime_quote"): ["ext:fmp", "ext:finnhub", "ext:bind:", "tencent", "sina", "eastmoney", "yahoo", "nasdaq", "xueqiu"],
    ("US", "fundamentals"): ["ext:fmp", "sec_edgar", "ext:bind:"],
    ("US", "announcements"): ["sec_edgar", "ext:bind:"],
    # --- Global / FX / Commodities / Crypto ---
    ("GLOBAL", "bars_1d"): ["cbr", "binance", "okx", "eastmoney", "yahoo", "stooq", "coingecko", "ext:tushare", "ext:bind:"],
    ("GLOBAL", "bars_5m_deep"): ["binance", "okx", "eastmoney", "yahoo", "ext:bind:"],
    ("GLOBAL", "bars_5m_recent"): ["binance", "okx", "eastmoney", "yahoo", "ext:bind:"],
    ("GLOBAL", "realtime_quote"): ["binance", "okx", "eastmoney", "sina", "coingecko", "cbr", "yahoo", "ext:bind:"],
}


def _market_group(market: str) -> str:
    m = (market or "").upper()
    if m.startswith("CN"):
        return "CN"
    if m.startswith("HK"):
        return "HK"
    if m.startswith("US"):
        return "US"
    return "GLOBAL"


def _expected_latest_date(
    end_date: datetime.date | None,
    market: str,
    asset_class: str,
) -> datetime.date:
    """Official exchange-calendar-aware latest trading date up to `end_date`."""
    return _cal_expected_latest_session(end_date, market, asset_class)


def _bars_last_date(rows: list[UnifiedBar]) -> str:
    if not rows:
        return ""
    return str(rows[-1].trade_time or "")[:10]


def _splice_newer_tail(
    base: list[UnifiedBar],
    tail: list[UnifiedBar],
    *,
    max_jump_ratio: float = 0.22,
) -> list[UnifiedBar] | None:
    """Safely splice strictly newer bars from `tail` onto deeper `base` history after continuity validation."""
    if not base or not tail:
        return None
    base_last = base[-1]
    base_last_t = str(base_last.trade_time or "")
    base_last_c = float(base_last.close or 0.0)
    if not base_last_t or base_last_c <= 0.0:
        return None

    newer = [b for b in tail if str(b.trade_time or "") > base_last_t]
    if not newer:
        return None

    # Prefer exact timestamp (or same-day for daily) overlap check to verify same price basis
    overlap = next((b for b in reversed(tail) if str(b.trade_time or "") == base_last_t), None)
    if overlap is not None and float(overlap.close or 0.0) > 0.0:
        if abs(float(overlap.close) / base_last_c - 1.0) > 0.05:
            return None
    else:
        first_c = float(newer[0].close or 0.0)
        if first_c <= 0.0:
            return None
        ratio = first_c / base_last_c
        if ratio < (1.0 - max_jump_ratio) or ratio > (1.0 + max_jump_ratio):
            return None

    # Keep is_raw + adj_factor consistent with `base` on spliced non-dividend tail bars
    base_is_raw = bool(base_last.is_raw)
    base_af = float(base_last.adj_factor or 1.0)
    aligned: list[UnifiedBar] = []
    for b in newer:
        if base_is_raw and (not b.is_raw or (base_af > 1.0 + 1e-6 and float(b.adj_factor or 1.0) <= 1.0 + 1e-9)):
            aligned.append(dc_replace(b, is_raw=True, adj_factor=base_af))
        elif (not base_is_raw) and b.is_raw and abs(float(b.adj_factor or 1.0) - 1.0) <= 1e-9:
            aligned.append(dc_replace(b, is_raw=False, adj_factor=1.0))
        else:
            aligned.append(b)
    return list(base) + aligned


def resample_bars_list(bars: list[dict[str, Any]], target_interval: str) -> list[dict[str, Any]]:
    """Resample 1d -> 1w/1M OR 5m -> 15m/30m/60m cleanly in pure Python."""
    if not bars:
        return []
    iv = (target_interval or "1d").strip()
    if iv in ("1d", "5m"):
        return bars

    def _bucket(t: str) -> str:
        if iv == "1w":
            try:
                d = datetime.date.fromisoformat(t[:10])
                iso = d.isocalendar()
                return f"{iso[0]}-W{iso[1]:02d}"
            except ValueError:
                return t[:10]
        if iv == "1M":
            return t[:7]
        # Intraday minutes: 15m / 30m / 60m
        step = {"15m": 15, "30m": 30, "60m": 60}.get(iv, 0)
        if step and len(t) >= 16:
            day = t[:10]
            try:
                hh = int(t[11:13])
                mm = int(t[14:16])
                total = hh * 60 + mm
                # Align bar end-time cleanly to step boundary
                b_end = ((total - 1) // step + 1) * step if total > 0 else step
                eh, em = divmod(b_end, 60)
                return f"{day} {eh:02d}:{em:02d}:00"
            except ValueError:
                return t
        return t

    grouped: list[dict[str, Any]] = []
    cur_key = ""
    cur: dict[str, Any] | None = None
    for b in bars:
        t = str(b.get("time") or b.get("trade_time") or "")
        if not t:
            continue
        bk = _bucket(t)
        if bk != cur_key:
            if cur is not None:
                grouped.append(cur)
            cur_key = bk
            cur = {
                "time": t if iv in ("1w", "1M") else bk,
                "open": float(b["open"]),
                "high": float(b["high"]),
                "low": float(b["low"]),
                "close": float(b["close"]),
                "volume": float(b.get("volume") or 0.0),
                "amount": float(b.get("amount") or 0.0),
            }
        else:
            assert cur is not None
            cur["time"] = t if iv in ("1w", "1M") else bk
            cur["high"] = max(cur["high"], float(b["high"]))
            cur["low"] = min(cur["low"], float(b["low"]))
            cur["close"] = float(b["close"])
            cur["volume"] = round(cur["volume"] + float(b.get("volume") or 0.0), 2)
            cur["amount"] = round(cur["amount"] + float(b.get("amount") or 0.0), 2)
    if cur is not None:
        grouped.append(cur)
    return grouped


class DataProviderManager:
    """
    Central Multi-Source Strategy, Priority Routing & Circuit-Breaker Coordinator.
    Modeled on daily_stock_analysis's DataFetcherManager + OpenBB's provider registry.
    """

    def __init__(
        self,
        *,
        proxy_url: str = "",
        api_connectors: list[dict[str, Any]] | None = None,
        explicit_tushare: tuple[str, str] | None = None,
        db_path: str = "",
        failure_threshold: int = 3,
        cooldown_sec: float = 90.0,
    ):
        self.proxy_url = proxy_url
        self.db_path = db_path
        self._lock = threading.RLock()
        self.breaker = CircuitBreaker(failure_threshold=failure_threshold, base_cooldown_sec=cooldown_sec)
        self._providers: dict[str, BaseDataProvider] = {}
        self._last_daily_attempts: list[dict[str, Any]] = []
        self._register_builtins()
        self.reload_external_providers(api_connectors, explicit_tushare=explicit_tushare)

    def _register_builtins(self) -> None:
        builtins: list[BaseDataProvider] = [
            EastMoneyProvider(proxy_url=self.proxy_url),
            BaostockProvider(proxy_url=self.proxy_url),
            PytdxProvider(proxy_url=self.proxy_url),
            TencentProvider(proxy_url=self.proxy_url),
            SinaProvider(proxy_url=self.proxy_url),
            YahooProvider(proxy_url=self.proxy_url),
            StooqProvider(proxy_url=self.proxy_url),
            NasdaqProvider(proxy_url=self.proxy_url),
            XueqiuProvider(proxy_url=self.proxy_url),
            CninfoProvider(proxy_url=self.proxy_url),
            SecEdgarProvider(proxy_url=self.proxy_url),
            CoinGeckoProvider(proxy_url=self.proxy_url),
            BinanceProvider(proxy_url=self.proxy_url),
            OkxProvider(proxy_url=self.proxy_url),
            CbrProvider(proxy_url=self.proxy_url),
        ]
        for p in builtins:
            self._providers[p.name] = p
            if p.min_interval_sec > 0:
                self.breaker.configure_rate_limit(p.name, p.min_interval_sec)

    def register_provider(self, provider: BaseDataProvider) -> None:
        """Public plugin hook to register a custom BaseDataProvider at runtime."""
        with self._lock:
            provider.proxy_url = self.proxy_url
            self._providers[provider.name] = provider
            if provider.min_interval_sec > 0:
                self.breaker.configure_rate_limit(provider.name, provider.min_interval_sec)

    def set_proxy(self, proxy_url: str) -> None:
        new_px = (proxy_url or "").strip()
        if new_px == self.proxy_url:
            return
        with self._lock:
            if new_px == self.proxy_url:
                return
            self.proxy_url = new_px
            for p in self._providers.values():
                p.proxy_url = self.proxy_url

    update_proxy = set_proxy

    def reload_external_providers(
        self,
        api_connectors: list[dict[str, Any]] | None,
        *,
        explicit_tushare: tuple[str, str] | None = None,
    ) -> None:
        """Hot-reload optional external API providers (Tushare, FMP, Finnhub, custom `hub_binding`)."""
        exts = build_external_providers(
            api_connectors,
            proxy_url=self.proxy_url,
            db_path=self.db_path,
            explicit_tushare=explicit_tushare,
        )
        with self._lock:
            for k in list(self._providers.keys()):
                if not self._providers[k].is_builtin:
                    self._providers.pop(k, None)
            for p in exts:
                self._providers[p.name] = p
                if p.min_interval_sec > 0:
                    self.breaker.configure_rate_limit(p.name, p.min_interval_sec)

    def get_provider(self, name: str) -> BaseDataProvider | None:
        return self._providers.get(name)

    def get_tushare_provider(self) -> TushareExternalProvider | None:
        p = self._providers.get("ext:tushare")
        if isinstance(p, TushareExternalProvider) and p.is_available() and self.breaker.allow_request(p.name):
            return p
        return None

    def _ordered_candidates(
        self,
        dataset: str,
        market: str,
        *,
        mode: str = "auto",
        route_key_override: str = "",
        exclude: set[str] | None = None,
    ) -> list[BaseDataProvider]:
        mg = _market_group(market)
        rkey = route_key_override or dataset
        pref_order = list(_ROUTE_ORDER.get((mg, rkey), []))

        # Respect user's explicit market_source_mode preference if set
        m_low = (mode or "auto").strip().lower()
        if m_low == "yfinance" and "yahoo" in pref_order:
            pref_order.remove("yahoo")
            pref_order.insert(0, "yahoo")
        elif m_low == "tushare" and "ext:tushare" in pref_order:
            pref_order.remove("ext:tushare")
            pref_order.insert(0, "ext:tushare")
        elif m_low == "free_only":
            pref_order = [x for x in pref_order if not x.startswith("ext:")]

        with self._lock:
            avail = [
                p for p in self._providers.values()
                if p.supports(dataset, market)
                and (not exclude or p.name not in exclude)
                and (m_low != "free_only" or p.is_builtin)
            ]

        def _rank(p: BaseDataProvider) -> tuple[int, int, str]:
            for idx, pat in enumerate(pref_order):
                if p.name == pat or (pat.endswith(":") and p.name.startswith(pat)):
                    return (idx, p.priority, p.name)
            return (len(pref_order) + 10, p.priority, p.name)

        avail.sort(key=_rank)
        return avail

    def _exec_with_breaker(self, prov: BaseDataProvider, fn, *args, **kwargs):
        if not self.breaker.allow_request(prov.name):
            return None, "circuit_open"
        self.breaker.acquire_rate_limit(prov.name)
        t0 = time.perf_counter()
        try:
            res = fn(*args, **kwargs)
            ms = (time.perf_counter() - t0) * 1000.0
            if res:
                self.breaker.record_success(prov.name, ms)
                return res, ""
            return res, "empty"
        except Exception as e:
            ms = (time.perf_counter() - t0) * 1000.0
            self.breaker.record_failure(prov.name, str(e), latency_ms=ms)
            return None, str(e)

    # ------------------------------------------------------------------
    # Multi-Source Failover Fetch Methods
    # ------------------------------------------------------------------
    def fetch_daily_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        mode: str = "auto",
        min_bars: int = 1,
        exclude: set[str] | None = None,
        adj: str = "",
    ) -> tuple[list[UnifiedBar], str]:
        sym, mkt, ac = canonicalize(symbol)
        cands = self._ordered_candidates("bars_1d", mkt, mode=mode, exclude=exclude)
        target_min = max(1, int(min_bars or 1))
        exp_iso = _expected_latest_date(end_date, mkt, ac).isoformat()
        best: list[UnifiedBar] = []
        best_src = ""
        best_last = ""
        extra_fresh_probes = 0
        attempts: list[dict[str, Any]] = []
        for p in cands:
            kw = {"adj": adj} if (adj and getattr(p, "native_adj", False)) else {}
            rows, err = self._exec_with_breaker(
                p, p.fetch_daily_bars, sym, start_date, end_date, limit=limit, **kw
            )
            got = len(rows) if isinstance(rows, list) else 0
            r_last = _bars_last_date(rows) if got > 0 else ""
            attempts.append({
                "provider": p.name,
                "ok": got > 0,
                "bars": got,
                "last_date": r_last,
                "error": (err or "")[:160],
            })
            if isinstance(rows, list) and got > 0:
                if not best:
                    best, best_src, best_last = rows, p.name, r_last
                elif len(best) >= target_min and best_last < exp_iso:
                    extra_fresh_probes += 1
                    if r_last > best_last:
                        if got >= target_min and got >= int(len(best) * 0.85):
                            best, best_src, best_last = rows, p.name, r_last
                        else:
                            spliced = _splice_newer_tail(best, rows)
                            if spliced:
                                best = spliced[-limit:] if (limit and len(spliced) > limit) else spliced
                                best_src = f"{best_src}+{p.name}"
                                best_last = _bars_last_date(best)
                else:
                    if (r_last > best_last and got >= target_min) or (got > len(best) and r_last >= best_last):
                        best, best_src, best_last = rows, p.name, r_last
                    elif r_last > best_last:
                        spliced = _splice_newer_tail(best, rows)
                        if spliced:
                            best = spliced[-limit:] if (limit and len(spliced) > limit) else spliced
                            best_src = f"{best_src}+{p.name}"
                            best_last = _bars_last_date(best)
            elif len(best) >= target_min and best_last < exp_iso:
                extra_fresh_probes += 1

            if len(best) >= target_min and (best_last >= exp_iso or extra_fresh_probes >= 2):
                break
        self._last_daily_attempts = attempts
        return best, best_src

    def fetch_5m_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        mode: str = "auto",
        exclude: set[str] | None = None,
        adj: str = "",
        interval: str = "",
    ) -> tuple[list[UnifiedBar], str]:
        sym, mkt, ac = canonicalize(symbol)
        span_days = (end_date - start_date).days if (start_date and end_date) else 30
        rkey = "bars_5m_deep" if span_days > 45 else "bars_5m_recent"
        cands = self._ordered_candidates("bars_5m", mkt, mode=mode, route_key_override=rkey, exclude=exclude)
        exp_iso = _expected_latest_date(end_date, mkt, ac).isoformat()
        target_min = 20
        best: list[UnifiedBar] = []
        best_src = ""
        best_last = ""
        extra_fresh_probes = 0
        for p in cands:
            kw = {"adj": adj} if (adj and getattr(p, "native_adj", False)) else {}
            if interval:
                kw["interval"] = interval
            rows, _err = self._exec_with_breaker(
                p, p.fetch_5m_bars, sym, start_date, end_date, limit=limit, **kw
            )
            got = len(rows) if isinstance(rows, list) else 0
            r_last = _bars_last_date(rows) if got > 0 else ""
            if isinstance(rows, list) and got > 0:
                if not best:
                    best, best_src, best_last = rows, p.name, r_last
                elif len(best) >= target_min and best_last < exp_iso:
                    extra_fresh_probes += 1
                    if r_last > best_last:
                        if got >= target_min and got >= int(len(best) * 0.85):
                            best, best_src, best_last = rows, p.name, r_last
                        else:
                            spliced = _splice_newer_tail(best, rows)
                            if spliced:
                                best = spliced[-limit:] if (limit and len(spliced) > limit) else spliced
                                best_src = f"{best_src}+{p.name}"
                                best_last = _bars_last_date(best)
                else:
                    if (r_last > best_last and got >= target_min) or (got > len(best) and r_last >= best_last):
                        best, best_src, best_last = rows, p.name, r_last
                    elif r_last > best_last:
                        spliced = _splice_newer_tail(best, rows)
                        if spliced:
                            best = spliced[-limit:] if (limit and len(spliced) > limit) else spliced
                            best_src = f"{best_src}+{p.name}"
                            best_last = _bars_last_date(best)
            elif len(best) >= target_min and best_last < exp_iso:
                extra_fresh_probes += 1

            if len(best) >= target_min and (best_last >= exp_iso or extra_fresh_probes >= 2):
                break
        return best, best_src

    def fetch_realtime_quotes(
        self,
        symbols: list[str],
        *,
        mode: str = "auto",
    ) -> dict[str, UnifiedQuote]:
        """Batch multi-source quote fetch with parallel per-market-group gap-fill failover."""
        import concurrent.futures

        # Group by route market-group (CN / HK / US / GLOBAL) so batch providers fetch each region in 1 HTTP call
        by_group: dict[str, tuple[str, list[str]]] = {}
        rep_mkt = {"CN": "CN_STOCK", "HK": "HK_STOCK", "US": "US_STOCK", "GLOBAL": "GLOBAL"}
        for s in symbols:
            sym, mkt, _ = canonicalize(s)
            if not sym:
                continue
            mg = _market_group(mkt)
            if mg not in by_group:
                by_group[mg] = (rep_mkt.get(mg, mkt or "GLOBAL"), [])
            by_group[mg][1].append(sym)

        results: dict[str, UnifiedQuote] = {}
        res_lock = threading.Lock()

        def _fetch_group(mg_mkt: str, syms: list[str]) -> dict[str, UnifiedQuote]:
            local_res: dict[str, UnifiedQuote] = {}
            remaining = list(dict.fromkeys(syms))
            cands = self._ordered_candidates("realtime_quote", mg_mkt, mode=mode)
            for p in cands:
                if not remaining:
                    break
                got, _err = self._exec_with_breaker(p, p.fetch_realtime_quotes, remaining)
                if isinstance(got, dict) and got:
                    with res_lock:
                        for k, q in got.items():
                            if k not in local_res and q and q.price is not None:
                                local_res[k] = q
                                results[k] = q
                    remaining = [s for s in remaining if s not in local_res]
            return local_res

        if len(by_group) <= 1:
            for _mg, (mkt, syms) in by_group.items():
                _fetch_group(mkt, syms)
            return results

        with concurrent.futures.ThreadPoolExecutor(max_workers=min(4, len(by_group))) as ex:
            futs = [ex.submit(_fetch_group, mkt, syms) for _mg, (mkt, syms) in by_group.items()]
            for f in futs:
                try:
                    f.result(timeout=35.0)
                except Exception:
                    continue
        return results

    def fetch_fundamentals(
        self,
        symbol: str,
        start_date: datetime.date | None = None,
        end_date: datetime.date | None = None,
        *,
        limit: int = 24,
        mode: str = "auto",
    ) -> tuple[list[UnifiedFundamental], str]:
        sym, mkt, ac = canonicalize(symbol)
        cands = self._ordered_candidates("fundamentals", mkt, mode=mode)
        for p in cands:
            rows, _err = self._exec_with_breaker(
                p, p.fetch_fundamentals, sym, start_date, end_date, limit=limit
            )
            if isinstance(rows, list) and rows:
                return rows, p.name
        return [], ""

    def fetch_moneyflow(self, symbol: str, *, limit: int = 60, mode: str = "auto") -> tuple[list[UnifiedMoneyFlow], str]:
        sym, mkt, ac = canonicalize(symbol)
        cands = self._ordered_candidates("moneyflow", mkt, mode=mode)
        for p in cands:
            rows, _err = self._exec_with_breaker(p, p.fetch_moneyflow, sym, limit=limit)
            if isinstance(rows, list) and rows:
                return rows, p.name
        return [], ""

    def fetch_announcements(self, symbol: str, *, limit: int = 20, mode: str = "auto") -> tuple[list[UnifiedAnnouncement], str]:
        sym, mkt, ac = canonicalize(symbol)
        cands = self._ordered_candidates("announcements", mkt, mode=mode)
        for p in cands:
            rows, _err = self._exec_with_breaker(p, p.fetch_announcements, sym, limit=limit)
            if isinstance(rows, list) and rows:
                return rows, p.name
        return [], ""

    def fetch_stock_list(
        self,
        market: str = "CN_STOCK",
        *,
        include_delisted: bool = False,
        mode: str = "auto",
    ) -> tuple[list[dict[str, Any]], str]:
        cands = self._ordered_candidates("stock_list", market, mode=mode)
        for p in cands:
            rows, _err = self._exec_with_breaker(
                p, p.fetch_stock_list, market, include_delisted=include_delisted
            )
            if isinstance(rows, list) and rows:
                return rows, p.name
        return [], ""

    def fetch_trade_calendar(
        self,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        exchange: str = "SSE",
        mode: str = "auto",
    ) -> tuple[list[str], str]:
        cands = self._ordered_candidates("trade_cal", "CN_STOCK", mode=mode)
        for p in cands:
            days, _err = self._exec_with_breaker(
                p, p.fetch_trade_calendar, start_date, end_date, exchange=exchange
            )
            if isinstance(days, list) and days:
                return days, p.name
        # Graceful weekday fallback if all network calendar endpoints are offline
        out: list[str] = []
        cur = start_date
        while cur <= end_date:
            if cur.weekday() < 5:
                out.append(cur.isoformat())
            cur += datetime.timedelta(days=1)
        return out, "weekday_fallback"

    def fetch_sectors(self, *, limit: int = 35) -> tuple[list[dict[str, Any]], str]:
        cands = self._ordered_candidates("sectors", "CN_STOCK")
        for p in cands:
            rows, _err = self._exec_with_breaker(p, p.fetch_sectors, limit=limit)
            if isinstance(rows, list) and rows:
                return rows, p.name
        return [], ""

    def fetch_movers(self, *, limit: int = 10) -> tuple[dict[str, list[dict[str, Any]]], str]:
        cands = self._ordered_candidates("movers", "CN_STOCK")
        for p in cands:
            res, _err = self._exec_with_breaker(p, p.fetch_movers, limit=limit)
            if isinstance(res, dict) and any(res.values()):
                return res, p.name
        return {"gainers": [], "losers": [], "active": []}, ""

    def get_health(self) -> dict[str, Any]:
        snap = self.breaker.snapshot()
        builtin_list = []
        external_list = []
        with self._lock:
            for p in sorted(self._providers.values(), key=lambda x: (not x.is_builtin, x.priority, x.name)):
                info = p.info()
                info["health"] = snap.get(p.name) or {
                    "state": "closed",
                    "calls": 0,
                    "successes": 0,
                    "failures": 0,
                    "consecutive_failures": 0,
                    "rate_limit_hits": 0,
                    "avg_latency_ms": 0.0,
                    "cooldown_remaining_sec": 0,
                    "last_error": "",
                }
                if p.is_builtin:
                    builtin_list.append(info)
                else:
                    external_list.append(info)
        return {
            "ok": True,
            "builtin_count": len(builtin_list),
            "builtin_available": sum(1 for x in builtin_list if x["available"]),
            "external_count": len(external_list),
            "tushare_ready": any(x["name"] == "ext:tushare" and x["available"] for x in external_list),
            "builtin_providers": builtin_list,
            "external_providers": external_list,
            "binding_schemas": list(HUB_BINDING_SCHEMAS.keys()),
        }


# ---------------------------------------------------------------------------
# High-Level DataHub Facade (Local Parquet+DuckDB + o2.sqlite + Live Manager + News)
# ---------------------------------------------------------------------------
class DataHub:
    """Single canonical serving entry point for Dashboard, Backtest, Widgets & AI Agents."""

    def __init__(
        self,
        store_dir: str,
        db_path: str,
        manager: DataProviderManager,
        *,
        news_mgr=None,
    ):
        self.store_dir = store_dir
        self.db_path = db_path
        self.manager = manager
        self.news_mgr = news_mgr

    def _qstore(self):
        try:
            import quant_store as qs
            return qs if qs.parquet_available() else None
        except Exception:
            return None

    def _local_symbol_candidates(self, raw_symbol: str, sym: str, secid: str) -> list[str]:
        """Build complete alias list so local Parquet queries match across secid/TS/Yahoo conventions."""
        cands: list[str] = []
        for x in (sym, secid, (raw_symbol or "").strip()):
            if x and x not in cands:
                cands.append(x)
        yf_s = to_yahoo_symbol(sym)
        if yf_s and yf_s not in cands:
            cands.append(yf_s)
        # CSI 300 dual-exchange alias (SZ 399300 vs SH 000300)
        if any(x in ("0.399300", "399300.SZ", "000300.SH", "1.000300") for x in cands):
            for a in ("000300.SH", "1.000300", "0.399300", "399300.SZ"):
                if a not in cands:
                    cands.append(a)
        # US stock/ETF secid prefix variants (105.TLT vs 107.TLT vs TLT)
        raw_s = (raw_symbol or "").strip()
        if raw_s[:4] in ("105.", "106.", "107.") and len(raw_s) > 4:
            tk = raw_s[4:].upper()
            for a in (tk, f"107.{tk}", f"105.{tk}", f"106.{tk}"):
                if a not in cands:
                    cands.append(a)
        return cands

    def get_multi_bars(
        self,
        symbols: list[str],
        *,
        interval: str = "1d",
        adj: str = "qfq",
        limit: int = 240,
        max_age_days: int = 3,
    ) -> dict[str, dict[str, Any]]:
        """
        Single-query batch DuckDB local Parquet loader for multi-asset widgets (Risk Radar,
        Macro Clock, Style Factor, Correlation Matrix). Returns fresh local hits keyed by
        each caller's original symbol string.
        """
        if interval != "1d" or not symbols:
            return {}
        qs = self._qstore()
        if qs is None or not hasattr(qs, "query_multi_symbol_bars"):
            return {}
        specs: list[dict[str, Any]] = []
        mkts: set[str] = set()
        for raw_s in symbols:
            rs = str(raw_s or "").strip()
            if not rs:
                continue
            sym, mkt, _ = canonicalize(rs)
            if mkt:
                mkts.add(mkt)
            secid = to_eastmoney_secid(sym)
            specs.append({"key": rs, "candidates": self._local_symbol_candidates(rs, sym, secid)})
        if not specs:
            return {}
        try:
            raw_res = qs.query_multi_symbol_bars(
                self.store_dir, specs, limit=limit, adj=adj, markets=sorted(mkts) if mkts else None
            )
        except Exception:
            return {}
        today = datetime.date.today()
        fresh_out: dict[str, dict[str, Any]] = {}
        min_need = min(15, max(5, limit // 10))
        for k, payload in raw_res.items():
            bars = payload.get("bars") or []
            if len(bars) < min_need:
                continue
            last_d = str(bars[-1].get("time") or "")[:10]
            try:
                age = (today - datetime.date.fromisoformat(last_d)).days
                if age > max_age_days:
                    continue
            except ValueError:
                pass
            fresh_out[k] = {
                "ok": True,
                "symbol": payload.get("symbol") or k,
                "name": payload.get("name") or k,
                "source": "local_warehouse",
                "bars": bars[-limit:] if limit and len(bars) > limit else bars,
            }
        return fresh_out

    def get_bars(
        self,
        symbol: str,
        *,
        interval: str = "1d",
        adj: str = "qfq",
        start_date: str = "",
        end_date: str = "",
        before: str = "",
        limit: int = 200,
        prefer_local: bool = True,
        auto_fetch: bool = True,
        persist: bool = False,
        mode: str = "auto",
    ) -> dict[str, Any]:
        sym, mkt, ac = canonicalize(symbol)
        iv = (interval or "1d").strip()
        adj = adj_n = normalize_adj(adj)
        before_s = str(before or "").strip()
        meta = resolve_symbol_from_db(self.db_path, sym)
        name = meta.get("name") or sym
        secid = meta.get("secid") or to_eastmoney_secid(sym)
        local_cands = self._local_symbol_candidates(symbol, sym, secid)

        # 1. Try local Parquet+DuckDB data foundation first when available
        qs = self._qstore()
        stale_local: tuple[str, list[dict[str, Any]], bool] | None = None
        before_local_hold: tuple[str, list[dict[str, Any]]] | None = None
        is_intraday = iv in ("5m", "15m", "30m", "60m")
        probe_limit = (limit + 1) if limit and limit > 0 else 0
        if prefer_local and qs is not None:
            try:
                lname, lbars = qs.query_symbol_bars(
                    self.store_dir,
                    sym,
                    start_date=start_date,
                    end_date=end_date,
                    before=before_s,
                    interval=iv,
                    adj=adj,
                    alt_symbols=local_cands,
                    market=mkt,
                    limit=probe_limit,
                )
                if lbars:
                    local_has_more = bool(limit and len(lbars) > limit)
                    # Historical cursor pages: if local Parquet still has older bars beyond this page,
                    # serve it immediately. If local history is exhausted (<= limit rows), keep those
                    # bars and try upstream feeds to extend deeper history.
                    if before_s:
                        bars_out = lbars[-limit:] if limit and len(lbars) > limit else lbars
                        if local_has_more or not limit:
                            return {
                                "ok": True,
                                "symbol": sym,
                                "secid": secid,
                                "name": lname or name,
                                "market": mkt,
                                "interval": iv,
                                "adj": adj,
                                "source": "local_warehouse",
                                "has_more": local_has_more,
                                "bars": bars_out,
                            }
                        if auto_fetch:
                            before_local_hold = (lname or name, bars_out)
                        else:
                            return {
                                "ok": True,
                                "symbol": sym,
                                "secid": secid,
                                "name": lname or name,
                                "market": mkt,
                                "interval": iv,
                                "adj": adj,
                                "source": "local_warehouse",
                                "has_more": False,
                                "bars": bars_out,
                            }
                    elif len(lbars) >= min(5, max(1, limit // 4)):
                        last_raw = str(lbars[-1].get("time") or "").strip()
                        last_d = last_raw[:10]
                        now_loc = datetime.datetime.now().astimezone()
                        today_loc = now_loc.date()
                        fresh = False
                        if end_date and end_date[:10] < today_loc.isoformat():
                            fresh = bool(last_d and last_d >= end_date[:10])
                        elif last_d:
                            try:
                                if is_intraday and len(last_raw) >= 16:
                                    iso = last_raw[:19].replace(" ", "T")
                                    if len(iso) == 16:
                                        iso += ":00"
                                    last_dt = datetime.datetime.fromisoformat(iso).replace(tzinfo=now_loc.tzinfo)
                                    max_age_sec = {"5m": 60.0, "15m": 120.0, "30m": 180.0, "60m": 240.0}.get(iv, 120.0)
                                    fresh = (now_loc - last_dt).total_seconds() <= max_age_sec
                                else:
                                    last_date = datetime.date.fromisoformat(last_d)
                                    if ac == "CRYPTO":
                                        fresh = False
                                    elif mkt.startswith(("CN", "HK", "US")):
                                        exp_s = _cal_expected_latest_session(today_loc, mkt, ac)
                                        closed_today = _cal_has_session_closed_today(mkt, buffer_minutes=5)
                                        fresh = (last_date >= exp_s) and closed_today
                                    else:
                                        wd = today_loc.weekday()
                                        if wd == 5:
                                            fresh = last_date >= (today_loc - datetime.timedelta(days=1))
                                        elif wd == 6 and ac not in ("COMMODITY", "FX"):
                                            fresh = last_date >= (today_loc - datetime.timedelta(days=2))
                                        else:
                                            fresh = False
                            except ValueError:
                                fresh = False
                        # Only short-circuit when local history is deep enough for the requested window.
                        # If the caller asks for more bars (e.g. 1000) than local Parquet currently holds,
                        # fall through to upstream to extend deeper history instead of pinning a fixed window.
                        local_short = bool(limit and auto_fetch and not local_has_more and len(lbars) < limit)
                        if (fresh or not auto_fetch) and not local_short:
                            bars_out = lbars[-limit:] if limit and len(lbars) > limit else lbars
                            return {
                                "ok": True,
                                "symbol": sym,
                                "secid": secid,
                                "name": lname or name,
                                "market": mkt,
                                "interval": iv,
                                "adj": adj,
                                "source": "local_warehouse",
                                "has_more": local_has_more,
                                "bars": bars_out,
                            }
                        stale_local = (lname or name, lbars, local_has_more)
            except Exception:
                pass

        if not auto_fetch:
            return {"ok": False, "symbol": sym, "error": f"本地数据基座暂无 {sym} ({iv}) 数据"}

        # 2. Fetch live via multi-source circuit-breaker chain
        today = datetime.datetime.now().astimezone().date()
        if end_date:
            ed = datetime.date.fromisoformat(end_date[:10])
        elif before_s and len(before_s) >= 10:
            try:
                ed = datetime.date.fromisoformat(before_s[:10])
                if not is_intraday:
                    ed = ed - datetime.timedelta(days=1)
            except ValueError:
                ed = today
        else:
            ed = today
        if start_date:
            sd = datetime.date.fromisoformat(start_date[:10])
        elif is_intraday:
            mult = {"5m": 1, "15m": 3, "30m": 6, "60m": 12}.get(iv, 1)
            sd = ed - datetime.timedelta(days=max(15, min(365, int(limit * mult / 30) + 10)))
        else:
            mult = {"1d": 1, "1w": 7, "1M": 31}.get(iv, 1)
            sd = ed - datetime.timedelta(days=max(60, int(limit * mult * 1.55) + 30))

        # When historical `before` has no local Parquet coverage on intraday, public feeds rarely serve older windows;
        # still allow daily/weekly/monthly historical backfill from Yahoo/EastMoney/Tencent.
        if is_intraday:
            raw_lim = (limit + 2) * {"5m": 1, "15m": 3, "30m": 6, "60m": 12}.get(iv, 1)
            day_buffer = {"5m": 320, "15m": 110, "30m": 60, "60m": 40}.get(iv, 80)
            ubars, src = self.manager.fetch_5m_bars(sym, sd, ed, limit=min(raw_lim + day_buffer, 4000), mode=mode, adj=adj_n, interval=iv)
            daily_attempts: list[dict[str, Any]] = []
        else:
            raw_lim = (limit + 2) * {"1d": 1, "1w": 6, "1M": 24}.get(iv, 1)
            need_probe = min(raw_lim + 20, 4000)
            min_bars_probe = max(1, min(int(limit or 0), 160)) if limit else 1
            ubars, src = self.manager.fetch_daily_bars(
                sym, sd, ed, limit=need_probe, mode=mode, adj=adj_n, min_bars=min_bars_probe
            )
            daily_attempts = list(getattr(self.manager, "_last_daily_attempts", []) or [])

        if not ubars:
            if before_s and before_local_hold is not None:
                lname_h, lbars_h = before_local_hold
                return {
                    "ok": True,
                    "symbol": sym,
                    "secid": secid,
                    "name": lname_h or name,
                    "market": mkt,
                    "interval": iv,
                    "adj": adj,
                    "adj_actual": adj,
                    "adj_method": "warehouse",
                    "source": "local_warehouse",
                    "has_more": False,
                    "bars": lbars_h,
                }
            if stale_local is not None and not before_s:
                lname_fb, lbars_fb, lmore_fb = stale_local
                bars_out = lbars_fb[-limit:] if limit and len(lbars_fb) > limit else lbars_fb
                return {
                    "ok": True,
                    "symbol": sym,
                    "secid": secid,
                    "name": lname_fb or name,
                    "market": mkt,
                    "interval": iv,
                    "adj": adj,
                    "source": "local_warehouse",
                    "has_more": lmore_fb,
                    "bars": bars_out,
                }
            if before_s:
                return {
                    "ok": True,
                    "symbol": sym,
                    "secid": secid,
                    "name": name,
                    "market": mkt,
                    "interval": iv,
                    "adj": adj,
                    "source": "none",
                    "has_more": False,
                    "bars": [],
                }
            return {"ok": False, "symbol": sym, "error": f"多源获取 {sym} ({iv}) K线失败"}

        if ubars[-1].name and ubars[-1].name != sym:
            name = ubars[-1].name

        # Optional write-through persistence into Parquet warehouse
        if persist and qs is not None and not before_s:
            try:
                rows_d = [b.to_dict() for b in ubars]
                if is_intraday:
                    qs.upsert_bars_5m(self.store_dir, rows_d)
                else:
                    qs.upsert_bars(self.store_dir, rows_d)
            except Exception:
                pass

        bars_dicts = [
            {
                "time": b.trade_time if is_intraday else b.trade_time[:10],
                "open": b.open,
                "high": b.high,
                "low": b.low,
                "close": b.close,
                "volume": b.volume,
                "amount": b.amount,
            }
            for b in ubars
        ]
        adj_actual, adj_method = apply_adjustment(bars_dicts, ubars, adj_n, src, mkt, sym, self.manager)
        src_iv = str(getattr(ubars[0], "interval", "") or "").strip().lower()
        if iv in ("1w", "1M"):
            need_resample = src_iv in ("", "1d")
        elif iv in ("15m", "30m", "60m"):
            need_resample = src_iv in ("", "5m")
        else:
            need_resample = False
        if need_resample:
            bars_dicts = resample_bars_list(bars_dicts, iv)

        if before_s:
            cmp_key = before_s[:19] if (is_intraday and len(before_s) >= 16) else before_s[:10]
            bars_dicts = [b for b in bars_dicts if str(b.get("time") or "")[: len(cmp_key)] < cmp_key]
            if before_local_hold is not None:
                lname_h, lbars_h = before_local_hold
                merged_by_t: dict[str, dict[str, Any]] = {}
                for b in bars_dicts:
                    merged_by_t[str(b.get("time") or "")] = b
                for b in lbars_h:
                    merged_by_t[str(b.get("time") or "")] = b
                combined = [merged_by_t[k] for k in sorted(merged_by_t.keys()) if k]
                combined_has_more = bool(limit and len(combined) > limit)
                if limit and len(combined) > limit:
                    combined = combined[-limit:]
                if lname_h and (not name or name == sym):
                    name = lname_h
                if src:
                    src = f"local_warehouse+{src}"
                return {
                    "ok": True,
                    "symbol": sym,
                    "secid": secid,
                    "name": name,
                    "market": mkt,
                    "interval": iv,
                    "adj": adj,
                    "adj_actual": adj_actual,
                    "adj_method": adj_method,
                    "source": src or "local_warehouse",
                    "has_more": combined_has_more,
                    "bars": combined,
                }

        # Cold + Hot merge: combine local Parquet history with live remote tail (remote wins on overlap).
        # This keeps deeper local history when the live window is shorter and extends local when it is stale.
        has_more = bool(limit and len(bars_dicts) > limit)
        if not before_s and stale_local is not None:
            lname_st, lbars_st, lmore_st = stale_local
            if lname_st and (not name or name == sym):
                name = lname_st
            merged_by_t: dict[str, dict[str, Any]] = {}
            for b in lbars_st:
                if b and b.get("time"):
                    merged_by_t[str(b["time"])] = b
            for b in bars_dicts:
                if b and b.get("time"):
                    merged_by_t[str(b["time"])] = b
            merged = [merged_by_t[k] for k in sorted(merged_by_t.keys())]
            local_added = len(merged) > len(bars_dicts)
            bars_dicts = merged
            has_more = bool(lmore_st or (limit and len(merged) > limit))
            if src and local_added:
                src = f"local+{src}"
        elif not before_s and not has_more and limit:
            # Conservative hint for remote-only symbols so user can attempt one left-scroll fetch
            has_more = len(bars_dicts) >= max(10, int(limit * 0.8))

        if limit and len(bars_dicts) > limit:
            bars_dicts = bars_dicts[-limit:]

        ret = {
            "ok": True,
            "symbol": sym,
            "secid": secid,
            "name": name,
            "market": mkt,
            "interval": iv,
            "adj": adj,
            "adj_actual": adj_actual,
            "adj_method": adj_method,
            "source": src,
            "has_more": has_more,
            "bars": bars_dicts,
        }
        if daily_attempts:
            ret["provider_attempts"] = daily_attempts
            ret["fallback_used"] = any(not a.get("ok") for a in daily_attempts[:-1]) or (
                bool(daily_attempts) and daily_attempts[-1].get("provider") != daily_attempts[0].get("provider")
            )
        return ret

    def get_fundamentals(self, symbol: str, *, limit: int = 12, prefer_local: bool = True, persist: bool = True) -> dict[str, Any]:
        sym, mkt, ac = canonicalize(symbol)
        qs = self._qstore()
        if prefer_local and qs is not None and hasattr(qs, "query_fundamentals"):
            try:
                lrows = qs.query_fundamentals(self.store_dir, sym, limit=limit)
                if lrows:
                    return {"ok": True, "symbol": sym, "source": "local_warehouse", "items": lrows}
            except Exception:
                pass
        rows, src = self.manager.fetch_fundamentals(sym, limit=limit)
        dicts = [r.to_dict() for r in rows]
        if dicts and persist and qs is not None:
            try:
                qs.upsert_fundamentals(self.store_dir, dicts)
            except Exception:
                pass
        return {"ok": bool(dicts), "symbol": sym, "source": src, "items": dicts}

    def get_moneyflow(self, symbol: str, *, limit: int = 30, prefer_local: bool = True, persist: bool = True) -> dict[str, Any]:
        sym, mkt, ac = canonicalize(symbol)
        qs = self._qstore()
        if prefer_local and qs is not None and hasattr(qs, "query_moneyflow"):
            try:
                lrows = qs.query_moneyflow(self.store_dir, sym, limit=limit)
                if lrows:
                    last_d = str(lrows[-1].get("trade_date") or "")[:10]
                    if last_d and (datetime.date.today() - datetime.date.fromisoformat(last_d)).days <= 4:
                        return {"ok": True, "symbol": sym, "source": "local_warehouse", "items": lrows}
            except Exception:
                pass
        rows, src = self.manager.fetch_moneyflow(sym, limit=limit)
        dicts = [r.to_dict() for r in rows]
        if dicts and persist and qs is not None and hasattr(qs, "upsert_moneyflow"):
            try:
                qs.upsert_moneyflow(self.store_dir, dicts)
            except Exception:
                pass
        return {"ok": bool(dicts), "symbol": sym, "source": src, "items": dicts}

    def get_announcements(self, symbol: str, *, limit: int = 15, prefer_local: bool = False, persist: bool = True) -> dict[str, Any]:
        sym, mkt, ac = canonicalize(symbol)
        qs = self._qstore()
        if prefer_local and qs is not None and hasattr(qs, "query_announcements"):
            try:
                lrows = qs.query_announcements(self.store_dir, sym, limit=limit)
                if lrows:
                    return {"ok": True, "symbol": sym, "source": "local_warehouse", "items": lrows}
            except Exception:
                pass
        rows, src = self.manager.fetch_announcements(sym, limit=limit)
        dicts = [r.to_dict() for r in rows]
        if dicts and persist and qs is not None and hasattr(qs, "upsert_announcements"):
            try:
                qs.upsert_announcements(self.store_dir, dicts)
            except Exception:
                pass
        return {"ok": bool(dicts), "symbol": sym, "source": src, "items": dicts}

    def build_stock_context(self, symbol: str, *, include_5m: bool = True, include_news: bool = True) -> dict[str, Any]:
        """
        Build a DSA-inspired Evidence-Aware Stock Context Dossier uniting:
        quote + daily bars + optional 5m bars + PIT fundamentals + moneyflow + official announcements + linked news.
        Fail-open: missing non-critical domains degrade cleanly without aborting the dossier.
        """
        sym, mkt, ac = canonicalize(symbol)
        meta = resolve_symbol_from_db(self.db_path, sym)
        warnings: list[str] = []

        qmap = self.manager.fetch_realtime_quotes([sym])
        quote = qmap[sym].to_dict() if sym in qmap else None
        if not quote:
            warnings.append("realtime_quote unavailable")

        daily = self.get_bars(sym, interval="1d", limit=60)
        bars_1d = daily.get("bars") or []
        if not bars_1d:
            warnings.append("daily bars unavailable")

        bars_5m: list[dict] = []
        src_5m = ""
        if include_5m and mkt in ("CN_STOCK", "CN_ETF", "HK_STOCK", "US_STOCK", "US_ETF"):
            r5 = self.get_bars(sym, interval="5m", limit=48)
            bars_5m = r5.get("bars") or []
            src_5m = str(r5.get("source") or "")

        fundamentals: list[dict] = []
        moneyflow: list[dict] = []
        announcements: list[dict] = []
        if ac == "EQUITY":
            try:
                fundamentals = (self.get_fundamentals(sym, limit=8).get("items") or [])[:8]
            except Exception as e:
                warnings.append(f"fundamentals: {e}")
            if mkt == "CN_STOCK":
                try:
                    moneyflow = (self.get_moneyflow(sym, limit=10).get("items") or [])[-10:]
                except Exception as e:
                    warnings.append(f"moneyflow: {e}")
            try:
                announcements = (self.get_announcements(sym, limit=10).get("items") or [])[:10]
            except Exception as e:
                warnings.append(f"announcements: {e}")

        news_items: list[dict] = []
        if include_news and self.news_mgr is not None:
            try:
                q_kw = (quote or {}).get("name") or meta.get("name") or sym
                nr = self.news_mgr.query_items_fast(q=str(q_kw), hours=24 * 14, limit=10, offset=0)
                if isinstance(nr, dict) and isinstance(nr.get("items"), list):
                    news_items = [
                        {
                            "title": it.get("title_zh") or it.get("title") or "",
                            "source": it.get("source") or "",
                            "published_at": it.get("published_at") or 0,
                            "url": it.get("url") or "",
                        }
                        for it in nr["items"][:8]
                    ]
            except Exception:
                pass

        return {
            "ok": bool(quote or bars_1d),
            "symbol": sym,
            "secid": meta.get("secid") or to_eastmoney_secid(sym),
            "name": (quote or {}).get("name") or daily.get("name") or meta.get("name") or sym,
            "market": mkt,
            "asset_class": ac,
            "industry": meta.get("industry") or "",
            "quote": quote,
            "daily_source": daily.get("source") or "",
            "daily_tail": bars_1d[-15:],
            "bars_5m_source": src_5m,
            "bars_5m_tail": bars_5m[-16:],
            "fundamentals": fundamentals,
            "moneyflow_tail": moneyflow,
            "announcements": announcements,
            "news": news_items,
            "warnings": warnings,
            "generated_at": int(time.time()),
        }
