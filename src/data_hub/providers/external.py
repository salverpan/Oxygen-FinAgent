from __future__ import annotations

"""
Optional External API Providers & Declarative Field-Binding Adapter (`hub_binding`).

Design contract (per user architecture):
1. Tushare, FMP, Finnhub, and ANY future user-added external API are strictly OPTIONAL
   external APIs read dynamically from `config.json -> api_connectors`.
2. When configured and healthy, they plug into high-priority slots to accelerate batch
   syncs, supply institutional PIT fundamentals/valuation/limits, or enrich HK/US coverage.
3. When NOT configured or circuit-broken, the Data Foundation seamlessly runs on its
   zero-config built-in free providers.
4. Any future external API connector can mount straight into the Data Foundation simply by
   declaring a `hub_binding` (or list of bindings) mapping its JSON response fields onto
   our published canonical schemas (`HUB_BINDING_SCHEMAS`).
"""

import base64
import datetime
import urllib.parse
from typing import Any

from ..base import BaseDataProvider
from ..http_client import http_get_json, http_post_json
from ..schema import (
    UnifiedAnnouncement,
    UnifiedBar,
    UnifiedFundamental,
    UnifiedMoneyFlow,
    UnifiedQuote,
    normalize_date_str,
    normalize_datetime_str,
    safe_float,
)
from ..symbols import (
    canonicalize,
    provider_external_code,
    to_eastmoney_secid,
    to_tushare_target,
)


# ---------------------------------------------------------------------------
# 1. Optional External API: Tushare (Tushare Pro or compatible gateway)
# ---------------------------------------------------------------------------
class TushareExternalProvider(BaseDataProvider):
    name = "ext:tushare"
    label = "Tushare (可选外部 API)"
    is_builtin = False
    priority = 10
    min_interval_sec = 0.03
    markets = {"CN_STOCK", "CN_ETF", "CN_INDEX", "HK_STOCK", "GLOBAL"}
    capabilities = {
        "bars_1d",
        "realtime_quote",
        "fundamentals",
        "daily_basic",
        "stk_limit",
        "moneyflow",
        "stock_list",
        "trade_cal",
        "batch_cn_daily",
    }

    def __init__(self, base_url: str, token: str, *, label: str = "", proxy_url: str = ""):
        super().__init__(proxy_url=proxy_url)
        self.base_url = (base_url or "").strip().rstrip("/")
        self.token = (token or "").strip()
        if label:
            self.label = f"{label} (可选外部 API)"

    def is_available(self) -> bool:
        return bool(self.base_url and self.token)

    def call_api(
        self,
        api_name: str,
        params: dict[str, Any] | None = None,
        fields: str = "",
        timeout: float = 20.0,
    ) -> tuple[list[dict[str, Any]], str]:
        if not self.is_available():
            return [], "Tushare 未配置"
        payload: dict[str, Any] = {
            "api_name": api_name,
            "token": self.token,
            "params": params or {},
        }
        if fields:
            payload["fields"] = fields
        d = http_post_json(self.base_url + "/", payload, timeout=timeout)
        if not isinstance(d, dict):
            return [], "响应格式异常"
        if d.get("code") not in (0, None):
            return [], str(d.get("msg") or f"code={d.get('code')}")
        data = d.get("data") or {}
        flds = data.get("fields") or []
        items = data.get("items") or []
        if not flds or not items:
            return [], ""
        return [dict(zip(flds, row)) for row in items], ""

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
        tgt = to_tushare_target(sym)
        if not tgt:
            return []
        api_name, ts_code = tgt
        secid = to_eastmoney_secid(sym)
        p = {
            "ts_code": ts_code,
            "start_date": start_date.strftime("%Y%m%d"),
            "end_date": end_date.strftime("%Y%m%d"),
        }
        rows, err = self.call_api(api_name, p)
        if err or not rows:
            return []
        af_map: dict[str, float] = {}
        if raw_with_factor and api_name == "daily":
            # Fetch a lookback window so the cumulative factor for recent dates can be
            # carried forward when the vendor's adj_factor table lags behind daily bars.
            af_params = dict(p)
            lookback = start_date - datetime.timedelta(days=120)
            af_params["start_date"] = lookback.strftime("%Y%m%d")
            af_rows, _ = self.call_api("adj_factor", af_params, fields="trade_date,adj_factor")
            for r in af_rows:
                td = normalize_date_str(r.get("trade_date"))
                af = safe_float(r.get("adj_factor"), None)
                if td and af and af > 0:
                    af_map[td] = af

        af_dates = sorted(af_map)
        rows.sort(key=lambda r: str(r.get("trade_date") or ""))
        out: list[UnifiedBar] = []
        last_af = 0.0
        af_cursor = 0
        for r in rows:
            dt = normalize_date_str(r.get("trade_date"))
            c = safe_float(r.get("close"), None)
            if not dt or c is None or c <= 0:
                continue
            o = safe_float(r.get("open"), c)
            h = safe_float(r.get("high"), c)
            l = safe_float(r.get("low"), c)
            v = safe_float(r.get("vol"), 0.0) or 0.0
            amt = (safe_float(r.get("amount"), 0.0) or 0.0) * 1000.0
            pct = safe_float(r.get("pct_chg"), 0.0) or 0.0
            while af_cursor < len(af_dates) and af_dates[af_cursor] <= dt:
                last_af = af_map[af_dates[af_cursor]]
                af_cursor += 1
            af_ok = dt in af_map or last_af > 0
            # Never silently default a missing factor to 1.0: that poisons latest_af and
            # makes every older qfq price jump by the full cumulative adjustment ratio.
            af = af_map.get(dt, last_af if last_af > 0 else 1.0)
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
                    source="ext:tushare",
                    is_raw=(api_name == "daily" and raw_with_factor and af_ok),
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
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
        if not self.is_available():
            return []
        sym, mkt, _ = canonicalize(symbol)
        if mkt != "CN_STOCK":
            return []
        p: dict[str, Any] = {"ts_code": sym}
        if start_date:
            p["start_date"] = start_date.strftime("%Y%m%d")
        if end_date:
            p["end_date"] = end_date.strftime("%Y%m%d")
        flds = (
            "ts_code,ann_date,end_date,roe,roe_dt,roa,grossprofit_margin,"
            "netprofit_margin,debt_to_assets,current_ratio,or_yoy,netprofit_yoy,ocfps,eps,bps"
        )
        rows, err = self.call_api("fina_indicator", p, fields=flds)
        if err or not rows:
            return []
        out: list[UnifiedFundamental] = []
        for r in rows[:limit]:
            ed = normalize_date_str(r.get("end_date"))
            ad = normalize_date_str(r.get("ann_date")) or ed
            if not ed:
                continue
            out.append(
                UnifiedFundamental(
                    symbol=sym,
                    ann_date=ad,
                    end_date=ed,
                    roe=safe_float(r.get("roe"), None),
                    roe_dt=safe_float(r.get("roe_dt"), None),
                    roa=safe_float(r.get("roa"), None),
                    grossprofit_margin=safe_float(r.get("grossprofit_margin"), None),
                    netprofit_margin=safe_float(r.get("netprofit_margin"), None),
                    debt_to_assets=safe_float(r.get("debt_to_assets"), None),
                    current_ratio=safe_float(r.get("current_ratio"), None),
                    or_yoy=safe_float(r.get("or_yoy"), None),
                    netprofit_yoy=safe_float(r.get("netprofit_yoy"), None),
                    ocfps=safe_float(r.get("ocfps"), None),
                    eps=safe_float(r.get("eps"), None),
                    bps=safe_float(r.get("bps"), None),
                    source="ext:tushare",
                )
            )
        return out

    def fetch_moneyflow(self, symbol: str, *, limit: int = 60, **kwargs: Any) -> list[UnifiedMoneyFlow]:
        if not self.is_available():
            return []
        sym, mkt, _ = canonicalize(symbol)
        if mkt != "CN_STOCK":
            return []
        end_d = datetime.date.today()
        start_d = end_d - datetime.timedelta(days=max(90, limit * 2))
        rows, err = self.call_api(
            "moneyflow",
            {"ts_code": sym, "start_date": start_d.strftime("%Y%m%d"), "end_date": end_d.strftime("%Y%m%d")},
        )
        if err or not rows:
            return []
        rows.sort(key=lambda r: str(r.get("trade_date") or ""))
        out: list[UnifiedMoneyFlow] = []
        for r in rows[-limit:]:
            dt = normalize_date_str(r.get("trade_date"))
            if not dt:
                continue
            # Tushare moneyflow amounts are in 万元 -> convert to 元 (*10000)
            elg = ((safe_float(r.get("buy_elg_amount"), 0.0) or 0.0) - (safe_float(r.get("sell_elg_amount"), 0.0) or 0.0)) * 10000.0
            lg = ((safe_float(r.get("buy_lg_amount"), 0.0) or 0.0) - (safe_float(r.get("sell_lg_amount"), 0.0) or 0.0)) * 10000.0
            md = ((safe_float(r.get("buy_md_amount"), 0.0) or 0.0) - (safe_float(r.get("sell_md_amount"), 0.0) or 0.0)) * 10000.0
            sm = ((safe_float(r.get("buy_sm_amount"), 0.0) or 0.0) - (safe_float(r.get("sell_sm_amount"), 0.0) or 0.0)) * 10000.0
            out.append(
                UnifiedMoneyFlow(
                    symbol=sym,
                    trade_date=dt,
                    main_net_inflow=round(elg + lg, 2),
                    super_large_net=round(elg, 2),
                    large_net=round(lg, 2),
                    medium_net=round(md, 2),
                    small_net=round(sm, 2),
                    source="ext:tushare",
                )
            )
        return out

    def fetch_stock_list(
        self,
        market: str = "CN_STOCK",
        *,
        include_delisted: bool = False,
        **kwargs: Any,
    ) -> list[dict[str, Any]]:
        if not self.is_available() or market != "CN_STOCK":
            return []
        statuses = ("L", "D", "P") if include_delisted else ("L",)
        out: list[dict[str, Any]] = []
        for st in statuses:
            rows, _ = self.call_api("stock_basic", {"list_status": st}, "ts_code,name,industry,market,list_date")
            for r in rows:
                tc = str(r.get("ts_code") or "")
                if not tc:
                    continue
                out.append({
                    "symbol": tc,
                    "secid": to_eastmoney_secid(tc),
                    "name": str(r.get("name") or tc),
                    "market": "CN_STOCK",
                    "industry": str(r.get("industry") or "综合"),
                    "list_date": normalize_date_str(r.get("list_date")),
                    "is_active": 1 if st == "L" else 0,
                    "source": "ext:tushare",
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
        rows, _ = self.call_api(
            "trade_cal",
            {
                "exchange": exchange,
                "start_date": start_date.strftime("%Y%m%d"),
                "end_date": end_date.strftime("%Y%m%d"),
                "is_open": "1",
            },
            "cal_date,is_open",
        )
        return sorted({normalize_date_str(r.get("cal_date")) for r in rows if str(r.get("is_open") or "") == "1" and r.get("cal_date")})


# ---------------------------------------------------------------------------
# 2. Optional External API: Financial Modeling Prep (FMP)
# ---------------------------------------------------------------------------
class FmpExternalProvider(BaseDataProvider):
    name = "ext:fmp"
    label = "FMP (可选外部 API · 美股增强)"
    is_builtin = False
    priority = 15
    min_interval_sec = 0.15
    markets = {"US_STOCK", "US_ETF"}
    capabilities = {"bars_1d", "realtime_quote", "fundamentals"}

    def __init__(self, base_url: str, api_key: str, *, proxy_url: str = ""):
        super().__init__(proxy_url=proxy_url)
        self.base_url = (base_url or "https://financialmodelingprep.com").strip().rstrip("/")
        self.api_key = (api_key or "").strip()

    def is_available(self) -> bool:
        return bool(self.base_url and self.api_key)

    def _get(self, path: str, params: dict[str, Any] | None = None) -> Any:
        q = dict(params or {})
        q["apikey"] = self.api_key
        url = f"{self.base_url}{path}?{urllib.parse.urlencode(q)}"
        return http_get_json(url, timeout=12.0, proxy_url=self.proxy_url)

    def fetch_daily_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        if not self.is_available():
            return []
        sym, mkt, _ = canonicalize(symbol)
        if mkt not in ("US_STOCK", "US_ETF"):
            return []
        d = self._get(
            "/stable/historical-price-eod/full",
            {"symbol": sym, "from": start_date.isoformat(), "to": end_date.isoformat()},
        )
        rows = d if isinstance(d, list) else ((d or {}).get("historical") or [])
        secid = to_eastmoney_secid(sym)
        out: list[UnifiedBar] = []
        for r in reversed(rows):
            dt = normalize_date_str(r.get("date"))
            c = safe_float(r.get("close"), None)
            if not dt or c is None or c <= 0:
                continue
            o = safe_float(r.get("open"), c)
            h = safe_float(r.get("high"), c)
            l = safe_float(r.get("low"), c)
            v = safe_float(r.get("volume"), 0.0) or 0.0
            pct = safe_float(r.get("changePercent"), 0.0) or 0.0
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
                    amount=round(c * v, 2),
                    adj_factor=1.0,
                    pct_chg=round(pct, 4),
                    market=mkt,
                    name=sym,
                    source="ext:fmp",
                    is_raw=False,
                    currency="USD",
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        if not self.is_available():
            return {}
        out: dict[str, UnifiedQuote] = {}
        for s in symbols[:10]:
            sym, mkt, _ = canonicalize(s)
            if mkt not in ("US_STOCK", "US_ETF"):
                continue
            try:
                rows = self._get("/stable/quote", {"symbol": sym})
            except Exception:
                continue
            if not isinstance(rows, list) or not rows:
                continue
            r = rows[0]
            price = safe_float(r.get("price"), None)
            if price is None:
                continue
            prev = safe_float(r.get("previousClose"), None)
            out[sym] = UnifiedQuote(
                symbol=sym,
                secid=to_eastmoney_secid(sym),
                name=str(r.get("name") or sym),
                market=mkt,
                price=round(price, 4),
                chg=round(safe_float(r.get("change"), 0.0) or 0.0, 4),
                pct=round(safe_float(r.get("changePercentage") or r.get("changesPercentage"), 0.0) or 0.0, 2),
                open=safe_float(r.get("open"), None),
                high=safe_float(r.get("dayHigh"), None),
                low=safe_float(r.get("dayLow"), None),
                prev_close=prev,
                volume=safe_float(r.get("volume"), 0.0) or 0.0,
                pe_ttm=safe_float(r.get("pe"), None),
                total_mv=safe_float(r.get("marketCap"), None),
                spark=[prev, price] if (prev and price) else [],
                quote_time=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                source="ext:fmp",
                currency="USD",
            )
        return out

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
        if mkt != "US_STOCK":
            return []
        ratios = self._get("/stable/ratios", {"symbol": sym, "period": "quarter", "limit": str(min(24, limit))})
        incomes = self._get("/stable/income-statement", {"symbol": sym, "period": "quarter", "limit": str(min(24, limit))})
        inc_map = {normalize_date_str(x.get("date")): x for x in (incomes if isinstance(incomes, list) else [])}
        out: list[UnifiedFundamental] = []
        for r in (ratios if isinstance(ratios, list) else []):
            ed = normalize_date_str(r.get("date"))
            if not ed:
                continue
            inc = inc_map.get(ed) or {}
            ad = normalize_date_str(inc.get("filingDate") or r.get("filingDate")) or ed
            if start_date and ed < start_date.isoformat():
                continue
            if end_date and ed > end_date.isoformat():
                continue

            def _p100(v):
                x = safe_float(v, None)
                return round(x * 100.0, 4) if x is not None else None

            out.append(
                UnifiedFundamental(
                    symbol=sym,
                    ann_date=ad,
                    end_date=ed,
                    roe=_p100(r.get("returnOnEquity")),
                    roa=_p100(r.get("returnOnAssets")),
                    grossprofit_margin=_p100(r.get("grossProfitMargin")),
                    netprofit_margin=_p100(r.get("netProfitMargin")),
                    debt_to_assets=_p100(r.get("debtToAssetsRatio") or r.get("debtRatio")),
                    current_ratio=safe_float(r.get("currentRatio"), None),
                    eps=safe_float(inc.get("epsDiluted") or inc.get("eps"), None),
                    revenue=safe_float(inc.get("revenue"), None),
                    net_income=safe_float(inc.get("netIncome"), None),
                    source="ext:fmp",
                )
            )
        return out


# ---------------------------------------------------------------------------
# 3. Optional External API: Finnhub
# ---------------------------------------------------------------------------
class FinnhubExternalProvider(BaseDataProvider):
    name = "ext:finnhub"
    label = "Finnhub (可选外部 API · 美股)"
    is_builtin = False
    priority = 18
    min_interval_sec = 0.2
    markets = {"US_STOCK", "US_ETF"}
    capabilities = {"realtime_quote"}

    def __init__(self, base_url: str, token: str, *, proxy_url: str = ""):
        super().__init__(proxy_url=proxy_url)
        self.base_url = (base_url or "https://finnhub.io/api/v1").strip().rstrip("/")
        self.token = (token or "").strip()

    def is_available(self) -> bool:
        return bool(self.base_url and self.token)

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        if not self.is_available():
            return {}
        out: dict[str, UnifiedQuote] = {}
        for s in symbols[:10]:
            sym, mkt, _ = canonicalize(s)
            if mkt not in ("US_STOCK", "US_ETF"):
                continue
            url = f"{self.base_url}/quote?{urllib.parse.urlencode({'symbol': sym, 'token': self.token})}"
            try:
                r = http_get_json(url, timeout=8.0, proxy_url=self.proxy_url)
            except Exception:
                continue
            price = safe_float((r or {}).get("c"), None)
            if price is None or price <= 0:
                continue
            prev = safe_float(r.get("pc"), None)
            out[sym] = UnifiedQuote(
                symbol=sym,
                secid=to_eastmoney_secid(sym),
                name=sym,
                market=mkt,
                price=round(price, 4),
                chg=round(safe_float(r.get("d"), 0.0) or 0.0, 4),
                pct=round(safe_float(r.get("dp"), 0.0) or 0.0, 2),
                open=safe_float(r.get("o"), None),
                high=safe_float(r.get("h"), None),
                low=safe_float(r.get("l"), None),
                prev_close=prev,
                spark=[prev, price] if (prev and price) else [],
                quote_time=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                source="ext:finnhub",
                currency="USD",
            )
        return out


# ---------------------------------------------------------------------------
# 4. Generic Declarative External API Binding Adapter (`hub_binding`)
# ---------------------------------------------------------------------------
def _extract_by_path(obj: Any, path: str) -> Any:
    if not path:
        return obj
    cur = obj
    for part in path.split("."):
        if cur is None:
            return None
        if isinstance(cur, list):
            try:
                cur = cur[int(part)]
            except Exception:
                return None
        elif isinstance(cur, dict):
            cur = cur.get(part)
        else:
            return None
    return cur


def _extract_field(rec: dict[str, Any], spec: Any) -> Any:
    if isinstance(spec, str):
        return _extract_by_path(rec, spec) if "." in spec else rec.get(spec)
    if isinstance(spec, dict):
        src = str(spec.get("from") or spec.get("field") or "")
        val = _extract_by_path(rec, src) if "." in src else rec.get(src)
        if val is None and "default" in spec:
            return spec["default"]
        if val is not None and any(k in spec for k in ("scale", "divide", "offset")):
            num = safe_float(val, None)
            if num is None:
                return None
            if "scale" in spec and spec["scale"] is not None:
                num *= float(spec["scale"])
            if "divide" in spec and float(spec["divide"] or 0) != 0:
                num /= float(spec["divide"])
            if "offset" in spec and spec["offset"] is not None:
                num += float(spec["offset"])
            return num
        return val
    return None


class GenericExternalBindingProvider(BaseDataProvider):
    """
    Turns ANY external API connector in `config.json -> api_connectors` with a `hub_binding`
    into a first-class Data Foundation provider with zero code changes!
    """

    is_builtin = False

    def __init__(self, connector: dict[str, Any], binding: dict[str, Any], *, proxy_url: str = "", db_path: str = ""):
        super().__init__(proxy_url=proxy_url, config={"connector": connector, "binding": binding})
        self.connector = connector
        self.binding = binding
        self.db_path = db_path
        cname = str(connector.get("name") or connector.get("id") or "custom").strip()
        ds = str(binding.get("dataset") or "").strip()
        self.name = f"ext:bind:{cname.lower()}:{ds}"
        self.label = f"{cname} · {ds} (外部字段挂载)"
        self.priority = int(binding.get("priority") or 16)
        self.min_interval_sec = float(binding.get("min_interval_sec") or 0.1)
        mkts = binding.get("markets")
        self.markets = {str(m).upper() for m in mkts} if isinstance(mkts, list) and mkts else {
            "CN_STOCK", "CN_ETF", "CN_INDEX", "HK_STOCK", "US_STOCK", "US_ETF", "GLOBAL"
        }
        self.capabilities = {ds} if ds else set()

    def is_available(self) -> bool:
        return bool(self.connector.get("base_url") and self.capabilities and self.binding.get("enabled", True))

    def _request_records(self, tpl_vars: dict[str, str]) -> list[dict[str, Any]]:
        c = self.connector
        b = self.binding
        base = str(c.get("base_url") or "").rstrip("/")
        path_tpl = str(b.get("path") or "")
        path = path_tpl.format(**tpl_vars)
        url = path if path.startswith(("http://", "https://")) else f"{base}/{path.lstrip('/')}"
        headers = dict(c.get("default_headers") or {})
        if isinstance(b.get("headers"), dict):
            for k, v in b["headers"].items():
                headers[str(k)] = str(v).format(**tpl_vars)
        query = dict(c.get("default_query") or {})
        if isinstance(b.get("query_params"), dict):
            for k, v in b["query_params"].items():
                query[str(k)] = str(v).format(**tpl_vars)

        # Inject connector auth cleanly
        auth_type = str(c.get("auth_type") or "none").lower()
        api_key = str(c.get("api_key") or "")
        api_secret = str(c.get("api_secret") or "")
        if auth_type == "bearer" and api_key:
            pref = str(c.get("auth_prefix") or "Bearer").strip()
            headers["Authorization"] = f"{pref} {api_key}".strip()
        elif auth_type == "header" and api_key:
            headers[str(c.get("header_name") or "X-Api-Key")] = api_key
        elif auth_type == "query" and api_key:
            query[str(c.get("query_name") or "api_key")] = api_key
        elif auth_type == "basic" and api_key:
            tok = base64.b64encode(f"{api_key}:{api_secret}".encode("utf-8")).decode("ascii")
            headers["Authorization"] = f"Basic {tok}"
        elif auth_type == "cookie" and api_key:
            headers["Cookie"] = api_key

        if query:
            sep = "&" if "?" in url else "?"
            url = f"{url}{sep}{urllib.parse.urlencode(query)}"

        method = str(b.get("method") or "GET").upper()
        if method == "POST":
            body_tpl = b.get("body_template") or {}
            body = {
                k: (str(v).format(**tpl_vars) if isinstance(v, str) else v)
                for k, v in body_tpl.items()
            }
            if api_key and b.get("token_in_body"):
                body[str(b.get("token_in_body"))] = api_key
            raw = http_post_json(url, body, headers=headers, timeout=15.0, proxy_url=self.proxy_url)
        else:
            raw = http_get_json(url, headers=headers, timeout=15.0, proxy_url=self.proxy_url)

        extracted = _extract_by_path(raw, str(b.get("records_path") or ""))
        if isinstance(extracted, list):
            return [x for x in extracted if isinstance(x, dict)]
        if isinstance(extracted, dict):
            return [extracted]
        return []

    def _tpl_vars(self, symbol: str, start_date: datetime.date | None = None, end_date: datetime.date | None = None) -> dict[str, str]:
        sym, mkt, _ = canonicalize(symbol)
        alias_prov = str(self.binding.get("alias_provider") or self.connector.get("name") or "").lower()
        ext_code = provider_external_code(sym, alias_prov, db_path=self.db_path)
        sym_fmt = str(self.binding.get("symbol_format") or "")
        if sym_fmt:
            code_part = sym.split(".", 1)[0]
            exch_part = sym.split(".", 1)[1] if "." in sym else ""
            try:
                ext_code = sym_fmt.format(symbol=sym, code=code_part, exchange=exch_part, secid=to_eastmoney_secid(sym))
            except Exception:
                pass
        sd = start_date or (datetime.date.today() - datetime.timedelta(days=365))
        ed = end_date or datetime.date.today()
        return {
            "symbol": sym,
            "external_code": ext_code,
            "secid": to_eastmoney_secid(sym),
            "market": mkt,
            "start_date": sd.isoformat(),
            "end_date": ed.isoformat(),
            "start_yyyymmdd": sd.strftime("%Y%m%d"),
            "end_yyyymmdd": ed.strftime("%Y%m%d"),
        }

    def _fetch_bars_generic(self, symbol: str, interval: str, start_date: datetime.date, end_date: datetime.date, limit: int) -> list[UnifiedBar]:
        sym, mkt, _ = canonicalize(symbol)
        secid = to_eastmoney_secid(sym)
        fmap = self.binding.get("field_map") or {}
        is_raw = bool(self.binding.get("is_raw", False))
        rows = self._request_records(self._tpl_vars(sym, start_date, end_date))
        out: list[UnifiedBar] = []
        for r in rows:
            t_raw = _extract_field(r, fmap.get("trade_time") or "trade_time")
            dt = normalize_datetime_str(t_raw) if interval != "1d" else normalize_date_str(t_raw)
            c = safe_float(_extract_field(r, fmap.get("close") or "close"), None)
            if not dt or c is None or c <= 0:
                continue
            o = safe_float(_extract_field(r, fmap.get("open") or "open"), c)
            h = safe_float(_extract_field(r, fmap.get("high") or "high"), c)
            l = safe_float(_extract_field(r, fmap.get("low") or "low"), c)
            v = safe_float(_extract_field(r, fmap.get("volume") or "volume"), 0.0) or 0.0
            amt = safe_float(_extract_field(r, fmap.get("amount") or "amount"), 0.0) or 0.0
            af = safe_float(_extract_field(r, fmap.get("adj_factor") or "adj_factor"), 1.0) or 1.0
            pct = safe_float(_extract_field(r, fmap.get("pct_chg") or "pct_chg"), 0.0) or 0.0
            out.append(
                UnifiedBar(
                    symbol=sym,
                    secid=secid,
                    trade_time=dt,
                    interval=interval,
                    open=round(o if o is not None else c, 4),
                    high=round(h if h is not None else c, 4),
                    low=round(l if l is not None else c, 4),
                    close=round(c, 4),
                    volume=round(v, 2),
                    amount=round(amt, 2),
                    adj_factor=round(af, 6),
                    pct_chg=round(pct, 4),
                    market=mkt,
                    name=str(_extract_field(r, fmap.get("name") or "name") or sym),
                    source=self.name,
                    is_raw=is_raw,
                )
            )
        out.sort(key=lambda b: b.trade_time)
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    def fetch_daily_bars(self, symbol: str, start_date: datetime.date, end_date: datetime.date, *, limit: int = 0, **kwargs: Any) -> list[UnifiedBar]:
        if "bars_1d" not in self.capabilities:
            return []
        return self._fetch_bars_generic(symbol, "1d", start_date, end_date, limit)

    def fetch_5m_bars(self, symbol: str, start_date: datetime.date, end_date: datetime.date, *, limit: int = 0, **kwargs: Any) -> list[UnifiedBar]:
        if "bars_5m" not in self.capabilities:
            return []
        return self._fetch_bars_generic(symbol, "5m", start_date, end_date, limit)

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        if "realtime_quote" not in self.capabilities:
            return {}
        fmap = self.binding.get("field_map") or {}
        out: dict[str, UnifiedQuote] = {}
        for s in symbols[:20]:
            sym, mkt, _ = canonicalize(s)
            try:
                rows = self._request_records(self._tpl_vars(sym))
            except Exception:
                continue
            if not rows:
                continue
            r = rows[0]
            price = safe_float(_extract_field(r, fmap.get("price") or "price"), None)
            if price is None:
                continue
            out[sym] = UnifiedQuote(
                symbol=sym,
                secid=to_eastmoney_secid(sym),
                name=str(_extract_field(r, fmap.get("name") or "name") or sym),
                market=mkt,
                price=round(price, 4),
                chg=round(safe_float(_extract_field(r, fmap.get("chg") or "chg"), 0.0) or 0.0, 4),
                pct=round(safe_float(_extract_field(r, fmap.get("pct") or "pct"), 0.0) or 0.0, 2),
                open=safe_float(_extract_field(r, fmap.get("open") or "open"), None),
                high=safe_float(_extract_field(r, fmap.get("high") or "high"), None),
                low=safe_float(_extract_field(r, fmap.get("low") or "low"), None),
                prev_close=safe_float(_extract_field(r, fmap.get("prev_close") or "prev_close"), None),
                volume=safe_float(_extract_field(r, fmap.get("volume") or "volume"), 0.0) or 0.0,
                amount=safe_float(_extract_field(r, fmap.get("amount") or "amount"), 0.0) or 0.0,
                pe_ttm=safe_float(_extract_field(r, fmap.get("pe_ttm") or "pe_ttm"), None),
                pb=safe_float(_extract_field(r, fmap.get("pb") or "pb"), None),
                quote_time=str(_extract_field(r, fmap.get("quote_time") or "quote_time") or datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")),
                source=self.name,
            )
        return out

    def fetch_fundamentals(self, symbol: str, start_date: datetime.date | None = None, end_date: datetime.date | None = None, *, limit: int = 24, **kwargs: Any) -> list[UnifiedFundamental]:
        if "fundamentals" not in self.capabilities:
            return []
        sym, _, _ = canonicalize(symbol)
        fmap = self.binding.get("field_map") or {}
        rows = self._request_records(self._tpl_vars(sym, start_date, end_date))
        out: list[UnifiedFundamental] = []
        for r in rows[:limit]:
            ed = normalize_date_str(_extract_field(r, fmap.get("end_date") or "end_date"))
            ad = normalize_date_str(_extract_field(r, fmap.get("ann_date") or "ann_date")) or ed
            if not ed:
                continue
            out.append(
                UnifiedFundamental(
                    symbol=sym,
                    ann_date=ad,
                    end_date=ed,
                    roe=safe_float(_extract_field(r, fmap.get("roe") or "roe"), None),
                    roe_dt=safe_float(_extract_field(r, fmap.get("roe_dt") or "roe_dt"), None),
                    roa=safe_float(_extract_field(r, fmap.get("roa") or "roa"), None),
                    grossprofit_margin=safe_float(_extract_field(r, fmap.get("grossprofit_margin") or "grossprofit_margin"), None),
                    netprofit_margin=safe_float(_extract_field(r, fmap.get("netprofit_margin") or "netprofit_margin"), None),
                    debt_to_assets=safe_float(_extract_field(r, fmap.get("debt_to_assets") or "debt_to_assets"), None),
                    current_ratio=safe_float(_extract_field(r, fmap.get("current_ratio") or "current_ratio"), None),
                    or_yoy=safe_float(_extract_field(r, fmap.get("or_yoy") or "or_yoy"), None),
                    netprofit_yoy=safe_float(_extract_field(r, fmap.get("netprofit_yoy") or "netprofit_yoy"), None),
                    ocfps=safe_float(_extract_field(r, fmap.get("ocfps") or "ocfps"), None),
                    eps=safe_float(_extract_field(r, fmap.get("eps") or "eps"), None),
                    bps=safe_float(_extract_field(r, fmap.get("bps") or "bps"), None),
                    source=self.name,
                )
            )
        return out


# ---------------------------------------------------------------------------
# Builder: inspect `api_connectors` and instantiate ONLY configured optional external APIs
# ---------------------------------------------------------------------------
def build_external_providers(
    api_connectors: list[dict[str, Any]] | None,
    *,
    proxy_url: str = "",
    db_path: str = "",
    explicit_tushare: tuple[str, str] | None = None,
) -> list[BaseDataProvider]:
    providers: list[BaseDataProvider] = []
    has_tushare = False

    if explicit_tushare and explicit_tushare[0] and explicit_tushare[1]:
        providers.append(TushareExternalProvider(explicit_tushare[0], explicit_tushare[1], proxy_url=proxy_url))
        has_tushare = True

    for c in (api_connectors or []):
        if not isinstance(c, dict):
            continue
        if c.get("enabled") is False:
            continue
        name = str(c.get("name") or "")
        low = name.lower()
        base = str(c.get("base_url") or "").strip()
        key = str(c.get("api_key") or "").strip()
        notes = str(c.get("notes") or "")

        # 1. Optional Tushare connector (detected dynamically from external api_connectors)
        if not has_tushare and ("tushare" in low or "tsdp" in low or "tushare" in base.lower()):
            tok = key
            if not tok and notes:
                import re
                m = re.search(r"token[=:：\s]+([0-9a-fA-F]{24,80})", notes)
                if m:
                    tok = m.group(1)
            if base and tok:
                providers.append(TushareExternalProvider(base, tok, label=name, proxy_url=proxy_url))
                has_tushare = True

        # 2. Optional FMP connector
        if ("fmp" == low or "financialmodelingprep" in base.lower()) and key:
            providers.append(FmpExternalProvider(base, key, proxy_url=proxy_url))

        # 3. Optional Finnhub connector
        if ("finnhub" in low or "finnhub.io" in base.lower()) and key:
            providers.append(FinnhubExternalProvider(base, key, proxy_url=proxy_url))

        # 4. Generic declarative `hub_binding` (single dict or list of dicts)
        hb = c.get("hub_binding")
        if isinstance(hb, dict) and hb.get("dataset"):
            providers.append(GenericExternalBindingProvider(c, hb, proxy_url=proxy_url, db_path=db_path))
        elif isinstance(hb, list):
            for b in hb:
                if isinstance(b, dict) and b.get("dataset"):
                    providers.append(GenericExternalBindingProvider(c, b, proxy_url=proxy_url, db_path=db_path))

    return providers
