from __future__ import annotations

"""
Built-in Free Provider: Baostock (证券宝).

Zero-config, free, independent non-web-scraper backend:
- Full A-share 5-minute historical K-lines all the way back to 1999!
- Raw daily OHLCV + exact `adj_factor` (`query_adjust_factor`) + daily valuation (`peTTM/pbMRQ/psTTM/turn`)
- Complete A-share stock list (listed + delisted) & SSE trade calendar
- Quarterly PIT fundamentals (`pubDate` as `ann_date`, `statDate` as `end_date`)
- Thread-safe persistent session with automatic relogin (Baostock's socket client is single-threaded)
"""

import datetime
import socket
import threading
import time
import zlib
from typing import Any

from ..base import BaseDataProvider
from ..schema import (
    UnifiedBar,
    UnifiedFundamental,
    convert_tz_datetime_str,
    normalize_date_str,
    normalize_datetime_str,
    safe_float,
)
from ..symbols import canonicalize, to_baostock_code, to_eastmoney_secid

try:
    import baostock as _bs
    import baostock.common.contants as _bs_cons
    import baostock.common.context as _bs_ctx
    import baostock.util.socketutil as _bs_su
except Exception:
    _bs = None
    _bs_cons = None
    _bs_ctx = None
    _bs_su = None

_BS_LOCK = threading.RLock()
_BS_LOGGED_IN = False
_BS_PATCHED = False
_BS_SOCKET_TIMEOUT = 8.0
_BS_5M_FAIL_STREAK = 0
_BS_5M_COOLDOWN_UNTIL = 0.0


def _install_safe_socket_patch() -> None:
    """Fix Baostock's unbounded blocking recv() and EOF busy-loop in socketutil.send_msg."""
    global _BS_PATCHED
    if _BS_PATCHED or _bs is None or _bs_su is None or _bs_ctx is None or _bs_cons is None:
        return
    _BS_PATCHED = True

    def _safe_connect(self, api_key):
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(_BS_SOCKET_TIMEOUT)
        try:
            if str(api_key or "").startswith("bs-"):
                sock.connect((_bs_cons.BAOSTOCK_VIP_SERVER_IP, _bs_cons.BAOSTOCK_SERVER_PORT))
            else:
                sock.connect((_bs_cons.BAOSTOCK_SERVER_IP, _bs_cons.BAOSTOCK_SERVER_PORT))
        except Exception:
            try:
                sock.close()
            except Exception:
                pass
            setattr(_bs_ctx, "default_socket", None)
            return
        setattr(_bs_ctx, "default_socket", sock)

    def _safe_send_msg(msg):
        sock = getattr(_bs_ctx, "default_socket", None)
        if sock is None:
            return None
        try:
            sock.settimeout(_BS_SOCKET_TIMEOUT)
            sock.sendall(bytes(str(msg) + "\n", encoding="utf-8"))
            receive = b""
            deadline = time.monotonic() + max(_BS_SOCKET_TIMEOUT * 1.8, 18.0)
            while True:
                if time.monotonic() > deadline:
                    raise TimeoutError("baostock read deadline exceeded")
                recv = sock.recv(16384)
                if not recv:
                    raise ConnectionResetError("baostock server closed connection")
                receive += recv
                if receive[-13:] == b"<![CDATA[]]>\n":
                    break
            head_bytes = receive[0 : _bs_cons.MESSAGE_HEADER_LENGTH]
            head_str = head_bytes.decode("utf-8", errors="replace")
            head_arr = head_str.split(_bs_cons.MESSAGE_SPLIT)
            if len(head_arr) >= 3 and head_arr[1] in _bs_cons.COMPRESSED_MESSAGE_TYPE_TUPLE:
                head_inner_length = int(head_arr[2])
                body_str = zlib.decompress(
                    receive[_bs_cons.MESSAGE_HEADER_LENGTH : _bs_cons.MESSAGE_HEADER_LENGTH + head_inner_length]
                ).decode("utf-8", errors="replace")
                return head_str + body_str
            return receive.decode("utf-8", errors="replace")
        except Exception:
            try:
                sock.close()
            except Exception:
                pass
            setattr(_bs_ctx, "default_socket", None)
            return None

    _bs_su.SocketUtil.connect = _safe_connect
    _bs_su.send_msg = _safe_send_msg


def _ensure_login() -> bool:
    global _BS_LOGGED_IN
    if _bs is None:
        return False
    _install_safe_socket_patch()
    with _BS_LOCK:
        if _BS_LOGGED_IN and getattr(_bs_ctx, "default_socket", None) is not None:
            return True
        _BS_LOGGED_IN = False
        try:
            lg = _bs.login()
            if str(getattr(lg, "error_code", "1")) == "0":
                sock = getattr(_bs_ctx, "default_socket", None)
                if sock is not None:
                    sock.settimeout(_BS_SOCKET_TIMEOUT)
                _BS_LOGGED_IN = True
                return True
        except Exception:
            _BS_LOGGED_IN = False
        return False


def _reset_login() -> None:
    global _BS_LOGGED_IN
    with _BS_LOCK:
        sock = getattr(_bs_ctx, "default_socket", None) if _bs_ctx is not None else None
        if _bs is not None and _BS_LOGGED_IN and sock is not None:
            try:
                _bs.logout()
            except Exception:
                pass
        if sock is not None:
            try:
                sock.close()
            except Exception:
                pass
            try:
                setattr(_bs_ctx, "default_socket", None)
            except Exception:
                pass
        _BS_LOGGED_IN = False


def _rs_to_rows(rs, *, max_wall_sec: float = 0.0) -> tuple[list[dict[str, str]], bool]:
    """Drain Baostock ResultData; returns (rows, completed_ok). Detects mid-pagination timeouts."""
    if rs is None or str(getattr(rs, "error_code", "1")) != "0":
        return [], False
    fields = list(getattr(rs, "fields", []) or [])
    out: list[dict[str, str]] = []
    t_deadline = (time.monotonic() + max_wall_sec) if max_wall_sec > 0 else 0.0
    while rs.next():
        row = rs.get_row_data()
        out.append(dict(zip(fields, row)))
        if t_deadline and time.monotonic() > t_deadline:
            return out, False
    ok = str(getattr(rs, "error_code", "0")) == "0"
    return out, ok


class BaostockProvider(BaseDataProvider):
    name = "baostock"
    label = "Baostock 证券宝 (内置免费 · 10年5m)"
    is_builtin = True
    priority = 40
    min_interval_sec = 0.02
    markets = {"CN_STOCK", "CN_INDEX", "CN_ETF"}
    capabilities = {
        "bars_1d",
        "bars_5m",
        "fundamentals",
        "stock_list",
        "trade_cal",
    }

    def is_available(self) -> bool:
        return _bs is not None

    def _query_adjust_factors(
        self, bs_code: str, start_date: datetime.date, end_date: datetime.date
    ) -> list[tuple[str, float]]:
        """Return sorted list of (dividOperateDate, backAdjustFactor) for dynamic adjustment."""
        rs = _bs.query_adjust_factor(
            code=bs_code,
            start_date="1990-01-01",
            end_date=end_date.isoformat(),
        )
        rows, _ok = _rs_to_rows(rs)
        factors: list[tuple[str, float]] = []
        for r in rows:
            dt = normalize_date_str(r.get("dividOperateDate"))
            # Use backAdjustFactor (monotonic cumulative multiplier, matches Tushare adj_factor semantics!)
            af = safe_float(r.get("backAdjustFactor"), None)
            if dt and af and af > 0:
                factors.append((dt, af))
        factors.sort(key=lambda x: x[0])
        return factors

    @staticmethod
    def _lookup_af(factors: list[tuple[str, float]], trade_date: str) -> float:
        if not factors:
            return 1.0
        val = 1.0
        for dt, af in factors:
            if dt <= trade_date:
                val = af
            else:
                break
        return val

    def fetch_daily_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        raw_with_factor: bool = True,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        if not self.is_available():
            return []
        sym, mkt, _ = canonicalize(symbol)
        bs_code = to_baostock_code(sym)
        if not bs_code:
            return []
        secid = to_eastmoney_secid(sym)

        with _BS_LOCK:
            if not _ensure_login():
                return []
            try:
                adj_flag = "3" if raw_with_factor else "2"
                fields = "date,code,open,high,low,close,volume,amount,pctChg"
                rs = _bs.query_history_k_data_plus(
                    bs_code,
                    fields,
                    start_date=start_date.isoformat(),
                    end_date=end_date.isoformat(),
                    frequency="d",
                    adjustflag=adj_flag,
                )
                if str(getattr(rs, "error_code", "1")) != "0":
                    _reset_login()
                    if not _ensure_login():
                        return []
                    rs = _bs.query_history_k_data_plus(
                        bs_code,
                        fields,
                        start_date=start_date.isoformat(),
                        end_date=end_date.isoformat(),
                        frequency="d",
                        adjustflag=adj_flag,
                    )
                rows, _ok = _rs_to_rows(rs)
                factors = (
                    self._query_adjust_factors(bs_code, start_date, end_date)
                    if (raw_with_factor and mkt == "CN_STOCK")
                    else []
                )
            except Exception:
                _reset_login()
                raise

        out: list[UnifiedBar] = []
        for r in rows:
            dt = normalize_date_str(r.get("date"))
            c = safe_float(r.get("close"), None)
            if not dt or c is None or c <= 0:
                continue
            o = safe_float(r.get("open"), c)
            h = safe_float(r.get("high"), c)
            l = safe_float(r.get("low"), c)
            v = safe_float(r.get("volume"), 0.0) or 0.0
            amt = safe_float(r.get("amount"), 0.0) or 0.0
            pct = safe_float(r.get("pctChg"), 0.0) or 0.0
            af = self._lookup_af(factors, dt) if raw_with_factor else 1.0
            out.append(
                UnifiedBar(
                    symbol=sym,
                    secid=secid,
                    trade_time=dt,
                    interval="1d",
                    open=round(o if o is not None else c, 4),
                    high=round(h if h is not None else c, 4),
                    low=round(l if l is not None else c, 4),
                    close=round(c, 4),
                    volume=round(v, 2),
                    amount=round(amt, 2),
                    adj_factor=round(af, 6),
                    pct_chg=round(pct, 4),
                    market=mkt,
                    name=sym,
                    source="baostock",
                    is_raw=raw_with_factor,
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    def fetch_5m_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        raw_with_factor: bool = True,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        """Fetch historical A-share 5-minute K-lines (supports 1999 to present, individual equities)."""
        global _BS_5M_FAIL_STREAK, _BS_5M_COOLDOWN_UNTIL
        if not self.is_available():
            return []
        # Fast-skip when Baostock's 5m endpoint is timing out so failover to EastMoney/Sina/Tencent is instant
        if time.monotonic() < _BS_5M_COOLDOWN_UNTIL:
            return []
        sym, mkt, _ = canonicalize(symbol)
        # Baostock 5m K-lines do not support broad indices
        if mkt == "CN_INDEX":
            return []
        bs_code = to_baostock_code(sym)
        if not bs_code:
            return []
        secid = to_eastmoney_secid(sym)
        raw_iv = str(kwargs.get("interval") or "5m").strip().lower()
        freq = {"5m": "5", "15m": "15", "30m": "30", "60m": "60", "1h": "60"}.get(raw_iv, "5")
        out_iv = {"5": "5m", "15": "15m", "30": "30m", "60": "60m"}.get(freq, "5m")

        with _BS_LOCK:
            if time.monotonic() < _BS_5M_COOLDOWN_UNTIL:
                return []
            if not _ensure_login():
                _BS_5M_FAIL_STREAK += 1
                if _BS_5M_FAIL_STREAK >= 2:
                    _BS_5M_COOLDOWN_UNTIL = time.monotonic() + 600.0
                return []
            try:
                adj_flag = "3" if raw_with_factor else "2"
                rs = _bs.query_history_k_data_plus(
                    bs_code,
                    "date,time,code,open,high,low,close,volume,amount",
                    start_date=start_date.isoformat(),
                    end_date=end_date.isoformat(),
                    frequency=freq,
                    adjustflag=adj_flag,
                )
                err_code = str(getattr(rs, "error_code", "1"))
                if err_code != "0":
                    _reset_login()
                    # Do not double-wait on network timeout (10002007); fail fast to trigger cooldown & failover
                    if err_code in ("10002007", "10002001", "10001001"):
                        _BS_5M_FAIL_STREAK += 1
                        if _BS_5M_FAIL_STREAK >= 2:
                            _BS_5M_COOLDOWN_UNTIL = time.monotonic() + 600.0
                        return []
                    if not _ensure_login():
                        return []
                    rs = _bs.query_history_k_data_plus(
                        bs_code,
                        "date,time,code,open,high,low,close,volume,amount",
                        start_date=start_date.isoformat(),
                        end_date=end_date.isoformat(),
                        frequency=freq,
                        adjustflag=adj_flag,
                    )
                    if str(getattr(rs, "error_code", "1")) != "0":
                        _BS_5M_FAIL_STREAK += 1
                        if _BS_5M_FAIL_STREAK >= 2:
                            _BS_5M_COOLDOWN_UNTIL = time.monotonic() + 600.0
                        return []
                rows, completed_ok = _rs_to_rows(rs, max_wall_sec=22.0)
                if not completed_ok:
                    _reset_login()
                    _BS_5M_FAIL_STREAK += 1
                    if _BS_5M_FAIL_STREAK >= 2:
                        _BS_5M_COOLDOWN_UNTIL = time.monotonic() + 600.0
                    # Discard truncated ancient slice so manager cleanly fails over to EastMoney/Sina/Tencent
                    return []
                _BS_5M_FAIL_STREAK = 0
                factors = (
                    self._query_adjust_factors(bs_code, start_date, end_date)
                    if (raw_with_factor and mkt == "CN_STOCK" and rows)
                    else []
                )
            except Exception:
                _reset_login()
                _BS_5M_FAIL_STREAK += 1
                if _BS_5M_FAIL_STREAK >= 2:
                    _BS_5M_COOLDOWN_UNTIL = time.monotonic() + 600.0
                return []

        out: list[UnifiedBar] = []
        prev_c: float | None = None
        for r in rows:
            t_raw = r.get("time") or r.get("date")
            dt_str = convert_tz_datetime_str(normalize_datetime_str(t_raw), 8.0)
            c = safe_float(r.get("close"), None)
            if not dt_str or c is None or c <= 0:
                continue
            o = safe_float(r.get("open"), c)
            h = safe_float(r.get("high"), c)
            l = safe_float(r.get("low"), c)
            v = safe_float(r.get("volume"), 0.0) or 0.0
            amt = safe_float(r.get("amount"), 0.0) or 0.0
            pct = round((c / prev_c - 1.0) * 100.0, 4) if (prev_c and prev_c > 0) else 0.0
            prev_c = c
            af = self._lookup_af(factors, dt_str[:10]) if raw_with_factor else 1.0
            out.append(
                UnifiedBar(
                    symbol=sym,
                    secid=secid,
                    trade_time=dt_str,
                    interval=out_iv,
                    open=round(o if o is not None else c, 4),
                    high=round(h if h is not None else c, 4),
                    low=round(l if l is not None else c, 4),
                    close=round(c, 4),
                    volume=round(v, 2),
                    amount=round(amt, 2),
                    adj_factor=round(af, 6),
                    pct_chg=pct,
                    market=mkt,
                    name=sym,
                    source="baostock",
                    is_raw=raw_with_factor,
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    def fetch_stock_list(
        self,
        market: str = "CN_STOCK",
        *,
        include_delisted: bool = False,
        **kwargs: Any,
    ) -> list[dict[str, Any]]:
        if not self.is_available() or market not in ("CN_STOCK", "CN_INDEX", "CN_ETF"):
            return []
        with _BS_LOCK:
            if not _ensure_login():
                return []
            rs = _bs.query_stock_basic()
            rows, _ok = _rs_to_rows(rs)
        out: list[dict[str, Any]] = []
        for r in rows:
            bs_code = str(r.get("code") or "")
            typ = str(r.get("type") or "")  # 1=stock, 2=index, 3=other, 4=convertible, 5=ETF
            status = str(r.get("status") or "1")
            if not include_delisted and status != "1":
                continue
            if market == "CN_STOCK" and typ != "1":
                continue
            if market == "CN_INDEX" and typ != "2":
                continue
            if market == "CN_ETF" and typ != "5":
                continue
            sym, mkt, _ = canonicalize(bs_code)
            if not sym:
                continue
            out.append({
                "symbol": sym,
                "secid": to_eastmoney_secid(sym),
                "name": str(r.get("code_name") or sym),
                "market": mkt or market,
                "industry": "",
                "list_date": normalize_date_str(r.get("ipoDate")),
                "is_active": 1 if status == "1" else 0,
                "source": "baostock",
            })
        return out

    def fetch_trade_calendar(
        self,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        exchange: str = "SSE",
        **kwargs: Any,
    ) -> list[str]:
        if not self.is_available():
            return []
        with _BS_LOCK:
            if not _ensure_login():
                return []
            rs = _bs.query_trade_dates(start_date=start_date.isoformat(), end_date=end_date.isoformat())
            rows, _ok = _rs_to_rows(rs)
        return sorted(
            normalize_date_str(r.get("calendar_date"))
            for r in rows
            if str(r.get("is_trading_day") or "") == "1" and r.get("calendar_date")
        )

    def fetch_fundamentals(
        self,
        symbol: str,
        start_date: datetime.date | None = None,
        end_date: datetime.date | None = None,
        *,
        limit: int = 16,
        **kwargs: Any,
    ) -> list[UnifiedFundamental]:
        if not self.is_available():
            return []
        sym, mkt, _ = canonicalize(symbol)
        if mkt != "CN_STOCK":
            return []
        bs_code = to_baostock_code(sym)
        if not bs_code:
            return []
        ed = end_date or datetime.date.today()
        sd = start_date or (ed - datetime.timedelta(days=365 * 4))
        quarters: list[tuple[int, int]] = []
        for y in range(ed.year, sd.year - 1, -1):
            for q in (4, 3, 2, 1):
                q_end = datetime.date(y, q * 3, 31 if q in (1, 4) else 30)
                if sd <= q_end <= ed:
                    quarters.append((y, q))
        quarters = quarters[: max(4, min(40, limit))]

        out: list[UnifiedFundamental] = []
        with _BS_LOCK:
            if not _ensure_login():
                return []
            for y, q in quarters:
                p_rows, _ = _rs_to_rows(_bs.query_profit_data(code=bs_code, year=y, quarter=q))
                if not p_rows:
                    continue
                pr = p_rows[-1]
                g_rows, _ = _rs_to_rows(_bs.query_growth_data(code=bs_code, year=y, quarter=q))
                gr = g_rows[-1] if g_rows else {}
                b_rows, _ = _rs_to_rows(_bs.query_balance_data(code=bs_code, year=y, quarter=q))
                br = b_rows[-1] if b_rows else {}

                stat_d = normalize_date_str(pr.get("statDate"))
                pub_d = normalize_date_str(pr.get("pubDate")) or stat_d
                if not stat_d:
                    continue

                def _pct100(val):
                    v = safe_float(val, None)
                    return round(v * 100.0, 4) if v is not None else None

                out.append(
                    UnifiedFundamental(
                        symbol=sym,
                        ann_date=pub_d,
                        end_date=stat_d,
                        roe=_pct100(pr.get("roeAvg")),
                        grossprofit_margin=_pct100(pr.get("gpMargin")),
                        netprofit_margin=_pct100(pr.get("npMargin")),
                        debt_to_assets=_pct100(br.get("liabilityToAsset")),
                        current_ratio=safe_float(br.get("currentRatio"), None),
                        or_yoy=_pct100(gr.get("YOYRevenue") or gr.get("MBRevenue")),
                        netprofit_yoy=_pct100(gr.get("YOYNI")),
                        eps=safe_float(pr.get("epsTTM"), None),
                        revenue=safe_float(pr.get("MBRevenue"), None),
                        net_income=safe_float(pr.get("netProfit"), None),
                        source="baostock",
                    )
                )
        return out
