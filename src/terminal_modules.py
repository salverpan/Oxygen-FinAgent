"""O2 Global Institutional Terminal Core Modules Backend.

Implements the global multi-asset backend services for the 12-module terminal:
1. Global Sector & Country Heatmap (`global_sectors`: US GICS 11 / Global Countries / CN)
2. Global Economic, Central Bank & Earnings Calendar (`economic_calendar`)
3. Global Volatility, Credit & Liquidity Regime (`vol_credit_regime`)
4. Global Security Fundamentals & Filings Snapshot (`security_fundamentals`)
5. Multi-Currency Portfolio & Risk Exposure Monitor (`portfolio_*`)
"""

from __future__ import annotations

import concurrent.futures
import csv
import datetime
import http.cookiejar
import io
import json
import math
import sqlite3
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from typing import Any


_UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
)


def _http_get_text(url: str, *, proxy_url: str = "", timeout: float = 8.0) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": _UA,
            "Accept": "application/json,text/csv,text/plain,*/*",
        },
    )
    handlers: list[Any] = []
    if proxy_url:
        handlers.append(urllib.request.ProxyHandler({"http": proxy_url, "https": proxy_url}))
    opener = urllib.request.build_opener(*handlers)
    with opener.open(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", "replace")


def _http_get_json(url: str, *, proxy_url: str = "", timeout: float = 8.0) -> Any:
    txt = _http_get_text(url, proxy_url=proxy_url, timeout=timeout)
    return json.loads(txt)


# ── Yahoo Finance Cookie + Crumb Session (required for v10/quoteSummary) ─────
_YAHOO_CRUMB_LOCK = threading.Lock()
_YAHOO_CRUMB_SESSIONS: dict[str, tuple[urllib.request.OpenerDirector, str, float]] = {}


def _get_yahoo_crumb_session(
    proxy_url: str = "",
    *,
    force_refresh: bool = False,
    timeout: float = 7.0,
) -> tuple[urllib.request.OpenerDirector, str] | tuple[None, None]:
    key = proxy_url or "__direct__"
    now = time.time()
    if not force_refresh:
        with _YAHOO_CRUMB_LOCK:
            cached = _YAHOO_CRUMB_SESSIONS.get(key)
            if cached and now < cached[2]:
                return cached[0], cached[1]

    with _YAHOO_CRUMB_LOCK:
        if not force_refresh:
            cached = _YAHOO_CRUMB_SESSIONS.get(key)
            if cached and time.time() < cached[2]:
                return cached[0], cached[1]

        handlers: list[Any] = [urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar())]
        if proxy_url:
            handlers.append(urllib.request.ProxyHandler({"http": proxy_url, "https": proxy_url}))
        opener = urllib.request.build_opener(*handlers)
        opener.addheaders = [
            ("User-Agent", _UA),
            ("Accept", "application/json,text/plain,*/*"),
            ("Accept-Language", "en-US,en;q=0.9"),
        ]
        # Step 1: seed Yahoo A3 consent cookie (fc.yahoo.com intentionally returns 404 with Set-Cookie)
        try:
            opener.open("https://fc.yahoo.com", timeout=timeout).read()
        except urllib.error.HTTPError:
            pass
        except Exception:
            pass

        # Step 2: fetch crumb token bound to the cookie jar
        crumb = ""
        for host in ("query2.finance.yahoo.com", "query1.finance.yahoo.com"):
            try:
                with opener.open(f"https://{host}/v1/test/getcrumb", timeout=timeout) as resp:
                    cand = resp.read().decode("utf-8", "replace").strip()
                    if cand and "<html" not in cand.lower():
                        crumb = cand
                        break
            except Exception:
                continue

        if not crumb:
            return None, None
        _YAHOO_CRUMB_SESSIONS[key] = (opener, crumb, time.time() + 2700.0)
        return opener, crumb


def _yahoo_quote_summary(
    symbol: str,
    modules: str,
    *,
    proxy_url: str = "",
    timeout: float = 7.5,
) -> dict[str, Any] | None:
    sym_q = urllib.parse.quote(symbol)
    for attempt in range(2):
        opener, crumb = _get_yahoo_crumb_session(proxy_url, force_refresh=(attempt == 1), timeout=timeout)
        if not opener or not crumb:
            return None
        crumb_q = urllib.parse.quote(crumb)
        need_refresh = False
        for host in ("query2.finance.yahoo.com", "query1.finance.yahoo.com"):
            u = f"https://{host}/v10/finance/quoteSummary/{sym_q}?modules={modules}&crumb={crumb_q}"
            try:
                with opener.open(u, timeout=timeout) as resp:
                    return json.loads(resp.read().decode("utf-8", "replace"))
            except urllib.error.HTTPError as he:
                if he.code in (401, 403):
                    need_refresh = True
                    break
                continue
            except Exception:
                continue
        if not need_refresh:
            break
    return None


def _fnum(v: Any) -> float | None:
    if v is None or v == "":
        return None
    if isinstance(v, dict):
        v = v.get("raw")
    try:
        x = float(v)
        return x if math.isfinite(x) else None
    except (TypeError, ValueError):
        return None


def _round_or_none(v: Any, nd: int = 2) -> float | None:
    x = _fnum(v)
    return round(x, nd) if x is not None else None


# ── US GICS 11 Sector ETFs (weights approximate S&P 500 capitalization) ──────
US_GICS_SECTORS: list[tuple[str, str, str, float]] = [
    ("XLK", "Technology", "科技", 31.5),
    ("XLF", "Financials", "金融", 13.8),
    ("XLV", "Health Care", "医疗健康", 11.4),
    ("XLY", "Cons. Discret.", "可选消费", 10.5),
    ("XLC", "Comm. Services", "通信服务", 9.2),
    ("XLI", "Industrials", "工业", 8.5),
    ("XLP", "Cons. Staples", "必需消费", 5.8),
    ("XLE", "Energy", "能源", 3.4),
    ("XLU", "Utilities", "公用事业", 2.4),
    ("XLRE", "Real Estate", "房地产", 2.2),
    ("XLB", "Materials", "原材料", 2.1),
]

GLOBAL_COUNTRY_ETFS: list[tuple[str, str, str, float]] = [
    ("SPY", "United States", "美国 S&P500", 60.0),
    ("EWJ", "Japan", "日本 Nikkei", 6.2),
    ("EWU", "United Kingdom", "英国 FTSE", 3.8),
    ("EWG", "Germany", "德国 DAX", 2.6),
    ("EWQ", "France", "法国 CAC", 2.9),
    ("EWL", "Switzerland", "瑞士 SMI", 2.5),
    ("EWC", "Canada", "加拿大 TSX", 3.0),
    ("EWA", "Australia", "澳大利亚 ASX", 2.1),
    ("MCHI", "China", "中国离岸 MSCI", 3.4),
    ("EWH", "Hong Kong", "香港", 1.2),
    ("INDA", "India", "印度 Nifty", 2.4),
    ("EWT", "Taiwan", "中国台湾", 2.2),
    ("EWY", "South Korea", "韩国 KOSPI", 1.6),
    ("EWZ", "Brazil", "巴西", 0.9),
]


def _yahoo_spark_batch(symbols: list[str], *, proxy_url: str = "", rng: str = "5d", interval: str = "1d") -> dict[str, dict]:
    out: dict[str, dict] = {}
    if not symbols:
        return out
    qs = urllib.parse.urlencode({"symbols": ",".join(symbols), "range": rng, "interval": interval})
    data = None
    for host in ("query1.finance.yahoo.com", "query2.finance.yahoo.com"):
        try:
            data = _http_get_json(f"https://{host}/v8/finance/spark?{qs}", proxy_url=proxy_url, timeout=8.0)
            if isinstance(data, dict) and data:
                break
        except Exception:
            continue
    if not isinstance(data, dict):
        return out
    for sym, node in data.items():
        if not isinstance(node, dict):
            continue
        closes = [c for c in (node.get("close") or []) if _fnum(c) is not None]
        if not closes:
            continue
        last = float(closes[-1])
        prev = _fnum(node.get("chartPreviousClose"))
        if len(closes) >= 2:
            prev = float(closes[-2])
        if prev is None or prev == 0:
            prev = last
        chg = last - prev
        pct = (chg / prev) * 100.0 if prev else 0.0
        out[sym] = {
            "symbol": sym,
            "price": round(last, 4),
            "prev": round(prev, 4),
            "chg": round(chg, 4),
            "pct": round(pct, 2),
            "spark": [round(float(x), 4) for x in closes[-30:]],
        }
    return out


def _fred_csv_latest(series_id: str, *, proxy_url: str = "", limit: int = 40) -> dict[str, Any]:
    """Fetch public FRED series via zero-key fredgraph.csv endpoint."""
    url = f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={urllib.parse.quote(series_id)}"
    txt = _http_get_text(url, proxy_url=proxy_url, timeout=8.0)
    rows: list[tuple[str, float]] = []
    reader = csv.reader(io.StringIO(txt))
    next(reader, None)
    for r in reader:
        if len(r) < 2:
            continue
        v = _fnum(r[1])
        if v is not None:
            rows.append((r[0].strip(), v))
    if not rows:
        return {}
    tail = rows[-limit:]
    last_d, last_v = tail[-1]
    prev_v = tail[-2][1] if len(tail) >= 2 else last_v
    return {
        "id": series_id,
        "date": last_d,
        "value": round(last_v, 3),
        "chg": round(last_v - prev_v, 3),
        "history": [round(x[1], 3) for x in tail],
        "dates": [x[0] for x in tail],
    }


def _to_yahoo_symbol(secid: str) -> str:
    s = str(secid or "").strip()
    if not s:
        return ""
    if s.startswith("YF."):
        return s[3:]
    if s.startswith("CG."):
        cg_map = {"bitcoin": "BTC-USD", "ethereum": "ETH-USD", "solana": "SOL-USD"}
        return cg_map.get(s[3:].lower(), s[3:].upper() + "-USD")
    if s.startswith("105.") or s.startswith("106.") or s.startswith("107."):
        return s.split(".", 1)[1]
    if s.startswith("116."):
        raw_code = s.split(".", 1)[1].strip()
        code = (raw_code.lstrip("0") or "0").zfill(4) if raw_code.isdigit() else raw_code
        return f"{code}.HK"
    if s.upper().endswith(".HK"):
        raw_code = s[:-3].strip()
        code = (raw_code.lstrip("0") or "0").zfill(4) if raw_code.isdigit() else raw_code
        return f"{code}.HK"
    if s.startswith("1.") and len(s.split(".", 1)[1]) == 6 and s.split(".", 1)[1].isdigit():
        return f"{s.split('.', 1)[1]}.SS"
    if s.startswith("0.") and len(s.split(".", 1)[1]) == 6 and s.split(".", 1)[1].isdigit():
        return f"{s.split('.', 1)[1]}.SZ"
    if s.endswith(".SH"):
        return s[:-3] + ".SS"
    return s


class TerminalModulesService:
    """Global institutional modules + SQLite multi-currency portfolio engine."""

    def __init__(self, market: Any, db_path: str, bus: Any = None):
        self.market = market
        self.db_path = db_path
        self.bus = bus
        self._port_quote_lock = threading.Lock()
        self._port_quote_fetching = False
        self._port_quote_ts = 0.0
        self._init_portfolio_schema()

    def _con(self) -> sqlite3.Connection:
        con = sqlite3.connect(self.db_path, timeout=20.0)
        con.row_factory = sqlite3.Row
        return con

    def _init_portfolio_schema(self) -> None:
        with self._con() as c:
            c.execute(
                """CREATE TABLE IF NOT EXISTS portfolio_positions (
                    id TEXT PRIMARY KEY,
                    secid TEXT NOT NULL,
                    symbol TEXT NOT NULL,
                    name TEXT NOT NULL DEFAULT '',
                    asset_class TEXT NOT NULL DEFAULT 'equity',
                    currency TEXT NOT NULL DEFAULT 'USD',
                    quantity REAL NOT NULL DEFAULT 0,
                    avg_cost REAL NOT NULL DEFAULT 0,
                    notes TEXT NOT NULL DEFAULT '',
                    updated_at INTEGER NOT NULL DEFAULT 0
                )"""
            )

    def _proxy(self) -> str:
        try:
            return self.market.resolve_proxy()
        except Exception:
            return ""

    # ── 1. Global Sector & Country Heatmap ────────────────────────────────────
    def global_sectors(self, region: str = "us", limit: int = 36, force: bool = False) -> dict[str, Any]:
        reg = (region or "us").strip().lower()
        if reg in ("cn", "a", "china"):
            res = self.market.sectors(limit=limit, force=force)
            if isinstance(res, dict):
                res = dict(res)
                res["region"] = "cn"
            return res

        ckey = f"global_sectors:{reg}"
        if not force:
            cached = self.market.store.cache_get(ckey)
            if cached:
                return cached

        spec = US_GICS_SECTORS if reg == "us" else GLOBAL_COUNTRY_ETFS
        syms = [x[0] for x in spec]
        px = self._proxy()
        quotes = _yahoo_spark_batch(syms, proxy_url=px, rng="5d", interval="1d")

        items: list[dict[str, Any]] = []
        for sym, en_name, zh_name, weight in spec:
            q = quotes.get(sym)
            if not q:
                continue
            items.append({
                "secid": f"YF.{sym}",
                "symbol": sym,
                "name": f"{zh_name} ({sym})",
                "name_en": f"{en_name} ({sym})",
                "price": q["price"],
                "pct": q["pct"],
                "chg": q["chg"],
                "value": weight,
                "market_cap": weight * 1e11,
                "turnover": weight * 1e9,
            })

        if not items:
            stale = self.market.store.cache_get(ckey, allow_stale=True)
            if stale:
                return stale

        now_ts = int(time.time())
        out = {
            "ok": True,
            "region": reg,
            "source": "Yahoo Finance ETFs",
            "is_live": bool(items),
            "quote_time": datetime.datetime.now().strftime("%H:%M"),
            "items": items,
            "_meta": {"updated_at": now_ts, "source": "Yahoo Finance", "stale": False},
        }
        if items:
            self.market.store.cache_set(ckey, out, ttl=60)
        return out

    # ── 2. Global Economic, Central Bank & Earnings Calendar ──────────────────
    def economic_calendar(self, force: bool = False) -> dict[str, Any]:
        ckey = "global_econ_calendar_v1"
        if not force:
            cached = self.market.store.cache_get(ckey)
            if cached:
                return cached

        px = self._proxy()
        events: list[dict[str, Any]] = []
        sources_used: list[str] = []

        # Source A: Public ForexFactory / FairEconomy weekly global macro calendar JSON
        urls = [
            "https://nfs.faireconomy.media/ff_calendar_thisweek.json",
            "https://nfs.faireconomy.media/ff_calendar_nextweek.json",
        ]
        cb_kws = ("fomc", "fed ", "ecb", "boj", "boe", "pboc", "rba", "boc", "snb", "rate decision", "monetary policy", "central bank", "interest rate", "press conference", "powell", "lagarde", "ueda")
        imp_map = {"high": "high", "medium": "medium", "low": "low", "holiday": "low"}

        def _fetch_ff(u: str) -> list[dict]:
            try:
                d = _http_get_json(u, proxy_url=px, timeout=8.0)
                return d if isinstance(d, list) else []
            except Exception:
                return []

        with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
            futs = [pool.submit(_fetch_ff, u) for u in urls]
            for f in futs:
                rows = f.result()
                if rows and "ForexFactory" not in sources_used:
                    sources_used.append("ForexFactory")
                for idx, r in enumerate(rows):
                    if not isinstance(r, dict):
                        continue
                    title = str(r.get("title") or "").strip()
                    date_raw = str(r.get("date") or "").strip()
                    if not title or not date_raw:
                        continue
                    try:
                        dt = datetime.datetime.fromisoformat(date_raw)
                        if dt.tzinfo is None:
                            dt = dt.replace(tzinfo=datetime.timezone.utc)
                        ts = int(dt.timestamp())
                        iso = dt.astimezone(datetime.timezone.utc).isoformat()
                    except Exception:
                        continue
                    ccy = str(r.get("country") or "GLOBAL").upper()
                    raw_imp = str(r.get("impact") or "Low").strip().lower()
                    if raw_imp == "holiday":
                        continue
                    imp = imp_map.get(raw_imp, "low")
                    t_low = title.lower()
                    cat = "central_bank" if any(k in t_low for k in cb_kws) else "macro"
                    events.append({
                        "id": f"ff_{ts}_{ccy}_{idx}",
                        "ts": ts,
                        "time_iso": iso,
                        "country": ccy,
                        "category": cat,
                        "impact": imp,
                        "title": title,
                        "forecast": str(r.get("forecast") or "").strip(),
                        "previous": str(r.get("previous") or "").strip(),
                        "actual": str(r.get("actual") or "").strip(),
                        "symbol": "",
                    })

        # Source B: Watchlist upcoming earnings dates (best-effort via Yahoo quoteSummary calendarEvents)
        try:
            wl = self.market.store.list_watchlist() or []
            us_syms = []
            for it in wl:
                ys = _to_yahoo_symbol(it.get("secid") or "")
                if ys and not ys.startswith("^") and "=" not in ys and "-USD" not in ys and not ys.endswith((".SS", ".SZ")):
                    us_syms.append((ys, str(it.get("name") or ys), str(it.get("secid") or "")))
            for ys, nm, sid in us_syms[:6]:
                try:
                    j = _yahoo_quote_summary(ys, "calendarEvents", proxy_url=px, timeout=5.0)
                    res0 = ((j or {}).get("quoteSummary") or {}).get("result") or []
                    ce = (res0[0] or {}).get("calendarEvents") if res0 else None
                    earn = (ce or {}).get("earnings") or {}
                    edates = earn.get("earningsDate") or []
                    if edates and isinstance(edates[0], dict) and edates[0].get("raw"):
                        ets = int(edates[0]["raw"])
                        now_ts = int(time.time())
                        if now_ts - 86400 <= ets <= now_ts + 45 * 86400:
                            eps_avg = _round_or_none((earn.get("earningsAverage") or {}).get("raw"), 2)
                            events.append({
                                "id": f"earn_{ys}_{ets}",
                                "ts": ets,
                                "time_iso": datetime.datetime.fromtimestamp(ets, tz=datetime.timezone.utc).isoformat(),
                                "country": "US",
                                "category": "earnings",
                                "impact": "high",
                                "title": f"{nm} ({ys}) Earnings Release",
                                "forecast": f"EPS {eps_avg}" if eps_avg is not None else "",
                                "previous": "",
                                "actual": "",
                                "symbol": sid or f"YF.{ys}",
                            })
                            if "Yahoo Earnings" not in sources_used:
                                sources_used.append("Yahoo Earnings")
                except Exception:
                    continue
        except Exception:
            pass

        # Deduplicate & sort chronologically
        seen: set[str] = set()
        deduped: list[dict[str, Any]] = []
        for ev in sorted(events, key=lambda x: (x["ts"], 0 if x["impact"] == "high" else 1)):
            k = f"{ev['ts']}:{ev['country']}:{ev['title']}"
            if k in seen:
                continue
            seen.add(k)
            deduped.append(ev)

        if not deduped:
            stale = self.market.store.cache_get(ckey, allow_stale=True)
            if stale:
                return stale

        now_ts = int(time.time())
        out = {
            "ok": True,
            "events": deduped,
            "source": " · ".join(sources_used) if sources_used else "Global Calendar",
            "updated_at": now_ts,
            "_meta": {"updated_at": now_ts, "source": " · ".join(sources_used) or "Calendar", "stale": False},
        }
        if deduped:
            self.market.store.cache_set(ckey, out, ttl=300)
        return out

    # ── 3. Global Volatility, Credit & Liquidity Regime ───────────────────────
    def vol_credit_regime(self, force: bool = False) -> dict[str, Any]:
        ckey = "global_vol_credit_regime_v1"
        if not force:
            cached = self.market.store.cache_get(ckey)
            if cached:
                return cached

        px = self._proxy()
        yf_syms = ["^VIX", "^VXN", "^MOVE", "DX-Y.NYB", "HYG", "LQD", "TLT", "GLD"]
        fred_ids = ["BAMLH0A0HYM2", "BAMLC0A0CM", "SOFR", "RRPONTSYD"]

        yf_data: dict[str, dict] = {}
        fred_data: dict[str, dict] = {}

        with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
            f_yf = pool.submit(_yahoo_spark_batch, yf_syms, proxy_url=px, rng="3mo", interval="1d")
            f_fred = {fid: pool.submit(_fred_csv_latest, fid, proxy_url=px, limit=45) for fid in fred_ids}
            try:
                yf_data = f_yf.result(timeout=10.0) or {}
            except Exception:
                yf_data = {}
            for fid, fut in f_fred.items():
                try:
                    res = fut.result(timeout=10.0)
                    if res:
                        fred_data[fid] = res
                except Exception:
                    pass

        vix = yf_data.get("^VIX") or {}
        vxn = yf_data.get("^VXN") or {}
        move = yf_data.get("^MOVE") or {}
        dxy = yf_data.get("DX-Y.NYB") or {}
        hyg = yf_data.get("HYG") or {}
        lqd = yf_data.get("LQD") or {}

        hy_oas = fred_data.get("BAMLH0A0HYM2") or {}
        ig_oas = fred_data.get("BAMLC0A0CM") or {}
        sofr = fred_data.get("SOFR") or {}
        rrp = fred_data.get("RRPONTSYD") or {}

        # Compute Risk Regime Score (0 = Extreme Risk-Off / Stress, 100 = Calm Risk-On)
        score_parts: list[float] = []
        vix_val = _fnum(vix.get("price"))
        if vix_val is not None:
            # VIX 12 -> 90, VIX 20 -> 55, VIX 35 -> 10
            score_parts.append(max(0.0, min(100.0, 100.0 - (vix_val - 10.0) * 3.6)))
        move_val = _fnum(move.get("price"))
        if move_val is not None:
            # MOVE 75 -> 85, MOVE 105 -> 50, MOVE 145 -> 10
            score_parts.append(max(0.0, min(100.0, 100.0 - (move_val - 65.0) * 1.15)))
        hy_val = _fnum(hy_oas.get("value"))
        if hy_val is not None:
            # HY OAS 3.0% -> 82, 4.5% -> 52, 7.0% -> 10
            score_parts.append(max(0.0, min(100.0, 100.0 - (hy_val - 2.2) * 18.0)))
        hyg_pct = _fnum(hyg.get("pct"))
        lqd_pct = _fnum(lqd.get("pct"))
        if hyg_pct is not None and lqd_pct is not None:
            rel = hyg_pct - lqd_pct
            score_parts.append(max(0.0, min(100.0, 55.0 + rel * 18.0)))

        regime_score = round(sum(score_parts) / len(score_parts)) if score_parts else 50
        if regime_score >= 65:
            regime_label, regime_label_en, regime_tone = "风险偏好 (Risk-On)", "Risk-On", "up"
        elif regime_score <= 38:
            regime_label, regime_label_en, regime_tone = "避险承压 (Risk-Off)", "Risk-Off", "down"
        else:
            regime_label, regime_label_en, regime_tone = "中性震荡 (Neutral)", "Neutral", "neutral"

        metrics: list[dict[str, Any]] = []
        if vix_val is not None:
            metrics.append({
                "key": "vix", "label": "VIX 美股波动", "label_en": "VIX Equity Vol",
                "value": f"{vix_val:.2f}", "raw": vix_val,
                "chg": f"{vix.get('pct', 0):+.2f}%", "chg_num": vix.get("pct", 0),
                "state": "stress" if vix_val >= 25 else ("warn" if vix_val >= 18 else "calm"),
                "spark": vix.get("spark") or [],
                "secid": "YF.^VIX",
            })
        if move_val is not None:
            metrics.append({
                "key": "move", "label": "MOVE 美债波动", "label_en": "MOVE Rates Vol",
                "value": f"{move_val:.1f}", "raw": move_val,
                "chg": f"{move.get('pct', 0):+.2f}%", "chg_num": move.get("pct", 0),
                "state": "stress" if move_val >= 120 else ("warn" if move_val >= 95 else "calm"),
                "spark": move.get("spark") or [],
                "secid": "YF.^MOVE",
            })
        elif _fnum(vxn.get("price")) is not None:
            vxn_v = float(vxn["price"])
            metrics.append({
                "key": "vxn", "label": "VXN 纳指波动", "label_en": "VXN Nasdaq Vol",
                "value": f"{vxn_v:.2f}", "raw": vxn_v,
                "chg": f"{vxn.get('pct', 0):+.2f}%", "chg_num": vxn.get("pct", 0),
                "state": "stress" if vxn_v >= 28 else ("warn" if vxn_v >= 20 else "calm"),
                "spark": vxn.get("spark") or [],
                "secid": "YF.^VXN",
            })
        if hy_val is not None:
            metrics.append({
                "key": "hy_oas", "label": "高收益债 OAS", "label_en": "US HY OAS",
                "value": f"{hy_val:.2f}%", "raw": hy_val,
                "chg": f"{hy_oas.get('chg', 0):+.2f}%", "chg_num": hy_oas.get("chg", 0),
                "state": "stress" if hy_val >= 5.0 else ("warn" if hy_val >= 3.8 else "calm"),
                "spark": hy_oas.get("history") or [],
                "sub": hy_oas.get("date") or "",
            })
        elif _fnum(hyg.get("price")) is not None:
            metrics.append({
                "key": "hyg", "label": "HYG 高收益债", "label_en": "HYG Credit ETF",
                "value": f"{hyg['price']:.2f}", "raw": hyg["price"],
                "chg": f"{hyg.get('pct', 0):+.2f}%", "chg_num": hyg.get("pct", 0),
                "state": "calm" if (hyg.get("pct") or 0) >= 0 else "warn",
                "spark": hyg.get("spark") or [],
                "secid": "YF.HYG",
            })
        ig_val = _fnum(ig_oas.get("value"))
        if ig_val is not None:
            metrics.append({
                "key": "ig_oas", "label": "投资级债 OAS", "label_en": "US IG OAS",
                "value": f"{ig_val:.2f}%", "raw": ig_val,
                "chg": f"{ig_oas.get('chg', 0):+.2f}%", "chg_num": ig_oas.get("chg", 0),
                "state": "stress" if ig_val >= 1.5 else ("warn" if ig_val >= 1.1 else "calm"),
                "spark": ig_oas.get("history") or [],
                "sub": ig_oas.get("date") or "",
            })
        dxy_val = _fnum(dxy.get("price"))
        if dxy_val is not None:
            metrics.append({
                "key": "dxy", "label": "DXY 美元指数", "label_en": "US Dollar (DXY)",
                "value": f"{dxy_val:.2f}", "raw": dxy_val,
                "chg": f"{dxy.get('pct', 0):+.2f}%", "chg_num": dxy.get("pct", 0),
                "state": "neutral",
                "spark": dxy.get("spark") or [],
                "secid": "YF.DX-Y.NYB",
            })
        sofr_val = _fnum(sofr.get("value"))
        if sofr_val is not None:
            metrics.append({
                "key": "sofr", "label": "SOFR 隔夜利率", "label_en": "SOFR Funding",
                "value": f"{sofr_val:.2f}%", "raw": sofr_val,
                "chg": f"{sofr.get('chg', 0):+.2f}%", "chg_num": sofr.get("chg", 0),
                "state": "neutral",
                "spark": sofr.get("history") or [],
                "sub": sofr.get("date") or "",
            })
        rrp_val = _fnum(rrp.get("value"))
        if rrp_val is not None:
            metrics.append({
                "key": "rrp", "label": "美联储 ON RRP", "label_en": "Fed ON RRP",
                "value": f"${rrp_val:.0f}B", "raw": rrp_val,
                "chg": f"{rrp.get('chg', 0):+.1f}B", "chg_num": rrp.get("chg", 0),
                "state": "neutral",
                "spark": rrp.get("history") or [],
                "sub": rrp.get("date") or "",
            })

        if not metrics:
            stale = self.market.store.cache_get(ckey, allow_stale=True)
            if stale:
                return stale

        now_ts = int(time.time())
        out = {
            "ok": True,
            "regime_score": regime_score,
            "regime_label": regime_label,
            "regime_label_en": regime_label_en,
            "regime_tone": regime_tone,
            "metrics": metrics,
            "source": "Yahoo · FRED",
            "updated_at": now_ts,
            "_meta": {"updated_at": now_ts, "source": "Yahoo · FRED", "stale": False},
        }
        if metrics:
            self.market.store.cache_set(ckey, out, ttl=120)
        return out

    # ── 4. Global Security Fundamentals & Filings Snapshot ────────────────────
    def security_fundamentals(self, secid: str, force: bool = False) -> dict[str, Any]:
        sid = str(secid or "").strip()
        if not sid:
            return {"ok": False, "error": "Missing secid"}
        ckey = f"sec_fund_snap_v2:{sid}"
        if not force:
            cached = self.market.store.cache_get(ckey)
            if cached:
                return cached

        px = self._proxy()
        ys = _to_yahoo_symbol(sid)
        snap: dict[str, Any] = {
            "ok": True,
            "secid": sid,
            "symbol": ys or sid,
            "name": "",
            "exchange": "",
            "currency": "",
            "sector": "",
            "industry": "",
            "price": None,
            "pct": None,
            "market_cap": None,
            "pe_ttm": None,
            "pe_fwd": None,
            "pb": None,
            "ps": None,
            "ev_ebitda": None,
            "div_yield": None,
            "roe": None,
            "gross_margin": None,
            "op_margin": None,
            "rev_yoy": None,
            "eps_yoy": None,
            "debt_to_equity": None,
            "beta": None,
            "week52_low": None,
            "week52_high": None,
            "next_earnings": "",
            "announcements": [],
            "source": "",
        }

        # Path 1: Yahoo Finance quoteSummary with Cookie+Crumb auth (works globally for US / EU / JP / HK / CN / ETFs)
        if ys and not ys.startswith("^"):
            mods = "price,summaryDetail,defaultKeyStatistics,financialData,assetProfile,calendarEvents"
            try:
                j = _yahoo_quote_summary(ys, mods, proxy_url=px, timeout=7.5)
                res_list = ((j or {}).get("quoteSummary") or {}).get("result") or []
                if res_list:
                    r0 = res_list[0] or {}
                    pr = r0.get("price") or {}
                    sd = r0.get("summaryDetail") or {}
                    ks = r0.get("defaultKeyStatistics") or {}
                    fd = r0.get("financialData") or {}
                    ap = r0.get("assetProfile") or {}
                    ce = r0.get("calendarEvents") or {}

                    snap["name"] = str(pr.get("shortName") or pr.get("longName") or snap["symbol"])
                    snap["exchange"] = str(pr.get("exchangeName") or "")
                    snap["currency"] = str(pr.get("currency") or "")
                    snap["sector"] = str(ap.get("sector") or "")
                    snap["industry"] = str(ap.get("industry") or "")
                    snap["price"] = _round_or_none(pr.get("regularMarketPrice"), 4)
                    pct_raw = _fnum(pr.get("regularMarketChangePercent"))
                    snap["pct"] = round(pct_raw * 100.0, 2) if pct_raw is not None else None
                    snap["market_cap"] = _fnum(pr.get("marketCap") or sd.get("marketCap"))
                    snap["pe_ttm"] = _round_or_none(sd.get("trailingPE"), 2)
                    snap["pe_fwd"] = _round_or_none(sd.get("forwardPE") or ks.get("forwardPE"), 2)
                    snap["pb"] = _round_or_none(ks.get("priceToBook"), 2)
                    snap["ps"] = _round_or_none(sd.get("priceToSalesTrailing12Months"), 2)
                    snap["ev_ebitda"] = _round_or_none(ks.get("enterpriseToEbitda"), 2)
                    dy = _fnum(sd.get("dividendYield") or sd.get("trailingAnnualDividendYield"))
                    snap["div_yield"] = round(dy * 100.0, 2) if dy is not None else None
                    roe = _fnum(fd.get("returnOnEquity"))
                    snap["roe"] = round(roe * 100.0, 2) if roe is not None else None
                    gm = _fnum(fd.get("grossMargins"))
                    snap["gross_margin"] = round(gm * 100.0, 2) if gm is not None else None
                    om = _fnum(fd.get("operatingMargins"))
                    snap["op_margin"] = round(om * 100.0, 2) if om is not None else None
                    rg = _fnum(fd.get("revenueGrowth"))
                    snap["rev_yoy"] = round(rg * 100.0, 2) if rg is not None else None
                    eg = _fnum(fd.get("earningsGrowth"))
                    snap["eps_yoy"] = round(eg * 100.0, 2) if eg is not None else None
                    snap["debt_to_equity"] = _round_or_none(fd.get("debtToEquity"), 1)
                    snap["beta"] = _round_or_none(ks.get("beta") or sd.get("beta"), 2)
                    snap["week52_low"] = _round_or_none(sd.get("fiftyTwoWeekLow"), 4)
                    snap["week52_high"] = _round_or_none(sd.get("fiftyTwoWeekHigh"), 4)
                    ed = ((ce.get("earnings") or {}).get("earningsDate") or [])
                    if ed and isinstance(ed[0], dict) and ed[0].get("fmt"):
                        snap["next_earnings"] = str(ed[0]["fmt"])
                    snap["source"] = "Yahoo Finance"
            except Exception:
                pass

        # Path 2: Enrich / fallback via existing O2 data_hub fundamentals & announcements
        try:
            fh = self.market.fundamentals(sid, limit=4)
            if isinstance(fh, dict) and fh.get("ok"):
                rows = fh.get("rows") or fh.get("items") or []
                latest = rows[0] if rows else {}
                if isinstance(latest, dict):
                    if snap["pe_ttm"] is None:
                        snap["pe_ttm"] = _round_or_none(latest.get("pe_ttm") or latest.get("pe"), 2)
                    if snap["pb"] is None:
                        snap["pb"] = _round_or_none(latest.get("pb"), 2)
                    if snap["roe"] is None:
                        snap["roe"] = _round_or_none(latest.get("roe"), 2)
                    if snap["rev_yoy"] is None:
                        snap["rev_yoy"] = _round_or_none(latest.get("revenue_yoy") or latest.get("rev_yoy"), 2)
                    if snap["eps_yoy"] is None:
                        snap["eps_yoy"] = _round_or_none(latest.get("net_profit_yoy") or latest.get("profit_yoy"), 2)
                    if snap["gross_margin"] is None:
                        snap["gross_margin"] = _round_or_none(latest.get("gross_margin"), 2)
                    if not snap["source"]:
                        snap["source"] = str(fh.get("source") or "O2 DataHub")
        except Exception:
            pass

        # Enrich price & 52W range from Yahoo v8 chart if v10 was rate-limited
        if snap["price"] is None and ys:
            try:
                sp = _yahoo_spark_batch([ys], proxy_url=px, rng="1y", interval="1wk").get(ys)
                if sp:
                    snap["price"] = sp["price"]
                    snap["pct"] = sp["pct"]
                    if sp["spark"]:
                        snap["week52_low"] = snap["week52_low"] or min(sp["spark"])
                        snap["week52_high"] = snap["week52_high"] or max(sp["spark"])
                    if not snap["source"]:
                        snap["source"] = "Yahoo Chart"
            except Exception:
                pass

        # Recent announcements / SEC / exchange filings
        try:
            ann = self.market.announcements(sid, limit=6)
            if isinstance(ann, dict):
                raw_ann = ann.get("items") or ann.get("rows") or []
                for a in raw_ann[:6]:
                    if not isinstance(a, dict):
                        continue
                    snap["announcements"].append({
                        "title": str(a.get("title") or a.get("name") or "").strip(),
                        "date": str(a.get("date") or a.get("pub_date") or a.get("published_at") or "")[:10],
                        "url": str(a.get("url") or a.get("link") or "").strip(),
                    })
        except Exception:
            pass

        now_ts = int(time.time())
        snap["updated_at"] = now_ts
        snap["_meta"] = {"updated_at": now_ts, "source": snap["source"] or "DataHub", "stale": False}
        has_fund = any(snap.get(k) is not None for k in ("market_cap", "pe_ttm", "pe_fwd", "pb", "roe"))
        self.market.store.cache_set(ckey, snap, ttl=900 if has_fund else 45)
        return snap

    # ── 5. Multi-Currency Portfolio & Exposure Monitor ────────────────────────
    def _fx_to_usd_rates(self) -> dict[str, float]:
        """Return { CCY: USD per 1 unit of CCY } strictly from local cache (<1ms, zero network block)."""
        rates = {"USD": 1.0, "CNY": 0.138, "CNH": 0.138, "HKD": 0.128, "EUR": 1.08, "GBP": 1.27, "JPY": 0.0066, "CHF": 1.13, "AUD": 0.65, "CAD": 0.72, "SGD": 0.75}
        try:
            mc = self.market.store.cache_get("macro", allow_stale=True)
            fx_raw = (mc or {}).get("fx") or {}
            if isinstance(fx_raw, dict):
                fx_rates = fx_raw.get("rates") if isinstance(fx_raw.get("rates"), dict) else fx_raw
                for k, v in fx_rates.items():
                    fv = _fnum(v)
                    if not fv or fv <= 0:
                        continue
                    ku = str(k).upper().replace("/", "")
                    if ku in ("CNY", "USDCNY", "USDCNH"):
                        rates["CNY"] = rates["CNH"] = 1.0 / fv
                    elif ku in ("HKD", "USDHKD"):
                        rates["HKD"] = 1.0 / fv
                    elif ku in ("JPY", "USDJPY"):
                        rates["JPY"] = 1.0 / fv
                    elif ku in ("EUR", "USDEUR"):
                        rates["EUR"] = 1.0 / fv if fv < 1.5 and ku == "USDEUR" else fv
                    elif ku == "EURUSD":
                        rates["EUR"] = fv
                    elif ku == "GBPUSD":
                        rates["GBP"] = fv
                    elif ku in ("GBP", "USDGBP"):
                        rates["GBP"] = 1.0 / fv if fv < 1.0 else fv
                    elif ku in ("CHF", "USDCHF"):
                        rates["CHF"] = 1.0 / fv
                    elif ku in ("SGD", "USDSGD"):
                        rates["SGD"] = 1.0 / fv
        except Exception:
            pass
        return rates

    def _spawn_portfolio_quote_refresh(self, sid_to_yf: dict[str, str]) -> None:
        """Non-blocking background single-flight refresh for any portfolio symbols missing from overview cache."""
        if not sid_to_yf:
            return
        with self._port_quote_lock:
            if self._port_quote_fetching or (time.time() - self._port_quote_ts) < 20.0:
                return
            self._port_quote_fetching = True

        def _bg() -> None:
            try:
                syms = list(dict.fromkeys(sid_to_yf.values()))
                fetched = _yahoo_spark_batch(syms, proxy_url=self._proxy())
                if fetched:
                    prev = self.market.store.cache_get("portfolio_extra_quotes", allow_stale=True)
                    merged = dict(prev) if isinstance(prev, dict) else {}
                    for sid, ys in sid_to_yf.items():
                        if ys in fetched:
                            merged[sid] = fetched[ys]
                    self.market.store.cache_set("portfolio_extra_quotes", merged, ttl=180)
                    if self.bus:
                        self.bus.publish("portfolio", {"updated_at": int(time.time())})
            except Exception:
                pass
            finally:
                with self._port_quote_lock:
                    self._port_quote_fetching = False
                    self._port_quote_ts = time.time()

        threading.Thread(target=_bg, daemon=True, name="o2-portfolio-quotes").start()

    def portfolio_list(self, base_currency: str = "USD") -> dict[str, Any]:
        """Instantaneous (<5ms) multi-currency portfolio valuation using cached quotes + async background enrichment."""
        base_ccy = (base_currency or "USD").strip().upper()
        with self._con() as c:
            rows = [dict(r) for r in c.execute("SELECT * FROM portfolio_positions ORDER BY updated_at DESC").fetchall()]

        fx_usd = self._fx_to_usd_rates()
        base_per_usd = 1.0 / (fx_usd.get(base_ccy) or 1.0)

        # Build live quote lookup strictly from local L1/L2 cache (<1ms, handles both list and dict panels)
        quote_map: dict[str, dict] = {}
        try:
            extra = self.market.store.cache_get("portfolio_extra_quotes", allow_stale=True)
            if isinstance(extra, dict):
                quote_map.update(extra)
        except Exception:
            pass
        try:
            ov = self.market.store.cache_get("overview", allow_stale=True) or {}
            buckets: list[Any] = [ov.get("watchlist"), ov.get("ribbon")]
            panels = ov.get("panels")
            if isinstance(panels, dict):
                buckets.extend(panels.values())
            elif isinstance(panels, list):
                for p in panels:
                    if isinstance(p, dict) and isinstance(p.get("items"), list):
                        buckets.append(p["items"])
            for arr in buckets:
                if not isinstance(arr, list):
                    continue
                for it in arr:
                    if isinstance(it, dict) and _fnum(it.get("price")) is not None:
                        if it.get("secid"):
                            quote_map[str(it["secid"])] = it
                        if it.get("symbol"):
                            quote_map[str(it["symbol"]).upper()] = it
        except Exception:
            pass

        missing_sid_to_yf: dict[str, str] = {}
        for r in rows:
            if r["asset_class"] == "cash":
                continue
            sid = str(r["secid"] or "")
            sym_u = str(r["symbol"] or "").upper()
            if sid not in quote_map and sym_u not in quote_map:
                ys = _to_yahoo_symbol(sid or sym_u)
                if ys:
                    missing_sid_to_yf[sid or sym_u] = ys
        if missing_sid_to_yf:
            self._spawn_portfolio_quote_refresh(missing_sid_to_yf)

        positions: list[dict[str, Any]] = []
        total_mv_base = 0.0
        total_cost_base = 0.0
        total_day_pnl_base = 0.0
        by_asset: dict[str, float] = {}
        by_ccy: dict[str, float] = {}

        for r in rows:
            qty = float(r.get("quantity") or 0.0)
            avg_cost = float(r.get("avg_cost") or 0.0)
            ccy = str(r.get("currency") or "USD").upper()
            ac = str(r.get("asset_class") or "equity").lower()
            sid = str(r.get("secid") or "")
            sym_u = str(r.get("symbol") or "").upper()
            to_base = (fx_usd.get(ccy) or 1.0) * base_per_usd

            if ac == "cash":
                last_px = 1.0
                day_pct = 0.0
                day_chg = 0.0
            else:
                q = quote_map.get(sid) or quote_map.get(sym_u) or {}
                last_px = _fnum(q.get("price"))
                if last_px is None:
                    last_px = avg_cost
                day_pct = _fnum(q.get("pct")) or 0.0
                day_chg = _fnum(q.get("chg"))
                if day_chg is None and last_px and day_pct:
                    prev_px = last_px / (1.0 + day_pct / 100.0)
                    day_chg = last_px - prev_px
                day_chg = day_chg or 0.0

            mv_local = qty * last_px
            cost_local = qty * (1.0 if ac == "cash" else avg_cost)
            pnl_local = mv_local - cost_local
            pnl_pct = (pnl_local / cost_local * 100.0) if cost_local > 0 else 0.0
            day_pnl_local = qty * day_chg

            mv_base = mv_local * to_base
            cost_base = cost_local * to_base
            day_pnl_base = day_pnl_local * to_base

            total_mv_base += mv_base
            total_cost_base += cost_base
            total_day_pnl_base += day_pnl_base
            by_asset[ac] = by_asset.get(ac, 0.0) + mv_base
            by_ccy[ccy] = by_ccy.get(ccy, 0.0) + mv_base

            positions.append({
                "id": r["id"],
                "secid": sid,
                "symbol": r["symbol"],
                "name": r["name"] or r["symbol"],
                "asset_class": ac,
                "currency": ccy,
                "quantity": qty,
                "avg_cost": avg_cost,
                "price": round(last_px, 4),
                "day_pct": round(day_pct, 2),
                "mv_local": round(mv_local, 2),
                "mv_base": round(mv_base, 2),
                "pnl_base": round(mv_base - cost_base, 2),
                "pnl_pct": round(pnl_pct, 2),
                "day_pnl_base": round(day_pnl_base, 2),
                "notes": r.get("notes") or "",
            })

        for p in positions:
            p["weight"] = round((p["mv_base"] / total_mv_base * 100.0), 1) if total_mv_base > 0 else 0.0
        positions.sort(key=lambda x: x["mv_base"], reverse=True)

        asset_exposure = [
            {"key": k, "value": round(v, 2), "weight": round((v / total_mv_base * 100.0), 1) if total_mv_base > 0 else 0.0}
            for k, v in sorted(by_asset.items(), key=lambda kv: kv[1], reverse=True)
        ]
        ccy_exposure = [
            {"key": k, "value": round(v, 2), "weight": round((v / total_mv_base * 100.0), 1) if total_mv_base > 0 else 0.0}
            for k, v in sorted(by_ccy.items(), key=lambda kv: kv[1], reverse=True)
        ]
        total_pnl = total_mv_base - total_cost_base
        total_pnl_pct = (total_pnl / total_cost_base * 100.0) if total_cost_base > 0 else 0.0
        day_pnl_pct = (total_day_pnl_base / (total_mv_base - total_day_pnl_base) * 100.0) if (total_mv_base - total_day_pnl_base) > 0 else 0.0

        now_ts = int(time.time())
        return {
            "ok": True,
            "base_currency": base_ccy,
            "summary": {
                "total_value": round(total_mv_base, 2),
                "total_cost": round(total_cost_base, 2),
                "total_pnl": round(total_pnl, 2),
                "total_pnl_pct": round(total_pnl_pct, 2),
                "day_pnl": round(total_day_pnl_base, 2),
                "day_pnl_pct": round(day_pnl_pct, 2),
                "count": len(positions),
            },
            "positions": positions,
            "asset_exposure": asset_exposure,
            "currency_exposure": ccy_exposure,
            "_meta": {"updated_at": now_ts, "source": "Local Portfolio + Live FX", "stale": False},
        }

    def portfolio_upsert(self, item: dict[str, Any]) -> dict[str, Any]:
        pid = str(item.get("id") or "").strip() or f"pos_{uuid.uuid4().hex[:10]}"
        secid = str(item.get("secid") or item.get("symbol") or "").strip()
        symbol = str(item.get("symbol") or secid).strip()
        if not symbol:
            return {"ok": False, "error": "Missing symbol"}
        name = str(item.get("name") or symbol).strip()
        ac = str(item.get("asset_class") or "equity").strip().lower()
        ccy = str(item.get("currency") or "USD").strip().upper()
        qty = float(item.get("quantity") or 0.0)
        avg_cost = float(item.get("avg_cost") or 0.0)
        notes = str(item.get("notes") or "").strip()
        now_ts = int(time.time())
        with self._con() as c:
            c.execute(
                """INSERT INTO portfolio_positions
                   (id, secid, symbol, name, asset_class, currency, quantity, avg_cost, notes, updated_at)
                   VALUES (?,?,?,?,?,?,?,?,?,?)
                   ON CONFLICT(id) DO UPDATE SET
                     secid=excluded.secid, symbol=excluded.symbol, name=excluded.name,
                     asset_class=excluded.asset_class, currency=excluded.currency,
                     quantity=excluded.quantity, avg_cost=excluded.avg_cost,
                     notes=excluded.notes, updated_at=excluded.updated_at""",
                (pid, secid, symbol, name, ac, ccy, qty, avg_cost, notes, now_ts),
            )
        return {"ok": True, "id": pid}

    def portfolio_delete(self, pid: str) -> dict[str, Any]:
        with self._con() as c:
            c.execute("DELETE FROM portfolio_positions WHERE id=?", (str(pid or ""),))
        return {"ok": True}
