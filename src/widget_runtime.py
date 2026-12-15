from __future__ import annotations

import ast
import collections
import datetime
import functools
import itertools
import json
import math
import re
import statistics
import threading
import time
from concurrent.futures import ThreadPoolExecutor, TimeoutError as FutureTimeout

import api_tool as api_mod
import search as search_mod
import web_search_tool as web_search_mod

REFRESH_POLICIES = ("manual", "1m", "5m", "15m", "1h", "4h", "daily")
# 后台守护调度器仅刷低频策略；1m/5m 高频模块只在前台页面可见时由前端驱动，避免闲置时静默消耗资源和 API 额度
BACKGROUND_POLICIES = ("15m", "1h", "4h", "daily")
REFRESH_SECONDS = {
    "manual": 0,
    "1m": 60,
    "5m": 5 * 60,
    "15m": 15 * 60,
    "1h": 60 * 60,
    "4h": 4 * 60 * 60,
    "daily": 22 * 60 * 60,
}

SAFE_IMPORTS = {
    "math": math,
    "statistics": statistics,
    "datetime": datetime,
    "collections": collections,
    "itertools": itertools,
    "functools": functools,
    "json": json,
    "re": re,
}

FORBIDDEN_ATTRS = {
    "__class__", "__base__", "__bases__", "__mro__", "__subclasses__",
    "__globals__", "__builtins__", "__code__", "__closure__", "__dict__",
    "__loader__", "__spec__", "__import__", "__reduce__", "__reduce_ex__",
    "__getattribute__", "__setattr__", "__delattr__",
}

FORBIDDEN_NAMES = {
    "open", "exec", "eval", "compile", "__import__", "input", "breakpoint",
    "globals", "locals", "vars", "dir", "getattr", "setattr", "delattr",
    "memoryview", "type", "object",
}

LIVE_TEMPLATES = [
    {
        "id": "gold_oil_daily",
        "title": "金油比每日趋势",
        "refreshPolicy": "daily",
        "params": {"days": 90, "gold_secid": "101.GC00Y", "oil_secid": "112.B00Y"},
        "code": (
            "def build(ctx, params):\n"
            "    days = int(params.get('days', 90))\n"
            "    gold = ctx.market.kline(params.get('gold_secid', '101.GC00Y'), limit=days)\n"
            "    oil = ctx.market.kline(params.get('oil_secid', '112.B00Y'), limit=days)\n"
            "    oil_map = {x['time']: x['close'] for x in oil if x.get('close')}\n"
            "    dates, ratios = [], []\n"
            "    for g in gold:\n"
            "        t, gc = g.get('time'), g.get('close')\n"
            "        oc = oil_map.get(t)\n"
            "        if gc and oc:\n"
            "            dates.append(t)\n"
            "            ratios.append(round(gc / oc, 2))\n"
            "    avg = round(sum(ratios) / len(ratios), 2) if ratios else 0\n"
            "    cur = ratios[-1] if ratios else 0\n"
            "    prev = ratios[0] if ratios else 0\n"
            "    chg = round((cur - prev) / prev * 100, 1) if prev else 0\n"
            "    return {\n"
            "        '_card': {'kpi': f'{cur:.2f}', 'delta': f'{chg:+.1f}%', 'note': f'{days}D均值 {avg:.2f}'},\n"
            "        'tooltip': {'trigger': 'axis'},\n"
            "        'grid': {'containLabel': True, 'left': 12, 'right': 16, 'top': 20, 'bottom': 16},\n"
            "        'xAxis': {'type': 'category', 'data': dates},\n"
            "        'yAxis': {'type': 'value', 'scale': True},\n"
            "        'series': [{\n"
            "            'name': '金油比',\n"
            "            'type': 'line',\n"
            "            'smooth': 0.22,\n"
            "            'showSymbol': False,\n"
            "            'data': ratios,\n"
            "            'markLine': {'silent': True, 'symbol': 'none', 'data': [{'yAxis': avg, 'name': '均值'}]},\n"
            "        }],\n"
            "    }\n"
        ),
    },
    {
        "id": "sector_flow_top10",
        "title": "行业主力资金净流入 Top10",
        "refreshPolicy": "15m",
        "params": {"top_n": 10},
        "code": (
            "def build(ctx, params):\n"
            "    n = int(params.get('top_n', 10))\n"
            "    rows = ctx.market.sectors(limit=40)\n"
            "    rows = [r for r in rows if r.get('name')]\n"
            "    rows.sort(key=lambda r: float(r.get('pct') or 0), reverse=True)\n"
            "    top = rows[:n][::-1]\n"
            "    return {\n"
            "        'tooltip': {'trigger': 'axis', 'axisPointer': {'type': 'shadow'}},\n"
            "        'grid': {'containLabel': True, 'left': 12, 'right': 24, 'top': 16, 'bottom': 16},\n"
            "        'xAxis': {'type': 'value', 'axisLabel': {'formatter': '{value}%'}},\n"
            "        'yAxis': {'type': 'category', 'data': [r['name'] for r in top]},\n"
            "        'series': [{\n"
            "            'name': '涨跌幅',\n"
            "            'type': 'bar',\n"
            "            'barMaxWidth': 18,\n"
            "            'data': [round(float(r.get('pct') or 0), 2) for r in top],\n"
            "        }],\n"
            "    }\n"
        ),
    },
    {
        "id": "news_topic_daily",
        "title": "每日热点情报声量统计",
        "refreshPolicy": "1h",
        "params": {"keyword": "原油", "hours": 168},
        "code": (
            "def build(ctx, params):\n"
            "    kw = str(params.get('keyword', '')).strip()\n"
            "    hours = int(params.get('hours', 168))\n"
            "    items = ctx.news.query(q=kw, hours=hours, limit=200)\n"
            "    by_day = collections.Counter()\n"
            "    for it in items:\n"
            "        ts = int(it.get('published_at') or 0)\n"
            "        if ts > 0:\n"
            "            day = datetime.datetime.fromtimestamp(ts).strftime('%m-%d')\n"
            "            by_day[day] += 1\n"
            "    days = sorted(by_day.keys())\n"
            "    return {\n"
            "        'tooltip': {'trigger': 'axis'},\n"
            "        'grid': {'containLabel': True, 'left': 12, 'right': 16, 'top': 24, 'bottom': 20},\n"
            "        'xAxis': {'type': 'category', 'data': days},\n"
            "        'yAxis': {'type': 'value', 'minInterval': 1},\n"
            "        'series': [{\n"
            "            'name': (kw or '全网') + '快讯数',\n"
            "            'type': 'bar',\n"
            "            'barMaxWidth': 28,\n"
            "            'data': [by_day[d] for d in days],\n"
            "        }],\n"
            "    }\n"
        ),
    },
]


def normalize_refresh_policy(raw) -> str:
    s = str(raw or "manual").strip().lower()
    return s if s in REFRESH_POLICIES else "manual"


def is_widget_stale(item: dict, now_ts: float | None = None) -> bool:
    if not isinstance(item, dict):
        return False
    spec = item.get("spec") if isinstance(item.get("spec"), dict) else {}
    code = str(spec.get("code") or "").strip()
    if not code:
        return False
    policy = normalize_refresh_policy(spec.get("refreshPolicy") or spec.get("refresh_policy"))
    if policy == "manual":
        return False
    last_run = int(spec.get("lastRunAt") or spec.get("last_run_at") or 0)
    now = float(now_ts if now_ts is not None else time.time())
    if last_run <= 0:
        return True
    if policy == "daily":
        last_day = datetime.datetime.fromtimestamp(last_run).strftime("%Y-%m-%d")
        cur_day = datetime.datetime.fromtimestamp(now).strftime("%Y-%m-%d")
        return cur_day != last_day or (now - last_run) >= REFRESH_SECONDS["daily"]
    ttl = REFRESH_SECONDS.get(policy, 0)
    return ttl > 0 and (now - last_run) >= ttl


class _MarketProxy:
    def __init__(self, market_engine):
        self._m = market_engine

    def kline(self, secid: str, interval: str = "1d", limit: int = 120, name: str = "", force: bool = False) -> list[dict]:
        if self._m is None:
            return []
        lim = max(5, min(500, int(limit or 120)))
        res = self._m.kline(str(secid or "").strip(), interval=str(interval or "1d"), limit=lim, name=str(name or ""), force=bool(force))
        if isinstance(res, dict):
            bars = res.get("bars")
            if isinstance(bars, list):
                return bars
        return []

    def kline_full(self, secid: str, interval: str = "1d", limit: int = 120, name: str = "", force: bool = False) -> dict:
        if self._m is None:
            return {}
        lim = max(5, min(500, int(limit or 120)))
        res = self._m.kline(str(secid or "").strip(), interval=str(interval or "1d"), limit=lim, name=str(name or ""), force=bool(force))
        return res if isinstance(res, dict) else {}

    def overview(self, force: bool = False) -> dict:
        if self._m is None:
            return {}
        res = self._m.overview(force=bool(force))
        return res if isinstance(res, dict) else {}

    def sectors(self, limit: int = 36, force: bool = False) -> list[dict]:
        if self._m is None:
            return []
        lim = max(1, min(100, int(limit or 36)))
        res = self._m.sectors(limit=lim, force=bool(force))
        if isinstance(res, dict):
            for k in ("items", "sectors", "rows"):
                if isinstance(res.get(k), list):
                    return res[k]
        return res if isinstance(res, list) else []

    def macro(self, force: bool = False) -> dict:
        if self._m is None:
            return {}
        res = self._m.macro(force=bool(force))
        return res if isinstance(res, dict) else {}

    def bars(self, symbol: str, interval: str = "1d", limit: int = 120, adj: str = "qfq", force: bool = False) -> list[dict]:
        if self._m is None:
            return []
        lim = max(5, min(1000, int(limit or 120)))
        res = self._m.kline(
            str(symbol or "").strip(),
            interval=str(interval or "1d"),
            limit=lim,
            force=bool(force),
            include_news=False,
            adj=str(adj or "qfq"),
        )
        if isinstance(res, dict) and isinstance(res.get("bars"), list):
            return res["bars"]
        return []

    def fundamentals(self, symbol: str, limit: int = 12) -> list[dict]:
        if self._m is None or not hasattr(self._m, "fundamentals"):
            return []
        res = self._m.fundamentals(str(symbol or "").strip(), limit=max(1, min(40, int(limit or 12))))
        return res.get("items") or [] if isinstance(res, dict) else []

    def moneyflow(self, symbol: str, limit: int = 30) -> list[dict]:
        if self._m is None or not hasattr(self._m, "moneyflow"):
            return []
        res = self._m.moneyflow(str(symbol or "").strip(), limit=max(1, min(120, int(limit or 30))))
        return res.get("items") or [] if isinstance(res, dict) else []

    def announcements(self, symbol: str, limit: int = 15) -> list[dict]:
        if self._m is None or not hasattr(self._m, "announcements"):
            return []
        res = self._m.announcements(str(symbol or "").strip(), limit=max(1, min(50, int(limit or 15))))
        return res.get("items") or [] if isinstance(res, dict) else []

    def context(self, symbol: str, include_5m: bool = True, include_news: bool = True) -> dict:
        if self._m is None or not hasattr(self._m, "stock_context"):
            return {}
        res = self._m.stock_context(str(symbol or "").strip(), include_5m=bool(include_5m), include_news=bool(include_news))
        return res if isinstance(res, dict) else {}

    def health(self) -> dict:
        if self._m is None or not hasattr(self._m, "data_hub_health"):
            return {}
        res = self._m.data_hub_health()
        return res if isinstance(res, dict) else {}


class _ApiProxy:
    def __init__(self, cfg):
        self._cfg = cfg

    def list(self) -> list[dict]:
        if self._cfg is None:
            return []
        conns = api_mod.merged_connectors(self._cfg.data)
        return [
            {
                "id": c.get("id") or "",
                "name": c.get("name") or "",
                "category": c.get("category") or "",
                "base_url": c.get("base_url") or "",
            }
            for c in conns
            if isinstance(c, dict)
        ]

    def describe(self, connector: str) -> dict:
        if self._cfg is None:
            return {}
        res = api_mod.execute_api_call({"action": "get", "connector": str(connector or "").strip()}, {"cfg": self._cfg})
        return res if isinstance(res, dict) else {}

    def call(
        self,
        connector: str,
        path: str = "",
        method: str = "GET",
        query: dict | None = None,
        body: dict | None = None,
        headers: dict | None = None,
        extract_path: str = "",
        url: str = "",
    ):
        if self._cfg is None:
            raise RuntimeError("配置未就绪，无法调用外部 API")
        m = str(method or "GET").strip().upper()
        if m not in ("GET", "HEAD", "POST"):
            raise ValueError("模块脚本仅允许只读或查询类请求 (GET/POST)")
        args = {
            "connector": str(connector or "").strip(),
            "method": m,
            "path": str(path or "").strip(),
            "query": query if isinstance(query, dict) else {},
            "headers": headers if isinstance(headers, dict) else {},
        }
        if extract_path:
            args["extract_path"] = str(extract_path).strip()
        if url:
            args["url"] = str(url).strip()
        if body is not None:
            args["body"] = body
        res = api_mod.execute_api_call(args, {"cfg": self._cfg, "max_inline_chars": 2_000_000})
        if isinstance(res, dict):
            if res.get("json") is not None:
                return res["json"]
            if res.get("body_json") is not None:
                return res["body_json"]
            if res.get("xml") is not None:
                return res["xml"]
            if res.get("truncated") and res.get("full_output_path"):
                try:
                    with open(res["full_output_path"], encoding="utf-8") as f:
                        raw_txt = f.read(2_000_000)
                    try:
                        return json.loads(raw_txt)
                    except ValueError:
                        return {"text": raw_txt, "status": res.get("status")}
                except OSError:
                    pass
            if not res.get("ok"):
                err = str(res.get("error") or f"HTTP {res.get('status') or 'error'}")
                raise RuntimeError(f"外部 API({args['connector'] or args.get('url') or ''}) 调用失败：{err}")
            if res.get("text"):
                try:
                    return json.loads(res["text"])
                except ValueError:
                    return {"text": res["text"], "status": res.get("status")}
            return res
        return {}


class _NewsProxy:
    def __init__(self, news_engine):
        self._n = news_engine

    def query(
        self,
        q: str = "",
        hours: int = 168,
        limit: int = 80,
        lang: str = "all",
        category: str = "all",
        entity: str = "",
        min_impact: int = 0,
    ) -> list[dict]:
        if self._n is None:
            return []
        lim = max(1, min(300, int(limit or 80)))
        res = self._n.query_items_fast(
            lang=str(lang or "all"),
            category=str(category or "all"),
            q=str(q or ""),
            hours=max(1, min(24 * 90, int(hours or 168))),
            entity=str(entity or ""),
            min_impact=int(min_impact or 0),
            limit=lim,
            offset=0,
        )
        if isinstance(res, dict) and isinstance(res.get("items"), list):
            return res["items"]
        return []


class _SearchProxy:
    def __init__(self, cfg, db_path: str = ""):
        self._cfg = cfg
        self._db_path = db_path

    def web(self, query: str, count: int = 8) -> list[dict]:
        if self._cfg is None:
            return []
        sch = web_search_mod.resolve_search_channel(self._cfg.data)
        if not sch.get("ready"):
            return []
        res = web_search_mod.call_search_api(
            sch["base_url"],
            sch["api_key"],
            str(query or "").strip(),
            count=max(1, min(20, int(count or 8))),
            protocol=sch["protocol"],
        )
        items = res.get("results") or []
        out = []
        for it in items:
            ns = web_search_mod.normalize_web_source(it)
            if ns:
                out.append(ns)
        return out

    def kb(self, query: str, limit: int = 8) -> list[dict]:
        if not self._db_path:
            return []
        import unified_db as udb_mod
        with udb_mod.borrow(self._db_path, readonly=True, timeout=10.0) as con:
            hits = search_mod.search(con, str(query or "").strip(), limit=max(1, min(20, int(limit or 8))))
            return [dict(h) for h in hits] if isinstance(hits, list) else []


class WidgetContext:
    """Unified safe data SDK exposed as `ctx` to live ECharts widget scripts."""

    def __init__(self, cfg=None, market_engine=None, news_engine=None, db_path: str = ""):
        self.market = _MarketProxy(market_engine)
        self.api = _ApiProxy(cfg)
        self.news = _NewsProxy(news_engine)
        self.search = _SearchProxy(cfg, db_path)

    def today(self) -> str:
        return datetime.datetime.now().strftime("%Y-%m-%d")

    def now(self) -> int:
        return int(time.time())


def _safe_import(name, globals=None, locals=None, fromlist=(), level=0):
    root = str(name or "").split(".")[0]
    if root in SAFE_IMPORTS:
        return SAFE_IMPORTS[root]
    raise ImportError(f"模块脚本不允许导入 '{name}'（仅支持 math/statistics/datetime/collections/itertools/functools/json/re）")


def _validate_ast(code: str) -> None:
    try:
        tree = ast.parse(code, mode="exec")
    except SyntaxError as e:
        raise ValueError(f"Python 语法错误（第 {e.lineno} 行）：{e.msg}") from None

    has_build = False
    for node in ast.walk(tree):
        if isinstance(node, ast.FunctionDef) and node.name == "build":
            has_build = True
        if isinstance(node, (ast.Import, ast.ImportFrom)):
            if isinstance(node, ast.Import):
                for alias in node.names:
                    root = alias.name.split(".")[0]
                    if root not in SAFE_IMPORTS:
                        raise ValueError(f"安全限制：不允许导入 {alias.name}")
            else:
                root = (node.module or "").split(".")[0]
                if root not in SAFE_IMPORTS:
                    raise ValueError(f"安全限制：不允许从 {node.module} 导入")
        elif isinstance(node, ast.Attribute):
            if node.attr in FORBIDDEN_ATTRS or node.attr.startswith("_") or node.attr in ("format", "format_map"):
                raise ValueError(f"安全限制：禁止访问属性 {node.attr}")
        elif isinstance(node, ast.Name):
            if node.id in FORBIDDEN_NAMES:
                raise ValueError(f"安全限制：禁止调用 {node.id}")
    if not has_build:
        raise ValueError("活数据脚本必须定义 def build(ctx, params): 并返回 ECharts option 或 Lightweight Charts 金融数据字典")


_SAFE_BUILTINS = {
    "__import__": _safe_import,
    "abs": abs,
    "all": all,
    "any": any,
    "bool": bool,
    "dict": dict,
    "enumerate": enumerate,
    "filter": filter,
    "float": float,
    "int": int,
    "isinstance": isinstance,
    "len": len,
    "list": list,
    "map": map,
    "max": max,
    "min": min,
    "pow": pow,
    "range": range,
    "reversed": reversed,
    "round": round,
    "set": set,
    "slice": slice,
    "sorted": sorted,
    "str": str,
    "sum": sum,
    "tuple": tuple,
    "zip": zip,
    "None": None,
    "True": True,
    "False": False,
    "Exception": Exception,
    "ValueError": ValueError,
    "KeyError": KeyError,
    "IndexError": IndexError,
    "TypeError": TypeError,
    "ZeroDivisionError": ZeroDivisionError,
}

_EXEC_POOL = ThreadPoolExecutor(max_workers=4, thread_name_prefix="o2-widget")
_INFLIGHT_GUARD = threading.Lock()
_INFLIGHT_LOCKS: dict[str, threading.Lock] = {}


def get_widget_run_lock(widget_id: str) -> threading.Lock:
    key = str(widget_id or "").strip() or "_anon_"
    with _INFLIGHT_GUARD:
        if len(_INFLIGHT_LOCKS) > 256:
            # Prune idle locks to prevent unbounded growth from arbitrary widget IDs
            idle = [k for k, v in _INFLIGHT_LOCKS.items() if k != key and not v.locked()]
            for k in idle[:128]:
                _INFLIGHT_LOCKS.pop(k, None)
        lk = _INFLIGHT_LOCKS.get(key)
        if lk is None:
            lk = threading.Lock()
            _INFLIGHT_LOCKS[key] = lk
        return lk


def _is_lightweight_payload(raw: dict, engine_hint: str = "") -> bool:
    if not isinstance(raw, dict):
        return False
    hint = str(engine_hint or "").strip().lower()
    declared = str(raw.get("__engine") or raw.get("engine") or "").strip().lower()
    if declared in ("lightweight", "lwc", "kline"):
        return True
    if hint in ("lightweight", "lwc", "kline") and not raw.get("series"):
        return True
    if isinstance(raw.get("bars"), list) and not raw.get("series"):
        return True
    return False


def _norm_lw_time(t_raw):
    if isinstance(t_raw, (int, float)) and not isinstance(t_raw, bool):
        return int(t_raw)
    s = str(t_raw or "").strip()
    if len(s) >= 10 and s[4:5] == "-" and s[7:8] == "-":
        return s[:10]
    return ""


def _norm_lw_num(v):
    if v is None or isinstance(v, bool):
        return None
    try:
        f = float(v)
        if math.isfinite(f):
            return round(f, 6)
    except (TypeError, ValueError):
        pass
    return None


def _normalize_lightweight_spec(raw: dict) -> dict:
    raw_bars = raw.get("bars")
    if not isinstance(raw_bars, list) or not raw_bars:
        raise ValueError("Lightweight 活图必须返回非空的 bars 数组（每项含 time 与 open/high/low/close 或 value）")

    bars: list[dict] = []
    has_ohlc = False
    has_vol = False
    for b in raw_bars[:2000]:
        if not isinstance(b, dict):
            continue
        t = _norm_lw_time(b.get("time") or b.get("date") or b.get("trade_date"))
        if not t:
            continue
        cl = _norm_lw_num(b.get("close") if b.get("close") is not None else b.get("value"))
        if cl is None:
            continue
        op = _norm_lw_num(b.get("open"))
        hi = _norm_lw_num(b.get("high"))
        lo = _norm_lw_num(b.get("low"))
        vol = _norm_lw_num(b.get("volume"))
        if op is not None and hi is not None and lo is not None:
            has_ohlc = True
            item = {"time": t, "open": op, "high": hi, "low": lo, "close": cl}
        else:
            item = {"time": t, "open": cl, "high": cl, "low": cl, "close": cl, "value": cl}
        if vol is not None and vol > 0:
            has_vol = True
            item["volume"] = vol
        else:
            item["volume"] = 0.0
        bars.append(item)

    if not bars:
        raise ValueError("Lightweight 活图 bars 中没有有效的时序数据（需含 time: YYYY-MM-DD 与数值）")

    chart_type = str(raw.get("chartType") or raw.get("chart_type") or ("candlestick" if has_ohlc else "area")).strip().lower()
    if chart_type not in ("candlestick", "area", "line", "baseline"):
        chart_type = "candlestick" if has_ohlc else "area"

    def _clean_pts(pts_raw):
        out_p: list[dict] = []
        if not isinstance(pts_raw, list):
            return out_p
        for p in pts_raw[:2000]:
            if not isinstance(p, dict):
                continue
            t = _norm_lw_time(p.get("time") or p.get("date"))
            v = _norm_lw_num(p.get("value"))
            if not t or v is None:
                continue
            row = {"time": t, "value": v}
            if isinstance(p.get("color"), str) and p["color"].strip():
                row["color"] = p["color"].strip()[:32]
            out_p.append(row)
        return out_p

    overlays: list[dict] = []
    for ov in (raw.get("overlays") or [])[:8]:
        if not isinstance(ov, dict):
            continue
        pts = _clean_pts(ov.get("data"))
        if not pts:
            continue
        overlays.append({
            "name": str(ov.get("name") or f"指标{len(overlays)+1}").strip()[:24],
            "kind": str(ov.get("kind") or "line").strip().lower() if str(ov.get("kind") or "line").strip().lower() in ("line", "area") else "line",
            "color": str(ov.get("color") or "#007aff").strip()[:32],
            "lineWidth": max(1.0, min(4.0, _norm_lw_num(ov.get("lineWidth") or ov.get("width")) or 1.4)),
            "lineStyle": str(ov.get("lineStyle") or "solid").strip().lower() if str(ov.get("lineStyle") or "solid").strip().lower() in ("solid", "dashed", "dotted") else "solid",
            "data": pts,
        })

    markers: list[dict] = []
    for mk in (raw.get("markers") or [])[:120]:
        if not isinstance(mk, dict):
            continue
        t = _norm_lw_time(mk.get("time") or mk.get("date"))
        if not t:
            continue
        pos = str(mk.get("position") or "belowBar").strip()
        if pos not in ("aboveBar", "belowBar", "inBar"):
            pos = "belowBar"
        shape = str(mk.get("shape") or ("arrowUp" if pos == "belowBar" else "arrowDown")).strip()
        if shape not in ("arrowUp", "arrowDown", "circle", "square"):
            shape = "circle"
        markers.append({
            "time": t,
            "position": pos,
            "shape": shape,
            "color": str(mk.get("color") or ("#10b981" if shape == "arrowUp" else "#ef4444")).strip()[:32],
            "text": str(mk.get("text") or "").strip()[:16],
        })

    subpanes: list[dict] = []
    for sp in (raw.get("subpanes") or [])[:3]:
        if not isinstance(sp, dict):
            continue
        sp_series: list[dict] = []
        if isinstance(sp.get("series"), list) and sp["series"]:
            for ss in sp["series"][:4]:
                if not isinstance(ss, dict):
                    continue
                pts = _clean_pts(ss.get("data"))
                if not pts:
                    continue
                sk = str(ss.get("kind") or "line").strip().lower()
                sp_series.append({
                    "name": str(ss.get("name") or "").strip()[:20],
                    "kind": "bar" if sk in ("bar", "histogram") else "line",
                    "color": str(ss.get("color") or "#8b5cf6").strip()[:32],
                    "data": pts,
                })
        else:
            pts = _clean_pts(sp.get("data"))
            if pts:
                sk = str(sp.get("kind") or "line").strip().lower()
                sp_series.append({
                    "name": str(sp.get("name") or "").strip()[:20],
                    "kind": "bar" if sk in ("bar", "histogram") else "line",
                    "color": str(sp.get("color") or "#8b5cf6").strip()[:32],
                    "data": pts,
                })
        if not sp_series:
            continue
        levels = [v for v in (_norm_lw_num(x) for x in (sp.get("levels") or [])[:4]) if v is not None]
        subpanes.append({
            "name": str(sp.get("name") or f"副图{len(subpanes)+1}").strip()[:24],
            "series": sp_series,
            "levels": levels,
        })

    price_lines: list[dict] = []
    for pl in (raw.get("priceLines") or raw.get("price_lines") or [])[:8]:
        if not isinstance(pl, dict):
            continue
        pr = _norm_lw_num(pl.get("price"))
        if pr is None:
            continue
        price_lines.append({
            "price": pr,
            "color": str(pl.get("color") or "#f43f5e").strip()[:32],
            "label": str(pl.get("label") or pl.get("title") or "").strip()[:16],
            "lineStyle": str(pl.get("lineStyle") or "dashed").strip().lower() if str(pl.get("lineStyle") or "dashed").strip().lower() in ("solid", "dashed", "dotted") else "dashed",
        })

    show_vol = raw.get("showVolume")
    if show_vol is None:
        show_vol = raw.get("volume")
    if show_vol is None:
        show_vol = bool(has_vol and len(subpanes) == 0)

    return {
        "__engine": "lightweight",
        "chartType": chart_type,
        "secid": str(raw.get("secid") or "").strip()[:40],
        "interval": str(raw.get("interval") or "1d").strip()[:10] or "1d",
        "name": str(raw.get("name") or raw.get("symbol") or "").strip()[:40],
        "showVolume": bool(show_vol and has_vol),
        "bars": bars,
        "overlays": overlays,
        "markers": markers,
        "subpanes": subpanes,
        "priceLines": price_lines,
    }


def execute_widget_code(
    code: str,
    params: dict | None,
    ctx: WidgetContext,
    *,
    timeout: float = 18.0,
    engine: str = "",
) -> dict:
    src = str(code or "").strip()
    if not src:
        return {"ok": False, "error": "计算代码不能为空"}
    if len(src) > 24000:
        return {"ok": False, "error": "代码长度超过 24KB 限制"}
    try:
        _validate_ast(src)
    except ValueError as e:
        return {"ok": False, "error": str(e)}

    safe_params = dict(params) if isinstance(params, dict) else {}
    t0 = time.time()

    def _run():
        ns: dict = {
            "__builtins__": _SAFE_BUILTINS,
            "math": math,
            "statistics": statistics,
            "datetime": datetime,
            "collections": collections,
            "itertools": itertools,
            "functools": functools,
            "json": json,
            "re": re,
        }
        exec(compile(src, "<o2-widget>", "exec"), ns, ns)  # noqa: S102
        fn = ns.get("build")
        if not callable(fn):
            raise ValueError("未找到可调用的 build(ctx, params) 函数")
        return fn(ctx, safe_params)

    fut = _EXEC_POOL.submit(_run)
    try:
        raw_opt = fut.result(timeout=timeout)
    except FutureTimeout:
        return {"ok": False, "error": f"脚本执行超时（>{int(timeout)}s）"}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "error": f"脚本执行失败：{type(e).__name__}: {e}"}

    if not isinstance(raw_opt, dict):
        return {"ok": False, "error": "build(ctx, params) 必须返回字典（ECharts option 或 Lightweight Charts 金融数据）"}

    if _is_lightweight_payload(raw_opt, engine_hint=engine):
        try:
            clean_opt = _normalize_lightweight_spec(raw_opt)
        except ValueError as e:
            return {"ok": False, "error": str(e)}
        elapsed_ms = int((time.time() - t0) * 1000)
        return {
            "ok": True,
            "engine": "lightweight",
            "option": clean_opt,
            "ran_at": int(time.time()),
            "elapsed_ms": elapsed_ms,
            "error": "",
        }

    if not raw_opt.get("series"):
        return {
            "ok": False,
            "error": "build(ctx, params) 必须返回包含 series 的 ECharts option，或包含 bars 的 Lightweight Charts 数据字典",
        }

    import widget_tool as widget_mod
    clean_opt = widget_mod._strip_unsafe(raw_opt)
    elapsed_ms = int((time.time() - t0) * 1000)
    return {
        "ok": True,
        "engine": "echarts",
        "option": clean_opt,
        "ran_at": int(time.time()),
        "elapsed_ms": elapsed_ms,
        "error": "",
    }


class WidgetScheduler:
    """Background daemon that refreshes ONLY pinned, low-frequency stale live widgets.

    - Unpinned library-only widgets are NEVER executed in the background.
    - High-frequency widgets (1m / 5m) are driven only by visible frontend cards so idle tabs burn zero API quota.
    """

    def __init__(
        self,
        widget_store,
        ctx_factory,
        interval_sec: float = 180.0,
        pinned_ids_fn=None,
        on_refreshed=None,
    ):
        self._store = widget_store
        self._ctx_factory = ctx_factory
        self._interval = max(30.0, float(interval_sec))
        self._pinned_ids_fn = pinned_ids_fn
        self._on_refreshed = on_refreshed
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None

    def start(self) -> None:
        if self._thread and self._thread.is_alive():
            return
        self._stop.clear()
        self._thread = threading.Thread(target=self._loop, name="o2-widget-sched", daemon=True)
        self._thread.start()

    def stop(self) -> None:
        self._stop.set()

    def _loop(self) -> None:
        # 首次启动稍等 20s 避开冷启动高峰
        if self._stop.wait(20.0):
            return
        while not self._stop.is_set():
            try:
                self.tick_once()
            except Exception:
                pass
            self._stop.wait(self._interval)

    def tick_once(self) -> int:
        pinned_ids = None
        if callable(self._pinned_ids_fn):
            try:
                pinned_ids = set(self._pinned_ids_fn() or ())
            except Exception:
                pinned_ids = set()
            if not pinned_ids:
                return 0
        items = self._store.list_items()
        if not items:
            return 0
        refreshed = 0
        now_ts = time.time()
        for it in items:
            if self._stop.is_set():
                break
            wid = str(it.get("id") or "").strip()
            if pinned_ids is not None and wid not in pinned_ids:
                continue
            spec = it.get("spec") if isinstance(it.get("spec"), dict) else {}
            policy = normalize_refresh_policy(spec.get("refreshPolicy") or spec.get("refresh_policy"))
            if policy not in BACKGROUND_POLICIES:
                continue
            if not is_widget_stale(it, now_ts):
                continue
            code = str(spec.get("code") or "").strip()
            params = spec.get("params") if isinstance(spec.get("params"), dict) else {}
            lk = get_widget_run_lock(wid)
            if not lk.acquire(blocking=False):
                continue
            try:
                res = execute_widget_code(code, params, self._ctx_factory(), timeout=20.0)
                if res.get("ok"):
                    updated = self._store.update_run_result(wid, option=res["option"], ran_at=res["ran_at"], error="")
                    if updated and callable(self._on_refreshed):
                        try:
                            self._on_refreshed(updated)
                        except Exception:
                            pass
                    refreshed += 1
                else:
                    self._store.update_run_result(wid, option=None, ran_at=None, error=res.get("error") or "刷新失败")
            finally:
                lk.release()
        return refreshed
