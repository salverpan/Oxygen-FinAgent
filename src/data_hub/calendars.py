from __future__ import annotations

"""
Official Global Exchange Calendar Layer (backed by `exchange_calendars`).

Replaces naive weekday/weekend hardcoding across:
- `terminal_bus.py` (real-time session detection & active-market scheduling)
- `data_hub/manager.py` (expected latest trading date & local warehouse freshness)
- `quant_sync.py` (effective market end date for incremental gap calculation)

Handles official market holidays (Chinese New Year, National Day, HK holidays,
US Thanksgiving / Christmas / Juneteenth, etc.), half-day sessions, DST transitions,
and Asian midday lunch breaks — with graceful fallback if `exchange_calendars`
is absent in a minimal runtime.
"""

import datetime
import threading
from typing import Any
from zoneinfo import ZoneInfo

try:
    import exchange_calendars as _xcals
    import pandas as _pd
except Exception:
    _xcals = None  # type: ignore[assignment]
    _pd = None  # type: ignore[assignment]


EXCHANGE_CODE_MAP: dict[str, str] = {
    # Canonical exchange aliases
    "SSE": "XSHG",
    "SZSE": "XSHG",
    "XSHG": "XSHG",
    "XSHE": "XSHG",
    "CN": "XSHG",
    "CN_STOCK": "XSHG",
    "CN_ETF": "XSHG",
    "CN_INDEX": "XSHG",
    "HKEX": "XHKG",
    "XHKG": "XHKG",
    "HK": "XHKG",
    "HK_STOCK": "XHKG",
    "NYSE": "XNYS",
    "NASDAQ": "XNYS",
    "XNYS": "XNYS",
    "XNAS": "XNYS",
    "US": "XNYS",
    "US_STOCK": "XNYS",
    "US_ETF": "XNYS",
    "TSE": "XTKS",
    "XTKS": "XTKS",
    "JP": "XTKS",
    "LSE": "XLON",
    "XLON": "XLON",
    "UK": "XLON",
    "XETRA": "XETR",
    "XETR": "XETR",
    "EU": "XETR",
    "SGX": "XSES",
    "XSES": "XSES",
    "SG": "XSES",
    "ASX": "XASX",
    "XASX": "XASX",
    "AU": "XASX",
}

EXCHANGE_FALLBACK_SCHEDULES: dict[str, dict[str, Any]] = {
    "XSHG": {"tz": "Asia/Shanghai", "sessions": [(9 * 60 + 30, 11 * 60 + 30), (13 * 60, 15 * 60)]},
    "XHKG": {"tz": "Asia/Hong_Kong", "sessions": [(9 * 60 + 30, 12 * 60), (13 * 60, 16 * 60)]},
    "XNYS": {"tz": "America/New_York", "sessions": [(9 * 60 + 30, 16 * 60)]},
    "XTKS": {"tz": "Asia/Tokyo", "sessions": [(9 * 60, 11 * 60 + 30), (12 * 60 + 30, 15 * 60 + 30)]},
    "XLON": {"tz": "Europe/London", "sessions": [(8 * 60, 16 * 60 + 30)]},
    "XETR": {"tz": "Europe/Berlin", "sessions": [(9 * 60, 17 * 60 + 30)]},
    "XSES": {"tz": "Asia/Singapore", "sessions": [(9 * 60, 17 * 60)]},
    "XASX": {"tz": "Australia/Sydney", "sessions": [(10 * 60, 16 * 60)]},
}

_CAL_LOCK = threading.RLock()
_CAL_CACHE: dict[str, Any] = {}
_TZ_CACHE: dict[str, ZoneInfo] = {}
_CN_EXTRA_SESSIONS: set[str] = set()
_CN_EXTRA_YEARS_LOADED: set[int] = set()


def register_cn_trade_dates(dates_iso: list[str] | set[str]) -> None:
    """Register official CN trading dates (YYYY-MM-DD) for years beyond `exchange_calendars` coverage."""
    with _CAL_LOCK:
        for d in dates_iso or ():
            s = str(d or "")[:10]
            if len(s) == 10:
                _CN_EXTRA_SESSIONS.add(s)
                if s[:4].isdigit():
                    _CN_EXTRA_YEARS_LOADED.add(int(s[:4]))


def _ensure_cn_extra_year(year: int) -> bool:
    """Lazy online fallback for CN official calendar beyond XSHG's bundled end date (e.g. 2027+)."""
    with _CAL_LOCK:
        if year in _CN_EXTRA_YEARS_LOADED:
            return bool(_CN_EXTRA_SESSIONS)
        _CN_EXTRA_YEARS_LOADED.add(year)
    try:
        from .providers.baostock_provider import _BS_LOCK, _bs, _ensure_login, _rs_to_rows
        if _bs is None:
            return False
        with _BS_LOCK:
            if not _ensure_login():
                return False
            rs = _bs.query_trade_dates(start_date=f"{year}-01-01", end_date=f"{year}-12-31")
            rows, ok = _rs_to_rows(rs, max_wall_sec=10.0)
        if ok and rows:
            open_days = [
                str(r.get("calendar_date") or "")[:10]
                for r in rows
                if str(r.get("is_trading_day") or "") == "1"
            ]
            if open_days:
                register_cn_trade_dates(open_days)
                return True
    except Exception:
        pass
    return False


def calendar_available() -> bool:
    return _xcals is not None and _pd is not None


def resolve_exchange_code(exchange_or_market: str) -> str:
    key = str(exchange_or_market or "").strip().upper()
    if key in EXCHANGE_CODE_MAP:
        return EXCHANGE_CODE_MAP[key]
    if key.startswith("CN"):
        return "XSHG"
    if key.startswith("HK"):
        return "XHKG"
    if key.startswith("US"):
        return "XNYS"
    return ""


def _get_tz(name: str) -> ZoneInfo:
    z = _TZ_CACHE.get(name)
    if z is None:
        z = ZoneInfo(name)
        _TZ_CACHE[name] = z
    return z


def get_calendar(exchange_or_market: str):
    if not calendar_available():
        return None
    code = resolve_exchange_code(exchange_or_market)
    if not code:
        return None
    with _CAL_LOCK:
        cal = _CAL_CACHE.get(code)
        if cal is not None:
            return cal
        try:
            cal = _xcals.get_calendar(code)
            _CAL_CACHE[code] = cal
            return cal
        except Exception:
            return None


def _prev_weekday(d: datetime.date) -> datetime.date:
    if d.weekday() == 5:
        return d - datetime.timedelta(days=1)
    if d.weekday() == 6:
        return d - datetime.timedelta(days=2)
    return d


def is_session(exchange_or_market: str, d: datetime.date) -> bool:
    """Return True iff `d` is an official trading session on the target exchange."""
    code = resolve_exchange_code(exchange_or_market)
    cal = get_calendar(code)
    if cal is not None and _pd is not None:
        try:
            ts = _pd.Timestamp(d)
            if cal.first_session <= ts <= cal.last_session:
                return bool(cal.is_session(ts))
        except Exception:
            pass
    if code == "XSHG":
        _ensure_cn_extra_year(d.year)
        with _CAL_LOCK:
            if _CN_EXTRA_SESSIONS and any(x.startswith(f"{d.year}-") for x in _CN_EXTRA_SESSIONS):
                return d.isoformat() in _CN_EXTRA_SESSIONS
    return d.weekday() < 5


def latest_session_on_or_before(exchange_or_market: str, d: datetime.date) -> datetime.date:
    """Return the official latest trading session date <= `d`."""
    code = resolve_exchange_code(exchange_or_market)
    cal = get_calendar(code)
    if cal is not None and _pd is not None:
        try:
            ts = _pd.Timestamp(d)
            if cal.first_session <= ts <= cal.last_session:
                sess = cal.date_to_session(ts, direction="previous")
                return sess.date()
        except Exception:
            pass
    cur = d
    for _ in range(15):
        if is_session(code or exchange_or_market, cur):
            return cur
        cur -= datetime.timedelta(days=1)
    return _prev_weekday(d)


def latest_closed_session(
    exchange_or_market: str,
    buffer_minutes: int = 30,
    now_utc: datetime.datetime | None = None,
) -> datetime.date:
    """
    Return the latest officially CLOSED trading session date for `exchange_or_market`.
    Accounts for exchange timezone, DST transitions, holidays, and post-close settlement buffer.
    Used by global watermark auto-sync so catch-up works reliably regardless of app startup time.
    """
    dt = now_utc or datetime.datetime.now(datetime.timezone.utc)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=datetime.timezone.utc)
    code = resolve_exchange_code(exchange_or_market)
    fb = EXCHANGE_FALLBACK_SCHEDULES.get(code)
    mkt_today = dt.astimezone(_get_tz(fb["tz"])).date() if fb else dt.astimezone().date()

    cal = get_calendar(code)
    if cal is not None and _pd is not None:
        try:
            ts_d = _pd.Timestamp(mkt_today)
            if cal.first_session <= ts_d <= cal.last_session:
                sess = cal.date_to_session(ts_d, direction="previous")
                sess_d = sess.date()
                if sess_d == mkt_today:
                    s_close = cal.session_close(sess).to_pydatetime()
                    if dt < (s_close + datetime.timedelta(minutes=buffer_minutes)):
                        return cal.previous_session(sess).date()
                return sess_d
        except Exception:
            pass

    cand = latest_session_on_or_before(code or exchange_or_market, mkt_today)
    if cand == mkt_today and not has_session_closed_today(code or exchange_or_market, buffer_minutes=buffer_minutes, now_utc=dt):
        return latest_session_on_or_before(code or exchange_or_market, mkt_today - datetime.timedelta(days=1))
    return cand


def is_open_now(
    exchange_or_market: str,
    now_utc: datetime.datetime | None = None,
) -> tuple[bool, bool]:
    """
    Return `(is_open, is_lunch_break)` at `now_utc` for the target exchange.
    Uses official `exchange_calendars` holiday & break schedules when available.
    """
    dt = now_utc or datetime.datetime.now(datetime.timezone.utc)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=datetime.timezone.utc)

    code = resolve_exchange_code(exchange_or_market)
    cal = get_calendar(code)
    if cal is not None and _pd is not None:
        try:
            ts_utc = _pd.Timestamp(dt).floor("min")
            if cal.is_open_on_minute(ts_utc, ignore_breaks=False):
                return True, False
            # Distinguish lunch break from fully closed
            if cal.is_open_on_minute(ts_utc, ignore_breaks=True):
                return False, True
            return False, False
        except Exception:
            pass

    # Graceful fallback to static local hours if date is outside calendar bounds
    fb = EXCHANGE_FALLBACK_SCHEDULES.get(code)
    if not fb:
        return False, False
    loc = dt.astimezone(_get_tz(fb["tz"]))
    if loc.weekday() >= 5:
        return False, False
    mins = loc.hour * 60 + loc.minute
    sess = fb["sessions"]
    if any(a <= mins < b for a, b in sess):
        return True, False
    if len(sess) == 2 and sess[0][1] <= mins < sess[1][0]:
        return False, True
    return False, False


def is_within_post_close_buffer(
    exchange_or_market: str,
    buffer_minutes: int = 10,
    now_utc: datetime.datetime | None = None,
) -> bool:
    """Return True if today is an official trading session and `now_utc` is within `buffer_minutes` after close."""
    dt = now_utc or datetime.datetime.now(datetime.timezone.utc)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=datetime.timezone.utc)
    code = resolve_exchange_code(exchange_or_market)
    cal = get_calendar(code)
    if cal is not None and _pd is not None:
        try:
            fb = EXCHANGE_FALLBACK_SCHEDULES.get(code)
            loc_date = dt.astimezone(_get_tz(fb["tz"])).date() if fb else dt.date()
            ts_d = _pd.Timestamp(loc_date)
            if not cal.is_session(ts_d):
                return False
            s_close = cal.session_close(ts_d).to_pydatetime()
            delta_s = (dt - s_close).total_seconds()
            return 0.0 <= delta_s <= float(buffer_minutes) * 60.0
        except Exception:
            pass
    return False


def has_session_closed_today(
    exchange_or_market: str,
    buffer_minutes: int = 5,
    now_utc: datetime.datetime | None = None,
) -> bool:
    """Return True if the target exchange is closed for the day (holiday, weekend, or past close + buffer)."""
    dt = now_utc or datetime.datetime.now(datetime.timezone.utc)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=datetime.timezone.utc)
    code = resolve_exchange_code(exchange_or_market)
    cal = get_calendar(code)
    fb = EXCHANGE_FALLBACK_SCHEDULES.get(code)
    loc_date = dt.astimezone(_get_tz(fb["tz"])).date() if fb else dt.date()
    if cal is not None and _pd is not None:
        try:
            ts_d = _pd.Timestamp(loc_date)
            if not cal.is_session(ts_d):
                return True
            s_close = cal.session_close(ts_d).to_pydatetime()
            return dt >= (s_close + datetime.timedelta(minutes=buffer_minutes))
        except Exception:
            pass
    if loc_date.weekday() >= 5:
        return True
    if fb:
        loc = dt.astimezone(_get_tz(fb["tz"]))
        last_end = fb["sessions"][-1][1]
        return (loc.hour * 60 + loc.minute) >= (last_end + buffer_minutes)
    return False


def expected_latest_session(
    end_date: datetime.date | None,
    market: str,
    asset_class: str = "",
    now_utc: datetime.datetime | None = None,
) -> datetime.date:
    """
    Compute the latest trading date a live upstream source should have up to `end_date`,
    accounting for official exchange holidays, market timezones, and pre-open hours.
    """
    dt = now_utc or datetime.datetime.now(datetime.timezone.utc)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=datetime.timezone.utc)
    today_loc = dt.astimezone().date()
    eff = min(end_date, today_loc) if end_date else today_loc

    ac = (asset_class or "").upper()
    if ac == "CRYPTO":
        return eff

    code = resolve_exchange_code(market)
    if not code:
        return _prev_weekday(eff)

    fb = EXCHANGE_FALLBACK_SCHEDULES.get(code)
    mkt_today = dt.astimezone(_get_tz(fb["tz"])).date() if fb else today_loc
    target_d = min(end_date, mkt_today) if end_date else mkt_today

    cal = get_calendar(code)
    if cal is not None and _pd is not None:
        try:
            sess = cal.date_to_session(_pd.Timestamp(target_d), direction="previous")
            sess_d = sess.date()
            if sess_d == mkt_today:
                s_open = cal.session_open(sess).to_pydatetime()
                if dt < s_open:
                    prev_s = cal.previous_session(sess)
                    return prev_s.date()
            return sess_d
        except Exception:
            pass

    if target_d < mkt_today:
        return _prev_weekday(target_d)
    if fb:
        loc = dt.astimezone(_get_tz(fb["tz"]))
        if loc.weekday() >= 5:
            return _prev_weekday(loc.date())
        first_open = fb["sessions"][0][0]
        if (loc.hour * 60 + loc.minute) < first_open:
            return _prev_weekday(loc.date() - datetime.timedelta(days=1))
        return loc.date()
    return _prev_weekday(eff)
