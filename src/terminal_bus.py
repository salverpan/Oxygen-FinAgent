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
        loc = dt.astimezone(_get_tz(ex["tz"]))
        wd = loc.weekday()  # 0=Mon .. 6=Sun
        if wd >= 5:
            continue
        mins = loc.hour * 60 + loc.minute
        sess = ex["sessions"]
        if any(a <= mins < b for a, b in sess):
            open_markets.append(ex["code"])
        elif len(sess) == 2 and sess[0][1] <= mins < sess[1][0]:
            lunch_markets.append(ex["code"])

    # US Extended Hours (Pre-market 04:00-09:30 ET, After-hours 16:00-20:00 ET)
    ny = dt.astimezone(_get_tz("America/New_York"))
    ny_wd = ny.weekday()
    ny_mins = ny.hour * 60 + ny.minute
    if ny_wd < 5:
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
            "topics": dict(self._topic_ts),
            "ts": int(time.time()),
        }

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

        threading.Thread(target=_loop, daemon=True, name="o2-terminal-bus").start()

    def stop(self) -> None:
        self._stop.set()
