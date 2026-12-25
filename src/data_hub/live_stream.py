from __future__ import annotations

"""
Real-Time Market Streaming & Local 5m Bar Aggregation Engine.

Provides three lightweight, zero-key streaming building blocks:
1. `LocalBarAggregator`:
   - Aggregates second-level price/volume ticks into live forming `5m` OHLCV bars in memory.
   - Accepts native `5m` kline frames (from Binance / OKX WebSocket) directly.
   - Detects exact 5-minute bar rollovers so `TerminalDataBus` can trigger a single
     lightweight REST calibration shortly after each boundary to lock exact exchange volume.
2. `CryptoKlineWSClient`:
   - Zero-key public WebSocket streaming `5m` klines for all crypto symbols in the watchlist
     or currently open in SuperChart.
   - Primary: Binance (`wss://stream.binance.com:9443/stream`), automatic failover to OKX
     (`wss://ws.okx.com:8443/ws/v5/business`), with dynamic subscription updates and proxy support.
3. `EastMoneyActiveSSEClient`:
   - Maintains at most ONE persistent EastMoney SSE stream (`push2.eastmoney.com/api/qt/stock/sse`)
     for the single non-crypto symbol currently open in SuperChart (A-share / HK / US / Commodity / FX),
     delivering 1~3s ticks with automatic idle pause & clean reconnect.
"""

import datetime
import json
import threading
import time
import urllib.parse
from typing import Any, Callable

from .schema import epoch_to_local_datetime, safe_float
from .symbols import canonicalize, to_eastmoney_secid

try:
    import websocket as _ws_mod  # websocket-client
except Exception:
    _ws_mod = None  # type: ignore[assignment]

try:
    import requests as _requests
except Exception:
    _requests = None  # type: ignore[assignment]


_CRYPTO_MAP: dict[str, tuple[str, str, str, str]] = {
    # canonical -> (binance_pair_lower, okx_inst, secid, name)
    "BTC-USD": ("btcusdt", "BTC-USDT", "CG.bitcoin", "Bitcoin"),
    "ETH-USD": ("ethusdt", "ETH-USDT", "CG.ethereum", "Ethereum"),
    "SOL-USD": ("solusdt", "SOL-USDT", "CG.solana", "Solana"),
    "BNB-USD": ("bnbusdt", "BNB-USDT", "CG.binancecoin", "BNB"),
    "XRP-USD": ("xrpusdt", "XRP-USDT", "CG.ripple", "XRP"),
    "DOGE-USD": ("dogeusdt", "DOGE-USDT", "CG.dogecoin", "Dogecoin"),
    "ADA-USD": ("adausdt", "ADA-USDT", "CG.cardano", "Cardano"),
    "LINK-USD": ("linkusdt", "LINK-USDT", "CG.chainlink", "Chainlink"),
    "AVAX-USD": ("avaxusdt", "AVAX-USDT", "CG.avalanche-2", "Avalanche"),
}


def resolve_crypto_stream_spec(symbol_or_secid: str) -> tuple[str, str, str, str, str] | None:
    """Return `(canonical_sym, binance_pair_lower, okx_inst, secid, name)` if crypto, else None."""
    sym, _mkt, ac = canonicalize(symbol_or_secid)
    if sym in _CRYPTO_MAP:
        bn, okx, sid, nm = _CRYPTO_MAP[sym]
        return sym, bn, okx, sid, nm
    if ac == "CRYPTO" and sym.endswith("-USD"):
        base = sym[:-4].upper()
        if base.isalnum():
            return sym, f"{base.lower()}usdt", f"{base}-USDT", str(symbol_or_secid), base
    return None


def _parse_proxy_for_ws(proxy_url: str) -> dict[str, Any]:
    px = str(proxy_url or "").strip()
    if not px:
        return {}
    try:
        u = urllib.parse.urlparse(px if "://" in px else f"http://{px}")
        if not u.hostname or not u.port:
            return {}
        scheme = (u.scheme or "http").lower()
        ptype = "socks5" if "socks5" in scheme else ("socks4" if "socks4" in scheme else "http")
        kw: dict[str, Any] = {
            "http_proxy_host": u.hostname,
            "http_proxy_port": int(u.port),
            "proxy_type": ptype,
        }
        if u.username:
            kw["http_proxy_auth"] = (u.username, u.password or "")
        return kw
    except Exception:
        return {}


def compute_5m_bucket_time(ts: float | None = None, *, is_crypto: bool = False) -> str:
    """
    Compute local wall-clock 5m bar timestamp matching O2 REST conventions:
    - Crypto (Binance/OKX): bar START time (`HH:00:00`, `HH:05:00`, ...)
    - Equities / Futures / FX (EastMoney/Sina/Tencent): bar END time (`09:35:00`, ..., `15:00:00`)
    """
    now_dt = datetime.datetime.fromtimestamp(ts if ts is not None else time.time()).astimezone()
    total_min = now_dt.hour * 60 + now_dt.minute
    if is_crypto:
        b_min = (total_min // 5) * 5
        bh, bm = divmod(b_min, 60)
        return f"{now_dt.date().isoformat()} {bh:02d}:{bm:02d}:00"
    # End-aligned 5m bar (matches EastMoney/Sina/Tencent intraday timestamps)
    if now_dt.second == 0 and (total_min % 5 == 0) and total_min > 0:
        b_end = total_min
    else:
        b_end = ((total_min // 5) + 1) * 5
    day = now_dt.date()
    if b_end >= 24 * 60:
        day = day + datetime.timedelta(days=1)
        b_end -= 24 * 60
    bh, bm = divmod(b_end, 60)
    return f"{day.isoformat()} {bh:02d}:{bm:02d}:00"


class LocalBarAggregator:
    """Thread-safe in-memory 5m OHLCV bar aggregator driven by live ticks & native WS klines."""

    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._bars: dict[str, dict[str, Any]] = {}
        self._history: dict[str, list[dict[str, Any]]] = {}
        self._cum_vol: dict[str, float] = {}

    def _record_bar(self, sid: str, bar: dict[str, Any]) -> None:
        hist = self._history.setdefault(sid, [])
        if hist and hist[-1]["time"] == bar["time"]:
            hist[-1] = dict(bar)
        else:
            hist.append(dict(bar))
            if len(hist) > 24:
                del hist[:-24]

    def ingest_tick(
        self,
        secid: str,
        symbol: str,
        price: float,
        *,
        volume_cum: float | None = None,
        ts: float | None = None,
        source: str = "live",
        is_crypto: bool = False,
    ) -> tuple[dict[str, Any] | None, bool]:
        """
        Update the forming 5m bar for `secid` from a live quote/tick.
        Returns `(bar_dict, rolled_over)`.
        """
        sid = str(secid or "").strip()
        if not sid or price is None or price <= 0:
            return None, False
        px = round(float(price), 6 if abs(price) < 1 else 4)
        now_t = float(ts if ts is not None else time.time())
        bucket = compute_5m_bucket_time(now_t, is_crypto=is_crypto)

        rolled = False
        with self._lock:
            prev_cum = self._cum_vol.get(sid)
            vol_delta = 0.0
            if volume_cum is not None and volume_cum >= 0:
                if prev_cum is not None and volume_cum >= prev_cum:
                    vol_delta = float(volume_cum - prev_cum)
                self._cum_vol[sid] = float(volume_cum)

            cur = self._bars.get(sid)
            if cur is None or cur["time"] != bucket:
                if cur is not None and bucket > cur["time"]:
                    rolled = True
                bar = {
                    "secid": sid,
                    "symbol": str(symbol or sid),
                    "interval": "5m",
                    "time": bucket,
                    "open": px,
                    "high": px,
                    "low": px,
                    "close": px,
                    "volume": round(vol_delta, 2),
                    "source": source,
                    "is_closed": False,
                    "ts": int(now_t),
                }
                self._bars[sid] = bar
                self._record_bar(sid, bar)
                return dict(bar), rolled

            cur["close"] = px
            if px > cur["high"]:
                cur["high"] = px
            if px < cur["low"]:
                cur["low"] = px
            if vol_delta > 0:
                cur["volume"] = round(float(cur["volume"]) + vol_delta, 2)
            cur["source"] = source
            cur["ts"] = int(now_t)
            self._record_bar(sid, cur)
            return dict(cur), False

    def ingest_native_5m_bar(
        self,
        secid: str,
        symbol: str,
        bar_time: str,
        o: float,
        h: float,
        l: float,
        c: float,
        v: float,
        *,
        is_closed: bool = False,
        source: str = "binance_ws",
        ts: float | None = None,
    ) -> tuple[dict[str, Any] | None, bool]:
        """Ingest a native exchange-aggregated 5m bar (Binance/OKX WebSocket)."""
        sid = str(secid or "").strip()
        if not sid or not bar_time or c <= 0:
            return None, False
        now_t = float(ts if ts is not None else time.time())
        rolled = False
        with self._lock:
            cur = self._bars.get(sid)
            if cur is not None and bar_time > cur["time"]:
                rolled = True
            elif is_closed and (cur is None or not cur.get("is_closed")):
                rolled = True
            bar = {
                "secid": sid,
                "symbol": str(symbol or sid),
                "interval": "5m",
                "time": str(bar_time)[:19],
                "open": round(float(o), 6 if abs(o) < 1 else 4),
                "high": round(float(h), 6 if abs(h) < 1 else 4),
                "low": round(float(l), 6 if abs(l) < 1 else 4),
                "close": round(float(c), 6 if abs(c) < 1 else 4),
                "volume": round(max(0.0, float(v or 0.0)), 4),
                "source": source,
                "is_closed": bool(is_closed),
                "ts": int(now_t),
            }
            self._bars[sid] = bar
            self._record_bar(sid, bar)
            return dict(bar), rolled

    def get_bar(self, secid: str) -> dict[str, Any] | None:
        with self._lock:
            b = self._bars.get(str(secid or "").strip())
            return dict(b) if b else None

    def get_recent_bars(self, secid: str, after_time: str = "") -> list[dict[str, Any]]:
        with self._lock:
            hist = list(self._history.get(str(secid or "").strip()) or [])
        if after_time:
            return [dict(b) for b in hist if str(b.get("time") or "") > after_time]
        return [dict(b) for b in hist]

    def snapshot(self) -> dict[str, dict[str, Any]]:
        with self._lock:
            return {k: dict(v) for k, v in self._bars.items()}


class CryptoKlineWSClient:
    """
    Zero-key Crypto 5m K-line WebSocket streamer (Binance primary -> OKX failover).
    Supports dynamic subscription changes whenever watchlist / active symbol changes.
    """

    def __init__(
        self,
        *,
        on_bar: Callable[[dict[str, Any], bool], None],
        proxy_fn: Callable[[], str] | None = None,
        has_clients_fn: Callable[[], bool] | None = None,
        aggregator: LocalBarAggregator | None = None,
    ) -> None:
        self.on_bar = on_bar
        self.proxy_fn = proxy_fn
        self.has_clients_fn = has_clients_fn
        self.aggregator = aggregator or LocalBarAggregator()
        self._lock = threading.Lock()
        self._specs: dict[str, tuple[str, str, str, str, str]] = {}  # secid -> (sym, bn, okx, secid, nm)
        self._version = 0
        self._stop = threading.Event()
        self._ws_app: Any = None
        self._provider_idx = 0  # 0=binance, 1=okx
        self._connected_provider = ""
        self._started = False

    def is_available(self) -> bool:
        return _ws_mod is not None

    def status(self) -> dict[str, Any]:
        with self._lock:
            return {
                "available": self.is_available(),
                "connected": bool(self._connected_provider),
                "provider": self._connected_provider,
                "symbols": list(self._specs.keys()),
            }

    def sync_symbols(self, secids: list[str]) -> None:
        """Update subscribed crypto secids dynamically; reconnects only if the set changed."""
        next_specs: dict[str, tuple[str, str, str, str, str]] = {}
        for raw in secids or []:
            spec = resolve_crypto_stream_spec(raw)
            if spec:
                # Preserve caller's secid key (e.g. CG.bitcoin)
                sid = str(raw).strip() or spec[3]
                next_specs[sid] = (spec[0], spec[1], spec[2], sid, spec[4])
        ws_to_close = None
        with self._lock:
            if set(next_specs.keys()) == set(self._specs.keys()):
                return
            self._specs = next_specs
            self._version += 1
            ws_to_close = self._ws_app
        if ws_to_close is not None:
            try:
                ws_to_close.close()
            except Exception:
                pass

    def start(self) -> None:
        if self._started or not self.is_available():
            return
        self._started = True
        threading.Thread(target=self._run_loop, daemon=True, name="o2-crypto-ws").start()

    def stop(self) -> None:
        self._stop.set()
        with self._lock:
            ws = self._ws_app
        if ws is not None:
            try:
                ws.close()
            except Exception:
                pass

    def _run_loop(self) -> None:
        backoff = 2.0
        while not self._stop.is_set():
            if self.has_clients_fn is not None and not self.has_clients_fn():
                self._connected_provider = ""
                if self._stop.wait(3.0):
                    return
                continue

            with self._lock:
                specs = dict(self._specs)
                ver = self._version
            if not specs:
                self._connected_provider = ""
                if self._stop.wait(4.0):
                    return
                continue

            provider = "binance" if (self._provider_idx % 2 == 0) else "okx"
            proxy_url = ""
            if self.proxy_fn:
                try:
                    proxy_url = str(self.proxy_fn() or "")
                except Exception:
                    proxy_url = ""
            proxy_kw = _parse_proxy_for_ws(proxy_url)

            got_msg = False
            t_start = time.monotonic()

            try:
                if provider == "binance":
                    got_msg = self._run_binance(specs, proxy_kw)
                else:
                    got_msg = self._run_okx(specs, proxy_kw)
            except Exception:
                pass
            finally:
                with self._lock:
                    self._ws_app = None
                self._connected_provider = ""

            if self._stop.is_set():
                return

            with self._lock:
                version_changed = (self._version != ver)
            if version_changed:
                backoff = 1.5
                continue

            # If connection stayed healthy (>20s or received messages), reset backoff; else failover provider
            if got_msg or (time.monotonic() - t_start) > 20.0:
                backoff = 2.0
            else:
                self._provider_idx += 1
                backoff = min(30.0, backoff * 1.6)
            if self._stop.wait(backoff):
                return

    def _run_binance(self, specs: dict[str, tuple[str, str, str, str, str]], proxy_kw: dict[str, Any]) -> bool:
        pair_to_spec = {sp[1]: sp for sp in specs.values()}
        streams = "/".join(f"{bn}@kline_5m" for bn in sorted(pair_to_spec.keys()))
        url = f"wss://stream.binance.com:9443/stream?streams={streams}"
        got_msg = False

        def _on_open(_ws):
            self._connected_provider = "binance_ws"

        def _on_message(_ws, raw_msg: str):
            nonlocal got_msg
            try:
                obj = json.loads(raw_msg)
                data = obj.get("data") if isinstance(obj, dict) else None
                k = (data or {}).get("k") if isinstance(data, dict) else None
                if not isinstance(k, dict):
                    return
                pair = str(k.get("s") or "").lower()
                sp = pair_to_spec.get(pair)
                if not sp:
                    return
                sym, _bn, _okx, sid, _nm = sp
                ts_ms = safe_float(k.get("t"), None)
                o = safe_float(k.get("o"), None)
                h = safe_float(k.get("h"), None)
                l = safe_float(k.get("l"), None)
                c = safe_float(k.get("c"), None)
                v = safe_float(k.get("v"), 0.0) or 0.0
                if ts_ms is None or c is None or c <= 0:
                    return
                bar_t = epoch_to_local_datetime(ts_ms / 1000.0)
                is_closed = bool(k.get("x"))
                bar, rolled = self.aggregator.ingest_native_5m_bar(
                    sid, sym, bar_t,
                    o if o is not None else c,
                    h if h is not None else c,
                    l if l is not None else c,
                    c, v,
                    is_closed=is_closed,
                    source="binance_ws",
                )
                if bar:
                    got_msg = True
                    self.on_bar(bar, rolled)
            except Exception:
                pass

        ws = _ws_mod.WebSocketApp(url, on_open=_on_open, on_message=_on_message)
        with self._lock:
            self._ws_app = ws
        ws.run_forever(ping_interval=20, ping_timeout=10, **proxy_kw)
        return got_msg

    def _run_okx(self, specs: dict[str, tuple[str, str, str, str, str]], proxy_kw: dict[str, Any]) -> bool:
        inst_to_spec = {sp[2]: sp for sp in specs.values()}
        url = "wss://ws.okx.com:8443/ws/v5/business"
        got_msg = False

        def _on_open(ws_conn):
            self._connected_provider = "okx_ws"
            args = [{"channel": "candle5m", "instId": inst} for inst in sorted(inst_to_spec.keys())]
            try:
                ws_conn.send(json.dumps({"op": "subscribe", "args": args}))
            except Exception:
                pass

        def _on_message(_ws, raw_msg: str):
            nonlocal got_msg
            if raw_msg == "pong":
                return
            try:
                obj = json.loads(raw_msg)
                if not isinstance(obj, dict):
                    return
                arg = obj.get("arg") or {}
                inst = str(arg.get("instId") or "")
                sp = inst_to_spec.get(inst)
                rows = obj.get("data") or []
                if not sp or not isinstance(rows, list):
                    return
                sym, _bn, _okx, sid, _nm = sp
                for r in rows:
                    if not isinstance(r, list) or len(r) < 6:
                        continue
                    ts_ms = safe_float(r[0], None)
                    o = safe_float(r[1], None)
                    h = safe_float(r[2], None)
                    l = safe_float(r[3], None)
                    c = safe_float(r[4], None)
                    v = safe_float(r[5], 0.0) or 0.0
                    is_closed = (len(r) >= 9 and str(r[8]) == "1")
                    if ts_ms is None or c is None or c <= 0:
                        continue
                    bar_t = epoch_to_local_datetime(ts_ms / 1000.0)
                    bar, rolled = self.aggregator.ingest_native_5m_bar(
                        sid, sym, bar_t,
                        o if o is not None else c,
                        h if h is not None else c,
                        l if l is not None else c,
                        c, v,
                        is_closed=is_closed,
                        source="okx_ws",
                    )
                    if bar:
                        got_msg = True
                        self.on_bar(bar, rolled)
            except Exception:
                pass

        ws = _ws_mod.WebSocketApp(url, on_open=_on_open, on_message=_on_message)
        with self._lock:
            self._ws_app = ws
        ws.run_forever(ping_interval=20, ping_timeout=10, **proxy_kw)
        return got_msg


class EastMoneyActiveSSEClient:
    """
    Single-symbol persistent EastMoney SSE streamer for the active SuperChart instrument
    (A-share / ETF / Index / HK / US / Commodity / FX), pushing 1~3s live ticks.
    """

    def __init__(
        self,
        *,
        on_tick: Callable[[str, str, float, float | None, float | None, float | None], None],
        has_clients_fn: Callable[[], bool] | None = None,
        is_active_fn: Callable[[str], bool] | None = None,
    ) -> None:
        self.on_tick = on_tick
        self.has_clients_fn = has_clients_fn
        self.is_active_fn = is_active_fn
        self._lock = threading.Lock()
        self._active_secid = ""
        self._active_symbol = ""
        self._version = 0
        self._stop = threading.Event()
        self._resp: Any = None
        self._connected_secid = ""
        self._started = False

    def status(self) -> dict[str, Any]:
        with self._lock:
            return {
                "active_secid": self._active_secid,
                "connected_secid": self._connected_secid,
                "available": _requests is not None,
            }

    def set_active_symbol(self, secid: str, symbol: str = "") -> None:
        sid = str(secid or "").strip()
        if sid and not sid.startswith(("CG.", "CBR.")):
            # Normalize to EastMoney secid (market_prefix.code where market_prefix is 1-3 digits)
            head = sid.split(".", 1)[0] if "." in sid else ""
            em_sid = sid if (head.isdigit() and 1 <= len(head) <= 3) else to_eastmoney_secid(sid)
            if not em_sid or em_sid.startswith(("CG.", "CBR.")):
                sid = ""
            else:
                sid = em_sid
        else:
            sid = ""
        resp_to_close = None
        with self._lock:
            if sid == self._active_secid:
                return
            self._active_secid = sid
            self._active_symbol = str(symbol or sid)
            self._version += 1
            resp_to_close = self._resp
        if resp_to_close is not None:
            try:
                resp_to_close.close()
            except Exception:
                pass

    def start(self) -> None:
        if self._started or _requests is None:
            return
        self._started = True
        threading.Thread(target=self._run_loop, daemon=True, name="o2-em-active-sse").start()

    def stop(self) -> None:
        self._stop.set()
        with self._lock:
            r = self._resp
        if r is not None:
            try:
                r.close()
            except Exception:
                pass

    def _run_loop(self) -> None:
        backoff = 2.0
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
            "Referer": "https://quote.eastmoney.com/",
            "Accept": "text/event-stream",
            "Cache-Control": "no-cache",
        }
        while not self._stop.is_set():
            if self.has_clients_fn is not None and not self.has_clients_fn():
                self._connected_secid = ""
                if self._stop.wait(2.5):
                    return
                continue

            with self._lock:
                sid = self._active_secid
                sym = self._active_symbol
                ver = self._version
            if not sid:
                self._connected_secid = ""
                if self._stop.wait(2.5):
                    return
                continue

            if self.is_active_fn is not None:
                try:
                    if not self.is_active_fn(sid):
                        self._connected_secid = ""
                        if self._stop.wait(10.0):
                            return
                        continue
                except Exception:
                    pass

            qs = urllib.parse.urlencode({
                "fields": "f43,f44,f45,f46,f47,f48,f57,f58,f60,f169,f170",
                "fltt": "2",
                "invt": "2",
                "secid": sid,
                "ut": "fa5fd1943c7b386f172d6893dbfba10b",
            })
            url = f"https://push2.eastmoney.com/api/qt/stock/sse?{qs}"
            got_frame = False
            last_px: float | None = None
            last_vol: float | None = None

            try:
                resp = _requests.get(url, headers=headers, stream=True, timeout=(6.0, 45.0))
                with self._lock:
                    self._resp = resp
                if resp.status_code == 200:
                    self._connected_secid = sid
                    for raw_line in resp.iter_lines(chunk_size=1, decode_unicode=True):
                        if self._stop.is_set():
                            break
                        with self._lock:
                            if self._version != ver:
                                break
                        if not raw_line or not raw_line.startswith("data:"):
                            continue
                        payload = raw_line[5:].strip()
                        if not payload or payload == "{}":
                            continue
                        try:
                            obj = json.loads(payload)
                        except Exception:
                            continue
                        d = (obj or {}).get("data")
                        if not isinstance(d, dict):
                            continue
                        px = safe_float(d.get("f43"), None)
                        vol = safe_float(d.get("f47"), None)
                        chg = safe_float(d.get("f169"), None)
                        pct = safe_float(d.get("f170"), None)
                        if px is not None and px > 0:
                            last_px = px
                        if vol is not None and vol >= 0:
                            last_vol = vol
                        if last_px is not None and last_px > 0:
                            got_frame = True
                            self.on_tick(sid, sym or sid, last_px, last_vol, chg, pct)
            except Exception:
                pass
            finally:
                with self._lock:
                    r = self._resp
                    self._resp = None
                if r is not None:
                    try:
                        r.close()
                    except Exception:
                        pass
                self._connected_secid = ""

            if self._stop.is_set():
                return
            with self._lock:
                changed = (self._version != ver)
            if changed:
                backoff = 1.0
                continue
            backoff = 2.0 if got_frame else min(30.0, backoff * 1.8)
            if self._stop.wait(backoff):
                return
