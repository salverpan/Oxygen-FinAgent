from __future__ import annotations

import concurrent.futures
import contextlib
import datetime
import json
import math
import os
import re
import sqlite3
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

from collections import OrderedDict

import providers as prov_mod
import unified_db as udb_mod
import news_attribution as attr_mod
from data_hub import (
    DataHub,
    DataProviderManager,
    HUB_BINDING_SCHEMAS,
    canonicalize,
    resample_bars_list,
    to_eastmoney_secid,
)

USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
EM_HEADERS = {"User-Agent": USER_AGENT, "Referer": "https://quote.eastmoney.com/"}

SCHEMA = """
CREATE TABLE IF NOT EXISTS kv_cache (
    cache_key TEXT PRIMARY KEY,
    payload TEXT NOT NULL,
    fetched_at INTEGER NOT NULL,
    ttl INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS watchlist (
    secid TEXT PRIMARY KEY,
    symbol TEXT NOT NULL,
    name TEXT NOT NULL,
    market_group TEXT DEFAULT 'custom',
    sort_order INTEGER DEFAULT 0,
    added_at INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS kline_drawings (
    secid TEXT NOT NULL,
    interval TEXT NOT NULL DEFAULT '1d',
    drawings_json TEXT NOT NULL DEFAULT '[]',
    updated_at INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (secid, interval)
);
"""

DEFAULT_WATCHLIST: list[dict] = [
    {"secid": "1.000001", "symbol": "000001.SH", "name": "上证指数", "market_group": "indices"},
    {"secid": "0.399300", "symbol": "399300.SZ", "name": "沪深300", "market_group": "indices"},
    {"secid": "100.HSI", "symbol": "HSI", "name": "恒生指数", "market_group": "indices"},
    {"secid": "100.SPX", "symbol": "SPX", "name": "标普500", "market_group": "indices"},
    {"secid": "100.NDX", "symbol": "NDX", "name": "纳斯达克", "market_group": "indices"},
    {"secid": "101.GC00Y", "symbol": "XAU", "name": "COMEX黄金", "market_group": "commodities"},
    {"secid": "112.B00Y", "symbol": "BRENT", "name": "布伦特原油", "market_group": "commodities"},
    {"secid": "133.USDCNH", "symbol": "USDCNH", "name": "USD/CNH", "market_group": "forex"},
    {"secid": "1.600519", "symbol": "600519.SH", "name": "贵州茅台", "market_group": "cn_logistics"},
    {"secid": "0.300750", "symbol": "300750.SZ", "name": "宁德时代", "market_group": "cn_logistics"},
    {"secid": "105.NVDA", "symbol": "NVDA", "name": "英伟达", "market_group": "us_hk"},
    {"secid": "116.00700", "symbol": "00700.HK", "name": "腾讯控股", "market_group": "us_hk"},
]

MARKET_PANELS: list[dict] = [
    {
        "id": "indices",
        "title": "INDICES",
        "items": [
            {"secid": "1.000001", "symbol": "000001.SH", "name": "上证指数"},
            {"secid": "0.399001", "symbol": "399001.SZ", "name": "深证成指"},
            {"secid": "0.399300", "symbol": "399300.SZ", "name": "沪深300"},
            {"secid": "0.399006", "symbol": "399006.SZ", "name": "创业板指"},
            {"secid": "100.HSI", "symbol": "HSI", "name": "恒生指数"},
            {"secid": "124.HSTECH", "symbol": "HSTECH", "name": "恒生科技"},
            {"secid": "100.SPX", "symbol": "SPX", "name": "标普500"},
            {"secid": "100.NDX", "symbol": "NDX", "name": "纳斯达克100"},
            {"secid": "100.DJIA", "symbol": "DJIA", "name": "道琼斯"},
            {"secid": "100.N225", "symbol": "N225", "name": "日经225"},
            {"secid": "100.FTSE", "symbol": "FTSE", "name": "英国富时100"},
            {"secid": "100.GDAXI", "symbol": "GDAXI", "name": "德国DAX30"},
        ],
    },
    {
        "id": "forex",
        "title": "FOREX",
        "items": [
            {"secid": "133.USDCNH", "symbol": "USD/CNH", "name": "美元/离岸人民币"},
            {"secid": "CBR.USDRUB", "symbol": "USD/RUB", "name": "美元/卢布 (CBR)"},
            {"secid": "CBR.CNYRUB", "symbol": "CNY/RUB", "name": "人民币/卢布 (CBR)"},
            {"secid": "CBR.EURRUB", "symbol": "EUR/RUB", "name": "欧元/卢布 (CBR)"},
            {"secid": "119.EURUSD", "symbol": "EUR/USD", "name": "欧元/美元"},
            {"secid": "119.USDJPY", "symbol": "USD/JPY", "name": "美元/日元"},
            {"secid": "119.GBPUSD", "symbol": "GBP/USD", "name": "英镑/美元"},
            {"secid": "100.UDI", "symbol": "DXY", "name": "美元指数"},
        ],
    },
    {
        "id": "commodities",
        "title": "COMMODITIES",
        "items": [
            {"secid": "101.GC00Y", "symbol": "GC", "name": "COMEX黄金"},
            {"secid": "101.SI00Y", "symbol": "SI", "name": "COMEX白银"},
            {"secid": "102.CL00Y", "symbol": "WTI", "name": "NYMEX原油"},
            {"secid": "112.B00Y", "symbol": "BRENT", "name": "布伦特原油"},
            {"secid": "101.HG00Y", "symbol": "HG", "name": "COMEX铜"},
            {"secid": "102.NG00Y", "symbol": "NG", "name": "天然气"},
        ],
    },
    {
        "id": "cn_logistics",
        "title": "A 股核心资产",
        "items": [
            {"secid": "1.600519", "symbol": "600519.SH", "name": "贵州茅台"},
            {"secid": "0.300750", "symbol": "300750.SZ", "name": "宁德时代"},
            {"secid": "1.601318", "symbol": "601318.SH", "name": "中国平安"},
            {"secid": "1.600036", "symbol": "600036.SH", "name": "招商银行"},
            {"secid": "0.002594", "symbol": "002594.SZ", "name": "比亚迪"},
            {"secid": "1.601899", "symbol": "601899.SH", "name": "紫金矿业"},
            {"secid": "1.601857", "symbol": "601857.SH", "name": "中国石油"},
            {"secid": "1.600900", "symbol": "600900.SH", "name": "长江电力"},
            {"secid": "0.002475", "symbol": "002475.SZ", "name": "立讯精密"},
        ],
    },
    {
        "id": "us_hk",
        "title": "US & HK EQUITIES",
        "items": [
            {"secid": "105.NVDA", "symbol": "NVDA", "name": "英伟达"},
            {"secid": "105.AAPL", "symbol": "AAPL", "name": "苹果"},
            {"secid": "105.MSFT", "symbol": "MSFT", "name": "微软"},
            {"secid": "105.AMZN", "symbol": "AMZN", "name": "亚马逊"},
            {"secid": "105.GOOGL", "symbol": "GOOGL", "name": "谷歌-A"},
            {"secid": "105.META", "symbol": "META", "name": "Meta"},
            {"secid": "105.TSLA", "symbol": "TSLA", "name": "特斯拉"},
            {"secid": "106.BABA", "symbol": "BABA", "name": "阿里巴巴"},
            {"secid": "116.00700", "symbol": "00700.HK", "name": "腾讯控股"},
            {"secid": "116.09988", "symbol": "09988.HK", "name": "阿里巴巴-W"},
            {"secid": "116.03690", "symbol": "03690.HK", "name": "美团-W"},
            {"secid": "116.00883", "symbol": "00883.HK", "name": "中国海洋石油"},
        ],
    },
    {
        "id": "etf_bonds",
        "title": "ETF & BONDS",
        "items": [
            {"secid": "107.SPY", "symbol": "SPY", "name": "标普500 ETF"},
            {"secid": "105.QQQ", "symbol": "QQQ", "name": "纳指100 ETF"},
            {"secid": "107.GLD", "symbol": "GLD", "name": "黄金 ETF"},
            {"secid": "105.TLT", "symbol": "TLT", "name": "20年美债 ETF"},
            {"secid": "1.510300", "symbol": "510300.SH", "name": "沪深300 ETF"},
            {"secid": "1.511090", "symbol": "511090.SH", "name": "30年国债 ETF"},
        ],
    },
    {
        "id": "crypto",
        "title": "CRYPTO",
        "items": [
            {"secid": "CG.bitcoin", "symbol": "BTC", "name": "Bitcoin"},
            {"secid": "CG.ethereum", "symbol": "ETH", "name": "Ethereum"},
            {"secid": "CG.solana", "symbol": "SOL", "name": "Solana"},
            {"secid": "CG.binancecoin", "symbol": "BNB", "name": "BNB"},
            {"secid": "CG.ripple", "symbol": "XRP", "name": "XRP"},
            {"secid": "CG.dogecoin", "symbol": "DOGE", "name": "Dogecoin"},
            {"secid": "CG.chainlink", "symbol": "LINK", "name": "Chainlink"},
            {"secid": "CG.cardano", "symbol": "ADA", "name": "Cardano"},
        ],
    },
]

DEFAULT_MARKET_LAYOUT: dict = {
    "version": 2,
    "cols": 24,
    "locked": False,
    "detailWidth": 380,
    "detailChartHeight": 280,
    "activeWorkspace": "mkt_overview",
    "workspaces": [
        {
            "id": "mkt_overview",
            "name": "多市场网格",
            "widgets": [
                {"id": "mw_indices", "type": "panel_indices", "title": "INDICES", "x": 0, "y": 0, "w": 8, "h": 12, "minW": 5, "minH": 6, "enabled": True, "config": {"panelId": "indices"}},
                {"id": "mw_cn_logistics", "type": "panel_cn_logistics", "title": "CN CORE EQUITIES", "x": 8, "y": 0, "w": 8, "h": 12, "minW": 5, "minH": 6, "enabled": True, "config": {"panelId": "cn_logistics"}},
                {"id": "mw_us_hk", "type": "panel_us_hk", "title": "US & HK EQUITIES", "x": 16, "y": 0, "w": 8, "h": 12, "minW": 5, "minH": 6, "enabled": True, "config": {"panelId": "us_hk"}},
                {"id": "mw_forex", "type": "panel_forex", "title": "FOREX", "x": 0, "y": 12, "w": 8, "h": 10, "minW": 5, "minH": 6, "enabled": True, "config": {"panelId": "forex"}},
                {"id": "mw_commodities", "type": "panel_commodities", "title": "COMMODITIES", "x": 8, "y": 12, "w": 8, "h": 10, "minW": 5, "minH": 6, "enabled": True, "config": {"panelId": "commodities"}},
                {"id": "mw_etf_bonds", "type": "panel_etf_bonds", "title": "ETF & BONDS", "x": 16, "y": 12, "w": 8, "h": 10, "minW": 5, "minH": 6, "enabled": True, "config": {"panelId": "etf_bonds"}},
                {"id": "mw_crypto", "type": "panel_crypto", "title": "CRYPTO", "x": 0, "y": 22, "w": 12, "h": 10, "minW": 5, "minH": 6, "enabled": True, "config": {"panelId": "crypto"}},
                {"id": "mw_heatmap", "type": "sector_heatmap", "title": "SECTOR HEATMAP", "x": 12, "y": 22, "w": 12, "h": 10, "minW": 6, "minH": 7, "enabled": True, "config": {}},
            ],
        },
        {
            "id": "mkt_heatmap",
            "name": "热力图与异动",
            "widgets": [
                {"id": "mw_hm_full", "type": "sector_heatmap", "title": "SECTOR HEATMAP", "x": 0, "y": 0, "w": 24, "h": 13, "minW": 6, "minH": 7, "enabled": True, "config": {}},
                {"id": "mw_mv_gain", "type": "movers_gainers", "title": "TOP GAINERS", "x": 0, "y": 13, "w": 8, "h": 11, "minW": 5, "minH": 6, "enabled": True, "config": {}},
                {"id": "mw_mv_lose", "type": "movers_losers", "title": "TOP LOSERS", "x": 8, "y": 13, "w": 8, "h": 11, "minW": 5, "minH": 6, "enabled": True, "config": {}},
                {"id": "mw_mv_act", "type": "movers_active", "title": "MOST ACTIVE", "x": 16, "y": 13, "w": 8, "h": 11, "minW": 5, "minH": 6, "enabled": True, "config": {}},
            ],
        },
        {
            "id": "mkt_kline_desk",
            "name": "K线研判台",
            "widgets": [
                {"id": "mw_kline_main", "type": "kline_main", "title": "K-LINE TERMINAL", "x": 0, "y": 0, "w": 16, "h": 14, "minW": 8, "minH": 8, "enabled": True, "config": {}},
                {"id": "mw_watchlist", "type": "watchlist", "title": "WATCHLIST", "x": 16, "y": 0, "w": 8, "h": 14, "minW": 5, "minH": 6, "enabled": True, "config": {}},
                {"id": "mw_cn_log_2", "type": "panel_cn_logistics", "title": "CN CORE EQUITIES", "x": 0, "y": 14, "w": 12, "h": 10, "minW": 5, "minH": 6, "enabled": True, "config": {"panelId": "cn_logistics"}},
                {"id": "mw_indices_2", "type": "panel_indices", "title": "INDICES", "x": 12, "y": 14, "w": 12, "h": 10, "minW": 5, "minH": 6, "enabled": True, "config": {"panelId": "indices"}},
            ],
        },
    ],
}


def migrate_market_layout(saved: dict | None) -> tuple[dict, bool]:
    import copy
    if not isinstance(saved, dict) or not saved.get("workspaces"):
        return copy.deepcopy(DEFAULT_MARKET_LAYOUT), False
    layout = copy.deepcopy(saved)
    changed = False
    if layout.get("version") != 2:
        layout["version"] = 2
        changed = True
    if layout.get("cols") != 24:
        layout["cols"] = 24
        changed = True
    if "locked" not in layout:
        layout["locked"] = False
        changed = True
    if "detailWidth" not in layout:
        layout["detailWidth"] = 380
        changed = True
    if "detailChartHeight" not in layout:
        layout["detailChartHeight"] = 280
        changed = True
    return layout, changed

RIBBON_SECIDS = [
    "1.000001",
    "0.399300",
    "100.HSI",
    "100.SPX",
    "100.NDX",
    "101.GC00Y",
    "112.B00Y",
    "133.USDCNH",
    "CBR.USDRUB",
    "CG.bitcoin",
]

COINGECKO_IDS = [
    "bitcoin",
    "ethereum",
    "solana",
    "binancecoin",
    "ripple",
    "dogecoin",
    "chainlink",
    "cardano",
]

TUSHARE_SECID_MAP: dict[str, tuple[str, str]] = {
    # A-share indices
    "1.000001": ("index_daily", "000001.SH"),
    "1.000300": ("index_daily", "000300.SH"),
    "0.399001": ("index_daily", "399001.SZ"),
    "0.399300": ("index_daily", "399300.SZ"),
    "0.399006": ("index_daily", "399006.SZ"),
    # Global indices
    "100.HSI": ("index_global", "HSI"),
    "124.HSTECH": ("index_global", "HKTECH"),
    "100.SPX": ("index_global", "SPX"),
    "100.NDX": ("fx_daily", "NAS100"),
    "100.DJIA": ("index_global", "DJI"),
    "100.N225": ("index_global", "N225"),
    "100.FTSE": ("index_global", "FTSE"),
    "100.GDAXI": ("index_global", "GDAXI"),
    # Forex (100.UDI left to EastMoney because FXCM USDOLLAR uses ~12970 scale)
    "133.USDCNH": ("fx_daily", "USDCNH.FXCM"),
    "119.EURUSD": ("fx_daily", "EURUSD.FXCM"),
    "119.USDJPY": ("fx_daily", "USDJPY.FXCM"),
    "119.GBPUSD": ("fx_daily", "GBPUSD.FXCM"),
    # Commodities via FXCM
    "101.GC00Y": ("fx_daily", "XAUUSD.FXCM"),
    "101.SI00Y": ("fx_daily", "XAGUSD.FXCM"),
    "102.CL00Y": ("fx_daily", "USOIL"),
    "112.B00Y": ("fx_daily", "UKOIL"),
    "101.HG00Y": ("fx_daily", "COPPER"),
    "102.NG00Y": ("fx_daily", "NGAS"),
}

YFINANCE_SECID_MAP: dict[str, str] = {
    # CN indices
    "1.000001": "000001.SS",
    "0.399001": "399001.SZ",
    "0.399300": "000300.SS",
    "0.399006": "399006.SZ",
    # Global indices
    "100.HSI": "^HSI",
    "124.HSTECH": "HSTECH.HK",
    "100.SPX": "^GSPC",
    "100.NDX": "^NDX",
    "100.DJIA": "^DJI",
    "100.N225": "^N225",
    "100.FTSE": "^FTSE",
    "100.GDAXI": "^GDAXI",
    # Forex
    "133.USDCNH": "CNH=F",
    "119.EURUSD": "EURUSD=X",
    "119.USDJPY": "JPY=X",
    "119.GBPUSD": "GBPUSD=X",
    "100.UDI": "DX-Y.NYB",
    "CBR.USDRUB": "RUB=X",
    # Commodities
    "101.GC00Y": "GC=F",
    "101.SI00Y": "SI=F",
    "102.CL00Y": "CL=F",
    "112.B00Y": "BZ=F",
    "101.HG00Y": "HG=F",
    "102.NG00Y": "NG=F",
    # Crypto
    "CG.bitcoin": "BTC-USD",
    "CG.ethereum": "ETH-USD",
    "CG.solana": "SOL-USD",
    "CG.binancecoin": "BNB-USD",
    "CG.ripple": "XRP-USD",
    "CG.dogecoin": "DOGE-USD",
    "CG.chainlink": "LINK-USD",
    "CG.cardano": "ADA-USD",
}


def _is_cn_secid(secid: str) -> bool:
    sid = (secid or "").strip()
    if "." not in sid:
        return False
    mkt, code = sid.split(".", 1)
    return mkt in ("0", "1") and code.isdigit()


def _resolve_yf_symbol(secid: str) -> str:
    sid = (secid or "").strip()
    if sid in YFINANCE_SECID_MAP:
        return YFINANCE_SECID_MAP[sid]
    if "." not in sid:
        return ""
    mkt, code = sid.split(".", 1)
    if mkt in ("105", "106", "107") and code:
        return code.upper()
    if mkt == "116" and code.isdigit():
        return f"{int(code):04d}.HK"
    if mkt == "1" and code.isdigit():
        return f"{code}.SS"
    if mkt == "0" and code.isdigit():
        return f"{code}.SZ"
    return ""


def _http_json_proxy(
    url: str,
    proxy_url: str = "",
    *,
    headers: dict | None = None,
    timeout: float = 8.0,
) -> dict | list:
    from data_hub.http_client import http_get_json
    px = "__direct__" if proxy_url == "__DIRECT__" else (proxy_url or "")
    hdrs = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    if headers:
        hdrs.update(headers)
    return http_get_json(url, headers=hdrs, timeout=timeout, proxy_url=px)

# Exact-secid macro keyword map: ONLY applied to indices / commodities / FX / crypto,
# never to individual stocks (fixes e.g. "000001" colliding between 上证指数 and 平安银行).
_MACRO_KEYWORDS_BY_SECID: dict[str, list[str]] = {
    "1.000001": ["A股", "沪指", "上证", "证监会", "降准", "降息", "央行", "财政", "GDP", "关税", "北向资金"],
    "0.399001": ["A股", "深成指", "深证", "证监会", "降准", "降息", "央行", "政策", "GDP", "关税"],
    "0.399300": ["A股", "沪深300", "证监会", "降准", "降息", "央行", "财政", "政策", "GDP", "关税"],
    "0.399006": ["A股", "创业板", "证监会", "降准", "央行", "政策", "GDP", "关税"],
    "100.HSI": ["港股", "恒生", "恒指", "南向资金", "腾讯", "阿里", "美团"],
    "124.HSTECH": ["港股", "恒生科技", "科技股", "腾讯", "阿里", "美团"],
    "100.SPX": ["美股", "标普", "S&P", "美联储", "FOMC", "非农", "CPI", "财报", "科技股"],
    "100.NDX": ["美股", "纳指", "纳斯达克", "美联储", "FOMC", "非农", "CPI", "财报", "科技股", "芯片"],
    "100.DJIA": ["美股", "道指", "道琼斯", "美联储", "FOMC", "CPI"],
    "100.N225": ["日经", "日股", "日本", "日本央行", "BOJ", "日元"],
    "100.FTSE": ["英国", "富时", "英股", "英国央行", "BOE"],
    "100.GDAXI": ["德国", "DAX", "欧股", "欧洲央行", "ECB"],
    "133.USDCNH": ["人民币", "离岸人民币", "汇率", "美元", "央行", "中间价"],
    "CBR.USDRUB": ["卢布", "俄罗斯", "俄央行", "制裁", "俄油"],
    "CBR.CNYRUB": ["卢布", "人民币", "俄罗斯", "俄央行"],
    "CBR.EURRUB": ["卢布", "欧元", "俄罗斯", "俄央行"],
    "119.EURUSD": ["欧元", "美元", "汇率", "欧洲央行", "ECB", "美联储"],
    "119.USDJPY": ["日元", "美元", "汇率", "日本央行", "BOJ", "美联储"],
    "119.GBPUSD": ["英镑", "美元", "汇率", "英国央行", "BOE", "美联储"],
    "100.UDI": ["美元指数", "美元", "美联储", "FOMC", "非农", "CPI"],
    "101.GC00Y": ["黄金", "金价", "Gold", "美联储", "FOMC", "实际利率", "避险", "央行购金"],
    "101.SI00Y": ["白银", "Silver", "黄金", "美联储"],
    "102.CL00Y": ["原油", "油价", "OPEC", "WTI", "EIA", "库存", "伊朗", "中东", "俄油"],
    "112.B00Y": ["原油", "油价", "OPEC", "Brent", "布伦特", "EIA", "伊朗", "中东"],
    "101.HG00Y": ["铜", "铜价", "Copper", "LME"],
    "102.NG00Y": ["天然气", "LNG", "Natural Gas", "EIA"],
    "CG.bitcoin": ["Bitcoin", "比特币", "加密", "Crypto", "ETF", "SEC"],
    "CG.ethereum": ["Ethereum", "以太坊", "加密", "Crypto", "ETF", "SEC"],
    "CG.solana": ["Solana", "加密", "Crypto", "ETF", "SEC"],
    "CG.binancecoin": ["BNB", "币安", "Binance", "加密", "Crypto"],
    "CG.ripple": ["XRP", "瑞波", "Ripple", "加密", "Crypto"],
    "CG.dogecoin": ["Dogecoin", "狗狗币", "加密", "Crypto"],
    "CG.chainlink": ["Chainlink", "加密", "Crypto"],
    "CG.cardano": ["Cardano", "ADA", "加密", "Crypto"],
    "107.SPY": ["美股", "标普", "S&P", "ETF", "美联储"],
    "105.QQQ": ["美股", "纳指", "纳斯达克", "ETF", "科技股", "美联储"],
    "107.GLD": ["黄金", "Gold", "ETF", "美联储"],
    "105.TLT": ["美债", "国债", "收益率", "美联储", "利率"],
    "1.510300": ["A股", "沪深300", "ETF", "证监会", "降准", "央行"],
    "1.511090": ["国债", "债市", "收益率", "央行", "降准", "降息"],
}
_MACRO_KEYWORDS_BY_SECID_LOWER = {k.lower(): v for k, v in _MACRO_KEYWORDS_BY_SECID.items()}

# Canonical macro asset bucket per exact secid (mirrors news.ASSET_BUCKETS; FX pairs encode BASE/QUOTE polarity).
_MACRO_BUCKET_BY_SECID: dict[str, str] = {
    "1.000001": "CN_EQ", "0.399001": "CN_EQ", "0.399300": "CN_EQ", "0.399006": "CN_EQ", "1.510300": "CN_EQ",
    "100.hsi": "HK_EQ", "124.hstech": "HK_EQ",
    "100.spx": "US_EQ", "100.ndx": "US_EQ", "100.djia": "US_EQ", "107.spy": "US_EQ", "105.qqq": "US_EQ",
    "100.n225": "JP_EQ",
    "100.ftse": "EU_EQ", "100.gdaxi": "EU_EQ",
    "100.udi": "USD",
    "133.usdcnh": "FX:USD/CNH",
    "cbr.usdrub": "FX:USD/RUB", "cbr.cnyrub": "FX:CNH/RUB", "cbr.eurrub": "FX:EUR/RUB",
    "119.eurusd": "FX:EUR/USD", "119.usdjpy": "FX:USD/JPY", "119.gbpusd": "FX:GBP/USD",
    "101.gc00y": "GOLD", "107.gld": "GOLD",
    "101.si00y": "SILVER",
    "102.cl00y": "OIL", "112.b00y": "OIL",
    "101.hg00y": "COPPER",
    "102.ng00y": "NATGAS",
    "105.tlt": "US_BOND", "1.511090": "CN_BOND",
    "cg.bitcoin": "CRYPTO", "cg.ethereum": "CRYPTO", "cg.solana": "CRYPTO",
    "cg.binancecoin": "CRYPTO", "cg.ripple": "CRYPTO", "cg.dogecoin": "CRYPTO",
    "cg.chainlink": "CRYPTO", "cg.cardano": "CRYPTO",
}

_IMPACT_WEIGHTS: dict[int, float] = {0: 0.2, 1: 0.25, 2: 0.5, 3: 1.0, 4: 2.5, 5: 5.0}
_TIER_WEIGHTS: dict[int, float] = {1: 1.0, 2: 0.8, 3: 0.6}
_HORIZON_HOURS_BY_EVENT: dict[str, int] = {
    "geopolitics": 180,
    "central_bank": 240,
    "tariffs": 192,
    "sanctions": 192,
    "earnings": 96,
    "guidance": 96,
    "ma": 96,
    "regulation": 96,
    "capital": 72,
    "product": 72,
    "partnership": 72,
    "management": 72,
    "legal": 72,
    "macro": 36,
    "rating": 24,
    "accident": 24,
    "other": 24,
}

_RE_DEESCALATE = re.compile(
    r"(?:停火|和谈|和平协议|达成协议|局势缓和|撤军|恢复通航|解除封锁|ceasefire|truce|peace\s+deal|de-?escalat|reopen\s+strait)",
    re.IGNORECASE,
)

_RE_REVERSAL_HINT = re.compile(
    r"(?:停火|和谈|和平协议|恢复通航|解除封锁|解除制裁|撤销关税|关税豁免|意外降息|意外加息|转鸽|转鹰|突然|逆转|由盈转亏|大幅下修|大幅上调|"
    r"ceasefire|truce|peace\s+deal|reopen\s+strait|lift\s+sanctions?|tariff\s+exempt|unexpected(?:ly)?|pivot|reversal)",
    re.IGNORECASE,
)

# Economic-mechanism fallback patterns for historical macro items without LLM `asset_impacts_json`.
_MACRO_MECH_RULES: dict[str, tuple[re.Pattern, re.Pattern]] = {
    "OIL": (
        re.compile(
            r"(?:触雷|遇袭|袭击|爆炸|封锁|停航|断供|减产|限产|制裁|伊朗战争|中东战争|空袭|导弹|霍尔木兹|红海|"
            r"油轮.{0,12}(?:袭|雷|炸|扣|火|沉)|失去.{0,12}石油.{0,6}掌控|库存.{0,8}(?:下降|骤降|减少|低于预期)|"
            r"油价.{0,6}(?:大涨|暴涨|飙升|拉升|走强|涨超)|"
            r"supply\s+disruption|naval\s+mines?|tanker.{0,20}(?:hit|mine|attack|seiz|fire)|blockade|"
            r"output\s+cut|production\s+cut|inventory\s+draw|iran\s+war|loses\s+its\s+grip\s+on\s+oil|"
            r"oil.{0,16}(?:surges?|jumps?|rallies|spikes?))",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:增产|扩产|恢复出口|复产|库存.{0,8}(?:大增|飙升|累库|高于预期|超预期)|供应过剩|需求疲软|需求放缓|"
            r"油价.{0,6}(?:大跌|暴跌|重挫|跳水|跌超)|"
            r"output\s+hike|increase\s+output|raise\s+output|boost\s+production|oversupply|glut|"
            r"inventory\s+build|demand\s+slump|oil.{0,16}(?:plunges?|tumbles?|slumps?|drops?))",
            re.IGNORECASE,
        ),
    ),
    "NATGAS": (
        re.compile(
            r"(?:断供|停气|停产|封锁|袭击|爆炸|寒潮|库存.{0,8}(?:下降|骤降|减少)|大涨|暴涨|飙升|"
            r"supply\s+disruption|pipeline.{0,16}(?:attack|outage|halt)|storage\s+draw|surges?|spikes?)",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:复产|增产|暖冬|库存.{0,8}(?:大增|累库|超预期)|需求疲软|大跌|暴跌|重挫|"
            r"oversupply|storage\s+build|mild\s+weather|plunges?|slumps?)",
            re.IGNORECASE,
        ),
    ),
    "GOLD": (
        re.compile(
            r"(?:战争|空袭|袭击|触雷|导弹|冲突升级|避险|降息|鸽派|宽松|央行购金|增持黄金|滞胀|"
            r"金价.{0,6}(?:大涨|暴涨|飙升|创新高|拉升)|"
            r"safe[- ]?haven|rate\s+cut|dovish|central\s+bank.{0,16}gold|iran\s+war|missile|naval\s+mines?|"
            r"gold.{0,16}(?:surges?|rallies|record\s+high))",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:加息|鹰派|缩表|实际利率.{0,8}(?:飙升|上升|走高)|金价.{0,6}(?:大跌|暴跌|重挫|跳水)|"
            r"rate\s+hike|hawkish|higher\s+for\s+longer|gold.{0,16}(?:plunges?|tumbles?|slumps?))",
            re.IGNORECASE,
        ),
    ),
    "SILVER": (
        re.compile(
            r"(?:避险|降息|鸽派|宽松|战争|冲突升级|白银.{0,6}(?:大涨|暴涨|飙升)|safe[- ]?haven|rate\s+cut|dovish|surges?|rallies)",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:加息|鹰派|缩表|衰退|白银.{0,6}(?:大跌|暴跌|重挫)|rate\s+hike|hawkish|recession|plunges?|tumbles?)",
            re.IGNORECASE,
        ),
    ),
    "COPPER": (
        re.compile(
            r"(?:刺激|降准|降息|复苏|超预期|矿山罢工|停产|供应短缺|铜价.{0,6}(?:大涨|暴涨|飙升)|"
            r"stimulus|rate\s+cut|mine\s+strike|supply\s+deficit|surges?|rallies)",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:衰退|关税|需求疲软|累库|库存大增|铜价.{0,6}(?:大跌|暴跌|重挫)|"
            r"recession|tariff|demand\s+slump|inventory\s+build|plunges?|tumbles?)",
            re.IGNORECASE,
        ),
    ),
    "US_BOND": (
        re.compile(
            r"(?:降息|鸽派|宽松|避险|买债|收益率.{0,8}(?:下行|下跌|回落|走低)|"
            r"rate\s+cut|dovish|safe[- ]?haven|yields?\s+(?:fall|drop|slip|slide))",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:加息|鹰派|缩表|通胀.{0,8}(?:超预期|反弹|升温|顽固)|收益率.{0,8}(?:飙升|跳升|大涨|走高)|"
            r"rate\s+hike|hawkish|hot\s+(?:cpi|inflation)|yields?\s+(?:surge|jump|rise|climb))",
            re.IGNORECASE,
        ),
    ),
    "CN_BOND": (
        re.compile(
            r"(?:降息|降准|宽松|鸽派|MLF.{0,6}下调|LPR.{0,6}下调|收益率.{0,8}(?:下行|下跌|走低)|rate\s+cut|rrr\s+cut)",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:加息|收紧|鹰派|通胀.{0,8}(?:超预期|升温)|收益率.{0,8}(?:飙升|跳升|走高)|rate\s+hike|tightening)",
            re.IGNORECASE,
        ),
    ),
    "USD": (
        re.compile(
            r"(?:美联储.{0,12}(?:加息|鹰派|维持高利率|推迟降息)|非农.{0,8}超预期|通胀.{0,8}(?:超预期|反弹)|"
            r"美元.{0,6}(?:走强|飙升|大涨)|fed.{0,16}(?:hike|hawkish)|hot\s+(?:cpi|payroll)|dollar\s+(?:surges?|rallies))",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:美联储.{0,12}(?:降息|鸽派|宽松)|非农.{0,8}不及预期|美元.{0,6}(?:走弱|大跌|暴跌|承压)|"
            r"fed.{0,16}(?:cut|dovish)|weak\s+payroll|dollar\s+(?:falls?|drops?|slumps?))",
            re.IGNORECASE,
        ),
    ),
    "CNH": (
        re.compile(
            r"(?:人民币.{0,6}(?:升值|走强|大涨|拉升)|中间价.{0,8}调升|外汇.{0,6}干预支撑|yuan\s+(?:rallies|strengthens))",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:人民币.{0,6}(?:贬值|走弱|大跌|承压)|关税.{0,10}中国|降息|降准|yuan\s+(?:falls?|weakens)|china\s+tariff)",
            re.IGNORECASE,
        ),
    ),
    "EUR": (
        re.compile(r"(?:欧央行|欧洲央行|ECB).{0,12}(?:加息|鹰派|hike|hawkish)|欧元.{0,6}(?:走强|大涨)", re.IGNORECASE),
        re.compile(r"(?:欧央行|欧洲央行|ECB).{0,12}(?:降息|鸽派|cut|dovish)|欧元.{0,6}(?:走弱|大跌)", re.IGNORECASE),
    ),
    "JPY": (
        re.compile(r"(?:日本央行|日央行|BOJ).{0,12}(?:加息|鹰派|收紧|hike|hawkish)|日元.{0,6}(?:升值|走强|大涨)|外汇干预", re.IGNORECASE),
        re.compile(r"(?:日本央行|日央行|BOJ).{0,12}(?:鸽派|宽松|维持超低|dovish)|日元.{0,6}(?:贬值|走弱|大跌)", re.IGNORECASE),
    ),
    "GBP": (
        re.compile(r"(?:英国央行|BOE).{0,12}(?:加息|鹰派|hike|hawkish)|英镑.{0,6}(?:走强|大涨)", re.IGNORECASE),
        re.compile(r"(?:英国央行|BOE).{0,12}(?:降息|鸽派|cut|dovish)|英镑.{0,6}(?:走弱|大跌)", re.IGNORECASE),
    ),
    "RUB": (
        re.compile(r"(?:俄央行.{0,12}(?:加息|鹰派)|卢布.{0,6}(?:升值|走强|大涨))", re.IGNORECASE),
        re.compile(r"(?:制裁.{0,12}俄|俄央行.{0,12}(?:降息|鸽派)|卢布.{0,6}(?:贬值|走弱|大跌)|sanction.{0,16}russia)", re.IGNORECASE),
    ),
    "US_EQ": (
        re.compile(
            r"(?:降息|鸽派|宽松|超预期|回购|美股.{0,6}(?:大涨|暴涨|飙升|收涨|创新高)|"
            r"rate\s+cut|dovish|beats?\s+estimates|buyback|s&p.{0,12}(?:rallies|surges?|record))",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:关税|制裁|加息|鹰派|战争升级|触雷|导弹|衰退|违约|美股.{0,6}(?:大跌|暴跌|重挫|跳水)|"
            r"tariff|rate\s+hike|hawkish|recession|sell[- ]?off|plunges?|tumbles?)",
            re.IGNORECASE,
        ),
    ),
    "CN_EQ": (
        re.compile(
            r"(?:降准|降息|刺激|稳增长|利好|回购|增持|北向.{0,6}净流入|A股.{0,6}(?:大涨|拉升|走强|翻红)|"
            r"stimulus|rrr\s+cut|rate\s+cut|buyback)",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:关税|制裁|战争升级|北向.{0,6}净流出|A股.{0,6}(?:大跌|暴跌|重挫|跳水)|衰退|"
            r"tariff|sanction|recession|sell[- ]?off|plunges?)",
            re.IGNORECASE,
        ),
    ),
    "HK_EQ": (
        re.compile(
            r"(?:降准|降息|刺激|南向.{0,6}净流入|回购|超预期|港股.{0,6}(?:大涨|飙升|拉升)|stimulus|rate\s+cut|buyback)",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:关税|制裁|加息|南向.{0,6}净流出|港股.{0,6}(?:大跌|暴跌|重挫)|tariff|sanction|rate\s+hike|sell[- ]?off)",
            re.IGNORECASE,
        ),
    ),
    "EU_EQ": (
        re.compile(r"(?:降息|鸽派|刺激|超预期|欧股.{0,6}(?:大涨|走强)|rate\s+cut|stimulus|rallies)", re.IGNORECASE),
        re.compile(r"(?:关税|制裁|加息|战争|衰退|欧股.{0,6}(?:大跌|重挫)|tariff|sanction|recession|sell[- ]?off)", re.IGNORECASE),
    ),
    "JP_EQ": (
        re.compile(r"(?:宽松|刺激|超预期|日股.{0,6}(?:大涨|飙升|创新高)|stimulus|rallies)", re.IGNORECASE),
        re.compile(r"(?:日本央行.{0,10}加息|关税|衰退|日股.{0,6}(?:大跌|暴跌|重挫)|boj.{0,10}hike|tariff|sell[- ]?off)", re.IGNORECASE),
    ),
    "CRYPTO": (
        re.compile(
            r"(?:ETF.{0,10}(?:批|通过|净流入|流入)|降息|宽松|增持|比特币.{0,6}(?:大涨|暴涨|飙升|突破)|"
            r"etf.{0,14}(?:approv|inflow)|rate\s+cut|surges?|rallies)",
            re.IGNORECASE,
        ),
        re.compile(
            r"(?:SEC.{0,10}(?:起诉|罚|禁|拒)|黑客|被盗|挤兑|加息|鹰派|比特币.{0,6}(?:大跌|暴跌|重挫|跳水)|"
            r"sec.{0,14}(?:sue|charge|reject)|hack|exploit|rate\s+hike|crashes?|plunges?)",
            re.IGNORECASE,
        ),
    ),
}


def _parse_asset_impacts(raw) -> dict[str, str]:
    if isinstance(raw, dict):
        d = raw
    elif isinstance(raw, str) and raw.strip().startswith("{"):
        try:
            d = json.loads(raw)
        except Exception:
            return {}
    else:
        return {}
    out: dict[str, str] = {}
    for k, v in d.items():
        ku = str(k or "").strip().upper()
        vl = str(v or "").strip().lower()
        if not ku:
            continue
        if vl in ("+", "b", "bullish", "up", "1"):
            out[ku] = "bullish"
        elif vl in ("-", "s", "bearish", "down", "-1"):
            out[ku] = "bearish"
    return out


def _dir_sign(sent: str) -> int:
    if sent == "bullish":
        return 1
    if sent == "bearish":
        return -1
    return 0


def _infer_single_bucket_mech(bucket: str, text: str) -> int:
    """Return +1 (bullish), -1 (bearish), or 0 (neutral/mixed) from economic-mechanism rules."""
    rules = _MACRO_MECH_RULES.get(bucket)
    if not rules:
        return 0
    re_bull, re_bear = rules
    deesc = bool(_RE_DEESCALATE.search(text))
    # Explicit ceasefire / de-escalation flips conflict-driven commodities & equities cleanly
    if deesc:
        if bucket in ("OIL", "NATGAS", "GOLD", "SILVER"):
            return -1
        if bucket in ("US_EQ", "CN_EQ", "HK_EQ", "EU_EQ", "JP_EQ"):
            return 1
    has_b = bool(re_bull.search(text))
    has_s = bool(re_bear.search(text))
    if has_b and not has_s:
        return 1
    if has_s and not has_b:
        return -1
    return 0


def _resolve_macro_asset_sentiment(
    secid: str,
    it: dict,
) -> tuple[str, str]:
    """Resolve asset-specific sentiment for a macro chart symbol.

    Returns (sentiment, source) where source is one of:
      'asset_llm' | 'mechanism' | 'legacy_tone' | 'neutral_guard'
    """
    bucket = _MACRO_BUCKET_BY_SECID.get(str(secid or "").strip().lower(), "")
    af = _parse_asset_impacts(it.get("asset_impacts_json"))
    raw_sent = str(it.get("sentiment") or "neutral").strip().lower()
    if raw_sent not in ("bullish", "bearish"):
        raw_sent = "neutral"

    # 1) Primary: explicit LLM per-asset direction (`af`)
    if bucket and af:
        if bucket.startswith("FX:"):
            base_c, quote_c = bucket[3:].split("/", 1)
            net = _dir_sign(af.get(base_c, "")) - _dir_sign(af.get(quote_c, ""))
            if net > 0:
                return "bullish", "asset_llm"
            if net < 0:
                return "bearish", "asset_llm"
        elif bucket in af:
            return af[bucket], "asset_llm"

    # 2) Secondary: economic-mechanism inference (fixes legacy 90k historical rows immediately)
    text = f"{it.get('title_zh') or ''} {it.get('title_orig') or ''}"
    if bucket:
        if bucket.startswith("FX:"):
            base_c, quote_c = bucket[3:].split("/", 1)
            net = _infer_single_bucket_mech(base_c, text) - _infer_single_bucket_mech(quote_c, text)
            if net > 0:
                return "bullish", "mechanism"
            if net < 0:
                return "bearish", "mechanism"
        else:
            mech = _infer_single_bucket_mech(bucket, text)
            if mech > 0:
                return "bullish", "mechanism"
            if mech < 0:
                return "bearish", "mechanism"

    # 3) Neutral guard: never leak biased legacy moral-tone 'bearish' onto commodities/FX/bonds or geopolitics
    et = str(it.get("event_type") or "").strip().lower()
    cl = int(it.get("conflict_level") if it.get("conflict_level") is not None else -1)
    if bucket in ("OIL", "NATGAS", "GOLD", "SILVER", "COPPER", "US_BOND", "CN_BOND", "USD") or bucket.startswith("FX:"):
        return "neutral", "neutral_guard"
    if et in ("geopolitics", "accident", "sanctions", "tariffs", "macro", "central_bank") or cl >= 2:
        return "neutral", "neutral_guard"
    if raw_sent != "neutral":
        return raw_sent, "legacy_tone"
    return "neutral", "neutral_guard"

# Strong company-entity aliases for auto-linking secid -> news entity.
_SECID_ENTITY_ALIASES: dict[str, tuple[str, list[str]]] = {
    "1.600519": ("Kweichow Moutai", ["贵州茅台", "茅台", "Moutai", "Kweichow Moutai"]),
    "0.300750": ("CATL", ["宁德时代", "CATL"]),
    "1.601318": ("Ping An", ["中国平安", "Ping An"]),
    "1.600036": ("China Merchants Bank", ["招商银行", "招行", "China Merchants Bank", "CMB"]),
    "0.002594": ("BYD", ["比亚迪", "BYD"]),
    "1.601899": ("Zijin Mining", ["紫金矿业", "Zijin Mining"]),
    "1.601857": ("PetroChina", ["中国石油", "中石油", "PetroChina"]),
    "1.600900": ("China Yangtze Power", ["长江电力", "China Yangtze Power"]),
    "0.002475": ("Luxshare Precision", ["立讯精密", "Luxshare"]),
    "105.NVDA": ("NVIDIA", ["英伟达", "NVIDIA", "Nvidia Corp.", "NVDA"]),
    "105.AAPL": ("Apple", ["苹果", "苹果公司", "Apple", "AAPL"]),
    "105.MSFT": ("Microsoft", ["微软", "Microsoft", "MSFT"]),
    "105.AMZN": ("Amazon", ["亚马逊", "Amazon", "AMZN"]),
    "105.GOOGL": ("Alphabet", ["谷歌", "Alphabet", "Google", "GOOGL"]),
    "105.META": ("Meta Platforms", ["Meta", "Facebook", "Meta Platforms"]),
    "105.TSLA": ("Tesla", ["特斯拉", "Tesla", "TSLA"]),
    "106.BABA": ("Alibaba", ["阿里巴巴", "阿里", "Alibaba", "BABA"]),
    "116.00700": ("Tencent", ["腾讯控股", "腾讯", "Tencent"]),
    "116.09988": ("Alibaba", ["阿里巴巴", "阿里", "Alibaba"]),
    "116.03690": ("Meituan", ["美团", "美团-W", "Meituan"]),
    "116.00883": ("CNOOC", ["中国海洋石油", "中海油", "CNOOC"]),
}

_NEWS_MARKER_ROWS_CACHE: dict[tuple, tuple[float, list[dict]]] = {}
_NEWS_MARKER_CACHE_LOCK = threading.Lock()
_EVENT_CAL_CACHE_LOCK = threading.Lock()


def _num(val, default: float | None = None) -> float | None:
    if val is None or val == "" or val == "-":
        return default
    try:
        return float(val)
    except (TypeError, ValueError):
        return default


def _http_json(
    url: str,
    *,
    headers: dict | None = None,
    post_json: dict | None = None,
    timeout: float = 10.0,
) -> dict | list:
    from data_hub.http_client import http_get_json, http_post_json
    hdrs = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    if headers:
        hdrs.update(headers)
    if post_json is not None:
        return http_post_json(url, post_json, headers=hdrs, timeout=timeout)
    return http_get_json(url, headers=hdrs, timeout=timeout)


def _calc_indicators(bars: list[dict]) -> dict:
    closes = [b["close"] for b in bars]
    times = [b["time"] for b in bars]
    n = len(closes)

    def _ma(period: int) -> list[dict]:
        out: list[dict] = []
        if n < period:
            return out
        win_sum = sum(closes[: period - 1])
        for i in range(period - 1, n):
            win_sum += closes[i]
            out.append({"time": times[i], "value": round(win_sum / period, 4)})
            win_sum -= closes[i - period + 1]
        return out

    rsi14: list[dict] = []
    period = 14
    if n > period:
        gains = [max(0.0, closes[i] - closes[i - 1]) for i in range(1, period + 1)]
        losses = [max(0.0, closes[i - 1] - closes[i]) for i in range(1, period + 1)]
        avg_g = sum(gains) / period
        avg_l = sum(losses) / period
        for i in range(period, n):
            if i > period:
                diff = closes[i] - closes[i - 1]
                avg_g = (avg_g * (period - 1) + max(0.0, diff)) / period
                avg_l = (avg_l * (period - 1) + max(0.0, -diff)) / period
            rs = avg_g / avg_l if avg_l > 1e-12 else 100.0
            val = 100.0 - (100.0 / (1.0 + rs)) if avg_l > 1e-12 else 100.0
            rsi14.append({"time": times[i], "value": round(val, 2)})

    macd_list: list[dict] = []
    if n >= 2:
        k12 = 2.0 / 13.0
        k26 = 2.0 / 27.0
        k9 = 2.0 / 10.0
        ema12 = closes[0]
        ema26 = closes[0]
        dea = 0.0
        for i in range(n):
            c = closes[i]
            ema12 = c * k12 + ema12 * (1.0 - k12)
            ema26 = c * k26 + ema26 * (1.0 - k26)
            dif = ema12 - ema26
            dea = dif * k9 + dea * (1.0 - k9)
            hist = (dif - dea) * 2.0
            if i >= 25:
                macd_list.append({
                    "time": times[i],
                    "dif": round(dif, 4),
                    "dea": round(dea, 4),
                    "hist": round(hist, 4),
                })

    boll_list: list[dict] = []
    if n >= 20:
        for i in range(19, n):
            win = closes[i - 19 : i + 1]
            mid = sum(win) / 20.0
            var = sum((x - mid) ** 2 for x in win) / 20.0
            sd = var ** 0.5
            up = mid + 2.0 * sd
            dn = mid - 2.0 * sd
            bw = ((up - dn) / mid * 100.0) if abs(mid) > 1e-12 else 0.0
            boll_list.append({
                "time": times[i],
                "mid": round(mid, 4),
                "upper": round(up, 4),
                "lower": round(dn, 4),
                "bw": round(bw, 3),
            })

    return {
        "ma5": _ma(5),
        "ma20": _ma(20),
        "ma60": _ma(60),
        "ma120": _ma(120),
        "ma250": _ma(250),
        "rsi14": rsi14,
        "macd": macd_list,
        "boll": boll_list,
    }


_PINYIN_VOL_UNIT = {
    "eastmoney": "lot", "tencent": "lot", "ext:tushare": "lot",
    "sina": "share", "yahoo": "share", "baostock": "share", "pytdx": "share",
    "stooq": "share", "nasdaq": "share",
    "coingecko": "unit", "binance": "unit", "okx": "unit", "cbr": "unit",
}


def _kline_volume_unit(source: str, secid: str) -> str:
    base = str(source or "").split("+")[-1].strip().lower()
    if base in _PINYIN_VOL_UNIT:
        return _PINYIN_VOL_UNIT[base]
    return "share" if secid else "share"


def _kline_last_bar_closed(last_time: str) -> bool:
    """Conservative closure flag: only bars dated before today are confirmed closed."""
    s = str(last_time or "").strip()[:10]
    if not s:
        return False
    try:
        d = datetime.date.fromisoformat(s)
    except ValueError:
        return False
    return d < datetime.date.today()


def _kline_gap_quality(bars: list[dict], iv: str) -> tuple[list[dict], int, str]:
    if iv not in ("1d", "1w", "1M") or len(bars) < 2:
        return [], 0, "not_checked_intraday" if iv not in ("1d", "1w", "1M") else "insufficient_bars"
    dates: list[datetime.date] = []
    for b in bars:
        s = str(b.get("time") or "")[:10]
        try:
            dates.append(datetime.date.fromisoformat(s))
        except ValueError:
            continue
    dates = sorted(set(dates))
    gaps: list[dict] = []
    missing_est = 0
    for a, c in zip(dates, dates[1:]):
        delta = (c - a).days
        if delta <= 1:
            continue
        # Count weekdays strictly between the two bars as a missing-bar heuristic
        expected = 0
        if iv in ("1d", "1w", "1M"):
            cur = a + datetime.timedelta(days=1)
            while cur < c:
                if cur.weekday() < 5:
                    expected += 1
                cur += datetime.timedelta(days=1)
        if iv == "1d" and expected > 0:
            gaps.append({"from": a.isoformat(), "to": c.isoformat(), "missing_bars_est": expected})
            missing_est += expected
        elif iv in ("1w", "1M") and delta > (10 if iv == "1w" else 45):
            gaps.append({"from": a.isoformat(), "to": c.isoformat(), "missing_bars_est": max(1, expected)})
            missing_est += max(1, expected)
    return gaps[:50], missing_est, "weekday_heuristic"


def _enrich_kline_quality(data: dict, requested_adj: str = "qfq") -> dict:
    if not isinstance(data, dict):
        return data
    bars = data.get("bars") or []
    iv = str(data.get("interval") or "1d").strip()
    src = str(data.get("source") or "")
    adj_actual = str(data.get("adj_actual") or requested_adj or "qfq")
    adj_method = str(data.get("adj_method") or "")
    applicable = adj_actual not in ("n/a", "not_applicable", "")
    if not applicable and not adj_method:
        adj_method = "not_applicable"
    secid = str(data.get("secid") or "")
    unit = _kline_volume_unit(src, secid)
    last_time = str(bars[-1].get("time") or "") if bars else ""
    last_closed = _kline_last_bar_closed(last_time) if bars else False
    gaps, missing_est, gap_policy = _kline_gap_quality(bars, iv)
    attempts = data.get("provider_attempts") if isinstance(data.get("provider_attempts"), list) else []
    sources = [p for p in src.split("+") if p]
    dq = {
        "source": src,
        "sources": sources,
        "provider_attempts": attempts,
        "fallback_used": bool(data.get("fallback_used")) or (len(attempts) > 1 and any(not a.get("ok") for a in attempts[:-1])),
        "bar_count": len(bars),
        "first_bar_time": str(bars[0].get("time") or "") if bars else "",
        "last_bar_time": last_time,
        "gaps": gaps,
        "gap_count": len(gaps),
        "missing_bars_est": missing_est,
        "gap_policy": gap_policy,
        "adjustment": {
            "requested": requested_adj,
            "actual": adj_actual,
            "method": adj_method,
            "applicable": applicable,
        },
        "volume_unit": unit,
        "volume_scale_to_share": 100 if unit == "lot" else 1,
        "last_bar_closed": last_closed,
        "last_bar_status": "confirmed_closed" if last_closed else "forming_or_unconfirmed",
        "as_of": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
    }
    data["data_quality"] = dq
    data["volume_unit"] = unit
    data["adj_applicable"] = applicable
    data["last_bar_closed"] = last_closed
    if not applicable:
        data["adj"] = "none"
    elif adj_actual in ("qfq", "hfq", "none"):
        data["adj"] = adj_actual
    else:
        data["adj"] = requested_adj
    return data


def _resample_bars(bars: list[dict], iv: str) -> list[dict]:
    if iv not in ("1w", "1M") or not bars:
        return bars
    buckets: dict[str, dict] = {}
    order: list[str] = []
    for b in bars:
        t = str(b["time"])[:10]
        try:
            dt = datetime.date.fromisoformat(t)
        except ValueError:
            continue
        if iv == "1w":
            iso = dt.isocalendar()
            bkey = f"{iso[0]}-W{iso[1]:02d}"
        else:
            bkey = t[:7]
        cur = buckets.get(bkey)
        if cur is None:
            buckets[bkey] = {
                "time": t,
                "open": b["open"],
                "high": b["high"],
                "low": b["low"],
                "close": b["close"],
                "volume": float(b.get("volume") or 0.0),
            }
            order.append(bkey)
        else:
            cur["time"] = t
            cur["high"] = max(cur["high"], b["high"])
            cur["low"] = min(cur["low"], b["low"])
            cur["close"] = b["close"]
            cur["volume"] += float(b.get("volume") or 0.0)
    return [buckets[k] for k in order]


def _symbol_keywords(secid: str, name: str = "") -> list[str]:
    """Exact-secid macro keywords (indices/commodities/FX/crypto only). No fuzzy matching."""
    return list(_MACRO_KEYWORDS_BY_SECID_LOWER.get(str(secid or "").strip().lower(), []))


def _compile_kw_matcher(kw: str):
    """Return (plain_lower, compiled_regex_for_ascii_or_None). ASCII tokens use word boundaries."""
    k = str(kw or "").strip()
    if not k:
        return "", None
    if all(ord(c) < 128 for c in k):
        return k.lower(), re.compile(r"(?<![A-Za-z0-9])" + re.escape(k) + r"(?![A-Za-z0-9])", re.IGNORECASE)
    return k.lower(), None


def _kw_hit_count(kw_list: list[str], text: str) -> int:
    hits = 0
    for kw in kw_list:
        low, rx = _compile_kw_matcher(kw)
        if not low:
            continue
        if rx is not None:
            if rx.search(text):
                hits += 1
        elif low in text.lower():
            hits += 1
    return hits


def _resolve_tushare_target(secid: str) -> tuple[str, str] | None:
    sid = (secid or "").strip()
    if sid in TUSHARE_SECID_MAP:
        return TUSHARE_SECID_MAP[sid]
    if "." not in sid:
        return None
    mkt, code = sid.split(".", 1)
    if mkt == "116" and code.isdigit():
        return ("hk_daily", f"{code.zfill(5)}.HK")
    if mkt in ("0", "1") and code.isdigit():
        suf = "SH" if mkt == "1" else "SZ"
        if (mkt == "1" and code.startswith(("51", "56", "58"))) or (mkt == "0" and code.startswith("15")):
            return ("fund_daily", f"{code}.{suf}")
        return ("daily", f"{code}.{suf}")
    return None


def _iso_date(td: str) -> str:
    s = str(td or "").strip()
    if len(s) == 8 and s.isdigit():
        return f"{s[:4]}-{s[4:6]}-{s[6:8]}"
    return s[:10]


class MarketStore:
    def __init__(self, db_path: str):
        self.db_path = db_path
        os.makedirs(os.path.dirname(db_path) or ".", exist_ok=True)
        self._lock = threading.Lock()
        self._l1_lock = threading.Lock()
        self._l1_cache: OrderedDict[str, tuple[int, int, object]] = OrderedDict()
        self._l1_max = 128
        with self.con() as c:
            c.executescript(SCHEMA)
            cnt = c.execute("SELECT COUNT(*) FROM watchlist").fetchone()[0]
            if cnt == 0:
                now = int(time.time())
                for idx, item in enumerate(DEFAULT_WATCHLIST):
                    c.execute(
                        """INSERT OR IGNORE INTO watchlist (secid, symbol, name, market_group, sort_order, added_at)
                           VALUES (?, ?, ?, ?, ?, ?)""",
                        (item["secid"], item["symbol"], item["name"], item["market_group"], idx, now),
                    )

    @contextlib.contextmanager
    def con(self):
        with udb_mod.borrow(self.db_path, readonly=False) as c:
            yield c

    def save_quotes(self, qmap: dict[str, dict], panel_lookup: dict[str, str] | None = None) -> None:
        if not qmap:
            return
        now = int(time.time())
        pl = panel_lookup or {}
        rows = []
        for sid, q in qmap.items():
            if not sid or not isinstance(q, dict) or q.get("price") is None:
                continue
            rows.append((
                str(sid),
                str(q.get("symbol") or sid),
                str(q.get("name") or sid),
                str(pl.get(sid) or ""),
                _num(q.get("price")),
                _num(q.get("chg"), 0.0) or 0.0,
                _num(q.get("pct"), 0.0) or 0.0,
                _num(q.get("open")),
                _num(q.get("high")),
                _num(q.get("low")),
                _num(q.get("prev_close")),
                _num(q.get("volume"), 0.0) or 0.0,
                _num(q.get("amount"), 0.0) or 0.0,
                str(q.get("source") or ""),
                str(q.get("time") or ""),
                now,
            ))
        if not rows:
            return
        try:
            with self._lock, self.con() as c:
                c.executemany(
                    """INSERT OR REPLACE INTO market_quotes
                       (secid, symbol, name, panel_id, price, chg, pct, open, high, low, prev_close,
                        volume, amount, source, quote_time, updated_at)
                       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                    rows,
                )
        except Exception:
            pass

    def save_bars(self, secid: str, symbol: str, name: str, market: str, interval: str, bars: list[dict], source: str = "") -> None:
        if not bars or not symbol:
            return
        now = int(time.time())
        rows = []
        prev_c = None
        for b in bars:
            dt = str(b.get("time") or "")[:10]
            cl = _num(b.get("close"))
            if not dt or cl is None:
                continue
            pct = round((cl / prev_c - 1.0) * 100.0, 4) if prev_c and prev_c > 0 else 0.0
            prev_c = cl
            rows.append((
                symbol, secid, interval, dt, name or symbol, market or "", "",
                _num(b.get("open"), cl), _num(b.get("high"), cl), _num(b.get("low"), cl), cl,
                _num(b.get("volume"), 0.0) or 0.0, _num(b.get("amount"), 0.0) or 0.0,
                1.0, pct, source or "", now,
            ))
        if not rows:
            return
        try:
            with self._lock, self.con() as c:
                c.executemany(
                    """INSERT INTO market_bars
                       (symbol, secid, interval, trade_date, name, market, industry,
                        open, high, low, close, volume, amount, adj_factor, pct_chg, source, updated_at)
                       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
                       ON CONFLICT(symbol, interval, trade_date) DO UPDATE SET
                         secid=CASE WHEN excluded.secid!='' THEN excluded.secid ELSE market_bars.secid END,
                         name=CASE WHEN excluded.name!='' THEN excluded.name ELSE market_bars.name END,
                         open=excluded.open, high=excluded.high, low=excluded.low, close=excluded.close,
                         volume=excluded.volume, pct_chg=excluded.pct_chg,
                         source=CASE WHEN market_bars.source='' THEN excluded.source ELSE market_bars.source END,
                         updated_at=excluded.updated_at""",
                    rows,
                )
                c.execute(
                    """INSERT INTO instruments(symbol, secid, name, market, updated_at)
                       VALUES (?,?,?,?,?)
                       ON CONFLICT(symbol) DO UPDATE SET
                         secid=CASE WHEN excluded.secid!='' THEN excluded.secid ELSE instruments.secid END,
                         name=CASE WHEN excluded.name!='' THEN excluded.name ELSE instruments.name END,
                         market=CASE WHEN excluded.market!='' THEN excluded.market ELSE instruments.market END,
                         updated_at=excluded.updated_at""",
                    (symbol, secid, name or symbol, market or "", now),
                )
        except Exception:
            pass

    def save_instruments(self, items: list[tuple]) -> None:
        if not items:
            return
        try:
            with self._lock, self.con() as c:
                c.executemany(
                    """INSERT INTO instruments(symbol, secid, ts_code, name, market, industry, updated_at)
                       VALUES (?,?,?,?,?,?,?)
                       ON CONFLICT(symbol) DO UPDATE SET
                         secid=CASE WHEN excluded.secid!='' THEN excluded.secid ELSE instruments.secid END,
                         ts_code=CASE WHEN excluded.ts_code!='' THEN excluded.ts_code ELSE instruments.ts_code END,
                         name=CASE WHEN excluded.name!='' THEN excluded.name ELSE instruments.name END,
                         market=CASE WHEN excluded.market!='' THEN excluded.market ELSE instruments.market END,
                         industry=CASE WHEN excluded.industry!='' THEN excluded.industry ELSE instruments.industry END,
                         updated_at=excluded.updated_at""",
                    items,
                )
        except Exception:
            pass

    def save_sector_snapshots(self, trade_date: str, taxonomy: str, items: list[dict], source: str, is_live: bool) -> None:
        if not items:
            return
        now = int(time.time())
        td = (trade_date or datetime.date.today().isoformat())[:10]
        rows = [
            (
                td, taxonomy, str(it.get("code") or it.get("name") or ""), str(it.get("name") or ""),
                _num(it.get("price"), 0.0) or 0.0, _num(it.get("pct"), 0.0) or 0.0,
                _num(it.get("chg"), 0.0) or 0.0, _num(it.get("mkt_cap"), 0.0) or 0.0,
                _num(it.get("amount"), 0.0) or 0.0,
                _num(it.get("net_inflow")) if it.get("net_inflow") is not None else None,
                int(it.get("up_count") or 0), int(it.get("down_count") or 0),
                int(it.get("stock_count") or 0), str(it.get("lead_stock") or ""),
                _num(it.get("lead_pct"), 0.0) or 0.0, 1 if is_live else 0, source or "", now,
            )
            for it in items
        ]
        try:
            with self._lock, self.con() as c:
                c.executemany(
                    """INSERT OR REPLACE INTO sector_snapshots
                       (trade_date, taxonomy, sector_code, sector_name, price, pct, chg,
                        mkt_cap, amount, net_inflow, up_count, down_count, stock_count,
                        lead_stock, lead_pct, is_live, source, updated_at)
                       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                    rows,
                )
        except Exception:
            pass

    def save_movers_snapshots(self, trade_date: str, data: dict, source: str) -> None:
        now = int(time.time())
        td = (trade_date or datetime.date.today().isoformat())[:10]
        rows = []
        for btype in ("gainers", "losers", "active"):
            for idx, it in enumerate(data.get(btype) or [], 1):
                rows.append((
                    td, btype, idx, str(it.get("secid") or ""), str(it.get("symbol") or ""),
                    str(it.get("name") or ""), _num(it.get("price"), 0.0) or 0.0,
                    _num(it.get("pct"), 0.0) or 0.0, _num(it.get("chg"), 0.0) or 0.0,
                    _num(it.get("amount"), 0.0) or 0.0, source or "", now,
                ))
        if not rows:
            return
        try:
            with self._lock, self.con() as c:
                c.executemany(
                    """INSERT OR REPLACE INTO movers_snapshots
                       (trade_date, board_type, rank_no, secid, symbol, name, price, pct, chg, amount, source, updated_at)
                       VALUES (?,?,?,?,?,?,?,?,?,?,?,?)""",
                    rows,
                )
        except Exception:
            pass

    def save_macro_indicators(self, out: dict) -> None:
        now = int(time.time())
        rows = []
        tr = out.get("treasury") or {}
        for r in (tr.get("rates") or []):
            v = _num(r.get("rate"))
            if v is not None:
                rows.append((f"UST:{r.get('label')}", "treasury", str(r.get("label") or ""), str(r.get("date") or tr.get("date") or "")[:10], v, "%", str(tr.get("source") or ""), "{}", now))
        fx = out.get("fx") or {}
        fx_d = str(fx.get("date") or datetime.date.today().isoformat())[:10]
        for cur, val in (fx.get("rates") or {}).items():
            v = _num(val)
            if v is not None:
                rows.append((f"FX:USD/{cur}", "fx", f"USD/{cur}", fx_d, v, "", str(fx.get("source") or ""), "{}", now))
        cbr = out.get("cbr") or {}
        cbr_d = str(cbr.get("date") or datetime.date.today().isoformat())[:10]
        for k, it in (cbr.get("items") or {}).items():
            v = _num((it or {}).get("price"))
            if v is not None:
                rows.append((f"CBR:{k}", "cbr", str((it or {}).get("name") or k), cbr_d, v, "RUB", "CBR", "{}", now))
        for f in (out.get("fred") or []):
            v = _num(f.get("value"))
            if v is not None:
                rows.append((f"FRED:{f.get('id')}", "fred", str(f.get("label") or f.get("id") or ""), str(f.get("date") or "")[:10], v, "", "FRED", "{}", now))
        if not rows:
            return
        try:
            with self._lock, self.con() as c:
                c.executemany(
                    """INSERT OR REPLACE INTO macro_indicators
                       (series_id, category, label, obs_date, value, unit, source, extra_json, updated_at)
                       VALUES (?,?,?,?,?,?,?,?,?)""",
                    rows,
                )
        except Exception:
            pass

    def save_geo_events(self, events: list[dict], chokepoints: list[dict]) -> None:
        now = int(time.time())
        rows = []
        for ev in (events or []):
            eid = str(ev.get("id") or ev.get("title") or "")[:120]
            if not eid:
                continue
            rows.append((
                f"ev:{eid}", str(ev.get("tag") or "geopolitics"), str(ev.get("title") or ""),
                "", None, None, "", "", "", "Polymarket", "",
                json.dumps(ev, ensure_ascii=False), now,
            ))
        for cp in (chokepoints or []):
            pname = str(cp.get("portname") or cp.get("name") or "")
            if not pname:
                continue
            rows.append((
                f"cp:{pname}:{cp.get('date') or ''}", "chokepoint", pname, pname,
                None, None, "", "", "", "IMF PortWatch", str(cp.get("date") or ""),
                json.dumps(cp, ensure_ascii=False), now,
            ))
        if not rows:
            return
        try:
            with self._lock, self.con() as c:
                c.executemany(
                    """INSERT OR REPLACE INTO geo_events
                       (event_id, category, title, region, lat, lon, severity, status, summary, source, event_time, extra_json, updated_at)
                       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                    rows,
                )
        except Exception:
            pass

    def cache_get(self, key: str, allow_stale: bool = False):
        now = int(time.time())
        with self._l1_lock:
            hit = self._l1_cache.get(key)
            if hit is not None:
                fetched_at, ttl, val = hit
                if allow_stale or (now - fetched_at) <= ttl:
                    self._l1_cache.move_to_end(key)
                    return val
        with self.con() as c:
            row = c.execute(
                "SELECT payload, fetched_at, ttl FROM kv_cache WHERE cache_key=?",
                (key,),
            ).fetchone()
            if not row:
                return None
            fetched_at = int(row["fetched_at"])
            ttl = int(row["ttl"])
            if not allow_stale and (now - fetched_at) > ttl:
                return None
            try:
                val = json.loads(row["payload"])
            except ValueError:
                return None
        with self._l1_lock:
            self._l1_cache[key] = (fetched_at, ttl, val)
            self._l1_cache.move_to_end(key)
            while len(self._l1_cache) > self._l1_max:
                self._l1_cache.popitem(last=False)
        return val

    def cache_set(self, key: str, data, ttl: int) -> None:
        now = int(time.time())
        raw = json.dumps(data, ensure_ascii=False)
        with self._lock, self.con() as c:
            c.execute(
                """INSERT INTO kv_cache (cache_key, payload, fetched_at, ttl)
                   VALUES (?, ?, ?, ?)
                   ON CONFLICT(cache_key) DO UPDATE SET
                   payload=excluded.payload, fetched_at=excluded.fetched_at, ttl=excluded.ttl""",
                (key, raw, now, int(ttl)),
            )
        with self._l1_lock:
            self._l1_cache[key] = (now, int(ttl), data)
            self._l1_cache.move_to_end(key)
            while len(self._l1_cache) > self._l1_max:
                self._l1_cache.popitem(last=False)

    def list_watchlist(self) -> list[dict]:
        with self.con() as c:
            rows = c.execute(
                "SELECT secid, symbol, name, market_group, sort_order, added_at FROM watchlist ORDER BY sort_order ASC, added_at ASC"
            ).fetchall()
            return [dict(r) for r in rows]

    def add_watchlist(self, secid: str, symbol: str, name: str, market_group: str = "custom") -> list[dict]:
        s = (secid or "").strip()
        if not s:
            raise ValueError("缺少标的代码 secid")
        now = int(time.time())
        with self._lock, self.con() as c:
            min_ord = c.execute("SELECT COALESCE(MIN(sort_order), 0) FROM watchlist").fetchone()[0]
            c.execute(
                """INSERT INTO watchlist (secid, symbol, name, market_group, sort_order, added_at)
                   VALUES (?, ?, ?, ?, ?, ?)
                   ON CONFLICT(secid) DO UPDATE SET symbol=excluded.symbol, name=excluded.name, sort_order=excluded.sort_order""",
                (s, (symbol or s).strip(), (name or symbol or s).strip(), market_group or "custom", int(min_ord) - 1, now),
            )
        return self.list_watchlist()

    def remove_watchlist(self, secid: str) -> list[dict]:
        s = (secid or "").strip()
        with self._lock, self.con() as c:
            c.execute("DELETE FROM watchlist WHERE secid=?", (s,))
        return self.list_watchlist()

    def pin_watchlist(self, secid: str) -> list[dict]:
        s = (secid or "").strip()
        if not s:
            return self.list_watchlist()
        with self._lock, self.con() as c:
            min_ord = c.execute("SELECT COALESCE(MIN(sort_order), 0) FROM watchlist").fetchone()[0]
            c.execute("UPDATE watchlist SET sort_order=? WHERE secid=?", (int(min_ord) - 1, s))
        return self.list_watchlist()

    SHARED_DRAWING_INTERVAL = "all"

    @staticmethod
    def _norm_drawing_interval(interval: str) -> str:
        iv = str(interval or "1d").strip()
        return iv if iv in ("1d", "1w", "1M", "60m", "30m", "15m", "5m") else "1d"

    @staticmethod
    def _parse_drawings_json(raw: str) -> list[dict]:
        try:
            data = json.loads(raw or "[]")
            return [d for d in data if isinstance(d, dict)] if isinstance(data, list) else []
        except ValueError:
            return []

    def get_drawings(self, secid: str, interval: str = "1d") -> list[dict]:
        """Return symbol-level drawings shared by every timeframe.

        Drawings keep absolute time anchors; the frontend maps them onto the active
        interval's bars. Legacy per-interval rows are merged once and migrated to the
        canonical shared bucket so older drawings remain visible on all timeframes.
        """
        s = str(secid or "").strip()
        if not s:
            return []
        with self.con() as c:
            rows = c.execute(
                "SELECT interval, drawings_json, updated_at FROM kline_drawings WHERE secid=?",
                (s,),
            ).fetchall()
            if not rows:
                return []
            shared = next((r for r in rows if str(r["interval"] or "") == self.SHARED_DRAWING_INTERVAL), None)
            if shared is not None:
                return self._parse_drawings_json(shared["drawings_json"])
            # Read-only merge of legacy per-interval buckets; migration is persisted on the next save.
            parsed_rows: list[tuple[int, str, list[dict]]] = []
            for r in rows:
                data = self._parse_drawings_json(r["drawings_json"])
                if data:
                    parsed_rows.append((int(r["updated_at"] or 0), str(r["interval"] or "1d"), data))
            parsed_rows.sort(key=lambda x: x[0])
            merged: dict[str, dict] = {}
            for _upd, iv, data in parsed_rows:
                for idx, d in enumerate(data):
                    did = str(d.get("id") or "").strip()
                    key = did or f"legacy_{iv}_{idx}_{json.dumps(d, sort_keys=True, ensure_ascii=False)}"
                    merged[key] = d
            return list(merged.values())

    def list_drawing_intervals(self, secid: str) -> dict[str, int]:
        """Return {interval: count} for compatibility; shared drawings report bucket 'all'."""
        s = str(secid or "").strip()
        if not s:
            return {}
        out: dict[str, int] = {}
        with self.con() as c:
            rows = c.execute(
                "SELECT interval, drawings_json FROM kline_drawings WHERE secid=?",
                (s,),
            ).fetchall()
            for r in rows:
                data = self._parse_drawings_json(r["drawings_json"])
                if data:
                    out[str(r["interval"] or "1d")] = len(data)
        return out

    def save_drawings(self, secid: str, drawings: list[dict], interval: str = "1d") -> list[dict]:
        s = str(secid or "").strip()
        if not s:
            raise ValueError("缺少标的代码 secid")
        clean = [d for d in (drawings or []) if isinstance(d, dict) and d.get("kind") and isinstance(d.get("points"), list)][:200]
        raw = json.dumps(clean, ensure_ascii=False)
        now = int(time.time())
        with self._lock, self.con() as c:
            c.execute(
                """INSERT INTO kline_drawings (secid, interval, drawings_json, updated_at)
                   VALUES (?, ?, ?, ?)
                   ON CONFLICT(secid, interval) DO UPDATE SET
                   drawings_json=excluded.drawings_json, updated_at=excluded.updated_at""",
                (s, self.SHARED_DRAWING_INTERVAL, raw, now),
            )
            c.execute(
                "DELETE FROM kline_drawings WHERE secid=? AND interval<>?",
                (s, self.SHARED_DRAWING_INTERVAL),
            )
        return clean

    def clear_drawings(self, secid: str, interval: str = "1d", owner: str = "") -> list[dict]:
        s = str(secid or "").strip()
        if not s:
            return []
        own = str(owner or "").strip()
        if own:
            cur = self.get_drawings(s)
            kept = [d for d in cur if str(d.get("owner") or "") != own]
            return self.save_drawings(s, kept)
        return self.save_drawings(s, [])


def compute_kline_pivots(bars: list[dict], window: int = 4, max_pivots: int = 10) -> dict:
    """Compute swing highs/lows and period extremes from OHLC bars for accurate AI chart drawing."""
    if not bars or len(bars) < 3:
        return {"pivots": [], "period_high": None, "period_low": None, "latest": None}
    n = len(bars)
    w = max(2, min(int(window or 4), max(2, n // 6)))
    pivots: list[dict] = []
    for i in range(w, n - w):
        h = _num(bars[i].get("high"))
        l = _num(bars[i].get("low"))
        t = str(bars[i].get("time") or "")
        if not t:
            continue
        if h is not None:
            left_h = [_num(bars[j].get("high")) for j in range(i - w, i)]
            right_h = [_num(bars[j].get("high")) for j in range(i + 1, i + w + 1)]
            if all(v is not None and h >= v for v in left_h) and all(v is not None and h > v for v in right_h):
                pivots.append({"kind": "high", "time": t, "price": round(h, 4), "index": i})
        if l is not None:
            left_l = [_num(bars[j].get("low")) for j in range(i - w, i)]
            right_l = [_num(bars[j].get("low")) for j in range(i + 1, i + w + 1)]
            if all(v is not None and l <= v for v in left_l) and all(v is not None and l < v for v in right_l):
                pivots.append({"kind": "low", "time": t, "price": round(l, 4), "index": i})
    pivots.sort(key=lambda x: x["index"])
    trimmed = [{"kind": p["kind"], "time": p["time"], "price": p["price"]} for p in pivots[-max_pivots:]]
    hi_bar = max((b for b in bars if _num(b.get("high")) is not None), key=lambda b: _num(b.get("high")), default=None)
    lo_bar = min((b for b in bars if _num(b.get("low")) is not None), key=lambda b: _num(b.get("low")), default=None)
    last_b = bars[-1]
    return {
        "pivots": trimmed,
        "period_high": {"time": str(hi_bar["time"]), "price": round(_num(hi_bar["high"]), 4)} if hi_bar else None,
        "period_low": {"time": str(lo_bar["time"]), "price": round(_num(lo_bar["low"]), 4)} if lo_bar else None,
        "latest": {"time": str(last_b.get("time") or ""), "close": round(_num(last_b.get("close"), 0.0) or 0.0, 4)},
    }


class MarketManager:
    def __init__(self, db_path: str, cfg, news_mgr=None):
        self.store = MarketStore(db_path)
        self.cfg = cfg
        self.news_mgr = news_mgr
        self.bus = None
        self._meta_map: dict[str, dict] = {}
        self._cal_cache: dict[str, float] = {}
        self._cal_cache_at = 0.0
        for panel in MARKET_PANELS:
            for it in panel["items"]:
                self._meta_map[it["secid"]] = {**it, "group": panel["id"]}
        self._yf_lock = threading.Lock()
        self._yf_fail_streak = 0
        self._yf_cooldown_until = 0.0
        self._bg_started = False
        self._store_dir = os.path.join(os.path.dirname(os.path.abspath(db_path)), "quant_store")
        self.hub_mgr = DataProviderManager(
            api_connectors=self._load_api_connectors(),
            proxy_url=self.resolve_proxy(),
            db_path=db_path,
        )
        self.data_hub = DataHub(self._store_dir, db_path, self.hub_mgr, news_mgr=news_mgr)

    def _load_api_connectors(self) -> list[dict]:
        try:
            import api_tool as api_mod
            return api_mod.merged_connectors(self.cfg)
        except Exception:
            return list((self.cfg.data or {}).get("api_connectors") or [])

    def refresh_hub_providers(self) -> None:
        self.hub_mgr.set_proxy(self.resolve_proxy())
        self.hub_mgr.reload_external_providers(self._load_api_connectors())

    def data_hub_health(self) -> dict:
        return self.hub_mgr.get_health()

    def reset_hub_breakers(self, provider: str = "") -> dict:
        self.hub_mgr.breaker.reset(provider or None)
        return self.hub_mgr.get_health()

    def stock_context(self, symbol: str, include_5m: bool = True, include_news: bool = True) -> dict:
        self.hub_mgr.set_proxy(self.resolve_proxy())
        return self.data_hub.build_stock_context(symbol, include_5m=include_5m, include_news=include_news)

    def fundamentals(self, symbol: str, limit: int = 12, prefer_local: bool = True) -> dict:
        self.hub_mgr.set_proxy(self.resolve_proxy())
        return self.data_hub.get_fundamentals(symbol, limit=limit, prefer_local=prefer_local)

    def moneyflow(self, symbol: str, limit: int = 30, prefer_local: bool = True) -> dict:
        self.hub_mgr.set_proxy(self.resolve_proxy())
        return self.data_hub.get_moneyflow(symbol, limit=limit, prefer_local=prefer_local)

    def announcements(self, symbol: str, limit: int = 15, prefer_local: bool = False) -> dict:
        self.hub_mgr.set_proxy(self.resolve_proxy())
        return self.data_hub.get_announcements(symbol, limit=limit, prefer_local=prefer_local)

    def start_background(self) -> None:
        if self._bg_started:
            return
        self._bg_started = True

        def _loop():
            time.sleep(15.0)
            last_ov = 0.0
            try:
                self._event_boost_map()
            except Exception:
                pass
            last_macro = 0.0
            while True:
                now = time.time()
                try:
                    if now - last_ov >= 180.0:
                        self.overview(force=True)
                        last_ov = time.time()
                except Exception:
                    pass
                try:
                    if now - last_macro >= 600.0:
                        self.macro(force=True)
                        self.geopolitics(force=True)
                        last_macro = time.time()
                except Exception:
                    pass
                time.sleep(30.0)

        threading.Thread(target=_loop, daemon=True, name="o2-market-bg").start()

    @staticmethod
    def system_proxy() -> str:
        try:
            ps = urllib.request.getproxies() or {}
            return str(ps.get("https") or ps.get("http") or "").strip()
        except Exception:
            return ""

    def resolve_proxy(self, override: str | None = None) -> str:
        raw = str(override if override is not None else (self.cfg.data.get("market_proxy") or "")).strip()
        if raw.lower() in ("direct", "none", "off"):
            return "__DIRECT__"
        if raw:
            if "://" not in raw:
                return "http://" + raw
            return raw
        return self.system_proxy()

    def reset_routing_cache(self) -> None:
        with self._yf_lock:
            self._yf_fail_streak = 0
            self._yf_cooldown_until = 0.0
        try:
            self.refresh_hub_providers()
            self.hub_mgr.breaker.reset()
        except Exception:
            pass
        with self.store._lock, self.store.con() as c:
            c.execute("DELETE FROM kv_cache WHERE cache_key = 'overview' OR cache_key LIKE 'kline:%'")
        with self.store._l1_lock:
            for k in [k for k in self.store._l1_cache if k == "overview" or k.startswith("kline:")]:
                self.store._l1_cache.pop(k, None)

    def test_proxy(self, proxy_override: str | None = None) -> dict:
        px = self.resolve_proxy(proxy_override)
        t0 = time.time()
        try:
            d = _http_json_proxy(
                "https://query1.finance.yahoo.com/v8/finance/chart/NVDA?range=5d&interval=1d",
                proxy_url=px,
                timeout=8.0,
            )
            res = ((d or {}).get("chart") or {}).get("result") or []
            meta = res[0].get("meta") if res else {}
            price = meta.get("regularMarketPrice")
            with self._yf_lock:
                self._yf_fail_streak = 0
                self._yf_cooldown_until = 0.0
            return {
                "ok": price is not None,
                "proxy": "direct" if px in ("", "__DIRECT__") else px,
                "price": price,
                "ms": int((time.time() - t0) * 1000),
            }
        except Exception as e:
            return {
                "ok": False,
                "proxy": "direct" if px in ("", "__DIRECT__") else px,
                "ms": int((time.time() - t0) * 1000),
                "error": str(e),
            }

    def _yf_fetch_chart(
        self,
        yf_sym: str,
        rng: str = "1mo",
        interval: str = "1d",
        timeout: float = 8.0,
    ) -> dict | None:
        if not yf_sym:
            return None
        with self._yf_lock:
            if time.time() < self._yf_cooldown_until:
                return None
        px = self.resolve_proxy()
        qs = urllib.parse.urlencode({"range": rng, "interval": interval})
        last_err: Exception | None = None
        for host in ("query1.finance.yahoo.com", "query2.finance.yahoo.com"):
            url = f"https://{host}/v8/finance/chart/{urllib.parse.quote(yf_sym)}?{qs}"
            try:
                d = _http_json_proxy(url, proxy_url=px, timeout=timeout)
                res = ((d or {}).get("chart") or {}).get("result") or []
                if not res:
                    continue
                r0 = res[0]
                meta = r0.get("meta") or {}
                ts_list = r0.get("timestamp") or []
                quote = (((r0.get("indicators") or {}).get("quote") or [{}])[0]) or {}
                opens = quote.get("open") or []
                highs = quote.get("high") or []
                lows = quote.get("low") or []
                closes = quote.get("close") or []
                vols = quote.get("volume") or []
                bars: list[dict] = []
                seen_d: set[str] = set()
                for i, ts in enumerate(ts_list):
                    c = _num(closes[i] if i < len(closes) else None)
                    if c is None:
                        continue
                    o = _num(opens[i] if i < len(opens) else None, c)
                    h = _num(highs[i] if i < len(highs) else None, max(o, c))
                    l = _num(lows[i] if i < len(lows) else None, min(o, c))
                    v = _num(vols[i] if i < len(vols) else None, 0.0) or 0.0
                    d_iso = datetime.datetime.fromtimestamp(int(ts), tz=datetime.datetime.now().astimezone().tzinfo).strftime("%Y-%m-%d")
                    if d_iso in seen_d:
                        if bars and bars[-1]["time"] == d_iso:
                            bars[-1] = {
                                "time": d_iso,
                                "open": bars[-1]["open"],
                                "high": max(bars[-1]["high"], h),
                                "low": min(bars[-1]["low"], l),
                                "close": round(c, 5),
                                "volume": bars[-1]["volume"] + v,
                            }
                        continue
                    seen_d.add(d_iso)
                    bars.append({
                        "time": d_iso,
                        "open": round(o, 5),
                        "high": round(h, 5),
                        "low": round(l, 5),
                        "close": round(c, 5),
                        "volume": round(v, 2),
                    })
                price = _num(meta.get("regularMarketPrice"))
                if price is None and bars:
                    price = bars[-1]["close"]
                prev_c = _num(meta.get("chartPreviousClose")) or _num(meta.get("previousClose"))
                if prev_c is None:
                    prev_c = bars[-2]["close"] if len(bars) >= 2 else price
                if price is None:
                    continue
                chg = (price - prev_c) if prev_c else 0.0
                pct = (chg / prev_c * 100.0) if prev_c else 0.0
                with self._yf_lock:
                    self._yf_fail_streak = 0
                return {
                    "price": round(price, 4 if abs(price) < 10 else 2),
                    "prev_close": prev_c,
                    "chg": round(chg, 4 if abs(chg) < 1 else 2),
                    "pct": round(pct, 2),
                    "high": _num(meta.get("regularMarketDayHigh")),
                    "low": _num(meta.get("regularMarketDayLow")),
                    "open": bars[-1]["open"] if bars else price,
                    "volume": _num(meta.get("regularMarketVolume"), 0.0) or (bars[-1]["volume"] if bars else 0.0),
                    "name": str(meta.get("shortName") or meta.get("longName") or yf_sym),
                    "bars": bars,
                    "spark": [b["close"] for b in bars[-10:]],
                    "source": "YahooFinance",
                }
            except Exception as e:
                last_err = e
                continue
        if last_err is not None:
            with self._yf_lock:
                self._yf_fail_streak += 1
                if self._yf_fail_streak >= 3:
                    self._yf_cooldown_until = time.time() + 120.0
        return None

    def _fetch_yf_overview(self, secids: list[str]) -> dict[str, dict]:
        if not secids:
            return {}
        with self._yf_lock:
            if time.time() < self._yf_cooldown_until:
                return {}
        pairs = [(sid, _resolve_yf_symbol(sid)) for sid in secids]
        pairs = [(sid, ys) for sid, ys in pairs if ys]
        if not pairs:
            return {}
        by_ys: dict[str, list[str]] = {}
        for sid, ys in pairs:
            by_ys.setdefault(ys, []).append(sid)
        uniq_ys = list(by_ys.keys())
        px = self.resolve_proxy()

        def _batch(chunk: list[str]) -> dict:
            qs = urllib.parse.urlencode({"symbols": ",".join(chunk), "range": "5d", "interval": "1d"})
            for host in ("query1.finance.yahoo.com", "query2.finance.yahoo.com"):
                url = f"https://{host}/v8/finance/spark?{qs}"
                try:
                    d = _http_json_proxy(url, proxy_url=px, timeout=10.0)
                    if isinstance(d, dict) and d:
                        return d
                except Exception:
                    continue
            return {}

        chunks = [uniq_ys[i : i + 18] for i in range(0, len(uniq_ys), 18)]
        merged: dict = {}
        with concurrent.futures.ThreadPoolExecutor(max_workers=min(4, len(chunks))) as ex:
            for part in ex.map(_batch, chunks):
                if isinstance(part, dict):
                    merged.update(part)

        if not merged:
            with self._yf_lock:
                self._yf_fail_streak += 1
                if self._yf_fail_streak >= 2:
                    self._yf_cooldown_until = time.time() + 120.0
            return {}

        with self._yf_lock:
            self._yf_fail_streak = 0

        out: dict[str, dict] = {}
        for ys, sids in by_ys.items():
            item = merged.get(ys)
            if not isinstance(item, dict):
                continue
            closes = [float(x) for x in (item.get("close") or []) if _num(x) is not None]
            if not closes:
                continue
            price = closes[-1]
            prev_c = closes[-2] if len(closes) >= 2 else (_num(item.get("chartPreviousClose")) or price)
            chg = _num(item.get("fulldayChange"))
            pct = _num(item.get("fulldayChangePercent"))
            if chg is None or pct is None:
                chg = price - prev_c
                pct = (chg / prev_c * 100.0) if prev_c else 0.0
            for sid in sids:
                meta = self._meta_map.get(sid) or {}
                out[sid] = {
                    "secid": sid,
                    "symbol": meta.get("symbol") or ys,
                    "name": meta.get("name") or ys,
                    "price": round(price, 4 if abs(price) < 10 else 2),
                    "chg": round(chg, 4 if abs(chg) < 1 else 2),
                    "pct": round(pct, 2),
                    "high": max(closes),
                    "low": min(closes),
                    "open": closes[0],
                    "prev_close": prev_c,
                    "volume": 0.0,
                    "amount": 0.0,
                    "spark": [round(x, 4) for x in closes[-10:]],
                    "source": "YahooFinance",
                }
        return out

    def _kline_yfinance(self, secid: str, iv: str, limit: int) -> tuple[list[dict], str, str]:
        ys = _resolve_yf_symbol(secid)
        if not ys:
            return [], "", ""
        yf_iv = {"1d": "1d", "1w": "1wk", "1M": "1mo", "60m": "60m"}.get(iv, "1d")
        if iv == "1d":
            rng = "6mo" if limit <= 130 else ("1y" if limit <= 260 else "2y")
        elif iv == "1w":
            rng = "2y" if limit <= 110 else "5y"
        elif iv == "1M":
            rng = "10y"
        else:
            rng = "1mo"
        res = self._yf_fetch_chart(ys, rng=rng, interval=yf_iv, timeout=9.0)
        if not res or not res.get("bars"):
            return [], "", ""
        return res["bars"][-limit:], res.get("name") or "", "YahooFinance"

    def _find_connector(self, name_or_key: str) -> dict | None:
        target = name_or_key.lower()
        for c in (self.cfg.data.get("api_connectors") or []):
            if not isinstance(c, dict) or not c.get("enabled", True):
                continue
            cname = str(c.get("name") or "").lower()
            if target == cname or target in cname:
                return c
        return None

    def _tushare_creds(self) -> tuple[str, str]:
        conn = self._find_connector("tushare")
        if not conn:
            return "", ""
        base = str(conn.get("base_url") or "").strip()
        token = str(conn.get("api_key") or "").strip()
        if not token:
            notes = str(conn.get("notes") or "")
            m = re.search(r"\b([0-9a-f]{40,64})\b", notes, re.I)
            if m:
                token = m.group(1)
        return base, token

    def _ts_call(self, api_name: str, params: dict, fields: str = "", timeout: float = 8.0) -> list[dict] | None:
        base, token = self._tushare_creds()
        if not base or not token:
            return None
        try:
            res = _http_json(
                base,
                post_json={
                    "api_name": api_name,
                    "token": token,
                    "params": params,
                    "fields": fields,
                },
                timeout=timeout,
            )
            if not isinstance(res, dict) or res.get("code") != 0:
                return None
            data = res.get("data") or {}
            flds = data.get("fields") or []
            items = data.get("items") or []
            return [{flds[i]: row[i] for i in range(min(len(flds), len(row)))} for row in items]
        except Exception:
            return None

    def _ts_stock_basic(self) -> dict[str, dict]:
        cached = self.store.cache_get("ts_stock_basic")
        if cached:
            return cached
        rows = self._ts_call("stock_basic", {"list_status": "L"}, "ts_code,symbol,name,industry,market", timeout=10.0)
        if not rows:
            return self.store.cache_get("ts_stock_basic", allow_stale=True) or {}
        out: dict[str, dict] = {}
        for r in rows:
            tc = str(r.get("ts_code") or "").strip()
            if tc:
                out[tc] = {
                    "ts_code": tc,
                    "symbol": str(r.get("symbol") or tc),
                    "name": str(r.get("name") or tc),
                    "industry": str(r.get("industry") or "综合"),
                    "market": str(r.get("market") or "A"),
                }
        if out:
            self.store.cache_set("ts_stock_basic", out, ttl=86400)
            now = int(time.time())
            ins_rows = []
            for tc, info in out.items():
                code, _, suf = tc.partition(".")
                sid = f"1.{code}" if suf == "SH" else (f"0.{code}" if suf == "SZ" else tc)
                ins_rows.append((tc, sid, tc, info["name"], "CN_STOCK", info["industry"], now))
            self.store.save_instruments(ins_rows)
        return out

    def _ts_latest_trade_date(self) -> str:
        cached = self.store.cache_get("ts_latest_trade_date")
        if cached:
            return str(cached)
        today = datetime.date.today()
        beg = (today - datetime.timedelta(days=14)).strftime("%Y%m%d")
        end = today.strftime("%Y%m%d")
        rows = self._ts_call("index_daily", {"ts_code": "000001.SH", "start_date": beg, "end_date": end}, "trade_date")
        if rows:
            dates = sorted({str(r.get("trade_date") or "") for r in rows if r.get("trade_date")}, reverse=True)
            for td in dates:
                # Confirm daily table also populated for td
                chk = self._ts_call("daily", {"trade_date": td}, "ts_code")
                if chk:
                    self.store.cache_set("ts_latest_trade_date", td, ttl=900)
                    return td
        return ""

    @staticmethod
    def _ts_rows_to_bars(rows: list[dict], api_name: str, adj_map: dict[str, float] | None = None) -> list[dict]:
        if not rows:
            return []
        ordered = sorted(rows, key=lambda r: str(r.get("trade_date") or ""))
        latest_adj = 1.0
        if adj_map:
            for r in reversed(ordered):
                td = str(r.get("trade_date") or "")
                if td in adj_map and adj_map[td]:
                    latest_adj = float(adj_map[td])
                    break

        bars: list[dict] = []
        for r in ordered:
            td = str(r.get("trade_date") or "")
            d_iso = _iso_date(td)
            if not d_iso:
                continue
            if api_name == "fx_daily":
                bo, ao = _num(r.get("bid_open")), _num(r.get("ask_open"))
                bc, ac = _num(r.get("bid_close")), _num(r.get("ask_close"))
                bh, ah = _num(r.get("bid_high")), _num(r.get("ask_high"))
                bl, al = _num(r.get("bid_low")), _num(r.get("ask_low"))
                if bc is None or ac is None:
                    continue
                c = round((bc + ac) / 2.0, 5)
                o = round(((bo if bo is not None else bc) + (ao if ao is not None else ac)) / 2.0, 5)
                h = round(((bh if bh is not None else bc) + (ah if ah is not None else ac)) / 2.0, 5)
                l = round(((bl if bl is not None else bc) + (al if al is not None else ac)) / 2.0, 5)
                vol = float(_num(r.get("tick_qty"), 0.0) or 0.0)
            else:
                o = _num(r.get("open"))
                c = _num(r.get("close"))
                h = _num(r.get("high"))
                l = _num(r.get("low"))
                if c is None:
                    continue
                o = o if o is not None else c
                h = h if h is not None else max(o, c)
                l = l if l is not None else min(o, c)
                if adj_map and td in adj_map and adj_map[td] and latest_adj:
                    ratio = float(adj_map[td]) / latest_adj
                    o = round(o * ratio, 4)
                    c = round(c * ratio, 4)
                    h = round(h * ratio, 4)
                    l = round(l * ratio, 4)
                vol = float(_num(r.get("vol"), 0.0) or 0.0)
            bars.append({"time": d_iso, "open": o, "high": h, "low": l, "close": c, "volume": vol})
        return bars

    def _quote_from_ts_rows(self, sid: str, rows: list[dict], api_name: str) -> dict | None:
        bars = self._ts_rows_to_bars(rows, api_name)
        if not bars:
            return None
        ordered = sorted(rows, key=lambda r: str(r.get("trade_date") or ""))
        last_r = ordered[-1]
        last_b = bars[-1]
        price = last_b["close"]
        if api_name == "fx_daily":
            prev_c = bars[-2]["close"] if len(bars) >= 2 else last_b["open"]
            chg = price - prev_c
            pct = (chg / prev_c * 100.0) if prev_c else 0.0
        else:
            prev_c = _num(last_r.get("pre_close")) or (bars[-2]["close"] if len(bars) >= 2 else price)
            chg = _num(last_r.get("change"))
            if chg is None:
                chg = price - prev_c
            pct = _num(last_r.get("pct_chg"))
            if pct is None:
                pct = (chg / prev_c * 100.0) if prev_c else 0.0
        meta = self._meta_map.get(sid) or {}
        return {
            "secid": sid,
            "symbol": meta.get("symbol") or sid,
            "name": meta.get("name") or sid,
            "price": round(price, 4 if abs(price) < 10 else 2),
            "chg": round(chg, 4 if abs(chg) < 1 else 2),
            "pct": round(pct, 2),
            "high": last_b["high"],
            "low": last_b["low"],
            "open": last_b["open"],
            "prev_close": prev_c,
            "volume": last_b["volume"],
            "amount": float(_num(last_r.get("amount"), 0.0) or 0.0),
            "spark": [b["close"] for b in bars[-10:]],
            "source": "Tushare山西网关",
        }

    def _fetch_tushare_overview(self, secids: list[str]) -> dict[str, dict]:
        base, token = self._tushare_creds()
        if not base or not token:
            return {}
        today = datetime.date.today()
        beg = (today - datetime.timedelta(days=20)).strftime("%Y%m%d")
        end = today.strftime("%Y%m%d")

        # Group target secids by Tushare API
        by_api: dict[str, list[tuple[str, str]]] = {
            "index_daily": [],
            "index_global": [],
            "fx_daily": [],
            "daily": [],
            "hk_daily": [],
            "fund_daily": [],
        }
        for sid in secids:
            tgt = _resolve_tushare_target(sid)
            if tgt and tgt[0] in by_api:
                by_api[tgt[0]].append((sid, tgt[1]))

        out: dict[str, dict] = {}
        jobs: list = []

        def _fetch_one(api_name: str, sid: str, ts_code: str):
            rows = self._ts_call(api_name, {"ts_code": ts_code, "start_date": beg, "end_date": end})
            return sid, api_name, rows

        def _fetch_bulk(api_name: str, pairs: list[tuple[str, str]]):
            rows = self._ts_call(api_name, {"start_date": beg, "end_date": end})
            if not rows:
                return []
            by_code: dict[str, list[dict]] = {}
            for r in rows:
                tc = str(r.get("ts_code") or "")
                if tc:
                    by_code.setdefault(tc, []).append(r)
            return [(sid, api_name, by_code.get(tc) or []) for sid, tc in pairs]

        with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
            futs_single = []
            for api_name in ("index_daily", "daily", "hk_daily", "fund_daily"):
                for sid, tc in by_api[api_name]:
                    futs_single.append(ex.submit(_fetch_one, api_name, sid, tc))
            fut_ig = ex.submit(_fetch_bulk, "index_global", by_api["index_global"]) if by_api["index_global"] else None
            fut_fx = ex.submit(_fetch_bulk, "fx_daily", by_api["fx_daily"]) if by_api["fx_daily"] else None

            for f in futs_single:
                try:
                    sid, api_name, rows = f.result()
                    if rows:
                        q = self._quote_from_ts_rows(sid, rows, api_name)
                        if q:
                            out[sid] = q
                except Exception:
                    pass
            for bf in (fut_ig, fut_fx):
                if bf is None:
                    continue
                try:
                    for sid, api_name, rows in bf.result():
                        if rows:
                            q = self._quote_from_ts_rows(sid, rows, api_name)
                            if q:
                                out[sid] = q
                except Exception:
                    pass
        return out

    def _fetch_em_ulist(self, secids: list[str]) -> dict[str, dict]:
        out: dict[str, dict] = {}
        if not secids:
            return out
        chunk_size = 55
        for i in range(0, len(secids), chunk_size):
            batch = secids[i : i + chunk_size]
            url = (
                "https://push2.eastmoney.com/api/qt/ulist.np/get?"
                + urllib.parse.urlencode({
                    "fltt": "2",
                    "invt": "2",
                    "fields": "f2,f3,f4,f5,f6,f12,f13,f14,f15,f16,f17,f18",
                    "secids": ",".join(batch),
                })
            )
            try:
                res = _http_json(url, headers=EM_HEADERS, timeout=8.0)
                diffs = ((res or {}).get("data") or {}).get("diff") or []
                for d in diffs:
                    sid = f"{d.get('f13')}.{d.get('f12')}"
                    price = _num(d.get("f2"))
                    pct = _num(d.get("f3"), 0.0)
                    chg = _num(d.get("f4"), 0.0)
                    if price is None:
                        continue
                    out[sid] = {
                        "secid": sid,
                        "code": str(d.get("f12") or ""),
                        "name_em": str(d.get("f14") or ""),
                        "price": price,
                        "chg": round(chg or 0.0, 4),
                        "pct": round(pct or 0.0, 2),
                        "high": _num(d.get("f15")),
                        "low": _num(d.get("f16")),
                        "open": _num(d.get("f17")),
                        "prev_close": _num(d.get("f18")),
                        "volume": _num(d.get("f5"), 0.0),
                        "amount": _num(d.get("f6"), 0.0),
                        "source": "EastMoney",
                    }
            except Exception:
                continue
        return out

    def _fetch_cbr_rates(self) -> dict:
        cached = self.store.cache_get("cbr_daily")
        if cached:
            return cached
        try:
            data = _http_json("https://www.cbr-xml-daily.ru/daily_json.js", timeout=7.0)
            val = (data or {}).get("Valute") or {}
            usd = val.get("USD") or {}
            cny = val.get("CNY") or {}
            eur = val.get("EUR") or {}

            def _mk(obj: dict, secid: str, sym: str, name: str) -> dict | None:
                v = _num(obj.get("Value"))
                p = _num(obj.get("Previous"))
                nom = _num(obj.get("Nominal"), 1.0) or 1.0
                if v is None:
                    return None
                v = v / nom
                p = (p / nom) if p else v
                chg = v - p
                pct = (chg / p * 100.0) if p else 0.0
                return {
                    "secid": secid,
                    "symbol": sym,
                    "name": name,
                    "price": round(v, 4),
                    "chg": round(chg, 4),
                    "pct": round(pct, 2),
                    "prev_close": round(p, 4),
                    "spark": [round(p, 4), round(v, 4)],
                    "source": "CBR",
                }

            res = {
                "date": str((data or {}).get("Date") or "")[:10],
                "items": {
                    k: v
                    for k, v in (
                        ("CBR.USDRUB", _mk(usd, "CBR.USDRUB", "USD/RUB", "美元/卢布 (CBR)")),
                        ("CBR.CNYRUB", _mk(cny, "CBR.CNYRUB", "CNY/RUB", "人民币/卢布 (CBR)")),
                        ("CBR.EURRUB", _mk(eur, "CBR.EURRUB", "EUR/RUB", "欧元/卢布 (CBR)")),
                    )
                    if v is not None
                },
            }
            self.store.cache_set("cbr_daily", res, ttl=600)
            return res
        except Exception:
            return self.store.cache_get("cbr_daily", allow_stale=True) or {"date": "", "items": {}}

    def _fetch_coingecko_quotes(self) -> dict[str, dict]:
        cached = self.store.cache_get("cg_quotes")
        if cached:
            return cached
        try:
            url = (
                "https://api.coingecko.com/api/v3/coins/markets?"
                + urllib.parse.urlencode({
                    "vs_currency": "usd",
                    "ids": ",".join(COINGECKO_IDS),
                    "order": "market_cap_desc",
                    "sparkline": "true",
                    "price_change_percentage": "24h",
                })
            )
            arr = _http_json(url, timeout=8.0)
            out: dict[str, dict] = {}
            for row in (arr or []):
                cid = str(row.get("id") or "")
                if not cid:
                    continue
                sid = f"CG.{cid}"
                price = _num(row.get("current_price"), 0.0) or 0.0
                chg = _num(row.get("price_change_24h"), 0.0) or 0.0
                pct = _num(row.get("price_change_percentage_24h"), 0.0) or 0.0
                sp_raw = ((row.get("sparkline_in_7d") or {}).get("price") or [])[-24:]
                out[sid] = {
                    "secid": sid,
                    "symbol": str(row.get("symbol") or cid).upper(),
                    "name": str(row.get("name") or cid),
                    "price": round(price, 4 if price < 10 else 2),
                    "chg": round(chg, 4 if abs(chg) < 1 else 2),
                    "pct": round(pct, 2),
                    "market_cap": _num(row.get("market_cap"), 0.0),
                    "volume": _num(row.get("total_volume"), 0.0),
                    "spark": [round(float(x), 4) for x in sp_raw if x is not None],
                    "source": "CoinGecko",
                }
            if out:
                self.store.cache_set("cg_quotes", out, ttl=120)
            return out
        except Exception:
            return self.store.cache_get("cg_quotes", allow_stale=True) or {}

    def overview(self, force: bool = False) -> dict:
        if not force:
            cached = self.store.cache_get("overview")
            if cached:
                wl = self.store.list_watchlist()
                qmap = cached.get("_qmap") or {}
                out_cached = dict(cached)
                out_cached["watchlist"] = [
                    {**w, **(qmap.get(w["secid"]) or {}), "secid": w["secid"], "symbol": w["symbol"], "name": w["name"]}
                    for w in wl
                ]
                return out_cached

        wl = self.store.list_watchlist()
        all_secids: list[str] = []
        seen: set[str] = set()
        for panel in MARKET_PANELS:
            for it in panel["items"]:
                if it["secid"] not in seen:
                    seen.add(it["secid"])
                    all_secids.append(it["secid"])
        for w in wl:
            if w["secid"] not in seen:
                seen.add(w["secid"])
                all_secids.append(w["secid"])

        mode = str(self.cfg.data.get("market_source_mode") or "auto").strip().lower()
        self.hub_mgr.set_proxy(self.resolve_proxy())

        # Unified multi-source quote fetch via DataProviderManager (built-in free + optional external APIs)
        hub_quotes = self.hub_mgr.fetch_realtime_quotes(all_secids, mode=mode)
        qmap: dict[str, dict] = {}
        active_sources: list[str] = []
        active_src_set: set[str] = set()
        for sid in all_secids:
            csym, _mkt, _ac = canonicalize(sid)
            uq = hub_quotes.get(csym) or hub_quotes.get(sid)
            if uq is None or uq.price is None:
                continue
            meta = self._meta_map.get(sid) or {}
            spark = list(uq.spark) if uq.spark else (
                [uq.prev_close, uq.price] if (uq.prev_close and uq.price is not None) else []
            )
            qmap[sid] = {
                "secid": sid,
                "symbol": meta.get("symbol") or uq.symbol or sid,
                "name": meta.get("name") or uq.name or sid,
                "price": uq.price,
                "chg": uq.chg,
                "pct": uq.pct,
                "open": uq.open,
                "high": uq.high,
                "low": uq.low,
                "prev_close": uq.prev_close,
                "volume": uq.volume,
                "amount": uq.amount,
                "spark": spark,
                "source": uq.source,
            }
            if uq.source and uq.source not in active_src_set:
                active_src_set.add(uq.source)
                active_sources.append(uq.source)

        # Fallback gap-fill for any still-missing CBR / CoinGecko / EastMoney secids
        missing = [s for s in all_secids if s not in qmap]
        if missing:
            miss_cbr = [s for s in missing if s.startswith("CBR.")]
            miss_cg = [s for s in missing if s.startswith("CG.")]
            miss_em = [s for s in missing if not s.startswith(("CBR.", "CG."))]
            with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
                f_cbr = ex.submit(self._fetch_cbr_rates) if miss_cbr else None
                f_cg = ex.submit(self._fetch_coingecko_quotes) if miss_cg else None
                f_em = ex.submit(self._fetch_em_ulist, miss_em) if miss_em else None
                if f_cbr:
                    for sid, q in ((f_cbr.result() or {}).get("items") or {}).items():
                        if sid not in qmap:
                            qmap[sid] = q
                            if "cbr" not in active_src_set:
                                active_src_set.add("cbr")
                                active_sources.append("cbr")
                if f_cg:
                    for sid, q in (f_cg.result() or {}).items():
                        if sid not in qmap:
                            qmap[sid] = q
                            if "coingecko" not in active_src_set:
                                active_src_set.add("coingecko")
                                active_sources.append("coingecko")
                if f_em:
                    for sid, q in (f_em.result() or {}).items():
                        if sid not in qmap:
                            meta = self._meta_map.get(sid) or {}
                            qmap[sid] = {
                                **q,
                                "symbol": meta.get("symbol") or q.get("code") or sid,
                                "name": meta.get("name") or q.get("name_em") or sid,
                                "spark": [q["prev_close"], q["price"]] if q.get("prev_close") and q.get("price") is not None else [],
                            }
                            if "eastmoney" not in active_src_set:
                                active_src_set.add("eastmoney")
                                active_sources.append("eastmoney")

        # Per-symbol resilient fallback: preserve last valid stale quote or latest local market_bars
        # so Watchlist/panels never flash "- +0.00%" during transient upstream dropouts
        still_missing = [s for s in all_secids if s not in qmap]
        if still_missing:
            prev_ov = self.store.cache_get("overview", allow_stale=True) or {}
            prev_qmap = prev_ov.get("_qmap") or {}
            for sid in list(still_missing):
                pq = prev_qmap.get(sid)
                if pq and pq.get("price") is not None:
                    qmap[sid] = dict(pq)
                    still_missing.remove(sid)
        if still_missing:
            try:
                with self.store.con() as c:
                    for sid in still_missing:
                        csym, _mkt, _ac = canonicalize(sid)
                        rows_b = c.execute(
                            """SELECT close, open, high, low, volume, amount FROM market_bars
                               WHERE (secid=? OR symbol=?) AND interval='1d' AND close IS NOT NULL
                               ORDER BY trade_date DESC LIMIT 2""",
                            (sid, csym),
                        ).fetchall()
                        if rows_b:
                            cur_c = float(rows_b[0][0])
                            prev_c = float(rows_b[1][0]) if len(rows_b) > 1 and rows_b[1][0] else cur_c
                            chg = round(cur_c - prev_c, 4)
                            pct = round((chg / prev_c) * 100.0, 2) if prev_c > 0 else 0.0
                            meta = self._meta_map.get(sid) or {}
                            qmap[sid] = {
                                "secid": sid,
                                "symbol": meta.get("symbol") or csym or sid,
                                "name": meta.get("name") or sid,
                                "price": round(cur_c, 4),
                                "chg": chg,
                                "pct": pct,
                                "open": float(rows_b[0][1]) if rows_b[0][1] is not None else cur_c,
                                "high": float(rows_b[0][2]) if rows_b[0][2] is not None else cur_c,
                                "low": float(rows_b[0][3]) if rows_b[0][3] is not None else cur_c,
                                "prev_close": round(prev_c, 4),
                                "volume": float(rows_b[0][4] or 0.0),
                                "amount": float(rows_b[0][5] or 0.0),
                                "spark": [round(prev_c, 4), round(cur_c, 4)],
                                "source": "local_cache",
                            }
            except Exception:
                pass

        if not qmap:
            stale = self.store.cache_get("overview", allow_stale=True)
            if stale:
                return stale

        panels_out = []
        up_cnt = 0
        down_cnt = 0
        flat_cnt = 0
        for p in MARKET_PANELS:
            rows = []
            for it in p["items"]:
                sid = it["secid"]
                q = qmap.get(sid)
                row = {
                    "secid": sid,
                    "symbol": it["symbol"],
                    "name": it["name"],
                    "price": q.get("price") if q else None,
                    "chg": q.get("chg", 0.0) if q else 0.0,
                    "pct": q.get("pct", 0.0) if q else 0.0,
                    "high": q.get("high") if q else None,
                    "low": q.get("low") if q else None,
                    "open": q.get("open") if q else None,
                    "prev_close": q.get("prev_close") if q else None,
                    "amount": q.get("amount", 0.0) if q else 0.0,
                    "spark": q.get("spark", []) if q else [],
                    "source": q.get("source", "") if q else "",
                }
                if row["price"] is not None:
                    if row["pct"] > 0:
                        up_cnt += 1
                    elif row["pct"] < 0:
                        down_cnt += 1
                    else:
                        flat_cnt += 1
                rows.append(row)
            panels_out.append({"id": p["id"], "title": p["title"], "items": rows})

        ribbon = []
        for sid in RIBBON_SECIDS:
            meta = self._meta_map.get(sid) or {"symbol": sid, "name": sid}
            q = qmap.get(sid) or {}
            ribbon.append({
                "secid": sid,
                "symbol": meta.get("symbol") or sid,
                "name": meta.get("name") or sid,
                "price": q.get("price"),
                "chg": q.get("chg", 0.0),
                "pct": q.get("pct", 0.0),
                "spark": q.get("spark", []),
                "source": q.get("source", ""),
            })

        watchlist_out = [
            {
                "secid": w["secid"],
                "symbol": w["symbol"],
                "name": w["name"],
                "market_group": w["market_group"],
                "price": (qmap.get(w["secid"]) or {}).get("price"),
                "chg": (qmap.get(w["secid"]) or {}).get("chg", 0.0),
                "pct": (qmap.get(w["secid"]) or {}).get("pct", 0.0),
                "spark": (qmap.get(w["secid"]) or {}).get("spark", []),
            }
            for w in wl
        ]

        res = {
            "ok": True,
            "ribbon": ribbon,
            "panels": panels_out,
            "watchlist": watchlist_out,
            "stats": {
                "total": up_cnt + down_cnt + flat_cnt,
                "up": up_cnt,
                "down": down_cnt,
                "flat": flat_cnt,
                "sources": active_sources,
            },
            "updated_at": int(time.time()),
            "_qmap": qmap,
        }
        self.store.cache_set("overview", res, ttl=60)
        panel_lookup = {it["secid"]: p["id"] for p in MARKET_PANELS for it in p["items"]}
        self.store.save_quotes(qmap, panel_lookup)
        return res

    def _kline_tushare(self, secid: str, iv: str, limit: int) -> tuple[list[dict], str, str]:
        tgt = _resolve_tushare_target(secid)
        if not tgt:
            return [], "", ""
        api_name, ts_code = tgt
        today = datetime.date.today()
        end_d = today.strftime("%Y%m%d")

        # Native weekly / monthly for A-share stocks
        if api_name == "daily" and iv in ("1w", "1M"):
            days_back = max(365, limit * (8 if iv == "1w" else 32))
            beg_d = (today - datetime.timedelta(days=min(3650, days_back))).strftime("%Y%m%d")
            ts_api = "weekly" if iv == "1w" else "monthly"
            rows = self._ts_call(ts_api, {"ts_code": ts_code, "start_date": beg_d, "end_date": end_d})
            if rows:
                bars = self._ts_rows_to_bars(rows, ts_api)
                if bars:
                    sb = self._ts_stock_basic() or {}
                    nm = (sb.get(ts_code) or {}).get("name") or ""
                    return bars[-limit:], nm, "Tushare山西网关"

        mult = 2 if iv == "1d" else (8 if iv == "1w" else 32)
        raw_bars_needed = limit if iv == "1d" else min(900, limit * (6 if iv == "1w" else 24))
        beg_d = (today - datetime.timedelta(days=min(3650, max(90, limit * mult)))).strftime("%Y%m%d")

        adj_map: dict[str, float] | None = None
        if api_name == "daily" and iv == "1d":
            with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:
                f_rows = ex.submit(self._ts_call, "daily", {"ts_code": ts_code, "start_date": beg_d, "end_date": end_d})
                f_adj = ex.submit(self._ts_call, "adj_factor", {"ts_code": ts_code, "start_date": beg_d, "end_date": end_d})
                rows = f_rows.result()
                adj_rows = f_adj.result()
            if adj_rows:
                adj_map = {str(a.get("trade_date") or ""): float(a["adj_factor"]) for a in adj_rows if a.get("trade_date") and a.get("adj_factor")}
        else:
            rows = self._ts_call(api_name, {"ts_code": ts_code, "start_date": beg_d, "end_date": end_d})

        if not rows:
            return [], "", ""
        bars = self._ts_rows_to_bars(rows, api_name, adj_map=adj_map)
        if iv in ("1w", "1M"):
            bars = _resample_bars(bars, iv)
        elif raw_bars_needed:
            bars = bars[-limit:]

        nm = ""
        if api_name == "daily":
            sb = self.store.cache_get("ts_stock_basic") or {}
            nm = (sb.get(ts_code) or {}).get("name") or ""
        return bars[-limit:], nm, "Tushare山西网关"

    def _kline_em_fallback(self, secid: str, iv: str, limit: int) -> tuple[list[dict], str, str]:
        klt = {"1d": "101", "1w": "102", "1M": "103", "60m": "60"}.get(iv, "101")
        try:
            url = (
                "https://push2his.eastmoney.com/api/qt/stock/kline/get?"
                + urllib.parse.urlencode({
                    "secid": secid,
                    "fields1": "f1,f2,f3,f4,f5,f6",
                    "fields2": "f51,f52,f53,f54,f55,f56,f57",
                    "klt": klt,
                    "fqt": "1",
                    "end": "20500101",
                    "lmt": str(limit),
                })
            )
            res = _http_json(url, headers=EM_HEADERS, timeout=6.0)
            kd = (res or {}).get("data") or {}
            bars = []
            for ln in (kd.get("klines") or []):
                parts = str(ln).split(",")
                if len(parts) >= 6:
                    bars.append({
                        "time": parts[0][:10],
                        "open": float(parts[1]),
                        "close": float(parts[2]),
                        "high": float(parts[3]),
                        "low": float(parts[4]),
                        "volume": float(parts[5] or 0.0),
                    })
            return bars, str(kd.get("name") or ""), "EastMoneyHistory"
        except Exception:
            return [], "", ""

    def _kline_tencent_fallback(self, secid: str, iv: str, limit: int) -> tuple[list[dict], str]:
        if "." not in secid:
            return [], ""
        mkt, code = secid.split(".", 1)
        tc_sym = ""
        if mkt == "1" and code.isdigit():
            tc_sym = f"sh{code}"
        elif mkt == "0" and code.isdigit():
            tc_sym = f"sz{code}"
        elif mkt == "116" and code.isdigit():
            tc_sym = f"hk{code.zfill(5)}"
        elif mkt in ("105", "106", "107") and code:
            tc_sym = f"us{code}"
        if not tc_sym:
            return [], ""
        tc_iv = {"1d": "day", "1w": "week", "1M": "month"}.get(iv, "day")
        try:
            url = (
                "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?"
                + urllib.parse.urlencode({"param": f"{tc_sym},{tc_iv},,,{limit},qfq"})
            )
            res = _http_json(url, timeout=8.0)
            sdata = ((res or {}).get("data") or {}).get(tc_sym) or {}
            rows = sdata.get(f"qfq{tc_iv}") or sdata.get(tc_iv) or []
            bars = []
            for row in rows:
                if not isinstance(row, list) or len(row) < 5:
                    continue
                bars.append({
                    "time": str(row[0])[:10],
                    "open": float(row[1]),
                    "close": float(row[2]),
                    "high": float(row[3]),
                    "low": float(row[4]),
                    "volume": float(row[5]) if len(row) >= 6 and row[5] not in (None, "") else 0.0,
                })
            return bars[-limit:], "Tencent"
        except Exception:
            return [], ""

    def _kline_coingecko(self, coin_id: str, limit: int) -> tuple[list[dict], str, str]:
        url = (
            f"https://api.coingecko.com/api/v3/coins/{urllib.parse.quote(coin_id)}/market_chart?"
            + urllib.parse.urlencode({"vs_currency": "usd", "days": str(max(30, min(365, limit))), "interval": "daily"})
        )
        res = _http_json(url, timeout=9.0)
        prices = (res or {}).get("prices") or []
        vols = (res or {}).get("total_volumes") or []
        ltz = datetime.datetime.now().astimezone().tzinfo
        vol_by_day = {}
        for ts_ms, v in vols:
            d = datetime.datetime.fromtimestamp(ts_ms / 1000.0, tz=ltz).strftime("%Y-%m-%d")
            vol_by_day[d] = float(v or 0.0)
        by_day: dict[str, float] = {}
        for ts_ms, p in prices:
            d = datetime.datetime.fromtimestamp(ts_ms / 1000.0, tz=ltz).strftime("%Y-%m-%d")
            by_day[d] = float(p)
        bars: list[dict] = []
        prev_c = None
        for d in sorted(by_day.keys()):
            c = by_day[d]
            o = prev_c if prev_c is not None else c
            bars.append({
                "time": d,
                "open": round(o, 4 if o < 10 else 2),
                "high": round(max(o, c), 4 if c < 10 else 2),
                "low": round(min(o, c), 4 if c < 10 else 2),
                "close": round(c, 4 if c < 10 else 2),
                "volume": round(vol_by_day.get(d, 0.0), 2),
            })
            prev_c = c
        return bars[-limit:], coin_id.upper(), "CoinGecko"

    def _kline_cbr(self, pair: str, limit: int) -> tuple[list[dict], str, str]:
        cbr = self._fetch_cbr_rates()
        it = (cbr.get("items") or {}).get(pair)
        if not it:
            return [], pair, "CBR"
        today = cbr.get("date") or datetime.date.today().isoformat()
        cur = float(it.get("price") or 0.0)
        prev = float(it.get("prev_close") or cur)
        d_prev = (datetime.date.fromisoformat(today) - datetime.timedelta(days=1)).isoformat()
        bars = [
            {"time": d_prev, "open": prev, "high": prev, "low": prev, "close": prev, "volume": 0.0},
            {"time": today, "open": prev, "high": max(prev, cur), "low": min(prev, cur), "close": cur, "volume": 0.0},
        ]
        return bars[-limit:], it.get("name") or pair, "CBR"

    def _auto_link_security_entities(self, secid: str, name: str) -> list[dict]:
        """Resolve / link a chart secid to a structured news entity (strong company relation)."""
        store = getattr(self.news_mgr, "store", None)
        if store is None:
            return []
        try:
            rows = store.get_security_entities(secid)
            if rows:
                return rows
        except Exception:
            pass
        alias = _SECID_ENTITY_ALIASES.get(secid)
        meta = self._meta_map.get(secid) or {}
        names: list[str] = []
        name_en = ""
        if alias:
            name_en = alias[0]
            names.extend(alias[1])
        for cand in (name, meta.get("name") or "", alias[0] if alias else ""):
            cand = str(cand or "").strip()
            if cand and cand.lower() not in {x.lower() for x in names}:
                names.append(cand)
        if not names:
            return []
        try:
            eid = store.link_security_entity(
                secid, names[0], name_en=name_en or (names[1] if len(names) > 1 else ""),
                aliases=names[1:], relation="company", weight=1.0,
            )
            if eid:
                return store.get_security_entities(secid)
        except Exception:
            pass
        return []

    def _event_boost_map(self) -> dict[str, float]:
        """Offline event-study calibrated per-event-type impact boost (cached ~10 min)."""
        now_t = time.time()
        with _EVENT_CAL_CACHE_LOCK:
            if self._cal_cache and now_t - self._cal_cache_at < 60.0:
                return self._cal_cache
        try:
            with self.store.con() as c:
                c.execute(
                    """CREATE TABLE IF NOT EXISTS event_calibration (
                           event_type TEXT PRIMARY KEY,
                           avg_abs_ret REAL DEFAULT 0,
                           base_abs_ret REAL DEFAULT 0,
                           boost REAL DEFAULT 0,
                           samples INTEGER DEFAULT 0,
                           updated_at INTEGER DEFAULT 0
                       )"""
                )
                rows = c.execute("SELECT event_type, boost, updated_at FROM event_calibration").fetchall()
            out = {str(r["event_type"]): float(r["boost"] or 0.0) for r in rows}
            last_upd = max([int(r["updated_at"] or 0) for r in rows], default=0)
            with _EVENT_CAL_CACHE_LOCK:
                self._cal_cache = out
                self._cal_cache_at = now_t
            if (not rows
                    or (now_t - last_upd > 6 * 3600)
                    or (len(out) < 8 and now_t - last_upd > 300)):
                threading.Thread(target=self.refresh_event_calibration, daemon=True, name="o2-event-cal").start()
            return out
        except Exception:
            return {}

    def refresh_event_calibration(self, days: int = 120) -> dict:
        """Offline local event-study calibration using market_bars daily returns.

        For each event_type: average |daily return| of a liquid benchmark on event dates vs baseline.
        Stored in event_calibration and used to slightly boost / penalise relevance by event type.
        """
        now_t = int(time.time())
        start_d = (datetime.date.today() - datetime.timedelta(days=int(days))).isoformat()
        try:
            with self.store.con() as c:
                c.execute(
                    """CREATE TABLE IF NOT EXISTS event_calibration (
                           event_type TEXT PRIMARY KEY,
                           avg_abs_ret REAL DEFAULT 0,
                           base_abs_ret REAL DEFAULT 0,
                           boost REAL DEFAULT 0,
                           samples INTEGER DEFAULT 0,
                           updated_at INTEGER DEFAULT 0
                       )"""
                )
                bench = ""
                for cand in ("1.000001", "100.SPX", "100.NDX", "0.399300"):
                    row = c.execute(
                        "SELECT COUNT(*) AS n FROM market_bars WHERE interval='1d' AND secid=? AND trade_date>=?",
                        (cand, start_d),
                    ).fetchone()
                    if row and int(row["n"] or 0) >= 60:
                        bench = cand
                        break
                if not bench:
                    row = c.execute(
                        """SELECT secid, COUNT(*) AS n FROM market_bars
                           WHERE interval='1d' AND trade_date>=?
                           GROUP BY secid ORDER BY n DESC LIMIT 1""",
                        (start_d,),
                    ).fetchone()
                    bench = str(row["secid"]) if row else ""
                if not bench:
                    return {"ok": False, "error": "no benchmark bars"}
                bar_rows = c.execute(
                    """SELECT trade_date, close FROM market_bars
                       WHERE interval='1d' AND secid=? AND trade_date>=? ORDER BY trade_date""",
                    (bench, start_d),
                ).fetchall()
                dates: list[str] = []
                abs_by_date: dict[str, float] = {}
                prev_close = None
                for r in bar_rows:
                    d = str(r["trade_date"])[:10]
                    cl = _num(r["close"], 0.0) or 0.0
                    if prev_close and prev_close > 0 and cl > 0:
                        dates.append(d)
                        abs_by_date[d] = abs(cl / prev_close - 1.0)
                    if cl > 0:
                        prev_close = cl
                if len(dates) < 30:
                    return {"ok": False, "error": "not enough benchmark bars"}
                base = sum(abs_by_date.values()) / len(abs_by_date)
                import bisect as _bisect
                ev_rows = c.execute(
                    """SELECT event_type, published_at FROM news_items
                       WHERE is_canonical=1 AND published_at>=? AND event_type!='' AND event_type IS NOT NULL""",
                    (now_t - int(days) * 86400,),
                ).fetchall()
                buckets: dict[str, list[float]] = {}
                for r in ev_rows:
                    et = str(r["event_type"] or "")
                    if not et:
                        continue
                    d = datetime.datetime.fromtimestamp(int(r["published_at"] or 0)).strftime("%Y-%m-%d")
                    idx = _bisect.bisect_left(dates, d)
                    if idx >= len(dates):
                        continue
                    buckets.setdefault(et, []).append(abs_by_date.get(dates[idx], 0.0))
                c.execute("DELETE FROM event_calibration")
                n_ins = 0
                for et, vals in buckets.items():
                    if len(vals) < 10:
                        continue
                    avg = sum(vals) / len(vals)
                    ratio = (avg / base) if base > 0 else 1.0
                    boost = max(-0.3, min(0.6, (ratio - 1.0) * 0.5))
                    c.execute(
                        "INSERT OR REPLACE INTO event_calibration(event_type, avg_abs_ret, base_abs_ret, boost, samples, updated_at) "
                        "VALUES (?,?,?,?,?,?)",
                        (et, round(avg, 6), round(base, 6), round(boost, 4), len(vals), now_t),
                    )
                    n_ins += 1
            with _EVENT_CAL_CACHE_LOCK:
                self._cal_cache = {}
                self._cal_cache_at = 0.0
            try:
                if self.news_mgr and getattr(self.news_mgr, "store", None):
                    attr_mod.refresh_source_ic_calibration(self.store, self.news_mgr.store, days=days)
            except Exception:
                pass
            return {"ok": True, "benchmark": bench, "types": n_ins}
        except Exception as e:
            return {"ok": False, "error": str(e)}

    def news_feedback(self, secid: str, item_id: int, verdict: str = "irrelevant") -> dict:
        store = getattr(self.news_mgr, "store", None)
        if store is None:
            return {"ok": False, "error": "news store unavailable"}
        try:
            store.record_marker_feedback(secid, int(item_id), verdict)
            return {"ok": True}
        except Exception as e:
            return {"ok": False, "error": str(e)}

    def _news_markers_for_bars(self, secid: str, name: str, bars: list[dict]) -> tuple[list[dict], list[dict]]:
        """K-line news attribution: entity-ID linked, strong/weak split, per-bar bucketed.

        - Stocks & ETFs: strong company matches only, from security_entity_map -> news_item_entities.
        - Indices / commodities / FX / crypto: macro keyword layer keyed by exact secid
          (word-boundary ASCII, no fuzzy substring matching).
        - Per-bar top-N bucketing prevents recent high-impact news from starving older bars;
          user "irrelevant" feedback excludes items per secid; event-type boost comes from
          offline event-study calibration.
        """
        if not self.news_mgr or not bars:
            return [], []

        def _parse_bar_ts(raw_t) -> int | None:
            if isinstance(raw_t, (int, float)):
                return int(raw_t)
            s = str(raw_t or "").strip()
            if not s:
                return None
            if len(s) > 10 and (" " in s or "T" in s):
                try:
                    dt = datetime.datetime.fromisoformat(s.replace(" ", "T"))
                    return int(dt.timestamp())
                except ValueError:
                    pass
            try:
                dt = datetime.datetime.fromisoformat(s[:10]).replace(tzinfo=datetime.datetime.now().astimezone().tzinfo)
                return int(dt.timestamp())
            except ValueError:
                return None

        is_intraday = any(
            isinstance(b.get("time"), (int, float)) or (len(str(b.get("time") or "")) > 10)
            for b in bars[:5]
        )
        bar_keys: list = []
        bar_ts_list: list[int] = []
        bar_key_set: set = set()
        for b in bars:
            raw_t = b.get("time")
            ts_v = _parse_bar_ts(raw_t)
            if ts_v is None:
                continue
            k = raw_t if is_intraday else str(raw_t)[:10]
            if k not in bar_key_set:
                bar_key_set.add(k)
                bar_keys.append(k)
                bar_ts_list.append(ts_v)
        if not bar_keys:
            return [], []
        if len(bar_ts_list) >= 2:
            diffs = sorted(max(60, bar_ts_list[i] - bar_ts_list[i - 1]) for i in range(1, len(bar_ts_list)))
            bar_span_sec = diffs[len(diffs) // 2]
        else:
            bar_span_sec = 86400
        tail_grace_sec = max(bar_span_sec + 86400 * 2, 86400 * 4) if not is_intraday else max(bar_span_sec * 4, 86400)
        start_ts = bar_ts_list[0] - max(bar_span_sec, 86400)
        end_ts = bar_ts_list[-1] + tail_grace_sec

        # Anomaly bars (large move or volume spike)
        rets_by_key: dict = {}
        vols_by_key: dict = {}
        ret_vals: list[float] = []
        vol_vals: list[float] = []
        prev_c = None
        for b in bars:
            raw_t = b.get("time")
            k = raw_t if is_intraday else str(raw_t)[:10]
            c_val = _num(b.get("close"))
            v_val = _num(b.get("volume"), 0.0) or 0.0
            if prev_c and prev_c > 0 and c_val:
                r = (c_val - prev_c) / prev_c
                rets_by_key[k] = r
                ret_vals.append(r)
            if v_val > 0:
                vols_by_key[k] = v_val
                vol_vals.append(v_val)
            if c_val:
                prev_c = c_val
        ret_std = (sum(x * x for x in ret_vals) / max(1, len(ret_vals))) ** 0.5 if ret_vals else 0.015
        avg_vol = (sum(vol_vals) / len(vol_vals)) if vol_vals else 0.0
        anomaly_keys: set = set()
        for k in bar_keys:
            r = abs(rets_by_key.get(k, 0.0))
            v = vols_by_key.get(k, 0.0)
            if r >= max(1.8 * ret_std, 0.02) or (avg_vol > 0 and v >= 2.0 * avg_vol):
                anomaly_keys.add(k)

        def _snap_bar_key(pub_ts: int):
            if is_intraday:
                if pub_ts < bar_ts_list[0] - 3600 or pub_ts > bar_ts_list[-1] + tail_grace_sec:
                    return None
                for k, bts in zip(bar_keys, bar_ts_list):
                    if bts >= pub_ts:
                        return k
                return bar_keys[-1]
            dt = datetime.datetime.fromtimestamp(pub_ts)
            d = dt.strftime("%Y-%m-%d")
            if bar_span_sec >= 5 * 86400:
                if d < bar_keys[0]:
                    return None
                chosen = bar_keys[0]
                for k in bar_keys:
                    if k <= d:
                        chosen = k
                    else:
                        break
                return chosen
            # Daily bar: after-close / weekend snaps to the next trading bar; latest open bar takes tail
            after_close = dt.hour >= 16 or dt.weekday() >= 5
            if not after_close and d in bar_key_set:
                return d
            for k in bar_keys:
                if (k > d) if after_close else (k >= d):
                    return k
            if pub_ts <= bar_ts_list[-1] + tail_grace_sec:
                return bar_keys[-1]
            return None

        store = self.news_mgr.store
        try:
            irrelevant = store.irrelevant_marker_ids(secid)
        except Exception:
            irrelevant = set()

        # Build rich security profile (handles STAR 50, sector ETFs, indices, stocks, commodities, FX)
        profile = attr_mod.build_security_profile(secid, name)
        macro_kws_raw = _symbol_keywords(secid, name)
        scope = "macro" if (macro_kws_raw or profile["asset_class"] in ("index", "etf", "commodity", "fx", "crypto")) else "company"

        try:
            ent_rows = store.get_security_entities(secid)
        except Exception:
            ent_rows = []
        if not ent_rows and profile["asset_class"] in ("stock", "index", "etf"):
            ent_rows = self._auto_link_security_entities(secid, name)

        # Build timestamp windows for anomaly bars (for Move-Driven attribution fallback)
        anomaly_ts_windows: list[tuple[int, int]] = []
        for k, bts in zip(bar_keys, bar_ts_list):
            if k in anomaly_keys:
                anomaly_ts_windows.append((bts - 86400, bts + 86400))

        # Four-layer concentric retrieval: L0 Direct -> L1 Constituent -> L2 35-Topic -> CAUSAL -> MOVE
        rows = attr_mod.fetch_concentric_candidates(
            store,
            secid=secid,
            name=name,
            profile=profile,
            start_ts=start_ts,
            end_ts=end_ts,
            ent_rows=ent_rows,
            legacy_macro_kws=macro_kws_raw,
            anomaly_ts_windows=anomaly_ts_windows,
        )

        # Non-blocking on-demand ticker wire backfill when direct hits are sparse
        l0_cnt = sum(1 for r in rows if r.get("_layer") == "L0")
        if l0_cnt < 3 and profile["asset_class"] in ("stock", "etf", "index"):
            def _on_wire_done(done_sid: str, added_cnt: int) -> None:
                with _NEWS_MARKER_CACHE_LOCK:
                    _NEWS_MARKER_ROWS_CACHE.clear()
                if self.bus is not None:
                    try:
                        self.bus.publish("symbol_news_updated", {"secid": done_sid, "added": added_cnt})
                    except Exception:
                        pass
            attr_mod.trigger_symbol_wire_async(store, secid, name=name, on_done=_on_wire_done, force=False)

        boost_map = self._event_boost_map() if rows else {}
        ev_ic_map, feed_ic_map = attr_mod.load_ic_weights(self.store.con)

        scored: list[tuple[int, dict, object]] = []
        for it in rows:
            try:
                iid = int(it.get("id") or 0)
            except Exception:
                continue
            if iid in irrelevant:
                continue
            layer = str(it.get("_layer") or "L2")
            layer_w = float(it.get("_layer_weight") or 0.6)
            rel = int(round(36 + layer_w * 42))
            imp = int(it.get("impact") or 0)
            if imp >= 4:
                rel += 12
            elif imp >= 3:
                rel += 5
            pub_ts = int(it.get("published_at") or 0)
            bk = _snap_bar_key(pub_ts)
            if bk is None:
                continue
            if bk in anomaly_keys:
                rel += 18
            et = str(it.get("event_type") or "")
            if et:
                rel += int(round(12 * float(boost_map.get(et, 0.0))))
            scored.append((rel, it, bk))
        if not scored:
            return [], []

        by_bar: dict = {}
        for rel, it, bk in scored:
            by_bar.setdefault(bk, []).append((rel, it))

        def _resolve_item_sent(it: dict) -> tuple[str, str]:
            layer = str(it.get("_layer") or "")
            # 1) Signed causal graph explicitly flips polarity for inversely exposed assets (e.g. Oil↑ -> Airlines↓)
            c_sign = int(it.get("_causal_sign") or 0)
            if layer == "CAUSAL" and c_sign != 0:
                return ("bullish" if c_sign > 0 else "bearish"), "causal_graph"
            # 2) Entity-level sentiment on direct match
            es = str(it.get("entity_sentiment") or "").strip().lower()
            if es in ("bullish", "bearish"):
                return es, "entity"
            # 3) Explicit macro asset bucket rules (existing LLM asset_impacts_json + mechanism)
            if macro_kws_raw:
                ms, msrc = _resolve_macro_asset_sentiment(secid, it)
                if ms in ("bullish", "bearish") or msrc in ("asset_llm", "mechanism"):
                    return ms, msrc
            # 4) Item-level sentiment (with geopolitical moral-tone guard)
            raw_s = str(it.get("sentiment") or "neutral").strip().lower()
            if raw_s in ("bullish", "bearish"):
                et_l = str(it.get("event_type") or "").strip().lower()
                if et_l == "geopolitics" and c_sign == 0:
                    return "neutral", "neutral_guard"
                return raw_s, "topic_tone" if layer in ("L1", "L2") else "legacy_tone"
            return "neutral", "neutral_guard"

        _SRC_REL_MULT = {
            "entity": 1.0,
            "asset_llm": 0.95,
            "causal_graph": 0.88,
            "mechanism": 0.80,
            "topic_tone": 0.72,
            "legacy_tone": 0.50,
            "neutral_guard": 0.50,
        }

        def _ev_dict(rel, it, bk, sent_val: str, sent_src: str, eff_w: float, tier_val: int, src_cnt: int, ic_w: float):
            title = (it.get("title_zh") or it.get("title_orig") or "").strip()
            layer = str(it.get("_layer") or "L2")
            attr_tag = str(it.get("_attr_tag") or ("直接提及" if layer == "L0" else "主题关联"))
            return {
                "id": it["id"],
                "time": bk,
                "published_at": int(it.get("published_at") or 0),
                "lang": it.get("lang") or "en",
                "feed_name": it.get("feed_name") or "",
                "tier": tier_val,
                "source_count": src_cnt,
                "title": title,
                "sentiment": sent_val,
                "sentiment_source": sent_src,
                "impact": int(it.get("impact") or 0),
                "weight": round(eff_w, 2),
                "ic_weight": round(ic_w, 2),
                "relevance": rel,
                "anomaly": bk in anomaly_keys,
                "event_type": str(it.get("event_type") or ""),
                "scope": "company" if layer == "L0" else "macro",
                "strong": layer in ("L0", "L1"),
                "attribution_layer": layer,
                "attribution_tag": attr_tag,
                "matched": True,
            }

        # Pre-count distinct feed sources per cluster across fetched rows (for corroboration bonus)
        cluster_feeds: dict[str, set[str]] = {}
        for _rel, it, bk in scored:
            cid_raw = str(it.get("cluster_id") or "").strip()
            ck = f"c:{cid_raw}" if (cid_raw and cid_raw != "0") else ""
            if ck:
                cluster_feeds.setdefault(ck, set()).add(str(it.get("feed_name") or it["id"]))

        markers: list[dict] = []
        all_events: list[tuple[int, dict]] = []
        cluster_seen: dict[str, int] = {}
        for bk in sorted(by_bar.keys(), key=lambda x: str(x)):
            evs_scored = sorted(
                by_bar[bk],
                key=lambda x: (x[0], int(x[1].get("impact") or 0), int(x[1].get("published_at") or 0)),
                reverse=True,
            )[:6]
            day_evs = []
            sum_w = 0.0
            sum_wd = 0.0
            sum_w_abs = 0.0
            max_horizon_h = 24
            rev_hint = False
            tier_best = 3
            for rel, it in evs_scored:
                sent_val, sent_src = _resolve_item_sent(it)
                imp_i = max(0, min(5, int(it.get("impact") or 0)))
                imp_w = _IMPACT_WEIGHTS.get(imp_i, 0.5)
                try:
                    tier_i = max(1, min(3, int(it.get("feed_tier") or 2)))
                except (TypeError, ValueError):
                    tier_i = 2
                tier_w = _TIER_WEIGHTS.get(tier_i, 0.8)
                if tier_i < tier_best:
                    tier_best = tier_i
                cid_raw = str(it.get("cluster_id") or "").strip()
                if cid_raw and cid_raw != "0":
                    ck = f"c:{cid_raw}"
                    src_cnt = max(1, len(cluster_feeds.get(ck) or ()))
                else:
                    norm_t = re.sub(r"\W+", "", (it.get("title_zh") or it.get("title_orig") or "").lower())[:16]
                    ck = f"t:{bk}:{norm_t}" if norm_t else f"id:{it['id']}"
                    src_cnt = 1
                corrob = 1.25 if src_cnt >= 3 else (1.12 if src_cnt == 2 else 1.0)
                occ = cluster_seen.get(ck, 0) + 1
                cluster_seen[ck] = occ
                novelty = 1.0 / (occ ** 1.5)
                et_s = str(it.get("event_type") or "")
                cal_boost = max(-0.35, min(0.5, float(boost_map.get(et_s, 0.0)))) if et_s else 0.0
                rel_mult = _SRC_REL_MULT.get(sent_src, 0.5)
                layer_mult = max(0.35, min(1.0, float(it.get("_layer_weight") or 0.65)))
                ic_ev = float(ev_ic_map.get(et_s, 1.0)) if et_s else 1.0
                ic_fd = float(feed_ic_map.get(str(it.get("feed_name") or ""), 1.0))
                ic_w = max(0.65, min(1.35, (ic_ev + ic_fd) * 0.5))
                eff_w = imp_w * tier_w * corrob * novelty * rel_mult * layer_mult * ic_w * (1.0 + cal_boost)

                base_hh = _HORIZON_HOURS_BY_EVENT.get(et_s, 24)
                if imp_i >= 5:
                    base_hh = int(round(base_hh * 1.25))
                elif imp_i <= 2:
                    base_hh = max(12, int(round(base_hh * 0.6)))
                if base_hh > max_horizon_h:
                    max_horizon_h = base_hh

                txt_check = f"{it.get('title_zh') or ''} {it.get('title_orig') or ''}"
                if _RE_REVERSAL_HINT.search(txt_check):
                    rev_hint = True

                d_sign = _dir_sign(sent_val)
                sum_w += eff_w
                sum_wd += eff_w * d_sign
                sum_w_abs += eff_w * abs(d_sign)

                ev = _ev_dict(rel, it, bk, sent_val, sent_src, eff_w, tier_i, src_cnt, ic_w)
                day_evs.append(ev)
                all_events.append((rel, ev))

            # Bayesian-shrunk net direction score with deadband & disagreement tracking
            alpha = 1.25
            sent_score = sum_wd / (sum_w + alpha) if sum_w > 0 else 0.0
            disagreement = (1.0 - abs(sum_wd) / sum_w_abs) if sum_w_abs > 1e-9 else 0.0
            strength = round(math.log1p(sum_w), 2)
            if sent_score >= 0.22:
                pos, sent_net = "belowBar", "bullish"
            elif sent_score <= -0.22:
                pos, sent_net = "aboveBar", "bearish"
            else:
                pos, sent_net = "aboveBar", "neutral"
            conflicted = bool(sent_net == "neutral" and disagreement >= 0.45 and sum_w_abs >= 1.5)

            imp_max = max(int(e.get("impact") or 0) for e in day_evs)
            if imp_max >= 4:
                importance, color = "important", "#f59e0b"
            elif imp_max >= 2:
                importance, color = "general", "#64748b"
            else:
                importance, color = "normal", "#94a3b8"
            ets = []
            for e in day_evs:
                if e["event_type"] and e["event_type"] not in ets:
                    ets.append(e["event_type"])
            top_layer = day_evs[0].get("attribution_layer", "L2") if day_evs else "L2"
            top_tag = day_evs[0].get("attribution_tag", "") if day_evs else ""
            markers.append({
                "time": bk,
                "position": pos,
                "color": color,
                "shape": "circle",
                "size": 1,
                "text": "讯",
                "news_id": day_evs[0]["id"],
                "count": len(day_evs),
                "impact_max": imp_max,
                "importance": importance,
                "anomaly": bk in anomaly_keys,
                "scope": "company" if top_layer == "L0" else "macro",
                "strong": top_layer in ("L0", "L1"),
                "attribution_layer": top_layer,
                "attribution_tag": top_tag,
                "sentiment": sent_net,
                "sentiment_score": round(sent_score, 2),
                "disagreement": round(disagreement, 2),
                "conflicted": conflicted,
                "strength": strength,
                "reversal_hint": rev_hint,
                "horizon_hours": max_horizon_h,
                "tier_best": tier_best,
                "event_types": ets,
                "events": day_evs[:4],
            })
        all_events.sort(
            key=lambda x: (x[0], int(x[1].get("impact") or 0), int(x[1].get("published_at") or 0)),
            reverse=True,
        )
        return markers[:400], [e for _rel, e in all_events[:30]]

    def refresh_symbol_wire(self, secid: str, name: str = "", force: bool = True) -> dict:
        """On-demand symbol ticker wire backfill + profile summary."""
        if not self.news_mgr or not getattr(self.news_mgr, "store", None):
            return {"ok": False, "error": "新闻引擎未就绪"}
        sid = str(secid or "").strip()
        if not sid:
            return {"ok": False, "error": "secid 不能为空"}
        profile = attr_mod.build_security_profile(sid, name)
        added = attr_mod.fetch_symbol_wire_sync(self.news_mgr.store, sid, name=name, force=force)
        if added > 0:
            with _NEWS_MARKER_CACHE_LOCK:
                _NEWS_MARKER_ROWS_CACHE.clear()
            if self.bus is not None:
                try:
                    self.bus.publish("symbol_news_updated", {"secid": sid, "added": added})
                except Exception:
                    pass
        return {"ok": True, "secid": sid, "added": added, "profile": profile}

    def _kline_local_quant_store(self, secid: str, iv: str, limit: int) -> tuple[list[dict], str, str]:
        """Read locally synced daily bars directly from unified data/o2.sqlite (market_bars)."""
        if iv not in ("1d", "1w", "1M"):
            return [], "", ""
        qdb = self.store.db_path
        if not os.path.isfile(qdb):
            return [], "", ""
        sid = (secid or "").strip()
        cand_syms = [sid]
        if "." in sid:
            mkt, code = sid.split(".", 1)
            if mkt == "1" and code.isdigit():
                cand_syms.append(f"{code}.SH")
            elif mkt == "0" and code.isdigit():
                cand_syms.append(f"{code}.SZ")
            elif mkt in ("105", "106", "107") and code:
                cand_syms.append(code.upper())
            elif mkt == "116" and code.isdigit():
                cand_syms.append(f"{int(code):04d}.HK")
        yf_s = _resolve_yf_symbol(sid)
        if yf_s and yf_s not in cand_syms:
            cand_syms.append(yf_s)
        raw_lim = limit if iv == "1d" else min(4000, limit * (6 if iv == "1w" else 24))
        try:
            with self.store.con() as con:
                ph = ",".join("?" for _ in cand_syms)
                rows = con.execute(
                    f"""SELECT trade_date, open, high, low, close, volume, name, market
                        FROM market_bars
                        WHERE interval = '1d' AND (secid = ? OR symbol IN ({ph}))
                        ORDER BY trade_date DESC LIMIT ?""",
                    [sid, *cand_syms, int(raw_lim)],
                ).fetchall()
        except Exception:
            return [], "", ""
        if len(rows) < 15:
            return [], "", ""
        rows = list(reversed(rows))
        last_d = str(rows[-1]["trade_date"] or "")[:10]
        try:
            age_days = (datetime.date.today() - datetime.date.fromisoformat(last_d)).days
            if age_days > 7:
                return [], "", ""
        except ValueError:
            pass
        bars = [
            {
                "time": str(r["trade_date"])[:10],
                "open": float(r["open"]),
                "high": float(r["high"]),
                "low": float(r["low"]),
                "close": float(r["close"]),
                "volume": float(r["volume"] or 0.0),
            }
            for r in rows
            if r["close"] is not None
        ]
        if iv in ("1w", "1M"):
            bars = _resample_bars(bars, iv)
        nm = str(rows[-1]["name"] or "")
        return bars[-limit:], nm, "本地统一数据库"

    def _publish_kline_updated(self, data: dict, requested_adj: str = "qfq") -> None:
        bus = getattr(self, "bus", None)
        if bus is None or not isinstance(data, dict) or not data.get("ok"):
            return
        bars = data.get("bars") or []
        if not bars:
            return
        try:
            bus.publish("kline_updated", {
                "secid": str(data.get("secid") or ""),
                "symbol": str(data.get("symbol") or ""),
                "interval": str(data.get("interval") or "1d"),
                "adj": str(data.get("adj") or requested_adj or "qfq"),
                "adj_applicable": bool(data.get("adj_applicable", True)),
                "source": str(data.get("source") or ""),
                "last_time": str(bars[-1].get("time") or ""),
                "price": data.get("price"),
                "ts": int(time.time()),
            })
        except Exception:
            pass

    def kline(
        self,
        secid: str,
        interval: str = "1d",
        limit: int = 160,
        name: str = "",
        force: bool = False,
        include_news: bool = True,
        adj: str = "qfq",
        before: str = "",
    ) -> dict:
        raw_sid = (secid or "").strip()
        if not raw_sid:
            raise ValueError("缺少标的代码 secid")
        csym, cmkt, _cac = canonicalize(raw_sid)
        sid = raw_sid if raw_sid in self._meta_map or "." in raw_sid else (to_eastmoney_secid(csym) or raw_sid)
        lim = max(10, min(2500, int(limit or 160)))
        iv = (interval or "1d").strip()
        adj_norm = (adj or "qfq").strip().lower()
        before_s = (before or "").strip()

        # Backward historical cursor page (left-scroll lazy loading): read straight from local Parquet/DataHub
        if before_s:
            mode = str(self.cfg.data.get("market_source_mode") or "auto").strip().lower()
            self.hub_mgr.set_proxy(self.resolve_proxy())
            hub_res = self.data_hub.get_bars(
                csym or sid,
                interval=iv,
                adj=adj_norm,
                before=before_s,
                limit=lim,
                prefer_local=True,
                auto_fetch=True,
                persist=False,
                mode=mode,
            )
            bars = hub_res.get("bars") or []
            source = str(hub_res.get("source") or "local_warehouse")
            has_more = bool(hub_res.get("has_more"))
            resolved_name = (self._meta_map.get(sid) or {}).get("name") or hub_res.get("name") or name or csym or sid
            if not bars and iv in ("1d", "1w", "1M"):
                lbars, lnm, lsrc = self._kline_local_quant_store(sid, iv, lim + 200)
                if lbars:
                    cut = [b for b in lbars if str(b.get("time") or "")[:10] < before_s[:10]]
                    has_more = len(cut) > lim
                    bars = cut[-lim:]
                    source = lsrc
                    if not name and lnm:
                        resolved_name = (self._meta_map.get(sid) or {}).get("name") or lnm
            out_before = {
                "ok": True,
                "secid": sid,
                "symbol": csym or sid,
                "name": resolved_name,
                "interval": iv,
                "adj": adj_norm,
                "adj_actual": hub_res.get("adj_actual") or adj_norm,
                "adj_method": hub_res.get("adj_method") or "warehouse",
                "source": source,
                "before": before_s,
                "has_more": has_more,
                "bars": bars,
                "indicators": {},
                "markers": [],
                "news_events": [],
            }
            if hub_res.get("provider_attempts"):
                out_before["provider_attempts"] = hub_res.get("provider_attempts")
                out_before["fallback_used"] = hub_res.get("fallback_used", False)
            return _enrich_kline_quality(out_before, adj_norm)

        ck = f"kline:{sid}:{iv}:{adj_norm}:{lim}"
        data = None if force else self.store.cache_get(ck)
        if not data and not force:
            # Instant Stale-While-Revalidate: return stale cached K-line immediately (<2ms)
            # and refresh asynchronously in single-flight background thread so symbol switching never blocks.
            stale_hit = self.store.cache_get(ck, allow_stale=True)
            if isinstance(stale_hit, dict) and stale_hit.get("bars"):
                data = dict(stale_hit)
                data["_stale"] = True
                if not hasattr(self, "_kline_swr_lock"):
                    self._kline_swr_lock = threading.Lock()
                    self._kline_swr_inflight: set[str] = set()
                with self._kline_swr_lock:
                    if ck not in self._kline_swr_inflight:
                        self._kline_swr_inflight.add(ck)

                        def _bg_refresh_kline(
                            _sid=raw_sid, _iv=iv, _lim=lim, _nm=name, _adj=adj_norm, _ck=ck
                        ):
                            try:
                                fresh = self.kline(_sid, interval=_iv, limit=_lim, name=_nm, force=True, include_news=False, adj=_adj)
                                if isinstance(fresh, dict) and fresh.get("ok") and fresh.get("bars"):
                                    self._publish_kline_updated(fresh, _adj)
                            except Exception:
                                pass
                            finally:
                                with self._kline_swr_lock:
                                    self._kline_swr_inflight.discard(_ck)

                        threading.Thread(target=_bg_refresh_kline, daemon=True, name=f"o2-kl-swr-{sid[:12]}").start()
        if not data:
            bars: list[dict] = []
            meta_nm = (self._meta_map.get(sid) or {}).get("name") or ""
            resolved_name = meta_nm or name or csym or sid
            source = ""
            has_more = True
            mode = str(self.cfg.data.get("market_source_mode") or "auto").strip().lower()
            self.hub_mgr.set_proxy(self.resolve_proxy())

            def _is_meaningful_name(cand: str) -> bool:
                s = str(cand or "").strip()
                if not s:
                    return False
                up = s.upper()
                return up not in {sid.upper(), (csym or "").upper(), raw_sid.upper()}

            # Primary: Unified DataHub (local Parquet+DuckDB if fresh -> multi-source free + cold/hot merge)
            hub_res = self.data_hub.get_bars(
                csym or sid,
                interval=iv,
                adj=adj_norm,
                limit=lim,
                prefer_local=True,
                auto_fetch=True,
                persist=False,
                mode=mode,
            )
            if hub_res.get("ok") and hub_res.get("bars"):
                bars = hub_res["bars"]
                source = str(hub_res.get("source") or "data_hub")
                if "has_more" in hub_res:
                    has_more = bool(hub_res["has_more"])
                hub_nm = str(hub_res.get("name") or "").strip()
                if not meta_nm and _is_meaningful_name(hub_nm):
                    resolved_name = hub_nm

            # Safety-net fallback to legacy direct fetchers if DataHub could not resolve an exotic code
            if not bars and iv in ("1d", "1w", "1M"):
                lbars, lnm, lsrc = self._kline_local_quant_store(sid, iv, lim)
                if lbars:
                    bars = lbars
                    source = lsrc
                    has_more = len(lbars) >= lim
                    if not meta_nm and _is_meaningful_name(lnm):
                        resolved_name = lnm
            if not bars:
                if sid.startswith("CBR."):
                    bars, cname, source = self._kline_cbr(sid, lim)
                    has_more = False
                    if not meta_nm and _is_meaningful_name(cname):
                        resolved_name = cname
                elif sid.startswith("CG."):
                    bars, cname, source = self._kline_coingecko(sid[3:], lim)
                    has_more = False
                    if not meta_nm and _is_meaningful_name(cname):
                        resolved_name = cname
                else:
                    cand_bars, nm_p, src_p = self._kline_em_fallback(sid, iv, lim)
                    if cand_bars:
                        bars, source = cand_bars, src_p
                        has_more = len(cand_bars) >= lim
                        if not meta_nm and _is_meaningful_name(nm_p):
                            resolved_name = nm_p

            if not bars:
                stale = self.store.cache_get(ck, allow_stale=True)
                if stale:
                    data = stale
                else:
                    return {"ok": False, "error": f"暂无 {raw_sid} ({iv}) 行情K线数据", "secid": sid, "symbol": csym}
            else:
                ind = _calc_indicators(bars)
                last_b = bars[-1]
                prev_b = bars[-2] if len(bars) >= 2 else last_b
                chg = round(last_b["close"] - prev_b["close"], 4)
                pct = round((chg / prev_b["close"]) * 100.0, 2) if prev_b["close"] else 0.0
                data = {
                    "ok": True,
                    "secid": sid,
                    "symbol": csym or sid,
                    "name": resolved_name,
                    "interval": iv,
                    "adj": adj_norm,
                    "adj_actual": hub_res.get("adj_actual") or adj_norm,
                    "adj_method": hub_res.get("adj_method") or "warehouse",
                    "source": source,
                    "has_more": has_more,
                    "price": last_b["close"],
                    "chg": chg,
                    "pct": pct,
                    "bars": bars,
                    "indicators": ind,
                }
                if hub_res.get("provider_attempts"):
                    data["provider_attempts"] = hub_res.get("provider_attempts")
                    data["fallback_used"] = hub_res.get("fallback_used", False)
                if hub_res.get("has_more") is not None:
                    data["has_more"] = bool(hub_res.get("has_more"))
                ttl = 30 if iv == "5m" else (45 if iv in ("15m", "30m", "60m") else 90)
                self.store.cache_set(ck, data, ttl=ttl)
                # Mirror cache key between qfq and none for non-adjustable instruments (indices/FX/futures/crypto)
                if str(data.get("adj_actual") or "").lower() in ("n/a", "not_applicable") and adj_norm in ("qfq", "none"):
                    alt_adj = "none" if adj_norm == "qfq" else "qfq"
                    self.store.cache_set(f"kline:{sid}:{iv}:{alt_adj}:{lim}", data, ttl=ttl)
                if iv == "1d" and source and source not in ("本地统一数据库", "local_warehouse"):
                    sym_store = csym or sid
                    mkt_store = cmkt or ("CN_STOCK" if _is_cn_secid(sid) else "GLOBAL")
                    self.store.save_bars(sid, sym_store, resolved_name, mkt_store, "1d", bars, source)

        if "has_more" not in data:
            data = {**data, "has_more": True}
        # Merge any newer live-aggregated 5m bars from TerminalDataBus (bridges exchange-delayed REST feeds like Yahoo ^FTSE)
        if iv == "5m" and adj_norm != "hfq" and not before_s:
            bus = getattr(self, "bus", None)
            agg = getattr(bus, "bar_agg", None) if bus is not None else None
            if agg is not None and isinstance(data.get("bars"), list) and data["bars"]:
                rest_last_t = str(data["bars"][-1].get("time") or "")
                extra = agg.get_recent_bars(sid, after_time=rest_last_t)
                if extra:
                    merged_bars = list(data["bars"])
                    for eb in extra:
                        merged_bars.append({
                            "time": eb["time"],
                            "open": eb["open"],
                            "high": eb["high"],
                            "low": eb["low"],
                            "close": eb["close"],
                            "volume": eb.get("volume", 0.0),
                        })
                    data = {**data, "bars": merged_bars[-lim:], "price": merged_bars[-1]["close"]}
        data = _enrich_kline_quality(dict(data), adj_norm)
        # Prefer authoritative instrument name over stale caller-provided label
        known_nm = (self._meta_map.get(sid) or {}).get("name")
        if known_nm:
            data["name"] = known_nm
        if not include_news:
            return {**data, "markers": [], "news_events": []}
        markers, events = self._news_markers_for_bars(sid, data.get("name") or name or sid, data.get("bars") or [])
        return {**data, "markers": markers, "news_events": events}

    # Official 31 Shenwan 2021 Level-1 A-share industry boards (mutually exclusive, 100% coverage)
    _SW_L1_BOARDS: list[tuple[str, str]] = [
        ("BK1283", "银行"), ("BK1201", "电子"), ("BK1203", "非银金融"), ("BK1216", "医药生物"),
        ("BK1215", "通信"), ("BK1200", "电力设备"), ("BK0464", "石油石化"), ("BK1205", "机械设备"),
        ("BK0427", "公用事业"), ("BK0438", "食品饮料"), ("BK0478", "有色金属"), ("BK1211", "汽车"),
        ("BK1206", "基础化工"), ("BK1207", "计算机"), ("BK1210", "交通运输"), ("BK1204", "国防军工"),
        ("BK0437", "煤炭"), ("BK0456", "家用电器"), ("BK0486", "传媒"), ("BK1202", "房地产"),
        ("BK1209", "建筑装饰"), ("BK0433", "农林牧渔"), ("BK1213", "商贸零售"), ("BK0479", "钢铁"),
        ("BK1208", "建筑材料"), ("BK0436", "纺织服饰"), ("BK1212", "轻工制造"), ("BK1214", "社会服务"),
        ("BK0728", "环保"), ("BK1035", "美容护理"), ("BK1217", "综合"),
    ]

    def _sectors_eastmoney_sw_l1(self) -> list[dict]:
        """Fetch live real-time Shenwan Level-1 (31 industries) from EastMoney in a single request."""
        secids = ",".join(f"90.{code}" for code, _ in self._SW_L1_BOARDS)
        sw_names = {nm for _, nm in self._SW_L1_BOARDS}
        hdrs = {
            "User-Agent": USER_AGENT,
            "Referer": "https://quote.eastmoney.com/center/boardlist.html",
            "Accept": "*/*",
        }
        qs_ulist = urllib.parse.urlencode({
            "fltt": "2",
            "invt": "2",
            "ut": "bd1d9ddb04089700cf9c27f6f7426281",
            "fields": "f2,f3,f4,f6,f12,f14,f20,f62,f104,f105,f128,f136",
            "secids": secids,
        })
        diffs: list[dict] = []
        for host in ("push2.eastmoney.com", "82.push2.eastmoney.com", "push2delay.eastmoney.com"):
            try:
                res = _http_json(f"https://{host}/api/qt/ulist.np/get?{qs_ulist}", headers=hdrs, timeout=6.0)
                cand = ((res or {}).get("data") or {}).get("diff") or []
                if len(cand) >= 20:
                    diffs = cand
                    break
            except Exception:
                continue

        # Secondary EastMoney query: single clist page filtered strictly to Shenwan L1 names
        if not diffs:
            qs_clist = urllib.parse.urlencode({
                "pn": "1",
                "pz": "100",
                "po": "1",
                "np": "1",
                "ut": "bd1d9ddb04089700cf9c27f6f7426281",
                "fltt": "2",
                "invt": "2",
                "fid": "f20",
                "fs": "m:90+t:2+f:!50",
                "fields": "f2,f3,f4,f6,f12,f14,f20,f62,f104,f105,f128,f136",
            })
            for host in ("push2.eastmoney.com", "82.push2.eastmoney.com"):
                try:
                    res = _http_json(f"https://{host}/api/qt/clist/get?{qs_clist}", headers=hdrs, timeout=6.0)
                    raw = ((res or {}).get("data") or {}).get("diff") or []
                    dedup: dict[str, dict] = {}
                    for d in raw:
                        nm = str(d.get("f14") or "").strip()
                        if nm in sw_names:
                            prev = dedup.get(nm)
                            if not prev or (_num(d.get("f20"), 0.0) or 0.0) > (_num(prev.get("f20"), 0.0) or 0.0):
                                dedup[nm] = d
                    if len(dedup) >= 15:
                        diffs = list(dedup.values())
                        break
                except Exception:
                    continue

        items: list[dict] = []
        for d in diffs:
            nm = str(d.get("f14") or "").strip()
            if not nm:
                continue
            pct_val = _num(d.get("f3"))
            if pct_val is None:
                continue
            up_c = int(_num(d.get("f104"), 0.0) or 0)
            dn_c = int(_num(d.get("f105"), 0.0) or 0)
            inflow_raw = _num(d.get("f62"))
            items.append({
                "code": str(d.get("f12") or nm),
                "name": nm,
                "price": round(_num(d.get("f2"), 0.0) or 0.0, 2),
                "pct": round(pct_val, 2),
                "chg": round(_num(d.get("f4"), 0.0) or 0.0, 2),
                "mkt_cap": round(_num(d.get("f20"), 0.0) or 1.0, 0),
                "amount": round(_num(d.get("f6"), 0.0) or 0.0, 0),
                "net_inflow": round(inflow_raw, 0) if inflow_raw is not None else None,
                "up_count": up_c,
                "down_count": dn_c,
                "stock_count": up_c + dn_c,
                "lead_stock": str(d.get("f128") or ""),
                "lead_pct": round(_num(d.get("f136"), 0.0) or 0.0, 2),
            })
        items.sort(key=lambda x: x["mkt_cap"], reverse=True)
        return items

    def _sectors_sina_live(self) -> list[dict]:
        """Fetch live real-time industry boards from Sina Finance (reliable low-latency backup)."""
        url = "https://vip.stock.finance.sina.com.cn/q/view/newSinaHy.php"
        hdrs = {"User-Agent": USER_AGENT, "Referer": "https://finance.sina.com.cn/", "Connection": "close"}
        req = urllib.request.Request(url, headers=hdrs)
        with urllib.request.urlopen(req, timeout=7.0) as r:
            txt = r.read().decode("gbk", errors="replace")
        eq_idx = txt.find("=")
        if eq_idx < 0:
            return []
        obj = json.loads(txt[eq_idx + 1 :].strip().rstrip(";"))
        items: list[dict] = []
        for code, raw in (obj or {}).items():
            parts = str(raw).split(",")
            if len(parts) < 13:
                continue
            nm = parts[1].strip()
            cnt = int(_num(parts[2], 0.0) or 0)
            avg_px = _num(parts[3], 0.0) or 0.0
            chg = _num(parts[4], 0.0) or 0.0
            pct = _num(parts[5], 0.0) or 0.0
            amt = _num(parts[7], 0.0) or 0.0
            lead_pct = _num(parts[9], 0.0) or 0.0
            lead_nm = parts[12].strip()
            if not nm or cnt <= 0:
                continue
            # Use turnover + constituent count to produce realistic area weight when mkt_cap isn't provided
            est_cap = max(amt * 40.0, float(cnt) * 8e9, 1.0)
            items.append({
                "code": str(code),
                "name": nm,
                "price": round(avg_px, 2),
                "pct": round(pct, 2),
                "chg": round(chg, 2),
                "mkt_cap": round(est_cap, 0),
                "amount": round(amt, 0),
                "net_inflow": None,
                "up_count": 0,
                "down_count": 0,
                "stock_count": cnt,
                "lead_stock": lead_nm,
                "lead_pct": round(lead_pct, 2),
            })
        items.sort(key=lambda x: x["amount"], reverse=True)
        return items

    def sectors(self, limit: int = 36, force: bool = False) -> dict:
        lim = max(8, min(60, int(limit or 36)))
        ck = f"sectors_v2:{lim}"
        if not force:
            cached = self.store.cache_get(ck)
            if cached:
                return cached

        now_ts = int(time.time())
        today_dt = datetime.date.today()
        eff_dt = today_dt
        while eff_dt.weekday() >= 5:
            eff_dt -= datetime.timedelta(days=1)
        today_iso = eff_dt.isoformat()
        now_hm = datetime.datetime.now().strftime("%H:%M")

        # Priority 1: Live real-time EastMoney 31 Shenwan Level-1 industries (mutually exclusive + real net inflow)
        try:
            em_items = self._sectors_eastmoney_sw_l1()
            if em_items:
                out = {
                    "ok": True,
                    "items": em_items[:lim],
                    "source": "申万一级",
                    "taxonomy": "sw_l1",
                    "is_live": today_dt.weekday() < 5,
                    "trade_date": today_iso,
                    "quote_time": now_hm,
                    "updated_at": now_ts,
                }
                self.store.cache_set(ck, out, ttl=45)
                self.store.save_sector_snapshots(today_iso, "sw_l1", em_items[:lim], "EastMoney·申万一级", today_dt.weekday() < 5)
                return out
        except Exception:
            pass

        # Priority 1.5 (Non-trading hours / Weekend / Holiday): Last open trading day's saved sw_l1 snapshot with full net_inflow
        now_dt = datetime.datetime.now()
        cn_live_window = (now_dt.weekday() < 5) and (920 <= now_dt.hour * 100 + now_dt.minute <= 1515)
        if not cn_live_window:
            try:
                with self.store.con() as c:
                    row_td = c.execute(
                        """SELECT trade_date FROM sector_snapshots
                           WHERE taxonomy='sw_l1' AND ABS(COALESCE(net_inflow, 0)) > 100000
                           ORDER BY trade_date DESC, updated_at DESC LIMIT 1"""
                    ).fetchone()
                    if row_td:
                        snap_td = str(row_td[0])
                        rows = c.execute(
                            """SELECT sector_code, sector_name, price, pct, chg, mkt_cap, amount,
                                      net_inflow, up_count, down_count, stock_count, lead_stock, lead_pct
                               FROM sector_snapshots
                               WHERE taxonomy='sw_l1' AND trade_date=?
                               ORDER BY amount DESC LIMIT ?""",
                            (snap_td, lim),
                        ).fetchall()
                        if rows:
                            try:
                                d_s = datetime.date.fromisoformat(snap_td[:10])
                                while d_s.weekday() >= 5:
                                    d_s -= datetime.timedelta(days=1)
                                snap_td = d_s.isoformat()
                            except Exception:
                                pass
                            snap_items = [{
                                "code": r[0] or "",
                                "name": r[1] or "",
                                "price": float(r[2] or 0.0),
                                "pct": float(r[3] or 0.0),
                                "chg": float(r[4] or 0.0),
                                "mkt_cap": float(r[5] or 0.0),
                                "amount": float(r[6] or 0.0),
                                "net_inflow": float(r[7] or 0.0),
                                "up_count": int(r[8] or 0),
                                "down_count": int(r[9] or 0),
                                "stock_count": int(r[10] or 0),
                                "lead_stock": r[11] or "",
                                "lead_pct": float(r[12] or 0.0),
                            } for r in rows]
                            out = {
                                "ok": True,
                                "items": snap_items,
                                "source": f"申万一级 · {snap_td[5:10]}",
                                "taxonomy": "sw_l1",
                                "is_live": False,
                                "trade_date": snap_td,
                                "quote_time": "收盘",
                                "updated_at": now_ts,
                            }
                            self.store.cache_set(ck, out, ttl=120)
                            return out
            except Exception:
                pass

        # Priority 2: Live real-time Sina Finance industry boards
        try:
            sina_items = self._sectors_sina_live()
            if sina_items:
                out = {
                    "ok": True,
                    "items": sina_items[:lim],
                    "source": "新浪行业",
                    "taxonomy": "sina_hy",
                    "is_live": True,
                    "trade_date": today_iso,
                    "quote_time": now_hm,
                    "updated_at": now_ts,
                }
                self.store.cache_set(ck, out, ttl=45)
                self.store.save_sector_snapshots(today_iso, "sina_hy", sina_items[:lim], "Sina·实时行业", True)
                return out
        except Exception:
            pass

        # Priority 3: Offline EOD fallback via Tushare daily + daily_basic (honestly marked EOD, no fake net_inflow)
        try:
            td = self._ts_latest_trade_date()
            if td:
                with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
                    f_sb = ex.submit(self._ts_stock_basic)
                    f_dl = ex.submit(self._ts_call, "daily", {"trade_date": td}, "ts_code,close,pct_chg,amount", 10.0)
                    f_db = ex.submit(self._ts_call, "daily_basic", {"trade_date": td}, "ts_code,circ_mv,total_mv", 10.0)
                    sb = f_sb.result()
                    dl_rows = f_dl.result()
                    db_rows = f_db.result()
                if sb and dl_rows:
                    mv_map = {
                        str(r["ts_code"]): (_num(r.get("circ_mv"), 0.0) or _num(r.get("total_mv"), 0.0) or 0.0)
                        for r in (db_rows or [])
                        if r.get("ts_code")
                    }
                    agg: dict[str, dict] = {}
                    for r in dl_rows:
                        tc = str(r.get("ts_code") or "")
                        info = sb.get(tc)
                        if not info:
                            continue
                        ind = info.get("industry") or "综合"
                        pct = _num(r.get("pct_chg"), 0.0) or 0.0
                        amt = (_num(r.get("amount"), 0.0) or 0.0) * 1000.0
                        mv = mv_map.get(tc, 0.0) * 10000.0
                        w = mv if mv > 0 else max(amt, 1.0)
                        b = agg.setdefault(ind, {"w_sum": 0.0, "w_pct": 0.0, "mkt_cap": 0.0, "cnt": 0, "up": 0, "dn": 0, "amt": 0.0, "lead_nm": "", "lead_pct": -999.0})
                        b["w_sum"] += w
                        b["w_pct"] += w * pct
                        b["mkt_cap"] += mv if mv > 0 else amt
                        b["amt"] += amt
                        b["cnt"] += 1
                        if pct > 0:
                            b["up"] += 1
                        elif pct < 0:
                            b["dn"] += 1
                        if pct > b["lead_pct"]:
                            b["lead_pct"] = pct
                            b["lead_nm"] = info.get("name") or tc
                    items = []
                    for ind, b in agg.items():
                        if b["cnt"] == 0 or b["w_sum"] <= 0:
                            continue
                        pct_avg = b["w_pct"] / b["w_sum"]
                        items.append({
                            "code": ind,
                            "name": ind,
                            "price": 0.0,
                            "pct": round(pct_avg, 2),
                            "chg": round(pct_avg, 2),
                            "mkt_cap": round(b["mkt_cap"], 0) or 1.0,
                            "amount": round(b["amt"], 0),
                            "net_inflow": None,
                            "up_count": b["up"],
                            "down_count": b["dn"],
                            "stock_count": b["cnt"],
                            "lead_stock": b["lead_nm"],
                            "lead_pct": round(b["lead_pct"], 2) if b["lead_pct"] > -900 else 0.0,
                        })
                    items.sort(key=lambda x: x["mkt_cap"], reverse=True)
                    if items:
                        td_iso = _iso_date(td)
                        out = {
                            "ok": True,
                            "items": items[:lim],
                            "source": f"Tushare 收盘 {td_iso}",
                            "taxonomy": "ts_ind",
                            "is_live": False,
                            "trade_date": td_iso,
                            "quote_time": td_iso,
                            "updated_at": now_ts,
                        }
                        self.store.cache_set(ck, out, ttl=300)
                        self.store.save_sector_snapshots(td_iso, "ts_ind", items[:lim], "Tushare·收盘", False)
                        return out
        except Exception:
            pass

        stale = self.store.cache_get(ck, allow_stale=True)
        if stale:
            return stale
        return {"ok": False, "error": "暂无法获取行业板块行情", "items": []}

    def movers(self, limit: int = 15, force: bool = False) -> dict:
        lim = max(5, min(30, int(limit or 15)))
        if not force:
            cached = self.store.cache_get(f"movers:{lim}")
            if cached:
                return cached

        # Priority 1: Live built-in free multi-source movers via DataProviderManager (zero Tushare dependency)
        try:
            hub_mv, mv_src = self.hub_mgr.fetch_movers(limit=lim)
            if any(hub_mv.values()):
                out = {
                    "ok": True,
                    "gainers": hub_mv.get("gainers") or [],
                    "losers": hub_mv.get("losers") or [],
                    "active": hub_mv.get("active") or [],
                    "source": mv_src or "eastmoney",
                    "updated_at": int(time.time()),
                }
                self.store.cache_set(f"movers:{lim}", out, ttl=60)
                self.store.save_movers_snapshots(datetime.date.today().isoformat(), out, mv_src or "EastMoney")
                return out
        except Exception:
            pass

        # Priority 2: Optional external Tushare EOD fallback (only when configured)
        td = self._ts_latest_trade_date()
        if td:
            with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:
                f_sb = ex.submit(self._ts_stock_basic)
                f_dl = ex.submit(self._ts_call, "daily", {"trade_date": td}, "ts_code,close,change,pct_chg,amount", 10.0)
                sb = f_sb.result()
                dl_rows = f_dl.result()
            if dl_rows:
                norm: list[dict] = []
                for r in dl_rows:
                    tc = str(r.get("ts_code") or "")
                    if "." not in tc:
                        continue
                    code, suf = tc.split(".", 1)
                    if suf not in ("SH", "SZ"):
                        continue
                    mkt_prefix = "1" if suf == "SH" else "0"
                    price = _num(r.get("close"))
                    if price is None:
                        continue
                    norm.append({
                        "secid": f"{mkt_prefix}.{code}",
                        "symbol": tc,
                        "name": (sb.get(tc) or {}).get("name") or code,
                        "price": price,
                        "pct": round(_num(r.get("pct_chg"), 0.0) or 0.0, 2),
                        "chg": round(_num(r.get("change"), 0.0) or 0.0, 2),
                        "amount": round((_num(r.get("amount"), 0.0) or 0.0) * 1000.0, 0),
                    })
                if norm:
                    out = {
                        "ok": True,
                        "gainers": sorted(norm, key=lambda x: x["pct"], reverse=True)[:lim],
                        "losers": sorted(norm, key=lambda x: x["pct"])[:lim],
                        "active": sorted(norm, key=lambda x: x["amount"], reverse=True)[:lim],
                        "source": "ext:tushare (EOD)",
                        "trade_date": td,
                        "updated_at": int(time.time()),
                    }
                    self.store.cache_set(f"movers:{lim}", out, ttl=300)
                    self.store.save_movers_snapshots(_iso_date(td), out, "Tushare")
                    return out

        stale = self.store.cache_get(f"movers:{lim}", allow_stale=True)
        if stale:
            return stale
        return {"ok": False, "error": "暂无法获取涨跌异动榜", "gainers": [], "losers": [], "active": []}

    def macro(self, force: bool = False) -> dict:
        if not force:
            cached = self.store.cache_get("macro")
            if cached:
                return cached

        def _treasury() -> dict:
            # 1) Constant-maturity US Treasury yields (2Y/5Y/10Y/30Y) via EastMoney daily curve
            cm_items: list[dict] = []
            cm_date = ""
            try:
                em_u = (
                    "https://datacenter-web.eastmoney.com/api/data/v1/get?"
                    "reportName=RPTA_WEB_TREASURYYIELD&"
                    "columns=SOLAR_DATE,EMG00001306,EMG00001308,EMG00001310,EMG00001312&"
                    "pageNumber=1&pageSize=10&sortColumns=SOLAR_DATE&sortTypes=-1"
                )
                em_res = _http_json(em_u, timeout=8.0)
                em_rows = ((em_res or {}).get("result") or {}).get("data") or []
                for row in em_rows:
                    r2 = _num(row.get("EMG00001306"))
                    r5 = _num(row.get("EMG00001308"))
                    r10 = _num(row.get("EMG00001310"))
                    r30 = _num(row.get("EMG00001312"))
                    if r10 is not None or r2 is not None:
                        cm_date = str(row.get("SOLAR_DATE") or "")[:10]
                        for tenor, lbl, val in (
                            ("2Y", "US 2Y", r2),
                            ("5Y", "US 5Y", r5),
                            ("10Y", "US 10Y", r10),
                            ("30Y", "US 30Y", r30),
                        ):
                            if val is not None:
                                cm_items.append({"tenor": tenor, "label": lbl, "rate": round(val, 3), "date": cm_date})
                        break
            except Exception:
                pass

            # 2) US Treasury Fiscal Data avg interest rates (adds 3M T-Bills proxy or serves as fallback)
            fd_items: list[dict] = []
            fd_date = ""
            tbill_rate = None
            try:
                res = _http_json(
                    "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/avg_interest_rates?sort=-record_date&page[size]=25",
                    timeout=9.0,
                )
                rows = (res or {}).get("data") or []
                fd_date = rows[0].get("record_date", "") if rows else ""
                for r in rows:
                    if r.get("record_date") != fd_date:
                        continue
                    desc = str(r.get("security_desc") or "")
                    rate = _num(r.get("avg_interest_rate_amt"), 0.0)
                    if desc == "Treasury Bills" and rate:
                        tbill_rate = round(rate, 3)
                    fd_items.append({"label": desc, "rate": rate, "date": fd_date})
                order_pref = ["Treasury Bills", "Treasury Notes", "Treasury Bonds", "Treasury Inflation-Protected Securities (TIPS)", "Treasury Floating Rate Notes (FRN)", "Total Marketable"]
                rank = {k: i for i, k in enumerate(order_pref)}
                fd_items.sort(key=lambda x: rank.get(x["label"], 99))
            except Exception:
                pass

            if cm_items:
                if tbill_rate is not None:
                    cm_items.insert(0, {"tenor": "3M", "label": "US 3M", "rate": tbill_rate, "date": fd_date or cm_date})
                return {"date": cm_date, "rates": cm_items, "source": "EastMoney+TreasuryFiscalData" if tbill_rate is not None else "EastMoney"}
            return {"date": fd_date, "rates": fd_items[:8], "source": "TreasuryFiscalData"}

        def _frankfurter() -> dict:
            try:
                res = _http_json("https://api.frankfurter.dev/v1/latest?base=USD&symbols=CNY,EUR,JPY,GBP,HKD,CHF", timeout=8.0)
                return {"date": res.get("date", ""), "rates": res.get("rates") or {}, "source": "Frankfurter"}
            except Exception:
                return {"date": "", "rates": {}, "source": "Frankfurter"}

        def _fred_extra() -> list[dict]:
            conn = self._find_connector("fred")
            key = str((conn or {}).get("api_key") or "").strip()
            if not key:
                return []
            series = [
                ("FEDFUNDS", "联邦基金利率"),
                ("SOFR", "SOFR隔夜利率"),
                ("DGS10", "美债10Y收益率"),
                ("DGS2", "美债2Y收益率"),
                ("T10Y2Y", "美债10Y-2Y利差"),
                ("VIXCLS", "VIX恐慌指数"),
                ("WALCL", "美联储总资产(百万$)"),
                ("WTREGEN", "财政部TGA账户(百万$)"),
                ("RRPONTSYD", "隔夜逆回购RRP(十亿$)"),
                ("CPIAUCSL", "美国CPI"),
            ]
            def _fetch_one_fred(item: tuple[str, str]):
                sid, lbl = item
                try:
                    u = (
                        "https://api.stlouisfed.org/fred/series/observations?"
                        + urllib.parse.urlencode({"series_id": sid, "api_key": key, "file_type": "json", "sort_order": "desc", "limit": "2"})
                    )
                    r = _http_json(u, timeout=7.0)
                    obs = [o for o in ((r or {}).get("observations") or []) if o.get("value") not in (None, ".")]
                    if obs:
                        return {"id": sid, "label": lbl, "value": obs[0]["value"], "date": obs[0]["date"]}, _num(obs[0]["value"])
                except Exception:
                    pass
                return None, None

            out = []
            raw_map: dict[str, float] = {}
            with concurrent.futures.ThreadPoolExecutor(max_workers=5) as fex:
                for rec, fv in fex.map(_fetch_one_fred, series):
                    if rec:
                        out.append(rec)
                        if fv is not None:
                            raw_map[rec["id"]] = fv
            if "WALCL" in raw_map and "WTREGEN" in raw_map:
                rrp_mn = (raw_map.get("RRPONTSYD") or 0.0) * 1000.0
                net_liq_tn = (raw_map["WALCL"] - raw_map["WTREGEN"] - rrp_mn) / 1e6
                out.insert(0, {
                    "id": "NET_LIQ",
                    "label": "美元净流动性(万亿$)",
                    "value": f"{net_liq_tn:.3f}",
                    "date": out[0]["date"] if out else "",
                })
            return out

        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
            ft = ex.submit(_treasury)
            ff = ex.submit(_frankfurter)
            fc = ex.submit(self._fetch_cbr_rates)
            fd = ex.submit(_fred_extra)
            out = {
                "ok": True,
                "treasury": ft.result(),
                "fx": ff.result(),
                "cbr": fc.result(),
                "fred": fd.result(),
                "updated_at": int(time.time()),
            }
        self.store.cache_set("macro", out, ttl=300)
        self.store.save_macro_indicators(out)
        return out

    def geopolitics(self, force: bool = False) -> dict:
        if not force:
            cached = self.store.cache_get("geopolitics")
            if cached and all(isinstance(e, dict) and "outcomes" in e for e in (cached.get("events") or [])):
                return cached

        def _parse_json_list(val) -> list:
            if isinstance(val, list):
                return val
            if isinstance(val, str) and val.strip():
                try:
                    p = json.loads(val)
                    return p if isinstance(p, list) else []
                except Exception:
                    return []
            return []

        def _poly(tag: str) -> list[dict]:
            try:
                url = (
                    "https://gamma-api.polymarket.com/events?"
                    + urllib.parse.urlencode({
                        "active": "true",
                        "closed": "false",
                        "limit": "8",
                        "order": "volume24hr",
                        "ascending": "false",
                        "tag_slug": tag,
                    })
                )
                events = _http_json(url, timeout=8.0)
                items = []
                for ev in (events or []):
                    mkts = ev.get("markets") or []
                    open_mkts = [m for m in mkts if isinstance(m, dict) and not m.get("closed") and not m.get("archived")]
                    cand_mkts = open_mkts if open_mkts else [m for m in mkts if isinstance(m, dict)]

                    is_binary = False
                    outcomes: list[dict] = []
                    yes_pct = None
                    top_outcome = ""

                    if len(cand_mkts) == 1 and not str(cand_mkts[0].get("groupItemTitle") or "").strip():
                        m0 = cand_mkts[0]
                        op = _parse_json_list(m0.get("outcomePrices"))
                        ol = _parse_json_list(m0.get("outcomes"))
                        if op:
                            try:
                                p0 = round(float(op[0]) * 100.0, 1)
                            except Exception:
                                p0 = None
                            if p0 is not None:
                                is_binary = True
                                yes_pct = p0
                                lbl0 = str(ol[0]) if len(ol) > 0 else "Yes"
                                lbl1 = str(ol[1]) if len(ol) > 1 else "No"
                                outcomes = [
                                    {"label": lbl0, "label_orig": lbl0, "pct": p0},
                                    {"label": lbl1, "label_orig": lbl1, "pct": round(max(0.0, 100.0 - p0), 1)},
                                ]
                                top_outcome = lbl0
                    else:
                        parsed_opts: list[dict] = []
                        for m in cand_mkts:
                            op = _parse_json_list(m.get("outcomePrices"))
                            if not op:
                                continue
                            try:
                                p0 = round(float(op[0]) * 100.0, 1)
                            except Exception:
                                continue
                            raw_lbl = str(m.get("groupItemTitle") or "").strip()
                            if not raw_lbl:
                                raw_lbl = str(m.get("question") or "").strip()
                            if not raw_lbl:
                                continue
                            parsed_opts.append({
                                "label": raw_lbl,
                                "label_orig": raw_lbl,
                                "pct": p0,
                                "volume24h": round(_num(m.get("volume24hr"), 0.0) or 0.0, 0),
                            })
                        parsed_opts.sort(key=lambda x: (x["pct"], x["volume24h"]), reverse=True)
                        outcomes = parsed_opts[:5]
                        if outcomes:
                            yes_pct = outcomes[0]["pct"]
                            top_outcome = outcomes[0]["label"]

                    slug = ev.get("slug") or ""
                    items.append({
                        "id": str(ev.get("id") or slug),
                        "tag": tag,
                        "title": str(ev.get("title") or ""),
                        "is_binary": is_binary,
                        "top_outcome": top_outcome,
                        "yes_pct": yes_pct,
                        "outcomes": outcomes,
                        "total_outcomes": len(cand_mkts) if not is_binary else 2,
                        "volume24h": round(_num(ev.get("volume24hr"), 0.0) or 0.0, 0),
                        "url": f"https://polymarket.com/event/{slug}" if slug else "",
                    })
                return items
            except Exception:
                return []

        def _portwatch() -> list[dict]:
            pw_cache = self.store.cache_get("portwatch_chokepoints")
            if pw_cache is not None:
                return pw_cache
            try:
                url = (
                    "https://services9.arcgis.com/weJ1QsnbMYJlCHdG/arcgis/rest/services/Daily_Chokepoints_Data/FeatureServer/0/query?"
                    + urllib.parse.urlencode({
                        "where": "1=1",
                        "outFields": "date,portname,n_total,n_tanker,n_container",
                        "orderByFields": "date DESC",
                        "resultRecordCount": "12",
                        "returnGeometry": "false",
                        "f": "json",
                    })
                )
                res = _http_json(url, timeout=6.0)
                if (res or {}).get("error"):
                    stale = self.store.cache_get("portwatch_chokepoints", allow_stale=True)
                    return stale or []
                feats = (res or {}).get("features") or []
                out = [f.get("attributes") for f in feats if isinstance(f, dict) and f.get("attributes")]
                if out:
                    self.store.cache_set("portwatch_chokepoints", out, ttl=21600)
                return out
            except Exception:
                return self.store.cache_get("portwatch_chokepoints", allow_stale=True) or []

        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
            fg = ex.submit(_poly, "geopolitics")
            fe = ex.submit(_poly, "economy")
            fp = ex.submit(_portwatch)
            geo_items = fg.result()
            econ_items = fe.result()
            ports = fp.result()

        seen_id: set[str] = set()
        merged: list[dict] = []
        for it in geo_items + econ_items:
            if it["id"] not in seen_id:
                seen_id.add(it["id"])
                merged.append(it)
        merged.sort(key=lambda x: x.get("volume24h") or 0.0, reverse=True)
        top_events = merged[:14]
        self._translate_geo_events(top_events)

        out = {
            "ok": True,
            "events": top_events,
            "chokepoints": ports[:8],
            "updated_at": int(time.time()),
        }
        self.store.cache_set("geopolitics", out, ttl=180)
        self.store.save_geo_events(out["events"], out["chokepoints"])
        return out

    def _translate_geo_events(self, events: list[dict]) -> None:
        if not events:
            return
        zh_cache_raw = self.store.cache_get("geo_title_zh_map", allow_stale=True)
        zh_cache = dict(zh_cache_raw) if isinstance(zh_cache_raw, dict) else {}

        _STATIC_OPT_ZH = {
            "yes": "是",
            "no": "否",
            "no change": "维持不变",
            "25 bps decrease": "降息25bp",
            "50+ bps decrease": "降息50bp+",
            "50 bps decrease": "降息50bp",
            "25 bps increase": "加息25bp",
            "25+ bps increase": "加息25bp+",
            "50+ bps increase": "加息50bp+",
            "50 bps increase": "加息50bp",
            "other": "其他",
            "none": "无",
        }
        _MONTH_MAP = {
            "january": "1月", "february": "2月", "march": "3月", "april": "4月",
            "may": "5月", "june": "6月", "july": "7月", "august": "8月",
            "september": "9月", "october": "10月", "november": "11月", "december": "12月",
            "jan": "1月", "feb": "2月", "mar": "3月", "apr": "4月",
            "jun": "6月", "jul": "7月", "aug": "8月", "sep": "9月",
            "oct": "10月", "nov": "11月", "dec": "12月",
        }

        def _fast_opt_zh(s: str) -> str:
            low = s.strip().lower()
            if low in _STATIC_OPT_ZH:
                return _STATIC_OPT_ZH[low]
            m = re.match(r"^(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)\s+(\d{1,2})(?:,?\s*(\d{4}))?$", low)
            if m:
                mon = _MONTH_MAP.get(m.group(1), m.group(1))
                day = m.group(2)
                yr = f"{m.group(3)}年" if m.group(3) else ""
                return f"{yr}{mon}{day}日"
            m2 = re.match(r"^by\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)\s+(\d{1,2})(?:,?\s*(\d{4}))?$", low)
            if m2:
                mon = _MONTH_MAP.get(m2.group(1), m2.group(1))
                day = m2.group(2)
                yr = f"{m2.group(3)}年" if m2.group(3) else ""
                return f"{yr}{mon}{day}日前"
            return ""

        ui_lang = str((self.cfg.data or {}).get("ui_language") or "").strip().lower()
        is_en_ui = ui_lang.startswith("en")
        missing_map: dict[str, str] = {}
        for ev in events:
            orig = str(ev.get("title") or "").strip()
            if orig:
                ev["title_orig"] = orig
                if orig in zh_cache and zh_cache[orig]:
                    ev["title_zh"] = zh_cache[orig]
                    if not is_en_ui:
                        ev["title"] = zh_cache[orig]
                elif not is_en_ui:
                    missing_map[f"t:{ev['id']}"] = orig

            outs = ev.get("outcomes") or []
            for idx, o in enumerate(outs[:4]):
                ol = str(o.get("label_orig") or o.get("label") or "").strip()
                if not ol:
                    continue
                o["label_orig"] = ol
                fast = _fast_opt_zh(ol)
                if fast:
                    o["label_zh"] = fast
                    if not is_en_ui:
                        o["label"] = fast
                elif ol in zh_cache and zh_cache[ol]:
                    o["label_zh"] = zh_cache[ol]
                    if not is_en_ui:
                        o["label"] = zh_cache[ol]
                elif not is_en_ui:
                    if len(ol) > 1 or not ol.isascii():
                        missing_map[f"o:{ev['id']}:{idx}"] = ol
            if outs:
                ev["top_outcome_orig"] = outs[0].get("label_orig") or ev.get("top_outcome") or ""
                ev["top_outcome_zh"] = outs[0].get("label_zh") or ev.get("top_outcome") or ""
                ev["top_outcome"] = outs[0].get("label") or ev.get("top_outcome") or ""

        if not missing_map or is_en_ui:
            return
        # Run LLM translation asynchronously in background so /api/market/geopolitics never blocks HTTP threads
        if getattr(self, "_geo_trans_inflight", False):
            return
        self._geo_trans_inflight = True
        missing_copy = dict(missing_map)

        def _bg_translate() -> None:
            try:
                import news as news_mod
                ch = news_mod.resolve_news_llm(self.cfg.data)
                if not ch:
                    return
                sys_p = (
                    "你是金融与地缘预测市场翻译官。将以下 Polymarket 英文事件标题和选项标签精准译为简洁自然的简体中文"
                    "（知名公司如 NVIDIA/Apple/Microsoft 可译为英伟达/苹果/微软或保留常用中文简称，选项尽量简短直观）。"
                    "仅返回严格 JSON 对象，键与输入一致，值为中文，禁止任何解释。"
                )
                raw = news_mod._call_llm(
                    ch,
                    sys_p,
                    json.dumps(missing_copy, ensure_ascii=False),
                    timeout=25.0,
                    usage_db=self.store.db_path,
                    usage_source="geo_translate",
                )
                parsed = news_mod._extract_json_payload(raw)
                if isinstance(parsed, dict):
                    cur_raw = self.store.cache_get("geo_title_zh_map", allow_stale=True)
                    merged_zh = dict(cur_raw) if isinstance(cur_raw, dict) else {}
                    updated = False
                    for mk, orig_txt in missing_copy.items():
                        zh_val = str(parsed.get(mk) or "").strip()
                        if zh_val and orig_txt:
                            merged_zh[orig_txt] = zh_val
                            updated = True
                    if updated:
                        if len(merged_zh) > 600:
                            merged_zh = dict(list(merged_zh.items())[-450:])
                        self.store.cache_set("geo_title_zh_map", merged_zh, ttl=7 * 86400)
            except Exception:
                pass
            finally:
                self._geo_trans_inflight = False

        threading.Thread(target=_bg_translate, name="o2-geo-translate", daemon=True).start()

    def search_symbols(self, q: str) -> dict:
        qs = (q or "").strip()
        if not qs:
            return {"ok": True, "items": []}
        ql = qs.lower()
        hits: list[dict] = []
        seen: set[str] = set()
        for sid, meta in self._meta_map.items():
            if ql in sid.lower() or ql in (meta.get("symbol") or "").lower() or ql in (meta.get("name") or "").lower():
                seen.add(sid)
                hits.append({
                    "secid": sid,
                    "symbol": meta["symbol"],
                    "name": meta["name"],
                    "market": meta["group"],
                })
        # Priority 1: Unified local instruments + instrument_aliases (works offline without Tushare)
        try:
            like = f"%{qs}%"
            with self.store.con() as con:
                rows = con.execute(
                    """SELECT DISTINCT i.symbol, i.secid, i.name, i.market, i.industry
                       FROM instruments i
                       LEFT JOIN instrument_aliases a ON a.symbol = i.symbol
                       WHERE i.symbol LIKE ? OR i.name LIKE ? OR i.secid LIKE ? OR a.external_code LIKE ?
                       ORDER BY i.is_active DESC, i.symbol ASC
                       LIMIT 24""",
                    (like, like, like, like),
                ).fetchall()
            for r in rows:
                if len(hits) >= 18:
                    break
                sym = str(r["symbol"] or "")
                sid = str(r["secid"] or to_eastmoney_secid(sym) or sym)
                if not sid or sid in seen:
                    continue
                seen.add(sid)
                hits.append({
                    "secid": sid,
                    "symbol": sym,
                    "name": str(r["name"] or sym),
                    "market": str(r["industry"] or r["market"] or "LOCAL"),
                })
        except Exception:
            pass

        # Priority 2: Optional cached Tushare stock_basic (when configured)
        if len(hits) < 12:
            sb = self._ts_stock_basic()
            for tc, info in sb.items():
                if len(hits) >= 18:
                    break
                if "." not in tc:
                    continue
                code, suf = tc.split(".", 1)
                if suf not in ("SH", "SZ"):
                    continue
                sid = f"{'1' if suf == 'SH' else '0'}.{code}"
                if sid in seen:
                    continue
                if ql in tc.lower() or ql in (info.get("name") or "").lower() or ql in code.lower():
                    seen.add(sid)
                    hits.append({
                        "secid": sid,
                        "symbol": tc,
                        "name": info["name"],
                        "market": info.get("industry") or info.get("market") or "A股",
                    })
        # Supplement via EastMoney suggest when < 8 hits (HK/US/ETF)
        if len(hits) < 8:
            try:
                url = (
                    "https://searchapi.eastmoney.com/api/suggest/get?"
                    + urllib.parse.urlencode({"input": qs, "type": "14", "count": "12"})
                )
                res = _http_json(url, headers=EM_HEADERS, timeout=6.0)
                rows = (((res or {}).get("QuotationCodeTable") or {}).get("Data") or [])
                for r in rows:
                    sid = str(r.get("QuoteID") or "").strip()
                    if not sid or sid in seen:
                        continue
                    seen.add(sid)
                    hits.append({
                        "secid": sid,
                        "symbol": str(r.get("Code") or sid),
                        "name": str(r.get("Name") or r.get("ShortName") or sid),
                        "market": str(r.get("SecurityTypeName") or r.get("Classify") or "EM"),
                    })
            except Exception:
                pass
        return {"ok": True, "items": hits[:18]}

    def quant_analytics(self, action: str, qs: dict) -> dict:
        act = (action or "barcode").strip().lower()
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")

        if act == "rebased":
            raw_sids = (qs.get("secids") or ["0.399300,1.600519,0.300750,1.601318"])[0]
            sids = [s.strip() for s in raw_sids.split(",") if s.strip()][:6]
            try:
                limit = max(20, min(250, int((qs.get("limit") or ["90"])[0] or 90)))
            except ValueError:
                limit = 90
            ckey = f"quant:rebased:{','.join(sids)}:{limit}"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            def _pull(sid: str):
                return sid, self.kline(sid, interval="1d", limit=limit, force=False, include_news=False)

            with concurrent.futures.ThreadPoolExecutor(max_workers=min(6, max(1, len(sids)))) as ex:
                fetched = dict(ex.map(lambda s: _pull(s), sids))

            series_out = []
            all_dates: set[str] = set()
            maps: list[tuple[str, str, dict[str, float]]] = []
            for sid in sids:
                kl = fetched.get(sid) or {}
                bars = kl.get("bars") or []
                if len(bars) < 5:
                    continue
                mp = {b["time"]: float(b["close"]) for b in bars if b.get("time") and b.get("close")}
                all_dates.update(mp.keys())
                maps.append((sid, kl.get("name") or sid, mp))
            dates = sorted(all_dates)[-limit:]
            for sid, nm, mp in maps:
                base_val = None
                vals = []
                for d in dates:
                    v = mp.get(d)
                    if v is not None and base_val is None and v > 0:
                        base_val = v
                    if v is not None and base_val:
                        vals.append(round((v / base_val - 1.0) * 100.0, 2))
                    else:
                        vals.append(None)
                last_v = next((x for x in reversed(vals) if x is not None), 0.0)
                series_out.append({"secid": sid, "name": nm, "values": vals, "latest_pct": last_v})
            out = {"ok": True, "dates": dates, "series": series_out, "updated_at": int(time.time())}
            self.store.cache_set(ckey, out, ttl=300)
            return out

        if act == "formula":
            preset = (qs.get("preset") or ["gold_oil"])[0].strip()
            PRESET_SPECS = {
                "gold_oil": ("101.GC00Y", "102.CL00Y", "ratio", 1.0, "金油比 (COMEX黄金 / WTI原油)", "飙升反映滞胀/避险升温，回落反映实体需求扩张"),
                "copper_gold": ("101.HG00Y", "101.GC00Y", "ratio", 1000.0, "铜金比×1000 (铜 / 黄金)", "全球制造业景气与长端美债利率领先风向标"),
                "gold_silver": ("101.GC00Y", "101.SI00Y", "ratio", 1.0, "金银比 (COMEX黄金 / 白银)", "衡量贵金属避险溢价与工业复苏弹性"),
                "csi_bond": ("1.510300", "1.511090", "ratio", 100.0, "股债强弱比 (沪深300ETF / 30年国债ETF)", "A股股债性价比实时高频代理：低分位=股票偏低估，高分位=债券更具性价比"),
                "us_cn_tech": ("100.NDX", "124.HSTECH", "ratio", 1.0, "纳指100 / 恒生科技比值", "中美科技成长资产估值剪刀差与资金偏好"),
                "ship_oil": ("1.601919", "112.B00Y", "ratio", 10.0, "航运/布油比 (中远海控×10 / 布伦特原油)", "衡量集运相对燃油成本端定价"),
            }
            if preset in PRESET_SPECS:
                sid_a, sid_b, op, scale, title, hint_desc = PRESET_SPECS[preset]
            else:
                sid_a = (qs.get("secid_a") or ["101.GC00Y"])[0].strip()
                sid_b = (qs.get("secid_b") or ["102.CL00Y"])[0].strip()
                op = (qs.get("op") or ["ratio"])[0].strip()
                scale = 1.0
                title = f"{sid_a} {'/' if op == 'ratio' else '-'} {sid_b}"
                hint_desc = "自定义跨资产合成序列与历史分位通道"

            ckey = f"quant:formula:{preset}:{sid_a}:{sid_b}:{op}"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:
                fa = ex.submit(self.kline, sid_a, "1d", 240, "", force, False)
                fb = ex.submit(self.kline, sid_b, "1d", 240, "", force, False)
                kla, klb = fa.result(), fb.result()

            # Retry with force=True if a cached stub had too few bars
            if not force:
                if len(kla.get("bars") or []) < 10:
                    kla = self.kline(sid_a, "1d", 240, "", True, False)
                if len(klb.get("bars") or []) < 10:
                    klb = self.kline(sid_b, "1d", 240, "", True, False)

            mpa = {b["time"]: float(b["close"]) for b in (kla.get("bars") or []) if b.get("close")}
            mpb = {b["time"]: float(b["close"]) for b in (klb.get("bars") or []) if b.get("close")}
            common = sorted(set(mpa.keys()) & set(mpb.keys()))
            dates, vals = [], []
            if len(common) >= 5:
                for d in common:
                    va, vb = mpa[d], mpb[d]
                    if op == "spread":
                        v = (va - vb) * scale
                    else:
                        if abs(vb) < 1e-9:
                            continue
                        v = (va / vb) * scale
                    dates.append(d)
                    vals.append(round(v, 4))
            elif mpa and mpb:
                # Cross-market holiday/timezone fallback: forward-fill each series over shared date range
                all_dates = sorted(set(mpa.keys()) | set(mpb.keys()))
                start_d = max(min(mpa.keys()), min(mpb.keys()))
                last_a, last_b = None, None
                for d in all_dates:
                    if d in mpa:
                        last_a = mpa[d]
                    if d in mpb:
                        last_b = mpb[d]
                    if d < start_d or last_a is None or last_b is None:
                        continue
                    if op == "spread":
                        v = (last_a - last_b) * scale
                    else:
                        if abs(last_b) < 1e-9:
                            continue
                        v = (last_a / last_b) * scale
                    dates.append(d)
                    vals.append(round(v, 4))

            if not vals:
                return {"ok": False, "error": "缺少重叠历史K线数据", "dates": [], "values": []}

            mean = sum(vals) / len(vals)
            sd = (sum((x - mean) ** 2 for x in vals) / len(vals)) ** 0.5
            cur = vals[-1]
            pct_rank = round(sum(1 for x in vals if x <= cur) / len(vals) * 100.0, 1)
            zscore = round((cur - mean) / sd, 2) if sd > 1e-9 else 0.0
            out = {
                "ok": True,
                "preset": preset,
                "title": title,
                "desc": hint_desc,
                "dates": dates,
                "values": vals,
                "latest": round(cur, 4),
                "percentile": pct_rank,
                "zscore": zscore,
                "std": round(sd, 4),
                "mean": round(mean, 4),
                "up1": round(mean + sd, 4),
                "dn1": round(mean - sd, 4),
                "up2": round(mean + 2.0 * sd, 4),
                "dn2": round(mean - 2.0 * sd, 4),
                "updated_at": int(time.time()),
            }
            self.store.cache_set(ckey, out, ttl=600)
            return out

        if act == "barcode":
            raw_sids = (qs.get("secids") or [""])[0].strip()
            custom_sids = [s.strip() for s in raw_sids.split(",") if s.strip()][:20]
            ckey = f"quant:barcode:v2:{','.join(custom_sids)}" if custom_sids else "quant:barcode:v2:default"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            if custom_sids:
                TARGETS = []
                for sid in custom_sids:
                    meta = self._meta_map.get(sid) or {}
                    TARGETS.append((sid, meta.get("name") or sid, meta.get("group") or "自选标的"))
            else:
                TARGETS = [
                    ("0.399300", "沪深300", "A股核心"),
                    ("0.399006", "创业板指", "A股成长"),
                    ("124.HSTECH", "恒生科技", "港股科技"),
                    ("100.SPX", "标普500", "美股核心"),
                    ("100.NDX", "纳斯达克100", "全球科技"),
                    ("1.511090", "中国30Y国债ETF", "国内利率"),
                    ("105.TLT", "美债20Y+ ETF", "美元久期"),
                    ("100.UDI", "美元指数 DXY", "全球流动性"),
                    ("133.USDCNH", "USD/CNH 离岸人民币", "跨境汇率"),
                    ("101.GC00Y", "COMEX 黄金", "避险信用"),
                    ("112.B00Y", "布伦特原油", "能源通胀"),
                    ("101.HG00Y", "COMEX 铜", "工业景气"),
                    ("1.600519", "贵州茅台", "A股消费"),
                    ("CG.bitcoin", "Bitcoin", "风险流动性"),
                ]

            def _calc_one(item):
                sid, nm, cat = item
                try:
                    kl = self.kline(sid, "1d", 200, nm if nm != sid else "", False, include_news=False)
                    bars = kl.get("bars") or []
                    closes = [float(b["close"]) for b in bars if b.get("close") is not None]
                    if len(closes) < 15:
                        return None
                    cur = closes[-1]
                    pr = round(sum(1 for x in closes if x <= cur) / len(closes) * 100.0, 1)
                    rsi_list = ((kl.get("indicators") or {}).get("rsi14") or [])
                    rsi_v = rsi_list[-1]["value"] if rsi_list else 50.0
                    zone = "hot" if pr >= 88 else ("warm" if pr >= 70 else ("ice" if pr <= 12 else ("cool" if pr <= 30 else "neutral")))
                    real_nm = kl.get("name") or nm
                    return {
                        "secid": sid,
                        "name": real_nm,
                        "category": cat,
                        "price": cur,
                        "pct": kl.get("pct") or 0.0,
                        "percentile": pr,
                        "rsi14": rsi_v,
                        "zone": zone,
                    }
                except Exception:
                    return None

            with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
                rows = [r for r in ex.map(_calc_one, TARGETS) if r]

            if not custom_sids:
                for preset_id, lbl, cat in [("gold_oil", "金油比 (滞胀温度)", "跨资产因子"), ("csi_bond", "股债性价比代理", "跨资产因子")]:
                    try:
                        fm = self.quant_analytics("formula", {"preset": [preset_id]})
                        if fm.get("ok"):
                            pr = fm["percentile"]
                            zone = "hot" if pr >= 88 else ("warm" if pr >= 70 else ("ice" if pr <= 12 else ("cool" if pr <= 30 else "neutral")))
                            rows.append({
                                "secid": preset_id,
                                "name": lbl,
                                "category": cat,
                                "price": fm["latest"],
                                "pct": 0.0,
                                "percentile": pr,
                                "rsi14": 50.0,
                                "zone": zone,
                            })
                    except Exception:
                        pass

            rows.sort(key=lambda x: x["percentile"], reverse=True)
            out = {"ok": True, "items": rows, "window_days": 200, "updated_at": int(time.time())}
            self.store.cache_set(ckey, out, ttl=600)
            return out

        if act == "analog":
            sid = (qs.get("secid") or ["0.399300"])[0].strip()
            win = 30
            fwd = 20
            ckey = f"quant:analog:{sid}:{win}:{fwd}"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            kl = self.kline(sid, "1d", 500, "", False, include_news=False)
            bars = kl.get("bars") or []
            if len(bars) < win * 2 + fwd + 5:
                return {"ok": False, "error": "历史K线样本不足以匹配历史剧本（需至少 90 根日线）"}

            closes = [float(b["close"]) for b in bars]
            dates = [b["time"] for b in bars]
            cur_seg = closes[-win:]
            c0 = cur_seg[0] or 1.0
            cur_norm = [(x / c0 - 1.0) * 100.0 for x in cur_seg]
            c_mean = sum(cur_norm) / win
            c_cent = [x - c_mean for x in cur_norm]
            c_norm_len = (sum(x * x for x in c_cent) ** 0.5) or 1e-9

            cands = []
            last_valid_start = len(closes) - win - fwd - 5
            for s in range(0, last_valid_start):
                seg = closes[s : s + win]
                s0 = seg[0]
                if not s0 or s0 <= 0:
                    continue
                sn = [(x / s0 - 1.0) * 100.0 for x in seg]
                sm = sum(sn) / win
                sc = [x - sm for x in sn]
                slen = (sum(x * x for x in sc) ** 0.5)
                if slen < 1e-9:
                    continue
                corr = sum(a * b for a, b in zip(c_cent, sc)) / (c_norm_len * slen)
                cands.append((corr, s))

            cands.sort(key=lambda x: x[0], reverse=True)
            picked = []
            for corr, s in cands:
                if any(abs(s - ps) < win // 2 for _, ps in picked):
                    continue
                picked.append((corr, s))
                if len(picked) >= 3:
                    break

            analogs = []
            cur_last_base = cur_norm[-1]
            for corr, s in picked:
                full = closes[s : s + win + fwd]
                f0 = full[0]
                curve = [round((x / f0 - 1.0) * 100.0, 2) for x in full]
                shift = cur_last_base - curve[win - 1]
                aligned = curve[:win] + [round(x + shift, 2) for x in curve[win:]]
                fwd_ret = round((full[-1] / full[win - 1] - 1.0) * 100.0, 2) if full[win - 1] else 0.0
                analogs.append({
                    "period": f"{dates[s]} ~ {dates[s + win - 1]}",
                    "similarity": round(max(0.0, corr) * 100.0, 1),
                    "forward_20d_pct": fwd_ret,
                    "path": aligned,
                })

            avg_fwd = []
            if analogs:
                for k in range(win + fwd):
                    if k < win - 1:
                        avg_fwd.append(None)
                    else:
                        avg_fwd.append(round(sum(a["path"][k] for a in analogs) / len(analogs), 2))

            x_labels = [dates[-win + i] for i in range(win)] + [f"T+{i}" for i in range(1, fwd + 1)]
            out = {
                "ok": True,
                "secid": sid,
                "name": kl.get("name") or sid,
                "window": win,
                "forward": fwd,
                "labels": x_labels,
                "current": [round(x, 2) for x in cur_norm] + [None] * fwd,
                "analogs": analogs,
                "avg_projection": avg_fwd,
                "updated_at": int(time.time()),
            }
            self.store.cache_set(ckey, out, ttl=600)
            return out

        if act == "factors":
            sid = (qs.get("secid") or ["0.399300"])[0].strip()
            pack = (qs.get("factor_pack") or ["oversold_reversal"])[0].strip()
            ckey = f"quant:factors:{sid}:{pack}"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            PACK_META = {
                "oversold_reversal": ("冰点恐慌反转因子包", "RSI14 < 34 且收盘触及/跌破布林下轨附近，捕捉恐慌出清后的均值回归"),
                "squeeze_breakout": ("波动压缩突破因子包", "布林带宽收敛后放量站上20日均线，捕捉蓄势主升拐点"),
                "macd_golden_trend": ("趋势金叉共振因子包", "MACD柱由负转正且收盘位于MA20之上，捕捉顺势加速段"),
                "liquidity_impulse": ("放量异动脉冲因子包", "单日成交量 > 20日均量1.7倍且单日涨幅 > 1.8%，追踪增量资金点火"),
            }
            p_title, p_desc = PACK_META.get(pack, PACK_META["oversold_reversal"])
            kl = self.kline(sid, "1d", 420, "", False, include_news=False)
            bars = kl.get("bars") or []
            if len(bars) < 45:
                return {"ok": False, "error": "历史K线不足以回测该事件因子包"}

            ind = kl.get("indicators") or {}
            rsi_map = {x["time"]: x["value"] for x in (ind.get("rsi14") or [])}
            boll_map = {x["time"]: x for x in (ind.get("boll") or [])}
            macd_map = {x["time"]: x for x in (ind.get("macd") or [])}
            ma20_map = {x["time"]: x["value"] for x in (ind.get("ma20") or [])}

            trig_indices: list[int] = []
            last_trig = -10
            for i in range(22, len(bars)):
                if i - last_trig < 5:
                    continue
                b = bars[i]
                t = b["time"]
                c = float(b["close"])
                prev_c = float(bars[i - 1]["close"])
                matched = False
                if pack == "oversold_reversal":
                    rv = rsi_map.get(t, 50.0)
                    bl = boll_map.get(t)
                    if rv < 35.0 and bl and c <= bl["lower"] * 1.012:
                        matched = True
                elif pack == "squeeze_breakout":
                    bl = boll_map.get(t)
                    bws = [boll_map[bars[j]["time"]]["bw"] for j in range(max(20, i - 40), i) if bars[j]["time"] in boll_map]
                    if bl and bws:
                        bw_thr = sorted(bws)[max(0, int(len(bws) * 0.35) - 1)]
                        if bl["bw"] <= bw_thr * 1.15 and c > bl["mid"] and prev_c <= bl["mid"]:
                            matched = True
                elif pack == "macd_golden_trend":
                    mc = macd_map.get(t)
                    mc_prev = macd_map.get(bars[i - 1]["time"])
                    m20 = ma20_map.get(t)
                    if mc and mc_prev and m20 and mc_prev["hist"] <= 0 < mc["hist"] and c >= m20:
                        matched = True
                else:
                    vols = [float(bars[j].get("volume") or 0.0) for j in range(i - 20, i)]
                    avg_v = sum(vols) / 20.0 if vols else 0.0
                    pct_d = (c / prev_c - 1.0) * 100.0 if prev_c else 0.0
                    if avg_v > 0 and float(b.get("volume") or 0.0) >= avg_v * 1.7 and pct_d >= 1.8:
                        matched = True

                if matched:
                    trig_indices.append(i)
                    last_trig = i

            offsets = list(range(-5, 21))
            paths = []
            for idx in trig_indices:
                if idx - 5 < 0 or idx + 20 >= len(bars):
                    continue
                base_c = float(bars[idx]["close"]) or 1.0
                paths.append([round((float(bars[idx + off]["close"]) / base_c - 1.0) * 100.0, 2) for off in offsets])

            mean_curve, p25_curve, p75_curve = [], [], []
            for col_i in range(len(offsets)):
                col = sorted(p[col_i] for p in paths) if paths else [0.0]
                mean_curve.append(round(sum(col) / len(col), 2))
                p25_curve.append(round(col[max(0, int(len(col) * 0.25))], 2))
                p75_curve.append(round(col[min(len(col) - 1, int(len(col) * 0.75))], 2))

            def _stat_at(day_ahead: int) -> dict:
                ci = offsets.index(day_ahead)
                vals = [p[ci] for p in paths]
                if not vals:
                    return {"win_rate": 0.0, "avg": 0.0}
                wins = sum(1 for v in vals if v > 0)
                return {
                    "win_rate": round(wins / len(vals) * 100.0, 1),
                    "avg": round(sum(vals) / len(vals), 2),
                }

            triggers = [
                {"time": bars[idx]["time"], "price": bars[idx]["close"]}
                for idx in trig_indices[-18:]
            ]
            out = {
                "ok": True,
                "secid": sid,
                "name": kl.get("name") or sid,
                "factor_pack": pack,
                "title": p_title,
                "desc": p_desc,
                "sample_count": len(paths),
                "total_triggers": len(trig_indices),
                "triggers": triggers,
                "labels": [f"T{o:+d}" if o != 0 else "T0(触发)" for o in offsets],
                "mean_curve": mean_curve,
                "p25_curve": p25_curve,
                "p75_curve": p75_curve,
                "stats": {"t5": _stat_at(5), "t10": _stat_at(10), "t20": _stat_at(20)},
                "updated_at": int(time.time()),
            }
            self.store.cache_set(ckey, out, ttl=600)
            return out

        if act == "macro_regime":
            ckey = "quant:macro_regime:v1"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            probes = [
                ("101.HG00Y", "COMEX铜"),
                ("101.GC00Y", "COMEX黄金"),
                ("112.B00Y", "布伦特原油"),
                ("100.SPX", "标普500"),
                ("0.399300", "沪深300"),
                ("100.UDI", "美元指数"),
                ("105.TLT", "美债20Y+"),
            ]

            def _pull_m(item):
                sid, nm = item
                try:
                    kl = self.kline(sid, "1d", 90, nm, False, include_news=False)
                    bars = kl.get("bars") or []
                    closes = [float(b["close"]) for b in bars if b.get("close")]
                    if len(closes) < 22:
                        return sid, None
                    c_now = closes[-1]
                    c_20 = closes[-21] if len(closes) >= 21 else closes[0]
                    c_60 = closes[-61] if len(closes) >= 61 else closes[0]
                    r20 = (c_now / c_20 - 1.0) * 100.0 if c_20 else 0.0
                    r60 = (c_now / c_60 - 1.0) * 100.0 if c_60 else 0.0
                    return sid, {
                        "secid": sid,
                        "name": kl.get("name") or nm,
                        "price": c_now,
                        "pct": float(kl.get("pct") or 0.0),
                        "r20": round(r20, 2),
                        "r60": round(r60, 2),
                    }
                except Exception:
                    return sid, None

            with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
                res_map = dict(ex.map(_pull_m, probes))

            def _mom(sid: str) -> float:
                d = res_map.get(sid)
                if not d:
                    return 0.0
                return 0.6 * d["r20"] + 0.4 * d["r60"]

            cu_m = _mom("101.HG00Y")
            au_m = _mom("101.GC00Y")
            oil_m = _mom("112.B00Y")
            spx_m = _mom("100.SPX")
            csi_m = _mom("0.399300")
            dxy_m = _mom("100.UDI")
            tlt_m = _mom("105.TLT")

            def _clamp100(v: float) -> float:
                return round(max(-100.0, min(100.0, v)), 1)

            # Growth: Copper-Gold momentum + Global equity blend
            growth_score = _clamp100(((cu_m - au_m) * 0.55 + (spx_m * 0.25 + csi_m * 0.20)) * 5.2)
            # Inflation: Brent oil + Gold + Copper commodity pulse
            inflation_score = _clamp100((oil_m * 0.50 + au_m * 0.30 + cu_m * 0.20) * 4.8)
            # Liquidity: TLT up (yields down) + DXY down (weak dollar)
            liquidity_score = _clamp100((tlt_m * 0.55 - dxy_m * 0.65) * 6.0)

            if growth_score >= 0 and inflation_score < 0:
                regime, r_lbl, playbook = "recovery", "复苏期 (Goldilocks)", "顺周期权益 · 科技成长 · 信用债"
            elif growth_score >= 0 and inflation_score >= 0:
                regime, r_lbl, playbook = "overheat", "过热期 (Reflation)", "大宗商品 · 能源有色 · 价值周期"
            elif growth_score < 0 and inflation_score >= 0:
                regime, r_lbl, playbook = "stagflation", "滞胀期 (Stagflation)", "黄金避险 · 能源上游 · 现金短久期"
            else:
                regime, r_lbl, playbook = "recession", "衰退期 (Deflation)", "长久期国债 · 高股息红利 · 黄金"

            signals = [res_map[s] for s, _ in probes if res_map.get(s)]
            out = {
                "ok": True,
                "regime": regime,
                "regime_label": r_lbl,
                "playbook": playbook,
                "growth_score": growth_score,
                "inflation_score": inflation_score,
                "liquidity_score": liquidity_score,
                "signals": signals,
                "updated_at": int(time.time()),
            }
            self.store.cache_set(ckey, out, ttl=600)
            return out

        if act == "correlation":
            group = (qs.get("group") or ["macro_core"])[0].strip()
            raw_sids = (qs.get("secids") or [""])[0].strip()
            try:
                limit = max(25, min(180, int((qs.get("limit") or ["60"])[0] or 60)))
            except ValueError:
                limit = 60

            CORR_GROUPS = {
                "macro_core": ["0.399300", "100.SPX", "105.TLT", "101.GC00Y", "112.B00Y", "100.UDI"],
                "global_eq": ["0.399300", "0.399006", "124.HSTECH", "100.SPX", "100.NDX", "1.600519"],
                "tech_leaders": ["105.NVDA", "105.MSFT", "116.00700", "0.300750", "100.NDX", "124.HSTECH"],
            }
            if raw_sids:
                sids = [s.strip() for s in raw_sids.split(",") if s.strip()][:7]
            else:
                sids = CORR_GROUPS.get(group, CORR_GROUPS["macro_core"])

            ckey = f"quant:corr:{group}:{','.join(sids)}:{limit}"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            def _pull_c(sid: str):
                try:
                    kl = self.kline(sid, "1d", limit + 28, "", False, include_news=False)
                    bars = kl.get("bars") or []
                    rets = {}
                    for i in range(1, len(bars)):
                        c0 = float(bars[i - 1].get("close") or 0)
                        c1 = float(bars[i].get("close") or 0)
                        if c0 > 0 and c1 > 0:
                            rets[bars[i]["time"]] = (c1 / c0) - 1.0
                    return sid, (kl.get("name") or sid), rets
                except Exception:
                    return sid, sid, {}

            with concurrent.futures.ThreadPoolExecutor(max_workers=min(6, max(1, len(sids)))) as ex:
                pulled = list(ex.map(_pull_c, sids))

            valid = [(s, nm, rm) for s, nm, rm in pulled if len(rm) >= 12]
            if len(valid) < 2:
                return {"ok": False, "error": "有效资产样本不足，无法计算相关性矩阵"}

            n = len(valid)
            names = [x[1] for x in valid]
            secids_out = [x[0] for x in valid]
            matrix = []
            pair_list = []

            def _pearson(m1: dict, m2: dict) -> float:
                common = sorted(set(m1.keys()) & set(m2.keys()))[-limit:]
                if len(common) < 8:
                    return 0.0
                xs = [m1[d] for d in common]
                ys = [m2[d] for d in common]
                mx = sum(xs) / len(xs)
                my = sum(ys) / len(ys)
                num = sum((a - mx) * (b - my) for a, b in zip(xs, ys))
                dx = sum((a - mx) ** 2 for a in xs) ** 0.5
                dy = sum((b - my) ** 2 for b in ys) ** 0.5
                if dx < 1e-12 or dy < 1e-12:
                    return 0.0
                return round(max(-1.0, min(1.0, num / (dx * dy))), 2)

            abs_corrs = []
            for i in range(n):
                for j in range(n):
                    c_val = 1.0 if i == j else _pearson(valid[i][2], valid[j][2])
                    matrix.append([i, j, c_val])
                    if j > i:
                        abs_corrs.append(abs(c_val))
                        pair_list.append({"a": names[i], "b": names[j], "corr": c_val})

            pair_list.sort(key=lambda x: x["corr"])
            avg_abs = round(sum(abs_corrs) / len(abs_corrs), 2) if abs_corrs else 0.0
            out = {
                "ok": True,
                "group": group,
                "limit": limit,
                "names": names,
                "secids": secids_out,
                "matrix": matrix,
                "avg_abs_corr": avg_abs,
                "best_hedge": pair_list[0] if pair_list else None,
                "most_crowded": pair_list[-1] if pair_list else None,
                "updated_at": int(time.time()),
            }
            self.store.cache_set(ckey, out, ttl=600)
            return out

        if act == "risk_metrics":
            sid = (qs.get("secid") or ["0.399300"])[0].strip()
            try:
                limit = max(60, min(360, int((qs.get("limit") or ["240"])[0] or 240)))
            except ValueError:
                limit = 240
            ckey = f"quant:risk:{sid}:{limit}"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            kl = self.kline(sid, "1d", limit, "", False, include_news=False)
            bars = kl.get("bars") or []
            if len(bars) < 25:
                return {"ok": False, "error": "历史 K 线不足，无法计算波动率与回撤指标"}

            dates = [b["time"] for b in bars]
            closes = [float(b["close"]) for b in bars]
            rets = [(closes[i] / closes[i - 1] - 1.0) for i in range(1, len(closes)) if closes[i - 1] > 0]

            peak = closes[0]
            dd_curve = []
            max_dd = 0.0
            max_dd_date = dates[0]
            for dt, c in zip(dates, closes):
                if c > peak:
                    peak = c
                dd = (c / peak - 1.0) * 100.0 if peak > 0 else 0.0
                dd_r = round(dd, 2)
                dd_curve.append(dd_r)
                if dd_r < max_dd:
                    max_dd = dd_r
                    max_dd_date = dt

            ann_days = 365.0 if sid.startswith("CG.") else 252.0

            def _ann_vol(arr: list[float]) -> float:
                if len(arr) < 5:
                    return 0.0
                m = sum(arr) / len(arr)
                var = sum((x - m) ** 2 for x in arr) / max(1, len(arr) - 1)
                return round((var ** 0.5) * (ann_days ** 0.5) * 100.0, 1)

            vol_20 = _ann_vol(rets[-20:])
            vol_60 = _ann_vol(rets[-60:])
            vol_all = _ann_vol(rets)
            sorted_rets = sorted(rets)
            var95_idx = max(0, int(len(sorted_rets) * 0.05))
            var_95 = round(sorted_rets[var95_idx] * 100.0, 2) if sorted_rets else 0.0

            total_ret = round((closes[-1] / closes[0] - 1.0) * 100.0, 2) if closes[0] > 0 else 0.0
            ann_ret = ((closes[-1] / closes[0]) ** (ann_days / max(1, len(rets))) - 1.0) * 100.0 if closes[0] > 0 else 0.0
            sharpe = round((ann_ret - 2.0) / vol_all, 2) if vol_all > 0.1 else 0.0
            calmar = round(max(-20.0, min(20.0, ann_ret / abs(max_dd))), 2) if abs(max_dd) > 0.5 else 0.0
            win_days = round(sum(1 for x in rets if x > 0) / max(1, len(rets)) * 100.0, 1)

            out = {
                "ok": True,
                "secid": sid,
                "name": kl.get("name") or sid,
                "price": closes[-1],
                "pct": float(kl.get("pct") or 0.0),
                "dates": dates,
                "drawdown_curve": dd_curve,
                "max_drawdown": max_dd,
                "max_dd_date": max_dd_date,
                "current_drawdown": dd_curve[-1] if dd_curve else 0.0,
                "vol_20d": vol_20,
                "vol_60d": vol_60,
                "vol_ann": vol_all,
                "var_95": var_95,
                "sharpe": sharpe,
                "calmar": calmar,
                "total_ret": total_ret,
                "win_days_pct": win_days,
                "updated_at": int(time.time()),
            }
            self.store.cache_set(ckey, out, ttl=300)
            return out

        if act == "style_rotation":
            ckey = "quant:style_rotation:v1"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            STYLES = [
                ("0.399300", "大盘核心", "沪深300"),
                ("0.399006", "A股成长", "创业板指"),
                ("124.HSTECH", "港股弹性", "恒生科技"),
                ("100.NDX", "海外科技", "纳指100"),
                ("1.511090", "利率防御", "30Y国债ETF"),
                ("101.GC00Y", "避险商品", "COMEX黄金"),
            ]

            def _pull_s(item):
                sid, style_lbl, nm = item
                try:
                    kl = self.kline(sid, "1d", 80, nm, False, include_news=False)
                    bars = kl.get("bars") or []
                    closes = [float(b["close"]) for b in bars if b.get("close")]
                    if len(closes) < 8:
                        return None
                    c_now = closes[-1]
                    r5 = round((c_now / closes[max(0, len(closes) - 6)] - 1.0) * 100.0, 2)
                    r20 = round((c_now / closes[max(0, len(closes) - 21)] - 1.0) * 100.0, 2)
                    r60 = round((c_now / closes[max(0, len(closes) - 61)] - 1.0) * 100.0, 2)
                    return {
                        "secid": sid,
                        "style": style_lbl,
                        "name": kl.get("name") or nm,
                        "price": c_now,
                        "pct": float(kl.get("pct") or 0.0),
                        "r5": r5,
                        "r20": r20,
                        "r60": r60,
                    }
                except Exception:
                    return None

            with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
                items = [x for x in ex.map(_pull_s, STYLES) if x]

            by20 = sorted(items, key=lambda x: x["r20"], reverse=True)
            out = {
                "ok": True,
                "items": items,
                "leader_20d": by20[0] if by20 else None,
                "laggard_20d": by20[-1] if by20 else None,
                "updated_at": int(time.time()),
            }
            self.store.cache_set(ckey, out, ttl=300)
            return out

        if act == "ust_spreads":
            from datetime import date as _date, timedelta as _td
            rng = (qs.get("range") or ["2y"])[0].strip().lower()
            days_map = {"6m": 186, "1y": 366, "2y": 732, "5y": 1827}
            if rng not in days_map:
                rng = "2y"
            ckey = f"quant:ust_spreads:{rng}"
            if not force:
                cached = self.store.cache_get(ckey)
                if cached:
                    return cached

            start_str = (_date.today() - _td(days=days_map[rng])).isoformat()
            m2: dict[str, float] = {}
            m3: dict[str, float] = {}
            m10: dict[str, float] = {}
            source = ""

            conn = self._find_connector("fred")
            fred_key = str((conn or {}).get("api_key") or "").strip()
            if fred_key:
                def _fred_series(sid: str) -> dict[str, float]:
                    try:
                        u = (
                            "https://api.stlouisfed.org/fred/series/observations?"
                            + urllib.parse.urlencode({
                                "series_id": sid,
                                "api_key": fred_key,
                                "file_type": "json",
                                "observation_start": start_str,
                            })
                        )
                        r = _http_json(u, timeout=10.0)
                        res: dict[str, float] = {}
                        for o in ((r or {}).get("observations") or []):
                            v = _num(o.get("value"))
                            dt = str(o.get("date") or "")[:10]
                            if dt and v is not None:
                                res[dt] = round(v, 3)
                        return res
                    except Exception:
                        return {}

                with concurrent.futures.ThreadPoolExecutor(max_workers=3) as fex:
                    f2 = fex.submit(_fred_series, "T10Y2Y")
                    f3 = fex.submit(_fred_series, "T10Y3M")
                    f10 = fex.submit(_fred_series, "DGS10")
                    m2 = f2.result()
                    m3 = f3.result()
                    m10 = f10.result()
                if m2 or m3:
                    source = "FRED"

            if not m2 and not m3:
                # Zero-key fallback: EastMoney daily US Treasury yield curve (2Y/10Y/10Y-2Y)
                # + optional FRED public CSV for 10Y-3M
                def _em_ust() -> tuple[dict[str, float], dict[str, float]]:
                    em_m2: dict[str, float] = {}
                    em_m10: dict[str, float] = {}
                    max_pages = 4 if rng == "5y" else 2
                    for page in range(1, max_pages + 1):
                        try:
                            em_u = (
                                "https://datacenter-web.eastmoney.com/api/data/v1/get?"
                                "reportName=RPTA_WEB_TREASURYYIELD&"
                                "columns=SOLAR_DATE,EMG00001306,EMG00001310,EMG01339436&"
                                f"pageNumber={page}&pageSize=500&sortColumns=SOLAR_DATE&sortTypes=-1"
                            )
                            em_res = _http_json(em_u, timeout=8.0)
                            rows = ((em_res or {}).get("result") or {}).get("data") or []
                            if not rows:
                                break
                            reached_start = False
                            for row in rows:
                                dt = str(row.get("SOLAR_DATE") or "")[:10]
                                if not dt:
                                    continue
                                if dt < start_str:
                                    reached_start = True
                                    continue
                                r2 = _num(row.get("EMG00001306"))
                                r10 = _num(row.get("EMG00001310"))
                                sp = _num(row.get("EMG01339436"))
                                if sp is None and r10 is not None and r2 is not None:
                                    sp = r10 - r2
                                if sp is not None:
                                    em_m2[dt] = round(sp, 3)
                                if r10 is not None:
                                    em_m10[dt] = round(r10, 3)
                            if reached_start or len(rows) < 500:
                                break
                        except Exception:
                            break
                    return em_m2, em_m10

                def _fred_public_csv(sid: str) -> dict[str, float]:
                    try:
                        from data_hub.http_client import http_get_text
                        u = f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={sid}&cosd={start_str}"
                        txt = http_get_text(u, headers={"User-Agent": USER_AGENT}, timeout=4.5)
                        res: dict[str, float] = {}
                        for line in (txt or "").splitlines()[1:]:
                            parts = line.split(",")
                            if len(parts) < 2:
                                continue
                            dt = parts[0].strip()[:10]
                            v = _num(parts[1].strip())
                            if dt and v is not None:
                                res[dt] = round(v, 3)
                        return res
                    except Exception:
                        return {}

                with concurrent.futures.ThreadPoolExecutor(max_workers=2) as fex:
                    fem = fex.submit(_em_ust)
                    f3csv = fex.submit(_fred_public_csv, "T10Y3M")
                    m2, m10 = fem.result()
                    m3 = f3csv.result()
                if m2 or m3:
                    source = "EastMoney+FRED" if (m2 and m3) else ("EastMoney" if m2 else "FRED")

            dates = sorted(set(m2.keys()) | set(m3.keys()))
            if not dates:
                return {"ok": False, "error": "暂无美债利差数据", "range": rng}

            v2 = [m2.get(d) for d in dates]
            v3 = [m3.get(d) for d in dates]
            v10 = [m10.get(d) for d in dates]
            last2 = next((x for x in reversed(v2) if x is not None), None)
            last3 = next((x for x in reversed(v3) if x is not None), None)
            last10 = next((x for x in reversed(v10) if x is not None), None)
            out = {
                "ok": True,
                "range": rng,
                "dates": dates,
                "s10_2y": v2,
                "s10_3m": v3,
                "y10": v10,
                "has_3m": any(x is not None for x in v3),
                "has_y10": any(x is not None for x in v10),
                "latest": {
                    "s10_2y": last2,
                    "s10_3m": last3,
                    "y10": last10,
                    "date": dates[-1],
                },
                "source": source,
                "updated_at": int(time.time()),
            }
            self.store.cache_set(ckey, out, ttl=1800)
            return out

        # Default: 4-Layer Institutional Cross-Market Risk Warning Engine
        # (Mahalanobis Turbulence + PCA Absorption Ratio + 5 Leading Chains + Hysteresis)
        sens = (qs.get("sensitivity") or ["standard"])[0].strip().lower()
        force_flag = (qs.get("force") or ["0"])[0].strip() in ("1", "true", "yes")
        from risk_radar import compute_cross_market_risk
        return compute_cross_market_risk(self, sensitivity=sens, force=force_flag)
