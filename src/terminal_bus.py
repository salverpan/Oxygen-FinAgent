"""O2 Real-Time Terminal Data Bus.

Provides:
1. Single-Flight + Stale-While-Revalidate (SWR) helper to prevent thundering herds
   and keep UI responses instantaneous.
2. Market-Hours-Aware Tiered Scheduler (T0 Quotes & Bar Ticks / T1 Structure /
   T2 Wire & Calendar / T3 Macro) that speeds up during live global sessions
   (US / EU / HK / CN / JP) and backs off automatically on weekends/off-hours.
3. Thread-safe Pub/Sub hub feeding `/api/stream/terminal` SSE clients with
   incremental events (`quotes`, `bar_ticks`, `sectors`, `movers`, `macro`,
   `geo`, `regime`, `calendar`, `news`, `portfolio`).
"""

from __future__ import annotations

import datetime
import queue
import threading
import time
from typing import Any, Callable
from zoneinfo import ZoneInfo

try:
    from data_hub.calendars import (
        calendar_available as _cal_available,
        is_open_now as _cal_is_open_now,
        is_session as _cal_is_session,
        is_within_post_close_buffer as _cal_post_close_buf,
    )
except Exception:
    _cal_available = lambda: False  # type: ignore[assignment]
    _cal_is_open_now = None  # type: ignore[assignment]
    _cal_is_session = None  # type: ignore[assignment]
    _cal_post_close_buf = None  # type: ignore[assignment]

try:
    from data_hub.live_stream import (
        CryptoKlineWSClient,
        EastMoneyActiveSSEClient,
        LocalBarAggregator,
        resolve_crypto_stream_spec,
    )
except Exception:
    CryptoKlineWSClient = None  # type: ignore[assignment]
    EastMoneyActiveSSEClient = None  # type: ignore[assignment]
    LocalBarAggregator = None  # type: ignore[assignment]
    resolve_crypto_stream_spec = None  # type: ignore[assignment]


# Exact official regular trading sessions for major global financial centers
# (all DST transitions handled automatically via IANA ZoneInfo).
GLOBAL_EXCHANGE_SCHEDULES: list[dict[str, Any]] = [
    {"code": "NYSE", "tz": "America/New_York", "sessions": [(9 * 60 + 30, 16 * 60)]},
    {"code": "LSE", "tz": "Europe/London", "sessions": [(8 * 60, 16 * 60 + 30)]},
    {"code": "XETRA", "tz": "Europe/Berlin", "sessions": [(9 * 60, 17 * 60 + 30)]},
    # TSE extended closing time from 15:00 to 15:30 JST effective Nov 2024
    {"code": "TSE", "tz": "Asia/Tokyo", "sessions": [(9 * 60, 11 * 60 + 30), (12 * 60 + 30, 15 * 60 + 30)]},
    {"code": "HKEX", "tz": "Asia/Hong_Kong", "sessions": [(9 * 60 + 30, 12 * 60), (13 * 60, 16 * 60)]},
    {"code": "SSE", "tz": "Asia/Shanghai", "sessions": [(9 * 60 + 30, 11 * 60 + 30), (13 * 60, 15 * 60)]},
    {"code": "SGX", "tz": "Asia/Singapore", "sessions": [(9 * 60, 17 * 60)]},
    {"code": "ASX", "tz": "Australia/Sydney", "sessions": [(10 * 60, 16 * 60)]},
]

_TZ_CACHE: dict[str, ZoneInfo] = {}


def _get_tz(name: str) -> ZoneInfo:
    z = _TZ_CACHE.get(name)
    if z is None:
        z = ZoneInfo(name)
        _TZ_CACHE[name] = z
    return z


def _utc_now() -> datetime.datetime:
    return datetime.datetime.now(datetime.timezone.utc)


def global_market_session_state(now_utc: datetime.datetime | None = None) -> dict[str, Any]:
    """Detect exact active global equity, US extended, and CME/FX Globex sessions
    using IANA timezones (automatic EST/EDT, GMT/BST, CET/CEST, AEST/AEDT DST)."""
    dt = now_utc or _utc_now()
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=datetime.timezone.utc)

    open_markets: list[str] = []
    lunch_markets: list[str] = []
    extended_markets: list[str] = []

    for ex in GLOBAL_EXCHANGE_SCHEDULES:
        code = ex["code"]
        if _cal_is_open_now is not None:
            is_op, is_ln = _cal_is_open_now(code, dt)
            if is_op:
                open_markets.append(code)
            elif is_ln:
                lunch_markets.append(code)
            continue
        loc = dt.astimezone(_get_tz(ex["tz"]))
        wd = loc.weekday()  # 0=Mon .. 6=Sun
        if wd >= 5:
            continue
        mins = loc.hour * 60 + loc.minute
        sess = ex["sessions"]
        if any(a <= mins < b for a, b in sess):
            open_markets.append(code)
        elif len(sess) == 2 and sess[0][1] <= mins < sess[1][0]:
            lunch_markets.append(code)

    # US Extended Hours (Pre-market 04:00-09:30 ET, After-hours 16:00-20:00 ET, respecting official NYSE holidays)
    ny = dt.astimezone(_get_tz("America/New_York"))
    ny_wd = ny.weekday()
    ny_mins = ny.hour * 60 + ny.minute
    us_is_session_today = _cal_is_session("NYSE", ny.date()) if _cal_is_session is not None else (ny_wd < 5)
    if us_is_session_today:
        if (4 * 60) <= ny_mins < (9 * 60 + 30):
            extended_markets.append("US-PRE")
        elif (16 * 60) <= ny_mins < (20 * 60):
            extended_markets.append("US-AH")

    # CME / COMEX / Global FX Globex: Sun 18:00 ET -> Fri 17:00 ET (daily maintenance 17:00-18:00 ET)
    fx_open = not (
        ny_wd == 5
        or (ny_wd == 6 and ny_mins < 18 * 60)
        or (ny_wd == 4 and ny_mins >= 17 * 60)
        or ((17 * 60) <= ny_mins < (18 * 60))
    )

    equity_open = bool(open_markets)
    if equity_open:
        t0_sec, t1_sec, t3_sec = 15.0, 60.0, 300.0
    elif extended_markets:
        # US Pre-market / After-hours (CPI, NFP, mega-cap earnings)
        t0_sec, t1_sec, t3_sec = 20.0, 120.0, 300.0
    elif fx_open:
        t0_sec, t1_sec, t3_sec = 30.0, 180.0, 600.0
    else:
        # Weekend: Crypto 24/7 still live, equity/macro back off cleanly
        t0_sec, t1_sec, t3_sec = 60.0, 600.0, 900.0

    return {
        "equity_open": equity_open,
        "fx_open": fx_open,
        "open_markets": open_markets,
        "lunch_markets": lunch_markets,
        "extended_markets": extended_markets,
        "t0_sec": t0_sec,
        "t1_sec": t1_sec,
        "t2_wire_sec": 120.0 if (equity_open or extended_markets or fx_open) else 300.0,
        "t2_geo_sec": 180.0,
        "t2_cal_sec": 300.0,
        "t3_macro_sec": t3_sec,
    }


class SingleFlightSWR:
    """Thread-safe Single-Flight + Stale-While-Revalidate cache coordinator."""

    def __init__(self, store: Any):
        self.store = store
        self._lock = threading.Lock()
        self._inflight: dict[str, threading.Event] = {}
        self._results: dict[str, Any] = {}

    def get_with_meta(self, key: str) -> tuple[Any, int, int]:
        """Return (val, fetched_at, ttl) even if stale, or (None, 0, 0)."""
        with self.store._l1_lock:
            hit = self.store._l1_cache.get(key)
            if hit is not None:
                fetched_at, ttl, val = hit
                return val, int(fetched_at), int(ttl)
        try:
            with self.store.con() as c:
                row = c.execute(
                    "SELECT payload, fetched_at, ttl FROM kv_cache WHERE cache_key=?",
                    (key,),
                ).fetchone()
            if row:
                import json
                val = json.loads(row["payload"])
                fetched_at = int(row["fetched_at"] or 0)
                ttl = int(row["ttl"] or 0)
                with self.store._l1_lock:
                    self.store._l1_cache[key] = (fetched_at, ttl, val)
                return val, fetched_at, ttl
        except Exception:
            pass
        return None, 0, 0

    def fetch(
        self,
        key: str,
        ttl: int,
        fetcher: Callable[[], Any],
        *,
        force: bool = False,
        on_refreshed: Callable[[Any], None] | None = None,
    ) -> Any:
        """Serve fresh cache immediately; if stale and not forced, return stale
        value immediately while refreshing asynchronously (single-flight)."""
        now = int(time.time())
        cached, fetched_at, cached_ttl = self.get_with_meta(key)
        eff_ttl = cached_ttl or ttl
        is_fresh = cached is not None and (now - fetched_at) <= eff_ttl

        if is_fresh and not force:
            return self._attach_meta(cached, fetched_at, stale=False)

        if cached is not None and not force:
            # Stale-While-Revalidate: return cached immediately, refresh once in background
            self._spawn_refresh(key, ttl, fetcher, on_refreshed=on_refreshed)
            return self._attach_meta(cached, fetched_at, stale=True)

        # Cold miss or explicit force: single-flight synchronous fetch
        val = self._run_single_flight(key, ttl, fetcher, on_refreshed=on_refreshed)
        if val is not None:
            return self._attach_meta(val, int(time.time()), stale=False)
        if cached is not None:
            return self._attach_meta(cached, fetched_at, stale=True)
        return val

    def _attach_meta(self, val: Any, fetched_at: int, *, stale: bool) -> Any:
        if isinstance(val, dict):
            meta = dict(val.get("_meta") or {})
            meta["updated_at"] = fetched_at or int(time.time())
            meta["stale"] = bool(stale)
            if "source" not in meta and val.get("source"):
                meta["source"] = str(val.get("source"))
            out = dict(val)
            out["_meta"] = meta
            return out
        return val

    def _spawn_refresh(
        self,
        key: str,
        ttl: int,
        fetcher: Callable[[], Any],
        on_refreshed: Callable[[Any], None] | None = None,
    ) -> None:
        with self._lock:
            if key in self._inflight:
                return
            ev = threading.Event()
            self._inflight[key] = ev

        def _bg():
            try:
                val = fetcher()
                if val is not None:
                    self.store.cache_set(key, val, ttl=ttl)
                    self._results[key] = val
                    if on_refreshed:
                        try:
                            on_refreshed(val)
                        except Exception:
                            pass
            except Exception:
                pass
            finally:
                with self._lock:
                    self._inflight.pop(key, None)
                    ev.set()

        threading.Thread(target=_bg, daemon=True, name=f"o2-swr-{key[:18]}").start()

    def _run_single_flight(
        self,
        key: str,
        ttl: int,
        fetcher: Callable[[], Any],
        on_refreshed: Callable[[Any], None] | None = None,
    ) -> Any:
        with self._lock:
            existing = self._inflight.get(key)
            if existing is not None:
                wait_ev = existing
                owner = False
            else:
                wait_ev = threading.Event()
                self._inflight[key] = wait_ev
                owner = True

        if not owner:
            wait_ev.wait(timeout=18.0)
            val = self._results.get(key)
            if val is not None:
                return val
            c_val, _, _ = self.get_with_meta(key)
            return c_val

        try:
            val = fetcher()
            if val is not None:
                self.store.cache_set(key, val, ttl=ttl)
                self._results[key] = val
                if on_refreshed:
                    try:
                        on_refreshed(val)
                    except Exception:
                        pass
            return val
        finally:
            with self._lock:
                self._inflight.pop(key, None)
                wait_ev.set()


class TerminalDataBus:
    """Unified Market-Hours-Aware real-time pub/sub & tiered refresh scheduler."""

    def __init__(self, market: Any, news: Any, modules: Any = None):
        self.market = market
        self.news = news
        self.modules = modules
        self.swr = SingleFlightSWR(market.store)
        self._sub_lock = threading.Lock()
        self._subs: dict[int, queue.Queue] = {}
        self._next_id = 0
        self._topic_ts: dict[str, int] = {}
        self._stop = threading.Event()
        self._started = False
        self._cal_next_high_ts: int = 0
        self._wl_5m_last: dict[str, float] = {}
        self._wl_5m_warmed: set[str] = set()
        self._active_chart_secid: str = ""
        self._active_chart_symbol: str = ""
        self._cal_lock = threading.Lock()
        self._cal_inflight: set[str] = set()
        self.bar_agg = LocalBarAggregator() if LocalBarAggregator is not None else None
        self.crypto_ws = (
            CryptoKlineWSClient(
                on_bar=self._on_crypto_ws_bar,
                proxy_fn=lambda: self.market.resolve_proxy() if hasattr(self.market, "resolve_proxy") else "",
                has_clients_fn=lambda: self.subscriber_count() > 0,
                aggregator=self.bar_agg,
            )
            if CryptoKlineWSClient is not None
            else None
        )
        self.em_sse = (
            EastMoneyActiveSSEClient(
                on_tick=self._on_em_sse_tick,
                has_clients_fn=lambda: self.subscriber_count() > 0,
                is_active_fn=lambda sid: self._is_symbol_session_active(sid, global_market_session_state()),
            )
            if EastMoneyActiveSSEClient is not None
            else None
        )

    def subscribe(self) -> tuple[int, queue.Queue]:
        q: queue.Queue = queue.Queue(maxsize=64)
        with self._sub_lock:
            self._next_id += 1
            cid = self._next_id
            self._subs[cid] = q
        return cid, q

    def unsubscribe(self, cid: int) -> None:
        with self._sub_lock:
            self._subs.pop(cid, None)

    def subscriber_count(self) -> int:
        with self._sub_lock:
            return len(self._subs)

    def publish(self, topic: str, payload: Any) -> None:
        now_ts = int(time.time())
        self._topic_ts[topic] = now_ts
        msg = {"topic": topic, "ts": now_ts, "data": payload}
        with self._sub_lock:
            queues = list(self._subs.values())
        for q in queues:
            try:
                q.put_nowait(msg)
            except queue.Full:
                try:
                    q.get_nowait()
                except queue.Empty:
                    pass
                try:
                    q.put_nowait(msg)
                except queue.Full:
                    pass

    def status_snapshot(self) -> dict[str, Any]:
        sess = global_market_session_state()
        return {
            "ok": True,
            "subscribers": self.subscriber_count(),
            "session": sess,
            "calendar_engine": "exchange_calendars" if _cal_available() else "fallback",
            "streams": {
                "crypto_ws": self.crypto_ws.status() if self.crypto_ws else {"available": False},
                "em_sse": self.em_sse.status() if self.em_sse else {"available": False},
                "active_chart_secid": self._active_chart_secid,
            },
            "topics": dict(self._topic_ts),
            "ts": int(time.time()),
        }

    def set_active_chart_symbol(self, secid: str, symbol: str = "") -> None:
        """Track the currently open SuperChart symbol to drive the single-symbol EastMoney SSE & Crypto WS."""
        sid = str(secid or "").strip()
        sym = str(symbol or sid).strip()
        self._active_chart_secid = sid
        self._active_chart_symbol = sym
        if self.em_sse is not None:
            is_crypto = bool(resolve_crypto_stream_spec(sid)) if resolve_crypto_stream_spec else sid.startswith("CG.")
            self.em_sse.set_active_symbol("" if is_crypto else sid, sym)
        self._sync_crypto_ws_watchlist()

    def _sync_crypto_ws_watchlist(self) -> None:
        if self.crypto_ws is None:
            return
        try:
            wl = self.market.store.list_watchlist() or []
        except Exception:
            wl = []
        sids = [str(it.get("secid") or "").strip() for it in wl if it.get("secid")]
        if self._active_chart_secid and self._active_chart_secid not in sids:
            sids.append(self._active_chart_secid)
        self.crypto_ws.sync_symbols(sids)

    def _schedule_5m_rest_calibration(self, secid: str, bucket_time: str, *, delay_sec: float = 3.5) -> None:
        """After a 5m bar rollover, trigger a single lightweight REST fetch to lock exact exchange volume/OHLCV."""
        sid = str(secid or "").strip()
        if not sid or sid.startswith("CBR."):
            return
        key = f"{sid}|{bucket_time}"
        with self._cal_lock:
            if key in self._cal_inflight:
                return
            self._cal_inflight.add(key)

        def _calibrate() -> None:
            try:
                if self._stop.wait(max(0.5, float(delay_sec))):
                    return
                fresh = self.market.kline(
                    sid,
                    interval="5m",
                    limit=1000,
                    force=True,
                    include_news=False,
                    adj="qfq",
                )
                if isinstance(fresh, dict) and fresh.get("ok") and fresh.get("bars"):
                    if hasattr(self.market, "_publish_kline_updated"):
                        self.market._publish_kline_updated(fresh, "qfq")
            except Exception:
                pass
            finally:
                with self._cal_lock:
                    self._cal_inflight.discard(key)

        threading.Thread(target=_calibrate, daemon=True, name=f"o2-5m-cal-{sid[:10]}").start()

    def _on_crypto_ws_bar(self, bar: dict[str, Any], rolled: bool) -> None:
        """Handle live 5m kline frames pushed from Binance/OKX WebSocket."""
        sid = str(bar.get("secid") or "")
        if not sid:
            return
        self.publish("live_bars", {sid: bar})
        self.publish("bar_ticks", {
            sid: {
                "secid": sid,
                "symbol": bar.get("symbol") or sid,
                "price": bar.get("close"),
                "ts": bar.get("ts") or int(time.time()),
                "source": bar.get("source") or "crypto_ws",
            }
        })
        if rolled:
            self._schedule_5m_rest_calibration(sid, str(bar.get("time") or ""), delay_sec=2.0)

    def _on_em_sse_tick(
        self,
        secid: str,
        symbol: str,
        price: float,
        volume_cum: float | None,
        chg: float | None,
        pct: float | None,
    ) -> None:
        """Handle 1~3s live ticks pushed from the single-symbol EastMoney SSE stream."""
        now_ts = int(time.time())
        self.publish("bar_ticks", {
            secid: {
                "secid": secid,
                "symbol": symbol,
                "price": price,
                "chg": chg,
                "pct": pct,
                "ts": now_ts,
                "source": "eastmoney_sse",
            }
        })
        if self.bar_agg is not None:
            bar, rolled = self.bar_agg.ingest_tick(
                secid,
                symbol,
                price,
                volume_cum=volume_cum,
                ts=now_ts,
                source="eastmoney_sse",
                is_crypto=False,
            )
            if bar:
                self.publish("live_bars", {secid: bar})
                if rolled:
                    self._schedule_5m_rest_calibration(secid, str(bar.get("time") or ""), delay_sec=3.5)

    def _is_symbol_session_active(self, secid: str, sess: dict[str, Any]) -> bool:
        open_mkts = set(sess.get("open_markets") or [])
        ext_mkts = set(sess.get("extended_markets") or [])
        lunch_mkts = set(sess.get("lunch_markets") or [])
        mkt = ""
        ac = ""
        try:
            from data_hub.symbols import canonicalize
            _, mkt, ac = canonicalize(secid)
        except Exception:
            pass
        if ac == "CRYPTO" or secid.startswith("CG."):
            return True
        if mkt.startswith("CN") or secid.startswith(("0.", "1.")):
            if "SSE" in open_mkts or "SSE" in lunch_mkts:
                return True
            if _cal_post_close_buf is not None:
                return _cal_post_close_buf("SSE", buffer_minutes=10)
            return False
        if mkt.startswith("HK") or secid.startswith(("116.", "100.HSI", "124.HSTECH")):
            if "HKEX" in open_mkts or "HKEX" in lunch_mkts:
                return True
            if _cal_post_close_buf is not None:
                return _cal_post_close_buf("HKEX", buffer_minutes=10)
            return False
        if mkt.startswith("US") or secid.startswith(("105.", "106.", "107.", "YF.", "100.SPX", "100.NDX")):
            if ("NYSE" in open_mkts) or bool(ext_mkts):
                return True
            if _cal_post_close_buf is not None:
                return _cal_post_close_buf("NYSE", buffer_minutes=10)
            return False
        if ac in ("FX", "COMMODITY") or secid.startswith(("101.", "102.", "112.", "133.")):
            return bool(sess.get("fx_open"))
        return bool(open_mkts) or bool(sess.get("fx_open"))

    def _extract_bar_ticks(self, ov: dict) -> dict[str, dict]:
        """Build a lightweight { secid: { price, pct, chg, ts } } map for live K-line ticks."""
        ticks: dict[str, dict] = {}
        now_ts = int(time.time())

        def _ingest(items: Any) -> None:
            if not isinstance(items, list):
                return
            for it in items:
                if not isinstance(it, dict):
                    continue
                sid = str(it.get("secid") or "").strip()
                px = it.get("price")
                if not sid or px is None:
                    continue
                try:
                    fpx = float(px)
                except (TypeError, ValueError):
                    continue
                if fpx <= 0:
                    continue
                ticks[sid] = {
                    "secid": sid,
                    "symbol": str(it.get("symbol") or sid),
                    "price": fpx,
                    "pct": it.get("pct"),
                    "chg": it.get("chg"),
                    "ts": now_ts,
                }

        _ingest(ov.get("ribbon"))
        _ingest(ov.get("watchlist"))
        panels = ov.get("panels")
        if isinstance(panels, list):
            for p in panels:
                if isinstance(p, dict):
                    _ingest(p.get("items"))
        elif isinstance(panels, dict):
            for plist in panels.values():
                _ingest(plist)
        return ticks

    def _scan_next_high_calendar_ts(self, cal_data: Any) -> None:
        if not isinstance(cal_data, dict):
            return
        now = int(time.time())
        best = 0
        for ev in (cal_data.get("events") or []):
            if not isinstance(ev, dict):
                continue
            if ev.get("impact") != "high":
                continue
            ts = int(ev.get("ts") or 0)
            if ts > now - 300 and (best == 0 or ts < best):
                best = ts
        self._cal_next_high_ts = best

    def start_background(self) -> None:
        if self._started:
            return
        self._started = True

        def _loop() -> None:
            # Let startup complete cleanly first
            if self._stop.wait(6.0):
                return

            last_t0 = 0.0
            last_t1 = 0.0
            last_t2_wire = 0.0
            last_t2_geo = 0.0
            last_t2_cal = 0.0
            last_t3_macro = 0.0

            while not self._stop.is_set():
                now = time.time()
                sess = global_market_session_state()
                has_clients = self.subscriber_count() > 0

                # Back off aggressively when nobody is watching the terminal UI
                idle_mult = 1.0 if has_clients else 3.0

                # T0: Live quotes + incremental K-line ticks
                if (now - last_t0) >= sess["t0_sec"] * idle_mult:
                    last_t0 = now
                    try:
                        ov = self.market.overview(force=True)
                        if isinstance(ov, dict) and ov.get("ok"):
                            ov["_meta"] = {
                                "updated_at": int(time.time()),
                                "stale": False,
                                "open_markets": sess["open_markets"],
                            }
                            self.publish("quotes", ov)
                            ticks = self._extract_bar_ticks(ov)
                            if ticks:
                                self.publish("bar_ticks", ticks)
                    except Exception:
                        pass

                # T1: Market structure (Sectors / Movers / Volatility & Credit Regime)
                if has_clients and (now - last_t1) >= sess["t1_sec"]:
                    last_t1 = now
                    try:
                        if self.modules is not None:
                            reg = self.modules.vol_credit_regime(force=True)
                            if isinstance(reg, dict) and reg.get("ok"):
                                self.publish("regime", reg)
                    except Exception:
                        pass
                    try:
                        mv = self.market.movers(force=True)
                        if isinstance(mv, dict) and mv.get("ok"):
                            self.publish("movers", mv)
                    except Exception:
                        pass

                # T2a: Fast wire-tier news (every 2m when active)
                if has_clients and (now - last_t2_wire) >= sess["t2_wire_sec"]:
                    last_t2_wire = now
                    try:
                        if self.news and self.news.config.data.get("news_enabled"):
                            res = self.news.fetch_all(tier="wire")
                            if isinstance(res, dict) and int(res.get("inserted") or 0) > 0:
                                self.publish("news", {
                                    "inserted": int(res.get("inserted") or 0),
                                    "ts": int(time.time()),
                                })
                    except Exception:
                        pass

                # T2b: Global Economic Calendar (accelerates to 45s around high-impact releases)
                near_release = (
                    self._cal_next_high_ts > 0
                    and abs(int(now) - self._cal_next_high_ts) <= 300
                )
                cal_cadence = 45.0 if near_release else sess["t2_cal_sec"]
                if has_clients and self.modules is not None and (now - last_t2_cal) >= cal_cadence:
                    last_t2_cal = now
                    try:
                        cal = self.modules.economic_calendar(force=near_release)
                        if isinstance(cal, dict) and cal.get("ok"):
                            self._scan_next_high_calendar_ts(cal)
                            self.publish("calendar", cal)
                    except Exception:
                        pass

                # T2c: Prediction odds (Polymarket)
                if (now - last_t2_geo) >= sess["t2_geo_sec"] * idle_mult:
                    last_t2_geo = now
                    try:
                        geo = self.market.geopolitics(force=True)
                        if isinstance(geo, dict) and geo.get("ok"):
                            self.publish("geo", geo)
                    except Exception:
                        pass

                # T3: Macro yields & FX matrix
                if (now - last_t3_macro) >= sess["t3_macro_sec"] * idle_mult:
                    last_t3_macro = now
                    try:
                        mc = self.market.macro(force=True)
                        if isinstance(mc, dict) and mc.get("ok"):
                            self.publish("macro", mc)
                    except Exception:
                        pass

                self._stop.wait(4.0)

        def _watchlist_fast_quote_loop() -> None:
            """3-second batch snapshot poller for all active watchlist symbols + local 5m Bar aggregation."""
            if self._stop.wait(4.0):
                return
            while not self._stop.is_set():
                try:
                    self._sync_crypto_ws_watchlist()
                except Exception:
                    pass
                has_clients = self.subscriber_count() > 0
                if not has_clients:
                    if self._stop.wait(10.0):
                        return
                    continue

                try:
                    wl = self.market.store.list_watchlist() or []
                except Exception:
                    wl = []
                if not wl:
                    if self._stop.wait(5.0):
                        return
                    continue

                sess = global_market_session_state()
                active_items: list[dict[str, Any]] = []
                seen_sids: set[str] = set()
                for it in wl:
                    sid = str(it.get("secid") or "").strip()
                    if not sid or sid.startswith(("CBR.", "CG.")) or sid in seen_sids:
                        continue
                    if self._is_symbol_session_active(sid, sess):
                        seen_sids.add(sid)
                        active_items.append(it)

                # Always include the currently open SuperChart symbol (even if not in watchlist, e.g. 100.FTSE)
                act_sid = str(self._active_chart_secid or "").strip()
                if (
                    act_sid
                    and act_sid not in seen_sids
                    and not act_sid.startswith(("CBR.", "CG."))
                    and self._is_symbol_session_active(act_sid, sess)
                ):
                    seen_sids.add(act_sid)
                    active_items.append({
                        "secid": act_sid,
                        "symbol": self._active_chart_symbol or act_sid,
                    })

                if not active_items:
                    if self._stop.wait(12.0):
                        return
                    continue

                try:
                    secids = [str(it["secid"]).strip() for it in active_items]
                    mode = str(self.market.cfg.data.get("market_source_mode") or "auto").strip().lower()
                    self.market.hub_mgr.set_proxy(self.market.resolve_proxy())
                    hub_quotes = self.market.hub_mgr.fetch_realtime_quotes(secids, mode=mode)
                    if hub_quotes:
                        from data_hub.symbols import canonicalize
                        now_ts = int(time.time())
                        ticks: dict[str, dict[str, Any]] = {}
                        live_bars: dict[str, dict[str, Any]] = {}
                        wl_patch: dict[str, dict[str, Any]] = {}
                        for it in active_items:
                            sid = str(it["secid"]).strip()
                            csym, _, _ = canonicalize(sid)
                            uq = hub_quotes.get(csym) or hub_quotes.get(sid)
                            if uq is None or uq.price is None or uq.price <= 0:
                                continue
                            px = float(uq.price)
                            sym_out = str(it.get("symbol") or uq.symbol or sid)
                            ticks[sid] = {
                                "secid": sid,
                                "symbol": sym_out,
                                "price": px,
                                "pct": uq.pct,
                                "chg": uq.chg,
                                "ts": now_ts,
                                "source": uq.source or "batch_3s",
                            }
                            wl_patch[sid] = {
                                "price": px,
                                "chg": uq.chg,
                                "pct": uq.pct,
                                "source": uq.source or "batch_3s",
                            }
                            if self.bar_agg is not None:
                                bar, rolled = self.bar_agg.ingest_tick(
                                    sid,
                                    sym_out,
                                    px,
                                    volume_cum=uq.volume,
                                    ts=now_ts,
                                    source=uq.source or "batch_3s",
                                    is_crypto=False,
                                )
                                if bar:
                                    live_bars[sid] = bar
                                    if rolled:
                                        self._schedule_5m_rest_calibration(sid, str(bar.get("time") or ""), delay_sec=3.5)
                        if ticks:
                            self.publish("bar_ticks", ticks)
                        if live_bars:
                            self.publish("live_bars", live_bars)
                        if wl_patch:
                            self.publish("watchlist_quotes_batch", wl_patch)
                except Exception:
                    pass

                if self._stop.wait(3.0):
                    return

        def _watchlist_5m_loop() -> None:
            # Dedicated lightweight scheduler keeping all watchlist symbols' 5m K-lines hot
            if self._stop.wait(9.0):
                return
            while not self._stop.is_set():
                try:
                    wl = self.market.store.list_watchlist() or []
                except Exception:
                    wl = []
                if not wl:
                    self._stop.wait(10.0)
                    continue

                sess = global_market_session_state()
                has_clients = self.subscriber_count() > 0
                now = time.time()

                active_count = 0
                candidates: list[tuple[float, dict[str, Any], bool]] = []
                for item in wl:
                    sid = str(item.get("secid") or "").strip()
                    if not sid or sid.startswith("CBR."):
                        continue
                    is_active = self._is_symbol_session_active(sid, sess)
                    if is_active:
                        active_count += 1
                    candidates.append((self._wl_5m_last.get(sid, 0.0), item, is_active))

                active_cadence = (60.0 if active_count <= 12 else 90.0) if has_clients else 180.0
                closed_cadence = 900.0

                due: list[tuple[float, dict[str, Any]]] = []
                for last_ts, item, is_active in candidates:
                    sid = str(item.get("secid") or "").strip()
                    warmed = sid in self._wl_5m_warmed
                    if not warmed:
                        due.append((0.0, item))
                    else:
                        cadence = active_cadence if is_active else closed_cadence
                        if (now - last_ts) >= cadence:
                            due.append((last_ts, item))

                # Oldest-first round-robin so every watchlist symbol stays fresh without bursts
                due.sort(key=lambda x: x[0])
                for _, item in due[:8]:
                    if self._stop.is_set():
                        break
                    sid = str(item.get("secid") or "").strip()
                    nm = str(item.get("name") or "")
                    self._wl_5m_last[sid] = time.time()
                    try:
                        fresh = self.market.kline(
                            sid,
                            interval="5m",
                            limit=1000,
                            name=nm,
                            force=True,
                            include_news=False,
                            adj="qfq",
                        )
                        self._wl_5m_warmed.add(sid)
                        if isinstance(fresh, dict) and fresh.get("ok") and fresh.get("bars"):
                            self.market._publish_kline_updated(fresh, "qfq")
                    except Exception:
                        pass
                    if self._stop.wait(0.35):
                        break

                self._stop.wait(6.0)

        threading.Thread(target=_loop, daemon=True, name="o2-terminal-bus").start()
        threading.Thread(target=_watchlist_fast_quote_loop, daemon=True, name="o2-watchlist-fast").start()
        threading.Thread(target=_watchlist_5m_loop, daemon=True, name="o2-watchlist-5m").start()
        if self.crypto_ws is not None:
            self._sync_crypto_ws_watchlist()
            self.crypto_ws.start()
        if self.em_sse is not None:
            self.em_sse.start()

    def stop(self) -> None:
        self._stop.set()
        if self.crypto_ws is not None:
            self.crypto_ws.stop()
        if self.em_sse is not None:
            self.em_sse.stop()
