from __future__ import annotations

"""
Built-in Free CN/HK/US Pure-HTTP Providers:
- TencentProvider (`qt.gtimg.cn`, `web.ifzq.gtimg.cn`, `ifzq.gtimg.cn`)
- SinaProvider (`hq.sinajs.cn`, `money.finance.sina.com.cn`)
- XueqiuProvider (`stock.xueqiu.com`, auto anonymous session cookie)
- CninfoProvider (`www.cninfo.com.cn`, official CSRC A-share disclosures & PDFs)
"""

import datetime
import json
import re
import threading
import time
import urllib.parse
import urllib.request
from typing import Any

from ..base import BaseDataProvider
from ..http_client import DEFAULT_UA, http_get_json, http_get_text, http_post_form_json
from ..schema import (
    UnifiedAnnouncement,
    UnifiedBar,
    UnifiedQuote,
    convert_tz_datetime_str,
    normalize_date_str,
    normalize_datetime_str,
    safe_float,
)
from ..symbols import (
    canonicalize,
    to_eastmoney_secid,
    to_sina_code,
    to_tencent_code,
    to_xueqiu_code,
)


# ---------------------------------------------------------------------------
# 1. Tencent Finance (腾讯财经)
# ---------------------------------------------------------------------------
class TencentProvider(BaseDataProvider):
    native_adj = True
    name = "tencent"
    label = "腾讯财经 (内置免费)"
    is_builtin = True
    priority = 50
    min_interval_sec = 0.05
    markets = {"CN_STOCK", "CN_ETF", "CN_INDEX", "HK_STOCK", "US_STOCK", "US_ETF"}
    capabilities = {"bars_1d", "bars_5m", "realtime_quote"}

    def fetch_daily_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        sym, mkt, _ = canonicalize(symbol)
        tc = to_tencent_code(sym)
        if not tc:
            return []
        adj_k = str(kwargs.get("adj") or "qfq").strip().lower()
        adj_k = "none" if adj_k in ("none", "raw") else ("hfq" if adj_k == "hfq" else "qfq")
        secid = to_eastmoney_secid(sym)
        cnt = max(limit, 800) if limit else 1200
        if start_date and end_date:
            est = int((end_date - start_date).days * 0.72) + 30
            cnt = max(cnt, min(est, 1600))
        sd_s = start_date.isoformat() if start_date else ""
        ed_s = end_date.isoformat() if end_date else ""
        param = f"{tc},day,{sd_s},{ed_s},{min(cnt, 1600)},{'' if adj_k == 'none' else adj_k}"
        url = f"https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param={urllib.parse.quote(param)}"
        d = http_get_json(url, timeout=10.0)
        node = ((d or {}).get("data") or {}).get(tc) or {}
        rows = node.get(f"{adj_k}day") or node.get("day") or node.get("qfqday") or []
        nm = ""
        qt_node = (node.get("qt") or {}).get(tc)
        if isinstance(qt_node, list) and len(qt_node) > 1:
            nm = str(qt_node[1] or "")

        out: list[UnifiedBar] = []
        prev_c: float | None = None
        for r in rows:
            if not isinstance(r, list) or len(r) < 5:
                continue
            dt = normalize_date_str(r[0])
            c = safe_float(r[2], None)
            if not dt or c is None or c <= 0:
                continue
            if start_date and dt < start_date.isoformat():
                continue
            if end_date and dt > end_date.isoformat():
                continue
            o = safe_float(r[1], c)
            h = safe_float(r[3], c)
            l = safe_float(r[4], c)
            v = safe_float(r[5], 0.0) if len(r) > 5 else 0.0
            pct = round((c / prev_c - 1.0) * 100.0, 4) if (prev_c and prev_c > 0) else 0.0
            prev_c = c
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
                    volume=round(v or 0.0, 2),
                    amount=round(c * (v or 0.0), 2),
                    adj_factor=1.0,
                    pct_chg=pct,
                    market=mkt,
                    name=nm or sym,
                    source="tencent",
                    is_raw=(adj_k == "none"),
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
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        sym, mkt, _ = canonicalize(symbol)
        tc = to_tencent_code(sym)
        if not tc or mkt not in ("CN_STOCK", "CN_ETF", "CN_INDEX", "HK_STOCK"):
            return []
        secid = to_eastmoney_secid(sym)
        iv = str(kwargs.get("interval") or "5m").strip().lower()
        bar_key = {"15m": "m15", "30m": "m30", "60m": "m60", "1h": "m60"}.get(iv, "m5")
        cnt = max(limit, 320) if limit else 320
        url = f"https://ifzq.gtimg.cn/appstock/app/kline/mkline?param={urllib.parse.quote(tc)},{bar_key},,{min(cnt, 640)}"
        d = http_get_json(url, timeout=10.0)
        node = ((d or {}).get("data") or {}).get(tc) or {}
        rows = node.get(bar_key) or node.get("m5") or []
        if bar_key == "m5":
            out_iv = "5m"
        else:
            out_iv = {"m15": "15m", "m30": "30m", "m60": "60m"}.get(bar_key, "5m")
        out: list[UnifiedBar] = []
        prev_c: float | None = None
        for r in rows:
            if not isinstance(r, list) or len(r) < 5:
                continue
            dt_str = convert_tz_datetime_str(normalize_datetime_str(r[0]), 8.0)
            c = safe_float(r[2], None)
            if not dt_str or c is None or c <= 0:
                continue
            if start_date and dt_str[:10] < start_date.isoformat():
                continue
            if end_date and dt_str[:10] > end_date.isoformat():
                continue
            o = safe_float(r[1], c)
            h = safe_float(r[3], c)
            l = safe_float(r[4], c)
            v = safe_float(r[5], 0.0) if len(r) > 5 else 0.0
            pct = round((c / prev_c - 1.0) * 100.0, 4) if (prev_c and prev_c > 0) else 0.0
            prev_c = c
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
                    volume=round(v or 0.0, 2),
                    amount=round(c * (v or 0.0), 2),
                    adj_factor=1.0,
                    pct_chg=pct,
                    market=mkt,
                    name=sym,
                    source="tencent",
                    is_raw=True,
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        code_map: dict[str, tuple[str, str]] = {}
        codes: list[str] = []
        for s in symbols:
            sym, mkt, _ = canonicalize(s)
            tc = to_tencent_code(sym)
            if tc and tc not in code_map:
                code_map[tc] = (sym, mkt)
                codes.append(tc)
        if not codes:
            return {}

        out: dict[str, UnifiedQuote] = {}
        for i in range(0, len(codes), 50):
            chunk = codes[i : i + 50]
            url = f"https://qt.gtimg.cn/q={','.join(chunk)}"
            try:
                txt = http_get_text(url, timeout=8.0, encoding="gbk")
            except Exception:
                continue
            for line in txt.splitlines():
                m = re.match(r'^v_([^=]+)="([^"]*)";?', line.strip())
                if not m:
                    continue
                tc_key, payload = m.group(1), m.group(2)
                if not payload or tc_key not in code_map:
                    continue
                parts = payload.split("~")
                if len(parts) < 35:
                    continue
                sym, mkt = code_map[tc_key]
                price = safe_float(parts[3], None)
                prev = safe_float(parts[4], None)
                if price is None or price <= 0:
                    price = prev
                if price is None:
                    continue
                op = safe_float(parts[5], None)
                vol = safe_float(parts[6], 0.0) or 0.0
                chg = safe_float(parts[31], None)
                pct = safe_float(parts[32], None)
                hi = safe_float(parts[33], None)
                lo = safe_float(parts[34], None)
                amt = safe_float(parts[37], 0.0) if len(parts) > 37 else 0.0
                turn = safe_float(parts[38], None) if len(parts) > 38 else None
                pe = safe_float(parts[39], None) if len(parts) > 39 else None
                circ_mv = safe_float(parts[44], None) if len(parts) > 44 else None
                tot_mv = safe_float(parts[45], None) if len(parts) > 45 else None
                pb = safe_float(parts[46], None) if len(parts) > 46 else None
                if chg is None and prev:
                    chg = round(price - prev, 4)
                if pct is None and prev and prev > 0:
                    pct = round(((price - prev) / prev) * 100.0, 2)
                out[sym] = UnifiedQuote(
                    symbol=sym,
                    secid=to_eastmoney_secid(sym),
                    name=str(parts[1] or sym),
                    market=mkt,
                    price=round(price, 4),
                    chg=round(chg or 0.0, 4),
                    pct=round(pct or 0.0, 2),
                    open=op,
                    high=hi,
                    low=lo,
                    prev_close=prev,
                    volume=vol,
                    amount=(amt or 0.0) * 10000.0 if mkt.startswith("CN") else (amt or 0.0),
                    turnover_rate=turn,
                    pe_ttm=pe,
                    pb=pb,
                    total_mv=(tot_mv * 1e8) if (tot_mv and mkt.startswith("CN")) else tot_mv,
                    circ_mv=(circ_mv * 1e8) if (circ_mv and mkt.startswith("CN")) else circ_mv,
                    bid1=safe_float(parts[9], None),
                    ask1=safe_float(parts[19], None),
                    spark=[prev, price] if (prev and price) else [],
                    quote_time=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                    source="tencent",
                )
        return out


# ---------------------------------------------------------------------------
# 2. Sina Finance (新浪财经)
# ---------------------------------------------------------------------------
class SinaProvider(BaseDataProvider):
    name = "sina"
    label = "新浪财经 (内置免费)"
    is_builtin = True
    priority = 55
    min_interval_sec = 0.06
    markets = {"CN_STOCK", "CN_ETF", "CN_INDEX", "HK_STOCK", "US_STOCK", "US_ETF", "GLOBAL"}
    capabilities = {"bars_1d", "bars_5m", "realtime_quote", "sectors", "movers"}

    _HEADERS = {"Referer": "https://finance.sina.com.cn/"}
    _GLOBAL_CODE_MAP = {
        "GC=F": "hf_GC",
        "101.GC00Y": "hf_GC",
        "SI=F": "hf_SI",
        "101.SI00Y": "hf_SI",
        "CL=F": "hf_CL",
        "102.CL00Y": "hf_CL",
        "BZ=F": "hf_OIL",
        "112.B00Y": "hf_OIL",
        "HG=F": "hf_HG",
        "101.HG00Y": "hf_HG",
        "NG=F": "hf_NG",
        "DX-Y.NYB": "DINIW",
        "100.UDI": "DINIW",
        "CNY=X": "fx_susdcny",
        "133.USDCNH": "fx_susdcny",
        "EURCNY=X": "fx_seurcny",
        "JPYCNY=X": "fx_sjpycny",
    }

    def _fetch_sina_kline(
        self,
        symbol: str,
        scale: int,  # 5=5m, 240=1d
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
    ) -> list[UnifiedBar]:
        sym, mkt, _ = canonicalize(symbol)
        if not mkt.startswith("CN"):
            return []
        sc = to_sina_code(sym)
        if not sc or sc.startswith("bj"):
            return []
        secid = to_eastmoney_secid(sym)
        intraday = scale in (5, 15, 30, 60)
        iv = {5: "5m", 15: "15m", 30: "30m", 60: "60m"}.get(scale, "1d")
        datalen = max(limit, 1000) if intraday else max(limit, 1200)
        qs = urllib.parse.urlencode({
            "symbol": sc,
            "scale": str(scale),
            "ma": "no",
            "datalen": str(min(datalen, 1500)),
        })
        url = f"https://money.finance.sina.com.cn/quotes_service/api/json_v2.php/CN_MarketData.getKLineData?{qs}"
        rows = http_get_json(url, headers=self._HEADERS, timeout=10.0)
        if not isinstance(rows, list):
            return []
        out: list[UnifiedBar] = []
        prev_c: float | None = None
        for r in rows:
            dt_raw = r.get("day") or ""
            dt_str = convert_tz_datetime_str(normalize_datetime_str(dt_raw), 8.0) if intraday else normalize_date_str(dt_raw)
            c = safe_float(r.get("close"), None)
            if not dt_str or c is None or c <= 0:
                continue
            if start_date and dt_str[:10] < start_date.isoformat():
                continue
            if end_date and dt_str[:10] > end_date.isoformat():
                continue
            o = safe_float(r.get("open"), c)
            h = safe_float(r.get("high"), c)
            l = safe_float(r.get("low"), c)
            v = safe_float(r.get("volume"), 0.0) or 0.0
            pct = round((c / prev_c - 1.0) * 100.0, 4) if (prev_c and prev_c > 0) else 0.0
            prev_c = c
            out.append(
                UnifiedBar(
                    symbol=sym,
                    secid=secid,
                    trade_time=dt_str,
                    interval=iv,
                    open=round(o if o is not None else c, 4),
                    high=round(h if h is not None else c, 4),
                    low=round(l if l is not None else c, 4),
                    close=round(c, 4),
                    volume=round(v, 2),
                    amount=round(c * v, 2),
                    adj_factor=1.0,
                    pct_chg=pct,
                    market=mkt,
                    name=sym,
                    source="sina",
                    is_raw=True,
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    def fetch_daily_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        return self._fetch_sina_kline(symbol, 240, start_date, end_date, limit=limit)

    def fetch_5m_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        iv = str(kwargs.get("interval") or "5m").strip().lower()
        scale = {"15m": 15, "30m": 30, "60m": 60, "1h": 60}.get(iv, 5)
        return self._fetch_sina_kline(symbol, scale, start_date, end_date, limit=limit)

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        code_map: dict[str, tuple[str, str]] = {}
        codes: list[str] = []
        for s in symbols:
            sym, mkt, _ = canonicalize(s)
            sc = self._GLOBAL_CODE_MAP.get(sym) or self._GLOBAL_CODE_MAP.get(s) or to_sina_code(sym)
            if sc and sc not in code_map:
                code_map[sc] = (sym, mkt)
                codes.append(sc)
        if not codes:
            return {}

        out: dict[str, UnifiedQuote] = {}
        for i in range(0, len(codes), 50):
            chunk = codes[i : i + 50]
            url = f"https://hq.sinajs.cn/list={','.join(chunk)}"
            try:
                txt = http_get_text(url, headers=self._HEADERS, timeout=8.0, encoding="gbk")
            except Exception:
                continue
            for line in txt.splitlines():
                m = re.match(r'^var hq_str_([^=]+)="([^"]*)";?', line.strip())
                if not m:
                    continue
                sc_key, payload = m.group(1), m.group(2)
                if not payload or sc_key not in code_map:
                    continue
                parts = payload.split(",")
                sym, mkt = code_map[sc_key]
                price = prev = op = hi = lo = None
                vol = amt = 0.0
                nm = sym
                if sc_key.startswith(("sh", "sz", "bj")) and len(parts) >= 32:
                    nm = parts[0] or sym
                    op = safe_float(parts[1], None)
                    prev = safe_float(parts[2], None)
                    price = safe_float(parts[3], None) or prev
                    hi = safe_float(parts[4], None)
                    lo = safe_float(parts[5], None)
                    vol = safe_float(parts[8], 0.0) or 0.0
                    amt = safe_float(parts[9], 0.0) or 0.0
                elif sc_key.startswith("hk") and len(parts) >= 13:
                    nm = parts[1] or parts[0] or sym
                    op = safe_float(parts[2], None)
                    prev = safe_float(parts[3], None)
                    hi = safe_float(parts[4], None)
                    lo = safe_float(parts[5], None)
                    price = safe_float(parts[6], None) or prev
                    amt = safe_float(parts[11], 0.0) or 0.0
                    vol = safe_float(parts[12], 0.0) or 0.0
                elif sc_key.startswith("gb_") and len(parts) >= 27:
                    nm = parts[0] or sym
                    price = safe_float(parts[1], None)
                    op = safe_float(parts[5], None)
                    hi = safe_float(parts[6], None)
                    lo = safe_float(parts[7], None)
                    vol = safe_float(parts[10], 0.0) or 0.0
                    prev = safe_float(parts[26], None)
                elif sc_key.startswith("hf_") and len(parts) >= 14:
                    price = safe_float(parts[0], None)
                    hi = safe_float(parts[4], None)
                    lo = safe_float(parts[5], None)
                    prev = safe_float(parts[7], None)
                    op = safe_float(parts[8], None)
                    nm = parts[13] or sym
                    if price is None or price <= 0:
                        price = prev
                elif (sc_key == "DINIW" or sc_key.startswith("fx_")) and len(parts) >= 10:
                    price = safe_float(parts[1], None)
                    prev = safe_float(parts[3], None)
                    op = safe_float(parts[5], None)
                    hi = safe_float(parts[6], None)
                    lo = safe_float(parts[7], None)
                    nm = parts[9] or sym
                    if price is None or price <= 0:
                        price = prev
                if price is None or price <= 0:
                    continue
                chg = round(price - prev, 4) if (prev and prev > 0) else 0.0
                pct = round((chg / prev) * 100.0, 2) if (prev and prev > 0) else 0.0
                out[sym] = UnifiedQuote(
                    symbol=sym,
                    secid=to_eastmoney_secid(sym),
                    name=nm,
                    market=mkt,
                    price=round(price, 4),
                    chg=chg,
                    pct=pct,
                    open=op,
                    high=hi,
                    low=lo,
                    prev_close=prev,
                    volume=vol,
                    amount=amt,
                    spark=[prev, price] if (prev and price) else [],
                    quote_time=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                    source="sina",
                )
        return out

    def fetch_sectors(self, *, limit: int = 35, **kwargs: Any) -> list[dict[str, Any]]:
        url = "https://vip.stock.finance.sina.com.cn/q/view/newSinaHy.php"
        txt = http_get_text(url, headers=self._HEADERS, timeout=10.0, encoding="gbk")
        m = re.search(r"=\s*(\{.*\})", txt, re.S)
        if not m:
            return []
        raw_map = json.loads(m.group(1))
        rows: list[dict[str, Any]] = []
        for code, val in raw_map.items():
            parts = str(val).split(",")
            if len(parts) < 13:
                continue
            rows.append({
                "code": code,
                "name": parts[1],
                "stock_count": int(safe_float(parts[2], 0) or 0),
                "price": round(safe_float(parts[3], 0.0) or 0.0, 2),
                "chg": round(safe_float(parts[4], 0.0) or 0.0, 2),
                "pct": round(safe_float(parts[5], 0.0) or 0.0, 2),
                "amount": round(safe_float(parts[7], 0.0) or 0.0, 2),
                "net_inflow": None,
                "lead_stock": parts[12] if len(parts) > 12 else "",
                "lead_pct": round(safe_float(parts[9], 0.0) or 0.0, 2),
                "source": "sina",
            })
        rows.sort(key=lambda x: x["pct"], reverse=True)
        return rows[: max(5, limit)]

    def fetch_movers(self, *, limit: int = 10, **kwargs: Any) -> dict[str, list[dict[str, Any]]]:
        lim = max(5, min(30, int(limit or 10)))

        def _q(sort_key: str, asc: int) -> list[dict[str, Any]]:
            qs = urllib.parse.urlencode({
                "page": "1",
                "num": str(lim),
                "sort": sort_key,
                "asc": str(asc),
                "node": "hs_a",
                "symbol": "",
                "_s_r_a": "page",
            })
            url = f"https://vip.stock.finance.sina.com.cn/quotes_service/api/json_v2.php/Market_Center.getHQNodeData?{qs}"
            rows = http_get_json(url, headers=self._HEADERS, timeout=8.0)
            out_list: list[dict[str, Any]] = []
            if not isinstance(rows, list):
                return out_list
            for r in rows:
                sc = str(r.get("symbol") or "").strip()
                if not sc:
                    continue
                sym, _mkt, _ac = canonicalize(sc)
                price = safe_float(r.get("trade"), None)
                if price is None or price <= 0:
                    continue
                out_list.append({
                    "secid": to_eastmoney_secid(sym),
                    "symbol": sym,
                    "name": str(r.get("name") or sym),
                    "price": round(price, 4),
                    "pct": round(safe_float(r.get("changepercent"), 0.0) or 0.0, 2),
                    "chg": round(safe_float(r.get("pricechange"), 0.0) or 0.0, 4),
                    "amount": round(safe_float(r.get("amount"), 0.0) or 0.0, 2),
                })
            return out_list

        return {
            "gainers": _q("changepercent", 0),
            "losers": _q("changepercent", 1),
            "active": _q("amount", 0),
        }


# ---------------------------------------------------------------------------
# 3. Xueqiu (雪球 — auto anonymous cookie)
# ---------------------------------------------------------------------------
_XQ_LOCK = threading.Lock()
_XQ_COOKIE = ""
_XQ_COOKIE_AT = 0.0


def _ensure_xq_cookie(proxy_url: str = "") -> str:
    global _XQ_COOKIE, _XQ_COOKIE_AT
    now = time.time()
    with _XQ_LOCK:
        if _XQ_COOKIE and (now - _XQ_COOKIE_AT) < 1800:
            return _XQ_COOKIE
        req = urllib.request.Request("https://xueqiu.com/", headers={"User-Agent": DEFAULT_UA})
        opener = (
            urllib.request.build_opener(urllib.request.ProxyHandler({"http": proxy_url, "https": proxy_url}))
            if proxy_url
            else urllib.request.build_opener()
        )
        try:
            with opener.open(req, timeout=8.0) as resp:
                cookies = resp.headers.get_all("Set-Cookie") or []
                pairs = [c.split(";", 1)[0] for c in cookies if "=" in c]
                if pairs:
                    _XQ_COOKIE = "; ".join(pairs)
                    _XQ_COOKIE_AT = now
        except Exception:
            pass
        return _XQ_COOKIE


class XueqiuProvider(BaseDataProvider):
    name = "xueqiu"
    label = "雪球 (内置免费)"
    is_builtin = True
    priority = 65
    min_interval_sec = 0.15
    markets = {"CN_STOCK", "CN_ETF", "HK_STOCK", "US_STOCK", "US_ETF"}
    capabilities = {"realtime_quote"}

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        cookie = _ensure_xq_cookie(self.proxy_url)
        if not cookie:
            return {}
        code_map: dict[str, tuple[str, str]] = {}
        codes: list[str] = []
        for s in symbols:
            sym, mkt, _ = canonicalize(s)
            xc = to_xueqiu_code(sym)
            if xc and xc not in code_map:
                code_map[xc] = (sym, mkt)
                codes.append(xc)
        if not codes:
            return {}

        out: dict[str, UnifiedQuote] = {}
        hdrs = {"Cookie": cookie, "Referer": "https://xueqiu.com/"}
        for i in range(0, len(codes), 30):
            chunk = codes[i : i + 30]
            url = f"https://stock.xueqiu.com/v5/stock/batch/quote.json?symbol={urllib.parse.quote(','.join(chunk))}"
            try:
                d = http_get_json(url, headers=hdrs, timeout=8.0, proxy_url=self.proxy_url)
            except Exception:
                continue
            for item in ((d or {}).get("data") or {}).get("items") or []:
                q = (item or {}).get("quote") or {}
                xc = str(q.get("symbol") or "")
                if xc not in code_map:
                    continue
                sym, mkt = code_map[xc]
                price = safe_float(q.get("current"), None)
                prev = safe_float(q.get("last_close"), None)
                if price is None:
                    price = prev
                if price is None:
                    continue
                out[sym] = UnifiedQuote(
                    symbol=sym,
                    secid=to_eastmoney_secid(sym),
                    name=str(q.get("name") or sym),
                    market=mkt,
                    price=round(price, 4),
                    chg=round(safe_float(q.get("chg"), 0.0) or 0.0, 4),
                    pct=round(safe_float(q.get("percent"), 0.0) or 0.0, 2),
                    open=safe_float(q.get("open"), None),
                    high=safe_float(q.get("high"), None),
                    low=safe_float(q.get("low"), None),
                    prev_close=prev,
                    volume=safe_float(q.get("volume"), 0.0) or 0.0,
                    amount=safe_float(q.get("amount"), 0.0) or 0.0,
                    turnover_rate=safe_float(q.get("turnover_rate"), None),
                    pe_ttm=safe_float(q.get("pe_ttm"), None),
                    pb=safe_float(q.get("pb"), None),
                    total_mv=safe_float(q.get("market_capital"), None),
                    circ_mv=safe_float(q.get("float_market_capital"), None),
                    spark=[prev, price] if (prev and price) else [],
                    quote_time=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                    source="xueqiu",
                )
        return out


# ---------------------------------------------------------------------------
# 4. CNINFO 巨潮资讯网 (Official CSRC A-share Disclosures & PDFs)
# ---------------------------------------------------------------------------
_CNINFO_ORG_LOCK = threading.Lock()
_CNINFO_ORG_MAP: dict[str, tuple[str, str]] = {}  # code6 -> (orgId, column)


def _cninfo_lookup_org(code6: str) -> tuple[str, str]:
    with _CNINFO_ORG_LOCK:
        if code6 in _CNINFO_ORG_MAP:
            return _CNINFO_ORG_MAP[code6]
    try:
        d = http_post_form_json(
            "http://www.cninfo.com.cn/new/information/topSearch/query",
            {"keyWord": code6, "maxNum": "5"},
            headers={"Referer": "http://www.cninfo.com.cn/new/index"},
            timeout=8.0,
        )
        if isinstance(d, list):
            for it in d:
                if str(it.get("code") or "") == code6 and it.get("orgId"):
                    cat = str(it.get("category") or "")
                    col = "szse" if "深" in cat or code6.startswith(("0", "3")) else ("bj" if code6.startswith(("4", "8", "92")) else "sse")
                    pair = (str(it["orgId"]), col)
                    with _CNINFO_ORG_LOCK:
                        _CNINFO_ORG_MAP[code6] = pair
                    return pair
    except Exception:
        pass
    col = "szse" if code6.startswith(("0", "3")) else "sse"
    return "", col


class CninfoProvider(BaseDataProvider):
    name = "cninfo"
    label = "巨潮资讯网 (官方免费公告)"
    is_builtin = True
    priority = 25
    min_interval_sec = 0.15
    markets = {"CN_STOCK", "CN_ETF"}
    capabilities = {"announcements"}

    def fetch_announcements(
        self,
        symbol: str,
        *,
        limit: int = 20,
        **kwargs: Any,
    ) -> list[UnifiedAnnouncement]:
        sym, mkt, _ = canonicalize(symbol)
        if mkt not in ("CN_STOCK", "CN_ETF") or "." not in sym:
            return []
        code6 = sym.split(".", 1)[0]
        org_id, col = _cninfo_lookup_org(code6)
        stock_param = f"{code6},{org_id}" if org_id else code6
        plate = "sz" if col == "szse" else ("bj" if col == "bj" else "sh")
        d = http_post_form_json(
            "http://www.cninfo.com.cn/new/hisAnnouncement/query",
            {
                "stock": stock_param,
                "tabName": "fulltext",
                "pageSize": str(max(5, min(50, limit))),
                "pageNum": "1",
                "column": col,
                "plate": plate,
                "isHLtitle": "false",
            },
            headers={
                "Referer": "http://www.cninfo.com.cn/new/commonUrl/pageOfSearch?url=disclosure/list/search",
                "X-Requested-With": "XMLHttpRequest",
            },
            timeout=10.0,
        )
        anns = (d or {}).get("announcements") or []
        out: list[UnifiedAnnouncement] = []
        for a in anns[:limit]:
            aid = str(a.get("announcementId") or "")
            title = re.sub(r"<[^>]+>", "", str(a.get("announcementTitle") or "")).strip()
            if not title:
                continue
            ts_ms = a.get("announcementTime")
            pub_dt = normalize_datetime_str(ts_ms, tz_offset_hours=8) if ts_ms else ""
            ann_d = pub_dt[:10] if pub_dt else ""
            adj_url = str(a.get("adjunctUrl") or "").lstrip("/")
            full_url = f"http://static.cninfo.com.cn/{adj_url}" if adj_url else ""
            out.append(
                UnifiedAnnouncement(
                    symbol=sym,
                    ann_id=aid or f"cninfo:{code6}:{ann_d}:{hash(title) & 0xFFFFFFFF:x}",
                    title=title,
                    ann_date=ann_d,
                    publish_time=pub_dt,
                    category=str(a.get("announcementTypeName") or "公告"),
                    url=full_url,
                    source="cninfo",
                )
            )
        return out
