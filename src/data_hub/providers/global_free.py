from __future__ import annotations

"""
Built-in Free Global / HK / US Pure-HTTP Providers:
- YahooProvider (`query1/query2.finance.yahoo.com/v8/finance/chart`) — HK/US/Global/CN daily & 5m (60d) + quotes
- StooqProvider (`stooq.com/q/d/l/`) — rock-solid US/Global daily CSV fallback
- NasdaqProvider (`api.nasdaq.com`) — US real-time quotes & historical daily JSON
- SecEdgarProvider (`data.sec.gov`) — official US XBRL PIT fundamentals & 10-K/10-Q/8-K filings
- CoinGeckoProvider (`api.coingecko.com`) — crypto quotes & history
- CbrProvider (`cbr.ru`) — Russian Central Bank official FX rates
"""

import csv
import datetime
import io
import threading
import time
import urllib.parse
import xml.etree.ElementTree as ET
from typing import Any

from ..base import BaseDataProvider
from ..http_client import http_get_json, http_get_text
from ..schema import (
    UnifiedAnnouncement,
    UnifiedBar,
    UnifiedFundamental,
    UnifiedQuote,
    epoch_to_local_date,
    epoch_to_local_datetime,
    local_today,
    local_tz,
    normalize_date_str,
    normalize_datetime_str,
    safe_float,
)
from ..symbols import (
    canonicalize,
    to_eastmoney_secid,
    to_stooq_symbol,
    to_yahoo_symbol,
)


# ---------------------------------------------------------------------------
# 1. Yahoo Finance (HK / US / Global primary + CN fallback)
# ---------------------------------------------------------------------------
class YahooProvider(BaseDataProvider):
    name = "yahoo"
    label = "Yahoo Finance (内置免费)"
    is_builtin = True
    priority = 35
    min_interval_sec = 0.08
    markets = {"HK_STOCK", "US_STOCK", "US_ETF", "GLOBAL", "CN_STOCK", "CN_ETF", "CN_INDEX"}
    capabilities = {"bars_1d", "bars_5m", "realtime_quote"}

    def _fetch_chart(
        self,
        yf_sym: str,
        *,
        interval: str = "1d",
        start_date: datetime.date | None = None,
        end_date: datetime.date | None = None,
        range_str: str = "",
        timeout: float = 10.0,
        attempts: int = 2,
    ) -> dict[str, Any] | None:
        if not yf_sym:
            return None
        params: dict[str, str] = {"interval": interval}
        if range_str:
            params["range"] = range_str
        elif start_date and end_date:
            ltz = local_tz()
            p1 = int(datetime.datetime(start_date.year, start_date.month, start_date.day, tzinfo=ltz).timestamp())
            p2 = int(datetime.datetime(end_date.year, end_date.month, end_date.day, 23, 59, 59, tzinfo=ltz).timestamp())
            if end_date >= local_today():
                p2 = max(p2, int(time.time()) + 300)
            params["period1"] = str(p1)
            params["period2"] = str(p2)
        else:
            params["range"] = "1y" if interval == "1d" else "60d"

        qs = urllib.parse.urlencode(params)
        hosts = ("query1.finance.yahoo.com", "query2.finance.yahoo.com")
        last_err: Exception | None = None
        for attempt in range(max(1, int(attempts))):
            host = hosts[attempt % 2]
            try:
                d = http_get_json(
                    f"https://{host}/v8/finance/chart/{urllib.parse.quote(yf_sym)}?{qs}",
                    timeout=timeout,
                    proxy_url=self.proxy_url,
                )
                res = ((d or {}).get("chart") or {}).get("result") or []
                if res:
                    return res[0]
            except Exception as e:
                last_err = e
                if attempt + 1 < attempts:
                    time.sleep(0.3 * (attempt + 1))
        if last_err:
            raise last_err
        return None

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
        yf_sym = to_yahoo_symbol(sym)
        if not yf_sym:
            return []
        secid = to_eastmoney_secid(sym)
        r0 = self._fetch_chart(yf_sym, interval="1d", start_date=start_date, end_date=end_date)
        if not r0:
            return []
        meta = r0.get("meta") or {}
        nm = str(meta.get("shortName") or meta.get("longName") or sym)
        ccy = str(meta.get("currency") or "")
        ts_list = r0.get("timestamp") or []
        q0 = (((r0.get("indicators") or {}).get("quote") or [{}])[0]) or {}
        adj = ((((r0.get("indicators") or {}).get("adjclose") or [{}])[0]).get("adjclose")) or []
        opens, highs, lows, closes, vols = (
            q0.get("open") or [], q0.get("high") or [], q0.get("low") or [],
            q0.get("close") or [], q0.get("volume") or [],
        )
        out: list[UnifiedBar] = []
        seen: set[str] = set()
        for i, ts in enumerate(ts_list):
            c = closes[i] if i < len(closes) else None
            if c is None:
                continue
            c = float(c)
            if c <= 0:
                continue
            ac = float(adj[i]) if i < len(adj) and adj[i] is not None else c
            ratio = (ac / c) if c > 0 else 1.0
            o = float(opens[i]) * ratio if i < len(opens) and opens[i] is not None else ac
            h = float(highs[i]) * ratio if i < len(highs) and highs[i] is not None else ac
            l = float(lows[i]) * ratio if i < len(lows) and lows[i] is not None else ac
            v = float(vols[i]) if i < len(vols) and vols[i] is not None else 0.0
            dt = epoch_to_local_date(int(ts))
            if dt in seen:
                if out and out[-1].trade_time == dt:
                    prev_bar = out[-1]
                    prev_bar.high = round(max(prev_bar.high, h), 4)
                    prev_bar.low = round(min(prev_bar.low, l), 4)
                    prev_bar.close = round(ac, 4)
                    prev_bar.volume = round(max(prev_bar.volume, v), 2)
                    prev_bar.amount = round(ac * prev_bar.volume, 2)
                continue
            seen.add(dt)
            out.append(
                UnifiedBar(
                    symbol=sym,
                    secid=secid,
                    trade_time=dt,
                    interval="1d",
                    open=round(o, 4),
                    high=round(h, 4),
                    low=round(l, 4),
                    close=round(ac, 4),
                    volume=round(v, 2),
                    amount=round(ac * v, 2),
                    adj_factor=round(ratio, 6),
                    pct_chg=0.0,
                    market=mkt,
                    name=nm,
                    source="yahoo",
                    is_raw=False,
                    currency=ccy,
                )
            )
        for i in range(1, len(out)):
            p = out[i - 1].close
            if p > 0:
                out[i].pct_chg = round((out[i].close / p - 1.0) * 100.0, 4)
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
        """Yahoo 5m intraday history covers up to the last 60 days."""
        sym, mkt, _ = canonicalize(symbol)
        yf_sym = to_yahoo_symbol(sym)
        if not yf_sym:
            return []
        secid = to_eastmoney_secid(sym)
        today = datetime.date.today()
        eff_end = min(end_date, today) if end_date else today
        earliest_yf = today - datetime.timedelta(days=58)
        eff_start = max(start_date, earliest_yf) if start_date else earliest_yf
        if eff_start > eff_end:
            return []
        r0 = self._fetch_chart(yf_sym, interval="5m", start_date=eff_start, end_date=eff_end)
        if not r0:
            return []
        meta = r0.get("meta") or {}
        nm = str(meta.get("shortName") or sym)
        ts_list = r0.get("timestamp") or []
        q0 = (((r0.get("indicators") or {}).get("quote") or [{}])[0]) or {}
        opens, highs, lows, closes, vols = (
            q0.get("open") or [], q0.get("high") or [], q0.get("low") or [],
            q0.get("close") or [], q0.get("volume") or [],
        )
        out: list[UnifiedBar] = []
        seen: set[str] = set()
        prev_c: float | None = None
        for i, ts in enumerate(ts_list):
            c = closes[i] if i < len(closes) else None
            if c is None:
                continue
            c = float(c)
            if c <= 0:
                continue
            dt_str = epoch_to_local_datetime(int(ts))
            if dt_str in seen:
                continue
            seen.add(dt_str)
            o = float(opens[i]) if i < len(opens) and opens[i] is not None else c
            h = float(highs[i]) if i < len(highs) and highs[i] is not None else c
            l = float(lows[i]) if i < len(lows) and lows[i] is not None else c
            v = float(vols[i]) if i < len(vols) and vols[i] is not None else 0.0
            pct = round((c / prev_c - 1.0) * 100.0, 4) if (prev_c and prev_c > 0) else 0.0
            prev_c = c
            out.append(
                UnifiedBar(
                    symbol=sym,
                    secid=secid,
                    trade_time=dt_str,
                    interval="5m",
                    open=round(o, 4),
                    high=round(h, 4),
                    low=round(l, 4),
                    close=round(c, 4),
                    volume=round(v, 2),
                    amount=round(c * v, 2),
                    adj_factor=1.0,
                    pct_chg=pct,
                    market=mkt,
                    name=nm,
                    source="yahoo",
                    is_raw=False,
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        import concurrent.futures
        out: dict[str, UnifiedQuote] = {}

        def _one(s: str) -> UnifiedQuote | None:
            sym, mkt, _ = canonicalize(s)
            yf_sym = to_yahoo_symbol(sym)
            if not yf_sym:
                return None
            r0 = self._fetch_chart(yf_sym, interval="1d", range_str="5d", timeout=9.0, attempts=1)
            if not r0:
                return None
            meta = r0.get("meta") or {}
            q0 = (((r0.get("indicators") or {}).get("quote") or [{}])[0]) or {}
            closes = [float(x) for x in (q0.get("close") or []) if x is not None]
            price = safe_float(meta.get("regularMarketPrice"), None) or (closes[-1] if closes else None)
            prev = safe_float(meta.get("chartPreviousClose") or meta.get("previousClose"), None)
            if prev is None and len(closes) >= 2:
                prev = closes[-2]
            if price is None:
                return None
            chg = round(price - prev, 4) if (prev and prev > 0) else 0.0
            pct = round((chg / prev) * 100.0, 2) if (prev and prev > 0) else 0.0
            return UnifiedQuote(
                symbol=sym,
                secid=to_eastmoney_secid(sym),
                name=str(meta.get("shortName") or sym),
                market=mkt,
                price=round(price, 4),
                chg=chg,
                pct=pct,
                open=safe_float(meta.get("regularMarketDayOpen"), None),
                high=safe_float(meta.get("regularMarketDayHigh"), None),
                low=safe_float(meta.get("regularMarketDayLow"), None),
                prev_close=prev,
                volume=safe_float(meta.get("regularMarketVolume"), 0.0) or 0.0,
                amount=round((safe_float(meta.get("regularMarketVolume"), 0.0) or 0.0) * price, 2),
                spark=[round(x, 4) for x in closes[-16:]],
                quote_time=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                source="yahoo",
                currency=str(meta.get("currency") or ""),
            )

        with concurrent.futures.ThreadPoolExecutor(max_workers=min(8, max(1, len(symbols)))) as ex:
            futs = [ex.submit(_one, s) for s in symbols[:24]]
            for f in futs:
                try:
                    q = f.result(timeout=12.0)
                    if q:
                        out[q.symbol] = q
                except Exception:
                    continue
        return out


# ---------------------------------------------------------------------------
# 2. Stooq (US / Global rock-solid free daily CSV fallback)
# ---------------------------------------------------------------------------
class StooqProvider(BaseDataProvider):
    name = "stooq"
    label = "Stooq (内置免费 · 美股/全球日线兜底)"
    is_builtin = True
    priority = 60
    min_interval_sec = 0.15
    markets = {"US_STOCK", "US_ETF", "GLOBAL"}
    capabilities = {"bars_1d"}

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
        stq = to_stooq_symbol(sym)
        if not stq:
            return []
        secid = to_eastmoney_secid(sym)
        d1 = start_date.strftime("%Y%m%d") if start_date else "19900101"
        d2 = end_date.strftime("%Y%m%d") if end_date else datetime.date.today().strftime("%Y%m%d")
        url = f"https://stooq.com/q/d/l/?s={urllib.parse.quote(stq)}&d1={d1}&d2={d2}&i=d"
        txt = http_get_text(url, timeout=12.0, proxy_url=self.proxy_url)
        if not txt or "No data" in txt[:60] or "Date,Open" not in txt[:80]:
            return []
        reader = csv.DictReader(io.StringIO(txt))
        out: list[UnifiedBar] = []
        prev_c: float | None = None
        for r in reader:
            dt = normalize_date_str(r.get("Date"))
            c = safe_float(r.get("Close"), None)
            if not dt or c is None or c <= 0:
                continue
            o = safe_float(r.get("Open"), c)
            h = safe_float(r.get("High"), c)
            l = safe_float(r.get("Low"), c)
            v = safe_float(r.get("Volume"), 0.0) or 0.0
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
                    volume=round(v, 2),
                    amount=round(c * v, 2),
                    adj_factor=1.0,
                    pct_chg=pct,
                    market=mkt,
                    name=sym,
                    source="stooq",
                    is_raw=False,
                    currency="USD",
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out


# ---------------------------------------------------------------------------
# 3. Nasdaq Public API (Free US quotes & daily history)
# ---------------------------------------------------------------------------
class NasdaqProvider(BaseDataProvider):
    name = "nasdaq"
    label = "Nasdaq API (内置免费 · 美股)"
    is_builtin = True
    priority = 62
    min_interval_sec = 0.2
    markets = {"US_STOCK", "US_ETF"}
    capabilities = {"bars_1d", "realtime_quote"}

    _HEADERS = {
        "Origin": "https://www.nasdaq.com",
        "Referer": "https://www.nasdaq.com/",
    }

    @staticmethod
    def _clean_num(val: Any) -> float | None:
        if val is None:
            return None
        s = str(val).replace("$", "").replace(",", "").replace("%", "").strip()
        return safe_float(s, None)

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
        if mkt not in ("US_STOCK", "US_ETF"):
            return []
        secid = to_eastmoney_secid(sym)
        ac = "etf" if mkt == "US_ETF" else "stocks"
        qs = urllib.parse.urlencode({
            "assetclass": ac,
            "fromdate": start_date.isoformat(),
            "todate": end_date.isoformat(),
            "limit": str(max(limit, 3000) if limit else 3000),
        })
        url = f"https://api.nasdaq.com/api/quote/{urllib.parse.quote(sym)}/historical?{qs}"
        d = http_get_json(url, headers=self._HEADERS, timeout=12.0, proxy_url=self.proxy_url)
        rows = ((((d or {}).get("data") or {}).get("tradesTable") or {}).get("rows")) or []
        out: list[UnifiedBar] = []
        for r in reversed(rows):
            raw_d = str(r.get("date") or "")
            # MM/DD/YYYY -> YYYY-MM-DD
            parts = raw_d.split("/")
            dt = f"{parts[2]}-{parts[0].zfill(2)}-{parts[1].zfill(2)}" if len(parts) == 3 else normalize_date_str(raw_d)
            c = self._clean_num(r.get("close"))
            if not dt or c is None or c <= 0:
                continue
            o = self._clean_num(r.get("open")) or c
            h = self._clean_num(r.get("high")) or c
            l = self._clean_num(r.get("low")) or c
            v = self._clean_num(r.get("volume")) or 0.0
            out.append(
                UnifiedBar(
                    symbol=sym,
                    secid=secid,
                    trade_time=dt,
                    interval="1d",
                    open=round(o, 4),
                    high=round(h, 4),
                    low=round(l, 4),
                    close=round(c, 4),
                    volume=round(v, 2),
                    amount=round(c * v, 2),
                    adj_factor=1.0,
                    pct_chg=0.0,
                    market=mkt,
                    name=sym,
                    source="nasdaq",
                    is_raw=False,
                    currency="USD",
                )
            )
        for i in range(1, len(out)):
            p = out[i - 1].close
            if p > 0:
                out[i].pct_chg = round((out[i].close / p - 1.0) * 100.0, 4)
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        out: dict[str, UnifiedQuote] = {}
        fail_streak = 0
        for s in symbols[:12]:
            sym, mkt, _ = canonicalize(s)
            if mkt not in ("US_STOCK", "US_ETF"):
                continue
            ac = "etf" if mkt == "US_ETF" else "stocks"
            try:
                d = http_get_json(
                    f"https://api.nasdaq.com/api/quote/{urllib.parse.quote(sym)}/info?assetclass={ac}",
                    headers=self._HEADERS,
                    timeout=5.0,
                    proxy_url=self.proxy_url,
                )
                fail_streak = 0
            except Exception:
                fail_streak += 1
                if fail_streak >= 2:
                    break
                continue
            data = (d or {}).get("data") or {}
            pd_node = data.get("primaryData") or {}
            price = self._clean_num(pd_node.get("lastSalePrice"))
            if price is None:
                continue
            chg = self._clean_num(pd_node.get("netChange")) or 0.0
            pct = self._clean_num(pd_node.get("percentageChange")) or 0.0
            out[sym] = UnifiedQuote(
                symbol=sym,
                secid=to_eastmoney_secid(sym),
                name=str(data.get("companyName") or sym),
                market=mkt,
                price=round(price, 4),
                chg=round(chg, 4),
                pct=round(pct, 2),
                volume=self._clean_num(pd_node.get("volume")) or 0.0,
                quote_time=str(pd_node.get("lastTradeTimestamp") or ""),
                source="nasdaq",
                currency="USD",
            )
        return out


# ---------------------------------------------------------------------------
# 4. SEC EDGAR (Official Free US XBRL PIT Fundamentals & Filings)
# ---------------------------------------------------------------------------
_SEC_LOCK = threading.Lock()
_SEC_CIK_MAP: dict[str, str] = {}
_SEC_CIK_AT = 0.0
_SEC_HEADERS = {"User-Agent": "O2-Assistant/2.0 (research@o2-quant.local)"}


def _lookup_sec_cik(symbol: str, proxy_url: str = "") -> str:
    global _SEC_CIK_MAP, _SEC_CIK_AT
    sym = symbol.upper().replace(".", "-")
    now = time.time()
    with _SEC_LOCK:
        if _SEC_CIK_MAP and (now - _SEC_CIK_AT) < 86400:
            return _SEC_CIK_MAP.get(sym, "")
    try:
        d = http_get_json("https://www.sec.gov/files/company_tickers.json", headers=_SEC_HEADERS, timeout=15.0, proxy_url=proxy_url)
        if isinstance(d, dict):
            mp: dict[str, str] = {}
            for row in d.values():
                tk = str(row.get("ticker") or "").upper().replace(".", "-")
                cik = str(row.get("cik_str") or "").zfill(10)
                if tk and cik:
                    mp[tk] = cik
            with _SEC_LOCK:
                _SEC_CIK_MAP = mp
                _SEC_CIK_AT = now
            return mp.get(sym, "")
    except Exception:
        pass
    return ""


class SecEdgarProvider(BaseDataProvider):
    name = "sec_edgar"
    label = "SEC EDGAR (官方免费 · 美股XBRL财报/公告)"
    is_builtin = True
    priority = 30
    min_interval_sec = 0.15
    markets = {"US_STOCK"}
    capabilities = {"fundamentals", "announcements"}

    def fetch_fundamentals(
        self,
        symbol: str,
        start_date: datetime.date | None = None,
        end_date: datetime.date | None = None,
        *,
        limit: int = 24,
        **kwargs: Any,
    ) -> list[UnifiedFundamental]:
        sym, mkt, _ = canonicalize(symbol)
        if mkt != "US_STOCK":
            return []
        cik = _lookup_sec_cik(sym, self.proxy_url)
        if not cik:
            return []
        d = http_get_json(
            f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik}.json",
            headers=_SEC_HEADERS,
            timeout=18.0,
            proxy_url=self.proxy_url,
        )
        us_gaap = (((d or {}).get("facts") or {}).get("us-gaap")) or {}

        def _extract(tags: tuple[str, ...], unit_key: str = "USD") -> dict[str, tuple[str, float]]:
            # end_date -> (filed_date, val)
            res: dict[str, tuple[str, float]] = {}
            for tag in tags:
                units = ((us_gaap.get(tag) or {}).get("units")) or {}
                items = units.get(unit_key) or []
                for it in items:
                    form = str(it.get("form") or "")
                    if form not in ("10-K", "10-Q"):
                        continue
                    ed = normalize_date_str(it.get("end"))
                    fd = normalize_date_str(it.get("filed")) or ed
                    val = safe_float(it.get("val"), None)
                    if not ed or val is None:
                        continue
                    prev = res.get(ed)
                    if prev is None or fd > prev[0]:
                        res[ed] = (fd, val)
                if res:
                    break
            return res

        rev = _extract(("Revenues", "RevenueFromContractWithCustomerExcludingAssessedTax", "SalesRevenueNet"))
        gp = _extract(("GrossProfit",))
        ni = _extract(("NetIncomeLoss",))
        eq = _extract(("StockholdersEquity",))
        assets = _extract(("Assets",))
        liab = _extract(("Liabilities",))
        eps = _extract(("EarningsPerShareDiluted", "EarningsPerShareBasic"), unit_key="USD/shares")

        all_ends = sorted(set(rev) | set(ni) | set(eq) | set(eps), reverse=True)
        out: list[UnifiedFundamental] = []
        for ed in all_ends:
            if start_date and ed < start_date.isoformat():
                continue
            if end_date and ed > end_date.isoformat():
                continue
            fds = [x[0] for x in (rev.get(ed), ni.get(ed), eq.get(ed), eps.get(ed)) if x]
            ann_d = max(fds) if fds else ed
            r_v = rev[ed][1] if ed in rev else None
            gp_v = gp[ed][1] if ed in gp else None
            ni_v = ni[ed][1] if ed in ni else None
            eq_v = eq[ed][1] if ed in eq else None
            a_v = assets[ed][1] if ed in assets else None
            l_v = liab[ed][1] if ed in liab else None
            eps_v = eps[ed][1] if ed in eps else None

            roe = round((ni_v / eq_v) * 100.0, 4) if (ni_v is not None and eq_v and eq_v > 0) else None
            roa = round((ni_v / a_v) * 100.0, 4) if (ni_v is not None and a_v and a_v > 0) else None
            gpm = round((gp_v / r_v) * 100.0, 4) if (gp_v is not None and r_v and r_v > 0) else None
            npm = round((ni_v / r_v) * 100.0, 4) if (ni_v is not None and r_v and r_v > 0) else None
            dta = round((l_v / a_v) * 100.0, 4) if (l_v is not None and a_v and a_v > 0) else None
            out.append(
                UnifiedFundamental(
                    symbol=sym,
                    ann_date=ann_d,
                    end_date=ed,
                    roe=roe,
                    roa=roa,
                    grossprofit_margin=gpm,
                    netprofit_margin=npm,
                    debt_to_assets=dta,
                    eps=eps_v,
                    revenue=r_v,
                    net_income=ni_v,
                    source="sec_edgar",
                )
            )
            if len(out) >= limit:
                break
        return out

    def fetch_announcements(
        self,
        symbol: str,
        *,
        limit: int = 20,
        **kwargs: Any,
    ) -> list[UnifiedAnnouncement]:
        sym, mkt, _ = canonicalize(symbol)
        if mkt != "US_STOCK":
            return []
        cik = _lookup_sec_cik(sym, self.proxy_url)
        if not cik:
            return []
        d = http_get_json(
            f"https://data.sec.gov/submissions/CIK{cik}.json",
            headers=_SEC_HEADERS,
            timeout=12.0,
            proxy_url=self.proxy_url,
        )
        rec = (((d or {}).get("filings") or {}).get("recent")) or {}
        forms = rec.get("form") or []
        dates = rec.get("filingDate") or []
        acc = rec.get("accessionNumber") or []
        pdoc = rec.get("primaryDocument") or []
        descs = rec.get("primaryDocDescription") or []
        cik_int = str(int(cik))
        out: list[UnifiedAnnouncement] = []
        for i in range(min(len(forms), len(dates), len(acc))):
            form = str(forms[i] or "")
            if form not in ("10-K", "10-Q", "8-K", "20-F", "6-K", "DEF 14A", "13F-HR"):
                continue
            ac_clean = str(acc[i]).replace("-", "")
            doc_f = str(pdoc[i] if i < len(pdoc) else "")
            desc = str(descs[i] if i < len(descs) else "") or form
            url = f"https://www.sec.gov/Archives/edgar/data/{cik_int}/{ac_clean}/{doc_f}" if doc_f else ""
            fd = normalize_date_str(dates[i])
            out.append(
                UnifiedAnnouncement(
                    symbol=sym,
                    ann_id=f"sec:{acc[i]}",
                    title=f"[{form}] {desc}",
                    ann_date=fd,
                    publish_time=fd,
                    category=form,
                    url=url,
                    source="sec_edgar",
                )
            )
            if len(out) >= limit:
                break
        return out


# ---------------------------------------------------------------------------
# 5. CoinGecko & CBR (Crypto & Russian Central Bank FX)
# ---------------------------------------------------------------------------
class CoinGeckoProvider(BaseDataProvider):
    name = "coingecko"
    label = "CoinGecko (内置免费 · 加密)"
    is_builtin = True
    priority = 50
    min_interval_sec = 0.5
    markets = {"GLOBAL"}
    capabilities = {"bars_1d", "realtime_quote"}

    _SYM_TO_ID = {
        "BTC-USD": "bitcoin",
        "ETH-USD": "ethereum",
        "SOL-USD": "solana",
        "BNB-USD": "binancecoin",
        "XRP-USD": "ripple",
        "DOGE-USD": "dogecoin",
        "LINK-USD": "chainlink",
        "ADA-USD": "cardano",
    }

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
        cid = self._SYM_TO_ID.get(sym)
        if not cid:
            return []
        days = max(30, min(365, (end_date - start_date).days + 2))
        url = f"https://api.coingecko.com/api/v3/coins/{cid}/market_chart?vs_currency=usd&days={days}&interval=daily"
        d = http_get_json(url, timeout=12.0, proxy_url=self.proxy_url)
        prices = (d or {}).get("prices") or []
        vols = {normalize_date_str(v[0]): float(v[1]) for v in ((d or {}).get("total_volumes") or []) if len(v) >= 2}
        out: list[UnifiedBar] = []
        seen: set[str] = set()
        for row in prices:
            if len(row) < 2:
                continue
            dt = normalize_date_str(row[0])
            c = safe_float(row[1], None)
            if not dt or dt in seen or c is None or c <= 0:
                continue
            seen.add(dt)
            out.append(
                UnifiedBar(
                    symbol=sym,
                    secid=f"CG.{cid}",
                    trade_time=dt,
                    interval="1d",
                    open=round(c, 4),
                    high=round(c, 4),
                    low=round(c, 4),
                    close=round(c, 4),
                    volume=round(vols.get(dt, 0.0), 2),
                    amount=round(vols.get(dt, 0.0), 2),
                    adj_factor=1.0,
                    market="GLOBAL",
                    name=sym,
                    source="coingecko",
                    is_raw=False,
                    currency="USD",
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out

    def fetch_realtime_quotes(self, symbols: list[str], **kwargs: Any) -> dict[str, UnifiedQuote]:
        wanted = {}
        for s in symbols:
            sym, _, _ = canonicalize(s)
            if sym in self._SYM_TO_ID:
                wanted[self._SYM_TO_ID[sym]] = sym
        if not wanted:
            return {}
        url = (
            "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
            f"&ids={','.join(wanted.keys())}&sparkline=true&price_change_percentage=24h"
        )
        rows = http_get_json(url, timeout=10.0, proxy_url=self.proxy_url)
        out: dict[str, UnifiedQuote] = {}
        if not isinstance(rows, list):
            return out
        for it in rows:
            cid = str(it.get("id") or "")
            sym = wanted.get(cid)
            if not sym:
                continue
            price = safe_float(it.get("current_price"), None)
            if price is None:
                continue
            sp = ((it.get("sparkline_in_7d") or {}).get("price")) or []
            out[sym] = UnifiedQuote(
                symbol=sym,
                secid=f"CG.{cid}",
                name=str(it.get("name") or sym),
                market="GLOBAL",
                price=round(price, 4),
                chg=round(safe_float(it.get("price_change_24h"), 0.0) or 0.0, 4),
                pct=round(safe_float(it.get("price_change_percentage_24h"), 0.0) or 0.0, 2),
                high=safe_float(it.get("high_24h"), None),
                low=safe_float(it.get("low_24h"), None),
                amount=safe_float(it.get("total_volume"), 0.0) or 0.0,
                spark=[round(float(x), 4) for x in sp[-24:] if x is not None],
                quote_time=datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                source="coingecko",
                currency="USD",
            )
        return out


class CbrProvider(BaseDataProvider):
    name = "cbr"
    label = "俄央行 CBR (内置免费 · 卢布汇率)"
    is_builtin = True
    priority = 20
    min_interval_sec = 0.2
    markets = {"GLOBAL"}
    capabilities = {"bars_1d", "realtime_quote"}

    _CODES = {"CBR.USDRUB": ("R01235", "USD/RUB"), "CBR.CNYRUB": ("R01375", "CNY/RUB"), "CBR.EURRUB": ("R01239", "EUR/RUB")}

    def fetch_daily_bars(
        self,
        symbol: str,
        start_date: datetime.date,
        end_date: datetime.date,
        *,
        limit: int = 0,
        **kwargs: Any,
    ) -> list[UnifiedBar]:
        if symbol not in self._CODES:
            return []
        vid, nm = self._CODES[symbol]
        d1 = start_date.strftime("%d/%m/%Y")
        d2 = end_date.strftime("%d/%m/%Y")
        url = f"https://www.cbr.ru/scripts/XML_dynamic.asp?date_req1={d1}&date_req2={d2}&VAL_NM_RQ={vid}"
        txt = http_get_text(url, timeout=12.0, encoding="windows-1251")
        root = ET.fromstring(txt)
        out: list[UnifiedBar] = []
        for rec in root.findall("Record"):
            ds = rec.attrib.get("Date") or ""
            parts = ds.split(".")
            if len(parts) != 3:
                continue
            dt = f"{parts[2]}-{parts[1]}-{parts[0]}"
            nom = safe_float((rec.findtext("Nominal") or "1").replace(",", "."), 1.0) or 1.0
            val = safe_float((rec.findtext("Value") or "").replace(",", "."), None)
            if val is None or val <= 0:
                continue
            rate = round(val / nom, 4)
            out.append(
                UnifiedBar(
                    symbol=symbol,
                    secid=symbol,
                    trade_time=dt,
                    interval="1d",
                    open=rate,
                    high=rate,
                    low=rate,
                    close=rate,
                    volume=0.0,
                    amount=0.0,
                    adj_factor=1.0,
                    market="GLOBAL",
                    name=f"{nm} (CBR)",
                    source="cbr",
                    is_raw=False,
                    currency="RUB",
                )
            )
        if limit and len(out) > limit:
            out = out[-limit:]
        return out
