from __future__ import annotations

import concurrent.futures
import contextlib
import email.utils
import hashlib
import html
import json
import os
import re
import sqlite3
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

import numpy as np

import embed as embed_mod
import geo_intel as geo_mod
import news_engine as eng_mod
import providers as prov_mod
import unified_db as udb_mod
import news_attribution as attr_mod

USER_AGENT = "O2-News/1.0 (+https://localhost)"

# Authority tier heuristics (5=Central Banks/Gov/Top Wires, 4=Major Broadsheets/Trade, 3=General, 2=Flashes/Hotlists)
_TIER5_KEYWORDS = (
    "federal reserve", "ecb press", "cbr ", "俄罗斯央行", "white house", "中国政府网", "新华网",
    "人民日报", "reuters", "bloomberg", "financial times", "华尔街日报", "wsj", "tass", "塔斯社",
    "ria novosti", "俄新社", "interfax", "国际文传", "yonhap", "韩联社", "nhk", "cisa",
    "nature", "science", "caac", "中国民航局",
)
_TIER4_KEYWORDS = (
    "bbc", "nyt", "guardian", "economist", "cnbc", "washington post", "kommersant", "生意人报",
    "vedomosti", "公报", "rbc", "asahi", "朝日新闻", "oilprice", "gcaptain", "splash247",
    "trendforce", "ft 中文", "中央社", "量子位", "36氪", "虎嗅", "spiegel", "diplomat", "人民网",
    "中国新闻网", "mit technology review",
)
_TIER2_KEYWORDS = (
    "金十", "快讯", "热搜", "hacker news", "newsflash",
)


def infer_feed_tier(name: str = "", url: str = "", category: str = "") -> int:
    s = f"{name} {url}".lower()
    if any(k in s for k in _TIER2_KEYWORDS):
        return 2
    if any(k in s for k in _TIER5_KEYWORDS):
        return 5
    if any(k in s for k in _TIER4_KEYWORDS):
        return 4
    if category in ("央行政策",):
        return 5
    return 3


# Institutional BREAKING news rule signals (fair across ZH / EN / RU / JA even before LLM scoring)
_BRK_WIRE_RE = re.compile(
    r"(?:\b(?:BREAKING|URGENT|FLASH|ALERT)\b|【(?:突发|重磅|紧急|快讯)】|突发[:：]|紧急[:：]|СРОЧНО|МОЛНИЯ|速報)",
    re.IGNORECASE,
)
_BRK_CENTRAL_BANK_RE = re.compile(
    r"(?:降息|加息|降准|利率决议|央行|美联储|欧洲央行|日本央行|货币政策|财政刺激|"
    r"\b(?:FOMC|rate\s+(?:cut|hike)|interest\s+rate|Federal\s+Reserve|Fed\s+(?:cuts|hikes|holds|signals)|ECB\s+(?:cuts|hikes)|BOJ|PBOC)\b|"
    r"ЦБ\s*РФ|ключев\w+\s+ставк|ФРС|ЕЦБ|利上げ|利下げ|日銀|金融政策)",
    re.IGNORECASE,
)
_BRK_GEO_SHOCK_RE = re.compile(
    r"(?:空袭|导弹|停火|宣战|全面制裁|新制裁|袭击|地震|爆炸|政变|封锁|戒严|紧急状态|"
    r"\b(?:airstrike|missile\s+strike|ceasefire|sanctions|OFAC|blacklists?|embargo|invasion|earthquake|explosion|coup|martial\s+law|state\s+of\s+emergency)\b|"
    r"ракетн\w+\s+удар|авиаудар|перемири|санкци|теракт|взрыв|землетрясени|ミサイル|空爆|停戦|制裁|緊急事態)",
    re.IGNORECASE,
)
_BRK_MKT_MARITIME_RE = re.compile(
    r"(?:熔断|闪崩|暴跌|暴涨|飙升|危机|违约|破产|停航|运价飙升|红海|霍尔木兹|苏伊士|黑海航运|出口管制|关税|"
    r"\b(?:circuit\s+breaker|plunge|crash|surge|default|bankruptcy|blockade|Red\s+Sea|Strait\s+of\s+Hormuz|Suez\s+Canal|export\s+controls?|tariff)\b|"
    r"обвал|дефолт|банкротств|блокад|пошлин|関税|暴落|急騰)",
    re.IGNORECASE,
)


def _breaking_signal_points(title: str, summary: str = "") -> tuple[float, list[str]]:
    text = f"{title or ''} {(summary or '')[:240]}"
    pts = 0.0
    reasons: list[str] = []
    if _BRK_WIRE_RE.search(title or ""):
        pts += 16.0
        reasons.append("突发快讯")
    if _BRK_CENTRAL_BANK_RE.search(text):
        pts += 20.0
        reasons.append("央行宏观")
    if _BRK_GEO_SHOCK_RE.search(text):
        pts += 18.0
        reasons.append("地缘突发")
    if _BRK_MKT_MARITIME_RE.search(text):
        pts += 14.0
        reasons.append("市场异动")
    return min(34.0, pts), reasons


# ---- L0 rule-based structuring (zero-LLM fast path; used for every canonical item) ----
EVENT_TYPES = (
    "earnings", "guidance", "ma", "regulation", "sanctions", "tariffs",
    "geopolitics", "macro", "central_bank", "product", "management",
    "legal", "rating", "capital", "partnership", "accident", "other",
)

ASSET_BUCKETS = (
    "OIL", "NATGAS", "GOLD", "SILVER", "COPPER",
    "USD", "CNH", "EUR", "JPY", "GBP", "RUB",
    "US_EQ", "CN_EQ", "HK_EQ", "EU_EQ", "JP_EQ",
    "US_BOND", "CN_BOND", "CRYPTO", "SHIPPING",
)

_ASSET_BUCKET_ALIASES: dict[str, str] = {
    "OIL": "OIL", "CRUDE": "OIL", "WTI": "OIL", "BRENT": "OIL", "ENERGY": "OIL", "原油": "OIL", "石油": "OIL",
    "NATGAS": "NATGAS", "NG": "NATGAS", "LNG": "NATGAS", "GAS": "NATGAS", "天然气": "NATGAS",
    "GOLD": "GOLD", "XAU": "GOLD", "黄金": "GOLD", "金价": "GOLD",
    "SILVER": "SILVER", "XAG": "SILVER", "白银": "SILVER",
    "COPPER": "COPPER", "HG": "COPPER", "铜": "COPPER",
    "USD": "USD", "DXY": "USD", "DOLLAR": "USD", "美元": "USD",
    "CNH": "CNH", "CNY": "CNH", "RMB": "CNH", "人民币": "CNH",
    "EUR": "EUR", "EURO": "EUR", "欧元": "EUR",
    "JPY": "JPY", "YEN": "JPY", "日元": "JPY",
    "GBP": "GBP", "POUND": "GBP", "英镑": "GBP",
    "RUB": "RUB", "RUBLE": "RUB", "卢布": "RUB",
    "US_EQ": "US_EQ", "SPX": "US_EQ", "NDX": "US_EQ", "US_STOCKS": "US_EQ", "EQ": "US_EQ", "美股": "US_EQ",
    "CN_EQ": "CN_EQ", "A_SHARES": "CN_EQ", "CHINA_EQ": "CN_EQ", "A股": "CN_EQ",
    "HK_EQ": "HK_EQ", "HSI": "HK_EQ", "HSTECH": "HK_EQ", "港股": "HK_EQ",
    "EU_EQ": "EU_EQ", "DAX": "EU_EQ", "FTSE": "EU_EQ", "欧股": "EU_EQ",
    "JP_EQ": "JP_EQ", "N225": "JP_EQ", "日股": "JP_EQ",
    "US_BOND": "US_BOND", "UST": "US_BOND", "TLT": "US_BOND", "TREASURY": "US_BOND", "BONDS": "US_BOND", "美债": "US_BOND",
    "CN_BOND": "CN_BOND", "CGB": "CN_BOND", "国债": "CN_BOND",
    "CRYPTO": "CRYPTO", "BTC": "CRYPTO", "BITCOIN": "CRYPTO", "ETH": "CRYPTO", "比特币": "CRYPTO", "加密": "CRYPTO",
    "SHIPPING": "SHIPPING", "FREIGHT": "SHIPPING", "TANKER": "SHIPPING", "航运": "SHIPPING", "油运": "SHIPPING",
}


def normalize_asset_impacts(raw) -> dict[str, str]:
    """Normalize LLM asset-impact map ({'OIL': '+', 'US_EQ': '-'}) into canonical bucket -> bullish|bearish."""
    out: dict[str, str] = {}
    if isinstance(raw, str):
        s = raw.strip()
        if s.startswith("{") or s.startswith("["):
            try:
                raw = json.loads(s)
            except Exception:
                return out
        else:
            return out
    pairs: list[tuple[str, str]] = []
    if isinstance(raw, dict):
        for k, v in raw.items():
            pairs.append((str(k or "").strip(), str(v or "").strip()))
    elif isinstance(raw, list):
        for it in raw:
            if isinstance(it, dict):
                k = str(it.get("a") or it.get("asset") or it.get("bucket") or "").strip()
                v = str(it.get("d") or it.get("dir") or it.get("s") or it.get("sentiment") or "").strip()
                if k:
                    pairs.append((k, v))
    for k, v in pairs:
        ku = k.upper().replace("-", "_").replace(" ", "_")
        bucket = _ASSET_BUCKET_ALIASES.get(ku) or _ASSET_BUCKET_ALIASES.get(k)
        if not bucket:
            continue
        vl = v.lower()
        if vl in ("+", "b", "bullish", "up", "long", "pos", "positive", "1"):
            out[bucket] = "bullish"
        elif vl in ("-", "s", "bearish", "down", "short", "neg", "negative", "-1"):
            out[bucket] = "bearish"
    return out

_EVENT_TYPE_RULES: list[tuple[str, tuple[str, ...]]] = [
    ("earnings", ("财报", "业绩", "营收", "净利", "利润", "每股收益", "季报", "年报", "半年报", "earnings", "revenue", "profit", "eps", "quarterly results")),
    ("guidance", ("业绩预告", "业绩指引", "业绩预增", "业绩预减", "指引", "展望", "预警", "guidance", "outlook", "forecast")),
    ("ma", ("并购", "收购", "合并", "重组", "私有化", "要约收购", "acquisition", "merger", "takeover", "buyout")),
    ("regulation", ("反垄断", "罚款", "处罚", "立案", "监管", "约谈", "合规", "证监会", "antitrust", "regulator", "regulators", "probe", "fine", "investigation")),
    ("sanctions", ("制裁", "禁运", "出口管制", "实体清单", "sanction", "sanctions", "embargo", "entity list")),
    ("tariffs", ("关税", "tariff", "tariffs")),
    ("geopolitics", ("战争", "空袭", "袭击", "导弹", "冲突", "停火", "军事", "油轮", "霍尔木兹", "红海", "war", "airstrike", "missile", "attack", "ceasefire", "military", "troops")),
    ("central_bank", ("央行", "美联储", "欧洲央行", "日本央行", "降准", "降息", "加息", "利率决议", "货币政策", "central bank", "federal reserve", "fomc", "ecb", "boj", "rate cut", "rate hike", "pboc")),
    ("macro", ("gdp", "cpi", "ppi", "pmi", "非农", "通胀", "失业率", "零售销售", "inflation", "payroll", "unemployment", "retail sales")),
    ("product", ("新品", "发布", "上市", "交付", "量产", "发布会", "unveil", "launch", "product launch", "iphone")),
    ("management", ("辞职", "离职", "任命", "辞任", "换帅", "resign", "appoint", "steps down", "ceo", "cfo")),
    ("legal", ("诉讼", "起诉", "判决", "裁决", "仲裁", "lawsuit", "sues", "court", "verdict", "settlement")),
    ("rating", ("评级", "目标价", "上调", "下调", "增持", "减持", "upgrade", "downgrade", "price target", "overweight", "underweight")),
    ("capital", ("ipo", "增发", "定增", "回购", "配股", "分红", "派现", "股息", "发债", "可转债", "buyback", "dividend", "offering")),
    ("partnership", ("合作", "签约", "中标", "合资", "战略协议", "订单", "合同", "partnership", "collaboration", "contract", "joint venture", "wins")),
    ("accident", ("事故", "爆炸", "火灾", "地震", "台风", "洪水", "坠机", "accident", "explosion", "fire", "earthquake", "typhoon", "flood", "crash")),
]
def detect_event_type(text: str) -> str:
    s = (text or "").lower()
    best, best_score = "other", 0
    for et, kws in _EVENT_TYPE_RULES:
        sc = sum(1 for kw in kws if kw in s)
        if sc > best_score:
            best, best_score = et, sc
    return best


def normalize_event_type(val, fallback_text: str = "") -> str:
    s = str(val or "").strip().lower()
    alias = {
        "m&a": "ma", "m_a": "ma", "merger": "ma", "acquisition": "ma",
        "centralbank": "central_bank", "central bank": "central_bank", "macro_data": "macro",
        "macroeconomic": "macro", "regulation_policy": "regulation", "rating_change": "rating",
        "analyst": "rating", "geopolitical": "geopolitics", "capital_raise": "capital",
        "financing": "capital", "dividend": "capital", "legal_lawsuit": "legal",
        "product_launch": "product", "management_change": "management", "partnership_deal": "partnership",
    }
    s = alias.get(s, s)
    if s in EVENT_TYPES:
        return s
    return detect_event_type(fallback_text)


class _AliasAutomaton:
    """Small Aho-Corasick matcher over entity aliases (pure python, zero dependency)."""

    __slots__ = ("_goto", "_fail", "_out", "_built")

    def __init__(self) -> None:
        self._goto: list[dict] = [{}]
        self._fail: list[int] = [0]
        self._out: list[list[tuple]] = [[]]
        self._built = False

    def add(self, pattern: str, eid: int) -> None:
        if not pattern:
            return
        node = 0
        for ch in pattern:
            nxt = self._goto[node].get(ch)
            if nxt is None:
                nxt = len(self._goto)
                self._goto.append({})
                self._fail.append(0)
                self._out.append([])
                self._goto[node][ch] = nxt
            node = nxt
        is_ascii = all(ord(c) < 128 for c in pattern)
        self._out[node].append((eid, pattern, is_ascii))
        self._built = False

    def build(self) -> None:
        from collections import deque
        q: deque = deque()
        for nxt in self._goto[0].values():
            q.append(nxt)
        while q:
            node = q.popleft()
            for ch, nxt in self._goto[node].items():
                f = self._fail[node]
                while f and ch not in self._goto[f]:
                    f = self._fail[f]
                cand = self._goto[f].get(ch, 0) if f else 0
                self._fail[nxt] = cand if cand != nxt else 0
                fout = self._out[self._fail[nxt]]
                if fout:
                    self._out[nxt].extend(fout)
                q.append(nxt)
        self._built = True

    def find(self, text: str) -> dict[int, int]:
        if not self._built:
            self.build()
        goto, fail, out = self._goto, self._fail, self._out
        hits: dict[int, int] = {}
        node = 0
        n = len(text)
        for i, ch in enumerate(text):
            while node and ch not in goto[node]:
                node = fail[node]
            node = goto[node].get(ch, 0)
            if node == 0:
                continue
            for eid, pat, is_ascii in out[node]:
                if is_ascii:
                    start = i - len(pat) + 1
                    if start > 0 and text[start - 1].isascii() and text[start - 1].isalnum():
                        continue
                    if i + 1 < n and text[i + 1].isascii() and text[i + 1].isalnum():
                        continue
                hits[eid] = hits.get(eid, 0) + 1
        return hits


def _should_promote(
    new_score: float,
    old_score: float,
    *,
    new_feed_id: str = "",
    old_feed_id: str = "",
    new_title: str = "",
    old_title: str = "",
    old_starred: int = 0,
) -> bool:
    if old_starred:
        return False
    # Same-feed rolling wire update (e.g. 4th LD > 2nd LD > LEAD > URGENT): always promote higher revision
    if new_feed_id and new_feed_id == old_feed_id:
        if eng_mod.wire_revision_bonus(new_title) > eng_mod.wire_revision_bonus(old_title) and new_score > old_score:
            return True
    return new_score >= old_score + 6.0


def compute_quality_score(tier: int, title: str, summary: str, content: str, lang: str) -> float:
    rich_len = max(len((summary or "").strip()), min(2000, len((content or "").strip())))
    richness = min(28.0, rich_len / 35.0)
    rev = eng_mod.wire_revision_bonus(title)
    lang_bonus = 3.0 if lang == "zh" else 0.0
    return round(float(tier or 3) * 20.0 + richness + rev + lang_bonus, 2)

DEFAULT_GLOSSARY: list[dict[str, str]] = [
    {"term": "ОАО РЖД", "zh": "俄罗斯铁路公司（俄铁）", "note": "Russian Railways"},
    {"term": "ФРС", "zh": "美联储", "note": "Federal Reserve"},
    {"term": "ЦБ РФ", "zh": "俄罗斯央行", "note": "Bank of Russia"},
    {"term": "ЕЦБ", "zh": "欧洲央行", "note": "ECB"},
    {"term": "Минфин", "zh": "财政部", "note": "Ministry of Finance"},
    {"term": "Росморречфлот", "zh": "俄罗斯联邦海河运输署", "note": "Maritime & River Agency"},
    {"term": "Севморпуть", "zh": "北方海路", "note": "Northern Sea Route"},
    {"term": "OPEC+", "zh": "欧佩克+", "note": "产油国联盟"},
    {"term": "Brent", "zh": "布伦特原油", "note": "国际原油基准"},
    {"term": "WTI", "zh": "WTI原油", "note": "美国原油基准"},
    {"term": "BDI", "zh": "波罗的海干散货指数", "note": "Baltic Dry Index"},
    {"term": "SCFI", "zh": "上海出口集装箱运价指数", "note": "集运运价"},
    {"term": "OFAC", "zh": "美国海外资产控制办公室", "note": "制裁机构"},
    {"term": "FED", "zh": "美联储", "note": "Federal Reserve"},
    {"term": "FOMC", "zh": "联邦公开市场委员会", "note": "美联储议息机构"},
]

PRESET_FEEDS: list[dict[str, str]] = [
    # 国际主流与地缘政治（英文）
    {"name": "BBC World", "url": "https://feeds.bbci.co.uk/news/world/rss.xml", "category": "国际地缘", "lang": "en"},
    {"name": "The Guardian World", "url": "https://www.theguardian.com/world/rss", "category": "国际地缘", "lang": "en"},
    {"name": "The Guardian AU", "url": "https://theguardian.com.au/feed/", "category": "国际地缘", "lang": "en"},
    {"name": "NYT HomePage", "url": "https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml", "category": "国际地缘", "lang": "en"},
    {"name": "NYT World", "url": "https://rss.nytimes.com/services/xml/rss/nyt/World.xml", "category": "国际地缘", "lang": "en"},
    {"name": "NPR News", "url": "https://feeds.npr.org/1001/rss.xml", "category": "国际地缘", "lang": "en"},
    {"name": "NPR World", "url": "https://feeds.npr.org/1004/rss.xml", "category": "国际地缘", "lang": "en"},
    {"name": "Washington Post World", "url": "https://feeds.washingtonpost.com/rss/world", "category": "国际地缘", "lang": "en"},
    {"name": "Reuters (Google News)", "url": "https://news.google.com/rss/search?q=site:reuters.com&hl=en-US&gl=US&ceid=US:en", "category": "国际地缘", "lang": "en"},
    {"name": "The Economist US", "url": "https://www.economist.com/united-states/rss.xml", "category": "国际地缘", "lang": "en"},
    {"name": "The War Zone (TWZ)", "url": "https://www.twz.com/category/news-features/feed", "category": "国际地缘", "lang": "en"},
    {"name": "Global News CA", "url": "https://globalnews.ca/feed/", "category": "国际地缘", "lang": "en"},
    {"name": "Al Jazeera", "url": "https://www.aljazeera.com/xml/rss/all.xml", "category": "国际地缘", "lang": "en"},
    {"name": "NBC News World", "url": "https://feeds.nbcnews.com/nbcnews/public/world", "category": "国际地缘", "lang": "en"},
    {"name": "Der Spiegel International", "url": "https://www.spiegel.de/international/index.rss", "category": "国际地缘", "lang": "en"},
    {"name": "Bloomberg Politics", "url": "https://feeds.bloomberg.com/politics/news.rss", "category": "国际地缘", "lang": "en"},
    {"name": "France 24", "url": "https://www.france24.com/en/rss", "category": "国际地缘", "lang": "en"},
    {"name": "DW English", "url": "https://rss.dw.com/rdf/rss-en-all", "category": "国际地缘", "lang": "en"},
    {"name": "Ukrinform", "url": "https://www.ukrinform.net/rss/block-lastnews", "category": "国际地缘", "lang": "en"},
    {"name": "CNBC World", "url": "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100727362", "category": "国际地缘", "lang": "en"},
    {"name": "The Diplomat", "url": "https://thediplomat.com/feed/", "category": "亚太资讯", "lang": "en"},
    {"name": "Yonhap News EN (韩联社)", "url": "https://en.yna.co.kr/RSS/news.xml", "category": "亚太资讯", "lang": "en"},
    {"name": "Hindustan Times India", "url": "https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml", "category": "亚太资讯", "lang": "en"},
    {"name": "Hindustan Times World", "url": "https://www.hindustantimes.com/feeds/rss/world-news/rssfeed.xml", "category": "国际地缘", "lang": "en"},
    # 宏观金融与商业（英文）
    {"name": "Bloomberg Markets", "url": "https://feeds.bloomberg.com/markets/news.rss", "category": "宏观金融", "lang": "en"},
    {"name": "Financial Times", "url": "https://www.ft.com/news-feed?format=rss", "category": "宏观金融", "lang": "en"},
    {"name": "CNBC Top News", "url": "https://www.cnbc.com/id/100003114/device/rss/rss.html", "category": "宏观金融", "lang": "en"},
    {"name": "CNBC Finance", "url": "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664", "category": "宏观金融", "lang": "en"},
    {"name": "BBC Business", "url": "https://feeds.bbci.co.uk/news/business/rss.xml", "category": "宏观金融", "lang": "en"},
    {"name": "MarketWatch Top Stories", "url": "https://feeds.content.dowjones.io/public/rss/mw_topstories", "category": "宏观金融", "lang": "en"},
    {"name": "TrendForce 集邦咨询", "url": "https://www.trendforce.com/presscenter/news", "category": "产业科技", "lang": "en"},
    # 政府、央行与安全通告
    {"name": "White House Actions", "url": "https://www.whitehouse.gov/presidential-actions/feed/", "category": "央行政策", "lang": "en"},
    {"name": "White House Briefings", "url": "https://www.whitehouse.gov/briefings-statements/feed/", "category": "央行政策", "lang": "en"},
    {"name": "CISA Advisories", "url": "https://www.cisa.gov/cybersecurity-advisories/all.xml", "category": "科技前沿", "lang": "en"},
    {"name": "Federal Reserve Press", "url": "https://www.federalreserve.gov/feeds/press_all.xml", "category": "央行政策", "lang": "en"},
    {"name": "ECB Press", "url": "https://www.ecb.europa.eu/rss/press.html", "category": "央行政策", "lang": "en"},
    # 航运与能源
    {"name": "OilPrice.com", "url": "https://oilprice.com/rss/main", "category": "大宗能源", "lang": "en"},
    {"name": "gCaptain Maritime", "url": "https://gcaptain.com/feed/", "category": "航运物流", "lang": "en"},
    {"name": "Splash247 Shipping", "url": "https://splash247.com/feed/", "category": "航运物流", "lang": "en"},
    # 科技与科学前沿（英文）
    {"name": "NYT Technology", "url": "https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml", "category": "科技前沿", "lang": "en"},
    {"name": "Bloomberg Technology", "url": "https://feeds.bloomberg.com/technology/news.rss", "category": "科技前沿", "lang": "en"},
    {"name": "Nature", "url": "https://www.nature.com/nature.rss", "category": "科技前沿", "lang": "en"},
    {"name": "Science", "url": "https://www.science.org/action/showFeed?type=etoc&feed=rss&jc=science", "category": "科技前沿", "lang": "en"},
    {"name": "MIT Technology Review", "url": "https://www.technologyreview.com/feed/", "category": "科技前沿", "lang": "en"},
    {"name": "New Scientist", "url": "https://www.newscientist.com/section/news/feed/", "category": "科技前沿", "lang": "en"},
    {"name": "NASA", "url": "https://www.nasa.gov/feed/", "category": "科技前沿", "lang": "en"},
    {"name": "Space.com", "url": "https://www.space.com/feeds.xml", "category": "科技前沿", "lang": "en"},
    {"name": "TechCrunch", "url": "https://techcrunch.com/feed/", "category": "科技前沿", "lang": "en"},
    {"name": "The Verge", "url": "https://www.theverge.com/rss/index.xml", "category": "科技前沿", "lang": "en"},
    {"name": "Hacker News", "url": "https://hnrss.org/frontpage", "category": "科技前沿", "lang": "en"},
    {"name": "WIRED", "url": "https://www.wired.com/feed/rss", "category": "科技前沿", "lang": "en"},
    {"name": "Ars Technica", "url": "https://feeds.arstechnica.com/arstechnica/index", "category": "科技前沿", "lang": "en"},
    {"name": "Quanta Magazine", "url": "https://www.quantamagazine.org/feed/", "category": "科技前沿", "lang": "en"},
    # 俄文 — 官方通讯社、财经与央行
    {"name": "TASS (塔斯社)", "url": "https://tass.ru/rss/v2.xml", "category": "俄语情报", "lang": "ru"},
    {"name": "RIA Novosti (俄新社)", "url": "https://ria.ru/export/rss2/archive/index.xml", "category": "俄语情报", "lang": "ru"},
    {"name": "Interfax (国际文传)", "url": "https://www.interfax.ru/rss.asp", "category": "俄语情报", "lang": "ru"},
    {"name": "Kommersant (生意人报)", "url": "https://www.kommersant.ru/RSS/news.xml", "category": "俄语财经", "lang": "ru"},
    {"name": "Vedomosti (公报)", "url": "https://www.vedomosti.ru/rss/news", "category": "俄语财经", "lang": "ru"},
    {"name": "CBR 俄罗斯央行", "url": "https://www.cbr.ru/rss/eventrss", "category": "央行政策", "lang": "ru"},
    # 日文 — 亚太主流
    {"name": "朝日新闻 头条", "url": "https://www.asahi.com/rss/asahi/newsheadlines.rdf", "category": "亚太资讯", "lang": "ja"},
    {"name": "朝日新闻 商业", "url": "https://www.asahi.com/rss/asahi/business.rdf", "category": "亚太资讯", "lang": "ja"},
    {"name": "朝日新闻 政治", "url": "https://www.asahi.com/rss/asahi/politics.rdf", "category": "亚太资讯", "lang": "ja"},
    {"name": "NHK 国际", "url": "https://news.web.nhk/n-data/conf/na/rss/cat6.xml", "category": "亚太资讯", "lang": "ja"},
    {"name": "NHK 经济", "url": "https://news.web.nhk/n-data/conf/na/rss/cat5.xml", "category": "亚太资讯", "lang": "ja"},
    {"name": "NHK 综合", "url": "https://news.web.nhk/n-data/conf/na/rss/cat0.xml", "category": "亚太资讯", "lang": "ja"},
    # 中文 — 财经、时政、科技与快讯
    {"name": "华尔街日报 中文", "url": "https://cn.wsj.com/rss-news-and-feeds/zh-hans", "category": "宏观金融", "lang": "zh"},
    {"name": "FT 中文网", "url": "https://www.ftchinese.com/rss/feed", "category": "宏观金融", "lang": "zh"},
    {"name": "金十数据快讯", "url": "https://rsshub.rssforever.com/jin10", "category": "宏观金融", "lang": "zh"},
    {"name": "BBC 中文", "url": "https://feeds.bbci.co.uk/zhongwen/simp/rss.xml", "category": "国际地缘", "lang": "zh"},
    {"name": "俄罗斯卫星通讯社 中文", "url": "https://sputniknews.cn/export/rss2/archive/index.xml", "category": "俄语情报", "lang": "zh"},
    {"name": "韩联社 中文", "url": "https://cn.yna.co.kr/RSS/news.xml", "category": "亚太资讯", "lang": "zh"},
    {"name": "中央社 政治", "url": "https://feeds.feedburner.com/rsscna/politics", "category": "亚太资讯", "lang": "zh"},
    {"name": "中央社 科技", "url": "https://feeds.feedburner.com/rsscna/technology", "category": "产业科技", "lang": "zh"},
    {"name": "中央社 两岸", "url": "https://feeds.feedburner.com/rsscna/mainland", "category": "亚太资讯", "lang": "zh"},
    {"name": "中央社 国际", "url": "https://feeds.feedburner.com/rsscna/intworld", "category": "国际地缘", "lang": "zh"},
    {"name": "新华网", "url": "https://plink.anyfeeder.com/newscn/whxw", "category": "央行政策", "lang": "zh"},
    {"name": "人民日报", "url": "https://plink.anyfeeder.com/people-daily", "category": "央行政策", "lang": "zh"},
    {"name": "中国新闻网滚动", "url": "http://www.chinanews.com.cn/rss/scroll-news.xml", "category": "国际地缘", "lang": "zh"},
    {"name": "人民网财经", "url": "http://www.people.com.cn/rss/finance.xml", "category": "宏观金融", "lang": "zh"},
    {"name": "中国民航局 CAAC", "url": "http://www.caac.gov.cn/index.html", "category": "航运物流", "lang": "zh"},
    {"name": "百度热搜", "url": "https://rss.aishort.top/?type=baidu", "category": "综合", "lang": "zh"},
    {"name": "量子位", "url": "https://www.qbitai.com/feed", "category": "产业科技", "lang": "zh"},
    {"name": "36氪", "url": "https://36kr.com/feed", "category": "产业科技", "lang": "zh"},
    {"name": "36氪快讯", "url": "https://36kr.com/newsflashes/", "category": "产业科技", "lang": "zh"},
]

DEFAULT_DASHBOARD_LAYOUT: dict = {
    "version": 2,
    "cols": 24,
    "locked": False,
    "pulseWidth": 268,
    "watchlistSplitWidth": 232,
    "activeWorkspace": "intel_overview",
    "workspaces": [
        {
            "id": "intel_overview",
            "name": "终端总览",
            "widgets": [
                {"id": "w_watchlist_slot", "type": "watchlist_slot", "title": "自选与 K 线", "x": 0, "y": 0, "w": 16, "h": 12, "minW": 8, "minH": 8, "colSpan": 8, "enabled": True, "config": {}},
                {"id": "w_divergence_radar", "type": "divergence_radar", "title": "跨市场背离雷达", "x": 16, "y": 0, "w": 8, "h": 12, "minW": 5, "minH": 6, "colSpan": 4, "enabled": True, "config": {}},
                {"id": "w_sector_heatmap", "type": "sector_heatmap", "title": "板块热力图", "x": 0, "y": 12, "w": 12, "h": 10, "minW": 6, "minH": 7, "colSpan": 6, "enabled": True, "config": {}},
                {"id": "w_macro_curve", "type": "macro_curve", "title": "宏观利率与汇率", "x": 12, "y": 12, "w": 12, "h": 10, "minW": 6, "minH": 7, "colSpan": 6, "enabled": True, "config": {}},
                {"id": "w_live_wire", "type": "live_wire", "title": "实时快讯", "x": 0, "y": 22, "w": 16, "h": 11, "minW": 7, "minH": 6, "colSpan": 8, "enabled": True, "config": {"limit": 24}},
                {"id": "w_desk_note", "type": "desk_note", "title": "Golden Note", "x": 16, "y": 22, "w": 8, "h": 11, "minW": 5, "minH": 6, "colSpan": 4, "enabled": True, "config": {}},
                {"id": "w_entity_pulse", "type": "entity_pulse", "title": "实体关系网络", "x": 0, "y": 33, "w": 8, "h": 10, "minW": 5, "minH": 7, "colSpan": 4, "enabled": True, "config": {}},
                {"id": "w_geo_odds", "type": "geo_odds", "title": "地缘事件概率", "x": 8, "y": 33, "w": 8, "h": 10, "minW": 5, "minH": 6, "colSpan": 4, "enabled": True, "config": {}},
                {"id": "w_connector_hub", "type": "connector_hub", "title": "数据源状态", "x": 16, "y": 33, "w": 8, "h": 10, "minW": 5, "minH": 6, "colSpan": 4, "enabled": True, "config": {}},
            ],
        },
        {
            "id": "multi_lang_wire",
            "name": "快讯监控",
            "widgets": [
                {"id": "w_wire_all", "type": "live_wire", "title": "实时快讯", "x": 0, "y": 0, "w": 16, "h": 14, "minW": 7, "minH": 6, "colSpan": 8, "enabled": True, "config": {"limit": 40}},
                {"id": "w_entity_pulse_2", "type": "entity_pulse", "title": "实体关系网络", "x": 16, "y": 0, "w": 8, "h": 14, "minW": 5, "minH": 7, "colSpan": 4, "enabled": True, "config": {}},
                {"id": "w_sentiment_gauge_2", "type": "sentiment_gauge", "title": "情绪温度计", "x": 0, "y": 14, "w": 10, "h": 10, "minW": 5, "minH": 7, "colSpan": 6, "enabled": True, "config": {}},
                {"id": "w_desk_note_2", "type": "desk_note", "title": "Golden Note", "x": 10, "y": 14, "w": 14, "h": 10, "minW": 5, "minH": 6, "colSpan": 6, "enabled": True, "config": {}},
            ],
        },
        {
            "id": "quant_research",
            "name": "投研与宏观",
            "widgets": [
                {"id": "w_watchlist_2", "type": "watchlist_slot", "title": "自选与 K 线", "x": 0, "y": 0, "w": 16, "h": 13, "minW": 8, "minH": 8, "colSpan": 8, "enabled": True, "config": {}},
                {"id": "w_macro_2", "type": "macro_curve", "title": "宏观利率与汇率", "x": 16, "y": 0, "w": 8, "h": 13, "minW": 6, "minH": 7, "colSpan": 4, "enabled": True, "config": {}},
                {"id": "w_sector_2", "type": "sector_heatmap", "title": "板块热力图", "x": 0, "y": 13, "w": 12, "h": 10, "minW": 6, "minH": 7, "colSpan": 6, "enabled": True, "config": {}},
                {"id": "w_geo_2", "type": "geo_odds", "title": "地缘事件概率", "x": 12, "y": 13, "w": 12, "h": 10, "minW": 5, "minH": 6, "colSpan": 6, "enabled": True, "config": {}},
            ],
        },
    ],
}

_DASH_WIDGET_DEFAULTS: dict[str, tuple[int, int, int, int]] = {
    "watchlist_slot": (16, 12, 8, 8),
    "divergence_radar": (8, 10, 5, 6),
    "sector_heatmap": (12, 10, 6, 7),
    "macro_curve": (12, 10, 6, 7),
    "geo_odds": (8, 10, 5, 6),
    "connector_hub": (8, 10, 5, 6),
    "entity_pulse": (8, 10, 5, 7),
    "sentiment_gauge": (8, 10, 5, 7),
    "live_wire": (16, 11, 7, 6),
    "desk_note": (8, 11, 5, 6),
}


def migrate_dashboard_layout(saved: dict | None) -> tuple[dict, bool]:
    import copy
    if not isinstance(saved, dict) or not saved.get("workspaces"):
        return copy.deepcopy(DEFAULT_DASHBOARD_LAYOUT), False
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
    if "pulseWidth" not in layout:
        layout["pulseWidth"] = 268
        changed = True
    if "watchlistSplitWidth" not in layout:
        layout["watchlistSplitWidth"] = 232
        changed = True

    def_by_ws = {ws["id"]: ws for ws in DEFAULT_DASHBOARD_LAYOUT.get("workspaces", [])}
    has_m3 = any(
        w.get("type") in ("sector_heatmap", "macro_curve", "geo_odds")
        for ws in layout.get("workspaces", [])
        for w in (ws.get("widgets") or [])
    )
    if not has_m3:
        for ws in layout.get("workspaces", []):
            dws = def_by_ws.get(ws.get("id"))
            if not dws:
                continue
            have = {w.get("type") for w in (ws.get("widgets") or [])}
            for dw in (dws.get("widgets") or []):
                if dw.get("type") in ("sector_heatmap", "macro_curve", "geo_odds") and dw.get("type") not in have:
                    ws.setdefault("widgets", []).append(copy.deepcopy(dw))
                    changed = True

    for ws in layout.get("workspaces", []):
        raw_widgets = ws.get("widgets") or []
        widgets = [w for w in raw_widgets if isinstance(w, dict) and w.get("type") != "backtest_slot"]
        if len(widgets) != len(raw_widgets):
            ws["widgets"] = widgets
            changed = True
        need_pack = any("x" not in w or "y" not in w or "w" not in w or "h" not in w for w in widgets)
        cur_x, cur_y, row_h = 0, 0, 0
        for w in widgets:
            wt = w.get("type") or ""
            dw, dh, min_w, min_h = _DASH_WIDGET_DEFAULTS.get(wt, (12, 10, 5, 5))
            if "minW" not in w:
                w["minW"] = min_w
                changed = True
            if "minH" not in w:
                w["minH"] = min_h
                changed = True
            if need_pack or "x" not in w or "y" not in w or "w" not in w or "h" not in w:
                span12 = int(w.get("colSpan") or 0)
                gw = max(min_w, min(24, span12 * 2)) if span12 in (4, 6, 8, 12) else dw
                gh = int(w.get("h") or dh)
                if cur_x + gw > 24:
                    cur_x = 0
                    cur_y += row_h
                    row_h = 0
                w["x"] = cur_x
                w["y"] = cur_y
                w["w"] = gw
                w["h"] = max(min_h, gh)
                cur_x += gw
                row_h = max(row_h, w["h"])
                changed = True
    return layout, changed

SCHEMA = """
CREATE TABLE IF NOT EXISTS feeds (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    url TEXT NOT NULL UNIQUE,
    category TEXT DEFAULT '综合',
    lang TEXT DEFAULT 'auto',
    enabled INTEGER DEFAULT 1,
    etag TEXT DEFAULT '',
    last_modified TEXT DEFAULT '',
    last_fetch_at INTEGER DEFAULT 0,
    last_ok_at INTEGER DEFAULT 0,
    fail_count INTEGER DEFAULT 0,
    last_error TEXT DEFAULT '',
    item_count INTEGER DEFAULT 0,
    created_at INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS news_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    guid_hash TEXT NOT NULL UNIQUE,
    sim_hash TEXT DEFAULT '',
    cluster_id TEXT DEFAULT '',
    feed_id TEXT NOT NULL,
    feed_name TEXT DEFAULT '',
    category TEXT DEFAULT '综合',
    lang TEXT DEFAULT 'en',
    title_orig TEXT NOT NULL,
    summary_orig TEXT DEFAULT '',
    content_orig TEXT DEFAULT '',
    title_zh TEXT DEFAULT '',
    summary_zh TEXT DEFAULT '',
    content_zh TEXT DEFAULT '',
    url TEXT DEFAULT '',
    author TEXT DEFAULT '',
    published_at INTEGER DEFAULT 0,
    fetched_at INTEGER DEFAULT 0,
    l1_status TEXT DEFAULT 'pending',
    l2_status TEXT DEFAULT 'none',
    sentiment TEXT DEFAULT 'neutral',
    impact INTEGER DEFAULT 0,
    entities_json TEXT DEFAULT '[]',
    tags_json TEXT DEFAULT '[]',
    starred INTEGER DEFAULT 0,
    read INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS news_emb (
    item_id INTEGER PRIMARY KEY,
    dim INTEGER NOT NULL,
    vec BLOB NOT NULL,
    model TEXT,
    provider_id TEXT
);

CREATE TABLE IF NOT EXISTS news_entities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    canonical_name TEXT UNIQUE,
    entity_type TEXT,
    aliases_json TEXT DEFAULT '[]',
    mention_count INTEGER DEFAULT 0,
    updated_at INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS news_item_entities (
    item_id INTEGER,
    entity_id INTEGER,
    sentiment TEXT DEFAULT 'neutral',
    PRIMARY KEY (item_id, entity_id)
);

CREATE INDEX IF NOT EXISTS idx_news_pub ON news_items(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_news_feed ON news_items(feed_id);
CREATE INDEX IF NOT EXISTS idx_news_lang ON news_items(lang);
CREATE INDEX IF NOT EXISTS idx_news_cat ON news_items(category);
CREATE INDEX IF NOT EXISTS idx_news_l1 ON news_items(l1_status);
CREATE INDEX IF NOT EXISTS idx_news_cluster ON news_items(cluster_id);
CREATE INDEX IF NOT EXISTS idx_news_sim ON news_items(sim_hash);
CREATE INDEX IF NOT EXISTS idx_news_star ON news_items(starred);
"""

_TRACKING_QS = {
    "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
    "utm_id", "fbclid", "gclid", "spm", "from", "isappinstalled", "nsukey",
}
_CTRL_XML_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
_TAG_RE = re.compile(r"<[^>]+>")
_WS_RE = re.compile(r"\s+")
_CYRILLIC_RE = re.compile(r"[\u0400-\u04FF]")
_CJK_RE = re.compile(r"[\u4e00-\u9fff]")
_LATIN_RE = re.compile(r"[A-Za-z]")


def _feed_id_for_url(url: str) -> str:
    return "f_" + hashlib.sha1(url.strip().encode("utf-8")).hexdigest()[:12]


def normalize_url(raw: str) -> str:
    s = (raw or "").strip()
    if not s:
        return ""
    try:
        u = urllib.parse.urlsplit(s)
        if not u.scheme or not u.netloc:
            return s
        qs = [
            (k, v)
            for k, v in urllib.parse.parse_qsl(u.query, keep_blank_values=True)
            if k.lower() not in _TRACKING_QS
        ]
        new_q = urllib.parse.urlencode(qs, doseq=True)
        return urllib.parse.urlunsplit((u.scheme.lower(), u.netloc.lower(), u.path, new_q, ""))
    except ValueError:
        return s


def strip_html(raw: str) -> str:
    if not raw:
        return ""
    text = re.sub(r"(?is)<(script|style|noscript)[^>]*>.*?</\1>", " ", raw)
    text = re.sub(r"(?i)<br\s*/?>|</p>|</div>|</li>|</h[1-6]>", "\n", text)
    text = _TAG_RE.sub(" ", text)
    text = html.unescape(text)
    lines = [_WS_RE.sub(" ", ln).strip() for ln in text.splitlines()]
    return "\n".join(ln for ln in lines if ln)


def detect_lang(text: str) -> str:
    s = (text or "").strip()
    if not s:
        return "en"
    cyr = len(_CYRILLIC_RE.findall(s))
    cjk = len(_CJK_RE.findall(s))
    lat = len(_LATIN_RE.findall(s))
    total = cyr + cjk + lat
    if total == 0:
        return "other"
    if cyr >= 3 and cyr / total >= 0.25:
        return "ru"
    if cjk >= 2 and cjk / total >= 0.18:
        return "zh"
    if lat >= 3 and lat / total >= 0.35:
        return "en"
    return "other"


def title_simhash(title: str, summary: str = "") -> str:
    return eng_mod.content_simhash(title, summary)


def _hamming_hex(a: str, b: str) -> int:
    return eng_mod.hamming_hex(a, b)


def parse_timestamp(raw: str) -> int:
    s = (raw or "").strip()
    if not s:
        return 0
    local_tz = datetime.now().astimezone().tzinfo
    try:
        dt = email.utils.parsedate_to_datetime(s)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=local_tz)
        return int(dt.timestamp())
    except Exception:
        pass
    iso = s
    if iso.endswith("Z"):
        iso = iso[:-1] + "+00:00"
    iso = re.sub(r"([+-]\d{2})(\d{2})$", r"\1:\2", iso)
    try:
        dt = datetime.fromisoformat(iso)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=local_tz)
        return int(dt.timestamp())
    except Exception:
        pass
    for fmt in ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d %H:%M", "%Y-%m-%d", "%Y/%m/%d %H:%M:%S", "%Y/%m/%d"):
        try:
            return int(datetime.strptime(s[:19], fmt).replace(tzinfo=local_tz).timestamp())
        except ValueError:
            continue
    return 0


def _local_tag(tag) -> str:
    if not isinstance(tag, str):
        return ""
    return tag.rsplit("}", 1)[-1].lower() if "}" in tag else tag.lower()


def _child_text(node, *names: str) -> str:
    want = {n.lower() for n in names}
    for ch in node:
        if _local_tag(ch.tag) in want:
            txt = "".join(ch.itertext()).strip()
            if txt:
                return txt
    return ""


def _atom_link(node) -> str:
    fallback = ""
    for ch in node:
        if _local_tag(ch.tag) != "link":
            continue
        href = (ch.attrib.get("href") or "").strip()
        rel = (ch.attrib.get("rel") or "alternate").strip().lower()
        if href:
            if rel == "alternate":
                return href
            if not fallback:
                fallback = href
        txt = (ch.text or "").strip()
        if txt and not fallback:
            fallback = txt
    return fallback


def parse_feed_xml(raw_bytes: bytes, feed_url: str = "") -> tuple[str, list[dict]]:
    root = None
    try:
        root, _is_lxml = eng_mod.parse_xml_root_fast(raw_bytes)
    except Exception:
        root = None

    if root is None:
        text = ""
        m = re.search(br'encoding=["\']([A-Za-z0-9_\-]+)["\']', raw_bytes[:300], re.I)
        enc_candidates = []
        if m:
            enc_candidates.append(m.group(1).decode("ascii", "ignore"))
        enc_candidates.extend(["utf-8-sig", "utf-8", "cp1251", "gb18030", "latin-1"])
        for enc in enc_candidates:
            try:
                text = raw_bytes.decode(enc)
                break
            except (LookupError, UnicodeDecodeError):
                continue
        if not text:
            text = raw_bytes.decode("utf-8", "replace")
        text = _CTRL_XML_RE.sub("", text).strip()
        root = ET.fromstring(text)
    root_name = _local_tag(root.tag)

    feed_title = ""
    entries: list[ET.Element] = []
    is_atom = root_name == "feed"
    if is_atom:
        feed_title = strip_html(_child_text(root, "title"))
        entries = [ch for ch in root if _local_tag(ch.tag) == "entry"]
    elif root_name == "rss":
        channel = next((ch for ch in root if _local_tag(ch.tag) == "channel"), root)
        feed_title = strip_html(_child_text(channel, "title"))
        entries = [ch for ch in channel if _local_tag(ch.tag) == "item"]
    else:
        # RDF / RSS 1.0
        channel = next((ch for ch in root if _local_tag(ch.tag) == "channel"), None)
        if channel is not None:
            feed_title = strip_html(_child_text(channel, "title"))
        entries = [el for el in root.iter() if _local_tag(el.tag) == "item"]

    items: list[dict] = []
    now = int(time.time())
    for ent in entries:
        title = strip_html(_child_text(ent, "title"))
        link = _atom_link(ent) if is_atom else (_child_text(ent, "link") or _atom_link(ent))
        if not link and feed_url:
            link = ""
        link_norm = normalize_url(link)
        guid = _child_text(ent, "guid", "id") or link_norm or title
        if not title and not link_norm:
            continue
        if not title:
            title = link_norm

        desc_raw = _child_text(ent, "description", "summary")
        content_raw = _child_text(ent, "encoded", "content")
        summary = strip_html(desc_raw or content_raw)
        content = strip_html(content_raw or desc_raw)
        if len(summary) > 600:
            summary = summary[:597].rstrip() + "…"
        if len(content) > 20000:
            content = content[:20000]

        author = strip_html(_child_text(ent, "author", "creator"))
        if not author:
            for ch in ent:
                if _local_tag(ch.tag) == "author":
                    author = strip_html(_child_text(ch, "name"))
                    if author:
                        break
        pub_raw = _child_text(ent, "pubdate", "published", "updated", "date")
        pub_ts = parse_timestamp(pub_raw) or now
        items.append({
            "guid": guid,
            "url": link_norm or link,
            "title_orig": title,
            "summary_orig": summary,
            "content_orig": content,
            "author": author[:120],
            "published_at": pub_ts,
        })
    return feed_title, items


class NewsStore:
    """Thread-safe SQLite store for RSS feeds, multilingual news items, embeddings, and entities."""

    def __init__(self, db_path: str) -> None:
        self.db_path = db_path
        os.makedirs(os.path.dirname(db_path) or ".", exist_ok=True)
        self._write_lock = threading.Lock()
        self.sim_index = eng_mod.SimHashIndex(window_sec=72 * 3600)
        self._ent_cache_lock = threading.RLock()
        self._ent_cache_loaded = False
        self._ent_by_id: dict[int, dict] = {}
        self._ent_alias_index: dict[str, int] = {}
        self._l0_lock = threading.RLock()
        self._l0_auto: _AliasAutomaton | None = None
        self._l0_auto_at = 0.0
        self._l0_auto_count = -1
        self._status_cache: tuple[float, dict] | None = None
        self._graph_cache: dict[tuple[int, int], tuple[float, dict]] = {}
        self._read_cache_lock = threading.Lock()
        with self.con() as c:
            c.executescript(SCHEMA)
        self._migrate_schema()
        try:
            with self.con() as c:
                cnt = c.execute("SELECT COUNT(*) FROM feeds").fetchone()[0]
            if not cnt:
                self.import_presets()
        except Exception:
            pass
        self.warm_sim_index()

    def _migrate_schema(self) -> None:
        with self._write_lock, self.con() as c:
            feed_cols = {r["name"] for r in c.execute("PRAGMA table_info(feeds)").fetchall()}
            if "tier" not in feed_cols:
                c.execute("ALTER TABLE feeds ADD COLUMN tier INTEGER DEFAULT 3")
            item_cols = {r["name"] for r in c.execute("PRAGMA table_info(news_items)").fetchall()}
            if "is_canonical" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN is_canonical INTEGER DEFAULT 1")
            if "quality_score" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN quality_score REAL DEFAULT 0")
            if "dedup_reason" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN dedup_reason TEXT DEFAULT ''")
            if "conflict_level" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN conflict_level INTEGER DEFAULT -1")
            if "title_en" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN title_en TEXT DEFAULT ''")
            if "summary_en" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN summary_en TEXT DEFAULT ''")
            if "content_en" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN content_en TEXT DEFAULT ''")
            if "event_type" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN event_type TEXT DEFAULT ''")
            if "l0_done" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN l0_done INTEGER DEFAULT 0")
            if "asset_impacts_json" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN asset_impacts_json TEXT DEFAULT '{}'")
            if "topics_json" not in item_cols:
                c.execute("ALTER TABLE news_items ADD COLUMN topics_json TEXT DEFAULT '[]'")
            ent_cols = {r["name"] for r in c.execute("PRAGMA table_info(news_entities)").fetchall()}
            if "canonical_name_en" not in ent_cols:
                c.execute("ALTER TABLE news_entities ADD COLUMN canonical_name_en TEXT DEFAULT ''")
            c.execute(
                """CREATE TABLE IF NOT EXISTS security_entity_map (
                       secid TEXT NOT NULL,
                       entity_id INTEGER NOT NULL,
                       relation TEXT DEFAULT 'company',
                       weight REAL DEFAULT 1.0,
                       source TEXT DEFAULT 'auto',
                       updated_at INTEGER DEFAULT 0,
                       PRIMARY KEY (secid, entity_id)
                   )"""
            )
            c.execute("CREATE INDEX IF NOT EXISTS idx_sem_entity ON security_entity_map(entity_id)")
            c.execute(
                """CREATE TABLE IF NOT EXISTS marker_feedback (
                       secid TEXT NOT NULL,
                       item_id INTEGER NOT NULL,
                       verdict TEXT DEFAULT 'irrelevant',
                       ts INTEGER DEFAULT 0,
                       PRIMARY KEY (secid, item_id)
                   )"""
            )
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
            # Zero-token backfill for existing English items
            c.execute(
                "UPDATE news_items SET title_en=title_orig, summary_en=summary_orig "
                "WHERE lang='en' AND (title_en IS NULL OR title_en='')"
            )
            c.execute("CREATE INDEX IF NOT EXISTS idx_news_canon_pub ON news_items(is_canonical, published_at DESC)")
            c.execute("CREATE INDEX IF NOT EXISTS idx_news_canon_l1 ON news_items(is_canonical, l1_status, published_at DESC)")
            c.execute("CREATE INDEX IF NOT EXISTS idx_news_entities_lower ON news_entities(LOWER(canonical_name))")
            c.execute("CREATE INDEX IF NOT EXISTS idx_news_emb_model ON news_emb(model)")
            c.execute("CREATE INDEX IF NOT EXISTS idx_nie_entity ON news_item_entities(entity_id, item_id, sentiment)")
            c.execute("CREATE INDEX IF NOT EXISTS idx_news_canon_read ON news_items(is_canonical, read)")
            c.execute("CREATE INDEX IF NOT EXISTS idx_news_event_type ON news_items(event_type, published_at DESC)")
            c.execute("CREATE INDEX IF NOT EXISTS idx_news_l0 ON news_items(is_canonical, l0_done, published_at DESC)")
            c.execute("CREATE TABLE IF NOT EXISTS news_meta (k TEXT PRIMARY KEY, v TEXT)")
            # One-time: recent Chinese flashes skipped L1 before; queue them for LLM scoring (no translation)
            if not c.execute("SELECT 1 FROM news_meta WHERE k='l1_requeue_zh_v1'").fetchone():
                cutoff_q = int(time.time()) - 7 * 86400
                c.execute(
                    """UPDATE news_items SET l1_status='pending'
                       WHERE is_canonical=1 AND l1_status='done' AND impact=0
                         AND (entities_json IS NULL OR entities_json IN ('','[]'))
                         AND published_at >= ?""",
                    (cutoff_q,),
                )
                c.execute(
                    "INSERT OR REPLACE INTO news_meta(k, v) VALUES ('l1_requeue_zh_v1', ?)",
                    (str(int(time.time())),),
                )

            # Backfill authority tiers for feeds that still have default/NULL tier
            for fr in c.execute("SELECT id, name, url, category, tier FROM feeds").fetchall():
                cur_t = fr["tier"]
                inferred = infer_feed_tier(fr["name"] or "", fr["url"] or "", fr["category"] or "")
                if cur_t is None or (int(cur_t) == 3 and inferred != 3):
                    c.execute("UPDATE feeds SET tier=? WHERE id=?", (inferred, fr["id"]))

    def warm_sim_index(self, window_hours: int = 72) -> int:
        cutoff = int(time.time()) - max(1, int(window_hours)) * 3600
        self.sim_index.clear()
        with self.con() as c:
            rows = c.execute(
                """SELECT id, sim_hash, cluster_id, published_at, feed_id, title_orig, summary_orig
                   FROM news_items
                   WHERE is_canonical = 1 AND published_at >= ?""",
                (cutoff,),
            ).fetchall()
        for r in rows:
            sh = r["sim_hash"] or eng_mod.content_simhash(r["title_orig"] or "", r["summary_orig"] or "")
            self.sim_index.add(
                int(r["id"]),
                sh,
                r["cluster_id"] or "",
                int(r["published_at"] or 0),
                feed_id=r["feed_id"] or "",
                has_body=bool((r["summary_orig"] or "").strip()),
                title=r["title_orig"] or "",
            )
        return len(rows)

    @contextlib.contextmanager
    def con(self):
        with udb_mod.borrow(self.db_path, readonly=False) as c:
            yield c

    def _invalidate_read_caches(self) -> None:
        with self._read_cache_lock:
            self._status_cache = None
            self._graph_cache.clear()

    def list_feeds(self) -> list[dict]:
        with self.con() as c:
            rows = c.execute(
                "SELECT * FROM feeds ORDER BY enabled DESC, category ASC, name ASC"
            ).fetchall()
            return [dict(r) for r in rows]

    def get_feed(self, feed_id: str) -> dict | None:
        with self.con() as c:
            row = c.execute("SELECT * FROM feeds WHERE id=?", (feed_id,)).fetchone()
            return dict(row) if row else None

    def save_feed(self, data: dict) -> dict:
        url = str(data.get("url") or "").strip()
        if not url:
            raise ValueError("RSS 源地址不能为空")
        fid = str(data.get("id") or "").strip() or _feed_id_for_url(url)
        name = str(data.get("name") or "").strip() or urllib.parse.urlsplit(url).netloc or url
        category = str(data.get("category") or "综合").strip() or "综合"
        lang = str(data.get("lang") or "auto").strip().lower() or "auto"
        if lang not in ("auto", "zh", "en", "ru", "other"):
            lang = "auto"
        enabled = 1 if data.get("enabled", True) else 0
        now = int(time.time())
        with self._write_lock, self.con() as c:
            existing = c.execute("SELECT id FROM feeds WHERE id=? OR url=?", (fid, url)).fetchone()
            if existing:
                fid = existing["id"]
                c.execute(
                    "UPDATE feeds SET name=?, url=?, category=?, lang=?, enabled=? WHERE id=?",
                    (name, url, category, lang, enabled, fid),
                )
            else:
                c.execute(
                    """INSERT INTO feeds (id, name, url, category, lang, enabled, created_at)
                       VALUES (?, ?, ?, ?, ?, ?, ?)""",
                    (fid, name, url, category, lang, enabled, now),
                )
            row = c.execute("SELECT * FROM feeds WHERE id=?", (fid,)).fetchone()
            return dict(row)

    def delete_feed(self, feed_id: str, delete_items: bool = False) -> int:
        with self._write_lock, self.con() as c:
            if delete_items:
                c.execute("DELETE FROM news_items WHERE feed_id=?", (feed_id,))
            cur = c.execute("DELETE FROM feeds WHERE id=?", (feed_id,))
            return cur.rowcount

    def import_presets(self, langs: list[str] | None = None) -> dict:
        allow = {x.lower() for x in langs} if langs else None
        added = 0
        skipped = 0
        now = int(time.time())
        with self._write_lock, self.con() as c:
            existing = {
                normalize_url(r["url"]).rstrip("/")
                for r in c.execute("SELECT url FROM feeds").fetchall()
                if r["url"]
            }
            for item in PRESET_FEEDS:
                if allow and item["lang"].lower() not in allow:
                    continue
                url = item["url"].strip()
                norm = normalize_url(url).rstrip("/")
                if norm in existing:
                    skipped += 1
                    continue
                fid = _feed_id_for_url(url)
                c.execute(
                    """INSERT OR IGNORE INTO feeds (id, name, url, category, lang, enabled, created_at)
                       VALUES (?, ?, ?, ?, ?, 1, ?)""",
                    (fid, item["name"], url, item["category"], item["lang"], now),
                )
                existing.add(norm)
                added += 1
        return {"added": added, "skipped": skipped}

    def import_opml(self, xml_text: str) -> dict:
        cleaned = _CTRL_XML_RE.sub("", xml_text or "").strip()
        if not cleaned:
            raise ValueError("OPML 内容为空")
        root = ET.fromstring(cleaned)
        body = next((ch for ch in root if _local_tag(ch.tag) == "body"), root)
        found: list[tuple[str, str, str]] = []

        def walk(node: ET.Element, group: str) -> None:
            for ch in node:
                if _local_tag(ch.tag) != "outline":
                    continue
                url = (ch.attrib.get("xmlUrl") or ch.attrib.get("xmlurl") or "").strip()
                title = (
                    ch.attrib.get("title")
                    or ch.attrib.get("text")
                    or urllib.parse.urlsplit(url).netloc
                    or "未命名源"
                ).strip()
                if url:
                    found.append((title, url, group or "OPML 导入"))
                else:
                    sub = (ch.attrib.get("title") or ch.attrib.get("text") or group).strip()
                    walk(ch, sub)

        walk(body, "综合")
        added = 0
        skipped = 0
        now = int(time.time())
        with self._write_lock, self.con() as c:
            for title, url, cat in found:
                if c.execute("SELECT 1 FROM feeds WHERE url=?", (url,)).fetchone():
                    skipped += 1
                    continue
                fid = _feed_id_for_url(url)
                c.execute(
                    """INSERT OR IGNORE INTO feeds (id, name, url, category, lang, enabled, created_at)
                       VALUES (?, ?, ?, ?, 'auto', 1, ?)""",
                    (fid, title[:120], url, cat[:60], now),
                )
                added += 1
        return {"total": len(found), "added": added, "skipped": skipped}

    def export_opml(self) -> str:
        feeds = self.list_feeds()
        groups: dict[str, list[dict]] = {}
        for f in feeds:
            groups.setdefault(f.get("category") or "综合", []).append(f)
        opml = ET.Element("opml", {"version": "2.0"})
        head = ET.SubElement(opml, "head")
        ET.SubElement(head, "title").text = "O2 情报终端 RSS 订阅源"
        body = ET.SubElement(opml, "body")
        for cat, items in groups.items():
            grp = ET.SubElement(body, "outline", {"text": cat, "title": cat})
            for f in items:
                ET.SubElement(
                    grp,
                    "outline",
                    {
                        "type": "rss",
                        "text": f.get("name") or "",
                        "title": f.get("name") or "",
                        "xmlUrl": f.get("url") or "",
                    },
                )
        return '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(opml, encoding="unicode")

    def record_feed_result(
        self,
        feed_id: str,
        *,
        ok: bool,
        etag: str = "",
        last_modified: str = "",
        error: str = "",
    ) -> None:
        now = int(time.time())
        with self._write_lock, self.con() as c:
            cnt_row = c.execute("SELECT COUNT(*) AS n FROM news_items WHERE feed_id=?", (feed_id,)).fetchone()
            cnt = int(cnt_row["n"]) if cnt_row else 0
            if ok:
                c.execute(
                    """UPDATE feeds SET last_fetch_at=?, last_ok_at=?, fail_count=0, last_error='',
                       etag=?, last_modified=?, item_count=? WHERE id=?""",
                    (now, now, etag, last_modified, cnt, feed_id),
                )
            else:
                c.execute(
                    """UPDATE feeds SET last_fetch_at=?, fail_count=fail_count+1, last_error=?, item_count=?
                       WHERE id=?""",
                    (now, error[:400], cnt, feed_id),
                )

    def insert_items(self, feed: dict, parsed: list[dict]) -> int:
        return int(self.insert_items_detailed(feed, parsed).get("inserted") or 0)

    def insert_items_detailed(self, feed: dict, parsed: list[dict]) -> dict:
        if not parsed:
            return {"inserted": 0, "canonical_ids": [], "demoted_ids": [], "l1_deduped": 0}
        now = int(time.time())
        inserted = 0
        l1_deduped = 0
        canonical_ids: list[int] = []
        demoted_ids: list[int] = []
        feed_lang = (feed.get("lang") or "auto").lower()
        tier = int(feed.get("tier") or infer_feed_tier(feed.get("name") or "", feed.get("url") or "", feed.get("category") or ""))

        with self._write_lock, self.con() as c:
            for it in parsed:
                key_src = it["url"] or f"{feed['id']}::{it['guid']}::{it['title_orig']}"
                guid_hash = hashlib.sha1(key_src.encode("utf-8")).hexdigest()
                if c.execute("SELECT 1 FROM news_items WHERE guid_hash=?", (guid_hash,)).fetchone():
                    continue

                title = it["title_orig"]
                summary = it["summary_orig"]
                content = it["content_orig"]
                pub_ts = int(it["published_at"] or now)
                lang = feed_lang if feed_lang in ("zh", "en", "ru", "ja") else detect_lang(f"{title} {summary}")
                sh = eng_mod.content_simhash(title, summary)
                q_score = compute_quality_score(tier, title, summary, content, lang)
                has_body = bool((summary or "").strip())

                match = self.sim_index.query(
                    sh,
                    pub_ts,
                    max_hamming=5,
                    feed_id=feed["id"],
                    has_body=has_body,
                    title=title,
                )

                is_zh = lang == "zh"
                is_canonical = 1
                dedup_reason = ""
                l1_status = "pending"
                cluster_id = guid_hash[:12]
                demote_target_id = 0

                if match is not None:
                    match_id, match_cid, _dist = match
                    mrow = c.execute(
                        "SELECT id, cluster_id, feed_id, title_orig, quality_score, starred, l1_status FROM news_items WHERE id=?",
                        (match_id,),
                    ).fetchone()
                    if mrow:
                        cluster_id = mrow["cluster_id"] or match_cid or cluster_id
                        old_score = float(mrow["quality_score"] or 0.0)
                        if _should_promote(
                            q_score, old_score,
                            new_feed_id=feed["id"], old_feed_id=mrow["feed_id"] or "",
                            new_title=title, old_title=mrow["title_orig"] or "",
                            old_starred=int(mrow["starred"] or 0),
                        ):
                            # Promote newer / higher-authority / fuller wire update (e.g. 4th LD > URGENT)
                            is_canonical = 1
                            dedup_reason = ""
                            demote_target_id = int(mrow["id"])
                        else:
                            # Fold duplicate immediately: 0 LLM, 0 GPU embedding, 0 vector/FTS indexing
                            is_canonical = 0
                            l1_status = "skipped_dup"
                            dedup_reason = "simhash"
                            l1_deduped += 1

                cur = c.execute(
                    """INSERT OR IGNORE INTO news_items (
                        guid_hash, sim_hash, cluster_id, feed_id, feed_name, category, lang,
                        title_orig, summary_orig, content_orig,
                        title_zh, summary_zh, content_zh,
                        title_en, summary_en, content_en,
                        url, author, published_at, fetched_at, l1_status, l2_status,
                        is_canonical, quality_score, dedup_reason
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?, ?, '', ?, ?, ?, ?, ?, 'none', ?, ?, ?)""",
                    (
                        guid_hash,
                        sh,
                        cluster_id,
                        feed["id"],
                        feed.get("name") or "",
                        feed.get("category") or "综合",
                        lang,
                        title,
                        summary,
                        content,
                        title if is_zh else "",
                        summary if is_zh else "",
                        title if lang == "en" else "",
                        summary if lang == "en" else "",
                        it["url"],
                        it["author"],
                        pub_ts,
                        now,
                        l1_status,
                        is_canonical,
                        q_score,
                        dedup_reason,
                    ),
                )
                new_id = int(cur.lastrowid or 0)
                if cur.rowcount <= 0 or new_id <= 0:
                    continue
                inserted += 1

                if demote_target_id > 0:
                    c.execute(
                        """UPDATE news_items
                           SET is_canonical = 0,
                               dedup_reason = 'demoted',
                               l1_status = CASE WHEN l1_status = 'pending' THEN 'skipped_dup' ELSE l1_status END
                           WHERE id = ?""",
                        (demote_target_id,),
                    )
                    c.execute("DELETE FROM news_emb WHERE item_id=?", (demote_target_id,))
                    self.sim_index.remove(demote_target_id)
                    demoted_ids.append(demote_target_id)

                if is_canonical == 1:
                    self.sim_index.add(
                        new_id,
                        sh,
                        cluster_id,
                        pub_ts,
                        feed_id=feed["id"],
                        has_body=has_body,
                        title=title,
                    )
                    try:
                        self._l0_apply(c, new_id, title, summary, tier)
                    except Exception:
                        pass
                    canonical_ids.append(new_id)

        return {
            "inserted": inserted,
            "canonical_ids": canonical_ids,
            "demoted_ids": demoted_ids,
            "l1_deduped": l1_deduped,
        }

    def query_items(
        self,
        *,
        lang: str = "",
        category: str = "",
        feed_id: str = "",
        q: str = "",
        starred: bool = False,
        sentiment: str = "",
        min_impact: int = 0,
        hours: int = 0,
        entity: str = "",
        unread_only: bool = False,
        canonical_only: bool = True,
        fts_ids: list[int] | None = None,
        limit: int = 40,
        offset: int = 0,
    ) -> dict:
        where: list[str] = []
        params: list = []
        if canonical_only and not starred:
            where.append("is_canonical = 1")
        if lang and lang != "all":
            where.append("lang = ?")
            params.append(lang)
        if category and category != "all":
            where.append("category = ?")
            params.append(category)
        if feed_id:
            where.append("feed_id = ?")
            params.append(feed_id)
        if starred:
            where.append("starred = 1")
        if unread_only:
            where.append("read = 0")
        if sentiment and sentiment != "all":
            where.append("sentiment = ?")
            params.append(sentiment)
        if min_impact > 0:
            where.append("impact >= ?")
            params.append(min_impact)
        if hours > 0:
            where.append("published_at >= ?")
            params.append(int(time.time()) - hours * 3600)
        if entity.strip():
            ent_name = entity.strip()
            where.append(
                "(id IN (SELECT nie.item_id FROM news_item_entities nie "
                "JOIN news_entities ne ON ne.id=nie.entity_id WHERE ne.canonical_name=?) "
                "OR entities_json LIKE ?)"
            )
            params.extend([ent_name, f"%{ent_name}%"])
        if fts_ids is not None:
            if not fts_ids:
                return {"items": [], "total": 0}
            ph = ",".join("?" for _ in fts_ids)
            where.append(f"id IN ({ph})")
            params.extend(int(i) for i in fts_ids)
        elif q.strip():
            like = f"%{q.strip()}%"
            where.append(
                "(title_zh LIKE ? OR title_orig LIKE ? OR summary_zh LIKE ? "
                "OR summary_orig LIKE ? OR feed_name LIKE ? OR entities_json LIKE ?)"
            )
            params.extend([like, like, like, like, like, like])

        sql_where = ("WHERE " + " AND ".join(where)) if where else ""
        lim = max(1, min(200, int(limit or 40)))
        off = max(0, int(offset or 0))
        with self.con() as c:
            total = int(c.execute(f"SELECT COUNT(*) FROM news_items {sql_where}", params).fetchone()[0])
            rows = c.execute(
                f"""SELECT id, guid_hash, sim_hash, cluster_id, feed_id, feed_name, category, lang,
                           title_orig, summary_orig, title_zh, summary_zh, title_en, summary_en,
                           url, author, published_at, fetched_at,
                           l1_status, l2_status, sentiment, impact, entities_json, tags_json, starred, read
                    FROM news_items {sql_where}
                    ORDER BY published_at DESC, id DESC
                    LIMIT ? OFFSET ?""",
                [*params, lim, off],
            ).fetchall()
            cluster_counts: dict[str, int] = {}
            cids = list({r["cluster_id"] for r in rows if r["cluster_id"]})
            if cids:
                ph = ",".join("?" for _ in cids)
                for cr in c.execute(
                    f"SELECT cluster_id, COUNT(*) AS n FROM news_items WHERE cluster_id IN ({ph}) GROUP BY cluster_id",
                    cids,
                ):
                    cluster_counts[cr["cluster_id"]] = int(cr["n"])
            self._ensure_entity_cache(c)
            items = []
            for r in rows:
                d = dict(r)
                if d.get("lang") == "en":
                    if not d.get("title_en"):
                        d["title_en"] = d.get("title_orig") or ""
                    if not d.get("summary_en"):
                        d["summary_en"] = d.get("summary_orig") or ""
                d["tags"] = _safe_json_list(d.pop("tags_json", "[]"))
                ents = _safe_json_list(d.pop("entities_json", "[]"))
                for e in ents:
                    if isinstance(e, dict) and not e.get("name_en"):
                        rec = self._ent_by_id.get(int(e.get("id") or 0))
                        if rec and rec.get("canonical_name_en"):
                            e["name_en"] = rec["canonical_name_en"]
                d["entities"] = ents
                d["cluster_count"] = cluster_counts.get(d["cluster_id"], 1)
                items.append(d)
            return {"items": items, "total": total}

    def get_item(self, item_id: int) -> dict | None:
        with self.con() as c:
            row = c.execute("SELECT * FROM news_items WHERE id=?", (item_id,)).fetchone()
            if not row:
                return None
            self._ensure_entity_cache(c)
            d = dict(row)
            if d.get("lang") == "en":
                if not d.get("title_en"):
                    d["title_en"] = d.get("title_orig") or ""
                if not d.get("summary_en"):
                    d["summary_en"] = d.get("summary_orig") or ""
                if not d.get("content_en"):
                    d["content_en"] = d.get("content_orig") or ""
            d["tags"] = _safe_json_list(d.pop("tags_json", "[]"))
            ents = _safe_json_list(d.pop("entities_json", "[]"))
            for e in ents:
                if isinstance(e, dict) and not e.get("name_en"):
                    rec = self._ent_by_id.get(int(e.get("id") or 0))
                    if rec and rec.get("canonical_name_en"):
                        e["name_en"] = rec["canonical_name_en"]
            d["entities"] = ents
            siblings = []
            if d.get("cluster_id"):
                srows = c.execute(
                    """SELECT id, feed_name, lang, title_orig, title_zh, title_en, url, published_at, sentiment
                       FROM news_items WHERE cluster_id=? AND id!=? ORDER BY published_at DESC LIMIT 12""",
                    (d["cluster_id"], item_id),
                ).fetchall()
                siblings = [dict(x) for x in srows]
                for sb in siblings:
                    if sb.get("lang") == "en" and not sb.get("title_en"):
                        sb["title_en"] = sb.get("title_orig") or ""
            d["cluster_items"] = siblings
            return d

    def toggle_star(self, item_id: int, starred: bool | None = None) -> bool:
        with self._write_lock, self.con() as c:
            row = c.execute("SELECT starred FROM news_items WHERE id=?", (item_id,)).fetchone()
            if not row:
                return False
            nxt = (1 if starred else 0) if starred is not None else (0 if row["starred"] else 1)
            c.execute("UPDATE news_items SET starred=? WHERE id=?", (nxt, item_id))
            self._invalidate_read_caches()
            return bool(nxt)

    def mark_read(self, item_id: int) -> None:
        with self._write_lock, self.con() as c:
            c.execute("UPDATE news_items SET read=1 WHERE id=?", (item_id,))
        self._invalidate_read_caches()

    def mark_all_read(self) -> int:
        with self._write_lock, self.con() as c:
            cur = c.execute("UPDATE news_items SET read=1 WHERE read=0")
            self._invalidate_read_caches()
            return cur.rowcount

    def _ensure_entity_cache(self, c: sqlite3.Connection) -> None:
        with self._ent_cache_lock:
            if self._ent_cache_loaded:
                return
            self._ent_by_id.clear()
            self._ent_alias_index.clear()
            for er in c.execute(
                "SELECT id, canonical_name, canonical_name_en, entity_type, aliases_json, mention_count FROM news_entities"
            ).fetchall():
                eid = int(er["id"])
                aliases = _safe_json_list(er["aliases_json"])
                cname_en = str(er["canonical_name_en"] or "").strip()
                mc = int(er["mention_count"] or 1)
                self._ent_by_id[eid] = {
                    "id": eid,
                    "canonical_name": er["canonical_name"],
                    "canonical_name_en": cname_en,
                    "entity_type": er["entity_type"] or "ORG",
                    "aliases": aliases,
                    "mention_count": mc,
                }

                def _bind_alias(alias: str, _eid: int = eid, _mc: int = mc) -> None:
                    key = str(alias or "").strip().lower()
                    if not key:
                        return
                    cur = self._ent_alias_index.get(key)
                    if cur is not None and cur != _eid:
                        old_mc = int((self._ent_by_id.get(cur) or {}).get("mention_count") or 0)
                        if old_mc >= _mc:
                            return
                    self._ent_alias_index[key] = _eid

                _bind_alias(er["canonical_name"])
                if cname_en:
                    _bind_alias(cname_en)
                for al in aliases:
                    _bind_alias(al)
            self._ent_cache_loaded = True

    def _get_l0_automaton(self, c: sqlite3.Connection) -> _AliasAutomaton:
        with self._l0_lock:
            now_t = time.time()
            if (self._l0_auto is not None
                    and self._l0_auto_count == len(self._ent_alias_index)
                    and (now_t - self._l0_auto_at) < 300.0):
                return self._l0_auto
            self._ensure_entity_cache(c)
            auto = _AliasAutomaton()
            for alias, eid in list(self._ent_alias_index.items()):
                pat = str(alias or "").strip().lower()
                if not pat or len(pat) < 2 or len(pat) > 40 or pat.isdigit():
                    continue
                if all(ord(ch) < 128 for ch in pat) and len(pat) < 3:
                    continue
                auto.add(pat, eid)
            auto.build()
            self._l0_auto = auto
            self._l0_auto_at = now_t
            self._l0_auto_count = len(self._ent_alias_index)
            return auto

    def _l0_apply(self, c: sqlite3.Connection, item_id: int, title: str, summary: str, tier: int = 3) -> None:
        """L0 fast path: dictionary entity linking only (0 LLM tokens).

        Sentiment / impact / main event classification are scored by the L1 LLM batch
        (including Chinese flashes); here we only fill entities so chart attribution can
        work immediately, and set a rule-based event_type only as a fallback when blank.
        """
        row = c.execute(
            "SELECT entities_json, event_type FROM news_items WHERE id=?",
            (int(item_id),),
        ).fetchone()
        if not row:
            return
        text = f"{title or ''} {(summary or '')[:400]}".strip()
        if not text:
            c.execute("UPDATE news_items SET l0_done=1 WHERE id=?", (int(item_id),))
            return
        auto = self._get_l0_automaton(c)
        hits = auto.find(text.lower())
        cur_ent = str(row["entities_json"] or "[]").strip()
        has_ent = cur_ent not in ("", "[]")
        if not has_ent and hits and self._ent_by_id:
            top = sorted(
                hits.items(),
                key=lambda kv: (kv[1], int((self._ent_by_id.get(kv[0]) or {}).get("mention_count") or 0)),
                reverse=True,
            )[:5]
            ents_out = []
            for eid, _cnt in top:
                rec = self._ent_by_id.get(eid) or {}
                if not rec:
                    continue
                ents_out.append({
                    "id": int(eid),
                    "name": rec.get("canonical_name") or "",
                    "name_en": rec.get("canonical_name_en") or "",
                    "type": rec.get("entity_type") or "ORG",
                    "stance": "neutral",
                })
            if ents_out:
                c.execute(
                    "UPDATE news_items SET entities_json=? WHERE id=?",
                    (json.dumps(ents_out, ensure_ascii=False), int(item_id)),
                )
                for e in ents_out:
                    c.execute(
                        "INSERT OR IGNORE INTO news_item_entities(item_id, entity_id, sentiment) VALUES (?,?,?)",
                        (int(item_id), int(e["id"]), "neutral"),
                    )
        if not str(row["event_type"] or "").strip():
            c.execute("UPDATE news_items SET event_type=? WHERE id=?", (detect_event_type(text), int(item_id)))
        c.execute("UPDATE news_items SET l0_done=1 WHERE id=?", (int(item_id),))

    def backfill_l0(self, days: int = 30, limit: int = 800) -> int:
        cutoff = int(time.time()) - max(1, int(days)) * 86400
        with self.con() as c:
            rows = c.execute(
                """SELECT id, title_orig, title_zh, summary_orig, summary_zh, feed_id
                   FROM news_items
                   WHERE is_canonical = 1 AND l0_done = 0 AND published_at >= ?
                   ORDER BY published_at DESC, id DESC LIMIT ?""",
                (cutoff, int(limit)),
            ).fetchall()
        if not rows:
            return 0
        feeds = {f["id"]: f for f in self.list_feeds()}
        done = 0
        with self._write_lock, self.con() as c:
            self._get_l0_automaton(c)
            for r in rows:
                f = feeds.get(r["feed_id"]) or {}
                tier = int(f.get("tier") or infer_feed_tier(
                    f.get("name") or "", f.get("url") or "", f.get("category") or ""
                ))
                title = r["title_orig"] or r["title_zh"] or ""
                summary = r["summary_orig"] or r["summary_zh"] or ""
                try:
                    self._l0_apply(c, int(r["id"]), title, summary, tier)
                except Exception:
                    c.execute("UPDATE news_items SET l0_done=1 WHERE id=?", (int(r["id"]),))
                done += 1
        return done

    def link_security_entity(
        self,
        secid: str,
        name: str,
        *,
        name_en: str = "",
        aliases: list[str] | None = None,
        relation: str = "company",
        weight: float = 1.0,
    ) -> int:
        secid = str(secid or "").strip()
        name = str(name or "").strip()
        aliases_clean = [str(a).strip() for a in (aliases or []) if str(a).strip()]
        if not secid:
            return 0
        now = int(time.time())
        eid = 0
        with self._write_lock, self.con() as c:
            self._ensure_entity_cache(c)
            # 1) exact canonical name / English name match first (avoids alias collisions like 英伟达股票)
            for nm in [name, name_en, *aliases_clean]:
                nm_s = str(nm or "").strip()
                if not nm_s:
                    continue
                row = c.execute(
                    """SELECT id FROM news_entities
                       WHERE (lower(canonical_name)=lower(?) OR lower(canonical_name_en)=lower(?))
                         AND entity_type IN ('ORG','ASSET')
                       ORDER BY mention_count DESC LIMIT 1""",
                    (nm_s, nm_s),
                ).fetchone()
                if row:
                    eid = int(row["id"])
                    break
            # 2) then the alias index (highest mention-count entity wins)
            if eid <= 0:
                for nm in [name, name_en, *aliases_clean]:
                    if not nm:
                        continue
                    hit = self._ent_alias_index.get(str(nm).lower())
                    if hit:
                        eid = int(hit)
                        break
            # 3) fuzzy containment fallback
            if eid <= 0 and name:
                like = f"%{name}%"
                row = c.execute(
                    """SELECT id FROM news_entities
                       WHERE (canonical_name LIKE ? OR canonical_name_en LIKE ?)
                         AND entity_type IN ('ORG','ASSET')
                       ORDER BY mention_count DESC LIMIT 1""",
                    (like, like),
                ).fetchone()
                if row:
                    eid = int(row["id"])
            if eid <= 0 and name:
                canon_en = name_en or (name if all(ord(ch) < 128 for ch in name) else "")
                aliases_all: list[str] = []
                for a in aliases_clean + ([name_en] if name_en else []):
                    if a and a.lower() != name.lower() and a not in aliases_all:
                        aliases_all.append(a)
                cur = c.execute(
                    """INSERT INTO news_entities
                       (canonical_name, canonical_name_en, entity_type, aliases_json, mention_count, updated_at)
                       VALUES (?, ?, 'ORG', ?, 0, ?)""",
                    (name, canon_en, json.dumps(aliases_all[:24], ensure_ascii=False), now),
                )
                eid = int(cur.lastrowid or 0)
                if eid > 0:
                    with self._ent_cache_lock:
                        self._ent_by_id[eid] = {
                            "id": eid, "canonical_name": name, "canonical_name_en": canon_en,
                            "entity_type": "ORG", "aliases": aliases_all[:24], "mention_count": 0,
                        }
                        self._ent_alias_index[name.lower()] = eid
                        if canon_en:
                            self._ent_alias_index[canon_en.lower()] = eid
                        for a in aliases_all[:24]:
                            self._ent_alias_index[str(a).lower()] = eid
                    with self._l0_lock:
                        self._l0_auto = None
                    # let the L0 backfill re-scan recent items mentioning this new entity
                    cutoff_b = int(time.time()) - 30 * 86400
                    for a in [name, *aliases_all[:4]]:
                        if len(str(a)) < 2:
                            continue
                        c.execute(
                            """UPDATE news_items SET l0_done=0
                               WHERE is_canonical=1 AND published_at>=? AND l0_done=1 AND (
                                   title_orig LIKE ? OR title_zh LIKE ? OR summary_orig LIKE ? OR summary_zh LIKE ?)""",
                            (cutoff_b, f"%{a}%", f"%{a}%", f"%{a}%", f"%{a}%"),
                        )
            if eid > 0:
                c.execute(
                    """INSERT INTO security_entity_map (secid, entity_id, relation, weight, source, updated_at)
                       VALUES (?, ?, ?, ?, 'auto', ?)
                       ON CONFLICT(secid, entity_id) DO UPDATE SET
                           relation=excluded.relation, weight=excluded.weight, updated_at=excluded.updated_at""",
                    (secid, eid, relation, float(weight), now),
                )
        return eid

    def get_security_entities(self, secid: str) -> list[dict]:
        try:
            with self.con() as c:
                rows = c.execute(
                    "SELECT entity_id, relation, weight FROM security_entity_map WHERE secid=?",
                    (str(secid or "").strip(),),
                ).fetchall()
                return [dict(r) for r in rows]
        except Exception:
            return []

    def record_marker_feedback(self, secid: str, item_id: int, verdict: str = "irrelevant") -> None:
        secid = str(secid or "").strip()
        if not secid or not item_id:
            return
        verdict = str(verdict or "irrelevant").strip().lower()
        with self._write_lock, self.con() as c:
            if verdict == "irrelevant":
                c.execute(
                    """INSERT INTO marker_feedback(secid, item_id, verdict, ts) VALUES (?,?,?,?)
                       ON CONFLICT(secid, item_id) DO UPDATE SET verdict=excluded.verdict, ts=excluded.ts""",
                    (secid, int(item_id), verdict, int(time.time())),
                )
            else:
                c.execute("DELETE FROM marker_feedback WHERE secid=? AND item_id=?", (secid, int(item_id)))

    def irrelevant_marker_ids(self, secid: str) -> set[int]:
        try:
            with self.con() as c:
                rows = c.execute(
                    "SELECT item_id FROM marker_feedback WHERE secid=? AND verdict='irrelevant'",
                    (str(secid or "").strip(),),
                ).fetchall()
                return {int(r["item_id"]) for r in rows}
        except Exception:
            return set()

    def upsert_item_entities(
        self,
        item_id: int,
        entities: list[dict],
        sentiment: str = "neutral",
        glossary: list[dict] | None = None,
        entity_vec_index=None,
        embed_fn=None,
    ) -> list[dict]:
        """Normalize entities via glossary + alias cache + 2-hit promotion into cloud vector disambiguation."""
        gl_map: dict[str, str] = {}
        gl_en_map: dict[str, str] = {}
        gl_zh_set: set[str] = set()
        for g in (glossary or []) + DEFAULT_GLOSSARY:
            if not isinstance(g, dict):
                continue
            term = str(g.get("term") or "").strip()
            zh = str(g.get("zh") or "").strip()
            note = str(g.get("note") or "").strip()
            if term and zh:
                gl_map[term.lower()] = zh
                gl_zh_set.add(zh.lower())
                en_pick = ""
                if not _CJK_RE.search(term) and not _CYRILLIC_RE.search(term):
                    en_pick = term
                elif note and not _CJK_RE.search(note) and not _CYRILLIC_RE.search(note):
                    en_pick = note
                if en_pick:
                    gl_en_map[zh.lower()] = en_pick
                    gl_en_map[term.lower()] = en_pick

        def _norm_stance(val: str, fallback: str) -> str:
            s = (val or "").strip().lower()
            if s in ("bullish", "b", "+"):
                return "bullish"
            if s in ("bearish", "s", "-"):
                return "bearish"
            if s in ("neutral", "n", "0"):
                return "neutral"
            return fallback

        def _types_compatible(t1: str, t2: str) -> bool:
            if t1 == t2:
                return True
            pair = {t1, t2}
            return pair in ({"ORG", "LOC"}, {"ORG", "PER"})

        sent = _norm_stance(sentiment, "neutral")
        now = int(time.time())
        parsed: list[tuple[str, str, str, str, str, str, bool]] = []  # (canon, canon_en, raw_name, raw_alias, etype, ent_sent, in_glossary)
        seen_canon: set[str] = set()
        for raw in entities[:4]:
            ent_sent = sent
            raw_name_en = ""
            if isinstance(raw, str):
                raw_name, etype, raw_alias = raw.strip(), "ORG", ""
            elif isinstance(raw, dict):
                raw_name = str(raw.get("name") or raw.get("canonical_name") or raw.get("n") or "").strip()
                raw_name_en = str(raw.get("name_en") or raw.get("canonical_name_en") or raw.get("ne") or "").strip()
                etype = str(raw.get("type") or raw.get("entity_type") or raw.get("tp") or raw.get("t") or "ORG").strip().upper()
                raw_alias = str(raw.get("alias") or raw.get("al") or raw.get("a") or "").strip()
                raw_st = str(raw.get("stance") or raw.get("sentiment") or raw.get("st") or raw.get("s") or "").strip()
                ent_sent = _norm_stance(raw_st, sent)
            else:
                continue
            # 过滤一次性 EVENT 短语、空词、单字泛词或超长句子片段
            if not raw_name or len(raw_name) < 2 or len(raw_name) > 48:
                continue
            if etype == "EVENT":
                continue
            if etype not in ("ORG", "PER", "LOC", "ASSET"):
                etype = "ORG"
            in_gl = (raw_name.lower() in gl_map) or (raw_alias.lower() in gl_map) or (raw_name.lower() in gl_zh_set)
            canon = gl_map.get(raw_name.lower()) or gl_map.get(raw_alias.lower()) or raw_name
            if len(canon) < 2 or len(canon) > 48:
                continue
            if not raw_name_en:
                raw_name_en = gl_en_map.get(canon.lower()) or gl_en_map.get(raw_name.lower()) or gl_en_map.get(raw_alias.lower()) or ""
            if not raw_name_en and not _CJK_RE.search(raw_name) and not _CYRILLIC_RE.search(raw_name):
                raw_name_en = raw_name
            elif not raw_name_en and raw_alias and len(raw_alias) >= 2 and not _CJK_RE.search(raw_alias) and not _CYRILLIC_RE.search(raw_alias):
                raw_name_en = raw_alias
            if canon.lower() in seen_canon:
                continue
            seen_canon.add(canon.lower())
            parsed.append((canon, raw_name_en, raw_name, raw_alias, etype, ent_sent, in_gl))

        # 2-hit 准入降温：仅对「术语表核心词」或「第 2 次出现即将转正的实体」调云端 Embedding，
        # 避免 70%+ 一次性长尾词白白消耗向量额度并污染向量索引
        vec_by_idx: dict[int, np.ndarray] = {}
        if parsed and entity_vec_index is not None and embed_fn is not None:
            with self.con() as c_chk:
                self._ensure_entity_cache(c_chk)
            embed_idxs: list[int] = []
            embed_txts: list[str] = []
            with self._ent_cache_lock:
                for idx_i, (canon, raw_name_en, raw_name, raw_alias, _etype, _es, in_gl) in enumerate(parsed):
                    eid_hit = self._ent_alias_index.get(canon.lower()) or self._ent_alias_index.get(raw_name.lower())
                    if eid_hit is None and raw_name_en:
                        eid_hit = self._ent_alias_index.get(raw_name_en.lower())
                    if eid_hit is None and raw_alias:
                        eid_hit = self._ent_alias_index.get(raw_alias.lower())
                    need_embed = False
                    if eid_hit is None:
                        need_embed = in_gl
                    else:
                        rec_hit = self._ent_by_id.get(eid_hit)
                        if rec_hit and int(rec_hit.get("mention_count") or 1) == 1:
                            need_embed = True
                    if need_embed:
                        embed_idxs.append(idx_i)
                        q_txt = f"{canon} ({raw_alias})" if raw_alias and raw_alias.lower() != canon.lower() else canon
                        embed_txts.append(q_txt)
            if embed_txts:
                try:
                    vecs = embed_fn(embed_txts)
                    if vecs is not None and vecs.ndim == 2 and vecs.shape[0] == len(embed_idxs):
                        entity_vec_index.ensure_dim(int(vecs.shape[1]))
                        for idx_i, v in zip(embed_idxs, vecs):
                            vec_by_idx[idx_i] = v
                except Exception:
                    vec_by_idx.clear()

        normalized: list[dict] = []
        vec_added = False
        with self._write_lock, self.con() as c:
            self._ensure_entity_cache(c)
            c.execute("DELETE FROM news_item_entities WHERE item_id=?", (item_id,))
            for idx_i, (canon, raw_name_en, raw_name, raw_alias, etype, ent_sent, in_gl) in enumerate(parsed):
                with self._ent_cache_lock:
                    eid = self._ent_alias_index.get(canon.lower()) or self._ent_alias_index.get(raw_name.lower())
                    if eid is None and raw_name_en:
                        eid = self._ent_alias_index.get(raw_name_en.lower())
                    if eid is None and raw_alias:
                        eid = self._ent_alias_index.get(raw_alias.lower())

                cand_vec = vec_by_idx.get(idx_i)
                if eid is None and cand_vec is not None and entity_vec_index is not None and len(entity_vec_index) > 0:
                    try:
                        hits = entity_vec_index.search(cand_vec, k=3)
                        for h_eid, h_sim in hits:
                            if h_sim < 0.88:
                                break
                            rec_cand = self._ent_by_id.get(h_eid)
                            if not rec_cand:
                                continue
                            ct = rec_cand["entity_type"] or "ORG"
                            if ct == etype or (h_sim >= 0.91 and _types_compatible(ct, etype)):
                                eid = h_eid
                                break
                    except Exception:
                        pass

                if eid is not None:
                    rec = self._ent_by_id[eid]
                    prev_cnt = int(rec.get("mention_count") or 1)
                    # 第 2 次出现转正时，顺手检查向量库里是否有高度相似的老实体可合并
                    if prev_cnt == 1 and cand_vec is not None and entity_vec_index is not None and len(entity_vec_index) > 0:
                        try:
                            hits = entity_vec_index.search(cand_vec, k=3)
                            for h_eid, h_sim in hits:
                                if h_eid == eid:
                                    continue
                                if h_sim < 0.88:
                                    break
                                rec_cand = self._ent_by_id.get(h_eid)
                                if not rec_cand or int(rec_cand.get("mention_count") or 1) < 2:
                                    continue
                                ct = rec_cand["entity_type"] or "ORG"
                                if ct == etype or (h_sim >= 0.91 and _types_compatible(ct, etype)):
                                    # 将 1 次候选并入已有活跃主实体
                                    old_eid = eid
                                    old_name = rec["canonical_name"]
                                    old_aliases = list(rec["aliases"])
                                    c.execute(
                                        "UPDATE OR IGNORE news_item_entities SET entity_id=? WHERE entity_id=?",
                                        (h_eid, old_eid),
                                    )
                                    c.execute("DELETE FROM news_item_entities WHERE entity_id=?", (old_eid,))
                                    c.execute("DELETE FROM news_entities WHERE id=?", (old_eid,))
                                    eid = h_eid
                                    rec = rec_cand
                                    prev_cnt = int(rec.get("mention_count") or 2)
                                    with self._ent_cache_lock:
                                        self._ent_by_id.pop(old_eid, None)
                                        for a_old in [old_name, *old_aliases]:
                                            if a_old:
                                                self._ent_alias_index[str(a_old).lower()] = h_eid
                                    for a_old in [old_name, *old_aliases]:
                                        if a_old and a_old != rec["canonical_name"] and a_old not in rec["aliases"]:
                                            rec["aliases"].append(a_old)
                                    break
                        except Exception:
                            pass

                    aliases = list(rec["aliases"])
                    changed = False
                    for cand in (raw_name, raw_alias, raw_name_en):
                        if cand and cand != rec["canonical_name"] and cand not in aliases:
                            aliases.append(cand)
                            changed = True
                    new_cnt = prev_cnt + 1
                    canon_en = str(rec.get("canonical_name_en") or "").strip()
                    if not canon_en and raw_name_en:
                        canon_en = raw_name_en
                    c.execute(
                        "UPDATE news_entities SET canonical_name_en=?, aliases_json=?, mention_count=?, updated_at=? WHERE id=?",
                        (canon_en, json.dumps(aliases[:24], ensure_ascii=False), new_cnt, now, eid),
                    )
                    with self._ent_cache_lock:
                        rec["mention_count"] = new_cnt
                        if canon_en and not rec.get("canonical_name_en"):
                            rec["canonical_name_en"] = canon_en
                            self._ent_alias_index[canon_en.lower()] = eid
                        if changed:
                            rec["aliases"] = aliases[:24]
                            for al in aliases[:24]:
                                self._ent_alias_index[al.lower()] = eid
                    if prev_cnt == 1 and cand_vec is not None and entity_vec_index is not None:
                        entity_vec_index.add(eid, cand_vec)
                        vec_added = True
                    canon = rec["canonical_name"]
                    etype = rec["entity_type"] or etype
                else:
                    aliases = [x for x in (raw_name, raw_alias) if x and x != canon]
                    canon_en = raw_name_en or (canon if not _CJK_RE.search(canon) and not _CYRILLIC_RE.search(canon) else "")
                    cur = c.execute(
                        """INSERT INTO news_entities (canonical_name, canonical_name_en, entity_type, aliases_json, mention_count, updated_at)
                           VALUES (?, ?, ?, ?, 1, ?)""",
                        (canon, canon_en, etype, json.dumps(aliases[:24], ensure_ascii=False), now),
                    )
                    eid = int(cur.lastrowid)
                    with self._ent_cache_lock:
                        self._ent_by_id[eid] = {
                            "id": eid,
                            "canonical_name": canon,
                            "canonical_name_en": canon_en,
                            "entity_type": etype,
                            "aliases": aliases,
                            "mention_count": 1,
                        }
                        self._ent_alias_index[canon.lower()] = eid
                        if canon_en:
                            self._ent_alias_index[canon_en.lower()] = eid
                        for al in aliases:
                            self._ent_alias_index[al.lower()] = eid
                    if in_gl and entity_vec_index is not None and cand_vec is not None:
                        entity_vec_index.add(eid, cand_vec)
                        vec_added = True

                c.execute(
                    "INSERT OR REPLACE INTO news_item_entities (item_id, entity_id, sentiment) VALUES (?, ?, ?)",
                    (item_id, eid, ent_sent),
                )
                normalized.append({
                    "id": eid,
                    "name": canon,
                    "name_en": canon_en or (canon if not _CJK_RE.search(canon) and not _CYRILLIC_RE.search(canon) else ""),
                    "type": etype,
                    "stance": ent_sent,
                })

            c.execute(
                "UPDATE news_items SET entities_json=? WHERE id=?",
                (json.dumps(normalized, ensure_ascii=False), item_id),
            )

        if vec_added and entity_vec_index is not None:
            try:
                entity_vec_index.save()
            except Exception:
                pass
        return normalized

    def list_entities(
        self,
        *,
        hours: int = 168,
        entity_type: str = "",
        q: str = "",
        limit: int = 40,
    ) -> list[dict]:
        where = ["ni.is_canonical = 1"]
        params: list = []
        if hours > 0:
            where.append("ni.published_at >= ?")
            params.append(int(time.time()) - hours * 3600)
        if entity_type and entity_type != "all":
            where.append("ne.entity_type = ?")
            params.append(entity_type.upper())
        if q.strip():
            like = f"%{q.strip()}%"
            where.append("(ne.canonical_name LIKE ? OR ne.canonical_name_en LIKE ? OR ne.aliases_json LIKE ?)")
            params.extend([like, like, like])
        else:
            where.append("ne.mention_count >= 2")
        sql_w = " AND ".join(where)
        lim = max(1, min(100, int(limit or 40)))
        with self.con() as c:
            rows = c.execute(
                f"""SELECT ne.id, ne.canonical_name, ne.canonical_name_en, ne.entity_type, ne.aliases_json, ne.mention_count,
                           COUNT(nie.item_id) AS mentions,
                           SUM(CASE WHEN nie.sentiment='bullish' THEN 1 ELSE 0 END) AS bullish,
                           SUM(CASE WHEN nie.sentiment='bearish' THEN 1 ELSE 0 END) AS bearish,
                           SUM(CASE WHEN nie.sentiment='neutral' THEN 1 ELSE 0 END) AS neutral,
                           MAX(ni.published_at) AS last_seen
                    FROM news_entities ne
                    JOIN news_item_entities nie ON nie.entity_id = ne.id
                    JOIN news_items ni ON ni.id = nie.item_id
                    WHERE {sql_w}
                    GROUP BY ne.id
                    ORDER BY mentions DESC, last_seen DESC
                    LIMIT ?""",
                [*params, lim],
            ).fetchall()
            out = []
            for r in rows:
                b, br, nu = int(r["bullish"] or 0), int(r["bearish"] or 0), int(r["neutral"] or 0)
                tot = max(1, b + br + nu)
                aliases = _safe_json_list(r["aliases_json"])
                cname = r["canonical_name"]
                cname_en = str(r["canonical_name_en"] or "").strip()
                if not cname_en:
                    if not _CJK_RE.search(cname) and not _CYRILLIC_RE.search(cname):
                        cname_en = cname
                    else:
                        for al in aliases:
                            als = str(al or "").strip()
                            if len(als) >= 2 and not _CJK_RE.search(als) and not _CYRILLIC_RE.search(als):
                                cname_en = als
                                break
                out.append({
                    "id": int(r["id"]),
                    "canonical_name": cname,
                    "canonical_name_en": cname_en,
                    "entity_type": r["entity_type"] or "ORG",
                    "aliases": aliases,
                    "total_mentions": int(r["mention_count"] or 0),
                    "mentions": int(r["mentions"] or 0),
                    "bullish": b,
                    "bearish": br,
                    "neutral": nu,
                    "net_sentiment": round((b - br) / tot, 2),
                    "last_seen": int(r["last_seen"] or 0),
                })
            return out

    def entity_profile(self, name_or_id: str, hours: int = 168) -> dict | None:
        key = str(name_or_id or "").strip()
        if not key:
            return None
        cutoff = int(time.time()) - hours * 3600 if hours > 0 else 0
        with self.con() as c:
            if key.isdigit():
                ent = c.execute("SELECT * FROM news_entities WHERE id=?", (int(key),)).fetchone()
            else:
                ent = c.execute(
                    "SELECT * FROM news_entities WHERE canonical_name=? OR LOWER(canonical_name_en)=LOWER(?) LIMIT 1",
                    (key, key),
                ).fetchone()
                if not ent:
                    ent = c.execute(
                        "SELECT * FROM news_entities WHERE canonical_name LIKE ? OR canonical_name_en LIKE ? OR aliases_json LIKE ? LIMIT 1",
                        (f"%{key}%", f"%{key}%", f"%{key}%"),
                    ).fetchone()
            if not ent:
                return None
            eid = int(ent["id"])
            sent_row = c.execute(
                """SELECT COUNT(*) AS mentions,
                          SUM(CASE WHEN nie.sentiment='bullish' THEN 1 ELSE 0 END) AS bullish,
                          SUM(CASE WHEN nie.sentiment='bearish' THEN 1 ELSE 0 END) AS bearish,
                          SUM(CASE WHEN nie.sentiment='neutral' THEN 1 ELSE 0 END) AS neutral
                   FROM news_item_entities nie
                   JOIN news_items ni ON ni.id = nie.item_id
                   WHERE nie.entity_id=? AND ni.is_canonical=1 AND ni.published_at >= ?""",
                (eid, cutoff),
            ).fetchone()
            co_rows = c.execute(
                """SELECT ne2.id, ne2.canonical_name, ne2.canonical_name_en, ne2.entity_type, COUNT(*) AS co_count
                   FROM news_item_entities a
                   JOIN news_item_entities b ON a.item_id = b.item_id AND b.entity_id != a.entity_id
                   JOIN news_entities ne2 ON ne2.id = b.entity_id
                   JOIN news_items ni ON ni.id = a.item_id
                   WHERE a.entity_id=? AND ni.is_canonical=1 AND ni.published_at >= ?
                   GROUP BY ne2.id
                   ORDER BY co_count DESC
                   LIMIT 15""",
                (eid, cutoff),
            ).fetchall()
            news_rows = c.execute(
                """SELECT ni.id, ni.feed_name, ni.category, ni.lang, ni.title_orig, ni.title_zh, ni.title_en,
                          ni.summary_zh, ni.summary_en, ni.summary_orig, ni.url, ni.published_at, ni.sentiment, ni.impact
                   FROM news_item_entities nie
                   JOIN news_items ni ON ni.id = nie.item_id
                   WHERE nie.entity_id=? AND ni.is_canonical=1 AND ni.published_at >= ?
                   ORDER BY ni.published_at DESC
                   LIMIT 20""",
                (eid, cutoff),
            ).fetchall()
        b = int((sent_row["bullish"] if sent_row else 0) or 0)
        br = int((sent_row["bearish"] if sent_row else 0) or 0)
        nu = int((sent_row["neutral"] if sent_row else 0) or 0)
        ep_items = []
        for r in news_rows:
            d = dict(r)
            if d.get("lang") == "en":
                if not d.get("title_en"):
                    d["title_en"] = d.get("title_orig") or ""
                if not d.get("summary_en"):
                    d["summary_en"] = d.get("summary_orig") or ""
            ep_items.append(d)
        return {
            "id": eid,
            "canonical_name": ent["canonical_name"],
            "canonical_name_en": str(ent["canonical_name_en"] or "").strip(),
            "entity_type": ent["entity_type"] or "ORG",
            "aliases": _safe_json_list(ent["aliases_json"]),
            "total_mentions": int(ent["mention_count"] or 0),
            "mentions": int((sent_row["mentions"] if sent_row else 0) or 0),
            "bullish": b,
            "bearish": br,
            "neutral": nu,
            "net_sentiment": round((b - br) / max(1, b + br + nu), 2),
            "co_entities": [dict(r) for r in co_rows],
            "items": ep_items,
        }

    def entity_graph(self, hours: int = 168, max_nodes: int = 36) -> dict:
        lim = max(12, min(60, int(max_nodes or 36)))
        key = (int(hours), lim)
        now = time.monotonic()
        with self._read_cache_lock:
            hit = self._graph_cache.get(key)
            if hit and (now - hit[0]) < 25.0:
                return hit[1]
        nodes = self.list_entities(hours=hours, limit=lim)
        if not nodes:
            return {"nodes": [], "edges": [], "countries": [], "events": [], "assets": []}
        assets_raw = self.list_entities(hours=hours, entity_type="ASSET", limit=28)
        cutoff = int(time.time()) - hours * 3600 if hours > 0 else 0
        with self.con() as c:
            item_rows = c.execute(
                """SELECT id, feed_name, category, lang, title_zh, title_en, title_orig,
                          summary_zh, summary_en, summary_orig,
                          sentiment, impact, conflict_level, published_at
                   FROM news_items
                   WHERE is_canonical = 1 AND published_at >= ?
                   ORDER BY published_at DESC
                   LIMIT 1200""",
                (cutoff,),
            ).fetchall()
            if not item_rows:
                return {"nodes": nodes, "edges": [], "countries": [], "events": [], "assets": []}
            item_ids = [int(r["id"]) for r in item_rows]
            ph = ",".join("?" for _ in item_ids)
            link_rows = c.execute(
                f"""SELECT nie.item_id, nie.entity_id, nie.sentiment,
                           ne.canonical_name, ne.canonical_name_en, ne.entity_type
                    FROM news_item_entities nie
                    JOIN news_entities ne ON ne.id = nie.entity_id
                    WHERE nie.item_id IN ({ph})""",
                item_ids,
            ).fetchall()
        res = geo_mod.aggregate_geo_intelligence(
            nodes=nodes,
            item_rows=[dict(r) for r in item_rows],
            item_entity_links=[dict(r) for r in link_rows],
            all_assets_raw=assets_raw,
        )
        with self._read_cache_lock:
            if len(self._graph_cache) > 16:
                self._graph_cache.clear()
            self._graph_cache[key] = (time.monotonic(), res)
        return res

    def get_pending_l1(self, limit: int = 24, target_lang: str = "zh") -> list[dict]:
        with self.con() as c:
            if target_lang == "en":
                rows = c.execute(
                    """SELECT id, lang, title_orig, summary_orig, l1_status FROM news_items
                       WHERE is_canonical=1 AND (
                           l1_status='pending'
                           OR (lang != 'en' AND (title_en IS NULL OR title_en=''))
                       )
                       ORDER BY published_at DESC, id DESC LIMIT ?""",
                    (limit,),
                ).fetchall()
            else:
                rows = c.execute(
                    """SELECT id, lang, title_orig, summary_orig, l1_status FROM news_items
                       WHERE is_canonical=1 AND (
                           l1_status='pending'
                           OR (lang != 'zh' AND (title_zh IS NULL OR title_zh=''))
                       )
                       ORDER BY published_at DESC, id DESC LIMIT ?""",
                    (limit,),
                ).fetchall()
            return [dict(r) for r in rows]

    def save_l1_batch(self, updates: list[dict]) -> int:
        if not updates:
            return 0
        with self._write_lock, self.con() as c:
            for u in updates:
                af = normalize_asset_impacts(u.get("asset_impacts"))
                af_json = json.dumps(af, ensure_ascii=False, separators=(",", ":")) if af else ""
                fb_txt = " ".join(
                    str(u.get(k) or "") for k in ("title_zh", "summary_zh", "title_en", "summary_en")
                )
                tps = attr_mod.normalize_topics(u.get("topics") or u.get("tp"), fb_txt)
                tps_json = json.dumps(tps, ensure_ascii=False, separators=(",", ":"))
                c.execute(
                    """UPDATE news_items
                       SET title_zh=COALESCE(NULLIF(?, ''), title_zh),
                           summary_zh=COALESCE(NULLIF(?, ''), summary_zh),
                           title_en=COALESCE(NULLIF(?, ''), title_en),
                           summary_en=COALESCE(NULLIF(?, ''), summary_en),
                           sentiment=?, impact=?, conflict_level=?, tags_json=?,
                           event_type=COALESCE(NULLIF(?, ''), event_type),
                           asset_impacts_json=CASE WHEN ?!='' THEN ? ELSE IFNULL(asset_impacts_json, '{}') END,
                           topics_json=CASE WHEN ?!='' AND ?!='[]' THEN ? ELSE IFNULL(topics_json, '[]') END,
                           l1_status=?
                       WHERE id=?""",
                    (
                        u.get("title_zh") or "",
                        u.get("summary_zh") or "",
                        u.get("title_en") or "",
                        u.get("summary_en") or "",
                        u.get("sentiment") or "neutral",
                        int(u.get("impact") or 0),
                        int(u.get("conflict_level")) if u.get("conflict_level") is not None else -1,
                        json.dumps(u.get("tags") or [], ensure_ascii=False),
                        str(u.get("event_type") or "").strip(),
                        af_json,
                        af_json,
                        tps_json,
                        tps_json,
                        tps_json,
                        u.get("l1_status") or "done",
                        int(u["id"]),
                    ),
                )
        return len(updates)

    def save_l2_item(
        self,
        item_id: int,
        content_orig: str,
        content_zh: str = "",
        content_en: str = "",
    ) -> None:
        with self._write_lock, self.con() as c:
            c.execute(
                """UPDATE news_items
                   SET content_orig=?,
                       content_zh=COALESCE(NULLIF(?, ''), content_zh),
                       content_en=COALESCE(NULLIF(?, ''), content_en),
                       l2_status='done'
                   WHERE id=?""",
                (content_orig, content_zh or "", content_en or "", item_id),
            )

    def compute_breaking(self, c: sqlite3.Connection, *, hours: int = 24, limit: int = 5) -> list[dict]:
        """Institutional BREAKING scorer:
        Combines time decay (4h half-life) + multi-source/cross-lingual cluster resonance
        + source authority tier + LLM impact + multilingual high-severity signals (fair to ZH/EN/RU/JA).
        """
        now = int(time.time())
        cutoff = now - max(1, int(hours)) * 3600
        rows = c.execute(
            """SELECT ni.id, ni.lang, ni.feed_id, ni.feed_name, ni.category,
                      ni.title_zh, ni.title_en, ni.title_orig, ni.summary_zh, ni.summary_orig,
                      ni.impact, ni.sentiment, ni.published_at, ni.cluster_id,
                      IFNULL(f.tier, 3) AS tier
               FROM news_items ni
               LEFT JOIN feeds f ON f.id = ni.feed_id
               WHERE ni.is_canonical = 1 AND ni.published_at >= ?
               ORDER BY ni.published_at DESC
               LIMIT 450""",
            (cutoff,),
        ).fetchall()
        if not rows:
            rows = c.execute(
                """SELECT ni.id, ni.lang, ni.feed_id, ni.feed_name, ni.category,
                          ni.title_zh, ni.title_en, ni.title_orig, ni.summary_zh, ni.summary_orig,
                          ni.impact, ni.sentiment, ni.published_at, ni.cluster_id,
                          IFNULL(f.tier, 3) AS tier
                   FROM news_items ni
                   LEFT JOIN feeds f ON f.id = ni.feed_id
                   WHERE ni.is_canonical = 1
                   ORDER BY ni.published_at DESC
                   LIMIT 120"""
            ).fetchall()
        if not rows:
            return []

        cids = list({r["cluster_id"] for r in rows if r["cluster_id"]})
        clst_stats: dict[str, tuple[int, int]] = {}
        if cids:
            ph = ",".join("?" for _ in cids)
            for cr in c.execute(
                f"""SELECT cluster_id, COUNT(*) AS cnt, COUNT(DISTINCT lang) AS langs
                    FROM news_items
                    WHERE cluster_id IN ({ph})
                    GROUP BY cluster_id""",
                cids,
            ):
                clst_stats[cr["cluster_id"]] = (int(cr["cnt"] or 1), int(cr["langs"] or 1))

        scored: list[tuple[float, dict]] = []
        for r in rows:
            cid = r["cluster_id"] or ""
            c_cnt, l_cnt = clst_stats.get(cid, (1, 1))
            age_h = max(0.0, (now - int(r["published_at"] or now)) / 3600.0)
            freshness = 0.5 ** (age_h / 4.0)  # 4-hour half-life

            # 1) Multi-source & cross-lingual resonance (works even before LLM translates!)
            resonance_pts = min(42.0, max(0, c_cnt - 1) * 14.0) + min(48.0, max(0, l_cnt - 1) * 24.0)

            # 2) Severity: LLM impact OR multilingual rule signals (ensures ZH & untranslated wires aren't blind)
            imp = int(r["impact"] or 0)
            llm_pts = {5: 42.0, 4: 26.0, 3: 10.0}.get(imp, 0.0)
            sig_pts, sig_tags = _breaking_signal_points(
                f"{r['title_zh'] or ''} {r['title_orig'] or ''}",
                f"{r['summary_zh'] or ''} {r['summary_orig'] or ''}",
            )
            severity_pts = max(llm_pts, sig_pts) + (0.25 * min(llm_pts, sig_pts))

            # 3) Source authority tier
            tier = int(r["tier"] or 3)
            tier_pts = {5: 16.0, 4: 10.0, 3: 4.0}.get(tier, 0.0)

            raw_score = resonance_pts + severity_pts + tier_pts
            brk_score = round(raw_score * (0.30 + 0.70 * freshness), 1)

            tags = list(sig_tags)
            tags_en = list(sig_tags)
            if l_cnt >= 2:
                tags.insert(0, f"{l_cnt}语共振")
                tags_en.insert(0, f"{l_cnt}-Lang")
            if c_cnt >= 2:
                tags.insert(0, f"{c_cnt}源报道")
                tags_en.insert(0, f"{c_cnt} Sources")
            if imp >= 4:
                tags.append(f"冲击{imp}/5")
                tags_en.append(f"Impact {imp}/5")

            title_en = str(r["title_en"] or "").strip() or (r["title_orig"] if r["lang"] == "en" else "")
            scored.append((
                brk_score,
                {
                    "id": int(r["id"]),
                    "lang": r["lang"],
                    "feed_name": r["feed_name"],
                    "title_zh": r["title_zh"],
                    "title_en": title_en,
                    "title_orig": r["title_orig"],
                    "impact": imp,
                    "sentiment": r["sentiment"],
                    "published_at": int(r["published_at"] or 0),
                    "cluster_count": c_cnt,
                    "lang_count": l_cnt,
                    "breaking_score": brk_score,
                    "breaking_tags": tags[:3],
                    "breaking_tags_en": tags_en[:3],
                },
            ))

        scored.sort(key=lambda x: (x[0], x[1]["published_at"]), reverse=True)
        qualified = [it for sc, it in scored if sc >= 28.0][:limit]
        if qualified:
            return qualified
        return [it for _, it in scored[:2]]

    def status_summary(self) -> dict:
        now = time.monotonic()
        with self._read_cache_lock:
            if self._status_cache and (now - self._status_cache[0]) < 5.0:
                return dict(self._status_cache[1])
        with self.con() as c:
            frow = c.execute(
                """SELECT COUNT(*),
                          SUM(CASE WHEN enabled=1 THEN 1 ELSE 0 END),
                          SUM(CASE WHEN enabled=1 AND fail_count > 0 THEN 1 ELSE 0 END)
                   FROM feeds"""
            ).fetchone()
            feeds_total = int(frow[0] or 0)
            feeds_enabled = int(frow[1] or 0)
            feeds_error = int(frow[2] or 0)
            irow = c.execute(
                """SELECT COUNT(*),
                          SUM(CASE WHEN is_canonical=1 THEN 1 ELSE 0 END),
                          SUM(CASE WHEN is_canonical=1 AND l1_status='pending' THEN 1 ELSE 0 END),
                          SUM(CASE WHEN starred=1 THEN 1 ELSE 0 END),
                          SUM(CASE WHEN is_canonical=1 AND read=0 THEN 1 ELSE 0 END)
                   FROM news_items"""
            ).fetchone()
            raw_items_total = int(irow[0] or 0)
            items_total = int(irow[1] or 0)
            dedup_saved = max(0, raw_items_total - items_total)
            pending_l1 = int(irow[2] or 0)
            starred = int(irow[3] or 0)
            unread = int(irow[4] or 0)
            clusters_total = int(
                c.execute(
                    "SELECT COUNT(*) FROM (SELECT cluster_id FROM news_items WHERE cluster_id != '' GROUP BY cluster_id HAVING COUNT(*) >= 2)"
                ).fetchone()[0]
            )
            entities_total = int(
                c.execute("SELECT COUNT(*) FROM news_entities WHERE mention_count >= 2").fetchone()[0]
            )
            embedded_total = int(
                c.execute(
                    "SELECT COUNT(*) FROM news_emb ne JOIN news_items ni ON ni.id=ne.item_id WHERE ni.is_canonical=1"
                ).fetchone()[0]
            )
            lang_rows = c.execute(
                "SELECT lang, COUNT(*) AS n FROM news_items WHERE is_canonical=1 GROUP BY lang"
            ).fetchall()
            cat_rows = c.execute(
                "SELECT category, COUNT(*) AS n FROM news_items WHERE is_canonical=1 GROUP BY category ORDER BY n DESC"
            ).fetchall()
            sent_rows = c.execute(
                "SELECT sentiment, COUNT(*) AS n FROM news_items WHERE is_canonical=1 GROUP BY sentiment"
            ).fetchall()
            now_ts = int(time.time())
            sent_window = "24h"
            sent_24h_rows = c.execute(
                """SELECT sentiment, COALESCE(impact, 0) AS imp, COUNT(*) AS n
                   FROM news_items
                   WHERE is_canonical=1 AND published_at >= ?
                   GROUP BY sentiment, COALESCE(impact, 0)""",
                (now_ts - 86400,),
            ).fetchall()
            rated_24h = sum(int(r["n"]) for r in sent_24h_rows if int(r["imp"] or 0) > 0)
            if rated_24h < 10:
                sent_window = "72h"
                sent_24h_rows = c.execute(
                    """SELECT sentiment, COALESCE(impact, 0) AS imp, COUNT(*) AS n
                       FROM news_items
                       WHERE is_canonical=1 AND published_at >= ?
                       GROUP BY sentiment, COALESCE(impact, 0)""",
                    (now_ts - 86400 * 3,),
                ).fetchall()
                rated_24h = sum(int(r["n"]) for r in sent_24h_rows if int(r["imp"] or 0) > 0)
            brk_items = self.compute_breaking(c, hours=24, limit=5)
        by_sent = {r["sentiment"]: int(r["n"]) for r in sent_rows}
        # Exponential importance weighting: impact 1->0.5, 2->1.0, 3->2.0, 4->4.0, 5->8.0
        _imp_w = {0: 0.0, 1: 0.5, 2: 1.0, 3: 2.0, 4: 4.0, 5: 8.0}
        w_bull = 0.0
        w_bear = 0.0
        w_neu = 0.0
        sample_24h = 0
        for r in sent_24h_rows:
            imp = max(0, min(5, int(r["imp"] or 0)))
            w = _imp_w.get(imp, 1.0)
            if w <= 0:
                continue
            n = int(r["n"] or 0)
            sample_24h += n
            s = str(r["sentiment"] or "neutral")
            if s == "bullish":
                w_bull += n * w
            elif s == "bearish":
                w_bear += n * w
            else:
                w_neu += n * w
        w_tot = w_bull + w_bear + w_neu
        if w_tot > 0:
            net_tone = round((w_bull - w_bear) / w_tot, 2)
        else:
            sent_window = "all"
            b_cnt = by_sent.get("bullish", 0)
            br_cnt = by_sent.get("bearish", 0)
            nu_cnt = by_sent.get("neutral", 0)
            net_tone = round((b_cnt - br_cnt) / max(1, b_cnt + br_cnt + nu_cnt), 2)
        out = {
            "feeds_total": feeds_total,
            "feeds_enabled": feeds_enabled,
            "feeds_error": feeds_error,
            "items_total": items_total,
            "raw_items_total": raw_items_total,
            "dedup_saved": dedup_saved,
            "dedup_ratio": round(dedup_saved / max(1, raw_items_total), 4),
            "pending_l1": pending_l1,
            "starred": starred,
            "unread": unread,
            "clusters_total": clusters_total,
            "entities_total": entities_total,
            "embedded_total": embedded_total,
            "net_tone": net_tone,
            "net_tone_window": sent_window,
            "net_tone_samples": sample_24h,
            "breaking": brk_items,
            "by_lang": {r["lang"]: int(r["n"]) for r in lang_rows},
            "by_category": [{"category": r["category"], "count": int(r["n"])} for r in cat_rows],
            "by_sentiment": by_sent,
        }
        with self._read_cache_lock:
            self._status_cache = (time.monotonic(), out)
        return dict(out)


def _safe_json_list(raw: str) -> list:
    try:
        v = json.loads(raw or "[]")
        return v if isinstance(v, list) else []
    except ValueError:
        return []


def resolve_news_llm(cfg_data: dict) -> dict | None:
    """Resolve dedicated lightweight background channel for news translation/NER, falling back to main chat channel."""
    return prov_mod.resolve_lightweight(cfg_data)


def _call_llm(
    ch: dict,
    system_prompt: str,
    user_prompt: str,
    timeout: float = 45.0,
    *,
    usage_db: str = "",
    usage_source: str = "news",
) -> str:
    t0 = time.monotonic()
    proto = prov_mod.protocol_of(ch.get("protocol"))
    base_url = ch.get("base_url") or ""
    api_key = ch.get("api_key") or ""
    model = ch.get("model") or ""
    if not api_key or not model:
        raise RuntimeError("未配置可用的大模型 API Key 或模型")

    headers = {
        "Content-Type": "application/json",
        "User-Agent": prov_mod.USER_AGENT,
        **prov_mod.extra_headers(base_url, proto, api_key, session="o2-news"),
    }

    if proto == "anthropic":
        url = prov_mod.chat_url(base_url, proto)
        headers["x-api-key"] = api_key
        headers["anthropic-version"] = "2023-06-01"
        payload = {
            "model": model,
            "max_tokens": 2400,
            "temperature": 0.1,
            "system": system_prompt,
            "messages": [{"role": "user", "content": user_prompt}],
        }
    elif proto == "gemini":
        b = base_url.rstrip("/")
        if "/models/" in b:
            url = f"{b}:generateContent"
        else:
            if not b.endswith(("/v1beta", "/v1")):
                b = b + "/v1beta"
            url = f"{b}/models/{model}:generateContent"
        headers["x-goog-api-key"] = api_key
        payload = {
            "systemInstruction": {"parts": [{"text": system_prompt}]},
            "contents": [{"role": "user", "parts": [{"text": user_prompt}]}],
            "generationConfig": {"temperature": 0.1, "maxOutputTokens": 2400},
        }
    else:
        url = prov_mod.chat_url(base_url, proto)
        headers["Authorization"] = f"Bearer {api_key}"
        payload = {
            "model": model,
            "temperature": 0.1,
            "stream": False,
            "reasoning_effort": "off",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
        }

    def _do_call(p: dict) -> tuple[str, dict]:
        req = urllib.request.Request(
            url,
            data=json.dumps(p, ensure_ascii=False).encode("utf-8"),
            headers=headers,
            method="POST",
        )
        with prov_mod.urlopen(req, timeout=timeout) as resp:
            return resp.read().decode("utf-8", "replace"), {}

    try:
        raw, _ = _do_call(payload)
    except urllib.error.HTTPError as e:
        # Some OpenAI-compatible gateways reject the reasoning_effort field; retry once without it
        if e.code in (400, 422) and "reasoning_effort" in payload:
            payload.pop("reasoning_effort", None)
            try:
                raw, _ = _do_call(payload)
            except urllib.error.HTTPError as e2:
                raise RuntimeError(prov_mod.http_error_text(e2)) from None
        else:
            raise RuntimeError(prov_mod.http_error_text(e)) from None

    obj = json.loads(raw)
    if usage_db and isinstance(obj, dict):
        udb_mod.record_llm_usage(
            usage_db,
            source=usage_source or "news",
            provider=str(ch.get("name") or ch.get("id") or ""),
            protocol=proto,
            model=model,
            usage=udb_mod.extract_llm_usage(obj, proto),
            elapsed_ms=int((time.monotonic() - t0) * 1000),
            rounds=1,
        )
    if proto == "anthropic":
        parts = [b.get("text") or "" for b in (obj.get("content") or []) if b.get("type") == "text"]
        return "".join(parts).strip()
    if proto == "gemini":
        cands = obj.get("candidates") or []
        parts = ((cands[0].get("content") or {}).get("parts") or []) if cands else []
        return "".join(p.get("text") or "" for p in parts).strip()
    choices = obj.get("choices") or []
    msg = (choices[0].get("message") or {}) if choices else {}
    return str(msg.get("content") or "").strip()


def _extract_json_payload(text: str):
    s = (text or "").strip()
    if s.startswith("```"):
        s = re.sub(r"^```[a-zA-Z0-9_-]*\s*", "", s)
        s = re.sub(r"\s*```$", "", s).strip()
    try:
        return json.loads(s)
    except ValueError:
        pass
    m = re.search(r"(\[[\s\S]*\]|\{[\s\S]*\})", s)
    if m:
        return json.loads(m.group(1))
    raise ValueError("模型未返回有效 JSON")


def _extract_article_text(html_bytes: bytes) -> str:
    text = html_bytes.decode("utf-8", "replace")
    main_m = re.search(r"(?is)<article[^>]*>([\s\S]*?)</article>", text)
    body = main_m.group(1) if main_m else text
    paras = re.findall(r"(?is)<p[^>]*>([\s\S]*?)</p>", body)
    cleaned = [strip_html(p) for p in paras]
    cleaned = [p for p in cleaned if len(p) >= 24]
    if cleaned:
        return "\n\n".join(cleaned)[:18000]
    return strip_html(body)[:18000]


def _pack_f16(vec: np.ndarray) -> bytes:
    return np.asarray(vec, dtype=np.float16).tobytes()


def _unpack_vec_any(blob: bytes, dim: int = 1024) -> np.ndarray:
    if not blob:
        return np.zeros((0,), dtype=np.float32)
    if len(blob) == dim * 2:
        return np.frombuffer(blob, dtype=np.float16).astype(np.float32)
    if len(blob) == dim * 4:
        return np.frombuffer(blob, dtype=np.float32).copy()
    if len(blob) % 4 == 0:
        return np.frombuffer(blob, dtype=np.float32).copy()
    return np.frombuffer(blob, dtype=np.float16).astype(np.float32)


class NewsManager:
    """Coordinates lightweight cloud-first news pipeline (zero local neural weights):
    - L0: curl_cffi (C libcurl) + lxml (C libxml2) + trafilatura
    - L1: xxhash banded SimHash (72h sliding window + template-title protection + representative competition)
    - L2: Cloud Embedding API + USearch (C++20 SIMD HNSW) pre-LLM cross-lingual dedup & indexing + Tantivy (Rust BM25)
    - L3: Canonical-only Cloud LLM translation/NER (compact schema + dynamic glossary) + USearch entity disambiguation
    - Search: USearch + Tantivy RRF fusion with title/entity/recency boosting
    """

    def __init__(self, db_path: str, config) -> None:
        self.store = NewsStore(db_path)
        self.config = config
        self.data_dir = os.path.dirname(db_path) or "."
        self._op_lock = threading.Lock()
        self._idx_lock = threading.Lock()
        self._wake = threading.Event()
        self._started = False
        self.fetching = False
        self.translating = False
        self.embedding = False
        self.last_fetch_at = 0
        self.last_prune_at = 0
        self.last_fetch_stats: dict = {}
        self.last_error = ""
        self._brief_cache: dict[int, tuple[float, dict]] = {}

        # Native C++/Rust index engines (zero neural weights)
        self.vec_index = eng_mod.USearchVectorIndex(
            os.path.join(self.data_dir, "news_vec.usearch"), ndim=1024, dtype="f16"
        )
        self.entity_vec_index = eng_mod.USearchVectorIndex(
            os.path.join(self.data_dir, "entity_vec.usearch"), ndim=1024, dtype="f16"
        )
        self.fts_index = eng_mod.TantivySearchIndex(os.path.join(self.data_dir, "news_tantivy"))
        self._last_synced_model = ""
        try:
            self._sync_vec_index_model()
        except Exception:
            pass
        # One-time non-blocking backfill of standard 35 topics_json for historical news
        def _run_topic_backfill() -> None:
            try:
                import news_attribution as _na
                _na.backfill_news_topics(self.store)
            except Exception:
                pass
        threading.Thread(target=_run_topic_backfill, daemon=True, name="o2-topic-backfill").start()

    def _sync_vec_index_model(self) -> None:
        """Ensure news_emb, news_vec.usearch, and entity_vec.usearch strictly match the active Cloud Embedding model."""
        target_model = (embed_mod.resolve(self.config.data) or {}).get("model") or ""
        if not target_model or self._last_synced_model == target_model:
            return
        ent_model_file = os.path.join(self.data_dir, "entity_vec.model")
        saved_ent_model = ""
        if os.path.exists(ent_model_file):
            try:
                with open(ent_model_file, encoding="utf-8") as f:
                    saved_ent_model = f.read().strip()
            except OSError:
                pass
        if saved_ent_model != target_model:
            if len(self.entity_vec_index) > 0:
                self.entity_vec_index.reset()
            try:
                with open(ent_model_file, "w", encoding="utf-8") as f:
                    f.write(target_model)
            except OSError:
                pass

        with self.store._write_lock, self.store.con() as c:
            stale_cnt = int(
                c.execute("SELECT COUNT(*) FROM news_emb WHERE IFNULL(model, '') != ?", (target_model,)).fetchone()[0]
                or 0
            )
            valid_cnt = int(
                c.execute("SELECT COUNT(*) FROM news_emb WHERE model = ?", (target_model,)).fetchone()[0]
                or 0
            )
            if stale_cnt > 0:
                c.execute("DELETE FROM news_emb WHERE IFNULL(model, '') != ?", (target_model,))
            need_reload = stale_cnt > 0 or (self._last_synced_model != target_model and len(self.vec_index) != valid_cnt)
            if need_reload:
                rows = c.execute(
                    """SELECT ne.item_id, ne.dim, ne.vec
                       FROM news_emb ne
                       JOIN news_items ni ON ni.id = ne.item_id
                       WHERE ne.model = ? AND ni.is_canonical = 1""",
                    (target_model,),
                ).fetchall()
                if rows:
                    first_dim = int(rows[0]["dim"] or 1024)
                    self.vec_index.ensure_dim(first_dim)
                    self.vec_index.reset()
                    ids = []
                    vecs = []
                    for r in rows:
                        v = _unpack_vec_any(r["vec"], int(r["dim"] or first_dim))
                        if v.shape[0] == first_dim:
                            ids.append(int(r["item_id"]))
                            vecs.append(v)
                    if ids:
                        self.vec_index.add_batch(ids, np.stack(vecs))
                        self.vec_index.save(force=True)
                else:
                    self.vec_index.reset()
        self._last_synced_model = target_model

    def start_background(self) -> None:
        if self._started:
            return
        self._started = True
        threading.Thread(target=self._loop, daemon=True, name="o2-news-loop").start()
        threading.Thread(target=self._l0_backfill_loop, daemon=True, name="o2-news-l0").start()

    def _l0_backfill_loop(self) -> None:
        time.sleep(5.0)
        while True:
            try:
                n = self.store.backfill_l0(days=30, limit=1500)
            except Exception:
                n = 0
            if n <= 0:
                time.sleep(20.0)

    def wake(self) -> None:
        self._wake.set()

    def _dedup_window_sec(self) -> int:
        return max(1, int(self.config.data.get("news_dedup_window_hours") or 72)) * 3600

    def _sem_thresholds(self) -> tuple[float, float]:
        same_t = float(self.config.data.get("news_dedup_sem_threshold") or 0.86)
        xlang_t = float(self.config.data.get("news_dedup_xlang_threshold") or 0.83)
        return same_t, xlang_t

    def _loop(self) -> None:
        # Delay slightly after boot so startup stays instant.
        self._wake.wait(4.0)
        while True:
            self._wake.clear()
            cfg_data = self.config.data
            more_work = False
            if cfg_data.get("news_enabled"):
                mins = int(cfg_data.get("news_refresh_minutes") or 0)
                now = time.time()
                if mins > 0 and (now - self.last_fetch_at) >= mins * 60:
                    try:
                        feeds = self.store.list_feeds()
                        if any(f.get("enabled") for f in feeds):
                            self.fetch_all()
                    except Exception as e:
                        self.last_error = str(e)

                # Always auto-drain pending vectorization (local BGE-M3 / cloud fallback)
                try:
                    emb_res = self.embed_pending(limit=128)
                    if int(emb_res.get("embedded") or 0) >= 128:
                        more_work = True
                except Exception:
                    pass

                # Always auto-drain pending L1 translation & entity extraction in batches
                if cfg_data.get("news_auto_translate", True) and resolve_news_llm(cfg_data):
                    try:
                        if self.store.get_pending_l1(limit=1):
                            tr_res = self.translate_pending(limit=24)
                            if int(tr_res.get("translated") or 0) > 0 and self.store.get_pending_l1(limit=1):
                                more_work = True
                    except Exception as e:
                        self.last_error = str(e)

                if now - self.last_prune_at > 24 * 3600:
                    try:
                        self.prune_old_data()
                        self.last_prune_at = now
                    except Exception:
                        pass
                if more_work:
                    wait_sec = 3
                else:
                    wait_sec = max(30, mins * 60) if mins > 0 else 90
            else:
                wait_sec = 60
            self._wake.wait(wait_sec)

    def _expand_url(self, raw_url: str) -> str:
        u = (raw_url or "").strip()
        if u.lower().startswith("rsshub://"):
            base = (self.config.data.get("news_rsshub_base") or "https://rsshub.app").strip().rstrip("/")
            return base + "/" + u[9:].lstrip("/")
        return u

    def _http_get_fast(self, url: str, headers: dict, timeout: float = 15.0) -> tuple[int, bytes, dict]:
        proxy = str(self.config.data.get("market_proxy") or "").strip()
        if eng_mod._cffi_requests is not None:
            try:
                return eng_mod.fetch_url_fast(url, headers=headers, timeout=timeout, proxy=proxy)
            except Exception:
                pass
        req = urllib.request.Request(url, headers=headers, method="GET")
        try:
            with prov_mod.urlopen(req, timeout=timeout, retries=2) as resp:
                status = int(getattr(resp, "status", 200) or 200)
                raw = resp.read() if status != 304 else b""
                rh = getattr(resp, "headers", None)
                hdrs = {k.lower(): v for k, v in rh.items()} if rh else {}
                return status, raw, hdrs
        except urllib.error.HTTPError as e:
            return int(e.code), b"", {}

    def fetch_one_feed(self, feed: dict) -> dict:
        url = self._expand_url(feed.get("url") or "")
        headers = {
            "User-Agent": USER_AGENT,
            "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
        }
        if feed.get("etag"):
            headers["If-None-Match"] = feed["etag"]
        if feed.get("last_modified"):
            headers["If-Modified-Since"] = feed["last_modified"]
        try:
            status, raw, resp_headers = self._http_get_fast(url, headers, timeout=15.0)
            if status == 304:
                self.store.record_feed_result(
                    feed["id"], ok=True, etag=feed.get("etag") or "", last_modified=feed.get("last_modified") or ""
                )
                return {"id": feed["id"], "ok": True, "inserted": 0, "canonical_ids": [], "demoted_ids": [], "l1_deduped": 0, "not_modified": True}
            if status >= 400:
                err_msg = f"HTTP {status}"
                self.store.record_feed_result(feed["id"], ok=False, error=err_msg)
                return {"id": feed["id"], "ok": False, "error": err_msg, "inserted": 0, "canonical_ids": [], "demoted_ids": [], "l1_deduped": 0}
            etag = resp_headers.get("etag") or feed.get("etag") or ""
            last_mod = resp_headers.get("last-modified") or feed.get("last_modified") or ""
            _feed_title, items = parse_feed_xml(raw, url)
            res = self.store.insert_items_detailed(feed, items)
            if res["demoted_ids"]:
                for did in res["demoted_ids"]:
                    self.vec_index.remove(did)
                # Batch Tantivy delete once per fetch_all() instead of committing per worker thread
            self.store.record_feed_result(feed["id"], ok=True, etag=etag, last_modified=last_mod)
            return {"id": feed["id"], "ok": True, **res}
        except Exception as e:
            err_msg = prov_mod.network_error_text(e) if isinstance(e, OSError) else str(e)
            self.store.record_feed_result(feed["id"], ok=False, error=err_msg[:300])
            return {"id": feed["id"], "ok": False, "error": err_msg[:300], "inserted": 0, "canonical_ids": [], "demoted_ids": [], "l1_deduped": 0}

    def fetch_all(self, feed_id: str = "", tier: str = "all") -> dict:
        if not self._op_lock.acquire(blocking=False):
            return {"ok": True, "busy": True, "message": "正在抓取中"}
        self.fetching = True
        self.last_error = ""
        try:
            feeds = self.store.list_feeds()
            if feed_id:
                targets = [f for f in feeds if f["id"] == feed_id]
            else:
                now_ts = int(time.time())
                wire_kws = (
                    "reuters", "bloomberg", "cnbc", "wsj", "ft.com", "marketwatch",
                    "jin10", "cls", "wallstreetcn", "eastmoney", "caixin", "tass",
                    "nikkei", "forexlive", "zerohedge", "yahoo", "wire", "breaking",
                    "快讯", "电报", "财经", "宏观", "央行",
                )
                targets = []
                for f in feeds:
                    if not f.get("enabled"):
                        continue
                    fc = int(f.get("fail_count") or 0)
                    last_f = int(f.get("last_fetch_at") or 0)
                    if fc >= 3 and last_f > 0:
                        cooldown = min(6 * 3600, 900 * (2 ** min(fc - 3, 5)))
                        if (now_ts - last_f) < cooldown:
                            continue
                    if tier == "wire":
                        if last_f > 0 and (now_ts - last_f) < 95:
                            continue
                        hay = f"{f.get('name', '')} {f.get('url', '')} {f.get('category', '')}".lower()
                        if not any(k in hay for k in wire_kws):
                            continue
                    targets.append(f)
                if tier == "wire" and not targets:
                    # Fallback to up to 6 healthy enabled feeds if none match wire keywords
                    for f in feeds:
                        if not f.get("enabled"):
                            continue
                        last_f = int(f.get("last_fetch_at") or 0)
                        if last_f > 0 and (now_ts - last_f) < 110:
                            continue
                        targets.append(f)
                        if len(targets) >= 6:
                            break
                elif tier == "wire":
                    targets = targets[:10]
            if not targets:
                return {"ok": True, "feeds": 0, "inserted": 0, "errors": 0, "l1_deduped": 0, "l2_deduped": 0}
            results: list[dict] = []
            workers = min(16, max(1, len(targets)))
            with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
                futs = [pool.submit(self.fetch_one_feed, f) for f in targets]
                try:
                    for fut in concurrent.futures.as_completed(futs, timeout=45.0):
                        try:
                            results.append(fut.result(timeout=1.0))
                        except Exception:
                            pass
                except concurrent.futures.TimeoutError:
                    pass
            inserted = sum(int(r.get("inserted") or 0) for r in results)
            l1_deduped = sum(int(r.get("l1_deduped") or 0) for r in results)
            errors = sum(1 for r in results if not r.get("ok"))
            new_canon_ids: list[int] = []
            all_demoted_ids: list[int] = []
            for r in results:
                new_canon_ids.extend(r.get("canonical_ids") or [])
                all_demoted_ids.extend(r.get("demoted_ids") or [])
            if all_demoted_ids:
                try:
                    self.fts_index.delete_batch(all_demoted_ids)
                except Exception:
                    pass

            # L2: Pre-LLM cross-lingual semantic dedup + vector/Tantivy indexing on RTX 4070!
            l2_res = {"embedded": 0, "semantic_deduped": 0}
            if new_canon_ids:
                try:
                    l2_res = self.index_and_dedup_semantic(item_ids=new_canon_ids)
                except Exception as e:
                    self.last_error = str(e)

            self.last_fetch_at = int(time.time())
            self.last_fetch_stats = {
                "feeds": len(targets),
                "inserted": inserted,
                "canonical_new": max(0, len(new_canon_ids) - int(l2_res.get("semantic_deduped") or 0)),
                "l1_deduped": l1_deduped,
                "l2_deduped": int(l2_res.get("semantic_deduped") or 0),
                "embedded": int(l2_res.get("embedded") or 0),
                "errors": errors,
            }
            return {"ok": True, **self.last_fetch_stats}
        finally:
            self.fetching = False
            self._op_lock.release()

    @staticmethod
    def _build_embed_text(row: dict) -> str:
        t_orig = (row.get("title_orig") or "").strip()
        t_zh = (row.get("title_zh") or "").strip()
        s_zh = (row.get("summary_zh") or "").strip()
        s_orig = (row.get("summary_orig") or "").strip()
        ents = [e.get("name", "") for e in _safe_json_list(row.get("entities_json", "[]")) if isinstance(e, dict)]
        parts: list[str] = []
        if t_zh and t_zh != t_orig:
            parts.append(t_zh)
        if t_orig:
            parts.append(eng_mod.strip_wire_prefix(t_orig))
        lead = (s_zh or s_orig)[:450]
        if lead and lead.lower() != t_orig.lower():
            parts.append(lead)
        if ents:
            parts.append("实体: " + " ".join(ents))
        return "\n".join(p for p in parts if p) or " "

    def _encode_vectors(self, texts: list[str], *, query: bool = False) -> tuple[np.ndarray, str, str]:
        """Encode via configured Cloud Embedding API (L2-normalized float32, parallel batches)."""
        ch = embed_mod.resolve(self.config.data)
        if not ch or not ch.get("api_key"):
            raise RuntimeError("未配置可用的云端 Embedding API Key")
        batch_sz = max(1, int(getattr(embed_mod, "BATCH", 16) or 16))
        batches = [texts[i : i + batch_sz] for i in range(0, len(texts), batch_sz)]
        vecs_list: list[list[float]] = []
        if len(batches) <= 1:
            for b in batches:
                vecs_list.extend(embed_mod.embed_texts(ch, b, query=query))
        else:
            with concurrent.futures.ThreadPoolExecutor(max_workers=min(4, len(batches))) as pool:
                futs = [pool.submit(embed_mod.embed_texts, ch, b, query=query) for b in batches]
                for fut in futs:
                    vecs_list.extend(fut.result())
        arr = np.asarray(vecs_list, dtype=np.float32)
        if arr.ndim == 2 and arr.shape[0] > 0:
            norms = np.linalg.norm(arr, axis=1, keepdims=True)
            arr = arr / np.where(norms > 1e-12, norms, 1.0)
        return arr, ch.get("model") or "", ch.get("id") or ""

    def _encode_entity_texts(self, texts: list[str]) -> np.ndarray | None:
        if not texts:
            return None
        try:
            vecs, _m, _p = self._encode_vectors(texts, query=False)
            return vecs
        except Exception:
            return None

    def _fts_doc_dict(self, r: dict) -> dict:
        return {
            "id": int(r["id"]),
            "published_at": int(r.get("published_at") or 0),
            "lang": r.get("lang") or "en",
            "category": r.get("category") or "综合",
            "title_orig": r.get("title_orig") or "",
            "title_zh": r.get("title_zh") or "",
            "summary_orig": r.get("summary_orig") or "",
            "summary_zh": r.get("summary_zh") or "",
            "feed_name": r.get("feed_name") or "",
            "entities": _safe_json_list(r.get("entities_json", "[]")) if isinstance(r.get("entities_json"), str) else (r.get("entities") or []),
        }

    def index_and_dedup_semantic(
        self,
        *,
        item_ids: list[int] | None = None,
        limit: int = 500,
        skip_dedup: bool = False,
    ) -> dict:
        """L2 Cross-Lingual Semantic Dedup + USearch C++ HNSW + Rust Tantivy Indexing (canonical-only)."""
        with self._idx_lock:
            self.embedding = True
            embedded = 0
            sem_deduped = 0
            promoted = 0
            try:
                self._sync_vec_index_model()
                target_model = (embed_mod.resolve(self.config.data) or {}).get("model") or ""
                active_cutoff = int(time.time()) - max(self._dedup_window_sec(), 7 * 86400)
                with self.store.con() as c:
                    if item_ids is not None:
                        ids_clean = [int(x) for x in item_ids if int(x) > 0]
                        if not ids_clean:
                            return {"ok": True, "embedded": 0, "semantic_deduped": 0, "promoted": 0}
                        ph = ",".join("?" for _ in ids_clean)
                        rows = c.execute(
                            f"""SELECT id, cluster_id, feed_id, feed_name, category, lang,
                                       title_orig, summary_orig, title_zh, summary_zh,
                                       entities_json, published_at, quality_score, starred, l1_status
                                FROM news_items
                                WHERE is_canonical = 1 AND id IN ({ph})
                                ORDER BY published_at ASC, id ASC""",
                            ids_clean,
                        ).fetchall()
                    else:
                        rows = c.execute(
                            """SELECT ni.id, ni.cluster_id, ni.feed_id, ni.feed_name, ni.category, ni.lang,
                                      ni.title_orig, ni.summary_orig, ni.title_zh, ni.summary_zh,
                                      ni.entities_json, ni.published_at, ni.quality_score, ni.starred, ni.l1_status
                               FROM news_items ni
                               LEFT JOIN news_emb ne ON ne.item_id = ni.id
                               WHERE ni.is_canonical = 1
                                 AND ni.published_at >= ?
                                 AND (ne.item_id IS NULL OR ne.model != ?)
                               ORDER BY ni.published_at DESC, ni.id DESC
                               LIMIT ?""",
                            (active_cutoff, target_model, max(1, min(2000, int(limit or 500)))),
                        ).fetchall()

                if not rows:
                    return {"ok": True, "embedded": 0, "semantic_deduped": 0, "promoted": 0}

                dicts = [dict(r) for r in rows]
                texts = [self._build_embed_text(d) for d in dicts]
                vecs, model_name, prov_id = self._encode_vectors(texts, query=False)
                if vecs.shape[0] != len(dicts):
                    return {"ok": False, "error": "向量返回条数不匹配", "embedded": 0}

                # Ensure USearch dimension matches cloud embedding model
                dim = int(vecs.shape[1])
                if dim != self.vec_index.ndim:
                    self.vec_index.ensure_dim(dim)

                window_sec = self._dedup_window_sec()
                same_thresh, xlang_thresh = self._sem_thresholds()
                fts_upserts: list[dict] = []
                fts_deletes: list[int] = []

                with self.store._write_lock, self.store.con() as c:
                    for d, vec in zip(dicts, vecs):
                        iid = int(d["id"])
                        pub_ts = int(d["published_at"] or 0)
                        lang = d["lang"] or "en"
                        q_score = float(d["quality_score"] or 0.0)
                        is_tpl = eng_mod.is_template_title(d["title_orig"] or "")

                        matched_row = None
                        matched_xlang = False
                        if not skip_dedup and len(self.vec_index) > 0:
                            hits = self.vec_index.search(vec, k=10)
                            cand_ids = [hk for hk, hs in hits if hk != iid and hs >= min(same_thresh, xlang_thresh)]
                            if cand_ids:
                                ph = ",".join("?" for _ in cand_ids)
                                c_map = {
                                    int(cr["id"]): dict(cr)
                                    for cr in c.execute(
                                        f"""SELECT id, cluster_id, feed_id, lang, title_orig, summary_orig,
                                                   published_at, quality_score, starred, l1_status
                                            FROM news_items
                                            WHERE is_canonical = 1 AND id IN ({ph})""",
                                        cand_ids,
                                    ).fetchall()
                                }
                                for hk, hs in hits:
                                    if hk == iid:
                                        continue
                                    cand = c_map.get(hk)
                                    if not cand:
                                        continue
                                    if abs(pub_ts - int(cand["published_at"] or 0)) > window_sec:
                                        continue
                                    is_xlang = (cand["lang"] or "en") != lang
                                    thresh = xlang_thresh if is_xlang else same_thresh
                                    if is_tpl or eng_mod.is_template_title(cand["title_orig"] or ""):
                                        # Recurring template bulletins require near-identical content to merge
                                        thresh = max(thresh, 0.96)
                                    if hs >= thresh:
                                        matched_row = cand
                                        matched_xlang = is_xlang
                                        break

                        if matched_row is not None:
                            cid_target = matched_row["cluster_id"] or d["cluster_id"]
                            old_cid = d["cluster_id"]
                            cand_id = int(matched_row["id"])
                            cand_score = float(matched_row["quality_score"] or 0.0)
                            if _should_promote(
                                q_score, cand_score,
                                new_feed_id=d["feed_id"] or "", old_feed_id=matched_row["feed_id"] or "",
                                new_title=d["title_orig"] or "", old_title=matched_row["title_orig"] or "",
                                old_starred=int(matched_row["starred"] or 0),
                            ):
                                # New article clearly better -> promote new, cascade old cluster siblings, demote old canonical
                                if old_cid and old_cid != cid_target:
                                    c.execute("UPDATE news_items SET cluster_id=? WHERE cluster_id=?", (cid_target, old_cid))
                                c.execute(
                                    "UPDATE news_items SET cluster_id=?, is_canonical=1, dedup_reason='' WHERE id=?",
                                    (cid_target, iid),
                                )
                                c.execute(
                                    """UPDATE news_items
                                       SET is_canonical = 0,
                                           dedup_reason = 'demoted',
                                           l1_status = CASE WHEN l1_status = 'pending' THEN 'skipped_dup' ELSE l1_status END
                                       WHERE id = ?""",
                                    (cand_id,),
                                )
                                c.execute("DELETE FROM news_emb WHERE item_id=?", (cand_id,))
                                self.vec_index.remove(cand_id)
                                self.store.sim_index.remove(cand_id)
                                fts_deletes.append(cand_id)
                                promoted += 1
                                sem_deduped += 1
                            else:
                                # Existing canonical wins -> fold new article & cascade any L1 siblings
                                reason = "semantic_xlang" if matched_xlang else "semantic"
                                if old_cid and old_cid != cid_target:
                                    c.execute("UPDATE news_items SET cluster_id=? WHERE cluster_id=?", (cid_target, old_cid))
                                c.execute(
                                    """UPDATE news_items
                                       SET cluster_id = ?,
                                           is_canonical = 0,
                                           dedup_reason = ?,
                                           l1_status = CASE WHEN l1_status = 'pending' THEN 'skipped_dup' ELSE l1_status END
                                       WHERE id = ?""",
                                    (cid_target, reason, iid),
                                )
                                c.execute("DELETE FROM news_emb WHERE item_id=?", (iid,))
                                self.vec_index.remove(iid)
                                self.store.sim_index.remove(iid)
                                fts_deletes.append(iid)
                                sem_deduped += 1
                                continue

                        # Unique canonical event -> persist vector in SQLite (f16) + C++ USearch + Rust Tantivy
                        c.execute(
                            "INSERT OR REPLACE INTO news_emb (item_id, dim, vec, model, provider_id) VALUES (?, ?, ?, ?, ?)",
                            (iid, dim, _pack_f16(vec), model_name, prov_id),
                        )
                        self.vec_index.add(iid, vec)
                        fts_upserts.append(self._fts_doc_dict(d))
                        embedded += 1

                self.vec_index.save()
                if fts_deletes:
                    self.fts_index.delete_batch(fts_deletes)
                if fts_upserts:
                    self.fts_index.upsert_batch(fts_upserts)
                return {
                    "ok": True,
                    "embedded": embedded,
                    "semantic_deduped": sem_deduped,
                    "promoted": promoted,
                    "model": model_name,
                    "provider": prov_id,
                }
            except Exception as e:
                return {"ok": False, "error": str(e), "embedded": embedded, "semantic_deduped": sem_deduped}
            finally:
                self.embedding = False

    def rebuild_and_dedup_all(self, batch_size: int = 256) -> dict:
        """Full migration/reindex:
        1) Recompute content_simhash & quality_score across all rows
        2) Run L1 banded SimHash dedup chronologically
        3) Run L2 RTX 4070 BGE-M3 cross-lingual semantic dedup + rebuild USearch & Tantivy cleanly
        4) Build Entity USearch vector index for cross-lingual entity disambiguation
        """
        t0 = time.time()
        with self._idx_lock:
            self.embedding = True
            try:
                # Step 1: Load feed tiers & all items chronologically
                with self.store._write_lock, self.store.con() as c:
                    feed_tiers = {
                        r["id"]: int(r["tier"] or infer_feed_tier(r["name"] or "", r["url"] or "", r["category"] or ""))
                        for r in c.execute("SELECT id, name, url, category, tier FROM feeds").fetchall()
                    }
                    all_rows = c.execute(
                        """SELECT id, guid_hash, feed_id, feed_name, category, lang,
                                  title_orig, summary_orig, content_orig, title_zh, summary_zh,
                                  entities_json, published_at, starred, l1_status
                           FROM news_items
                           ORDER BY published_at ASC, id ASC"""
                    ).fetchall()

                    # Reset L1/L2 state cleanly before chronological pass
                    self.store.sim_index.clear()
                    self.vec_index.reset()
                    self.fts_index.reset()
                    c.execute("DELETE FROM news_emb")

                    l1_deduped = 0
                    l1_promoted = 0
                    canon_meta: dict[int, dict] = {}
                    for r in all_rows:
                        iid = int(r["id"])
                        tier = feed_tiers.get(r["feed_id"], 3)
                        title = r["title_orig"] or ""
                        summary = r["summary_orig"] or ""
                        content = r["content_orig"] or ""
                        lang = r["lang"] or "en"
                        pub_ts = int(r["published_at"] or 0)
                        sh = eng_mod.content_simhash(title, summary)
                        q_score = compute_quality_score(tier, title, summary, content, lang)
                        has_body = bool(summary.strip())

                        cid = (r["guid_hash"] or f"{iid}")[:12]
                        is_canon = 1
                        dedup_reason = ""
                        l1_st = r["l1_status"] or ("done" if lang == "zh" else "pending")
                        if l1_st == "skipped_dup":
                            l1_st = "done" if lang == "zh" else "pending"

                        match = self.store.sim_index.query(
                            sh, pub_ts, max_hamming=5, feed_id=r["feed_id"] or "", has_body=has_body, title=title
                        )
                        if match is not None:
                            mid, mcid, _dist = match
                            prev = canon_meta.get(mid)
                            if prev:
                                cid = prev["cluster_id"]
                                if _should_promote(
                                    q_score, prev["quality_score"],
                                    new_feed_id=r["feed_id"] or "", old_feed_id=prev["feed_id"],
                                    new_title=title, old_title=prev["title_orig"],
                                    old_starred=prev["starred"],
                                ):
                                    # Promote newer fuller version
                                    c.execute(
                                        """UPDATE news_items
                                           SET is_canonical=0, dedup_reason='demoted',
                                               l1_status=CASE WHEN l1_status='pending' THEN 'skipped_dup' ELSE l1_status END
                                           WHERE id=?""",
                                        (mid,),
                                    )
                                    self.store.sim_index.remove(mid)
                                    canon_meta.pop(mid, None)
                                    l1_promoted += 1
                                    l1_deduped += 1
                                else:
                                    is_canon = 0
                                    dedup_reason = "simhash"
                                    if l1_st == "pending":
                                        l1_st = "skipped_dup"
                                    l1_deduped += 1

                        c.execute(
                            """UPDATE news_items
                               SET sim_hash=?, cluster_id=?, is_canonical=?, quality_score=?,
                                   dedup_reason=?, l1_status=?
                               WHERE id=?""",
                            (sh, cid, is_canon, q_score, dedup_reason, l1_st, iid),
                        )
                        if is_canon == 1:
                            self.store.sim_index.add(
                                iid, sh, cid, pub_ts, feed_id=r["feed_id"] or "", has_body=has_body, title=title
                            )
                            canon_meta[iid] = {
                                "id": iid,
                                "cluster_id": cid,
                                "feed_id": r["feed_id"] or "",
                                "quality_score": q_score,
                                "starred": int(r["starred"] or 0),
                                "lang": lang,
                                "published_at": pub_ts,
                                "title_orig": title,
                                "row": dict(r),
                            }

                # Step 2: L2 Cloud Embedding encoding (reusing cached target_model vectors + active window encoding)
                canon_list = list(canon_meta.values())
                emb_ch = embed_mod.resolve(self.config.data) or {}
                model_name = emb_ch.get("model") or ""
                prov_id = emb_ch.get("id") or ""
                window_sec = self._dedup_window_sec()
                active_cutoff = int(time.time()) - max(window_sec, 7 * 86400)

                cached_vecs: dict[int, np.ndarray] = {}
                dim = 1024
                if model_name:
                    with self.store.con() as c_emb:
                        for er in c_emb.execute(
                            "SELECT item_id, dim, vec FROM news_emb WHERE model = ?",
                            (model_name,),
                        ).fetchall():
                            d_val = int(er["dim"] or 1024)
                            v_arr = _unpack_vec_any(er["vec"], d_val)
                            if v_arr.shape[0] == d_val:
                                dim = d_val
                                cached_vecs[int(er["item_id"])] = v_arr

                need_embed_metas = [
                    m for m in canon_list
                    if m["id"] not in cached_vecs and m["published_at"] >= active_cutoff
                ]
                if len(need_embed_metas) > 640:
                    need_embed_metas = sorted(need_embed_metas, key=lambda x: x["published_at"], reverse=True)[:640]
                if need_embed_metas and model_name and emb_ch.get("api_key"):
                    try:
                        new_vecs, model_name, prov_id = self._encode_vectors(
                            [self._build_embed_text(x["row"]) for x in need_embed_metas],
                            query=False,
                        )
                        if new_vecs.ndim == 2 and new_vecs.shape[0] == len(need_embed_metas):
                            dim = int(new_vecs.shape[1])
                            for m, v_arr in zip(need_embed_metas, new_vecs):
                                cached_vecs[m["id"]] = v_arr
                    except Exception as e:
                        self.last_error = str(e)

                self.vec_index.ensure_dim(dim)
                self.vec_index.reset()

                same_thresh, xlang_thresh = self._sem_thresholds()
                l2_deduped = 0
                l2_xlang = 0
                l2_promoted = 0
                active_canon: dict[int, dict] = {}
                surviving_fts: dict[int, dict] = {}

                with self.store._write_lock, self.store.con() as c:
                    c.execute("DELETE FROM news_emb")
                    for meta in canon_list:
                        iid = meta["id"]
                        pub_ts = meta["published_at"]
                        lang = meta["lang"]
                        q_score = meta["quality_score"]
                        title = meta["title_orig"]
                        is_tpl = eng_mod.is_template_title(title)
                        vec = cached_vecs.get(iid)

                        matched_cand = None
                        matched_xlang = False
                        if vec is not None and len(self.vec_index) > 0:
                            hits = self.vec_index.search(vec, k=10)
                            for hk, hs in hits:
                                if hs < min(same_thresh, xlang_thresh):
                                    break
                                cand = active_canon.get(hk)
                                if not cand:
                                    continue
                                if abs(pub_ts - cand["published_at"]) > window_sec:
                                    continue
                                is_xlang = cand["lang"] != lang
                                thresh = xlang_thresh if is_xlang else same_thresh
                                if is_tpl or eng_mod.is_template_title(cand["title_orig"]):
                                    thresh = max(thresh, 0.96)
                                if hs >= thresh:
                                    matched_cand = cand
                                    matched_xlang = is_xlang
                                    break

                        if matched_cand is not None:
                            cid_target = matched_cand["cluster_id"]
                            old_cid = meta["cluster_id"]
                            cand_id = matched_cand["id"]
                            if _should_promote(
                                q_score, matched_cand["quality_score"],
                                new_feed_id=meta["feed_id"], old_feed_id=matched_cand["feed_id"],
                                new_title=title, old_title=matched_cand["title_orig"],
                                old_starred=matched_cand["starred"],
                            ):
                                if old_cid and old_cid != cid_target:
                                    c.execute("UPDATE news_items SET cluster_id=? WHERE cluster_id=?", (cid_target, old_cid))
                                c.execute(
                                    "UPDATE news_items SET cluster_id=?, is_canonical=1, dedup_reason='' WHERE id=?",
                                    (cid_target, iid),
                                )
                                c.execute(
                                    """UPDATE news_items
                                       SET is_canonical=0, dedup_reason='demoted',
                                           l1_status=CASE WHEN l1_status='pending' THEN 'skipped_dup' ELSE l1_status END
                                       WHERE id=?""",
                                    (cand_id,),
                                )
                                c.execute("DELETE FROM news_emb WHERE item_id=?", (cand_id,))
                                self.vec_index.remove(cand_id)
                                active_canon.pop(cand_id, None)
                                surviving_fts.pop(cand_id, None)
                                meta["cluster_id"] = cid_target
                                l2_promoted += 1
                                l2_deduped += 1
                                if matched_xlang:
                                    l2_xlang += 1
                            else:
                                reason = "semantic_xlang" if matched_xlang else "semantic"
                                if old_cid and old_cid != cid_target:
                                    c.execute("UPDATE news_items SET cluster_id=? WHERE cluster_id=?", (cid_target, old_cid))
                                c.execute(
                                    """UPDATE news_items
                                       SET cluster_id=?, is_canonical=0, dedup_reason=?,
                                           l1_status=CASE WHEN l1_status='pending' THEN 'skipped_dup' ELSE l1_status END
                                       WHERE id=?""",
                                    (cid_target, reason, iid),
                                )
                                l2_deduped += 1
                                if matched_xlang:
                                    l2_xlang += 1
                                continue

                        if vec is not None and model_name:
                            c.execute(
                                "INSERT OR REPLACE INTO news_emb (item_id, dim, vec, model, provider_id) VALUES (?, ?, ?, ?, ?)",
                                (iid, dim, _pack_f16(vec), model_name, prov_id),
                            )
                            self.vec_index.add(iid, vec)
                        active_canon[iid] = meta
                        surviving_fts[iid] = self._fts_doc_dict(meta["row"])

                self.vec_index.save(force=True)
                self._last_synced_model = model_name
                self.fts_index.upsert_batch(list(surviving_fts.values()))
                self.store.warm_sim_index(window_hours=int(window_sec // 3600))

                # Step 3: Build Entity Vector Index for cross-lingual entity disambiguation
                ent_indexed = self._rebuild_entity_vec_index()

                elapsed = round(time.time() - t0, 2)
                return {
                    "ok": True,
                    "raw_total": len(all_rows),
                    "canonical_total": len(active_canon),
                    "l1_deduped": l1_deduped,
                    "l1_promoted": l1_promoted,
                    "l2_deduped": l2_deduped,
                    "l2_xlang_deduped": l2_xlang,
                    "l2_promoted": l2_promoted,
                    "fts_docs": self.fts_index.num_docs(),
                    "vec_docs": len(self.vec_index),
                    "entity_vecs": ent_indexed,
                    "model": model_name,
                    "provider": prov_id,
                    "elapsed_sec": elapsed,
                }
            finally:
                self.embedding = False

    def _rebuild_entity_vec_index(self, max_entities: int = 400) -> int:
        emb_ch = embed_mod.resolve(self.config.data)
        if not emb_ch or not emb_ch.get("api_key"):
            return 0
        with self.store.con() as c:
            erows = c.execute(
                """SELECT id, canonical_name, aliases_json
                   FROM news_entities
                   ORDER BY mention_count DESC, updated_at DESC
                   LIMIT ?""",
                (max(32, int(max_entities or 400)),),
            ).fetchall()
        if not erows:
            return 0
        ids = []
        texts = []
        for er in erows:
            aliases = _safe_json_list(er["aliases_json"])
            lbl = er["canonical_name"]
            if aliases:
                lbl = f"{lbl} ({', '.join(str(a) for a in aliases[:4])})"
            ids.append(int(er["id"]))
            texts.append(lbl)
        try:
            vecs, model_name, _p = self._encode_vectors(texts, query=False)
        except Exception:
            return 0
        if vecs.ndim != 2 or vecs.shape[0] != len(ids):
            return 0
        self.entity_vec_index.ensure_dim(int(vecs.shape[1]))
        self.entity_vec_index.reset()
        self.entity_vec_index.add_batch(ids, vecs)
        self.entity_vec_index.save(force=True)
        try:
            with open(os.path.join(self.data_dir, "entity_vec.model"), "w", encoding="utf-8") as f:
                f.write(model_name)
        except OSError:
            pass
        return len(ids)

    def prune_old_data(self, dup_content_days: int = 14, entity_ttl_days: int = 7) -> dict:
        """Keep SQLite and RAM lean: strip old folded dup bodies and prune stale 1-hit / low-freq EVENT noise entities."""
        now = int(time.time())
        cutoff = now - max(1, int(dup_content_days)) * 86400
        ent_cutoff = now - max(1, int(entity_ttl_days)) * 86400
        protected = {
            str(g.get("zh") or "").strip().lower()
            for g in (self._glossary_list() + DEFAULT_GLOSSARY)
            if isinstance(g, dict) and g.get("zh")
        }
        pruned_entities = 0
        with self.store._write_lock, self.store.con() as c:
            cur = c.execute(
                """UPDATE news_items
                   SET content_orig = ''
                   WHERE is_canonical = 0 AND starred = 0 AND published_at < ? AND LENGTH(content_orig) > 0""",
                (cutoff,),
            )
            pruned_bodies = int(cur.rowcount or 0)

            cand_rows = c.execute(
                """SELECT ne.id, ne.canonical_name
                   FROM news_entities ne
                   WHERE (
                       (ne.mention_count <= 1 AND ne.updated_at < ?)
                       OR (ne.entity_type = 'EVENT' AND ne.mention_count < 5 AND ne.updated_at < ?)
                   )
                   AND NOT EXISTS (
                       SELECT 1 FROM news_item_entities nie
                       JOIN news_items ni ON ni.id = nie.item_id
                       WHERE nie.entity_id = ne.id AND ni.starred = 1
                   )""",
                (ent_cutoff, ent_cutoff),
            ).fetchall()
            del_ids = [
                int(r["id"])
                for r in cand_rows
                if str(r["canonical_name"] or "").strip().lower() not in protected
            ]
            for i in range(0, len(del_ids), 500):
                chunk = del_ids[i : i + 500]
                ph = ",".join("?" * len(chunk))
                c.execute(f"DELETE FROM news_item_entities WHERE entity_id IN ({ph})", chunk)
                c.execute(f"DELETE FROM news_entities WHERE id IN ({ph})", chunk)
            pruned_entities = len(del_ids)
            if pruned_entities > 0:
                c.execute("DELETE FROM news_item_entities WHERE entity_id NOT IN (SELECT id FROM news_entities)")

        if pruned_entities > 0:
            with self.store._ent_cache_lock:
                self.store._ent_cache_loaded = False
                self.store._ent_by_id.clear()
                self.store._ent_alias_index.clear()
        return {"pruned_dup_bodies": pruned_bodies, "pruned_entities": pruned_entities}

    def _glossary_prompt(self) -> str:
        items = self.config.data.get("news_glossary")
        if not isinstance(items, list) or not items:
            items = DEFAULT_GLOSSARY
        lines = []
        for g in items[:60]:
            if not isinstance(g, dict):
                continue
            t = str(g.get("term") or "").strip()
            z = str(g.get("zh") or "").strip()
            if t and z:
                lines.append(f"- {t} -> {z}")
        return ("\n术语规范（必须严格遵守）：\n" + "\n".join(lines)) if lines else ""

    def _glossary_list(self) -> list[dict]:
        items = self.config.data.get("news_glossary")
        return items if isinstance(items, list) and items else DEFAULT_GLOSSARY

    def _glossary_prompt_for_texts(self, texts: list[str]) -> str:
        """Only inject glossary terms that actually appear in the current batch (cuts ~50-65% prompt tokens)."""
        hay = "\n".join(texts).lower()
        if not hay.strip():
            return ""
        lines: list[str] = []
        for g in self._glossary_list():
            if not isinstance(g, dict):
                continue
            t = str(g.get("term") or "").strip()
            z = str(g.get("zh") or "").strip()
            if not (t and z):
                continue
            if t.lower() in hay or z.lower() in hay:
                lines.append(f"{t}={z}")
                if len(lines) >= 24:
                    break
        return ("\n术语规范：" + "；".join(lines)) if lines else ""

    def _refresh_fts_for_ids(self, item_ids: list[int]) -> None:
        """Refresh Rust Tantivy BM25 locally after L1 translation/NER (zero cloud Embedding cost)."""
        ids_clean = [int(x) for x in item_ids if int(x) > 0]
        if not ids_clean or not self.fts_index.available:
            return
        ph = ",".join("?" for _ in ids_clean)
        with self.store.con() as c:
            rows = c.execute(
                f"""SELECT id, feed_name, category, lang, title_orig, summary_orig,
                           title_zh, summary_zh, entities_json, published_at
                    FROM news_items
                    WHERE is_canonical = 1 AND id IN ({ph})""",
                ids_clean,
            ).fetchall()
        docs = [self._fts_doc_dict(dict(r)) for r in rows]
        if docs:
            self.fts_index.upsert_batch(docs)

    def _match_zh_glossary_entities(self, title: str, summary: str) -> list[dict]:
        hay = f"{title} {summary}".lower()
        found: list[dict] = []
        seen: set[str] = set()
        for g in self._glossary_list():
            if not isinstance(g, dict):
                continue
            term = str(g.get("term") or "").strip()
            zh = str(g.get("zh") or "").strip()
            if not zh or zh in seen:
                continue
            if (term and term.lower() in hay) or zh.lower() in hay:
                seen.add(zh)
                found.append({"name": zh, "type": "ORG", "alias": term})
        return found[:4]

    @staticmethod
    def _compact_summary(title: str, summary: str, max_len: int = 280) -> str:
        t = (title or "").strip()
        s = (summary or "").strip()
        if not s:
            return ""
        if s.lower() == t.lower():
            return ""
        if t and s.lower().startswith(t.lower()):
            s = s[len(t):].lstrip(" -:：—|·,，.。")
        return s[:max_len].strip()

    @staticmethod
    def _parse_sent(raw_val) -> str:
        s = str(raw_val or "neutral").strip().lower()
        if s in ("bullish", "b", "+"):
            return "bullish"
        if s in ("bearish", "s", "-"):
            return "bearish"
        return "neutral"

    def _ui_lang(self) -> str:
        raw = str((self.config.data or {}).get("ui_language") or "").strip().lower()
        return "en" if raw.startswith("en") else "zh"

    def translate_missing_entities_en(self, limit: int = 60) -> int:
        """Backfill English canonical_name_en for existing CJK entities (glossary first, then compact LLM batch)."""
        with self.store.con() as c:
            rows = c.execute(
                """SELECT id, canonical_name, entity_type, aliases_json
                   FROM news_entities
                   WHERE (canonical_name_en IS NULL OR canonical_name_en='')
                     AND canonical_name != ''
                   ORDER BY mention_count DESC, id DESC
                   LIMIT ?""",
                (max(1, min(120, int(limit or 60))),),
            ).fetchall()
        if not rows:
            return 0

        gl_en_map: dict[str, str] = {}
        for g in (self._glossary_list() + DEFAULT_GLOSSARY):
            if not isinstance(g, dict):
                continue
            term = str(g.get("term") or "").strip()
            zh = str(g.get("zh") or "").strip()
            note = str(g.get("note") or "").strip()
            if term and zh:
                en_pick = term if (not _CJK_RE.search(term) and not _CYRILLIC_RE.search(term)) else (
                    note if (note and not _CJK_RE.search(note) and not _CYRILLIC_RE.search(note)) else ""
                )
                if en_pick:
                    gl_en_map[zh.lower()] = en_pick
                    gl_en_map[term.lower()] = en_pick

        direct_updates: list[tuple[str, int]] = []
        need_llm: dict[str, str] = {}
        for r in rows:
            eid = int(r["id"])
            cname = str(r["canonical_name"] or "").strip()
            if not cname:
                continue
            if not _CJK_RE.search(cname) and not _CYRILLIC_RE.search(cname):
                direct_updates.append((cname, eid))
                continue
            hit = gl_en_map.get(cname.lower())
            if not hit:
                for al in _safe_json_list(r["aliases_json"]):
                    als = str(al or "").strip()
                    if len(als) >= 2 and not _CJK_RE.search(als) and not _CYRILLIC_RE.search(als):
                        hit = als
                        break
            if hit:
                direct_updates.append((hit, eid))
            else:
                need_llm[str(eid)] = f"{cname} ({r['entity_type'] or 'ORG'})"

        if need_llm:
            ch = resolve_news_llm(self.config.data)
            if ch:
                try:
                    sys_p = (
                        "Translate each financial/geopolitical entity name to its standard concise English name "
                        "(e.g. 美联储->Federal Reserve, 英伟达->NVIDIA, 俄罗斯->Russia, 黄金->Gold). "
                        "Return ONLY a strict JSON object mapping the exact string IDs to English names."
                    )
                    raw = _call_llm(
                        ch, sys_p, json.dumps(need_llm, ensure_ascii=False),
                        timeout=30.0, usage_db=self.store.db_path, usage_source="entity_en",
                    )
                    parsed = _extract_json_payload(raw)
                    if isinstance(parsed, dict):
                        for k, v in parsed.items():
                            en_v = str(v or "").strip()
                            if en_v and str(k).isdigit():
                                direct_updates.append((en_v, int(k)))
                except Exception:
                    pass

        if not direct_updates:
            return 0
        with self.store._write_lock, self.store.con() as c:
            for en_name, eid in direct_updates:
                c.execute("UPDATE news_entities SET canonical_name_en=? WHERE id=?", (en_name, eid))
                with self.store._ent_cache_lock:
                    rec = self.store._ent_by_id.get(eid)
                    if rec:
                        rec["canonical_name_en"] = en_name
                        self.store._ent_alias_index[en_name.lower()] = eid
        self.store._invalidate_read_caches()
        return len(direct_updates)

    def translate_pending(self, limit: int = 32) -> dict:
        ch = resolve_news_llm(self.config.data)
        if not ch:
            return {"ok": False, "error": "未配置可用的大模型 API，请先在设置中填写 API Key" if self._ui_lang() == "zh" else "No LLM API configured. Please add an API key in Settings."}

        # Pre-LLM L2 semantic dedup: fold cross-lingual duplicates BEFORE spending LLM tokens
        if embed_mod.resolve(self.config.data):
            try:
                self.embed_pending(limit=max(64, int(limit or 32) * 2))
            except Exception:
                pass

        ui_lang = self._ui_lang()
        pending = self.store.get_pending_l1(limit=limit, target_lang=ui_lang)
        if not pending:
            if ui_lang == "en":
                try:
                    self.translate_missing_entities_en(limit=60)
                except Exception:
                    pass
            return {"ok": True, "translated": 0}

        self.translating = True
        translated = 0
        updated_ids: list[int] = []
        glossary = self._glossary_list()
        embed_fn = self._encode_entity_texts if embed_mod.resolve(self.config.data) else None
        try:
            if ui_lang == "en":
                en_todo = [it for it in pending if it["lang"] == "en"]
                other_todo = [it for it in pending if it["lang"] != "en"]

                # 1) English news in EN mode: NEVER translate! Lightweight English NER/sentiment/impact/conflict only.
                _tp_enum = "|".join(attr_mod.STANDARD_TOPICS)
                if en_todo:
                    en_base_prompt = (
                        "Financial & geopolitical news analyzer. Return ONLY a strict JSON array.\n"
                        "Item: {\"id\":num,\"st\":\"b|s|n\",\"im\":1-5,\"cl\":0-5,\"tg\":[\"tag\"],"
                        "\"ev\":\"earnings|guidance|ma|regulation|sanctions|tariffs|geopolitics|macro|central_bank|product|management|legal|rating|capital|partnership|accident|other\","
                        "\"af\":{\"OIL|NATGAS|GOLD|SILVER|COPPER|USD|CNH|EUR|JPY|GBP|RUB|US_EQ|CN_EQ|HK_EQ|EU_EQ|JP_EQ|US_BOND|CN_BOND|CRYPTO|SHIPPING\":\"+|-\"},"
                        f"\"tp\":[\"{_tp_enum}\"],"
                        "\"en\":[{\"n\":\"Canonical English Entity\",\"t\":\"ORG|PER|LOC|ASSET\",\"s\":\"b|s|n\"}]}\n"
                        "Rules: st/s are PRICE impact (b=bullish/price-up s=bearish/price-down n=neutral). "
                        "NEVER mark wars/attacks/mine-hits/supply-disruptions bearish by moral tone: oil/gas supply shocks & conflict escalation are '+' for OIL/NATGAS/GOLD/SHIPPING and '-' for equities; rate hikes are '+' for USD and '-' for GOLD/US_BOND/US_EQ. "
                        "af: include ONLY clearly impacted macro assets with '+' or '-' (omit af if none); "
                        "tp: 0-3 most relevant sector/macro topic codes from the enum above (omit tp if none); "
                        "im: 1-5 (cap at 2 if text explicitly states as-expected/in-line; 4-5 only for explicit surprises/beats/misses/major shocks); "
                        "cl: 0=normal 3=tariffs/sanctions 5=major conflict (omit 0); ev: single dominant event type; "
                        "tg: 1-3 tags; en: <=3 trackable proper nouns (no generic nouns/event phrases; normalize to main entity; [] if none)."
                    )
                    for i in range(0, len(en_todo), 20):
                        batch = en_todo[i : i + 20]
                        payload = []
                        for x in batch:
                            t_txt = (x["title_orig"] or "").strip()
                            s_txt = self._compact_summary(t_txt, x["summary_orig"] or "", max_len=240)
                            row_in = {"id": x["id"], "t": t_txt}
                            if s_txt:
                                row_in["s"] = s_txt
                            payload.append(row_in)
                        by_id: dict[int, dict] = {}
                        try:
                            raw = _call_llm(
                                ch, en_base_prompt, json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
                                timeout=50.0, usage_db=self.store.db_path, usage_source="news_en",
                            )
                            arr = _extract_json_payload(raw)
                            if isinstance(arr, list):
                                by_id = {int(x["id"]): x for x in arr if isinstance(x, dict) and x.get("id") is not None}
                        except Exception as e:
                            self.last_error = str(e)

                        en_updates = []
                        ent_jobs: list[tuple[int, list, str]] = []
                        for src in batch:
                            res = by_id.get(int(src["id"]))
                            if res:
                                sent = self._parse_sent(res.get("st") or res.get("sentiment"))
                                try:
                                    imp = max(1, min(5, int(res.get("im") or res.get("impact") or 2)))
                                except (TypeError, ValueError):
                                    imp = 2
                                cl_raw = res.get("cl") if res.get("cl") is not None else res.get("conflict_level")
                                try:
                                    cl_val = max(0, min(5, int(cl_raw))) if cl_raw is not None else 0
                                except (TypeError, ValueError):
                                    cl_val = 0
                                tg_raw = res.get("tg") if res.get("tg") is not None else res.get("tags")
                                tags = [str(t).strip() for t in (tg_raw or []) if str(t).strip()][:4]
                                ents = res.get("en") if isinstance(res.get("en"), list) else (
                                    res.get("entities") if isinstance(res.get("entities"), list) else []
                                )
                                for ee in ents:
                                    if isinstance(ee, dict) and ee.get("n") and not ee.get("ne"):
                                        ee["ne"] = ee["n"]
                            else:
                                sent, imp, cl_val, tags, ents = "neutral", 2, -1, [], []
                            en_updates.append({
                                "id": src["id"],
                                "title_en": src["title_orig"],
                                "summary_en": src["summary_orig"],
                                "sentiment": sent,
                                "impact": imp,
                                "conflict_level": cl_val,
                                "tags": tags,
                                "event_type": normalize_event_type(res.get("ev") or res.get("event_type") if res else "", f"{src['title_orig']} {src['summary_orig']}"),
                                "asset_impacts": normalize_asset_impacts(res.get("af") or res.get("asset_impacts")) if res else {},
                                "topics": (res.get("tp") or res.get("topics") or []) if res else [],
                                "l1_status": "done",
                            })
                            if ents and imp >= 2:
                                ent_jobs.append((int(src["id"]), ents, sent))
                        translated += self.store.save_l1_batch(en_updates)
                        updated_ids.extend(int(u["id"]) for u in en_updates)
                        for iid, ents, sent in ent_jobs:
                            self.store.upsert_item_entities(
                                iid, ents, sent, glossary,
                                entity_vec_index=self.entity_vec_index, embed_fn=embed_fn,
                            )

                # 2) Non-English news in EN mode: translate to concise English + extract English entities
                if other_todo:
                    to_en_prompt = (
                        "Financial & geopolitical news translator. Translate each item into concise English and extract entities/sentiment. Return ONLY a strict JSON array.\n"
                        "Item: {\"id\":num,\"te\":\"English Headline\",\"se\":\"1-sentence English lead\",\"st\":\"b|s|n\",\"im\":1-5,\"cl\":0-5,\"tg\":[\"tag\"],"
                        "\"ev\":\"earnings|guidance|ma|regulation|sanctions|tariffs|geopolitics|macro|central_bank|product|management|legal|rating|capital|partnership|accident|other\","
                        "\"af\":{\"OIL|NATGAS|GOLD|SILVER|COPPER|USD|CNH|EUR|JPY|GBP|RUB|US_EQ|CN_EQ|HK_EQ|EU_EQ|JP_EQ|US_BOND|CN_BOND|CRYPTO|SHIPPING\":\"+|-\"},"
                        f"\"tp\":[\"{_tp_enum}\"],"
                        "\"en\":[{\"n\":\"Canonical English Entity\",\"t\":\"ORG|PER|LOC|ASSET\",\"a\":\"Original\",\"s\":\"b|s|n\"}]}\n"
                        "Rules: st/s are PRICE impact (b=bullish/price-up s=bearish/price-down n=neutral). "
                        "NEVER mark wars/attacks/mine-hits/supply-disruptions bearish by moral tone: oil/gas supply shocks & conflict escalation are '+' for OIL/NATGAS/GOLD/SHIPPING and '-' for equities; rate hikes are '+' for USD and '-' for GOLD/US_BOND/US_EQ. "
                        "af: include ONLY clearly impacted macro assets with '+' or '-' (omit af if none); "
                        "tp: 0-3 most relevant sector/macro topic codes from the enum above (omit tp if none); "
                        "im: 1-5 (cap at 2 if text explicitly states as-expected/in-line; 4-5 only for explicit surprises/beats/misses/major shocks); "
                        "cl: 0=normal 1=watch 2=disruption 3=tariffs/sanctions 4=escalation 5=major conflict (omit 0); "
                        "ev: the single dominant event type; "
                        "tg: 1-3 tags; en: <=3 trackable proper nouns (no generic nouns/event phrases; omit `a` if equal to `n`; [] if none)."
                    )
                    for i in range(0, len(other_todo), 16):
                        batch = other_todo[i : i + 16]
                        payload = []
                        for x in batch:
                            t_txt = (x["title_orig"] or "").strip()
                            s_txt = self._compact_summary(t_txt, x["summary_orig"] or "", max_len=280)
                            row_in = {"id": x["id"], "l": x["lang"], "t": t_txt}
                            if s_txt:
                                row_in["s"] = s_txt
                            payload.append(row_in)
                        try:
                            raw = _call_llm(
                                ch, to_en_prompt, json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
                                timeout=65.0, usage_db=self.store.db_path, usage_source="news_to_en",
                            )
                            arr = _extract_json_payload(raw)
                            if not isinstance(arr, list):
                                continue
                            by_id = {int(x["id"]): x for x in arr if isinstance(x, dict) and x.get("id") is not None}
                            updates = []
                            ent_jobs = []
                            for src in batch:
                                res = by_id.get(int(src["id"]))
                                if not res:
                                    continue
                                sent = self._parse_sent(res.get("st") or res.get("sentiment"))
                                try:
                                    imp = max(1, min(5, int(res.get("im") or res.get("impact") or 2)))
                                except (TypeError, ValueError):
                                    imp = 2
                                cl_raw = res.get("cl") if res.get("cl") is not None else res.get("conflict_level")
                                try:
                                    cl_val = max(0, min(5, int(cl_raw))) if cl_raw is not None else 0
                                except (TypeError, ValueError):
                                    cl_val = 0
                                tg_raw = res.get("tg") if res.get("tg") is not None else res.get("tags")
                                tags = [str(t).strip() for t in (tg_raw or []) if str(t).strip()][:5]
                                te = str(res.get("te") or res.get("title_en") or src["title_orig"]).strip()
                                se = str(res.get("se") or res.get("summary_en") or src["summary_orig"]).strip()
                                upd = {
                                    "id": src["id"],
                                    "title_en": te,
                                    "summary_en": se,
                                    "sentiment": sent,
                                    "impact": imp,
                                    "conflict_level": cl_val,
                                    "tags": tags,
                                    "event_type": normalize_event_type(res.get("ev") or res.get("event_type"), f"{src['title_orig']} {src['summary_orig']}"),
                                    "asset_impacts": normalize_asset_impacts(res.get("af") or res.get("asset_impacts")),
                                    "topics": res.get("tp") or res.get("topics") or [],
                                    "l1_status": "done",
                                }
                                if src["lang"] == "zh":
                                    upd["title_zh"] = src["title_orig"]
                                    upd["summary_zh"] = src["summary_orig"]
                                updates.append(upd)
                                ents = res.get("en") if isinstance(res.get("en"), list) else (
                                    res.get("entities") if isinstance(res.get("entities"), list) else []
                                )
                                for ee in ents:
                                    if isinstance(ee, dict) and ee.get("n") and not ee.get("ne"):
                                        ee["ne"] = ee["n"]
                                if ents and imp >= 2:
                                    ent_jobs.append((int(src["id"]), ents, sent))
                            translated += self.store.save_l1_batch(updates)
                            updated_ids.extend(int(u["id"]) for u in updates)
                            for iid, ents, sent in ent_jobs:
                                self.store.upsert_item_entities(
                                    iid, ents, sent, glossary,
                                    entity_vec_index=self.entity_vec_index, embed_fn=embed_fn,
                                )
                        except Exception as e:
                            self.last_error = str(e)

                try:
                    self.translate_missing_entities_en(limit=40)
                except Exception:
                    pass

                if updated_ids:
                    try:
                        self._refresh_fts_for_ids(updated_ids)
                    except Exception:
                        pass
                return {"ok": True, "translated": translated}

            zh_todo = []
            foreign_todo = []
            for it in pending:
                if it["lang"] == "zh":
                    zh_todo.append(it)
                else:
                    foreign_todo.append(it)

            # 1) Chinese news: ultra-lightweight NER/sentiment/impact/conflict batch (NO translation tokens!)
            _tp_enum = "|".join(attr_mod.STANDARD_TOPICS)
            if zh_todo:
                zh_base_prompt = (
                    "Financial & geopolitical news analyzer (Chinese output). Return ONLY a strict JSON array.\n"
                    "Item: {\"id\":num,\"st\":\"b|s|n\",\"im\":1-5,\"cl\":0-5,\"tg\":[\"中文标签\"],"
                    "\"ev\":\"earnings|guidance|ma|regulation|sanctions|tariffs|geopolitics|macro|central_bank|product|management|legal|rating|capital|partnership|accident|other\","
                    "\"af\":{\"OIL|NATGAS|GOLD|SILVER|COPPER|USD|CNH|EUR|JPY|GBP|RUB|US_EQ|CN_EQ|HK_EQ|EU_EQ|JP_EQ|US_BOND|CN_BOND|CRYPTO|SHIPPING\":\"+|-\"},"
                    f"\"tp\":[\"{_tp_enum}\"],"
                    "\"en\":[{\"n\":\"规范中文实体名\",\"t\":\"ORG|PER|LOC|ASSET\",\"s\":\"b|s|n\"}]}\n"
                    "Rules: st/s are PRICE impact (b=bullish/price-up s=bearish/price-down n=neutral). "
                    "NEVER mark wars/attacks/mine-hits/supply-disruptions bearish by moral tone: oil/gas supply shocks & conflict escalation are '+' for OIL/NATGAS/GOLD/SHIPPING and '-' for equities; rate hikes are '+' for USD and '-' for GOLD/US_BOND/US_EQ. "
                    "af: include ONLY clearly impacted macro assets with '+' or '-' (omit af if none); "
                    "tp: 0-3 most relevant sector/macro topic codes from the enum above (omit tp if none); "
                    "im: 1-5 (cap at 2 if text explicitly states as-expected/in-line; 4-5 only for explicit surprises/beats/misses/major shocks); "
                    "cl: 0=normal 3=tariffs/sanctions 5=major conflict (omit 0); ev: the single dominant event type; "
                    "tg: 1-3 Chinese tags (put event names in tg); en: <=3 trackable proper nouns in Simplified Chinese "
                    "(no generic nouns or event phrases; normalize derivatives to main entity, e.g. 特朗普政府->特朗普; [] if none)."
                )
                for i in range(0, len(zh_todo), 20):
                    batch = zh_todo[i : i + 20]
                    payload = []
                    batch_texts = []
                    for x in batch:
                        t_txt = (x["title_orig"] or "").strip()
                        s_txt = self._compact_summary(t_txt, x["summary_orig"] or "", max_len=240)
                        row_in = {"id": x["id"], "t": t_txt}
                        if s_txt:
                            row_in["s"] = s_txt
                        payload.append(row_in)
                        batch_texts.append(f"{t_txt} {s_txt}")
                    by_id: dict[int, dict] = {}
                    try:
                        gloss = self._glossary_prompt_for_texts(batch_texts).strip()
                        user_body = (gloss + "\n" if gloss else "") + json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
                        raw = _call_llm(
                            ch,
                            zh_base_prompt,
                            user_body,
                            timeout=50.0,
                            usage_db=self.store.db_path,
                            usage_source="news_zh",
                        )
                        arr = _extract_json_payload(raw)
                        if isinstance(arr, list):
                            by_id = {int(x["id"]): x for x in arr if isinstance(x, dict) and x.get("id") is not None}
                    except Exception as e:
                        self.last_error = str(e)

                    zh_updates = []
                    ent_jobs: list[tuple[int, list, str]] = []
                    for src in batch:
                        res = by_id.get(int(src["id"]))
                        if res:
                            sent = self._parse_sent(res.get("st") or res.get("sentiment"))
                            try:
                                imp = max(1, min(5, int(res.get("im") or res.get("impact") or 2)))
                            except (TypeError, ValueError):
                                imp = 2
                            cl_raw = res.get("cl") if res.get("cl") is not None else res.get("conflict_level")
                            try:
                                cl_val = max(0, min(5, int(cl_raw))) if cl_raw is not None else 0
                            except (TypeError, ValueError):
                                cl_val = 0
                            tg_raw = res.get("tg") if res.get("tg") is not None else res.get("tags")
                            tags = [str(t).strip() for t in (tg_raw or []) if str(t).strip()][:4]
                            ents = res.get("en") if isinstance(res.get("en"), list) else (
                                res.get("entities") if isinstance(res.get("entities"), list) else []
                            )
                        else:
                            sent, imp, cl_val, tags = "neutral", 2, -1, []
                            ents = self._match_zh_glossary_entities(src["title_orig"], src["summary_orig"])
                        zh_updates.append({
                            "id": src["id"],
                            "title_zh": src["title_orig"],
                            "summary_zh": src["summary_orig"],
                            "sentiment": sent,
                            "impact": imp,
                            "conflict_level": cl_val,
                            "tags": tags,
                            "event_type": normalize_event_type(res.get("ev") or res.get("event_type") if res else "", f"{src['title_orig']} {src['summary_orig']}"),
                            "asset_impacts": normalize_asset_impacts(res.get("af") or res.get("asset_impacts")) if res else {},
                            "topics": (res.get("tp") or res.get("topics") or []) if res else [],
                            "l1_status": "done",
                        })
                        if ents and imp >= 2:
                            ent_jobs.append((int(src["id"]), ents, sent))
                    translated += self.store.save_l1_batch(zh_updates)
                    updated_ids.extend(int(u["id"]) for u in zh_updates)
                    for iid, ents, sent in ent_jobs:
                        self.store.upsert_item_entities(
                            iid, ents, sent, glossary,
                            entity_vec_index=self.entity_vec_index, embed_fn=embed_fn,
                        )

            # 2) Foreign news: batch-16 compact translation + NER + scoring + dynamic glossary
            base_sys_prompt = (
                "Multilingual financial & geopolitical translator. Translate each item into concise Simplified Chinese and extract entities/sentiment. Return ONLY a strict JSON array.\n"
                "Item: {\"id\":num,\"tz\":\"中文标题\",\"sz\":\"1句中文导语\",\"st\":\"b|s|n\",\"im\":1-5,\"cl\":0-5,\"tg\":[\"中文标签\"],"
                "\"ev\":\"earnings|guidance|ma|regulation|sanctions|tariffs|geopolitics|macro|central_bank|product|management|legal|rating|capital|partnership|accident|other\","
                "\"af\":{\"OIL|NATGAS|GOLD|SILVER|COPPER|USD|CNH|EUR|JPY|GBP|RUB|US_EQ|CN_EQ|HK_EQ|EU_EQ|JP_EQ|US_BOND|CN_BOND|CRYPTO|SHIPPING\":\"+|-\"},"
                f"\"tp\":[\"{_tp_enum}\"],"
                "\"en\":[{\"n\":\"规范中文实体名\",\"t\":\"ORG|PER|LOC|ASSET\",\"a\":\"原文名\",\"s\":\"b|s|n\"}]}\n"
                "Rules: st/s are PRICE impact (b=bullish/price-up s=bearish/price-down n=neutral). "
                "NEVER mark wars/attacks/mine-hits/supply-disruptions bearish by moral tone: oil/gas supply shocks & conflict escalation are '+' for OIL/NATGAS/GOLD/SHIPPING and '-' for equities; rate hikes are '+' for USD and '-' for GOLD/US_BOND/US_EQ. "
                "af: include ONLY clearly impacted macro assets with '+' or '-' (omit af if none); "
                "tp: 0-3 most relevant sector/macro topic codes from the enum above (omit tp if none); "
                "im: 1-5 (cap at 2 if text explicitly states as-expected/in-line; 4-5 only for explicit surprises/beats/misses/major shocks); "
                "cl: 0=normal 1=watch 2=disruption 3=tariffs/sanctions 4=escalation 5=major conflict (omit 0); "
                "ev: the single dominant event type; "
                "tg: 1-3 Chinese tags (put event names in tg); en: <=3 trackable proper nouns in Simplified Chinese "
                "(no generic nouns or event phrases; normalize derivatives to main entity; omit `a` if equal to `n`; [] if none)."
            )
            for i in range(0, len(foreign_todo), 16):
                batch = foreign_todo[i : i + 16]
                payload = []
                batch_texts = []
                for x in batch:
                    t_txt = (x["title_orig"] or "").strip()
                    s_txt = self._compact_summary(t_txt, x["summary_orig"] or "", max_len=280)
                    row_in = {"id": x["id"], "l": x["lang"], "t": t_txt}
                    if s_txt:
                        row_in["s"] = s_txt
                    payload.append(row_in)
                    batch_texts.append(f"{t_txt} {s_txt}")
                try:
                    gloss = self._glossary_prompt_for_texts(batch_texts).strip()
                    user_body = (gloss + "\n" if gloss else "") + json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
                    raw = _call_llm(
                        ch,
                        base_sys_prompt,
                        user_body,
                        timeout=65.0,
                        usage_db=self.store.db_path,
                        usage_source="news_foreign",
                    )
                    arr = _extract_json_payload(raw)
                    if not isinstance(arr, list):
                        continue
                    by_id = {int(x["id"]): x for x in arr if isinstance(x, dict) and x.get("id") is not None}
                    updates = []
                    ent_jobs = []
                    for src in batch:
                        res = by_id.get(int(src["id"]))
                        if not res:
                            continue
                        sent = self._parse_sent(res.get("st") or res.get("sentiment"))
                        try:
                            imp = max(1, min(5, int(res.get("im") or res.get("impact") or 2)))
                        except (TypeError, ValueError):
                            imp = 2
                        cl_raw = res.get("cl") if res.get("cl") is not None else res.get("conflict_level")
                        try:
                            cl_val = max(0, min(5, int(cl_raw))) if cl_raw is not None else 0
                        except (TypeError, ValueError):
                            cl_val = 0
                        tg_raw = res.get("tg") if res.get("tg") is not None else res.get("tags")
                        tags = [str(t).strip() for t in (tg_raw or []) if str(t).strip()][:5]
                        tz = str(res.get("tz") or res.get("title_zh") or src["title_orig"]).strip()
                        sz = str(res.get("sz") or res.get("summary_zh") or src["summary_orig"]).strip()
                        upd_zh = {
                            "id": src["id"],
                            "title_zh": tz,
                            "summary_zh": sz,
                            "sentiment": sent,
                            "impact": imp,
                            "conflict_level": cl_val,
                            "tags": tags,
                            "event_type": normalize_event_type(res.get("ev") or res.get("event_type"), f"{src['title_orig']} {src['summary_orig']}"),
                            "asset_impacts": normalize_asset_impacts(res.get("af") or res.get("asset_impacts")),
                            "topics": res.get("tp") or res.get("topics") or [],
                            "l1_status": "done",
                        }
                        if src["lang"] == "en":
                            upd_zh["title_en"] = src["title_orig"]
                            upd_zh["summary_en"] = src["summary_orig"]
                        updates.append(upd_zh)
                        ents = res.get("en") if isinstance(res.get("en"), list) else (
                            res.get("entities") if isinstance(res.get("entities"), list) else []
                        )
                        if ents and imp >= 2:
                            ent_jobs.append((int(src["id"]), ents, sent))
                    translated += self.store.save_l1_batch(updates)
                    updated_ids.extend(int(u["id"]) for u in updates)
                    for iid, ents, sent in ent_jobs:
                        self.store.upsert_item_entities(
                            iid, ents, sent, glossary,
                            entity_vec_index=self.entity_vec_index, embed_fn=embed_fn,
                        )
                except Exception as e:
                    self.last_error = str(e)

            # Refresh Rust Tantivy FTS locally with new ZH titles/summaries/entities (0 cloud Embedding tokens!)
            if updated_ids:
                try:
                    self._refresh_fts_for_ids(updated_ids)
                except Exception:
                    pass
            return {"ok": True, "translated": translated}
        finally:
            self.translating = False

    def translate_item_full(self, item_id: int, fetch_full: bool = False, target_lang: str = "") -> dict:
        t_lang = "en" if str(target_lang or self._ui_lang()).lower().startswith("en") else "zh"
        item = self.store.get_item(item_id)
        if not item:
            return {"ok": False, "error": "News item not found" if t_lang == "en" else "新闻条目不存在"}
        content_orig = (item.get("content_orig") or "").strip()
        if (fetch_full or len(content_orig) < 200) and item.get("url"):
            try:
                status, raw_html, _hdrs = self._http_get_fast(
                    item["url"],
                    headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"},
                    timeout=15.0,
                )
                if status == 200 and raw_html:
                    extracted = eng_mod.extract_article_fast(raw_html, item["url"]) or _extract_article_text(raw_html)
                    if len(extracted) > len(content_orig):
                        content_orig = extracted
            except Exception:
                pass
        if not content_orig:
            content_orig = item.get("summary_orig") or item.get("title_orig") or ""

        if t_lang == "en":
            if item.get("lang") == "en":
                self.store.save_l2_item(item_id, content_orig, content_en=content_orig)
                return {"ok": True, "item": self.store.get_item(item_id)}
            ch = resolve_news_llm(self.config.data)
            if not ch:
                return {"ok": False, "error": "No LLM API configured"}
            sys_prompt = (
                "Financial & geopolitical news translator. Translate faithfully into well-paragraphed English, "
                "preserving all numbers, dates, percentages, and institution names. Output ONLY the translation."
            )
            user_prompt = f"Title: {item.get('title_orig')}\n\nArticle:\n{content_orig[:12000]}"
            content_en = _call_llm(
                ch, sys_prompt, user_prompt, timeout=60.0,
                usage_db=self.store.db_path, usage_source="news_l2_en",
            )
            self.store.save_l2_item(item_id, content_orig, content_en=content_en)
            if not item.get("title_en") or item.get("l1_status") != "done":
                t_en = item.get("title_en") or _call_llm(
                    ch,
                    "Translate this news headline literally into concise English. Output ONLY the translation:",
                    item.get("title_orig") or "",
                    timeout=20.0,
                    usage_db=self.store.db_path,
                    usage_source="news_l2_title_en",
                )
                self.store.save_l1_batch([{
                    "id": item_id,
                    "title_en": t_en,
                    "summary_en": item.get("summary_en") or content_en[:240],
                    "sentiment": item.get("sentiment") or "neutral",
                    "impact": item.get("impact") or 2,
                    "tags": item.get("tags") or [],
                    "l1_status": "done",
                }])
            return {"ok": True, "item": self.store.get_item(item_id)}

        if item.get("lang") == "zh":
            self.store.save_l2_item(item_id, content_orig, content_zh=content_orig)
            return {"ok": True, "item": self.store.get_item(item_id)}

        ch = resolve_news_llm(self.config.data)
        if not ch:
            return {"ok": False, "error": "未配置可用的大模型 API"}
        gloss_body = self._glossary_prompt_for_texts([item.get("title_orig") or "", content_orig[:12000]])
        sys_prompt = (
            "Financial & geopolitical news translator. Translate faithfully into well-paragraphed Simplified Chinese, "
            "preserving all numbers, dates, percentages, and institution names. Output ONLY the translation."
            + gloss_body
        )
        user_prompt = f"Title: {item.get('title_orig')}\n\nArticle:\n{content_orig[:12000]}"
        content_zh = _call_llm(
            ch, sys_prompt, user_prompt, timeout=60.0,
            usage_db=self.store.db_path, usage_source="news_l2",
        )
        self.store.save_l2_item(item_id, content_orig, content_zh=content_zh)
        if item.get("l1_status") != "done":
            gloss_title = self._glossary_prompt_for_texts([item.get("title_orig") or ""])
            t_zh = item.get("title_zh") or _call_llm(
                ch,
                "Translate this news headline literally into concise Simplified Chinese. Output ONLY the translation." + gloss_title,
                item.get("title_orig") or "",
                timeout=20.0,
                usage_db=self.store.db_path,
                usage_source="news_l2_title",
            )
            self.store.save_l1_batch([{
                "id": item_id,
                "title_zh": t_zh,
                "summary_zh": item.get("summary_zh") or content_zh[:240],
                "sentiment": item.get("sentiment") or "neutral",
                "impact": item.get("impact") or 2,
                "tags": item.get("tags") or [],
                "l1_status": "done",
            }])
        return {"ok": True, "item": self.store.get_item(item_id)}

    def embed_pending(self, limit: int = 256) -> dict:
        return self.index_and_dedup_semantic(limit=max(1, min(2000, int(limit or 256))))

    def query_items_fast(self, **kwargs) -> dict:
        """Query canonical news items, accelerating keyword `q` with Rust Tantivy BM25."""
        q_str = str(kwargs.get("q") or "").strip()
        if q_str and self.fts_index.available and self.fts_index.num_docs() > 0:
            hours = int(kwargs.get("hours") or 0)
            min_pub = int(time.time()) - hours * 3600 if hours > 0 else 0
            hits = self.fts_index.search(
                q_str,
                limit=400,
                lang=str(kwargs.get("lang") or ""),
                category=str(kwargs.get("category") or ""),
                min_pub_ts=min_pub,
            )
            if hits:
                kwargs["fts_ids"] = [iid for iid, _ in hits]
        return self.store.query_items(**kwargs)

    def semantic_search(
        self,
        query: str,
        *,
        limit: int = 12,
        lang: str = "",
        category: str = "",
        hours: int = 0,
    ) -> dict:
        """Hybrid Cloud+Native Search (canonical-only, zero local neural weights):
        1. C++ USearch HNSW dense recall (Cloud Embedding, full corpus < 1ms)
        2. Rust Tantivy BM25 multilingual recall (full corpus < 2ms)
        3. RRF Fusion + exact title/entity lexical boost + recency tie-breaker
        """
        q = (query or "").strip()
        if not q:
            return {"ok": True, "mode": "keyword", "items": []}
        lim = max(1, min(40, int(limit or 12)))
        min_pub = int(time.time()) - hours * 3600 if hours > 0 else 0

        # Path 1: Vector Recall via USearch (C++20 SIMD)
        vec_hits: list[tuple[int, float]] = []
        used_vec = False
        if len(self.vec_index) > 0:
            try:
                q_vecs, _m, _p = self._encode_vectors([q], query=True)
                if q_vecs.shape[0] == 1 and q_vecs.shape[1] == self.vec_index.ndim:
                    fetch_k = 120 if (lang or category or hours > 0) else 60
                    vec_hits = self.vec_index.search(q_vecs[0], k=fetch_k)
                    used_vec = bool(vec_hits)
            except Exception:
                vec_hits = []

        # Path 2: Full-Text BM25 Recall via Tantivy (Rust)
        fts_hits: list[tuple[int, float]] = []
        if self.fts_index.available and self.fts_index.num_docs() > 0:
            try:
                fts_hits = self.fts_index.search(q, limit=60, lang=lang, category=category, min_pub_ts=min_pub)
            except Exception:
                fts_hits = []

        # RRF Fusion across both full-corpus indexes
        rrf_scores: dict[int, float] = {}
        vec_sim_map: dict[int, float] = {}
        for rank, (iid, sim) in enumerate(vec_hits, 1):
            vec_sim_map[iid] = sim
            rrf_scores[iid] = rrf_scores.get(iid, 0.0) + 1.0 / (45.0 + rank)
        for rank, (iid, _bm25) in enumerate(fts_hits, 1):
            rrf_scores[iid] = rrf_scores.get(iid, 0.0) + 1.0 / (45.0 + rank)

        cand_ids = [iid for iid, _ in sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)[:120]]

        # Fetch canonical metadata & apply exact SQL filters
        cands: list[dict] = []
        with self.store.con() as c:
            if cand_ids:
                ph = ",".join("?" for _ in cand_ids)
                where = [f"id IN ({ph})", "is_canonical = 1"]
                params: list = list(cand_ids)
                if lang and lang != "all":
                    where.append("lang = ?")
                    params.append(lang)
                if category and category != "all":
                    where.append("category = ?")
                    params.append(category)
                if min_pub > 0:
                    where.append("published_at >= ?")
                    params.append(min_pub)
                rows = c.execute(
                    f"""SELECT id, feed_name, category, lang, title_orig, title_zh,
                               summary_orig, summary_zh, url, published_at,
                               sentiment, impact, entities_json, tags_json, cluster_id, starred, read
                        FROM news_items
                        WHERE {' AND '.join(where)}""",
                    params,
                ).fetchall()
                row_map = {int(r["id"]): dict(r) for r in rows}
                # Fetch cluster counts in one shot
                cids = list({r["cluster_id"] for r in row_map.values() if r.get("cluster_id")})
                cluster_counts: dict[str, int] = {}
                if cids:
                    cph = ",".join("?" for _ in cids)
                    for cr in c.execute(
                        f"SELECT cluster_id, COUNT(*) AS n FROM news_items WHERE cluster_id IN ({cph}) GROUP BY cluster_id",
                        cids,
                    ):
                        cluster_counts[cr["cluster_id"]] = int(cr["n"])
                for iid in cand_ids:
                    d = row_map.get(iid)
                    if not d:
                        continue
                    d["tags"] = _safe_json_list(d.pop("tags_json", "[]"))
                    d["entities"] = _safe_json_list(d.pop("entities_json", "[]"))
                    d["cluster_count"] = cluster_counts.get(d["cluster_id"], 1)
                    d["_rrf"] = rrf_scores.get(iid, 0.0)
                    d["_vec_sim"] = vec_sim_map.get(iid, 0.0)
                    cands.append(d)
            else:
                # Fallback if indexes are empty (cold boot before first reindex)
                res = self.store.query_items(
                    q=q, lang=lang, category=category, hours=hours, canonical_only=True, limit=lim
                )
                return {"ok": True, "mode": "keyword", "items": res.get("items") or []}

        if not cands:
            return {"ok": True, "mode": "hybrid" if used_vec else "keyword", "items": []}

        # Path 3: Cloud Cross-Encoder Rerank (SiliconFlow Free BGE-Reranker / DashScope gte-rerank-v2) + Hybrid Lexical Fusion
        rerank_pool = cands[:28]
        max_rrf = max((d.get("_rrf") or 1e-6) for d in rerank_pool)
        q_low = q.lower()
        q_toks = [t for t in eng_mod.tokenize_multilingual(q_low, for_bm25=False) if len(t) >= 2]
        now_ts = int(time.time())
        for d in rerank_pool:
            norm_rrf = (d.get("_rrf") or 0.0) / max(1e-6, max_rrf)
            vsim = d.get("_vec_sim") or 0.0
            base = (0.52 * vsim + 0.48 * norm_rrf) if used_vec else norm_rrf
            title_hay = f"{d.get('title_zh') or ''} {d.get('title_orig') or ''}".lower()
            ent_hay = " ".join(str(e.get("name") or "") for e in (d.get("entities") or []) if isinstance(e, dict)).lower()
            lex_boost = 0.0
            if q_low in title_hay or (ent_hay and q_low in ent_hay):
                lex_boost = 0.14
            elif q_toks:
                hit_cnt = sum(1 for tk in q_toks if tk in title_hay or tk in ent_hay)
                lex_boost = 0.10 * (hit_cnt / len(q_toks))
            age_h = max(0.0, (now_ts - int(d.get("published_at") or 0)) / 3600.0)
            recency_boost = 0.04 * (1.0 / (1.0 + age_h / 48.0))
            d["_hyb_score"] = min(1.0, base + lex_boost + recency_boost)

        used_rerank = False
        if len(rerank_pool) > 1:
            doc_texts = [
                f"{d.get('title_zh') or d.get('title_orig') or ''}\n{(d.get('summary_zh') or d.get('summary_orig') or '')[:350]}".strip()
                for d in rerank_pool
            ]
            rr_scores, _rr_model = embed_mod.rerank_texts(self.config.data, q, doc_texts, timeout=5.0)
            if rr_scores and len(rr_scores) == len(rerank_pool):
                for d, rs in zip(rerank_pool, rr_scores):
                    d["score"] = round(0.80 * float(rs) + 0.20 * float(d.get("_hyb_score") or 0.0), 4)
                used_rerank = True

        if not used_rerank:
            for d in rerank_pool:
                d["score"] = round(float(d.get("_hyb_score") or 0.0), 4)

        rerank_pool.sort(key=lambda x: (x["score"], x.get("published_at") or 0), reverse=True)

        out_items = []
        for d in rerank_pool[:lim]:
            d.pop("_rrf", None)
            d.pop("_vec_sim", None)
            d.pop("_hyb_score", None)
            out_items.append(d)

        if used_rerank:
            mode = "hybrid+rerank" if used_vec else "bm25+rerank"
        else:
            mode = "hybrid" if used_vec else "bm25"
        return {"ok": True, "mode": mode, "items": out_items}

    def generate_brief(
        self,
        hours: int = 24,
        force: bool = False,
        market_mgr=None,
        dashboard_widgets: list[dict] | None = None,
        workspace_name: str = "",
        lang: str = "",
    ) -> dict:
        from brief_context import (
            build_dashboard_context,
            compute_layout_signature,
            resolve_active_dashboard_widgets,
        )

        ui_lang = "en" if str(lang or self._ui_lang()).lower().startswith("en") else "zh"
        h = max(1, min(168, int(hours or 24)))
        now = time.time()
        ws_nm_pre, active_w_pre = resolve_active_dashboard_widgets(
            self.config.data, dashboard_widgets, workspace_name
        )
        layout_sig = compute_layout_signature(active_w_pre)
        cache_key = (h, layout_sig, ui_lang)
        cached = self._brief_cache.get(cache_key)
        if not force and cached and (now - cached[0]) < 900:
            return cached[1]
        res = self.store.query_items(hours=h, limit=80, canonical_only=True)
        items = res.get("items") or []
        effective_hours = h
        if not items:
            res = self.store.query_items(hours=0, limit=80, canonical_only=True)
            items = res.get("items") or []
            effective_hours = 0
        if not items:
            msg = (
                "No ingested news items in the recent window. Please import RSS feeds and fetch."
                if ui_lang == "en"
                else "近段时间暂无已入库新闻，请先导入 RSS 源并抓取。"
            )
            return {"ok": True, "brief": msg, "generated_at": int(now)}
        ents = self.store.list_entities(hours=effective_hours or 168, limit=12)
        ch = prov_mod.resolve(self.config.data)
        if not (ch and ch.get("api_key")):
            ch = resolve_news_llm(self.config.data)
        if not ch:
            if ui_lang == "en":
                lines = [f"### Last {h}H Wire Digest (No LLM configured — high-priority rule summary)"]
                for it in items[:8]:
                    ttl = it.get("title_en") or it.get("title_orig") or it.get("title_zh")
                    lines.append(f"- [{it['lang'].upper()}] **{ttl}** ({it['feed_name']})")
            else:
                lines = [f"### 近 {h} 小时快讯摘要（未配置大模型，展示高优规则汇总）"]
                for it in items[:8]:
                    lines.append(f"- [{it['lang'].upper()}] **{it.get('title_zh') or it.get('title_orig')}** ({it['feed_name']})")
            out = {
                "ok": True,
                "brief": "\n".join(lines),
                "generated_at": int(now),
                "workspace_name": ws_nm_pre,
                "included_modules": [],
                "layout_sig": layout_sig,
                "base_included": True,
                "lang": ui_lang,
            }
            self._brief_cache[cache_key] = (now, out)
            return out

        # Filter out low-signal sports/lifestyle/trivia noise & balance languages (prevent RU wire flooding)
        _NOISE_RE = re.compile(
            r"(足球|网球|滑雪|拳击|冬奥|世界杯|主教练|运动员|美食|文旅|博物馆|农民画|地震|备降|演唱会|电影|游戏|黑五|木星|月亮|匹克球|咖啡香|体育馆|艺术歌曲|新书研讨)",
            re.IGNORECASE,
        )
        high_signal = [
            x for x in items
            if not _NOISE_RE.search(f"{x.get('title_zh') or ''} {x.get('title_orig') or ''}")
            and (int(x.get("impact") or 0) >= 3 or int(x.get("cluster_count") or 1) >= 2 or x.get("category") in ("宏观金融", "央行政策", "大宗能源", "航运物流", "产业科技", "国际地缘"))
        ]
        pool = high_signal if len(high_signal) >= 8 else items
        pool_sorted = sorted(
            pool,
            key=lambda r: (
                int(r.get("impact") or 0),
                int(r.get("cluster_count") or 1),
                1 if r.get("category") in ("宏观金融", "央行政策", "大宗能源", "航运物流") else 0,
                int(r.get("published_at") or 0),
            ),
            reverse=True,
        )
        top_items: list[dict] = []
        ru_cnt = 0
        for x in pool_sorted:
            if x.get("lang") == "ru":
                if ru_cnt >= 4:
                    continue
                ru_cnt += 1
            top_items.append(x)
            if len(top_items) >= 14:
                break

        news_lines = []
        for x in top_items:
            if ui_lang == "en":
                ttl = (x.get("title_en") or x.get("title_orig") or x.get("title_zh") or "").strip()
                sm = self._compact_summary(ttl, x.get("summary_en") or x.get("summary_orig") or x.get("summary_zh") or "", max_len=120)
            else:
                ttl = (x.get("title_zh") or x.get("title_orig") or "").strip()
                sm = self._compact_summary(ttl, x.get("summary_zh") or x.get("summary_orig") or "", max_len=120)
            cc = int(x.get("cluster_count") or 1)
            meta = f"[{x['lang'].upper()}|imp={x.get('impact',2)}|x{cc}|{x.get('sentiment','n')}|{x.get('feed_name','')}]"
            news_lines.append(f"{meta} {ttl}" + (f" — {sm}" if sm else ""))
        if ui_lang == "en":
            ent_line = ", ".join(
                f"{e.get('canonical_name_en') or e['canonical_name']}({e['entity_type']},{e['mentions']}x,sent {float(e.get('net_sentiment') or 0):+.2f})"
                for e in ents[:10]
            )
        else:
            ent_line = "、".join(
                f"{e['canonical_name']}({e['entity_type']},{e['mentions']}次,情绪{float(e.get('net_sentiment') or 0):+.2f})"
                for e in ents[:10]
            )

        # 24h importance-weighted sentiment baseline
        sent_line = ""
        try:
            st = self.store.status_summary()
            nt = float(st.get("net_tone") or 0.0)
            sc = max(0, min(100, round(50 + nt * 50)))
            if ui_lang == "en":
                lbl = "Bullish" if sc >= 60 else ("Bearish" if sc <= 40 else "Neutral")
                sent_line = f"[Baseline · 24H News Sentiment] {sc}/100 ({lbl}, weighted net tone {nt:+.2f}, {st.get('net_tone_samples', 0)} items)"
            else:
                lbl = "偏多" if sc >= 60 else ("偏空" if sc <= 40 else "中性")
                sent_line = f"【基础·24H新闻情绪指数】{sc}/100 ({lbl}, 加权净情绪 {nt:+.2f}, 有效样本 {st.get('net_tone_samples', 0)} 条)"
        except Exception:
            pass

        # Dynamic dashboard-aware context (baseline + exact active workspace modules!)
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(self.store.db_path))) if hasattr(self.store, "db_path") else "."
        ctx = build_dashboard_context(
            market_mgr=market_mgr,
            news_store=self.store,
            cfg_data=self.config.data,
            passed_widgets=dashboard_widgets,
            workspace_name=workspace_name,
            force=force,
            base_dir=base_dir,
        )
        baseline_sections = ctx.get("baseline_sections") or []
        dashboard_sections = ctx.get("dashboard_sections") or []
        included_modules = ctx.get("included_modules") or []
        ws_name_out = ctx.get("workspace_name") or ws_nm_pre

        word_budget = "450~620" if len(included_modules) >= 5 else "400~520"
        out_spec = (
            "strictly in concise English (~320-480 words)"
            if ui_lang == "en"
            else f"strictly in concise Simplified Chinese (<={word_budget} chars)"
        )
        sys_prompt = (
            f"Chief Cross-Asset Desk Strategist authoring an institutional Golden Note for workspace '{ws_name_out}'. "
            "Input combines Baseline (core markets, watchlist movers, 24H weighted sentiment, high-impact wire) and Active Dashboard Modules (all enabled analytics & live charts).\n"
            f"Synthesize all signals {out_spec}, Markdown bullets, zero fluff:\n"
            "1. **Tape & Regime** (<=2 lines: define current regime using actual returns, sentiment, and risk/macro signals)\n"
            "2. **Drivers & Expectation Gap** (2-3 genuinely priceable catalysts cross-checked against live tape/flows/odds/custom modules; note priced-in vs. mispriced; ignore non-priceable noise)\n"
            "3. **Watchlist & Dashboard Focus** (top watchlist movers plus resonances/divergences across the user's active modules)\n"
            "4. **Next 24H Triggers** (explicit events or data thresholds that would shift pricing)"
        )
        parts = []
        if baseline_sections:
            parts.append("\n".join(baseline_sections))
        if sent_line:
            parts.append(sent_line)
        if dashboard_sections:
            parts.append("[Active Dashboard Modules]\n" + "\n".join(dashboard_sections))
        parts.append("[Baseline · High-Impact Deduplicated Wire]\n" + "\n".join(news_lines))
        if ent_line:
            parts.append(f"[Baseline · Trending Entities] {ent_line}")
        user_txt = "\n\n".join(parts)
        brief_md = _call_llm(
            ch, sys_prompt, user_txt, timeout=50.0,
            usage_db=self.store.db_path, usage_source="golden_note",
        )
        out = {
            "ok": True,
            "brief": brief_md,
            "generated_at": int(now),
            "workspace_name": ws_name_out,
            "included_modules": included_modules,
            "layout_sig": ctx.get("layout_sig") or layout_sig,
            "base_included": True,
        }
        self._brief_cache[cache_key] = (now, out)
        return out

    def status(self) -> dict:
        s = self.store.status_summary()
        emb_ch = embed_mod.resolve(self.config.data) or {}
        rr_ch = embed_mod.resolve_rerank(self.config.data) or {}
        s.update({
            "enabled": bool(self.config.data.get("news_enabled")),
            "fetching": self.fetching,
            "translating": self.translating,
            "embedding": self.embedding,
            "last_fetch_at": self.last_fetch_at,
            "last_fetch_stats": self.last_fetch_stats,
            "last_error": self.last_error,
            "engine": {
                "vec_backend": self.vec_index.backend,
                "vec_docs": len(self.vec_index),
                "entity_vecs": len(self.entity_vec_index),
                "fts_backend": "tantivy-rust" if self.fts_index.available else "sqlite-like",
                "fts_docs": self.fts_index.num_docs(),
                "simhash_window_docs": len(self.store.sim_index),
                "embed_mode": "cloud",
                "embed_model": emb_ch.get("model") or "",
                "embed_provider": emb_ch.get("name") or emb_ch.get("id") or "",
                "rerank_model": rr_ch.get("model") or "",
                "rerank_provider": rr_ch.get("name") or rr_ch.get("id") or "",
            },
        })
        return s


if __name__ == "__main__":
    import argparse
    import config as cfg_mod

    ap = argparse.ArgumentParser(description="O2 News Engine CLI (reindex / benchmark / status)")
    ap.add_argument("--db", default=os.path.join("data", "news.sqlite"))
    ap.add_argument("--cfg", default="config.json")
    ap.add_argument("--reindex", action="store_true", help="Run full L1+L2 cross-lingual dedup & rebuild USearch + Tantivy")
    ap.add_argument("--search", default="", help="Test hybrid+rerank semantic search")
    args = ap.parse_args()

    cfg = cfg_mod.Config(args.cfg)
    mgr = NewsManager(args.db, cfg)
    if args.reindex:
        print(json.dumps(mgr.rebuild_and_dedup_all(), ensure_ascii=False, indent=2))
    if args.search:
        t0 = time.time()
        res = mgr.semantic_search(args.search, limit=8)
        ms = round((time.time() - t0) * 1000, 1)
        print(f"Search [{res.get('mode')}] in {ms} ms, hits={len(res.get('items') or [])}:")
        for idx, it in enumerate(res.get("items") or [], 1):
            print(f"  {idx}. [{it['lang']}|score={it.get('score')}|clst={it.get('cluster_count',1)}] {it.get('title_zh') or it.get('title_orig')} ({it['feed_name']})")
    if not args.reindex and not args.search:
        print(json.dumps(mgr.status(), ensure_ascii=False, indent=2))
