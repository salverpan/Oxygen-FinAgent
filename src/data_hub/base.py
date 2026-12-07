from __future__ import annotations

"""Abstract BaseDataProvider contract for both builtin free sources and optional external APIs."""

import datetime
from typing import Any

from .schema import (
    UnifiedAnnouncement,
    UnifiedBar,
    UnifiedFundamental,
    UnifiedMoneyFlow,
    UnifiedQuote,
)


class BaseDataProvider:
    """
    Every data provider declares:
    - `name`: unique slug (e.g. 'eastmoney', 'baostock', 'pytdx', 'tencent', 'sina', 'yahoo', 'ext:tushare')
    - `label`: human-readable label for UI/logs
    - `is_builtin`: True for zero-config free built-in providers; False for optional external API connectors
    - `markets`: set of supported markets ('CN_STOCK','CN_ETF','CN_INDEX','HK_STOCK','US_STOCK','US_ETF','GLOBAL')
    - `capabilities`: set of datasets ('bars_1d','bars_5m','realtime_quote','fundamentals','daily_basic',
                      'moneyflow','announcements','stock_list','trade_cal','sectors','movers','batch_cn_daily')
    - `priority`: lower number = higher priority (external optional APIs default to 10-20; builtin 30-90)
    - `min_interval_sec`: optional polite rate-limit spacing between requests
    """

    name: str = "base"
    label: str = "Base Provider"
    is_builtin: bool = True
    markets: set[str] = set()
    capabilities: set[str] = set()
    priority: int = 50
    min_interval_sec: float = 0.0

    def __init__(self, *, proxy_url: str = "", config: dict[str, Any] | None = None):
        self.proxy_url = proxy_url
        self.config = config or {}

    def is_available(self) -> bool:
        return True

    def supports(self, dataset: str, market: str = "") -> bool:
        if dataset not in self.capabilities:
            return False
        if market and self.markets and market not in self.markets:
            return False
        return self.is_available()

    def fetch_daily_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        return []

    def fetch_5m_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        return []

    def fetch_realtime_quotes(
        self,
        symbols: list[str],
        **kwargs: Any,
    ) -> dict[str, UnifiedQuote]:
        return {}

    def fetch_fundamentals(
        self,
        symbol: str,
        start_date: datetime.date | None = None,
        end_date: datetime.date | None = None,
        *,
        limit: int = 24,
        **kwargs: Any,
    ) -> list[UnifiedFundamental]:
        return []

    def fetch_moneyflow(
        self,
        symbol: str,
        *,
        limit: int = 60,
        **kwargs: Any,
    ) -> list[UnifiedMoneyFlow]:
        return []

    def fetch_announcements(
        self,
        symbol: str,
        *,
        limit: int = 20,
        **kwargs: Any,
    ) -> list[UnifiedAnnouncement]:
        return []

    def fetch_stock_list(
        self,
        market: str = "CN_STOCK",
        *,
        include_delisted: bool = False,
        **kwargs: Any,
    ) -> list[dict[str, Any]]:
        return []

    def fetch_trade_calendar(
        self,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        exchange: str = "SSE",
        **kwargs: Any,
    ) -> list[str]:
        return []

    def fetch_sectors(self, *, limit: int = 35, **kwargs: Any) -> list[dict[str, Any]]:
        return []

    def fetch_movers(self, *, limit: int = 10, **kwargs: Any) -> dict[str, list[dict[str, Any]]]:
        return {}

    def info(self) -> dict[str, Any]:
        return {
            "name": self.name,
            "label": self.label,
            "is_builtin": self.is_builtin,
            "available": self.is_available(),
            "priority": self.priority,
            "markets": sorted(self.markets),
            "capabilities": sorted(self.capabilities),
        }
