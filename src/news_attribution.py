"""Next-gen News-to-Security Attribution & Dual-Track Sentiment Engine for O2.

Implements:
1. Standard 35 orthogonal financial/industry/macro topic taxonomy (STANDARD_TOPICS)
   with zero-latency bilingual rule classifier + LLM L1 normalization.
2. Security Profile builder (asset class, market, topics, index/ETF constituents,
   causal factor exposures, cleaned direct aliases) — covers major indices/ETFs
   (including STAR 50 / 科创50, CSI 500/1000, sector ETFs) plus automatic
   name-based topic derivation for any unseen symbol.
3. Directed Signed Causal Graph (factor -> sector/symbol with polarity sign & beta)
   that automatically flips sentiment polarity for negatively exposed sectors
   (e.g. oil shock -> +OIL, -AIRLINES).
4. Four-layer concentric attribution (L0 Direct -> L1 Constituent -> L2 Topic ->
   L3 Macro/Causal) + Anomaly Move-Driven fallback + Feed/Event IC self-calibration.
5. Non-blocking On-Demand Ticker Wire (Eastmoney A/HK ticker flashes + Yahoo Finance
   US/ETF RSS) with per-symbol cooldown and terminal_bus update notification.
"""
from __future__ import annotations

import datetime
import email.utils
import hashlib
import json
import math
import re
import threading
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from typing import Any

# ---------------------------------------------------------------------------
# 1. Standard 35 Orthogonal Financial / Industry / Macro Topic Codes
# ---------------------------------------------------------------------------

STANDARD_TOPICS: tuple[str, ...] = (
    # Macro & Monetary (6)
    "CN_MACRO",
    "CN_MONETARY",
    "US_MACRO",
    "US_FED",
    "EU_MACRO",
    "JP_MACRO",
    # Broad Equity, Rates & FX (6)
    "CN_EQ",
    "HK_EQ",
    "US_EQ",
    "EU_JP_EQ",
    "RATES_BOND",
    "FX_CURRENCY",
    # Technology & Growth (7)
    "SEMICONDUCTOR",
    "AI_COMPUTE",
    "CN_STAR_TECH",
    "CLOUD_SOFTWARE",
    "CONSUMER_ELECTRONICS",
    "INTERNET_PLATFORM",
    "ROBOTICS_AUTO",
    # New Energy & Industrials (5)
    "EV_BATTERY",
    "SOLAR_WIND",
    "DEFENSE_AERO",
    "SHIPPING_LOGISTICS",
    "INFRA_MANUFACTURING",
    # Commodities & Resources (4)
    "OIL_GAS",
    "GOLD_PRECIOUS",
    "INDUSTRIAL_METALS",
    "COAL_CHEMICAL",
    # Financials & Property (3)
    "BANK_INSURANCE",
    "BROKER_FINTECH",
    "REAL_ESTATE",
    # Healthcare, Consumer, Crypto & Geopolitics (4)
    "PHARMA_BIOTECH",
    "CONSUMER_RETAIL",
    "CRYPTO_WEB3",
    "GEOPOLITICS_TRADE",
)

STANDARD_TOPIC_SET = frozenset(STANDARD_TOPICS)

TOPIC_LABELS_ZH: dict[str, str] = {
    "CN_MACRO": "中国宏观",
    "CN_MONETARY": "中国货币",
    "US_MACRO": "美国宏观",
    "US_FED": "美联储",
    "EU_MACRO": "欧洲宏观",
    "JP_MACRO": "日本宏观",
    "CN_EQ": "A股大盘",
    "HK_EQ": "港股",
    "US_EQ": "美股",
    "EU_JP_EQ": "欧日股市",
    "RATES_BOND": "利率债市",
    "FX_CURRENCY": "外汇汇率",
    "SEMICONDUCTOR": "半导体",
    "AI_COMPUTE": "AI算力",
    "CN_STAR_TECH": "科创硬科技",
    "CLOUD_SOFTWARE": "云与软件",
    "CONSUMER_ELECTRONICS": "消费电子",
    "INTERNET_PLATFORM": "互联网平台",
    "ROBOTICS_AUTO": "机器人智驾",
    "EV_BATTERY": "新能源车电",
    "SOLAR_WIND": "光伏风电",
    "DEFENSE_AERO": "军工航空",
    "SHIPPING_LOGISTICS": "航运物流",
    "INFRA_MANUFACTURING": "高端制造",
    "OIL_GAS": "原油燃气",
    "GOLD_PRECIOUS": "黄金贵金属",
    "INDUSTRIAL_METALS": "有色金属",
    "COAL_CHEMICAL": "煤炭化工",
    "BANK_INSURANCE": "银行保险",
    "BROKER_FINTECH": "券商金融",
    "REAL_ESTATE": "房地产",
    "PHARMA_BIOTECH": "医药生物",
    "CONSUMER_RETAIL": "消费白酒",
    "CRYPTO_WEB3": "加密资产",
    "GEOPOLITICS_TRADE": "地缘关税",
}

TOPIC_LABELS_EN: dict[str, str] = {
    "CN_MACRO": "CN Macro",
    "CN_MONETARY": "CN Monetary",
    "US_MACRO": "US Macro",
    "US_FED": "Fed Policy",
    "EU_MACRO": "EU Macro",
    "JP_MACRO": "JP Macro",
    "CN_EQ": "China A-Share",
    "HK_EQ": "HK Equity",
    "US_EQ": "US Equity",
    "EU_JP_EQ": "EU/JP Equity",
    "RATES_BOND": "Rates & Bonds",
    "FX_CURRENCY": "FX",
    "SEMICONDUCTOR": "Semis",
    "AI_COMPUTE": "AI Compute",
    "CN_STAR_TECH": "STAR Tech",
    "CLOUD_SOFTWARE": "Cloud/SaaS",
    "CONSUMER_ELECTRONICS": "Consumer Elec",
    "INTERNET_PLATFORM": "Internet",
    "ROBOTICS_AUTO": "Robotics/Auto",
    "EV_BATTERY": "EV & Battery",
    "SOLAR_WIND": "Solar & Wind",
    "DEFENSE_AERO": "Defense/Aero",
    "SHIPPING_LOGISTICS": "Shipping",
    "INFRA_MANUFACTURING": "Industrials",
    "OIL_GAS": "Oil & Gas",
    "GOLD_PRECIOUS": "Gold/Precious",
    "INDUSTRIAL_METALS": "Base Metals",
    "COAL_CHEMICAL": "Coal/Chem",
    "BANK_INSURANCE": "Banks/Ins",
    "BROKER_FINTECH": "Brokers",
    "REAL_ESTATE": "Property",
    "PHARMA_BIOTECH": "Pharma",
    "CONSUMER_RETAIL": "Consumer",
    "CRYPTO_WEB3": "Crypto",
    "GEOPOLITICS_TRADE": "Geopolitics",
}

_TOPIC_KEYWORDS: dict[str, tuple[str, ...]] = {
    "CN_MACRO": ("中国GDP", "统计局", "PMI", "社融", "财政部", "发改委", "两会", "政治局", "国常会", "特别国债", "化债", "中国经济", "China GDP", "NBS"),
    "CN_MONETARY": ("央行", "人行", "降准", "降息", "LPR", "MLF", "逆回购", "流动性", "PBOC", "货币政策"),
    "US_MACRO": ("非农", "美国CPI", "核心PCE", "美国GDP", "初请失业金", "零售销售", "ISM", "nonfarm", "US CPI", "PCE", "US payrolls"),
    "US_FED": ("美联储", "鲍威尔", "FOMC", "联邦基金利率", "点阵图", "缩表", "Federal Reserve", "Powell", "Fed rate"),
    "EU_MACRO": ("欧洲央行", "欧元区", "拉加德", "ECB", "Eurozone", "德国经济", "英国央行", "BOE"),
    "JP_MACRO": ("日本央行", "植田和男", "日银", "BOJ", "Bank of Japan", "春斗", "日本CPI"),
    "CN_EQ": ("A股", "沪指", "上证", "深成指", "沪深300", "创业板", "证监会", "北向资金", "成交额", "IPO", "分红", "回购"),
    "HK_EQ": ("港股", "恒生", "恒指", "恒生科技", "南向资金", "港交所", "Hang Seng", "HKEX"),
    "US_EQ": ("美股", "标普", "纳指", "纳斯达克", "道指", "华尔街", "S&P 500", "Nasdaq", "Dow Jones", "Wall Street"),
    "EU_JP_EQ": ("日经", "日股", "欧股", "DAX", "富时", "Nikkei", "FTSE", "STOXX"),
    "RATES_BOND": ("美债", "国债", "收益率", "债市", "长债", "信用债", "Treasury", "bond yield", "10-year"),
    "FX_CURRENCY": ("汇率", "人民币", "离岸人民币", "美元指数", "日元", "欧元", "英镑", "中间价", "DXY", "USDCNH", "USDJPY", "forex"),
    "SEMICONDUCTOR": ("半导体", "芯片", "晶圆", "光刻机", "封装", "存储芯片", "HBM", "DRAM", "NAND", "中芯国际", "台积电", "阿斯麦", "寒武纪", "海光信息", "澜起科技", "中微公司", "北方华创", "semiconductor", "chipmaker", "TSMC", "ASML", "foundry", "wafer"),
    "AI_COMPUTE": ("人工智能", "大模型", "算力", "GPU", "数据中心", "光模块", "CPO", "液冷", "英伟达", "OpenAI", "DeepSeek", "Claude", "Gemini", "AI芯片", "智算", "NVIDIA", "NVDA", "AI compute", "data center", "LLM"),
    "CN_STAR_TECH": ("科创板", "科创50", "硬科技", "国产替代", "自主可控", "专精特新", "信创", "新质生产力", "芯片国产", "STAR Market", "STAR 50"),
    "CLOUD_SOFTWARE": ("云计算", "SaaS", "软件", "数据库", "操作系统", "鸿蒙", "网络安全", "微软", "金山办公", "Oracle", "Microsoft", "Salesforce", "cloud"),
    "CONSUMER_ELECTRONICS": ("消费电子", "苹果", "iPhone", "华为手机", "折叠屏", "果链", "AR/VR", "AI手机", "PC出货", "Apple", "AAPL", "smartphone", "Foxconn"),
    "INTERNET_PLATFORM": ("互联网", "电商", "游戏版号", "腾讯", "阿里", "美团", "拼多多", "京东", "字节", "百度", "快手", "Tencent", "Alibaba", "Meituan", "Meta", "Google", "Amazon"),
    "ROBOTICS_AUTO": ("人形机器人", "机器人", "具身智能", "自动驾驶", "智能驾驶", "智驾", "Robotaxi", "激光雷达", "低空经济", "特斯拉", "Tesla", "humanoid", "robotics", "autonomous"),
    "EV_BATTERY": ("新能源车", "电动车", "动力电池", "锂电", "固态电池", "碳酸锂", "宁德时代", "比亚迪", "蔚来", "小鹏", "理想", "EV sales", "BYD", "CATL", "lithium", "battery"),
    "SOLAR_WIND": ("光伏", "风电", "储能", "逆变器", "多晶硅", "硅片", "特高压", "绿电", "核电", "solar", "wind power", "renewable"),
    "DEFENSE_AERO": ("军工", "国防", "航天", "商业航天", "卫星", "无人机", "航空发动机", "航母", "军费", "大飞机", "波音", "空客", "defense", "aerospace", "Boeing", "Lockheed"),
    "SHIPPING_LOGISTICS": ("航运", "集运", "油运", "VLCC", "运价", "红海", "霍尔木兹", "苏伊士", "巴拿马运河", "港口", "航空", "民航", "freight", "shipping", "Red Sea", "Hormuz", "tanker", "airline"),
    "INFRA_MANUFACTURING": ("工程机械", "高端制造", "工业母机", "基建", "轨交", "电网", "设备更新", "重工", "manufacturing", "machinery", "Caterpillar"),
    "OIL_GAS": ("原油", "油价", "OPEC", "WTI", "布伦特", "天然气", "LNG", "EIA库存", "油气", "炼化", "crude oil", "Brent", "OPEC+", "natural gas"),
    "GOLD_PRECIOUS": ("黄金", "金价", "白银", "央行购金", "避险", "现货黄金", "COMEX", "gold price", "bullion", "silver", "precious metal"),
    "INDUSTRIAL_METALS": ("铜价", "沪铜", "LME铜", "铝", "稀土", "锡", "钨", "铁矿石", "矿业", "紫金矿业", "copper", "aluminum", "iron ore", "rare earth"),
    "COAL_CHEMICAL": ("煤炭", "动力煤", "焦煤", "化工", "MDI", "化肥", "炼化", "煤化工", "coal", "chemical", "petrochemical"),
    "BANK_INSURANCE": ("银行", "净息差", "存款利率", "保险", "险资", "不良率", "国有大行", "高股息", "红利", "bank earnings", "JPMorgan", "insurance"),
    "BROKER_FINTECH": ("券商", "证券", "并购重组", "两融", "金融科技", "互金", "公募", "私募", "brokerage", "investment bank", "fintech"),
    "REAL_ESTATE": ("房地产", "楼市", "房贷", "二手房", "土拍", "城中村", "保交楼", "物业", "real estate", "housing", "property"),
    "PHARMA_BIOTECH": ("医药", "创新药", "CXO", "医保", "集采", "FDA", "临床试验", "医疗器械", "GLP-1", "减肥药", "biotech", "pharma", "drug approval"),
    "CONSUMER_RETAIL": ("消费", "白酒", "茅台", "食品饮料", "餐饮", "旅游", "免税", "家电", "以旧换新", "零售", "retail sales", "consumer", "liquor"),
    "CRYPTO_WEB3": ("比特币", "以太坊", "加密", "虚拟货币", "稳定币", "币安", "Coinbase", "SEC加密", "Bitcoin", "BTC", "Ethereum", "Solana", "crypto"),
    "GEOPOLITICS_TRADE": ("关税", "贸易战", "制裁", "出口管制", "实体清单", "地缘", "战争", "停火", "冲突", "中东", "俄乌", "台海", "tariff", "sanction", "export control", "geopolitical"),
}

_ASCII_WORD_RE_CACHE: dict[str, re.Pattern] = {}


def _kw_in_text(kw: str, text_lower: str) -> bool:
    k = kw.lower().strip()
    if not k:
        return False
    if k.isascii():
        pat = _ASCII_WORD_RE_CACHE.get(k)
        if pat is None:
            pat = re.compile(r"(?<![a-z0-9])" + re.escape(k) + r"(?![a-z0-9])")
            _ASCII_WORD_RE_CACHE[k] = pat
        return bool(pat.search(text_lower))
    return k in text_lower


def normalize_topics(raw: Any, fallback_text: str = "") -> list[str]:
    """Validate LLM-supplied topic codes and supplement with rule classifier."""
    out: list[str] = []
    if isinstance(raw, list):
        for t in raw:
            code = str(t or "").strip().upper()
            if code in STANDARD_TOPIC_SET and code not in out:
                out.append(code)
    elif isinstance(raw, str) and raw.strip():
        try:
            parsed = json.loads(raw)
            if isinstance(parsed, list):
                for t in parsed:
                    code = str(t or "").strip().upper()
                    if code in STANDARD_TOPIC_SET and code not in out:
                        out.append(code)
        except Exception:
            for part in re.split(r"[,;\s]+", raw):
                code = part.strip().upper()
                if code in STANDARD_TOPIC_SET and code not in out:
                    out.append(code)
    if fallback_text and len(out) < 3:
        for code in classify_topics(fallback_text, max_topics=4):
            if code not in out:
                out.append(code)
            if len(out) >= 4:
                break
    return out[:4]


def classify_topics(text: str, max_topics: int = 4) -> list[str]:
    """Zero-latency deterministic topic classifier mapping bilingual text -> STANDARD_TOPICS."""
    s = str(text or "").strip().lower()
    if not s:
        return []
    scored: list[tuple[int, str]] = []
    for code, kws in _TOPIC_KEYWORDS.items():
        hits = 0
        for kw in kws:
            if _kw_in_text(kw, s):
                hits += 1
        if hits > 0:
            scored.append((hits, code))
    if not scored:
        return []
    scored.sort(key=lambda x: x[0], reverse=True)
    return [code for _, code in scored[:max_topics]]


# ---------------------------------------------------------------------------
# 2. Directed Signed Causal Graph (Macro/Industry Factor -> Topic/Sector Polarity)
# ---------------------------------------------------------------------------

# Each causal factor has:
# - label_zh / label_en
# - triggers: (pattern_list_positive, pattern_list_negative)
# - effects: { topic_or_tag: signed_beta }  (+1 = same direction as factor, -1 = inverted!)
CAUSAL_FACTORS: dict[str, dict[str, Any]] = {
    "OIL_SHOCK": {
        "label_zh": "油价冲击",
        "label_en": "Oil Shock",
        "pos_kws": ("油价大涨", "原油飙升", "OPEC减产", "霍尔木兹海峡", "油气供应中断", "油轮遇袭", "oil surges", "oil jumps", "OPEC cuts", "Strait of Hormuz"),
        "neg_kws": ("油价暴跌", "原油大跌", "OPEC增产", "原油库存大增", "oil plunges", "oil tumbles", "OPEC hikes output"),
        "effects": {
            "OIL_GAS": 0.90,
            "SHIPPING_LOGISTICS": 0.65,
            "COAL_CHEMICAL": 0.55,
            "AIRLINES": -0.80,
            "EV_BATTERY": 0.35,
        },
    },
    "US_RATE_TIGHTENING": {
        "label_zh": "美债利率",
        "label_en": "US Rates",
        "pos_kws": ("美联储鹰派", "推迟降息", "美联储加息", "美通胀反弹", "美债收益率飙升", "Fed hawkish", "Fed rate hike", "higher for longer", "Treasury yields surge", "hotter US CPI"),
        "neg_kws": ("美联储降息", "美联储鸽派", "美通胀降温", "降息预期升温", "美债收益率大跌", "Fed rate cut", "Fed dovish", "cooling US CPI", "Treasury yields fall"),
        "effects": {
            "FX_USD": 0.85,
            "GOLD_PRECIOUS": -0.78,
            "RATES_BOND": -0.85,
            "US_EQ": -0.58,
            "HK_EQ": -0.62,
            "CRYPTO_WEB3": -0.55,
        },
    },
    "CN_STIMULUS": {
        "label_zh": "国内宽松",
        "label_en": "CN Stimulus",
        "pos_kws": ("央行降准", "央行降息", "LPR下调", "财政刺激", "特别国债", "以旧换新", "政治局会议", "PBOC cuts", "China stimulus", "RRR cut"),
        "neg_kws": ("社融低于预期", "信贷收缩", "China credit miss"),
        "effects": {
            "CN_EQ": 0.88,
            "CN_STAR_TECH": 0.80,
            "HK_EQ": 0.78,
            "BROKER_FINTECH": 0.85,
            "REAL_ESTATE": 0.72,
            "CONSUMER_RETAIL": 0.65,
            "INDUSTRIAL_METALS": 0.55,
        },
    },
    "AI_CAPEX": {
        "label_zh": "AI算力周期",
        "label_en": "AI Capex",
        "pos_kws": ("资本开支上调", "算力需求爆发", "GPU供不应求", "智算中心", "AI capex", "AI demand surges", "Blackwell", "data center boom"),
        "neg_kws": ("AI资本开支放缓", "算力过剩", "AI砍单", "AI泡沫", "AI capex cut"),
        "effects": {
            "AI_COMPUTE": 0.92,
            "SEMICONDUCTOR": 0.82,
            "CN_STAR_TECH": 0.75,
            "CLOUD_SOFTWARE": 0.65,
        },
    },
    "CHIP_RESTRICTIONS": {
        "label_zh": "芯片管制",
        "label_en": "Chip Curbs",
        "pos_kws": ("芯片出口管制", "芯片禁令", "半导体出口管制", "光刻机限制", "chip export controls", "chip ban", "semiconductor curbs"),
        "neg_kws": ("放宽芯片出口", "恢复芯片供货", "ease chip curbs", "chip export license"),
        "effects": {
            "CN_STAR_TECH": 0.55,  # Domestic substitution catalyst in China STAR tech
            "SEMICONDUCTOR": -0.55,  # Global chip supply-chain drag
        },
    },
    "GEO_RISK": {
        "label_zh": "地缘避险",
        "label_en": "Geo Risk",
        "pos_kws": ("发动空袭", "导弹袭击", "军事冲突升级", "封锁霍尔木兹", "全面制裁", "airstrike", "missile strike", "war escalates", "Strait blockade"),
        "neg_kws": ("达成停火", "停火协议", "和平谈判突破", "ceasefire deal", "peace agreement", "truce reached"),
        "effects": {
            "GOLD_PRECIOUS": 0.85,
            "OIL_GAS": 0.78,
            "DEFENSE_AERO": 0.75,
            "SHIPPING_LOGISTICS": 0.68,
            "AIRLINES": -0.70,
        },
    },
}


def detect_causal_factors(text: str) -> list[tuple[str, int]]:
    """Detect triggered causal factors and their direction (+1 or -1) from news text."""
    s = str(text or "").strip().lower()
    if not s:
        return []
    hits: list[tuple[str, int]] = []
    for fid, spec in CAUSAL_FACTORS.items():
        pos_hit = any(_kw_in_text(k, s) for k in spec["pos_kws"])
        neg_hit = any(_kw_in_text(k, s) for k in spec["neg_kws"])
        if pos_hit and not neg_hit:
            hits.append((fid, 1))
        elif neg_hit and not pos_hit:
            hits.append((fid, -1))
    return hits


# ---------------------------------------------------------------------------
# 3. Security Profile Builder (Indices, ETFs, Constituents, Auto Theme Inference)
# ---------------------------------------------------------------------------

# Explicit rich profiles for major indices, ETFs, commodities, FX, and crypto
_EXPLICIT_PROFILES: dict[str, dict[str, Any]] = {
    # China A-Share Broad & Tech Indices / ETFs
    "1.000001": {"asset_class": "index", "market": "CN", "topics": ["CN_EQ", "CN_MACRO", "CN_MONETARY"], "constituents": ["贵州茅台", "工商银行", "中国石油", "中国平安", "招商银行"]},
    "0.399001": {"asset_class": "index", "market": "CN", "topics": ["CN_EQ", "CN_MACRO", "EV_BATTERY", "SEMICONDUCTOR"], "constituents": ["宁德时代", "比亚迪", "美的集团", "立讯精密", "五粮液"]},
    "0.399300": {"asset_class": "index", "market": "CN", "topics": ["CN_EQ", "CN_MACRO", "CN_MONETARY"], "constituents": ["贵州茅台", "宁德时代", "中国平安", "招商银行", "比亚迪", "紫金矿业"]},
    "1.510300": {"asset_class": "etf", "market": "CN", "topics": ["CN_EQ", "CN_MACRO", "CN_MONETARY"], "constituents": ["贵州茅台", "宁德时代", "中国平安", "招商银行", "比亚迪"]},
    "0.399006": {"asset_class": "index", "market": "CN", "topics": ["CN_EQ", "EV_BATTERY", "AI_COMPUTE", "PHARMA_BIOTECH"], "constituents": ["宁德时代", "东方财富", "中际旭创", "迈瑞医疗", "阳光电源", "新易盛"]},
    "1.159915": {"asset_class": "etf", "market": "CN", "topics": ["CN_EQ", "EV_BATTERY", "AI_COMPUTE", "PHARMA_BIOTECH"], "constituents": ["宁德时代", "东方财富", "中际旭创", "迈瑞医疗", "阳光电源"]},
    "0.159915": {"asset_class": "etf", "market": "CN", "topics": ["CN_EQ", "EV_BATTERY", "AI_COMPUTE", "PHARMA_BIOTECH"], "constituents": ["宁德时代", "东方财富", "中际旭创", "迈瑞医疗", "阳光电源"]},
    # STAR 50 (科创50 & 科创50ETF) — core tech/semiconductor/AI benchmark!
    "1.000688": {"asset_class": "index", "market": "CN", "topics": ["CN_STAR_TECH", "SEMICONDUCTOR", "AI_COMPUTE", "CN_EQ"], "constituents": ["中芯国际", "海光信息", "寒武纪", "金山办公", "中微公司", "澜起科技", "联影医疗", "传音控股", "沪硅产业", "晶科能源"]},
    "1.588000": {"asset_class": "etf", "market": "CN", "topics": ["CN_STAR_TECH", "SEMICONDUCTOR", "AI_COMPUTE", "CN_EQ"], "constituents": ["中芯国际", "海光信息", "寒武纪", "金山办公", "中微公司", "澜起科技", "联影医疗", "传音控股"]},
    "1.588080": {"asset_class": "etf", "market": "CN", "topics": ["CN_STAR_TECH", "SEMICONDUCTOR", "AI_COMPUTE", "CN_EQ"], "constituents": ["中芯国际", "海光信息", "寒武纪", "金山办公", "中微公司", "澜起科技"]},
    "1.000698": {"asset_class": "index", "market": "CN", "topics": ["CN_STAR_TECH", "SEMICONDUCTOR", "AI_COMPUTE", "PHARMA_BIOTECH"], "constituents": ["中芯国际", "海光信息", "寒武纪", "百济神州", "金山办公"]},
    "1.000905": {"asset_class": "index", "market": "CN", "topics": ["CN_EQ", "INFRA_MANUFACTURING", "SEMICONDUCTOR", "CN_MACRO"], "constituents": ["江淮汽车", "华工科技", "胜宏科技", "光启技术"]},
    "1.510500": {"asset_class": "etf", "market": "CN", "topics": ["CN_EQ", "INFRA_MANUFACTURING", "SEMICONDUCTOR", "CN_MACRO"], "constituents": ["江淮汽车", "华工科技", "胜宏科技"]},
    "1.000852": {"asset_class": "index", "market": "CN", "topics": ["CN_EQ", "CN_STAR_TECH", "ROBOTICS_AUTO", "AI_COMPUTE"], "constituents": ["欧菲光", "润和软件", "万丰奥威"]},
    "1.512100": {"asset_class": "etf", "market": "CN", "topics": ["CN_EQ", "CN_STAR_TECH", "ROBOTICS_AUTO", "AI_COMPUTE"], "constituents": ["欧菲光", "润和软件"]},
    "0.899050": {"asset_class": "index", "market": "CN", "topics": ["CN_EQ", "CN_STAR_TECH", "INFRA_MANUFACTURING"], "constituents": ["贝特瑞", "锦波生物", "连城数控"]},
    # Popular China Sector ETFs
    "1.512480": {"asset_class": "etf", "market": "CN", "topics": ["SEMICONDUCTOR", "CN_STAR_TECH", "AI_COMPUTE"], "constituents": ["中芯国际", "北方华创", "海光信息", "寒武纪", "韦尔股份", "中微公司", "澜起科技", "兆易创新"]},
    "0.159995": {"asset_class": "etf", "market": "CN", "topics": ["SEMICONDUCTOR", "CN_STAR_TECH", "AI_COMPUTE"], "constituents": ["中芯国际", "北方华创", "海光信息", "寒武纪", "韦尔股份", "中微公司"]},
    "0.159819": {"asset_class": "etf", "market": "CN", "topics": ["AI_COMPUTE", "CLOUD_SOFTWARE", "SEMICONDUCTOR"], "constituents": ["中际旭创", "新易盛", "寒武纪", "中科曙光", "科大讯飞", "金山办公"]},
    "1.515070": {"asset_class": "etf", "market": "CN", "topics": ["AI_COMPUTE", "ROBOTICS_AUTO", "SEMICONDUCTOR"], "constituents": ["寒武纪", "中际旭创", "新易盛", "科大讯飞", "中科曙光"]},
    "1.518880": {"asset_class": "etf", "market": "CN", "topics": ["GOLD_PRECIOUS", "US_FED", "GEOPOLITICS_TRADE"], "constituents": []},
    "1.511090": {"asset_class": "etf", "market": "CN", "topics": ["RATES_BOND", "CN_MONETARY", "CN_MACRO"], "constituents": []},
    "1.513130": {"asset_class": "etf", "market": "HK", "topics": ["HK_EQ", "INTERNET_PLATFORM", "AI_COMPUTE"], "constituents": ["腾讯", "阿里巴巴", "美团", "小米", "京东", "快手", "中芯国际"]},
    "1.513180": {"asset_class": "etf", "market": "HK", "topics": ["HK_EQ", "INTERNET_PLATFORM", "AI_COMPUTE"], "constituents": ["腾讯", "阿里巴巴", "美团", "小米", "京东", "快手", "中芯国际"]},
    # HK & Global Indices
    "100.hsi": {"asset_class": "index", "market": "HK", "topics": ["HK_EQ", "CN_MACRO", "INTERNET_PLATFORM"], "constituents": ["腾讯", "阿里巴巴", "美团", "汇丰", "友邦", "小米", "建设银行"]},
    "124.hstech": {"asset_class": "index", "market": "HK", "topics": ["HK_EQ", "INTERNET_PLATFORM", "AI_COMPUTE", "EV_BATTERY"], "constituents": ["腾讯", "阿里巴巴", "美团", "小米", "京东", "快手", "中芯国际", "理想汽车", "小鹏汽车"]},
    "100.spx": {"asset_class": "index", "market": "US", "topics": ["US_EQ", "US_FED", "US_MACRO"], "constituents": ["Apple", "Microsoft", "NVIDIA", "Amazon", "Meta", "Google", "Tesla"]},
    "100.ndx": {"asset_class": "index", "market": "US", "topics": ["US_EQ", "AI_COMPUTE", "SEMICONDUCTOR", "US_FED"], "constituents": ["NVIDIA", "Apple", "Microsoft", "Amazon", "Meta", "Broadcom", "Tesla", "Google"]},
    "100.djia": {"asset_class": "index", "market": "US", "topics": ["US_EQ", "US_FED", "US_MACRO"], "constituents": ["Microsoft", "Apple", "JPMorgan", "Goldman Sachs", "Boeing", "Caterpillar"]},
    "107.spy": {"asset_class": "etf", "market": "US", "topics": ["US_EQ", "US_FED", "US_MACRO"], "constituents": ["Apple", "Microsoft", "NVIDIA", "Amazon", "Meta"]},
    "105.qqq": {"asset_class": "etf", "market": "US", "topics": ["US_EQ", "AI_COMPUTE", "SEMICONDUCTOR", "US_FED"], "constituents": ["NVIDIA", "Apple", "Microsoft", "Amazon", "Meta", "Broadcom", "Tesla"]},
    "107.gld": {"asset_class": "etf", "market": "US", "topics": ["GOLD_PRECIOUS", "US_FED", "GEOPOLITICS_TRADE"], "constituents": []},
    "105.tlt": {"asset_class": "etf", "market": "US", "topics": ["RATES_BOND", "US_FED", "US_MACRO"], "constituents": []},
    "100.n225": {"asset_class": "index", "market": "JP", "topics": ["EU_JP_EQ", "JP_MACRO", "FX_CURRENCY"], "constituents": ["Toyota", "SoftBank", "Tokyo Electron", "Sony"]},
    "100.ftse": {"asset_class": "index", "market": "EU", "topics": ["EU_JP_EQ", "EU_MACRO"], "constituents": ["Shell", "AstraZeneca", "HSBC"]},
    "100.gdaxi": {"asset_class": "index", "market": "EU", "topics": ["EU_JP_EQ", "EU_MACRO"], "constituents": ["SAP", "Siemens", "ASML"]},
    # Commodities / FX / Crypto
    "101.gc00y": {"asset_class": "commodity", "market": "GLOBAL", "topics": ["GOLD_PRECIOUS", "US_FED", "GEOPOLITICS_TRADE"], "constituents": []},
    "101.si00y": {"asset_class": "commodity", "market": "GLOBAL", "topics": ["GOLD_PRECIOUS", "US_FED"], "constituents": []},
    "102.cl00y": {"asset_class": "commodity", "market": "GLOBAL", "topics": ["OIL_GAS", "GEOPOLITICS_TRADE"], "constituents": []},
    "112.b00y": {"asset_class": "commodity", "market": "GLOBAL", "topics": ["OIL_GAS", "GEOPOLITICS_TRADE"], "constituents": []},
    "101.hg00y": {"asset_class": "commodity", "market": "GLOBAL", "topics": ["INDUSTRIAL_METALS", "CN_MACRO"], "constituents": []},
    "102.ng00y": {"asset_class": "commodity", "market": "GLOBAL", "topics": ["OIL_GAS", "GEOPOLITICS_TRADE"], "constituents": []},
    "100.udi": {"asset_class": "fx", "market": "US", "topics": ["FX_CURRENCY", "US_FED", "US_MACRO"], "causal_tags": ["FX_USD"], "constituents": []},
    "133.usdcnh": {"asset_class": "fx", "market": "CN", "topics": ["FX_CURRENCY", "CN_MONETARY", "US_FED"], "causal_tags": ["FX_USD"], "constituents": []},
    "119.eurusd": {"asset_class": "fx", "market": "GLOBAL", "topics": ["FX_CURRENCY", "EU_MACRO", "US_FED"], "constituents": []},
    "119.usdjpy": {"asset_class": "fx", "market": "GLOBAL", "topics": ["FX_CURRENCY", "JP_MACRO", "US_FED"], "causal_tags": ["FX_USD"], "constituents": []},
    "119.gbpusd": {"asset_class": "fx", "market": "GLOBAL", "topics": ["FX_CURRENCY", "EU_MACRO", "US_FED"], "constituents": []},
    "cg.bitcoin": {"asset_class": "crypto", "market": "CRYPTO", "topics": ["CRYPTO_WEB3", "US_FED"], "constituents": []},
    "cg.ethereum": {"asset_class": "crypto", "market": "CRYPTO", "topics": ["CRYPTO_WEB3", "US_FED"], "constituents": []},
    "cg.solana": {"asset_class": "crypto", "market": "CRYPTO", "topics": ["CRYPTO_WEB3"], "constituents": []},
}

# Dynamic name-based inference rules: works for ANY unseen ETF, theme index, or sector stock!
_NAME_THEME_RULES: list[tuple[tuple[str, ...], list[str], list[str], list[str]]] = [
    # (name_triggers, topics, default_constituents_for_index_etf, extra_causal_tags)
    (("科创", "STAR"), ["CN_STAR_TECH", "SEMICONDUCTOR", "AI_COMPUTE"], ["中芯国际", "海光信息", "寒武纪", "金山办公", "中微公司", "澜起科技"], []),
    (("半导体", "芯片", "集成电路", "SOXX", "SMH", "Chip", "Semi"), ["SEMICONDUCTOR", "AI_COMPUTE", "CN_STAR_TECH"], ["中芯国际", "北方华创", "海光信息", "寒武纪", "中微公司", "NVIDIA", "TSMC"], []),
    (("人工智能", "算力", "AI", "光模块", "通信", "CPO", "大数据", "数据"), ["AI_COMPUTE", "SEMICONDUCTOR", "CLOUD_SOFTWARE"], ["中际旭创", "新易盛", "寒武纪", "中科曙光", "NVIDIA"], []),
    (("软件", "信创", "云计算", "SaaS", "计算机", "网安"), ["CLOUD_SOFTWARE", "AI_COMPUTE", "CN_STAR_TECH"], ["金山办公", "科大讯飞", "中科曙光"], []),
    (("机器人", "智驾", "自动驾驶", "汽车", "整车"), ["ROBOTICS_AUTO", "EV_BATTERY"], ["比亚迪", "赛力斯", "Tesla"], []),
    (("新能源", "锂电", "电池", "储能"), ["EV_BATTERY", "SOLAR_WIND"], ["宁德时代", "比亚迪", "阳光电源"], []),
    (("光伏", "风电", "绿电", "电力", "核电"), ["SOLAR_WIND", "INFRA_MANUFACTURING"], ["阳光电源", "隆基绿能", "长江电力"], []),
    (("医药", "创新药", "医疗", "生物", "中药", "CXO", "Health", "Biotech"), ["PHARMA_BIOTECH"], ["迈瑞医疗", "药明康德", "恒瑞医药", "百济神州"], []),
    (("军工", "国防", "航天", "卫星", "Defense"), ["DEFENSE_AERO", "GEOPOLITICS_TRADE"], ["中航沈飞", "航发动力", "中航光电"], []),
    (("航空", "机场", "民航", "国航", "东航", "南航", "春秋航空", "吉祥航空", "Airlines", "Delta", "United Airlines"), ["SHIPPING_LOGISTICS"], [], ["AIRLINES"]),
    (("航运", "油运", "海运", "港口", "物流", "中远海", "招商轮船", "Shipping"), ["SHIPPING_LOGISTICS", "OIL_GAS"], ["中远海控", "招商轮船"], []),
    (("黄金", "金矿", "贵金属", "白银", "Gold", "Silver"), ["GOLD_PRECIOUS", "US_FED", "GEOPOLITICS_TRADE"], ["紫金矿业", "山东黄金"], []),
    (("原油", "石油", "油气", "天然气", "中海油", "中石油", "中石化", "Oil", "Energy", "XLE"), ["OIL_GAS", "GEOPOLITICS_TRADE"], ["中国海油", "中国石油"], []),
    (("有色", "铜", "稀土", "矿业", "铝", "锂矿", "Metals"), ["INDUSTRIAL_METALS", "CN_MACRO"], ["紫金矿业", "洛阳钼业", "北方稀土"], []),
    (("煤炭", "化工", "煤化工", "Coal"), ["COAL_CHEMICAL", "OIL_GAS"], ["中国神华", "陕西煤业", "万华化学"], []),
    (("银行", "红利", "高股息", "保险", "Bank", "XLF"), ["BANK_INSURANCE", "CN_MONETARY"], ["招商银行", "工商银行", "中国平安"], []),
    (("券商", "证券", "金融科技", "互金"), ["BROKER_FINTECH", "CN_EQ"], ["中信证券", "东方财富", "华泰证券"], []),
    (("地产", "房产", "物业", "REIT"), ["REAL_ESTATE", "CN_MONETARY"], ["保利发展", "万科"], []),
    (("消费", "白酒", "酒", "食品", "旅游", "家电", "零售"), ["CONSUMER_RETAIL", "CN_MACRO"], ["贵州茅台", "五粮液", "美的集团"], []),
    (("恒生科技", "中概", "港股科技", "港股互联网", "KWEB", "HSTECH"), ["HK_EQ", "INTERNET_PLATFORM", "AI_COMPUTE"], ["腾讯", "阿里巴巴", "美团", "小米", "京东"], []),
    (("消费电子", "果链", "苹果", "电子"), ["CONSUMER_ELECTRONICS", "SEMICONDUCTOR"], ["立讯精密", "工业富联", "Apple"], []),
    (("国债", "债", "利率", "Treasury", "Bond"), ["RATES_BOND", "CN_MONETARY", "US_FED"], [], []),
    (("纳指", "纳斯达克", "QQQ", "Nasdaq"), ["US_EQ", "AI_COMPUTE", "SEMICONDUCTOR", "US_FED"], ["NVIDIA", "Apple", "Microsoft", "Amazon", "Meta"], []),
    (("标普", "SPY", "SPX", "美股"), ["US_EQ", "US_FED", "US_MACRO"], ["Apple", "Microsoft", "NVIDIA", "Amazon"], []),
    (("沪深300", "上证50", "A50", "中证A500"), ["CN_EQ", "CN_MACRO", "CN_MONETARY"], ["贵州茅台", "宁德时代", "中国平安", "招商银行"], []),
    (("中证500", "中证1000", "中证2000", "创业板", "北证50"), ["CN_EQ", "CN_STAR_TECH", "INFRA_MANUFACTURING"], ["宁德时代", "东方财富", "中际旭创"], []),
]

_INDEX_ETF_HINT_RE = re.compile(
    r"(ETF|指数|LOF|联接|50|100|300|500|1000|2000|指$|成指|综指|Index|Trust|Fund)",
    re.IGNORECASE,
)


def _infer_market(secid: str) -> str:
    s = str(secid or "").strip().lower()
    if s.startswith(("1.", "0.")):
        return "CN"
    if s.startswith(("116.", "124.", "100.hsi")):
        return "HK"
    if s.startswith(("105.", "106.", "107.", "100.spx", "100.ndx", "100.djia")):
        return "US"
    if s.startswith("cg."):
        return "CRYPTO"
    if s.startswith(("101.", "102.", "112.", "119.", "133.", "cbr.")):
        return "GLOBAL"
    return "GLOBAL"


def _is_index_or_etf(secid: str, name: str) -> str:
    s = str(secid or "").strip()
    nm = str(name or "").strip()
    if s.lower() in _EXPLICIT_PROFILES:
        return _EXPLICIT_PROFILES[s.lower()]["asset_class"]
    if s.startswith("1.000") or s.startswith("0.399") or s.startswith("0.899") or s.startswith("100.") or s.startswith("124."):
        return "index"
    if s.startswith(("1.51", "1.56", "1.58", "0.159")) or "etf" in nm.lower():
        return "etf"
    if _INDEX_ETF_HINT_RE.search(nm):
        return "etf" if "etf" in nm.lower() else "index"
    return "stock"


def _clean_direct_alias(name: str) -> str:
    """Clean a security name into a safe direct title-search alias for fallback matching."""
    nm = str(name or "").strip()
    nm = re.sub(r"^(?:ST|\*ST|N|C|XD|XR|DR)+", "", nm, flags=re.IGNORECASE).strip()
    nm = re.sub(r"[-—]?(?:A|B|H|U|W|SW|S)$", "", nm).strip()
    nm = re.sub(r"\s*(?:ETF|LOF|指数|股份|集团|控股|有限公司)$", "", nm, flags=re.IGNORECASE).strip()
    return nm


def build_security_profile(secid: str, name: str = "") -> dict[str, Any]:
    """Construct a structured security profile for ANY symbol (zero dead-ends)."""
    sid = str(secid or "").strip()
    sid_l = sid.lower()
    nm = str(name or "").strip()
    explicit = _EXPLICIT_PROFILES.get(sid_l)

    if explicit:
        asset_class = explicit["asset_class"]
        market = explicit["market"]
        topics = list(explicit.get("topics") or [])
        constituents = list(explicit.get("constituents") or [])
        causal_tags = list(explicit.get("causal_tags") or [])
    else:
        asset_class = _is_index_or_etf(sid, nm)
        market = _infer_market(sid)
        topics = []
        constituents = []
        causal_tags = []

    # Always run dynamic name-based theme inference to catch any unseen ETF / index / sector stock
    nm_l = nm.lower()
    if nm_l:
        for triggers, t_codes, def_const, c_tags in _NAME_THEME_RULES:
            if any(tr.lower() in nm_l for tr in triggers):
                for tc in t_codes:
                    if tc not in topics:
                        topics.append(tc)
                if asset_class in ("index", "etf") and not constituents:
                    constituents.extend(def_const)
                for ct in c_tags:
                    if ct not in causal_tags:
                        causal_tags.append(ct)

    # Guarantee broad market fallback topic for indices/ETFs with no specific sector match
    if asset_class in ("index", "etf") and not topics:
        if market == "CN":
            topics = ["CN_EQ", "CN_MACRO"]
        elif market == "HK":
            topics = ["HK_EQ", "CN_MACRO"]
        elif market == "US":
            topics = ["US_EQ", "US_FED"]
        else:
            topics = ["GEOPOLITICS_TRADE"]

    # Causal target tags = topics + explicit causal_tags
    causal_targets = list(dict.fromkeys([*topics, *causal_tags]))

    # Cleaned direct alias for company-level title fallback (must be >= 2 CJK chars or >= 3 ASCII chars)
    clean_alias = _clean_direct_alias(nm)
    direct_aliases: list[str] = []
    _GENERIC_STOP = {"中国", "中华", "国际", "科技", "电子", "金融", "医药", "能源", "材料", "信息", "网络", "数据", "投资", "发展", "建设", "资源", "控股", "集团", "指数", "红利", "成长", "价值"}
    if clean_alias and clean_alias not in _GENERIC_STOP:
        if (not clean_alias.isascii() and len(clean_alias) >= 2) or (clean_alias.isascii() and len(clean_alias) >= 3):
            direct_aliases.append(clean_alias)

    return {
        "secid": sid,
        "name": nm or sid,
        "asset_class": asset_class,
        "market": market,
        "topics": topics[:5],
        "constituents": constituents[:10],
        "causal_targets": causal_targets,
        "direct_aliases": direct_aliases,
    }


# ---------------------------------------------------------------------------
# 4. Feed & Event Historical IC Self-Calibration
# ---------------------------------------------------------------------------

def load_ic_weights(store_con_fn) -> tuple[dict[str, float], dict[str, float]]:
    """Load cached (event_ic_map, feed_ic_map) multipliers in [0.65, 1.35]."""
    ev_map: dict[str, float] = {}
    feed_map: dict[str, float] = {}
    try:
        with store_con_fn() as c:
            c.execute(
                """CREATE TABLE IF NOT EXISTS source_ic_calibration (
                       kind TEXT NOT NULL,
                       key TEXT NOT NULL,
                       hit_rate REAL DEFAULT 0.5,
                       ic_weight REAL DEFAULT 1.0,
                       samples INTEGER DEFAULT 0,
                       updated_at INTEGER DEFAULT 0,
                       PRIMARY KEY (kind, key)
                   )"""
            )
            rows = c.execute("SELECT kind, key, ic_weight FROM source_ic_calibration WHERE samples >= 5").fetchall()
            for r in rows:
                w = max(0.65, min(1.35, float(r["ic_weight"] or 1.0)))
                if r["kind"] == "event":
                    ev_map[str(r["key"])] = w
                elif r["kind"] == "feed":
                    feed_map[str(r["key"])] = w
    except Exception:
        pass
    return ev_map, feed_map


def refresh_source_ic_calibration(market_store, news_store, days: int = 120) -> dict[str, int]:
    """Empirically calibrate feed & event directional hit-rate against real market returns."""
    if market_store is None or news_store is None:
        return {"events": 0, "feeds": 0}
    now_t = int(time.time())
    start_d = (datetime.date.today() - datetime.timedelta(days=int(days))).isoformat()
    start_ts = now_t - int(days) * 86400
    try:
        with market_store.con() as mc:
            bench_rets: dict[str, dict[str, float]] = {}
            for sid, mkt in (("1.000001", "CN"), ("100.SPX", "US"), ("100.HSI", "HK"), ("101.GC00Y", "GOLD")):
                rows = mc.execute(
                    "SELECT trade_date, close FROM market_bars WHERE interval='1d' AND secid=? AND trade_date>=? ORDER BY trade_date ASC",
                    (sid, start_d),
                ).fetchall()
                if len(rows) >= 20:
                    rmap: dict[str, float] = {}
                    for i in range(len(rows) - 3):
                        c0 = float(rows[i]["close"] or 0)
                        c3 = float(rows[i + 3]["close"] or 0)
                        if c0 > 0 and c3 > 0:
                            rmap[str(rows[i]["trade_date"])[:10]] = (c3 - c0) / c0
                    bench_rets[mkt] = rmap
        if not bench_rets:
            return {"events": 0, "feeds": 0}

        with news_store.con() as nc:
            n_rows = nc.execute(
                """SELECT feed_name, event_type, sentiment, published_at, lang
                   FROM news_items
                   WHERE is_canonical=1 AND published_at>=? AND sentiment IN ('bullish','bearish') AND impact>=3
                   LIMIT 4000""",
                (start_ts,),
            ).fetchall()

        ev_stats: dict[str, list[int]] = {}
        feed_stats: dict[str, list[int]] = {}
        for r in n_rows:
            d = datetime.datetime.fromtimestamp(int(r["published_at"] or 0)).strftime("%Y-%m-%d")
            mkt = "CN" if str(r["lang"] or "") == "zh" else "US"
            rmap = bench_rets.get(mkt) or next(iter(bench_rets.values()))
            ret = rmap.get(d)
            if ret is None or abs(ret) < 0.002:
                continue
            pred = 1 if r["sentiment"] == "bullish" else -1
            correct = 1 if (pred * ret) > 0 else 0
            et = str(r["event_type"] or "").strip()
            fn = str(r["feed_name"] or "").strip()
            if et:
                st = ev_stats.setdefault(et, [0, 0])
                st[0] += correct
                st[1] += 1
            if fn:
                st = feed_stats.setdefault(fn, [0, 0])
                st[0] += correct
                st[1] += 1

        with market_store.con() as mc:
            mc.execute(
                """CREATE TABLE IF NOT EXISTS source_ic_calibration (
                       kind TEXT NOT NULL,
                       key TEXT NOT NULL,
                       hit_rate REAL DEFAULT 0.5,
                       ic_weight REAL DEFAULT 1.0,
                       samples INTEGER DEFAULT 0,
                       updated_at INTEGER DEFAULT 0,
                       PRIMARY KEY (kind, key)
                   )"""
            )
            ev_cnt = 0
            for k, (hits, tot) in ev_stats.items():
                if tot < 5:
                    continue
                # Bayesian shrinkage toward 0.50 prior (strength = 10)
                hr = (hits + 5.0) / (tot + 10.0)
                ic_w = max(0.65, min(1.35, 1.0 + (hr - 0.50) * 1.4))
                mc.execute(
                    "INSERT OR REPLACE INTO source_ic_calibration VALUES ('event', ?, ?, ?, ?, ?)",
                    (k, round(hr, 4), round(ic_w, 4), tot, now_t),
                )
                ev_cnt += 1
            feed_cnt = 0
            for k, (hits, tot) in feed_stats.items():
                if tot < 5:
                    continue
                hr = (hits + 5.0) / (tot + 10.0)
                ic_w = max(0.65, min(1.35, 1.0 + (hr - 0.50) * 1.4))
                mc.execute(
                    "INSERT OR REPLACE INTO source_ic_calibration VALUES ('feed', ?, ?, ?, ?, ?)",
                    (k, round(hr, 4), round(ic_w, 4), tot, now_t),
                )
                feed_cnt += 1
        return {"events": ev_cnt, "feeds": feed_cnt}
    except Exception:
        return {"events": 0, "feeds": 0}


# ---------------------------------------------------------------------------
# 5. Four-Layer Concentric Attribution & Move-Driven Fallback
# ---------------------------------------------------------------------------

def _guess_quick_sentiment(text: str) -> str:
    s = str(text or "").lower()
    pos = ("大涨", "飙升", "突破", "利好", "超预期", "增长", "预增", "新高", "获批", "中标", "回购", "增持", "surges", "beats", "raises guidance", "rally", "breakthrough")
    neg = ("大跌", "暴跌", "下挫", "利空", "低于预期", "预减", "亏损", "立案", "处罚", "减持", "停产", "下调", "plunges", "misses", "cuts guidance", "probe", "lawsuit")
    p = sum(1 for k in pos if _kw_in_text(k, s))
    n = sum(1 for k in neg if _kw_in_text(k, s))
    if p > n:
        return "bullish"
    if n > p:
        return "bearish"
    return "neutral"


def _dir_sign(sent: str) -> float:
    if sent == "bullish":
        return 1.0
    if sent == "bearish":
        return -1.0
    return 0.0


def fetch_concentric_candidates(
    store,
    secid: str,
    name: str,
    profile: dict[str, Any],
    start_ts: int,
    end_ts: int,
    ent_rows: list[dict],
    legacy_macro_kws: list[str],
    anomaly_ts_windows: list[tuple[int, int]] | None = None,
) -> list[dict]:
    """Retrieve and annotate candidate news items across L0 / L1 / L2 / L3 / CAUSAL / MOVE."""
    if store is None:
        return []

    by_id: dict[int, dict] = {}
    asset_class = profile["asset_class"]
    topics = profile.get("topics") or []
    constituents = profile.get("constituents") or []
    causal_targets = set(profile.get("causal_targets") or [])
    direct_aliases = profile.get("direct_aliases") or []

    def _merge(row: dict, layer: str, layer_weight: float, attr_tag: str, causal_sign: int = 0, entity_sent: str = "") -> None:
        iid = int(row["id"])
        prev = by_id.get(iid)
        # Higher layer_weight wins (L0 1.0 > L1 0.78 > L2 0.60 > CAUSAL 0.52 > L3 0.42 > MOVE 0.38)
        if prev is None or layer_weight > float(prev.get("_layer_weight", 0.0)):
            item = dict(row)
            item["_layer"] = layer
            item["_layer_weight"] = layer_weight
            item["_attr_tag"] = attr_tag
            item["_causal_sign"] = causal_sign
            if entity_sent:
                item["entity_sentiment"] = entity_sent
            by_id[iid] = item

    try:
        with store.con() as c:
            item_cols = {r[1] for r in c.execute("PRAGMA table_info(news_items)").fetchall()}
            has_feeds = bool(c.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='feeds'").fetchone())
            feed_cols = {r[1] for r in c.execute("PRAGMA table_info(feeds)").fetchall()} if has_feeds else set()
            has_tier = has_feeds and ("tier" in feed_cols) and ("feed_id" in item_cols)
            af_col = "IFNULL(ni.asset_impacts_json,'{}') AS asset_impacts_json" if "asset_impacts_json" in item_cols else "'{}' AS asset_impacts_json"
            cl_col = "IFNULL(ni.conflict_level,-1) AS conflict_level" if "conflict_level" in item_cols else "-1 AS conflict_level"
            cid_col = "IFNULL(ni.cluster_id,'') AS cluster_id" if "cluster_id" in item_cols else "'' AS cluster_id"
            tp_col = "IFNULL(ni.topics_json,'[]') AS topics_json" if "topics_json" in item_cols else "'[]' AS topics_json"
            tier_col = "IFNULL(f.tier, 2) AS feed_tier" if has_tier else "2 AS feed_tier"
            feed_join = "LEFT JOIN feeds f ON f.id = ni.feed_id" if has_tier else ""
            base_select = (
                f"SELECT ni.id, ni.feed_name, ni.lang, ni.title_orig, ni.title_zh, "
                f"ni.sentiment, ni.impact, ni.published_at, ni.event_type, ni.entities_json, "
                f"{af_col}, {cl_col}, {cid_col}, {tp_col}, {tier_col} "
                f"FROM news_items ni {feed_join}"
            )

            # ---- L0: Direct entity link (company / explicit security_entity_map) ----
            eids = sorted({int(r["entity_id"]) for r in (ent_rows or []) if r.get("entity_id")})
            if eids:
                ph = ",".join("?" for _ in eids)
                l0_rows = c.execute(
                    f"""SELECT ni.id, ni.feed_name, ni.lang, ni.title_orig, ni.title_zh,
                               ni.sentiment, ni.impact, ni.published_at, ni.event_type, ni.entities_json,
                               {af_col}, {cl_col}, {cid_col}, {tp_col}, {tier_col},
                               IFNULL(nie.sentiment, '') AS entity_sentiment
                        FROM news_item_entities nie
                        JOIN news_items ni ON ni.id = nie.item_id
                        {feed_join}
                        WHERE nie.entity_id IN ({ph}) AND IFNULL(ni.is_canonical,1)=1
                          AND ni.published_at >= ? AND ni.published_at <= ?
                        ORDER BY ni.published_at DESC LIMIT 600""",
                    [*eids, start_ts, end_ts],
                ).fetchall()
                for r in l0_rows:
                    d = dict(r)
                    _merge(d, "L0", 1.0, "直接提及", entity_sent=str(d.get("entity_sentiment") or ""))

            # ---- L0b: Direct title alias fallback for stocks/indices with sparse entity hits ----
            if direct_aliases and len(by_id) < 12:
                conds = []
                params: list = [start_ts, end_ts]
                for al in direct_aliases[:3]:
                    conds.append("(instr(lower(IFNULL(ni.title_zh,'')), ?) > 0 OR instr(lower(IFNULL(ni.title_orig,'')), ?) > 0)")
                    al_l = al.lower()
                    params.extend([al_l, al_l])
                rows_al = c.execute(
                    f"{base_select} WHERE IFNULL(ni.is_canonical,1)=1 AND ni.published_at >= ? AND ni.published_at <= ? "
                    f"AND ({' OR '.join(conds)}) ORDER BY ni.published_at DESC LIMIT 200",
                    params,
                ).fetchall()
                for r in rows_al:
                    d = dict(r)
                    blob = f"{d.get('title_zh') or ''} {d.get('title_orig') or ''}".lower()
                    if any(_kw_in_text(al, blob) for al in direct_aliases):
                        _merge(d, "L0", 0.95, "直接提及")

            # ---- L1: Constituent propagation for Indices & ETFs (e.g. STAR 50 -> SMIC/Cambricon/Hygon) ----
            if constituents and asset_class in ("index", "etf"):
                conds = []
                params = [start_ts, end_ts]
                for cname in constituents[:10]:
                    cl = cname.lower()
                    conds.append("(instr(lower(IFNULL(ni.title_zh,'')), ?) > 0 OR instr(lower(IFNULL(ni.title_orig,'')), ?) > 0 OR instr(lower(IFNULL(ni.entities_json,'')), ?) > 0)")
                    params.extend([cl, cl, cl])
                l1_rows = c.execute(
                    f"{base_select} WHERE IFNULL(ni.is_canonical,1)=1 AND ni.published_at >= ? AND ni.published_at <= ? "
                    f"AND ({' OR '.join(conds)}) ORDER BY ni.impact DESC, ni.published_at DESC LIMIT 360",
                    params,
                ).fetchall()
                for r in l1_rows:
                    d = dict(r)
                    blob = f"{d.get('title_zh') or ''} {d.get('title_orig') or ''} {d.get('entities_json') or ''}".lower()
                    hit_c = next((cn for cn in constituents if _kw_in_text(cn, blob)), "")
                    if hit_c:
                        _merge(d, "L1", 0.78, f"成分·{hit_c}")

            # ---- L2: Standard 35-Topic Sector / Theme Resonance (via topics_json + keyword fallback) ----
            want_l2 = bool(topics) and (asset_class != "stock" or len(by_id) < 5)
            if want_l2:
                # Query by persisted topics_json AND topic keywords for un-backfilled legacy rows
                conds = []
                params = [start_ts, end_ts]
                for tc in topics[:4]:
                    conds.append("instr(IFNULL(ni.topics_json,''), ?) > 0")
                    params.append(f'"{tc}"')
                    for kw in _TOPIC_KEYWORDS.get(tc, ())[:5]:
                        kl = kw.lower()
                        conds.append("(instr(lower(IFNULL(ni.title_zh,'')), ?) > 0 OR instr(lower(IFNULL(ni.title_orig,'')), ?) > 0)")
                        params.extend([kl, kl])
                # Also include legacy explicit macro keywords if present
                for lkw in (legacy_macro_kws or [])[:6]:
                    kl = lkw.lower().strip()
                    if len(kl) >= 2:
                        conds.append("(instr(lower(IFNULL(ni.title_zh,'')), ?) > 0 OR instr(lower(IFNULL(ni.title_orig,'')), ?) > 0)")
                        params.extend([kl, kl])
                if conds:
                    min_imp = 3 if asset_class in ("index", "etf", "commodity", "fx", "crypto") else 4
                    l2_rows = c.execute(
                        f"{base_select} WHERE IFNULL(ni.is_canonical,1)=1 AND ni.published_at >= ? AND ni.published_at <= ? "
                        f"AND IFNULL(ni.impact, 2) >= ? AND ({' OR '.join(conds)}) "
                        f"ORDER BY ni.impact DESC, ni.published_at DESC LIMIT 240",
                        [params[0], params[1], min_imp, *params[2:]],
                    ).fetchall()
                    for r in l2_rows:
                        d = dict(r)
                        blob = f"{d.get('title_zh') or ''} {d.get('title_orig') or ''}"
                        item_tps = normalize_topics(d.get("topics_json"), blob)
                        matched_tp = next((t for t in topics if t in item_tps), "")
                        if not matched_tp and legacy_macro_kws:
                            if any(_kw_in_text(k, blob.lower()) for k in legacy_macro_kws):
                                matched_tp = topics[0]
                        if matched_tp:
                            lbl = TOPIC_LABELS_ZH.get(matched_tp, matched_tp)
                            _merge(d, "L2", 0.62 if asset_class != "stock" else 0.52, f"主题·{lbl}")

            # ---- L3 / CAUSAL: Directed Signed Causal Graph propagation (high-impact shocks) ----
            if causal_targets:
                relevant_factors = [
                    (fid, spec) for fid, spec in CAUSAL_FACTORS.items()
                    if any(t in spec["effects"] for t in causal_targets)
                ]
                if relevant_factors:
                    # Fetch recent high-impact macro/geo/industry shocks in window
                    l3_rows = c.execute(
                        f"{base_select} WHERE IFNULL(ni.is_canonical,1)=1 AND ni.published_at >= ? AND ni.published_at <= ? "
                        f"AND IFNULL(ni.impact, 0) >= 4 ORDER BY ni.impact DESC, ni.published_at DESC LIMIT 120",
                        (start_ts, end_ts),
                    ).fetchall()
                    for r in l3_rows:
                        d = dict(r)
                        blob = f"{d.get('title_zh') or ''} {d.get('title_orig') or ''}"
                        triggered = detect_causal_factors(blob)
                        if not triggered:
                            continue
                        best_eff = 0.0
                        best_sign = 0
                        best_lbl = ""
                        for fid, fdir in triggered:
                            spec = CAUSAL_FACTORS.get(fid)
                            if not spec:
                                continue
                            for tgt in causal_targets:
                                beta = spec["effects"].get(tgt)
                                if beta is not None and abs(beta) > abs(best_eff):
                                    best_eff = beta
                                    best_sign = 1 if (fdir * beta) > 0 else -1
                                    arrow = "↑" if fdir > 0 else "↓"
                                    best_lbl = f"传导·{spec['label_zh']}{arrow}"
                        if best_lbl and abs(best_eff) >= 0.35:
                            _merge(d, "CAUSAL", round(0.46 + 0.14 * abs(best_eff), 2), best_lbl, causal_sign=best_sign)

            # ---- MOVE: Move-Driven Attribution for unexplained anomaly bars ----
            if anomaly_ts_windows:
                covered_windows = set()
                for item in by_id.values():
                    pt = int(item.get("published_at") or 0)
                    for idx_w, (w0, w1) in enumerate(anomaly_ts_windows):
                        if w0 <= pt <= w1:
                            covered_windows.add(idx_w)
                missing_wins = [w for idx_w, w in enumerate(anomaly_ts_windows) if idx_w not in covered_windows][:8]
                for w0, w1 in missing_wins:
                    mv_rows = c.execute(
                        f"{base_select} WHERE IFNULL(ni.is_canonical,1)=1 AND ni.published_at >= ? AND ni.published_at <= ? "
                        f"AND IFNULL(ni.impact, 0) >= 3 ORDER BY ni.impact DESC, ni.published_at DESC LIMIT 3",
                        (w0, w1),
                    ).fetchall()
                    for r in mv_rows:
                        _merge(dict(r), "MOVE", 0.38, "异动归因")
    except Exception:
        pass

    return list(by_id.values())


# ---------------------------------------------------------------------------
# 6. On-Demand Ticker Wire (Background Eastmoney + Yahoo Finance RSS Backfill)
# ---------------------------------------------------------------------------

_WIRE_LOCK = threading.Lock()
_WIRE_COOLDOWN: dict[str, float] = {}
_WIRE_TTL_SEC = 1800.0  # 30 minutes per symbol


def _secid_to_ticker(secid: str) -> tuple[str, str]:
    """Return (market_kind, pure_ticker) for Eastmoney / Yahoo Finance lookup."""
    s = str(secid or "").strip()
    if "." in s:
        mkt_p, code = s.split(".", 1)
        if mkt_p in ("0", "1"):
            return "CN", code
        if mkt_p == "116":
            return "HK", code.zfill(5)
        if mkt_p in ("105", "106", "107"):
            return "US", code.upper()
    return "", ""


def _fetch_yahoo_rss(ticker: str, timeout: float = 6.0) -> list[dict]:
    url = f"https://feeds.finance.yahoo.com/rss/2.0/headline?s={urllib.parse.quote(ticker)}&region=US&lang=en-US"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 O2-FinAgent/1.0"})
    out: list[dict] = []
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read()
        root = ET.fromstring(raw)
        for item in root.findall(".//item")[:20]:
            title = (item.findtext("title") or "").strip()
            link = (item.findtext("link") or "").strip()
            desc = re.sub(r"<[^>]+>", "", (item.findtext("description") or "")).strip()
            pub_raw = (item.findtext("pubDate") or "").strip()
            pub_ts = int(time.time())
            if pub_raw:
                try:
                    dt = email.utils.parsedate_to_datetime(pub_raw)
                    pub_ts = int(dt.timestamp())
                except Exception:
                    pass
            if title:
                out.append({
                    "title": title,
                    "summary": desc[:320],
                    "url": link,
                    "published_at": pub_ts,
                    "lang": "en",
                    "feed_name": "Yahoo Ticker Wire",
                })
    except Exception:
        pass
    return out


def _fetch_eastmoney_ticker_news(code: str, name: str = "", timeout: float = 6.0) -> list[dict]:
    """Fetch symbol-specific news from Eastmoney search API (fast, free, no key)."""
    kw = (name or code).strip()
    if not kw:
        return []
    param_obj = {
        "uid": "",
        "keyword": kw,
        "type": ["cmsArticleWebOld"],
        "client": "web",
        "clientType": "web",
        "clientVersion": "curr",
        "param": {
            "cmsArticleWebOld": {
                "searchScope": "default",
                "sort": "default",
                "pageIndex": 1,
                "pageSize": 18,
                "preTag": "",
                "postTag": "",
            }
        },
    }
    qs = urllib.parse.urlencode({
        "cb": "",
        "param": json.dumps(param_obj, ensure_ascii=False, separators=(",", ":")),
    })
    url = f"https://search-api-web.eastmoney.com/search/jsonp?{qs}"
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Referer": "https://so.eastmoney.com/",
        },
    )
    out: list[dict] = []
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="ignore").strip()
        if raw.startswith("(") and raw.endswith(")"):
            raw = raw[1:-1]
        data = json.loads(raw)
        arts = ((data.get("result") or {}).get("cmsArticleWebOld")) or []
        for a in arts[:18]:
            title = re.sub(r"<[^>]+>", "", str(a.get("title") or "")).strip()
            content = re.sub(r"<[^>]+>", "", str(a.get("content") or "")).strip()
            link = str(a.get("url") or "").strip()
            date_s = str(a.get("date") or "").strip()
            pub_ts = int(time.time())
            if date_s:
                try:
                    dt = datetime.datetime.strptime(date_s[:19], "%Y-%m-%d %H:%M:%S")
                    pub_ts = int(dt.timestamp())
                except Exception:
                    pass
            if title:
                out.append({
                    "title": title,
                    "summary": content[:320],
                    "url": link,
                    "published_at": pub_ts,
                    "lang": "zh",
                    "feed_name": str(a.get("mediaName") or "东方财富个股快讯").strip()[:32],
                })
    except Exception:
        pass
    return out


def fetch_symbol_wire_sync(news_store, secid: str, name: str = "", force: bool = False) -> int:
    """Synchronously fetch & ingest symbol-specific news into news_items + link entity."""
    if news_store is None:
        return 0
    sid = str(secid or "").strip()
    now_t = time.time()
    with _WIRE_LOCK:
        last_t = _WIRE_COOLDOWN.get(sid, 0.0)
        if not force and (now_t - last_t) < _WIRE_TTL_SEC:
            return 0
        _WIRE_COOLDOWN[sid] = now_t

    mkt_kind, ticker = _secid_to_ticker(sid)
    if not mkt_kind or not ticker:
        return 0

    fetched: list[dict] = []
    if mkt_kind in ("CN", "HK"):
        fetched = _fetch_eastmoney_ticker_news(ticker, name=name)
    elif mkt_kind == "US":
        fetched = _fetch_yahoo_rss(ticker)

    if not fetched:
        return 0

    profile = build_security_profile(sid, name)
    inserted_ids: list[int] = []
    now_int = int(time.time())

    try:
        with news_store._write_lock, news_store.con() as c:
            item_cols = {r[1] for r in c.execute("PRAGMA table_info(news_items)").fetchall()}
            has_topics = "topics_json" in item_cols
            for it in fetched:
                title = it["title"]
                url = it["url"]
                guid = hashlib.sha1(f"wire:{sid}:{url or title}".encode("utf-8")).hexdigest()[:24]
                if c.execute("SELECT 1 FROM news_items WHERE guid_hash=?", (guid,)).fetchone():
                    continue
                if url and c.execute("SELECT 1 FROM news_items WHERE url=?", (url,)).fetchone():
                    continue
                blob = f"{title} {it['summary']}"
                topics = classify_topics(blob, max_topics=4)
                for pt in profile.get("topics") or []:
                    if pt not in topics and len(topics) < 4:
                        topics.append(pt)
                sent = _guess_quick_sentiment(blob)
                zh_t = title if it["lang"] == "zh" else ""
                zh_s = it["summary"] if it["lang"] == "zh" else ""
                en_t = title if it["lang"] == "en" else ""
                en_s = it["summary"] if it["lang"] == "en" else ""
                if has_topics:
                    cur = c.execute(
                        """INSERT INTO news_items
                           (guid_hash, feed_id, feed_name, category, lang, title_orig, summary_orig,
                            title_zh, summary_zh, title_en, summary_en, url, published_at, fetched_at,
                            l1_status, sentiment, impact, topics_json, is_canonical)
                           VALUES (?, 'ticker_wire', ?, '个股', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'done', ?, 3, ?, 1)""",
                        (
                            guid, it["feed_name"], it["lang"], title, it["summary"],
                            zh_t, zh_s, en_t, en_s, url, it["published_at"], now_int,
                            sent, json.dumps(topics, ensure_ascii=False),
                        ),
                    )
                else:
                    cur = c.execute(
                        """INSERT INTO news_items
                           (guid_hash, feed_id, feed_name, category, lang, title_orig, summary_orig,
                            title_zh, summary_zh, title_en, summary_en, url, published_at, fetched_at,
                            l1_status, sentiment, impact, is_canonical)
                           VALUES (?, 'ticker_wire', ?, '个股', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'done', ?, 3, 1)""",
                        (
                            guid, it["feed_name"], it["lang"], title, it["summary"],
                            zh_t, zh_s, en_t, en_s, url, it["published_at"], now_int,
                            sent,
                        ),
                    )
                if cur.lastrowid:
                    inserted_ids.append(int(cur.lastrowid))

        # Link newly inserted items to the security's entity
        if inserted_ids:
            eid = news_store.link_security_entity(sid, name or ticker, relation="company", weight=1.0)
            if eid:
                with news_store._write_lock, news_store.con() as c:
                    for iid in inserted_ids:
                        c.execute(
                            "INSERT OR IGNORE INTO news_item_entities(item_id, entity_id, sentiment) "
                            "SELECT id, ?, sentiment FROM news_items WHERE id=?",
                            (eid, iid),
                        )
    except Exception:
        return 0
    return len(inserted_ids)


def trigger_symbol_wire_async(news_store, secid: str, name: str = "", on_done=None, force: bool = False) -> bool:
    """Spawn a non-blocking daemon thread to backfill symbol-specific news if cooldown elapsed."""
    if news_store is None or not secid:
        return False
    sid = str(secid or "").strip()
    now_t = time.time()
    with _WIRE_LOCK:
        if not force and (now_t - _WIRE_COOLDOWN.get(sid, 0.0)) < _WIRE_TTL_SEC:
            return False

    def _worker():
        cnt = fetch_symbol_wire_sync(news_store, sid, name=name, force=force)
        if cnt > 0 and callable(on_done):
            try:
                on_done(sid, cnt)
            except Exception:
                pass

    threading.Thread(target=_worker, daemon=True, name=f"o2-wire-{sid[:16]}").start()
    return True


def backfill_news_topics(news_store, batch_size: int = 3000, max_rows: int = 200000) -> dict[str, int]:
    """Fast local zero-LLM backfill of standard 35 topics_json for historical news_items."""
    if news_store is None:
        return {"scanned": 0, "tagged": 0}
    scanned = 0
    tagged = 0
    last_id = 0
    try:
        while scanned < max_rows:
            with news_store.con() as c:
                cols = {r[1] for r in c.execute("PRAGMA table_info(news_items)").fetchall()}
                if "topics_json" not in cols:
                    return {"scanned": scanned, "tagged": tagged}
                rows = c.execute(
                    """SELECT id, title_zh, title_orig, summary_zh, summary_orig
                       FROM news_items
                       WHERE id > ? AND (topics_json IS NULL OR topics_json = '' OR topics_json = '[]')
                       ORDER BY id ASC LIMIT ?""",
                    (last_id, int(batch_size)),
                ).fetchall()
            if not rows:
                break
            updates: list[tuple[str, int]] = []
            for r in rows:
                rid = int(r["id"])
                last_id = rid
                scanned += 1
                blob = f"{r['title_zh'] or ''} {r['title_orig'] or ''} {(r['summary_zh'] or r['summary_orig'] or '')[:220]}"
                tps = classify_topics(blob, max_topics=4)
                if tps:
                    updates.append((json.dumps(tps, ensure_ascii=False), rid))
                    tagged += 1
                else:
                    # Mark scanned empty rows so subsequent startups skip them
                    updates.append(('["NONE"]', rid))
            if updates:
                with news_store._write_lock, news_store.con() as c:
                    c.executemany("UPDATE news_items SET topics_json=? WHERE id=?", updates)
    except Exception:
        pass
    return {"scanned": scanned, "tagged": tagged}
