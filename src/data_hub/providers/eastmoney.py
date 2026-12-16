from __future__ import annotations

"""
Built-in Free Provider: EastMoney (东方财富 push2 / push2his / datacenter-web).

Zero-config, pure HTTP, covers:
- A-share / HK / US / Global daily bars & 5m bars (`push2his.eastmoney.com`)
- Batch real-time quotes with valuation & turnover (`push2.eastmoney.com`)
- Full A-share stock list with real-time daily_basic snapshot (`push2.eastmoney.com/api/qt/clist/get`)
- A-share PIT financial indicators (`datacenter-web.eastmoney.com`, `NOTICE_DATE` + `REPORT_DATE`)
- A-share historical capital flow (`push2his.eastmoney.com/api/qt/stock/fflow/daykline/get`)
- A-share Shenwan L1 sectors & market movers (gainers / losers / active)
"""

import datetime
import urllib.parse
from typing import Any

from ..base import BaseDataProvider
from ..http_client import http_get_json
from ..schema import (
    UnifiedBar,
    UnifiedFundamental,
    UnifiedMoneyFlow,
    UnifiedQuote,
    convert_tz_datetime_str,
    normalize_date_str,
    normalize_datetime_str,
    safe_float,
)
from ..symbols import canonicalize, to_eastmoney_secid

EM_HEADERS = {
    "Referer": "https://quote.eastmoney.com/",
}


def _adj_to_fqt(adj: Any, default: int = 1) -> int:
    s = str(adj or "").strip().lower()
    if s in ("none", "raw"):
        return 0
    if s == "hfq":
        return 2
    if s == "qfq":
        return 1
    return default


class EastMoneyProvider(BaseDataProvider):
    native_adj = True
    name = "eastmoney"
    label = "东方财富 (内置免费)"
    is_builtin = True
    priority = 30
    min_interval_sec = 0.08
    markets = {"CN_STOCK", "CN_ETF", "CN_INDEX", "HK_STOCK", "US_STOCK", "US_ETF", "GLOBAL"}
    capabilities = {
        "bars_1d",
        "bars_5m",
        "realtime_quote",
        "fundamentals",
        "moneyflow",
        "stock_list",
        "sectors",
        "movers",
    }

    def _fetch_kline(
        self,
        symbol: str,
        klt: int,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        fqt: int = 1,
    ) -> list[UnifiedBar]:
        sym, mkt, _ = canonicalize(symbol)
        secid = to_eastmoney_secid(symbol)
        if not secid or secid.startswith(("CG.", "CBR.")):
            return []
        beg = start_date.strftime("%Y%m%d") if start_date else "19900101"
        end = end_date.strftime("%Y%m%d") if end_date else "20991231"
        is_intraday = klt in (5, 15, 30, 60)
        lmt = max(limit, 1200) if klt == 5 else (max(limit, 2000) if is_intraday else max(limit, 5000))
        qs = urllib.parse.urlencode({
            "secid": secid,
            "fields1": "f1,f2,f3,f4,f5,f6",
            "fields2": "f51,f52,f53,f54,f55,f56,f57,f58,f59,f60,f61",
            "klt": str(klt),
            "fqt": str(fqt),
            "beg": beg,
            "end": end,
            "lmt": str(min(lmt, 8000)),
        })
        url = f"https://push2his.eastmoney.com/api/qt/stock/kline/get?{qs}"
        d = http_get_json(url, headers=EM_HEADERS, timeout=12.0)
        data = (d or {}).get("data") or {}
        klines = data.get("klines") or []
        nm = str(data.get("name") or sym)
        iv = {5: "5m", 15: "15m", 30: "30m", 60: "60m"}.get(klt, "1d")
        is_raw = (fqt == 0)
        out: list[UnifiedBar] = []
        for line in klines:
            parts = str(line).split(",")
            if len(parts) < 6:
                continue
            dt_str = convert_tz_datetime_str(normalize_datetime_str(parts[0]), 8.0) if is_intraday else normalize_date_str(parts[0])
            if not dt_str:
                continue
            if start_date and dt_str[:10] < start_date.isoformat():
                continue
            if end_date and dt_str[:10] > end_date.isoformat():
                continue
            o = safe_float(parts[1], None)
            c = safe_float(parts[2], None)
            h = safe_float(parts[3], None)
            l = safe_float(parts[4], None)
            if c is None or c <= 0:
                continue
            v = safe_float(parts[5], 0.0) or 0.0
            amt = safe_float(parts[6], 0.0) if len(parts) > 6 else 0.0
            pct = safe_float(parts[8], 0.0) if len(parts) > 8 else 0.0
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
                    amount=round(amt or 0.0, 2),
                    adj_factor=1.0,
                    pct_chg=round(pct or 0.0, 4),
                    market=mkt,
                    name=nm,
                    source="eastmoney",
                    is_raw=is_raw,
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
        fqt: int = 1,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        fqt = _adj_to_fqt(kwargs.get("adj"), fqt)
        return self._fetch_kline(symbol, 101, start_date, end_date, limit=limit, fqt=fqt)

    def fetch_5m_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        fqt: int = 1,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        fqt = _adj_to_fqt(kwargs.get("adj"), fqt)
        iv = str(kwargs.get("interval") or "5m").strip().lower()
        klt = {"5m": 5, "15m": 15, "30m": 30, "60m": 60, "1h": 60}.get(iv, 5)
        return self._fetch_kline(symbol, klt, start_date, end_date, limit=limit, fqt=fqt)

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        out: dict[str, UnifiedQuote] = {}
        secid_map: dict[str, tuple[str, str]] = {}
        secids: list[str] = []
        for s in symbols:
            sid = to_eastmoney_secid(s)
            if not sid or sid.startswith(("CG.", "CBR.")):
                continue
            sym, mkt, _ = canonicalize(s)
            if sid not in secid_map:
                secid_map[sid] = (sym, mkt)
                secids.append(sid)
        if not secids:
            return out

        fields = "f2,f3,f4,f5,f6,f8,f9,f10,f12,f13,f14,f15,f16,f17,f18,f20,f21,f23"
        last_err: Exception | None = None
        for i in range(0, len(secids), 45):
            chunk = secids[i : i + 45]
            qs = urllib.parse.urlencode({
                "fltt": "2",
                "invt": "2",
                "fields": fields,
                "secids": ",".join(chunk),
            })
            url = f"https://push2.eastmoney.com/api/qt/ulist.np/get?{qs}"
            try:
                d = http_get_json(url, headers=EM_HEADERS, timeout=6.0)
            except Exception as e:
                last_err = e
                continue
            diffs = ((d or {}).get("data") or {}).get("diff") or []
            if isinstance(diffs, dict):
                diffs = list(diffs.values())
            for it in diffs:
                m_code = it.get("f13")
                code = str(it.get("f12") or "")
                if m_code is None or not code:
                    continue
                sid = f"{m_code}.{code}"
                sym, mkt = secid_map.get(sid) or canonicalize(sid)[:2]
                price = safe_float(it.get("f2"), None)
                prev = safe_float(it.get("f18"), None)
                if price is None:
                    price = prev
                if price is None:
                    continue
                chg = safe_float(it.get("f4"), 0.0) or 0.0
                pct = safe_float(it.get("f3"), 0.0) or 0.0
                spark = [prev, price] if (prev is not None and price is not None) else []
                q = UnifiedQuote(
                    symbol=sym,
                    secid=sid,
                    name=str(it.get("f14") or sym),
                    market=mkt,
                    price=round(price, 4),
                    chg=round(chg, 4),
                    pct=round(pct, 2),
                    open=safe_float(it.get("f17"), None),
                    high=safe_float(it.get("f15"), None),
                    low=safe_float(it.get("f16"), None),
                    prev_close=prev,
                    volume=safe_float(it.get("f5"), 0.0) or 0.0,
                    amount=safe_float(it.get("f6"), 0.0) or 0.0,
                    turnover_rate=safe_float(it.get("f8"), None),
                    pe_ttm=safe_float(it.get("f9"), None),
                    volume_ratio=safe_float(it.get("f10"), None),
                    total_mv=safe_float(it.get("f20"), None),
                    circ_mv=safe_float(it.get("f21"), None),
                    pb=safe_float(it.get("f23"), None),
                    spark=spark,
                    quote_time=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                    source="eastmoney",
                )
                out[sym] = q
        if not out and last_err is not None:
            raise last_err
        return out

    def fetch_stock_list(
        self,
        market: str = "CN_STOCK",
        *,
        include_delisted: bool = False,
        **kwargs: Any,
    ) -> list[dict[str, Any]]:
        fs_map = {
            "CN_STOCK": "m:0+t:6,m:0+t:80,m:1+t:2,m:1+t:23,m:0+t:81+s:2048",
            "CN_ETF": "b:MK0021,b:MK0022,b:MK0023,b:MK0024",
            "HK_STOCK": "m:116+t:3,m:116+t:4",
            "US_STOCK": "m:105,m:106,m:107",
        }
        fs = fs_map.get(market, fs_map["CN_STOCK"])
        out: list[dict[str, Any]] = []
        page = 1
        page_size = 500
        while page <= 20:
            qs = urllib.parse.urlencode({
                "pn": str(page),
                "pz": str(page_size),
                "po": "1",
                "np": "1",
                "fltt": "2",
                "invt": "2",
                "fid": "f3",
                "fs": fs,
                "fields": "f2,f3,f5,f6,f8,f9,f10,f12,f13,f14,f20,f21,f23,f100",
            })
            url = f"https://push2.eastmoney.com/api/qt/clist/get?{qs}"
            d = http_get_json(url, headers=EM_HEADERS, timeout=12.0)
            data = (d or {}).get("data") or {}
            diffs = data.get("diff") or []
            if not diffs:
                break
            for it in diffs:
                m_code = it.get("f13")
                code = str(it.get("f12") or "")
                if m_code is None or not code:
                    continue
                sid = f"{m_code}.{code}"
                sym, mkt, _ = canonicalize(sid)
                out.append({
                    "symbol": sym,
                    "secid": sid,
                    "name": str(it.get("f14") or sym),
                    "market": mkt or market,
                    "industry": str(it.get("f100") or "综合"),
                    "price": safe_float(it.get("f2"), None),
                    "pct": safe_float(it.get("f3"), None),
                    "volume": safe_float(it.get("f5"), 0.0),
                    "amount": safe_float(it.get("f6"), 0.0),
                    "turnover_rate_f": safe_float(it.get("f8"), None),
                    "pe_ttm": safe_float(it.get("f9"), None),
                    "volume_ratio": safe_float(it.get("f10"), None),
                    "total_mv": safe_float(it.get("f20"), None),
                    "circ_mv": safe_float(it.get("f21"), None),
                    "pb": safe_float(it.get("f23"), None),
                    "is_active": 1,
                    "source": "eastmoney",
                })
            total = int(data.get("total") or 0)
            if len(out) >= total or len(diffs) < page_size:
                break
            page += 1
        return out

    def fetch_fundamentals(
        self,
        symbol: str,
        start_date: datetime.date | None = None,
        end_date: datetime.date | None = None,
        *,
        limit: int = 24,
        **kwargs: Any,
    ) -> list[UnifiedFundamental]:
        """Fetch free A-share PIT quarterly financial indicators from EastMoney DataCenter."""
        sym, mkt, _ = canonicalize(symbol)
        if mkt != "CN_STOCK" or "." not in sym:
            return []
        qs = urllib.parse.urlencode({
            "reportName": "RPT_F10_FINANCE_MAINFINADATA",
            "columns": "SECUCODE,REPORT_DATE,NOTICE_DATE,ROEJQ,ROEKCJQ,ZZCJLL,XSMLL,XSJLL,ZCFZL,LD,TOTALOPERATEREVETZ,PARENTNETPROFITTZ,MGJYXJJE,EPSJB,BPS,TOTALOPERATEREVE,PARENTNETPROFIT",
            "filter": f'(SECUCODE="{sym}")',
            "pageNumber": "1",
            "pageSize": str(max(4, min(60, limit))),
            "sortTypes": "-1",
            "sortColumns": "REPORT_DATE",
            "source": "HSF10",
            "client": "PC",
        })
        url = f"https://datacenter-web.eastmoney.com/api/data/v1/get?{qs}"
        d = http_get_json(url, headers=EM_HEADERS, timeout=12.0)
        rows = (((d or {}).get("result") or {}).get("data")) or []
        out: list[UnifiedFundamental] = []
        for r in rows:
            ed = normalize_date_str(r.get("REPORT_DATE"))
            ad = normalize_date_str(r.get("NOTICE_DATE")) or ed
            if not ed:
                continue
            if start_date and ed < start_date.isoformat():
                continue
            if end_date and ed > end_date.isoformat():
                continue
            out.append(
                UnifiedFundamental(
                    symbol=sym,
                    ann_date=ad,
                    end_date=ed,
                    roe=safe_float(r.get("ROEJQ"), None),
                    roe_dt=safe_float(r.get("ROEKCJQ"), None),
                    roa=safe_float(r.get("ZZCJLL"), None),
                    grossprofit_margin=safe_float(r.get("XSMLL"), None),
                    netprofit_margin=safe_float(r.get("XSJLL"), None),
                    debt_to_assets=safe_float(r.get("ZCFZL"), None),
                    current_ratio=safe_float(r.get("LD"), None),
                    or_yoy=safe_float(r.get("TOTALOPERATEREVETZ"), None),
                    netprofit_yoy=safe_float(r.get("PARENTNETPROFITTZ"), None),
                    ocfps=safe_float(r.get("MGJYXJJE"), None),
                    eps=safe_float(r.get("EPSJB"), None),
                    bps=safe_float(r.get("BPS"), None),
                    revenue=safe_float(r.get("TOTALOPERATEREVE"), None),
                    net_income=safe_float(r.get("PARENTNETPROFIT"), None),
                    source="eastmoney_datacenter",
                )
            )
        return out

    def fetch_moneyflow(
        self,
        symbol: str,
        *,
        limit: int = 60,
        **kwargs: Any,
    ) -> list[UnifiedMoneyFlow]:
        sym, mkt, _ = canonicalize(symbol)
        if mkt not in ("CN_STOCK", "CN_ETF"):
            return []
        secid = to_eastmoney_secid(sym)
        qs = urllib.parse.urlencode({
            "lmt": str(max(5, min(250, limit))),
            "klt": "101",
            "secid": secid,
            "fields1": "f1,f2,f3,f7",
            "fields2": "f51,f52,f53,f54,f55,f56,f57,f58,f59,f60,f61,f62,f63",
        })
        url = f"https://push2his.eastmoney.com/api/qt/stock/fflow/daykline/get?{qs}"
        d = http_get_json(url, headers=EM_HEADERS, timeout=10.0)
        klines = (((d or {}).get("data") or {}).get("klines")) or []
        out: list[UnifiedMoneyFlow] = []
        for line in klines:
            p = str(line).split(",")
            if len(p) < 7:
                continue
            dt = normalize_date_str(p[0])
            if not dt:
                continue
            out.append(
                UnifiedMoneyFlow(
                    symbol=sym,
                    trade_date=dt,
                    main_net_inflow=safe_float(p[1], 0.0) or 0.0,
                    small_net=safe_float(p[2], 0.0) or 0.0,
                    medium_net=safe_float(p[3], 0.0) or 0.0,
                    large_net=safe_float(p[4], 0.0) or 0.0,
                    super_large_net=safe_float(p[5], 0.0) or 0.0,
                    main_net_pct=safe_float(p[6], 0.0) or 0.0,
                    source="eastmoney",
                )
            )
        return out

    def fetch_movers(self, *, limit: int = 10, **kwargs: Any) -> dict[str, list[dict[str, Any]]]:
        lim = max(5, min(30, int(limit or 10)))

        def _query(fid: str, po: int) -> list[dict[str, Any]]:
            qs = urllib.parse.urlencode({
                "pn": "1",
                "pz": str(lim),
                "po": str(po),
                "np": "1",
                "fltt": "2",
                "invt": "2",
                "fid": fid,
                "fs": "m:0+t:6,m:0+t:80,m:1+t:2,m:1+t:23",
                "fields": "f2,f3,f4,f6,f12,f13,f14",
            })
            d = http_get_json(f"https://push2.eastmoney.com/api/qt/clist/get?{qs}", headers=EM_HEADERS, timeout=10.0)
            diffs = ((d or {}).get("data") or {}).get("diff") or []
            rows = []
            for it in diffs:
                code = str(it.get("f12") or "")
                m_code = it.get("f13")
                if not code or m_code is None:
                    continue
                sid = f"{m_code}.{code}"
                sym, _, _ = canonicalize(sid)
                price = safe_float(it.get("f2"), None)
                if price is None:
                    continue
                rows.append({
                    "secid": sid,
                    "symbol": sym,
                    "name": str(it.get("f14") or sym),
                    "price": round(price, 3),
                    "pct": round(safe_float(it.get("f3"), 0.0) or 0.0, 2),
                    "chg": round(safe_float(it.get("f4"), 0.0) or 0.0, 3),
                    "amount": round(safe_float(it.get("f6"), 0.0) or 0.0, 2),
                    "source": "eastmoney",
                })
            return rows

        return {
            "gainers": _query("f3", 1),
            "losers": _query("f3", 0),
            "active": _query("f6", 1),
        }
