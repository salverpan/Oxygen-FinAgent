from __future__ import annotations

"""
Unified Stock Data Foundation — Strong-Typed Canonical Schemas & External API Binding Contracts.

Design principles (inspired by daily_stock_analysis + OpenBB):
1. All providers (builtin free sources & optional external APIs) normalize raw payloads
   into these strict canonical dataclasses before touching storage or downstream consumers.
2. Dual-timeline semantics: `as_of_time`/`trade_date` vs `available_time`/`ann_date` to prevent
   lookahead bias in backtesting and give AI Agents exact information freshness.
3. Declarative `HUB_BINDING_SCHEMAS`: defines the standard field contract so any future
   external API connector in `config.json -> api_connectors` can mount directly into the
   data foundation via `hub_binding` without modifying core code.
"""

from dataclasses import asdict, dataclass, field
from typing import Any


@dataclass(slots=True)
class UnifiedBar:
    symbol: str
    trade_time: str  # YYYY-MM-DD for 1d/1w/1M; YYYY-MM-DD HH:MM:SS for 5m/15m/30m/60m
    open: float
    high: float
    low: float
    close: float
    volume: float = 0.0
    amount: float = 0.0
    adj_factor: float = 1.0
    pct_chg: float = 0.0
    interval: str = "1d"
    secid: str = ""
    name: str = ""
    market: str = ""
    industry: str = ""
    source: str = ""
    is_raw: bool = True
    currency: str = ""

    def to_dict(self) -> dict[str, Any]:
        d = asdict(self)
        d["trade_date"] = self.trade_time[:10]
        d["time"] = self.trade_time if self.interval not in ("1d", "1w", "1M") else self.trade_time[:10]
        return d


@dataclass(slots=True)
class UnifiedQuote:
    symbol: str
    secid: str = ""
    name: str = ""
    market: str = ""
    price: float | None = None
    chg: float = 0.0
    pct: float = 0.0
    open: float | None = None
    high: float | None = None
    low: float | None = None
    prev_close: float | None = None
    volume: float = 0.0
    amount: float = 0.0
    turnover_rate: float | None = None
    volume_ratio: float | None = None
    pe_ttm: float | None = None
    pb: float | None = None
    total_mv: float | None = None
    circ_mv: float | None = None
    bid1: float | None = None
    ask1: float | None = None
    spark: list[float] = field(default_factory=list)
    quote_time: str = ""
    source: str = ""
    currency: str = ""

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(slots=True)
class UnifiedFundamental:
    symbol: str
    ann_date: str  # YYYY-MM-DD (available/filing date — PIT anchor)
    end_date: str  # YYYY-MM-DD (fiscal period end date)
    roe: float | None = None
    roe_dt: float | None = None
    roa: float | None = None
    grossprofit_margin: float | None = None
    netprofit_margin: float | None = None
    debt_to_assets: float | None = None
    current_ratio: float | None = None
    or_yoy: float | None = None
    netprofit_yoy: float | None = None
    ocfps: float | None = None
    eps: float | None = None
    bps: float | None = None
    revenue: float | None = None
    net_income: float | None = None
    source: str = ""

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(slots=True)
class UnifiedMoneyFlow:
    symbol: str
    trade_date: str  # YYYY-MM-DD
    main_net_inflow: float = 0.0
    main_net_pct: float = 0.0
    super_large_net: float = 0.0
    large_net: float = 0.0
    medium_net: float = 0.0
    small_net: float = 0.0
    source: str = ""

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(slots=True)
class UnifiedAnnouncement:
    symbol: str
    ann_id: str
    title: str
    ann_date: str  # YYYY-MM-DD
    publish_time: str = ""  # ISO timestamp
    category: str = ""
    url: str = ""
    source: str = ""

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(slots=True)
class UnifiedMacroPoint:
    series_id: str
    obs_date: str
    value: float
    category: str = "macro"
    label: str = ""
    unit: str = ""
    source: str = ""

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


# ---------------------------------------------------------------------------
# Standard External API Binding Contract (`hub_binding` in api_connectors)
# ---------------------------------------------------------------------------
HUB_BINDING_SCHEMAS: dict[str, dict[str, Any]] = {
    "bars_1d": {
        "label": "日线 K 线 (1D)",
        "required": ["trade_time", "open", "high", "low", "close"],
        "optional": ["symbol", "volume", "amount", "adj_factor", "pct_chg", "name", "is_raw"],
        "description": "日线行情数据，trade_time 格式 YYYY-MM-DD（或 YYYYMMDD / Unix 秒时间戳），成交量单位为股。",
        "example": {
            "dataset": "bars_1d",
            "markets": ["CN_STOCK", "HK_STOCK", "US_STOCK"],
            "priority": 15,
            "method": "GET",
            "path": "/v1/bars/daily",
            "query_params": {"symbol": "{external_code}", "start": "{start_date}", "end": "{end_date}"},
            "records_path": "data.items",
            "field_map": {
                "trade_time": "date",
                "open": "open",
                "high": "high",
                "low": "low",
                "close": "close",
                "volume": {"from": "vol", "scale": 100},
                "amount": "amount",
                "adj_factor": "adj_factor",
            },
            "is_raw": True,
        },
    },
    "bars_5m": {
        "label": "5 分钟 K 线 (5m)",
        "required": ["trade_time", "open", "high", "low", "close"],
        "optional": ["symbol", "volume", "amount", "adj_factor", "is_raw"],
        "description": "5 分钟行情数据，trade_time 格式 YYYY-MM-DD HH:MM:SS（或 Unix 时间戳）。",
        "example": {
            "dataset": "bars_5m",
            "markets": ["HK_STOCK", "US_STOCK"],
            "priority": 10,
            "method": "GET",
            "path": "/v1/bars/5min",
            "query_params": {"symbol": "{external_code}", "from": "{start_date}", "to": "{end_date}"},
            "records_path": "data",
            "field_map": {
                "trade_time": "t",
                "open": "o",
                "high": "h",
                "low": "l",
                "close": "c",
                "volume": "v",
            },
            "is_raw": False,
        },
    },
    "realtime_quote": {
        "label": "实时行情快照",
        "required": ["price"],
        "optional": [
            "symbol", "name", "chg", "pct", "open", "high", "low", "prev_close",
            "volume", "amount", "turnover_rate", "pe_ttm", "pb", "total_mv", "quote_time",
        ],
        "description": "实时或准实时单标的/批量行情报价。",
        "example": {
            "dataset": "realtime_quote",
            "markets": ["US_STOCK", "HK_STOCK"],
            "priority": 15,
            "method": "GET",
            "path": "/v1/quote",
            "query_params": {"symbol": "{external_code}"},
            "records_path": "",
            "field_map": {
                "price": "price",
                "open": "open",
                "high": "high",
                "low": "low",
                "prev_close": "previousClose",
                "pct": "changesPercentage",
                "volume": "volume",
            },
        },
    },
    "fundamentals": {
        "label": "PIT 财报与基本面指标",
        "required": ["end_date"],
        "optional": [
            "symbol", "ann_date", "roe", "roe_dt", "roa", "grossprofit_margin",
            "netprofit_margin", "debt_to_assets", "current_ratio", "or_yoy",
            "netprofit_yoy", "ocfps", "eps", "bps", "revenue", "net_income",
        ],
        "description": "点时一致（PIT）财报指标，强烈建议映射 ann_date（披露/发布日）以防未来函数。",
        "example": {
            "dataset": "fundamentals",
            "markets": ["US_STOCK", "HK_STOCK"],
            "priority": 15,
            "method": "GET",
            "path": "/v1/financials",
            "query_params": {"symbol": "{external_code}", "limit": "20"},
            "records_path": "results",
            "field_map": {
                "ann_date": "filingDate",
                "end_date": "date",
                "roe": "returnOnEquity",
                "eps": "eps",
                "grossprofit_margin": "grossProfitMargin",
            },
        },
    },
    "moneyflow": {
        "label": "主力资金流向",
        "required": ["trade_date", "main_net_inflow"],
        "optional": ["symbol", "main_net_pct", "super_large_net", "large_net", "medium_net", "small_net"],
        "description": "个股资金流向，金额单位统一为元。",
    },
    "announcements": {
        "label": "上市公司公告/披露",
        "required": ["ann_date", "title"],
        "optional": ["symbol", "ann_id", "publish_time", "category", "url"],
        "description": "公告元数据与原文链接。",
    },
    "macro": {
        "label": "宏观与行业时间序列",
        "required": ["obs_date", "value"],
        "optional": ["series_id", "category", "label", "unit"],
        "description": "宏观/能源/航运/利率等时间序列，自动按 Cache-Through 写入 macro_indicators。",
    },
}


def safe_float(val: Any, default: float | None = 0.0) -> float | None:
    if val is None or val == "" or val == "-" or val == "--" or val == "None":
        return default
    try:
        v = float(val)
        if v != v or v in (float("inf"), float("-inf")):
            return default
        return v
    except (TypeError, ValueError):
        return default


def local_tz():
    """Return the host machine's current local timezone."""
    import datetime
    return datetime.datetime.now().astimezone().tzinfo


def local_now():
    """Return timezone-aware current datetime in the host machine's local timezone."""
    import datetime
    return datetime.datetime.now().astimezone()


def local_today():
    """Return today's date in the host machine's local timezone."""
    return local_now().date()


def epoch_to_local_date(ts: int | float) -> str:
    """Convert Unix epoch seconds/ms to YYYY-MM-DD in the host machine's local timezone."""
    import datetime
    val = float(ts)
    if abs(val) > 10_000_000_000:
        val /= 1000.0
    return datetime.datetime.fromtimestamp(val, tz=local_tz()).strftime("%Y-%m-%d")


def epoch_to_local_datetime(ts: int | float) -> str:
    """Convert Unix epoch seconds/ms to YYYY-MM-DD HH:MM:SS in the host machine's local timezone."""
    import datetime
    val = float(ts)
    if abs(val) > 10_000_000_000:
        val /= 1000.0
    return datetime.datetime.fromtimestamp(val, tz=local_tz()).strftime("%Y-%m-%d %H:%M:%S")


def convert_tz_datetime_str(dt_str: str, src_offset_hours: float = 8.0) -> str:
    """Convert a naive YYYY-MM-DD HH:MM:SS string from a fixed-offset source (default UTC+8)
    into the host machine's local timezone. Fast no-op when host offset matches source."""
    import datetime
    s = (dt_str or "").strip()
    if len(s) < 16 or s[4] != "-" or s[7] != "-":
        return s
    ltz = local_tz()
    src_tz = datetime.timezone(datetime.timedelta(hours=src_offset_hours))
    # Fast path when host machine already runs at src_offset_hours (e.g. UTC+8)
    now_off = datetime.datetime.now(ltz).utcoffset()
    if now_off is not None and abs(now_off.total_seconds() - src_offset_hours * 3600.0) < 1.0:
        return s[:19] if len(s) >= 19 else (s[:16] + ":00")
    try:
        iso = s[:19].replace(" ", "T")
        if len(iso) == 16:
            iso += ":00"
        dt = datetime.datetime.fromisoformat(iso).replace(tzinfo=src_tz)
        return dt.astimezone(ltz).strftime("%Y-%m-%d %H:%M:%S")
    except ValueError:
        return s[:19]


def normalize_date_str(raw: Any) -> str:
    """Normalize YYYYMMDD / YYYY-MM-DD / ISO timestamp / Unix seconds to local YYYY-MM-DD."""
    import datetime
    if raw is None:
        return ""
    if isinstance(raw, (int, float)):
        iv = int(raw)
        if iv > 10_000_000_000:  # milliseconds
            iv //= 1000
        if 100_000_000 < iv < 5_000_000_000:
            return epoch_to_local_date(iv)
        raw = str(iv)
    s = str(raw).strip()
    # Explicit timezone ISO timestamp -> convert to host local date
    if len(s) > 10 and ("T" in s or " " in s) and (s.endswith("Z") or "+" in s[10:] or "-" in s[10:]):
        try:
            iso = s[:-1] + "+00:00" if s.endswith("Z") else s.replace(" ", "T", 1)
            dt = datetime.datetime.fromisoformat(iso)
            if dt.tzinfo is not None:
                return dt.astimezone(local_tz()).strftime("%Y-%m-%d")
        except ValueError:
            pass
    if len(s) >= 10 and s[4] == "-" and s[7] == "-":
        return s[:10]
    digits = "".join(ch for ch in s if ch.isdigit())
    if len(digits) >= 8:
        return f"{digits[:4]}-{digits[4:6]}-{digits[6:8]}"
    return ""


def normalize_datetime_str(raw: Any, tz_offset_hours: int | None = None) -> str:
    """Normalize bar timestamp to local YYYY-MM-DD HH:MM:SS (or YYYY-MM-DD if date-only)."""
    import datetime
    if raw is None:
        return ""
    if isinstance(raw, (int, float)):
        iv = int(raw)
        if iv > 10_000_000_000:
            iv //= 1000
        if 100_000_000 < iv < 5_000_000_000:
            tz = (
                datetime.timezone(datetime.timedelta(hours=tz_offset_hours))
                if tz_offset_hours is not None
                else local_tz()
            )
            return datetime.datetime.fromtimestamp(iv, tz=tz).strftime("%Y-%m-%d %H:%M:%S")
        raw = str(iv)
    s = str(raw).strip()
    if not s:
        return ""
    # Timezone-aware ISO string (e.g. 2026-12-08T20:14:46-05:00 or ...Z) -> host local time
    if len(s) > 16 and ("T" in s or " " in s) and (s.endswith("Z") or "+" in s[10:] or "-" in s[10:]):
        try:
            iso = s[:-1] + "+00:00" if s.endswith("Z") else s.replace(" ", "T", 1)
            dt = datetime.datetime.fromisoformat(iso)
            if dt.tzinfo is not None:
                tz = (
                    datetime.timezone(datetime.timedelta(hours=tz_offset_hours))
                    if tz_offset_hours is not None
                    else local_tz()
                )
                return dt.astimezone(tz).strftime("%Y-%m-%d %H:%M:%S")
        except ValueError:
            pass
    # Baostock 17-char format: 20240102093500000
    digits = "".join(ch for ch in s if ch.isdigit())
    if len(s) >= 19 and s[4] == "-" and s[7] == "-" and s[10] in (" ", "T"):
        return f"{s[:10]} {s[11:19]}"
    if len(s) == 16 and s[4] == "-" and s[7] == "-" and s[10] in (" ", "T"):
        return f"{s[:10]} {s[11:16]}:00"
    if len(digits) >= 14:
        return f"{digits[0:4]}-{digits[4:6]}-{digits[6:8]} {digits[8:10]}:{digits[10:12]}:{digits[12:14]}"
    if len(digits) == 12:
        return f"{digits[0:4]}-{digits[4:6]}-{digits[6:8]} {digits[8:10]}:{digits[10:12]}:00"
    if len(digits) == 8:
        return f"{digits[0:4]}-{digits[4:6]}-{digits[6:8]}"
    return s[:19]
