from __future__ import annotations

"""
Canonical Security Identifier & Multi-Provider Symbol Mapping (`SymbolResolver`).

Single canonical convention (100% compatible with existing O2 UI, VectorBT, Qlib & Watchlist):
- A-share / CN ETF / CN Index: `600519.SH`, `300750.SZ`, `430047.BJ`, `510300.SH`, `000300.SH`
- HK equities: `0700.HK`, `9988.HK` (4-digit zero-padded unless >= 5 digits)
- US equities / ETFs: `NVDA`, `AAPL`, `SPY`, `BRK-B`
- Global indices / commodities / FX / Crypto: `^GSPC`, `^NDX`, `^HSI`, `GC=F`, `BZ=F`, `BTC-USD`, `USDCNH`, `CBR.USDRUB`
"""

import re
import sqlite3
import time
from typing import Any


# Well-known cross-market mapping between EastMoney secid and canonical symbol
_SECID_TO_CANONICAL: dict[str, tuple[str, str, str]] = {
    # (canonical_symbol, market, asset_class)
    "1.000001": ("000001.SH", "CN_INDEX", "INDEX"),
    "0.399001": ("399001.SZ", "CN_INDEX", "INDEX"),
    "0.399300": ("000300.SH", "CN_INDEX", "INDEX"),
    "0.399006": ("399006.SZ", "CN_INDEX", "INDEX"),
    "1.000300": ("000300.SH", "CN_INDEX", "INDEX"),
    "1.000905": ("000905.SH", "CN_INDEX", "INDEX"),
    "1.000016": ("000016.SH", "CN_INDEX", "INDEX"),
    "1.000688": ("000688.SH", "CN_INDEX", "INDEX"),
    "100.HSI": ("^HSI", "GLOBAL", "INDEX"),
    "124.HSTECH": ("HSTECH.HK", "GLOBAL", "INDEX"),
    "100.SPX": ("^GSPC", "GLOBAL", "INDEX"),
    "100.NDX": ("^NDX", "GLOBAL", "INDEX"),
    "100.DJIA": ("^DJI", "GLOBAL", "INDEX"),
    "100.N225": ("^N225", "GLOBAL", "INDEX"),
    "100.FTSE": ("^FTSE", "GLOBAL", "INDEX"),
    "100.GDAXI": ("^GDAXI", "GLOBAL", "INDEX"),
    "100.UDI": ("DX-Y.NYB", "GLOBAL", "FX"),
    "133.USDCNH": ("CNH=F", "GLOBAL", "FX"),
    "119.EURUSD": ("EURUSD=X", "GLOBAL", "FX"),
    "119.USDJPY": ("JPY=X", "GLOBAL", "FX"),
    "119.GBPUSD": ("GBPUSD=X", "GLOBAL", "FX"),
    "101.GC00Y": ("GC=F", "GLOBAL", "COMMODITY"),
    "101.SI00Y": ("SI=F", "GLOBAL", "COMMODITY"),
    "102.CL00Y": ("CL=F", "GLOBAL", "COMMODITY"),
    "112.B00Y": ("BZ=F", "GLOBAL", "COMMODITY"),
    "101.HG00Y": ("HG=F", "GLOBAL", "COMMODITY"),
    "102.NG00Y": ("NG=F", "GLOBAL", "COMMODITY"),
    "CG.bitcoin": ("BTC-USD", "GLOBAL", "CRYPTO"),
    "CG.ethereum": ("ETH-USD", "GLOBAL", "CRYPTO"),
    "CG.solana": ("SOL-USD", "GLOBAL", "CRYPTO"),
    "CG.binancecoin": ("BNB-USD", "GLOBAL", "CRYPTO"),
    "CG.ripple": ("XRP-USD", "GLOBAL", "CRYPTO"),
    "CG.dogecoin": ("DOGE-USD", "GLOBAL", "CRYPTO"),
    "CG.chainlink": ("LINK-USD", "GLOBAL", "CRYPTO"),
    "CG.cardano": ("ADA-USD", "GLOBAL", "CRYPTO"),
}

_CANONICAL_TO_SECID: dict[str, str] = {
    v[0]: k for k, v in _SECID_TO_CANONICAL.items()
}
_CANONICAL_TO_SECID["000300.SH"] = "0.399300"
_CANONICAL_TO_SECID["000905.SH"] = "1.000905"

_CRYPTO_TO_CG: dict[str, str] = {
    "BTC-USD": "bitcoin",
    "ETH-USD": "ethereum",
    "SOL-USD": "solana",
    "BNB-USD": "binancecoin",
    "XRP-USD": "ripple",
    "DOGE-USD": "dogecoin",
    "LINK-USD": "chainlink",
    "ADA-USD": "cardano",
}

_US_NYSE_KNOWN: set[str] = {
    "BABA", "BRK-B", "JPM", "GS", "MS", "BAC", "WFC", "C", "BLK", "SCHW", "AXP", "SPGI",
    "V", "MA", "UNH", "JNJ", "LLY", "ABBV", "MRK", "PFE", "TMO", "ABT", "NVO",
    "XOM", "CVX", "COP", "SLB", "CAT", "GE", "RTX", "LMT", "BA", "UNP", "UPS", "DE",
    "NEE", "LIN", "WMT", "HD", "PG", "KO", "PEP", "DIS", "CRM", "NOW", "IBM", "ACN",
    "SNOW", "UBER", "TSM", "BEKE", "XPEV", "NIO", "ORCL",
}

_US_ARCA_ETF_KNOWN: set[str] = {
    "SPY", "IWM", "DIA", "VTI", "HYG", "GLD", "SLV", "USO", "DBC",
    "XLK", "XLF", "XLE", "XLV", "XLI", "XLY", "XLP", "XLU", "KWEB", "FXI", "EEM",
}

_CN_INDEX_CODES_SH = {"000001", "000016", "000300", "000688", "000852", "000905", "000985"}


def classify_cn_code(code6: str, exch: str) -> tuple[str, str]:
    """Return (market, asset_class) for a 6-digit CN ticker + exchange (SH/SZ/BJ)."""
    ex = exch.upper()
    if ex == "BJ" or code6.startswith(("4", "8", "92")):
        return "CN_STOCK", "EQUITY"
    if ex == "SH":
        if code6 in _CN_INDEX_CODES_SH or code6.startswith("000"):
            return "CN_INDEX", "INDEX"
        if code6.startswith(("50", "51", "52", "56", "58")):
            return "CN_ETF", "ETF"
        return "CN_STOCK", "EQUITY"
    if ex == "SZ":
        if code6.startswith("399"):
            return "CN_INDEX", "INDEX"
        if code6.startswith(("15", "16", "18")):
            return "CN_ETF", "ETF"
        return "CN_STOCK", "EQUITY"
    return "CN_STOCK", "EQUITY"


def canonicalize(raw: str) -> tuple[str, str, str]:
    """Normalize ANY ticker/secid/external code into (canonical_symbol, market, asset_class)."""
    s = (raw or "").strip()
    if not s:
        return "", "", ""

    if s in _SECID_TO_CANONICAL:
        return _SECID_TO_CANONICAL[s]

    if s.startswith("CBR."):
        return s, "GLOBAL", "FX"

    if s.startswith("CG."):
        key = s[3:].strip().lower()
        for sym, cid in _CRYPTO_TO_CG.items():
            if cid == key:
                return sym, "GLOBAL", "CRYPTO"
        return s, "GLOBAL", "CRYPTO"

    # EastMoney secid: 1.600519 / 0.300750 / 116.00700 / 105.NVDA / 106.BABA / 107.SPY
    if "." in s:
        head, tail = s.split(".", 1)
        if head in ("0", "1") and tail.isdigit() and len(tail) == 6:
            if head == "1":
                ex = "SH"
            elif tail.startswith(("4", "8", "92")):
                ex = "BJ"
            else:
                ex = "SZ"
            mkt, ac = classify_cn_code(tail, ex)
            return f"{tail}.{ex}", mkt, ac
        if head == "116" and tail.isdigit():
            num = int(tail)
            sym = f"{num:04d}.HK" if num < 10000 else f"{num}.HK"
            return sym, "HK_STOCK", "EQUITY"
        if head in ("105", "106", "107") and tail:
            up_t = tail.upper().replace("_", "-")
            mkt = "US_ETF" if (head == "107" or up_t in _US_ARCA_ETF_KNOWN) else "US_STOCK"
            return up_t, mkt, ("ETF" if mkt == "US_ETF" else "EQUITY")
        # Baostock format: sh.600519 / sz.000001
        if head.lower() in ("sh", "sz", "bj") and tail.isdigit() and len(tail) == 6:
            ex = head.upper()
            mkt, ac = classify_cn_code(tail, ex)
            return f"{tail}.{ex}", mkt, ac

    up = s.upper()
    # Yahoo / Tushare / Stooq suffix formats
    if up.endswith(".SS"):
        code = up[:-3]
        if code.isdigit() and len(code) == 6:
            mkt, ac = classify_cn_code(code, "SH")
            return f"{code}.SH", mkt, ac
    if up.endswith((".SH", ".SZ", ".BJ")):
        code, ex = up[:-3], up[-2:]
        if code.isdigit() and len(code) == 6:
            mkt, ac = classify_cn_code(code, ex)
            return f"{code}.{ex}", mkt, ac
    if up.endswith(".HK"):
        head = up[:-3]
        if head.isdigit():
            num = int(head)
            sym = f"{num:04d}.HK" if num < 10000 else f"{num}.HK"
            return sym, "HK_STOCK", "EQUITY"
        return up, "HK_STOCK", "INDEX"
    if up.endswith(".US"):
        sym = up[:-3].replace("_", "-")
        mkt = "US_ETF" if sym in _US_ARCA_ETF_KNOWN else "US_STOCK"
        return sym, mkt, ("ETF" if mkt == "US_ETF" else "EQUITY")

    # Tencent / Sina / Xueqiu prefixed formats: sh600519, sz300750, hk00700, usNVDA
    m_cn = re.match(r"^(SH|SZ|BJ)(\d{6})$", up)
    if m_cn:
        ex, code = m_cn.group(1), m_cn.group(2)
        mkt, ac = classify_cn_code(code, ex)
        return f"{code}.{ex}", mkt, ac
    m_hk = re.match(r"^HK(\d{4,5})$", up)
    if m_hk:
        num = int(m_hk.group(1))
        sym = f"{num:04d}.HK" if num < 10000 else f"{num}.HK"
        return sym, "HK_STOCK", "EQUITY"
    m_us = re.match(r"^(?:US|GB_)([A-Z][A-Z0-9.\-]{0,7})$", up)
    if m_us:
        sym = m_us.group(1).replace(".", "-")
        mkt = "US_ETF" if sym in _US_ARCA_ETF_KNOWN else "US_STOCK"
        return sym, mkt, ("ETF" if mkt == "US_ETF" else "EQUITY")

    # Bare 6-digit CN ticker
    if s.isdigit() and len(s) == 6:
        if s.startswith(("4", "8", "92")):
            ex = "BJ"
        elif s.startswith(("6", "5", "9")) or s in _CN_INDEX_CODES_SH:
            ex = "SH"
        else:
            ex = "SZ"
        mkt, ac = classify_cn_code(s, ex)
        return f"{s}.{ex}", mkt, ac

    # Bare 4-5 digit HK ticker
    if s.isdigit() and len(s) in (4, 5):
        num = int(s)
        sym = f"{num:04d}.HK" if num < 10000 else f"{num}.HK"
        return sym, "HK_STOCK", "EQUITY"

    # Global Yahoo tickers (^GSPC, GC=F, EURUSD=X, BTC-USD)
    if up.startswith("^") or "=F" in up or "=X" in up or up.endswith("-USD") or up == "DX-Y.NYB":
        ac = "CRYPTO" if up.endswith("-USD") else ("INDEX" if up.startswith("^") else "COMMODITY")
        return up, "GLOBAL", ac

    # Bare US ticker (NVDA, AAPL, BRK-B, SPY)
    if re.match(r"^[A-Z][A-Z0-9.\-]{0,7}$", up):
        mkt = "US_ETF" if up in _US_ARCA_ETF_KNOWN else "US_STOCK"
        return up, mkt, ("ETF" if mkt == "US_ETF" else "EQUITY")

    return s, "GLOBAL", "OTHER"


def to_eastmoney_secid(symbol_or_secid: str) -> str:
    s = (symbol_or_secid or "").strip()
    if not s:
        return ""
    if s in _SECID_TO_CANONICAL or s.startswith(("CBR.", "CG.")):
        return s
    # Already a secid like 1.600519 / 105.NVDA / 116.00700
    if re.match(r"^(0|1|100|101|102|105|106|107|112|116|119|124|133)\.", s):
        return s
    sym, mkt, _ = canonicalize(s)
    if sym in _CANONICAL_TO_SECID:
        return _CANONICAL_TO_SECID[sym]
    if sym.endswith(".SH"):
        return f"1.{sym[:-3]}"
    if sym.endswith((".SZ", ".BJ")):
        return f"0.{sym[:-3]}"
    if sym.endswith(".HK") and sym[:-3].isdigit():
        return f"116.{int(sym[:-3]):05d}"
    if mkt in ("US_STOCK", "US_ETF"):
        if sym in _US_ARCA_ETF_KNOWN:
            return f"107.{sym}"
        if sym in _US_NYSE_KNOWN:
            return f"106.{sym}"
        return f"105.{sym}"
    if sym in _CRYPTO_TO_CG:
        return f"CG.{_CRYPTO_TO_CG[sym]}"
    return sym


def to_yahoo_symbol(symbol_or_secid: str) -> str:
    sym, mkt, _ = canonicalize(symbol_or_secid)
    if not sym:
        return ""
    if sym == "000001.SH":
        return "000001.SS"
    if sym == "000300.SH":
        return "000300.SS"
    if sym == "399001.SZ":
        return "399001.SZ"
    if sym == "399006.SZ":
        return "399006.SZ"
    if sym == "HSTECH.HK":
        return "HSTECH.HK"
    if sym == "CBR.USDRUB":
        return "RUB=X"
    if sym == "CBR.CNYRUB":
        return "CNYRUB=X"
    if sym == "CBR.EURRUB":
        return "EURRUB=X"
    if sym.endswith(".SH"):
        return f"{sym[:-3]}.SS"
    if sym.endswith(".SZ"):
        return sym
    if sym.endswith(".BJ"):
        return f"{sym[:-3]}.BJ"
    if sym.endswith(".HK"):
        return sym
    return sym


def to_tencent_code(symbol_or_secid: str) -> str:
    sym, mkt, _ = canonicalize(symbol_or_secid)
    if not sym:
        return ""
    if sym.endswith(".SH"):
        return f"sh{sym[:-3]}"
    if sym.endswith(".SZ"):
        return f"sz{sym[:-3]}"
    if sym.endswith(".BJ"):
        return f"bj{sym[:-3]}"
    if sym.endswith(".HK") and sym[:-3].isdigit():
        return f"hk{int(sym[:-3]):05d}"
    if mkt in ("US_STOCK", "US_ETF"):
        return f"us{sym.replace('-', '.')}"
    if sym == "^HSI":
        return "hkHSI"
    if sym == "^GSPC":
        return "us.INX"
    if sym == "^NDX":
        return "us.NDX"
    if sym == "^DJI":
        return "us.DJI"
    return ""


def to_sina_code(symbol_or_secid: str) -> str:
    sym, mkt, _ = canonicalize(symbol_or_secid)
    if not sym:
        return ""
    if sym.endswith(".SH"):
        return f"sh{sym[:-3]}"
    if sym.endswith(".SZ"):
        return f"sz{sym[:-3]}"
    if sym.endswith(".BJ"):
        return f"bj{sym[:-3]}"
    if sym.endswith(".HK") and sym[:-3].isdigit():
        return f"hk{int(sym[:-3]):05d}"
    if mkt in ("US_STOCK", "US_ETF"):
        return f"gb_{sym.lower().replace('-', '.')}"
    return ""


def to_baostock_code(symbol_or_secid: str) -> str:
    sym, _, _ = canonicalize(symbol_or_secid)
    if sym.endswith(".SH"):
        return f"sh.{sym[:-3]}"
    if sym.endswith(".SZ"):
        return f"sz.{sym[:-3]}"
    return ""


def to_pytdx_code(symbol_or_secid: str) -> tuple[int, str, bool] | None:
    """Return (tdx_market, code6, is_index): 1=SH, 0=SZ."""
    sym, mkt, _ = canonicalize(symbol_or_secid)
    if sym.endswith(".SH"):
        return 1, sym[:-3], (mkt == "CN_INDEX")
    if sym.endswith(".SZ"):
        return 0, sym[:-3], (mkt == "CN_INDEX")
    return None


def to_xueqiu_code(symbol_or_secid: str) -> str:
    sym, mkt, _ = canonicalize(symbol_or_secid)
    if sym.endswith(".SH"):
        return f"SH{sym[:-3]}"
    if sym.endswith(".SZ"):
        return f"SZ{sym[:-3]}"
    if sym.endswith(".BJ"):
        return f"BJ{sym[:-3]}"
    if sym.endswith(".HK") and sym[:-3].isdigit():
        return f"{int(sym[:-3]):05d}"
    if mkt in ("US_STOCK", "US_ETF"):
        return sym.replace("-", ".")
    return ""


def to_stooq_symbol(symbol_or_secid: str) -> str:
    sym, mkt, _ = canonicalize(symbol_or_secid)
    if mkt in ("US_STOCK", "US_ETF"):
        return f"{sym.lower().replace('-', '.')}.us"
    mapping = {
        "^GSPC": "^spx",
        "^NDX": "^ndq",
        "^DJI": "^dji",
        "^HSI": "^hsi",
        "^N225": "^nkx",
        "^FTSE": "^ukx",
        "^GDAXI": "^dax",
        "GC=F": "gc.f",
        "SI=F": "si.f",
        "CL=F": "cl.f",
        "BZ=F": "cb.f",
    }
    return mapping.get(sym, "")


def to_tushare_target(symbol_or_secid: str) -> tuple[str, str] | None:
    """Return (tushare_api_name, ts_code) for optional Tushare external API."""
    sym, mkt, _ = canonicalize(symbol_or_secid)
    if not sym:
        return None
    if mkt == "CN_INDEX" and sym.endswith((".SH", ".SZ")):
        return "index_daily", sym
    if mkt == "CN_ETF" and sym.endswith((".SH", ".SZ")):
        return "fund_daily", sym
    if mkt == "CN_STOCK" and sym.endswith((".SH", ".SZ", ".BJ")):
        return "daily", sym
    if mkt == "HK_STOCK" and sym.endswith(".HK") and sym[:-3].isdigit():
        return "hk_daily", f"{int(sym[:-3]):05d}.HK"
    global_idx = {
        "^HSI": "HSI",
        "^GSPC": "SPX",
        "^NDX": "NDX",
        "^DJI": "DJI",
        "^N225": "N225",
        "^FTSE": "FTSE",
        "^GDAXI": "GDAXI",
    }
    if sym in global_idx:
        return "index_global", global_idx[sym]
    return None


def provider_external_code(symbol_or_secid: str, provider_name: str, db_path: str = "") -> str:
    """Resolve the external ticker string for any provider (checking SQLite aliases first)."""
    sym, _, _ = canonicalize(symbol_or_secid)
    prov = (provider_name or "").strip().lower()
    if db_path and sym and prov:
        try:
            con = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True, timeout=5.0)
            try:
                row = con.execute(
                    "SELECT external_code FROM instrument_aliases WHERE symbol=? AND provider=? LIMIT 1",
                    (sym, prov),
                ).fetchone()
                if row and row[0]:
                    return str(row[0])
            finally:
                con.close()
        except Exception:
            pass
    if prov in ("eastmoney", "em", "eastmoneyhistory"):
        return to_eastmoney_secid(sym)
    if prov in ("yahoo", "yfinance", "yahoofinance"):
        return to_yahoo_symbol(sym)
    if prov in ("tencent", "qq"):
        return to_tencent_code(sym)
    if prov in ("sina",):
        return to_sina_code(sym)
    if prov in ("baostock", "bs"):
        return to_baostock_code(sym)
    if prov in ("xueqiu", "xq"):
        return to_xueqiu_code(sym)
    if prov in ("stooq",):
        return to_stooq_symbol(sym)
    if prov in ("tushare", "ts"):
        tgt = to_tushare_target(sym)
        return tgt[1] if tgt else sym
    if prov in ("fmp", "finnhub", "nasdaq"):
        return sym
    return sym


def upsert_instrument_aliases(
    con: sqlite3.Connection,
    symbol: str,
    *,
    name: str = "",
    market: str = "",
    industry: str = "",
    asset_class: str = "",
    extra_aliases: dict[str, str] | None = None,
) -> None:
    """Register canonical symbol in `instruments` and populate standard provider rows in `instrument_aliases`."""
    sym, inferred_mkt, inferred_ac = canonicalize(symbol)
    if not sym:
        return
    mkt = market or inferred_mkt
    ac = asset_class or inferred_ac
    secid = to_eastmoney_secid(sym)
    yf_sym = to_yahoo_symbol(sym)
    ts_tgt = to_tushare_target(sym)
    ts_code = ts_tgt[1] if ts_tgt else ""
    now = int(time.time())
    exch = sym.split(".")[-1] if "." in sym else ("US" if mkt.startswith("US") else "")
    ccy = "CNY" if mkt.startswith("CN") else ("HKD" if mkt.startswith("HK") else ("USD" if mkt.startswith("US") else ""))

    con.execute(
        """INSERT INTO instruments
           (symbol, secid, ts_code, yf_symbol, name, market, asset_class, industry, exchange, currency, is_active, updated_at)
           VALUES (?,?,?,?,?,?,?,?,?,?,1,?)
           ON CONFLICT(symbol) DO UPDATE SET
             secid=CASE WHEN excluded.secid!='' THEN excluded.secid ELSE instruments.secid END,
             ts_code=CASE WHEN excluded.ts_code!='' THEN excluded.ts_code ELSE instruments.ts_code END,
             yf_symbol=CASE WHEN excluded.yf_symbol!='' THEN excluded.yf_symbol ELSE instruments.yf_symbol END,
             name=CASE WHEN excluded.name!='' AND excluded.name!=excluded.symbol THEN excluded.name ELSE instruments.name END,
             market=CASE WHEN excluded.market!='' THEN excluded.market ELSE instruments.market END,
             asset_class=CASE WHEN excluded.asset_class!='' THEN excluded.asset_class ELSE instruments.asset_class END,
             industry=CASE WHEN excluded.industry!='' THEN excluded.industry ELSE instruments.industry END,
             updated_at=excluded.updated_at""",
        (sym, secid, ts_code, yf_sym, name or sym, mkt, ac, industry, exch, ccy, now),
    )

    aliases: dict[str, str] = {}
    if secid:
        aliases["eastmoney"] = secid
    if yf_sym:
        aliases["yahoo"] = yf_sym
    if ts_code:
        aliases["tushare"] = ts_code
    tc = to_tencent_code(sym)
    if tc:
        aliases["tencent"] = tc
    sc = to_sina_code(sym)
    if sc:
        aliases["sina"] = sc
    bs = to_baostock_code(sym)
    if bs:
        aliases["baostock"] = bs
    xq = to_xueqiu_code(sym)
    if xq:
        aliases["xueqiu"] = xq
    if extra_aliases:
        for k, v in extra_aliases.items():
            if k and v:
                aliases[str(k).lower()] = str(v)

    if aliases:
        con.executemany(
            """INSERT INTO instrument_aliases (symbol, provider, external_code, updated_at)
               VALUES (?, ?, ?, ?)
               ON CONFLICT(provider, external_code) DO UPDATE SET
                 symbol=excluded.symbol, updated_at=excluded.updated_at""",
            [(sym, prov, ext, now) for prov, ext in aliases.items()],
        )


def resolve_symbol_from_db(db_path: str, raw: str) -> dict[str, Any]:
    """Resolve any ticker, secid, external code or Chinese name into canonical instrument metadata."""
    q = (raw or "").strip()
    sym, mkt, ac = canonicalize(q)
    out = {
        "symbol": sym or q,
        "secid": to_eastmoney_secid(sym or q),
        "market": mkt,
        "asset_class": ac,
        "name": sym or q,
        "industry": "",
    }
    if not db_path or not q:
        return out
    try:
        con = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True, timeout=5.0)
        con.row_factory = sqlite3.Row
        try:
            row = con.execute(
                """SELECT symbol, secid, name, market, asset_class, industry
                   FROM instruments
                   WHERE symbol=? OR secid=? OR ts_code=? OR yf_symbol=?
                   LIMIT 1""",
                (sym, q, sym, sym),
            ).fetchone()
            if not row:
                arow = con.execute(
                    "SELECT symbol FROM instrument_aliases WHERE external_code=? LIMIT 1",
                    (q,),
                ).fetchone()
                if arow:
                    row = con.execute(
                        "SELECT symbol, secid, name, market, asset_class, industry FROM instruments WHERE symbol=? LIMIT 1",
                        (arow["symbol"],),
                    ).fetchone()
            if row:
                out.update({
                    "symbol": str(row["symbol"] or out["symbol"]),
                    "secid": str(row["secid"] or out["secid"]),
                    "name": str(row["name"] or out["name"]),
                    "market": str(row["market"] or out["market"]),
                    "asset_class": str(row["asset_class"] or out["asset_class"]),
                    "industry": str(row["industry"] or ""),
                })
        finally:
            con.close()
    except Exception:
        pass
    return out
