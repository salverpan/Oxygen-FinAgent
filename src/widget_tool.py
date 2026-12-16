from __future__ import annotations

import base64
import copy
import html
import json
import os
import re
import threading
import time
import uuid

_STORE_LOCK = threading.RLock()

BUILTIN_WIDGET_TYPES = {
    "pro_kline",
    "rebased_compare",
    "formula_spread",
    "percentile_barcode",
    "capital_flow",
    "rotation_quadrant",
    "chokepoint_watch",
    "analog_finder",
    "event_study",
    "divergence_radar",
    "macro_clock",
    "corr_matrix",
    "risk_drawdown",
    "market_breadth",
    "style_factor",
    "commodity_dashboard",
    "rate_spread_watch",
    "intel_catalyst",
    "watchlist_slot",
    "sector_heatmap",
    "macro_curve",
    "geo_odds",
    "entity_pulse",
    "sentiment_gauge",
    "live_wire",
    "desk_note",
}

PROMPT = """## SuperChart Control Bridge & Visualization (`chart_control` / `render_visual` / `kline_draw` / `manage_widget`)
- **Single Chart Source — SuperChart**: The main "超级图表" (TradingView workbench), dashboard `pro_kline` widgets and chat `cite_widget(pro_kline)` cards all use the same SuperChart engine.
  - **Chat-first K-line citation**: Whenever the conversation touches K-line charts, a specific stock/index/crypto, or a chart would help explain the answer, render the complete K-line directly INSIDE the chat reply via `render_visual(mode="cite_widget", widget_type="pro_kline", config={"secid": ..., "name": ..., "interval": ...})`. NEVER auto-switch to or auto-open the main SuperChart tab for ordinary discussion; do NOT call `chart_control(action="open")` unless the user explicitly asks to open the SuperChart page.
  - When the user explicitly asks about the chart they are currently looking at / their active indicators or Pine strategies / strategy backtest results / drawings / visible range, call `chart_control(action="state")` to read the live chart state. It returns the active instance's symbol, interval, adjustment, style/scale, visible range, all indicators with params + computed latest values, all Pine indicators/strategies with code/inputs/plot values/backtest stats/trades, and drawings/compares. Do not switch tabs as a side effect.
  - You can fully operate the active chart instance via `chart_control`: `set_symbol`, `set_interval`, `set_adj`, `set_chart_style`, `set_scale_mode`, `add_indicator`, `update_indicator`, `remove_indicator`, `set_indicator_visibility`, `clear_indicators`, `set_indicators`, `set_pine` (add/update a Pine indicator or strategy script), `update_pine_params`, `remove_pine`, `set_range`, `focus_time`, `set_markers_visible`, `set_drawings_visible`, `add_compare`, `remove_compare`. Use `target="active"` by default; the user's last-touched chart instance is active (which may be a chat card or dashboard widget). After acting, report the resulting state/values from the tool result.
  - `render_visual(mode="cite_widget", widget_type="pro_kline", config={"secid":..., "name":..., "interval":...})` now embeds a complete read/write SuperChart card in chat (never hand-code ECharts `candlestick`). For custom indicators/signals/external bars use `mode="live_chart", engine="lightweight"` only when SuperChart built-ins/Pine cannot express it.
  - *Multi-asset, macro, thematic & custom data*: Follow **L1 `cite_widget` (built-in) -> L2 `live_chart` (dynamic/auto-refresh) -> L3 `echarts` (static JSON only; horizontal bars if >8 items)**.
  - *Dashboards & updates*: Use `mode="topic_board"` (3-6 `board_widgets`) for thematic boards; edit/refresh existing widgets via `manage_widget(action="list"|"get")` then `update`/`refresh` instead of duplicating. Dashboard users can also add the built-in complete SuperChart K-line module (`widget_type="pro_kline"`).
- **Minimalist Guardrails**:
  - Use concise noun-only `title`s (2-8 Chinese chars / 2-5 English words; no colons, conclusions, or subtitles). Never repeat card title in `option.title`, never hardcode loud/rainbow colors (use terminal palette), avoid `graphic` text overlays or unnecessary `dataZoom`; keep <=4 lines or <=12 bars. Put rationale in prose, never dump raw JSON/code.
  - K-line drawings (`kline_draw`): fetch exact `{time, price}` pivots via `market_query(action="kline")` first; keep <=4 shapes (2-3 recommended). For trade setups, draw 1 `long-position`/`short-position` + <=1 structural line (NEVER add duplicate entry/target/stop horizontal lines). Drawing `text` must be short noun labels only (no prices, sentences, or parentheses). Drawings are stored per symbol with absolute time anchors and are shared across ALL timeframes (5m/15m/30m/60m/1d/1w/1M) — use full `YYYY-MM-DD HH:MM:SS` timestamps for intraday anchors so they stay aligned on other intervals. Drawings persist in the shared store and sync live to the active SuperChart and any open `pro_kline` card.
  - **Chart self-check workflow (required)**: For any chart inspection/analysis/drawing task, run `chart_control(action="state")` -> `kline_draw(action="list")` -> `kline_draw(add|replace|update)` -> `chart_control(action="state")` in order. `state` returns `visible_bars` (full OHLCV + `closed` for every visible bar), `recent_bars` (full OHLCV), `data_quality` (source/fallback attempts/gaps/adjustment/volume unit/last_bar_closed), and authoritative `drawings` merged from the `kline_draw` store with `rendered` / `drawing_receipt` / `user_modified` flags. Only quote price levels that exist in the current retrieved bars/visible_bars; never invent data or tool limits; say uncertain when data is insufficient.
  - `kline_draw` validates anchor dates/prices against retrieved bars: dates must exist in the data range, anchor prices must be inside that day's [low, high] unless `points[].projected=true` is explicitly set, and horizontal lines may omit date. Use `kline_draw(action="update", id=..., patch={...})` to change one drawing without replacing the whole set."""

PROMPT_EN = PROMPT


def prompt_for(lang: str = "en") -> str:
    return PROMPT

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "render_visual",
            "description": "Render interactive chart or dashboard: live_chart=dynamic Python script (ECharts/Lightweight); echarts=static JSON; cite_widget=built-in terminal widget; topic_board=multi-widget workspace.",
            "parameters": {
                "type": "object",
                "properties": {
                    "mode": {
                        "type": "string",
                        "enum": ["live_chart", "echarts", "cite_widget", "topic_board"],
                    },
                    "engine": {
                        "type": "string",
                        "enum": ["auto", "echarts", "lightweight"],
                        "description": "Engine for live_chart (default auto)",
                    },
                    "widget_id": {
                        "type": "string",
                        "description": "Existing widget ID (e.g. cw_xxx) to update in place",
                    },
                    "title": {
                        "type": "string",
                        "description": "Short noun-only title (2-8 ZH chars / 2-5 EN words)",
                    },
                    "description": {
                        "type": "string",
                        "description": "Optional brief note when saving to library",
                    },
                    "category": {
                        "type": "string",
                        "enum": ["kline", "macro", "flow", "factor", "shipping", "ai"],
                    },
                    "code": {
                        "type": "string",
                        "description": (
                            "Required for live_chart: Python defining `def build(ctx, params) -> dict`. "
                            "ECharts returns option dict (`grid={containLabel:true,left:12,right:16,top:20,bottom:16}`; optional `'_card':{'kpi','delta','note'}`). "
                            "Lightweight returns `{engine:'lightweight',secid,interval,bars,overlays:[{name,color,lineStyle,data:[{time,value}]}],markers:[{time,position,shape,color,text}],subpanes:[{name,kind,color,levels,data}],priceLines:[{price,color,label}]}`. "
                            "Stdlib: math,statistics,datetime,collections,itertools,functools,json,re. "
                            "ctx: ctx.market.kline(secid,interval='1d',limit=120)/sectors(limit=40)/overview()/macro(), "
                            "ctx.api.call(connector,path='',method='GET',query=None,body=None,headers=None,extract_path='',url='')/list()/describe(connector), "
                            "ctx.news.query(q='',hours=168,limit=80), ctx.search.web(query,count=8)/kb(query,limit=8), ctx.today()/now()."
                        ),
                    },
                    "params": {"type": "object", "description": "Tunable default params passed to build(ctx, params)"},
                    "refresh_policy": {
                        "type": "string",
                        "enum": ["manual", "1m", "5m", "15m", "1h", "4h", "daily"],
                        "description": "Auto-refresh cadence for live_chart (default daily)",
                    },
                    "option": {
                        "type": "object",
                        "description": "Pure JSON ECharts option for static mode (no JS functions; grid={containLabel:true,left:12,right:16,top:20,bottom:16}; optional '_card')",
                    },
                    "widget_type": {
                        "type": "string",
                        "description": (
                            "Built-in cite_widget type: "
                            "pro_kline | rebased_compare | formula_spread | percentile_barcode | "
                            "macro_clock | macro_curve | rate_spread_watch | corr_matrix | risk_drawdown | "
                            "market_breadth | style_factor | commodity_dashboard | chokepoint_watch | "
                            "sector_heatmap | capital_flow | rotation_quadrant | analog_finder | "
                            "event_study | divergence_radar | geo_odds | entity_pulse | intel_catalyst"
                        ),
                    },
                    "config": {
                        "type": "object",
                        "description": "cite_widget config, e.g. {\"secid\":\"0.399300\",\"name\":\"CSI 300\",\"interval\":\"1d\"} or {\"preset\":\"gold_oil\"}",
                    },
                    "save_to_library": {"type": "boolean", "description": "Save to widget library (default false)"},
                    "pin_to_dashboard": {"type": "boolean", "description": "Pin to active dashboard (default false)"},
                    "workspace_name": {"type": "string", "description": "Workspace name for topic_board"},
                    "board_widgets": {
                        "type": "array",
                        "description": "3-6 widget items for topic_board: [{type,title,w,h,config,option}]",
                        "items": {"type": "object"},
                    },
                },
                "required": ["mode", "title"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "manage_widget",
            "description": "List, inspect, update in place, refresh, or delete saved custom/live widgets.",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {"type": "string", "enum": ["list", "get", "update", "refresh", "delete"]},
                    "widget_id": {"type": "string", "description": "Required for get/update/refresh/delete"},
                    "title": {"type": "string"},
                    "description": {"type": "string"},
                    "code": {"type": "string", "description": "Updated def build(ctx, params) script"},
                    "params": {"type": "object", "description": "Updated params (shallow-merged by default)"},
                    "replace_params": {"type": "boolean", "description": "True to replace params completely"},
                    "refresh_policy": {"type": "string", "enum": ["manual", "1m", "5m", "15m", "1h", "4h", "daily"]},
                    "option": {"type": "object", "description": "Updated static ECharts option"},
                    "pin_to_dashboard": {"type": "boolean", "description": "Also pin to active dashboard on update"},
                },
                "required": ["action"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "chart_control",
            "description": "Read and operate the active SuperChart instance (single K-line source for 超级图表, dashboard pro_kline widgets and chat pro_kline cards). action='state' observes everything the user sees: symbol/interval/adj/style/scale/visible range, active indicators with computed values, Pine indicators/strategies with code+backtest results, drawings and compares. Other actions control the exact same chart instance: set_symbol, set_interval, set_adj, set_chart_style, set_scale_mode, add_indicator, update_indicator, remove_indicator, set_indicator_visibility, clear_indicators, set_indicators, set_pine, update_pine_params, remove_pine, set_range, focus_time, set_markers_visible, set_drawings_visible, add_compare, remove_compare. This tool never switches the app tab. For ordinary K-line/stock discussion always render the chart directly in chat with render_visual(mode='cite_widget', widget_type='pro_kline', config={...}) instead of opening the SuperChart page. Use kline_draw for AI drawings/positions (synced to this chart).",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {
                        "type": "string",
                        "enum": [
                            "state", "instances", "set_symbol", "set_interval", "set_adj",
                            "set_chart_style", "set_scale_mode", "add_indicator", "update_indicator",
                            "remove_indicator", "set_indicator_visibility", "clear_indicators",
                            "set_indicators", "set_pine", "update_pine_params", "remove_pine",
                            "set_range", "focus_time", "set_markers_visible", "set_drawings_visible",
                            "add_compare", "remove_compare", "set_bar_limit",
                        ],
                        "description": "state=read live chart + indicator/strategy results + visible_bars (full OHLCV+closed for every visible bar) + data_quality (gaps/source/unit/adjustment) + drawings merged from kline_draw store with rendered/user_modified receipt; instances=list active chart instances; set_symbol={secid,name,interval?,adj?}; set_interval={interval}; set_adj={adj}; set_chart_style={style}; set_scale_mode={mode:normal|log|pct}; add_indicator={type,params?,style?,pane?}; update_indicator={id?|type?,params?,style?,visible?,pane?}; remove_indicator={id?|type?}; set_indicator_visibility={id?|type?,visible}; clear_indicators={}; set_indicators={indicators:[...]}; set_pine={code,title?,params?,replace?}; update_pine_params={id?|title?,params}; remove_pine={id?|title?,all?}; set_range={bars?,start_time?,end_time?}; set_bar_limit={limit:500|1000|...}; focus_time={time,padding?}; set_markers_visible={visible}; set_drawings_visible={visible}; add_compare={secid,symbol?,name?,scale_mode?}; remove_compare={secid?|id?}. Never switches app tabs; for ordinary chart discussion use render_visual(pro_kline) inside chat.",
                    },
                    "target": {
                        "type": "string",
                        "description": "Chart instance id, 'active' (default, last user-touched chart), or 'main' for the main 超级图表 tab.",
                    },
                    "args": {
                        "type": "object",
                        "description": "Action payload object, e.g. {\"secid\":\"1.600519\",\"interval\":\"1d\"}.",
                    },
                },
                "required": ["action"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "kline_draw",
            "description": "Inspect, add, update, replace, or clear technical annotations (trend lines, horizontal lines, long/short positions, fib, text...) on the SuperChart K-line engine. Drawings are stored per symbol (absolute time anchors) and shared across ALL timeframes — a drawing made on 5m appears aligned on 15m/60m/1d/1w/1M and vice versa. Shared store syncs live to the active SuperChart and state.drawings merges this store with rendered receipt. Fetch exact {time, price} pivots via market_query(action='kline') first. Anchors are validated against retrieved bars: dates/timestamps must exist in data range and prices must lie inside the matching bar/day [low, high] unless points[].projected=true; intraday anchors use YYYY-MM-DD HH:MM:SS; horizontal-line may omit date.",
            "parameters": {
                "type": "object",
                "properties": {
                    "secid": {"type": "string", "description": "e.g. 1.600519, 0.399300, 105.NVDA, 101.GC00Y"},
                    "interval": {"type": "string", "enum": ["5m", "15m", "30m", "60m", "1d", "1w", "1M"], "description": "Timeframe used to validate anchor bars. Default 1d. Drawings are stored per symbol and shared across all timeframes, so drawings made on 5m also appear on 1d/1w/1M and vice versa."},
                    "action": {
                        "type": "string",
                        "enum": ["list", "add", "replace", "update", "clear"],
                        "description": "list=read user/AI drawings (owner='user'|'ai' with pre-computed entry/target/stop/R:R/holdDays); add=append; replace=replace AI drawings (preserves user drawings); update=patch one drawing by id (preserves all other drawings); clear=remove",
                    },
                    "id": {"type": "string", "description": "Required for action='update': id of the single drawing to modify (e.g. ai_xxx)"},
                    "patch": {"type": "object", "description": "For action='update': partial fields to change (kind, points, targetPrice, stopPrice, holdDays, text, color, lineStyle, width, extendRight, extendLeft, projected) merged onto the existing drawing"},
                    "clear_all": {"type": "boolean", "description": "With clear, true also removes user drawings (default false)"},
                    "drawings": {
                        "type": "array",
                        "description": "Up to 4 shapes (2-3 recommended; pattern analysis: <=2 horizontal-line + 1-2 structural shapes)",
                        "items": {
                            "type": "object",
                            "properties": {
                                "kind": {
                                    "type": "string",
                                    "enum": [
                                        "trend-line",
                                        "ray",
                                        "extended-line",
                                        "horizontal-line",
                                        "horizontal-ray",
                                        "parallel-channel",
                                        "rectangle",
                                        "fib-retracement",
                                        "price-range",
                                        "long-position",
                                        "short-position",
                                        "triangle",
                                        "arrow-mark-up",
                                        "arrow-mark-down",
                                    ],
                                },
                                "points": {
                                    "type": "array",
                                    "items": {
                                        "type": "object",
                                        "properties": {
                                            "time": {"type": "string", "description": "YYYY-MM-DD for 1d/1w/1M; exact bar timestamp YYYY-MM-DD HH:MM:SS for intraday (5m/15m/30m/60m); optional/empty only for horizontal-line/horizontal-ray"},
                                            "price": {"type": "number"},
                                            "projected": {"type": "boolean", "description": "Explicitly mark a projected price that is outside that day's [low, high]; otherwise anchor prices are strictly validated against the bar range"},
                                        },
                                        "required": ["price"],
                                    },
                                },
                                "projected": {"type": "boolean", "description": "Mark all points as projected prices (outside daily range allowed with explicit marker)"},
                                "targetPrice": {"type": "number", "description": "Take-profit price for position"},
                                "stopPrice": {"type": "number", "description": "Stop-loss price for position"},
                                "holdDays": {"type": "integer", "description": "Expected calendar hold days (when points[1].time omitted)"},
                                "text": {"type": "string", "description": "Short noun label (2-6 ZH chars / 2-4 EN words)"},
                                "color": {"type": "string"},
                                "lineStyle": {"type": "string", "enum": ["solid", "dashed", "dotted"]},
                                "width": {"type": "number"},
                                "extendRight": {"type": "boolean"},
                                "extendLeft": {"type": "boolean"},
                            },
                            "required": ["kind", "points"],
                        },
                    },
                },
                "required": ["secid"],
            },
        },
    },
]


def _strip_unsafe(obj, depth: int = 0):
    if depth > 14:
        return None
    if isinstance(obj, dict):
        out = {}
        for k, v in obj.items():
            ks = str(k)
            if ks in ("__proto__", "constructor", "prototype"):
                continue
            # Strip raw HTML tooltip formatters that might inject script
            if ks == "formatter" and isinstance(v, str) and ("<script" in v.lower() or "javascript:" in v.lower()):
                continue
            out[ks] = _strip_unsafe(v, depth + 1)
        return out
    if isinstance(obj, list):
        return [_strip_unsafe(x, depth + 1) for x in obj[:500]]
    if isinstance(obj, (int, float, bool)) or obj is None:
        return obj
    s = str(obj)
    if len(s) > 8000:
        s = s[:8000]
    return s


def infer_chart_kind(option: dict | None) -> str:
    if not isinstance(option, dict):
        return "bar"
    if option.get("__engine") == "lightweight":
        return "kline"
    series = option.get("series")
    if isinstance(series, dict):
        return str(series.get("type") or "bar").lower()
    if isinstance(series, list) and series and isinstance(series[0], dict):
        return str(series[0].get("type") or "bar").lower()
    return "bar"


def _validate_echarts_option(option: dict | None) -> str | None:
    """Backend anti-pattern guardrails enforcing clean Lightweight Charts vs ECharts routing."""
    if not isinstance(option, dict):
        return None
    if option.get("__engine") == "lightweight":
        return None
    raw_series = option.get("series")
    slist = [raw_series] if isinstance(raw_series, dict) else (raw_series if isinstance(raw_series, list) else [])
    for s in slist:
        if not isinstance(s, dict):
            continue
        stype = str(s.get("type") or "").strip().lower()
        if stype == "candlestick":
            return (
                "K 线图请统一走 Lightweight Charts 引擎："
                "标准标的 K 线请调用 render_visual(mode='cite_widget', widget_type='pro_kline', config={'secid': ..., 'name': ...}) 配合 kline_draw；"
                "如需自研量化指标、策略买卖点或外部 API 合成活 K 线，请调用 render_visual(mode='live_chart', engine='lightweight', code=...) "
                "返回 {'engine':'lightweight','bars':[...],'overlays':[...],'markers':[...],'subpanes':[...]}；不要在 ECharts 中手写 candlestick。"
            )
        if stype == "pie":
            data = s.get("data")
            if isinstance(data, list) and len(data) > 8:
                return (
                    f"饼图当前包含 {len(data)} 个分类（超过 8 项易拥挤难辨），"
                    "请改用横向柱状图（type='bar', yAxis.type='category'）或将尾部小项合并为「其他」后重试。"
                )
    return None


def generate_svg_thumbnail(title: str, kind: str = "bar", accent: str = "#3b82f6") -> str:
    safe_t = html.escape((title or "O2 Visual")[:22])
    k = (kind or "bar").lower()
    if k in ("line", "area", "rebased", "formula", "analog"):
        graphic = (
            '<path d="M18 86 L58 68 L98 74 L138 44 L178 52 L222 26" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"/>'
            '<path d="M18 94 L58 84 L98 78 L138 66 L178 60 L222 48" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4 3"/>'
        )
    elif k in ("pie", "funnel", "gauge"):
        graphic = (
            '<circle cx="120" cy="60" r="30" fill="none" stroke="#3b82f6" stroke-width="12" stroke-dasharray="110 90"/>'
            '<circle cx="120" cy="60" r="30" fill="none" stroke="#10b981" stroke-width="12" stroke-dasharray="55 145" stroke-dashoffset="-110"/>'
        )
    elif k in ("scatter", "quadrant"):
        graphic = (
            '<line x1="120" y1="20" x2="120" y2="100" stroke="#334155" stroke-dasharray="3 3"/>'
            '<line x1="24" y1="60" x2="216" y2="60" stroke="#334155" stroke-dasharray="3 3"/>'
            '<circle cx="165" cy="38" r="9" fill="#10b981" fill-opacity="0.75"/>'
            '<circle cx="145" cy="48" r="6" fill="#3b82f6" fill-opacity="0.75"/>'
            '<circle cx="78" cy="42" r="7" fill="#f59e0b" fill-opacity="0.75"/>'
            '<circle cx="72" cy="78" r="8" fill="#ef4444" fill-opacity="0.75"/>'
        )
    elif k in ("candlestick", "kline", "pro_kline"):
        graphic = (
            '<line x1="48" y1="34" x2="48" y2="86" stroke="#ef4444" stroke-width="2"/><rect x="42" y="48" width="12" height="24" fill="#ef4444" rx="1"/>'
            '<line x1="88" y1="28" x2="88" y2="78" stroke="#10b981" stroke-width="2"/><rect x="82" y="38" width="12" height="26" fill="#10b981" rx="1"/>'
            '<line x1="128" y1="40" x2="128" y2="90" stroke="#ef4444" stroke-width="2"/><rect x="122" y="52" width="12" height="22" fill="#ef4444" rx="1"/>'
            '<line x1="168" y1="22" x2="168" y2="72" stroke="#10b981" stroke-width="2"/><rect x="162" y="30" width="12" height="28" fill="#10b981" rx="1"/>'
            '<path d="M36 66 Q96 40 196 32" fill="none" stroke="#3b82f6" stroke-width="2"/>'
        )
    elif k in ("radar",):
        graphic = (
            '<polygon points="120,22 162,46 148,88 92,88 78,46" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="2"/>'
            '<polygon points="120,34 146,52 136,78 104,78 94,52" fill="none" stroke="#475569" stroke-width="1"/>'
        )
    else:
        graphic = (
            '<rect x="34" y="54" width="22" height="40" rx="3" fill="#3b82f6"/>'
            '<rect x="72" y="36" width="22" height="58" rx="3" fill="#10b981"/>'
            '<rect x="110" y="62" width="22" height="32" rx="3" fill="#f59e0b"/>'
            '<rect x="148" y="26" width="22" height="68" rx="3" fill="#6366f1"/>'
            '<rect x="186" y="44" width="22" height="50" rx="3" fill="#ec4899"/>'
        )
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 116">'
        '<rect width="240" height="116" rx="6" fill="#0f172a"/>'
        '<g opacity="0.22" stroke="#334155" stroke-width="1">'
        '<line x1="16" y1="32" x2="224" y2="32"/><line x1="16" y1="62" x2="224" y2="62"/><line x1="16" y1="94" x2="224" y2="94"/>'
        '</g>'
        f'{graphic}'
        f'<text x="14" y="18" fill="#94a3b8" font-family="sans-serif" font-size="10" font-weight="600">{safe_t}</text>'
        '</svg>'
    )
    b64 = base64.b64encode(svg.encode("utf-8")).decode("ascii")
    return f"data:image/svg+xml;base64,{b64}"


class WidgetStore:
    def __init__(self, path: str):
        self.path = path
        self._cache_sig: tuple[int, int] | None = None
        self._cache_items: list[dict] = []
        os.makedirs(os.path.dirname(self.path) or ".", exist_ok=True)

    def _read_all(self) -> list[dict]:
        with _STORE_LOCK:
            if not os.path.exists(self.path):
                self._cache_sig = None
                self._cache_items = []
                return []
            try:
                st = os.stat(self.path)
                sig = (st.st_mtime_ns, st.st_size)
                if self._cache_sig == sig:
                    return list(self._cache_items)
                with open(self.path, encoding="utf-8") as f:
                    data = json.load(f)
                items = data if isinstance(data, list) else (data.get("items") or [])
                self._cache_sig = sig
                self._cache_items = items
                return list(items)
            except (OSError, ValueError):
                return []

    def _write_all(self, items: list[dict]) -> None:
        with _STORE_LOCK:
            os.makedirs(os.path.dirname(self.path) or ".", exist_ok=True)
            tmp = f"{self.path}.tmp.{os.getpid()}.{threading.get_ident()}"
            with open(tmp, "w", encoding="utf-8") as f:
                json.dump({"version": 1, "items": items}, f, ensure_ascii=False, separators=(",", ":"))
            os.replace(tmp, self.path)
            try:
                st = os.stat(self.path)
                self._cache_sig = (st.st_mtime_ns, st.st_size)
                self._cache_items = list(items)
            except OSError:
                self._cache_sig = None

    def list_items(self) -> list[dict]:
        items = self._read_all()
        items.sort(key=lambda x: int(x.get("updatedAt") or x.get("createdAt") or 0), reverse=True)
        return items

    def get_item(self, wid: str) -> dict | None:
        if not wid:
            return None
        for x in self._read_all():
            if x.get("id") == wid:
                return x
        return None

    def save_item(self, raw: dict) -> dict:
        with _STORE_LOCK:
            items = self._read_all()
            now = int(time.time())
            wid = str(raw.get("id") or "").strip() or f"cw_{int(time.time()*1000):x}"
            title = str(raw.get("title") or "自定义图表模块").strip()[:80]
            desc = str(raw.get("description") or "自定义数据可视化分析模块").strip()[:280]
            cat = str(raw.get("category") or "ai").strip()
            renderer = str(raw.get("renderer") or "echarts").strip()
            raw_spec = raw.get("spec") if isinstance(raw.get("spec"), dict) else {}
            spec = _strip_unsafe(raw_spec)
            if not isinstance(spec, dict):
                spec = {}
            opt = raw_spec.get("option") or raw.get("option")
            if isinstance(opt, dict):
                spec["option"] = _strip_unsafe(opt)
            # 保留活数据脚本与调度字段（code 允许最长 24KB）
            code_raw = raw_spec.get("code") if "code" in raw_spec else raw.get("code")
            if isinstance(code_raw, str) and code_raw.strip():
                spec["code"] = code_raw.strip()[:24000]
            elif "code" in raw_spec and not code_raw:
                spec.pop("code", None)
            params_raw = raw_spec.get("params") if "params" in raw_spec else raw.get("params")
            if isinstance(params_raw, dict):
                spec["params"] = _strip_unsafe(params_raw)
            rp_raw = raw_spec.get("refreshPolicy") or raw_spec.get("refresh_policy") or raw.get("refreshPolicy") or raw.get("refresh_policy")
            if rp_raw:
                import widget_runtime as wr_mod
                spec["refreshPolicy"] = wr_mod.normalize_refresh_policy(rp_raw)
            elif spec.get("code") and not spec.get("refreshPolicy"):
                spec["refreshPolicy"] = "daily"
            if raw_spec.get("lastRunAt") or raw.get("lastRunAt"):
                spec["lastRunAt"] = int(raw_spec.get("lastRunAt") or raw.get("lastRunAt") or 0)
            if "lastError" in raw_spec:
                spec["lastError"] = str(raw_spec.get("lastError") or "")[:400]

            kind = infer_chart_kind(spec.get("option")) if renderer in ("echarts", "lightweight") else str(spec.get("widgetType") or renderer)
            if isinstance(spec.get("option"), dict) and spec["option"].get("__engine") == "lightweight":
                renderer = "lightweight"
            thumb = str(raw.get("thumbnail") or "").strip()
            if not thumb:
                thumb = generate_svg_thumbnail(title, kind)
            default_w = max(4, min(24, int(raw.get("defaultW") or 12)))
            default_h = max(5, min(28, int(raw.get("defaultH") or 10)))

            existing_idx = next((i for i, x in enumerate(items) if x.get("id") == wid), -1)
            created_at = items[existing_idx].get("createdAt", now) if existing_idx >= 0 else now
            if existing_idx >= 0:
                prev_spec = items[existing_idx].get("spec") if isinstance(items[existing_idx].get("spec"), dict) else {}
                if not spec.get("option") and isinstance(prev_spec.get("option"), dict):
                    spec["option"] = prev_spec["option"]
                if not spec.get("lastRunAt") and prev_spec.get("lastRunAt"):
                    spec["lastRunAt"] = prev_spec["lastRunAt"]
            record = {
                "id": wid,
                "title": title,
                "description": desc,
                "category": cat,
                "renderer": renderer,
                "spec": spec,
                "thumbnail": thumb,
                "defaultW": default_w,
                "defaultH": default_h,
                "createdAt": created_at,
                "updatedAt": now,
            }
            if existing_idx >= 0:
                items[existing_idx] = record
            else:
                items.insert(0, record)
            self._write_all(items[:200])
            return record

    def update_run_result(self, wid: str, option: dict | None, ran_at: int | None, error: str = "") -> dict | None:
        with _STORE_LOCK:
            items = self._read_all()
            idx = next((i for i, x in enumerate(items) if x.get("id") == wid), -1)
            if idx < 0:
                return None
            rec = dict(items[idx])
            spec = dict(rec.get("spec") if isinstance(rec.get("spec"), dict) else {})
            if isinstance(option, dict) and (option.get("series") or option.get("__engine") == "lightweight"):
                spec["option"] = _strip_unsafe(option)
                if option.get("__engine") == "lightweight":
                    rec["renderer"] = "lightweight"
            if ran_at:
                spec["lastRunAt"] = int(ran_at)
            spec["lastError"] = str(error or "")[:400]
            rec["spec"] = spec
            rec["updatedAt"] = int(time.time())
            items[idx] = rec
            self._write_all(items)
            return rec

    def delete_item(self, wid: str) -> bool:
        with _STORE_LOCK:
            items = self._read_all()
            nxt = [x for x in items if x.get("id") != wid]
            if len(nxt) == len(items):
                return False
            self._write_all(nxt)
            return True


def list_pinned_widget_ids(cfg) -> set[str]:
    if cfg is None or not isinstance(getattr(cfg, "data", None), dict):
        return set()
    layout = cfg.data.get("dashboard_layout")
    if not isinstance(layout, dict):
        return set()
    out: set[str] = set()
    for ws in (layout.get("workspaces") or []):
        if not isinstance(ws, dict):
            continue
        for w in (ws.get("widgets") or []):
            if not isinstance(w, dict) or w.get("enabled") is False:
                continue
            wcfg = w.get("config") if isinstance(w.get("config"), dict) else {}
            cid = str(wcfg.get("customWidgetId") or "").strip()
            if cid:
                out.add(cid)
    return out


def sync_widget_to_dashboard(cfg, record: dict | None) -> int:
    """Propagate updated WidgetStore record (title/option/code/params/refreshPolicy/lastRunAt) to any pinned dashboard cards."""
    if cfg is None or not isinstance(record, dict):
        return 0
    wid = str(record.get("id") or "").strip()
    if not wid:
        return 0
    layout = cfg.data.get("dashboard_layout") if isinstance(getattr(cfg, "data", None), dict) else None
    if not isinstance(layout, dict):
        return 0
    spec = record.get("spec") if isinstance(record.get("spec"), dict) else {}
    touched = 0
    for ws in (layout.get("workspaces") or []):
        if not isinstance(ws, dict):
            continue
        for w in (ws.get("widgets") or []):
            if not isinstance(w, dict):
                continue
            wcfg = w.get("config")
            if not isinstance(wcfg, dict) or str(wcfg.get("customWidgetId") or "").strip() != wid:
                continue
            if record.get("title"):
                w["title"] = str(record["title"])[:80]
            if isinstance(spec.get("option"), dict):
                wcfg["option"] = copy.deepcopy(spec["option"])
            if "code" in spec:
                if spec.get("code"):
                    wcfg["code"] = spec["code"]
                else:
                    wcfg.pop("code", None)
            if isinstance(spec.get("params"), dict):
                wcfg["params"] = copy.deepcopy(spec["params"])
            if spec.get("refreshPolicy"):
                wcfg["refreshPolicy"] = spec["refreshPolicy"]
            if spec.get("lastRunAt"):
                wcfg["lastRunAt"] = int(spec["lastRunAt"])
            if "lastError" in spec:
                wcfg["lastError"] = str(spec.get("lastError") or "")
            touched += 1
    if touched > 0:
        cfg.data["dashboard_layout"] = layout
        try:
            cfg.save()
        except Exception:
            pass
    return touched


def pin_widget_to_dashboard(cfg, widget_entry: dict) -> dict:
    import news as news_mod
    saved = cfg.data.get("dashboard_layout")
    layout, _ = news_mod.migrate_dashboard_layout(saved)
    ws_list = layout.get("workspaces") or []
    if not ws_list:
        layout = copy.deepcopy(news_mod.DEFAULT_DASHBOARD_LAYOUT)
        ws_list = layout["workspaces"]
    active_id = layout.get("activeWorkspace") or ws_list[0]["id"]
    ws = next((w for w in ws_list if w.get("id") == active_id), ws_list[0])
    widgets = ws.setdefault("widgets", [])
    max_y = max(((int(w.get("y") or 0) + int(w.get("h") or 8)) for w in widgets), default=0)
    new_w = {
        "id": f"w_custom_{int(time.time()*1000):x}",
        "type": widget_entry.get("boardType") or "custom_echarts",
        "title": widget_entry.get("title") or "AI 图表",
        "x": 0,
        "y": max_y,
        "w": int(widget_entry.get("defaultW") or 12),
        "h": int(widget_entry.get("defaultH") or 10),
        "minW": 4,
        "minH": 5,
        "enabled": True,
        "config": widget_entry.get("boardConfig") or {},
    }
    widgets.append(new_w)
    cfg.data["dashboard_layout"] = layout
    cfg.save()
    return new_w


def materialize_topic_board(cfg, workspace_name: str, raw_widgets: list[dict], widget_store: WidgetStore | None = None) -> dict:
    import news as news_mod
    saved = cfg.data.get("dashboard_layout")
    layout, _ = news_mod.migrate_dashboard_layout(saved)
    ws_id = f"ws_topic_{int(time.time()*1000):x}"
    packed: list[dict] = []
    cur_x, cur_y, row_h = 0, 0, 0
    for idx, rw in enumerate(raw_widgets[:10]):
        if not isinstance(rw, dict):
            continue
        wtype = str(rw.get("type") or rw.get("widget_type") or "").strip()
        title = str(rw.get("title") or wtype or f"模块 {idx + 1}").strip()[:60]
        gw = max(6, min(24, int(rw.get("w") or 12)))
        gh = max(7, min(20, int(rw.get("h") or 10)))
        cfg_obj = _strip_unsafe(rw.get("config") or {}) if isinstance(rw.get("config"), dict) else {}
        opt = rw.get("option")
        if isinstance(opt, dict):
            clean_opt = _strip_unsafe(opt)
            wtype = "custom_echarts"
            if widget_store is not None:
                saved_item = widget_store.save_item({
                    "title": title,
                    "description": str(rw.get("description") or f"{workspace_name} 专题图表"),
                    "category": "ai",
                    "renderer": "echarts",
                    "spec": {"option": clean_opt},
                    "defaultW": gw,
                    "defaultH": gh,
                })
                cfg_obj = {"customWidgetId": saved_item["id"], "option": clean_opt}
            else:
                cfg_obj = {"option": clean_opt}
        elif not wtype:
            wtype = "pro_kline"

        if cur_x + gw > 24:
            cur_x = 0
            cur_y += row_h
            row_h = 0
        packed.append({
            "id": f"w_{ws_id}_{idx}",
            "type": wtype,
            "title": title,
            "x": cur_x,
            "y": cur_y,
            "w": gw,
            "h": gh,
            "minW": 5,
            "minH": 6,
            "enabled": True,
            "config": cfg_obj,
        })
        cur_x += gw
        row_h = max(row_h, gh)

    new_ws = {
        "id": ws_id,
        "name": (workspace_name or "AI 专题看板").strip()[:28],
        "widgets": packed,
    }
    layout.setdefault("workspaces", []).append(new_ws)
    layout["activeWorkspace"] = ws_id
    cfg.data["dashboard_layout"] = layout
    cfg.save()
    return {"workspace": new_ws, "layout": layout}


def action_label(args: dict, lang: str = "zh") -> str:
    is_en = str(lang or "").lower().startswith("en")
    mode = str(args.get("mode") or "echarts").strip()
    title = str(args.get("title") or args.get("workspace_name") or ("Chart" if is_en else "可视化图表")).strip()
    if mode == "cite_widget":
        return f"{'Cite Widget' if is_en else '引用模块'} · {title}"
    if mode == "topic_board":
        return f"{'Topic Board' if is_en else '生成专题看板'} · {title}"
    if mode == "live_chart" or args.get("code"):
        return f"{'Live Chart' if is_en else '构建动态图'} · {title}"
    return f"{'Render Chart' if is_en else '绘制图表'} · {title}"


def _clean_visual_title(raw: str) -> str:
    t = re.sub(r"\s+", " ", str(raw or "").strip())
    if not t:
        return "数据可视化"
    if len(t) > 14:
        stripped = re.sub(r"\s*[（(][^()（）]{2,}[)）]\s*$", "", t).strip()
        if len(stripped) >= 4:
            t = stripped
    return t[:40]


def run_render_visual(args: dict, cfg, widget_store: WidgetStore | None = None, ctx=None) -> tuple[str, bool, str, dict | None]:
    mode = str(args.get("mode") or "echarts").strip().lower()
    title = _clean_visual_title(args.get("title") or args.get("workspace_name") or "数据可视化")
    desc = str(args.get("description") or "").strip()[:280]
    category = str(args.get("category") or "ai").strip()
    vid = f"vis_{int(time.time()*1000):x}"

    if mode == "topic_board":
        ws_name = str(args.get("workspace_name") or title or "AI 专题监控").strip()
        b_widgets = args.get("board_widgets") or []
        if not isinstance(b_widgets, list) or not b_widgets:
            return "topic_board 需要非空的 board_widgets 数组。", False, "缺参数", None
        visual = {
            "id": vid,
            "mode": "topic_board",
            "title": ws_name,
            "description": desc or f"包含 {len(b_widgets)} 个联动监控模块的专题看板工作区",
            "workspace_name": ws_name,
            "board_widgets": _strip_unsafe(b_widgets),
        }
        return (
            f"已在回答中生成专题监控看板卡片「{ws_name}」（共 {len(b_widgets)} 个模块），用户可一键创建并打开。",
            True,
            f"{len(b_widgets)} 个模块",
            visual,
        )

    if mode == "cite_widget":
        wtype = str(args.get("widget_type") or "pro_kline").strip()
        wcfg = _strip_unsafe(args.get("config") or {}) if isinstance(args.get("config"), dict) else {}
        if wtype not in BUILTIN_WIDGET_TYPES:
            return f"未知的内置模块类型 {wtype}。", False, "参数错误", None
        visual = {
            "id": vid,
            "mode": "cite_widget",
            "title": title,
            "description": desc or f"实时终端模块：{wtype}",
            "category": category,
            "widget_type": wtype,
            "config": wcfg,
        }
        if args.get("pin_to_dashboard") and cfg is not None:
            pin_widget_to_dashboard(cfg, {
                "boardType": wtype,
                "title": title,
                "defaultW": 12,
                "defaultH": 10,
                "boardConfig": wcfg,
            })
        return f"已在回答中内嵌实时模块「{title}」({wtype})。", True, "已引用", visual

    # Default: mode in ("live_chart", "echarts")
    target_wid = str(args.get("widget_id") or "").strip()
    existing_rec = widget_store.get_item(target_wid) if (target_wid and widget_store is not None) else None
    existing_spec = (existing_rec.get("spec") if isinstance(existing_rec, dict) and isinstance(existing_rec.get("spec"), dict) else {})

    code_str = str(args.get("code") or "").strip()
    if not code_str and existing_rec and not args.get("option"):
        code_str = str(existing_spec.get("code") or "").strip()
    if mode == "live_chart" and not code_str:
        return "mode=live_chart 必须提供定义 def build(ctx, params): 并返回 ECharts option 的 code 脚本。", False, "缺 code", None
    params_obj = args.get("params") if isinstance(args.get("params"), dict) else (
        dict(existing_spec.get("params") or {}) if existing_rec else {}
    )
    refresh_policy = ""
    last_run_at = 0
    clean_opt = None

    if code_str:
        import widget_runtime as wr_mod
        rp_src = args.get("refresh_policy") or (existing_spec.get("refreshPolicy") if existing_rec else None) or "daily"
        refresh_policy = wr_mod.normalize_refresh_policy(rp_src)
        run_ctx = ctx if ctx is not None else wr_mod.WidgetContext(cfg=cfg)
        req_engine = str(args.get("engine") or "").strip().lower()
        if req_engine == "auto":
            req_engine = ""
        exec_res = wr_mod.execute_widget_code(code_str, params_obj, run_ctx, timeout=18.0, engine=req_engine)
        if not exec_res.get("ok"):
            return f"活数据图表脚本执行失败：{exec_res.get('error')}。请修正 build(ctx, params) 代码后重试。", False, "脚本错误", None
        clean_opt = exec_res["option"]
        last_run_at = int(exec_res.get("ran_at") or int(time.time()))
    else:
        raw_opt = args.get("option")
        if isinstance(raw_opt, str):
            try:
                raw_opt = json.loads(raw_opt)
            except ValueError:
                raw_opt = None
        if not isinstance(raw_opt, dict) or not raw_opt.get("series"):
            return "mode=echarts 必须提供包含 series 的有效 ECharts option 对象，或提供 def build(ctx, params) 的 code 活数据脚本。", False, "缺 option", None
        clean_opt = _strip_unsafe(raw_opt)

    guard_err = _validate_echarts_option(clean_opt)
    if guard_err:
        return guard_err, False, "图表规范拦截", None

    spec_obj: dict = {"option": clean_opt}
    if code_str:
        spec_obj["code"] = code_str
        spec_obj["params"] = _strip_unsafe(params_obj)
        spec_obj["refreshPolicy"] = refresh_policy
        spec_obj["lastRunAt"] = last_run_at
        spec_obj["lastError"] = ""

    is_lw = isinstance(clean_opt, dict) and clean_opt.get("__engine") == "lightweight"
    saved_item = None
    should_save = bool(args.get("save_to_library") or args.get("pin_to_dashboard") or existing_rec)
    if should_save and widget_store is not None:
        save_payload = {
            "title": title,
            "description": desc or (
                (existing_rec.get("description") if existing_rec else "")
                or (f"{title}（活数据定时更新模块）" if code_str else f"{title}（AI 生成可视化模块）")
            ),
            "category": category or (existing_rec.get("category") if existing_rec else ("kline" if is_lw else "ai")),
            "renderer": "lightweight" if is_lw else "echarts",
            "spec": spec_obj,
            "defaultW": int(existing_rec.get("defaultW") or 12) if existing_rec else 12,
            "defaultH": int(existing_rec.get("defaultH") or 10) if existing_rec else 10,
        }
        if existing_rec:
            save_payload["id"] = existing_rec["id"]
        saved_item = widget_store.save_item(save_payload)

    synced_boards = 0
    if saved_item and cfg is not None:
        synced_boards = sync_widget_to_dashboard(cfg, saved_item)

    already_pinned = bool(saved_item and saved_item["id"] in list_pinned_widget_ids(cfg))
    if args.get("pin_to_dashboard") and cfg is not None and not already_pinned:
        board_cfg = {
            "customWidgetId": saved_item["id"] if saved_item else "",
            "description": desc,
            "option": clean_opt,
        }
        if code_str:
            board_cfg["code"] = code_str
            board_cfg["params"] = _strip_unsafe(params_obj)
            board_cfg["refreshPolicy"] = refresh_policy
            board_cfg["lastRunAt"] = last_run_at
        pin_widget_to_dashboard(cfg, {
            "boardType": "custom_echarts",
            "title": title,
            "defaultW": 12,
            "defaultH": 10,
            "boardConfig": board_cfg,
        })
        already_pinned = True

    visual = {
        "id": vid,
        "mode": "echarts",
        "title": title,
        "description": desc or f"{title} · 交互式数据可视化",
        "category": category,
        "option": clean_opt,
        "savedWidgetId": saved_item["id"] if saved_item else "",
        "pinned": bool(args.get("pin_to_dashboard") or already_pinned),
        "updatedExisting": bool(existing_rec),
    }
    if code_str:
        visual["code"] = code_str
        visual["params"] = _strip_unsafe(params_obj)
        visual["refreshPolicy"] = refresh_policy
        visual["lastRunAt"] = last_run_at
    engine_label = "Lightweight Charts 活数据 K 线" if is_lw else (f"{'活数据' if code_str else '交互式'} ECharts 图表")
    action_word = "已原地更新" if existing_rec else "已在回答中渲染"
    msg = f"{action_word}{engine_label}「{title}」"
    if code_str:
        msg += f"（刷新策略={refresh_policy}）"
    if saved_item:
        msg += f"，模块 id={saved_item['id']}"
    if synced_boards:
        msg += f"，已同步刷新 {synced_boards} 个看板卡片"
    elif args.get("pin_to_dashboard"):
        msg += "且已钉选到当前看板"
    return msg + "。请直接围绕数据结论作答，不必重复贴出 JSON。", True, ("已更新模块" if existing_rec else ("活图已绘" if code_str else "已绘图")), visual


def manage_action_label(args: dict, lang: str = "zh") -> str:
    is_en = str(lang or "").lower().startswith("en")
    act = str(args.get("action") or "list").strip().lower()
    wid = str(args.get("widget_id") or "").strip()
    title = str(args.get("title") or "").strip()
    if is_en:
        labels = {
            "list": "List Widgets",
            "get": f"Read Widget · {wid or 'unspecified'}",
            "update": f"Modify Widget · {title or wid or 'unspecified'}",
            "refresh": f"Refresh Widget · {wid or 'unspecified'}",
            "delete": f"Delete Widget · {wid or 'unspecified'}",
        }
        return labels.get(act, f"Manage Widget · {act}")
    labels = {
        "list": "查看模块库",
        "get": f"读取模块 · {wid or '未指定'}",
        "update": f"改造模块 · {title or wid or '未指定'}",
        "refresh": f"刷新模块数据 · {wid or '未指定'}",
        "delete": f"删除模块 · {wid or '未指定'}",
    }
    return labels.get(act, f"管理模块 · {act}")


def run_manage_widget(args: dict, cfg, widget_store: WidgetStore | None = None, ctx=None) -> tuple[str, bool, str, dict | None]:
    if widget_store is None:
        return "模块库未初始化。", False, "未就绪", None
    act = str(args.get("action") or "list").strip().lower()
    wid = str(args.get("widget_id") or "").strip()
    pinned_ids = list_pinned_widget_ids(cfg)

    if act == "list":
        items = widget_store.list_items()
        summary = []
        for it in items[:40]:
            spec = it.get("spec") if isinstance(it.get("spec"), dict) else {}
            summary.append({
                "id": it.get("id"),
                "title": it.get("title"),
                "renderer": it.get("renderer") or "echarts",
                "is_live": bool(spec.get("code")),
                "refreshPolicy": spec.get("refreshPolicy") or ("daily" if spec.get("code") else "manual"),
                "params": spec.get("params") or {},
                "lastRunAt": spec.get("lastRunAt") or 0,
                "lastError": spec.get("lastError") or "",
                "pinned": it.get("id") in pinned_ids,
            })
        return json.dumps({"ok": True, "count": len(summary), "items": summary}, ensure_ascii=False), True, f"{len(summary)} 个模块", None

    if not wid:
        return f"manage_widget(action={act}) 必须提供 widget_id。可先调用 action='list' 查询模块 ID。", False, "缺 widget_id", None

    rec = widget_store.get_item(wid)
    if not rec:
        return f"未找到模块 {wid}。请先调用 manage_widget(action='list') 确认可用 ID。", False, "未找到", None

    if act == "get":
        spec = rec.get("spec") if isinstance(rec.get("spec"), dict) else {}
        opt = spec.get("option") if isinstance(spec.get("option"), dict) else {}
        series_preview = []
        if opt.get("__engine") == "lightweight":
            series_preview.append({
                "engine": "lightweight",
                "secid": opt.get("secid") or "",
                "bars": len(opt.get("bars") or []),
                "overlays": [o.get("name") for o in (opt.get("overlays") or [])[:6]],
                "markers": len(opt.get("markers") or []),
                "subpanes": [sp.get("name") for sp in (opt.get("subpanes") or [])[:3]],
            })
        else:
            raw_series = opt.get("series")
            if isinstance(raw_series, list):
                for s in raw_series[:8]:
                    if isinstance(s, dict):
                        series_preview.append({"name": s.get("name"), "type": s.get("type"), "points": len(s.get("data") or []) if isinstance(s.get("data"), list) else 0})
        detail = {
            "id": rec.get("id"),
            "title": rec.get("title"),
            "description": rec.get("description"),
            "category": rec.get("category"),
            "renderer": rec.get("renderer"),
            "pinned": wid in pinned_ids,
            "code": spec.get("code") or "",
            "params": spec.get("params") or {},
            "refreshPolicy": spec.get("refreshPolicy") or "manual",
            "lastRunAt": spec.get("lastRunAt") or 0,
            "lastError": spec.get("lastError") or "",
            "series_summary": series_preview,
        }
        return json.dumps({"ok": True, "widget": detail}, ensure_ascii=False), True, "已读取", None

    if act == "delete":
        ok = widget_store.delete_item(wid)
        return (f"已删除模块 {wid}。" if ok else f"删除模块 {wid} 失败。"), ok, ("已删除" if ok else "失败"), {"deletedId": wid} if ok else None

    if act == "refresh":
        spec = rec.get("spec") if isinstance(rec.get("spec"), dict) else {}
        code_str = str(spec.get("code") or "").strip()
        if not code_str:
            return f"模块「{rec.get('title')}」({wid}) 是静态图表，未配置 build(ctx, params) 活数据脚本，无法自动重拉数据；可使用 action='update' 为其编写活数据脚本。", False, "非活数据", None
        import widget_runtime as wr_mod
        params_obj = spec.get("params") if isinstance(spec.get("params"), dict) else {}
        run_ctx = ctx if ctx is not None else wr_mod.WidgetContext(cfg=cfg)
        lk = wr_mod.get_widget_run_lock(wid)
        with lk:
            exec_res = wr_mod.execute_widget_code(code_str, params_obj, run_ctx, timeout=20.0)
        if not exec_res.get("ok"):
            widget_store.update_run_result(wid, option=None, ran_at=None, error=exec_res.get("error") or "刷新失败")
            return f"模块「{rec.get('title')}」刷新失败：{exec_res.get('error')}", False, "刷新失败", None
        updated = widget_store.update_run_result(wid, option=exec_res["option"], ran_at=exec_res["ran_at"], error="") or rec
        synced = sync_widget_to_dashboard(cfg, updated)
        u_spec = updated.get("spec") if isinstance(updated.get("spec"), dict) else {}
        visual = {
            "id": f"vis_{int(time.time()*1000):x}",
            "mode": "echarts",
            "title": updated.get("title") or "数据可视化",
            "description": updated.get("description") or "",
            "category": updated.get("category") or "ai",
            "option": u_spec.get("option") or exec_res["option"],
            "savedWidgetId": wid,
            "pinned": wid in pinned_ids,
            "updatedExisting": True,
            "code": u_spec.get("code") or code_str,
            "params": u_spec.get("params") or params_obj,
            "refreshPolicy": u_spec.get("refreshPolicy") or "daily",
            "lastRunAt": int(u_spec.get("lastRunAt") or exec_res["ran_at"]),
        }
        return (
            f"已用最新数据刷新模块「{updated.get('title')}」(id={wid}，耗时 {exec_res.get('elapsed_ms', 0)}ms"
            + (f"，已同步 {synced} 个看板卡片" if synced else "")
            + ")。",
            True,
            "已刷新",
            {"widget": updated, "visual": visual},
        )

    if act == "update":
        import widget_runtime as wr_mod
        prev_spec = dict(rec.get("spec") if isinstance(rec.get("spec"), dict) else {})
        new_title = _clean_visual_title(args.get("title")) if args.get("title") else (rec.get("title") or "自定义图表")
        new_desc = str(args.get("description")).strip()[:280] if args.get("description") is not None else (rec.get("description") or "")
        new_code = str(args.get("code")).strip() if args.get("code") is not None else str(prev_spec.get("code") or "").strip()

        if isinstance(args.get("params"), dict):
            if args.get("replace_params"):
                new_params = dict(args["params"])
            else:
                new_params = {**(prev_spec.get("params") if isinstance(prev_spec.get("params"), dict) else {}), **args["params"]}
        else:
            new_params = dict(prev_spec.get("params") if isinstance(prev_spec.get("params"), dict) else {})

        rp_in = args.get("refresh_policy") or prev_spec.get("refreshPolicy") or ("daily" if new_code else "manual")
        new_rp = wr_mod.normalize_refresh_policy(rp_in)
        new_spec = dict(prev_spec)
        new_spec["refreshPolicy"] = new_rp

        if new_code:
            run_ctx = ctx if ctx is not None else wr_mod.WidgetContext(cfg=cfg)
            lk = wr_mod.get_widget_run_lock(wid)
            with lk:
                exec_res = wr_mod.execute_widget_code(new_code, new_params, run_ctx, timeout=20.0)
            if not exec_res.get("ok"):
                return f"更新模块「{new_title}」脚本执行失败：{exec_res.get('error')}。原模块未被破坏，请修正代码后重试。", False, "脚本错误", None
            guard_err = _validate_echarts_option(exec_res.get("option"))
            if guard_err:
                return guard_err, False, "图表规范拦截", None
            new_spec["code"] = new_code
            new_spec["params"] = _strip_unsafe(new_params)
            new_spec["option"] = exec_res["option"]
            new_spec["lastRunAt"] = int(exec_res.get("ran_at") or int(time.time()))
            new_spec["lastError"] = ""
        elif args.get("option") is not None:
            raw_opt = args.get("option")
            if isinstance(raw_opt, str):
                try:
                    raw_opt = json.loads(raw_opt)
                except ValueError:
                    raw_opt = None
            if not isinstance(raw_opt, dict) or not raw_opt.get("series"):
                return "update 提供的 option 必须包含有效的 series 字段。", False, "option无效", None
            cleaned_u = _strip_unsafe(raw_opt)
            guard_err = _validate_echarts_option(cleaned_u)
            if guard_err:
                return guard_err, False, "图表规范拦截", None
            new_spec["option"] = cleaned_u
            new_spec["lastRunAt"] = int(time.time())
            new_spec["lastError"] = ""

        updated = widget_store.save_item({
            **rec,
            "id": wid,
            "title": new_title,
            "description": new_desc,
            "spec": new_spec,
        })
        synced = sync_widget_to_dashboard(cfg, updated)
        is_pinned = wid in pinned_ids
        if args.get("pin_to_dashboard") and cfg is not None and not is_pinned:
            board_cfg = {
                "customWidgetId": wid,
                "description": new_desc,
                "option": new_spec.get("option"),
            }
            if new_code:
                board_cfg["code"] = new_code
                board_cfg["params"] = _strip_unsafe(new_params)
                board_cfg["refreshPolicy"] = new_rp
                board_cfg["lastRunAt"] = int(new_spec.get("lastRunAt") or 0)
            pin_widget_to_dashboard(cfg, {
                "boardType": "custom_echarts",
                "title": new_title,
                "defaultW": int(updated.get("defaultW") or 12),
                "defaultH": int(updated.get("defaultH") or 10),
                "boardConfig": board_cfg,
            })
            is_pinned = True

        visual = {
            "id": f"vis_{int(time.time()*1000):x}",
            "mode": "echarts",
            "title": new_title,
            "description": new_desc or f"{new_title} · 交互式数据可视化",
            "category": updated.get("category") or "ai",
            "option": new_spec.get("option"),
            "savedWidgetId": wid,
            "pinned": is_pinned,
            "updatedExisting": True,
        }
        if new_code:
            visual["code"] = new_code
            visual["params"] = _strip_unsafe(new_params)
            visual["refreshPolicy"] = new_rp
            visual["lastRunAt"] = int(new_spec.get("lastRunAt") or 0)

        msg = f"已原地更新模块「{new_title}」(id={wid}，刷新策略={new_rp})"
        if synced:
            msg += f"，并已实时同步 {synced} 个看板卡片"
        elif args.get("pin_to_dashboard"):
            msg += "并已钉选到当前看板"
        return msg + "。请直接围绕更新后的图表结果作答。", True, "已原地更新", {"widget": updated, "visual": visual}

    return f"未知的 manage_widget action: {act}", False, "参数错误", None


_DRAWING_KIND_MIN_POINTS: dict[str, int] = {
    "horizontal-line": 1,
    "horizontal-ray": 1,
    "vertical-line": 1,
    "text": 1,
    "price-label": 1,
    "arrow-mark-up": 1,
    "arrow-mark-down": 1,
    "trend-line": 2,
    "ray": 2,
    "extended-line": 2,
    "fib-retracement": 2,
    "rectangle": 2,
    "price-range": 2,
    "date-and-price-range": 2,
    "long-position": 1,
    "short-position": 1,
    "callout": 2,
    "parallel-channel": 3,
    "triangle": 3,
}

_DRAWING_KIND_COLORS: dict[str, str] = {
    "trend-line": "#3b82f6",
    "ray": "#3b82f6",
    "extended-line": "#60a5fa",
    "horizontal-line": "#f59e0b",
    "horizontal-ray": "#f59e0b",
    "vertical-line": "#94a3b8",
    "parallel-channel": "#8b5cf6",
    "rectangle": "#06b6d4",
    "fib-retracement": "#f59e0b",
    "price-range": "#10b981",
    "date-and-price-range": "#10b981",
    "long-position": "#10b981",
    "short-position": "#ef4444",
    "triangle": "#a855f7",
    "text": "#e2e8f0",
    "callout": "#38bdf8",
    "price-label": "#f59e0b",
    "arrow-mark-up": "#10b981",
    "arrow-mark-down": "#ef4444",
}


def chart_control_action_label(args: dict, lang: str = "zh") -> str:
    act = str((args or {}).get("action") or "state").strip().lower()
    a = (args or {}).get("args") if isinstance((args or {}).get("args"), dict) else (args or {})
    labels = {
        "state": "读取超级图表状态与指标/策略结果",
        "instances": "查看超级图表实例",
        "open": "打开超级图表",
        "set_symbol": f"切换标的 · {a.get('secid') or ''}".strip(" ·"),
        "set_interval": f"切换周期 · {a.get('interval') or ''}".strip(" ·"),
        "set_adj": f"切换复权 · {a.get('adj') or ''}".strip(" ·"),
        "set_chart_style": f"切换图表样式 · {a.get('style') or ''}".strip(" ·"),
        "set_scale_mode": f"切换坐标 · {a.get('mode') or ''}".strip(" ·"),
        "add_indicator": f"添加指标 · {a.get('type') or ''}".strip(" ·"),
        "update_indicator": "调整指标参数",
        "remove_indicator": "移除指标",
        "set_indicator_visibility": "切换指标显示",
        "clear_indicators": "清空指标",
        "set_indicators": "设置指标组合",
        "set_pine": f"添加/更新 Pine 脚本 · {a.get('title') or ''}".strip(" ·"),
        "update_pine_params": "调整 Pine 参数",
        "remove_pine": "移除 Pine 脚本",
        "set_range": "调整可视区间",
        "focus_time": f"定位到时间 · {a.get('time') or ''}".strip(" ·"),
        "set_markers_visible": "切换事件标记显示",
        "set_drawings_visible": "切换画线显示",
        "add_compare": f"叠加对比 · {a.get('secid') or ''}".strip(" ·"),
        "remove_compare": "移除叠加对比",
    }
    return labels.get(act, f"操作超级图表 · {act}")


def _merge_store_drawings_into_state(payload: dict, market_mgr) -> None:
    """Authoritative reconciliation: chart state drawings = kline_draw store + frontend render receipt."""
    if not isinstance(payload, dict):
        return
    store = getattr(market_mgr, "store", None) if market_mgr is not None else None
    if store is None:
        return
    secid = str(payload.get("secid") or "").strip()
    if not secid:
        return
    meta_map = getattr(market_mgr, "_meta_map", None) if market_mgr is not None else None
    if isinstance(meta_map, dict):
        known_name = (meta_map.get(secid) or {}).get("name")
        if known_name:
            payload["name"] = known_name
    interval = str(payload.get("interval") or "1d").strip() or "1d"
    try:
        stored = store.get_drawings(secid, interval=interval)
    except Exception:
        stored = []
    front_list = payload.get("drawings") if isinstance(payload.get("drawings"), list) else []
    front_by_id = {str(d.get("id")): d for d in front_list if isinstance(d, dict) and d.get("id")}
    merged: list[dict] = []
    seen: set[str] = set()
    for raw in stored:
        if not isinstance(raw, dict):
            continue
        did = str(raw.get("id") or "")
        if did:
            seen.add(did)
        enriched = _format_drawing_for_ai(raw)
        fd = front_by_id.get(did) or {}
        if fd:
            enriched["p1"] = fd.get("p1")
            enriched["p2"] = fd.get("p2")
            if fd.get("stop") is not None:
                enriched["canvas_stop"] = fd.get("stop")
            if fd.get("offset_price") is not None:
                enriched["canvas_offset_price"] = fd.get("offset_price")
        enriched["rendered"] = bool(fd.get("rendered")) if fd else False
        enriched["in_frontend"] = bool(fd)
        enriched["store_synced"] = True
        enriched["user_modified"] = bool(
            str(raw.get("owner") or "") != "ai"
            or raw.get("userModified")
            or raw.get("user_modified")
            or fd.get("user_modified")
        )
        if raw.get("validation"):
            enriched["validation"] = raw.get("validation")
        upd = raw.get("updated_at") or raw.get("updatedAt") or fd.get("updated_at")
        if upd:
            enriched["updated_at"] = upd
        merged.append(enriched)
    for fd in front_list:
        if not isinstance(fd, dict):
            continue
        did = str(fd.get("id") or "")
        if did and did in seen:
            continue
        item = dict(fd)
        item["owner"] = item.get("owner") or "user"
        item["rendered"] = bool(item.get("rendered"))
        item["store_synced"] = False
        item["user_modified"] = bool(item.get("user_modified", item.get("owner") != "ai"))
        merged.append(item)
    payload["drawings"] = merged
    payload["drawing_count"] = len(merged)
    front_receipt = payload.get("drawing_receipt") if isinstance(payload.get("drawing_receipt"), dict) else {}
    payload["drawing_receipt"] = {
        "store": "kline_drawings",
        "scope": "symbol",
        "store_count": len(stored),
        "ai_count": sum(1 for d in merged if d.get("owner") == "ai"),
        "user_count": sum(1 for d in merged if d.get("owner") != "ai"),
        "rendered_count": sum(1 for d in merged if d.get("rendered")),
        "rendered_ai_count": sum(1 for d in merged if d.get("owner") == "ai" and d.get("rendered")),
        "rendered_user_count": sum(1 for d in merged if d.get("owner") != "ai" and d.get("rendered")),
        "unsynced_frontend_count": sum(1 for d in merged if d.get("store_synced") is False),
        "user_modified_count": sum(1 for d in merged if d.get("user_modified")),
        "frontend_receipt": front_receipt,
        "verified_at": int(time.time() * 1000),
    }


def run_chart_control(args: dict, market_mgr=None) -> tuple[str, bool, str, dict | None]:
    """Dispatch an AI SuperChart operation through the frontend chart bridge."""
    from chart_bridge import BRIDGE

    act = str((args or {}).get("action") or "state").strip().lower()
    target = str((args or {}).get("target") or "active").strip()
    raw_inner = (args or {}).get("args")
    cmd_args: dict = {}
    if isinstance(raw_inner, dict):
        cmd_args.update(raw_inner)
    for k, v in (args or {}).items():
        if k in ("action", "target", "args"):
            continue
        if v is not None and k not in cmd_args:
            cmd_args[k] = v
    if act in ("state", "get_state", "inspect", "read", "snapshot"):
        res = BRIDGE.request("get_state", {}, target=target, timeout=2.8)
        if not res.get("ok"):
            snap = BRIDGE.snapshot(target=target)
            if snap.get("ok"):
                res = {"ok": True, "result": snap, "fallback_snapshot": True}
    elif act == "instances":
        res = {"ok": True, "result": BRIDGE.snapshot(target="all")}
    else:
        timeout = 9.0 if act in ("set_symbol", "set_interval", "set_adj", "set_pine") else 6.0
        res = BRIDGE.request(act, cmd_args, target=target, timeout=timeout)
    ok = bool(res.get("ok"))
    payload = res.get("result") if ok else None
    if ok and isinstance(payload, dict) and payload.get("state"):
        payload = payload.get("state")
    if ok and isinstance(payload, dict) and act in ("state", "get_state", "inspect", "read", "snapshot"):
        _merge_store_drawings_into_state(payload, market_mgr)
    if ok and isinstance(payload, dict) and act == "instances":
        meta_map = getattr(market_mgr, "_meta_map", None) if market_mgr is not None else None
        if isinstance(meta_map, dict):
            for inst in (payload.get("instances") or []):
                if not isinstance(inst, dict):
                    continue
                sid = str(inst.get("secid") or "").strip()
                nm = (meta_map.get(sid) or {}).get("name")
                if nm:
                    inst["name"] = nm
    out_obj = {
        "ok": ok,
        "action": act,
        "instance_id": res.get("instance_id") or target,
        "result": payload if ok else None,
        "error": "" if ok else str(res.get("error") or "SuperChart 操作失败"),
    }
    text = json.dumps(out_obj, ensure_ascii=False, default=str)
    note = "成功" if ok else "失败"
    return text, ok, note, out_obj


def kline_draw_action_label(args: dict, lang: str = "zh") -> str:
    is_en = str(lang or "").lower().startswith("en")
    act = str(args.get("action") or "add").strip().lower()
    sid = str(args.get("secid") or "").strip()
    n = len(args.get("drawings") or []) if isinstance(args.get("drawings"), list) else 0
    if act == "update":
        wid = str(args.get("id") or "").strip()
        return (f"Update K-Line Drawing · {wid or 'id'}" if is_en else f"更新 K 线画线 · {wid or 'id'}")
    if is_en:
        if act == "list":
            return f"View K-Line Drawings · {sid or 'Symbol'}"
        if act == "clear":
            return f"Clear K-Line Drawings · {sid or 'Symbol'}"
        if act == "replace":
            return f"Update K-Line Drawings ({n}) · {sid or 'Symbol'}"
        return f"K-Line Drawings ({n}) · {sid or 'Symbol'}"
    if act == "list":
        return f"查看 K 线画线 · {sid or '标的'}"
    if act == "clear":
        return f"清除 K 线画线 · {sid or '标的'}"
    if act == "replace":
        return f"更新 K 线画线 ({n}条) · {sid or '标的'}"
    return f"K 线画线 ({n}条) · {sid or '标的'}"


def _shift_iso_date(date_str: str, days: int) -> str:
    import datetime as _dt
    s = str(date_str or "").strip()
    try:
        d = _dt.date.fromisoformat(s[:10])
        shifted = (d + _dt.timedelta(days=int(days))).isoformat()
        return shifted + s[10:] if len(s) > 10 else shifted
    except Exception:
        return s[:10]


def _normalize_drawing_time_value(t_raw, allow_empty: bool = False) -> str | None:
    """Normalize drawing anchor time to YYYY-MM-DD or YYYY-MM-DD HH:MM:SS.

    Accepts date-only strings, intraday timestamps, ISO strings, Unix seconds/milliseconds,
    and lightweight-charts BusinessDay objects. Returns None for invalid input.
    """
    import datetime as _dt
    if t_raw is None or t_raw == "":
        return "" if allow_empty else None
    if isinstance(t_raw, bool):
        return None
    if isinstance(t_raw, (int, float)):
        try:
            ts = float(t_raw)
            if abs(ts) > 1e11:
                ts /= 1000.0
            dt = _dt.datetime.fromtimestamp(ts, tz=_dt.timezone.utc)
            if dt.hour == 0 and dt.minute == 0 and dt.second == 0:
                return dt.strftime("%Y-%m-%d")
            return dt.strftime("%Y-%m-%d %H:%M:%S")
        except Exception:
            return None
    if isinstance(t_raw, dict) and {"year", "month", "day"} <= set(t_raw.keys()):
        try:
            hh = int(t_raw.get("hour") or 0)
            mm = int(t_raw.get("minute") or 0)
            ss = int(t_raw.get("second") or 0)
            base = f"{int(t_raw['year']):04d}-{int(t_raw['month']):02d}-{int(t_raw['day']):02d}"
            if hh == 0 and mm == 0 and ss == 0 and not any(k in t_raw for k in ("hour", "minute", "second")):
                return base
            return f"{base} {hh:02d}:{mm:02d}:{ss:02d}"
        except Exception:
            return None
    s = str(t_raw).strip()
    if not s:
        return "" if allow_empty else None
    m = re.match(r"^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$", s)
    if not m:
        return None
    try:
        yy, mo, dd = int(m.group(1)), int(m.group(2)), int(m.group(3))
        base = f"{yy:04d}-{mo:02d}-{dd:02d}"
        if m.group(4) is None:
            return base
        hh, mm, ss = int(m.group(4)), int(m.group(5)), int(m.group(6) or 0)
        if not (0 <= hh <= 23 and 0 <= mm <= 59 and 0 <= ss <= 59):
            return None
        return f"{base} {hh:02d}:{mm:02d}:{ss:02d}"
    except Exception:
        return None


def _drawing_time_ms(t_str: str) -> int | None:
    import datetime as _dt
    s = str(t_str or "").strip()
    if not s:
        return None
    try:
        if len(s) >= 19:
            dt = _dt.datetime.strptime(s[:19], "%Y-%m-%d %H:%M:%S")
        elif len(s) >= 16:
            dt = _dt.datetime.strptime(s[:16], "%Y-%m-%d %H:%M")
        else:
            dt = _dt.datetime.strptime(s[:10], "%Y-%m-%d")
        return int(dt.replace(tzinfo=_dt.timezone.utc).timestamp() * 1000)
    except Exception:
        return None


def _days_between(d1: str, d2: str) -> int:
    import datetime as _dt
    try:
        return (_dt.date.fromisoformat(str(d2)[:10]) - _dt.date.fromisoformat(str(d1)[:10])).days
    except Exception:
        return 0


def _clean_short_label(raw: str) -> str:
    """Keep chart labels ultra-concise (<= 8 chars), stripping parenthetical notes and prose."""
    s = re.sub(r"\s+", " ", str(raw or "").strip())
    if not s:
        return ""
    # Strip parenthetical explanations like "(MA20/前高平台)" or "（收盘破位）"
    s = re.sub(r"[（(][^()（）]*[)）]", "", s).strip()
    # Cut at colon/comma/semicolon if AI tried to write a sentence
    s = re.split(r"[:：，,；;。]", s, maxsplit=1)[0].strip()
    # Strip trailing standalone price numbers already shown on right axis
    s = re.sub(r"\s+\d+(?:\.\d+)?(?:\s*[-~]\s*\d+(?:\.\d+)?)?%?$", "", s).strip()
    if len(s) > 8:
        s = s[:8]
    return s


def _normalize_ai_drawings(raw_list: list, interval: str = "1d") -> tuple[list[dict], list[str]]:
    out: list[dict] = []
    errs: list[str] = []
    base_ts = int(time.time() * 1000)
    iv_default_days = {"5m": 1, "15m": 1, "30m": 1, "60m": 1, "1d": 14, "1w": 70, "1M": 240}.get(str(interval or "1d"), 14)

    # Disallow prose/text-wall & vertical-line clutter from AI (kept available for user manual drawing)
    _AI_DISALLOWED_KINDS = {"text", "callout", "vertical-line", "price-label"}

    # Check if this batch includes a long/short position box (so we enforce stricter caps & dedup)
    has_pos = any(
        isinstance(x, dict) and str(x.get("kind") or "").strip().lower() in ("long-position", "short-position")
        for x in raw_list
    )
    max_total = 3 if has_pos else 4
    max_horz = 1 if has_pos else 2
    horz_count = 0
    pos_prices: list[float] = []

    # Process position boxes first so their entry/target/stop levels are known before checking horizontal lines
    ordered = sorted(
        enumerate(raw_list[:12]),
        key=lambda pair: 0 if (isinstance(pair[1], dict) and str(pair[1].get("kind") or "").strip().lower() in ("long-position", "short-position")) else 1,
    )

    for idx, item in ordered:
        if len(out) >= max_total:
            errs.append(f"单图上限 {max_total} 条画线，已略过多余项（详细说明请写在正文）")
            break
        if not isinstance(item, dict):
            continue
        kind = str(item.get("kind") or "").strip().lower()
        if kind in _AI_DISALLOWED_KINDS:
            errs.append(f"已忽略 {kind}（解释性文本请放对话正文，不贴在图上）")
            continue
        if kind not in _DRAWING_KIND_MIN_POINTS:
            errs.append(f"第 {idx+1} 条画线类型不支持：{kind}")
            continue
        if kind in ("horizontal-line", "horizontal-ray") and horz_count >= max_horz:
            errs.append(f"水平线已达上限 {max_horz} 条，已跳过多余横线")
            continue
        need_pts = _DRAWING_KIND_MIN_POINTS[kind]
        raw_pts = item.get("points")
        if not isinstance(raw_pts, list) or len(raw_pts) < need_pts:
            errs.append(f"第 {idx+1} 条 ({kind}) 至少需要 {need_pts} 个坐标点")
            continue
        max_pts = 2 if kind in ("long-position", "short-position") else need_pts
        pts: list[dict] = []
        bad_pt = False
        item_projected = bool(item.get("projected"))
        for p in raw_pts[:max_pts]:
            if not isinstance(p, dict):
                bad_pt = True
                break
            t_raw = p.get("time")
            pr_raw = p.get("price")
            try:
                price_f = round(float(pr_raw), 4)
            except (TypeError, ValueError):
                bad_pt = True
                break
            allow_no_date = kind in ("horizontal-line", "horizontal-ray")
            t_val = _normalize_drawing_time_value(t_raw, allow_empty=allow_no_date)
            if t_val is None:
                bad_pt = True
                break
            pt_out = {"time": t_val, "price": price_f}
            if item_projected or p.get("projected") is True:
                pt_out["projected"] = True
            pts.append(pt_out)
        if bad_pt or len(pts) < need_pts:
            errs.append(f"第 {idx+1} 条 ({kind}) 存在无效的 time(YYYY-MM-DD 或 YYYY-MM-DD HH:MM:SS) 或 price 数值（水平线可省略日期）")
            continue

        # Dedup horizontal lines whose price duplicates the position box's entry / target / stop
        if kind in ("horizontal-line", "horizontal-ray") and pos_prices:
            hp = pts[0]["price"]
            if any(abs(hp - pp) / max(abs(pp), 1e-6) <= 0.012 for pp in pos_prices):
                errs.append(f"水平线 {hp} 与多空仓位框价位重复，已自动去重")
                continue

        color = str(item.get("color") or "").strip()
        if not re.match(r"^#[0-9a-fA-F]{3,8}$", color):
            color = _DRAWING_KIND_COLORS.get(kind, "#3b82f6")
        ls = str(item.get("lineStyle") or "solid").strip().lower()
        if ls not in ("solid", "dashed", "dotted"):
            ls = "solid"
        try:
            width = max(1.0, min(4.0, float(item.get("width") or 1.5)))
        except (TypeError, ValueError):
            width = 1.5

        style: dict = {"color": color, "width": width, "lineStyle": ls, "fontSize": 11}
        if item.get("extendRight") is True:
            style["extendRight"] = True
        if item.get("extendLeft") is True:
            style["extendLeft"] = True

        # Dedicated TradingView Risk/Reward geometry for long-position & short-position
        if kind in ("long-position", "short-position"):
            p0 = pts[0]
            entry_p = p0["price"]
            is_long = (kind == "long-position")
            raw_hold = item.get("holdDays")
            explicit_hold: int | None = None
            if raw_hold is not None:
                try:
                    explicit_hold = max(2, min(365, int(raw_hold)))
                except (TypeError, ValueError):
                    explicit_hold = None
            fallback_days = explicit_hold if explicit_hold is not None else iv_default_days

            # Respect explicit planned exit timestamp (including intraday targets) or explicit holdDays;
            # only fall back to interval-aware default when start == end / no positive span.
            right_t = ""
            if len(pts) >= 2 and isinstance(pts[0].get("time"), str) and isinstance(pts[1].get("time"), str):
                t0_ms = _drawing_time_ms(pts[0]["time"])
                t1_ms = _drawing_time_ms(pts[1]["time"])
                if pts[1]["time"] and t0_ms is not None and t1_ms is not None and t1_ms > t0_ms:
                    right_t = pts[1]["time"]
            if not right_t:
                if isinstance(p0.get("time"), str):
                    right_t = _shift_iso_date(p0["time"], fallback_days) if p0["time"] else ""
                elif isinstance(p0.get("time"), (int, float)):
                    base_ms = int(float(p0["time"]))
                    if abs(base_ms) < 1e11:
                        base_ms *= 1000
                    right_t = _normalize_drawing_time_value(base_ms + fallback_days * 86400 * 1000, allow_empty=True) or ""

            # Compute accurate profitLevel & stopLevel from targetPrice / stopPrice
            tgt_raw = item.get("targetPrice")
            stp_raw = item.get("stopPrice")
            profit_lv = None
            stop_lv = None
            try:
                if tgt_raw is not None:
                    tp = float(tgt_raw)
                    diff = (tp - entry_p) if is_long else (entry_p - tp)
                    if diff > 0:
                        profit_lv = round(diff, 4)
            except (TypeError, ValueError):
                pass
            try:
                if stp_raw is not None:
                    sp = float(stp_raw)
                    diff = (entry_p - sp) if is_long else (sp - entry_p)
                    if diff > 0:
                        stop_lv = round(diff, 4)
            except (TypeError, ValueError):
                pass
            if profit_lv is None and len(pts) >= 2:
                alt = abs(pts[1]["price"] - entry_p)
                if alt > 0:
                    profit_lv = round(alt, 4)
            if profit_lv is None:
                profit_lv = round(max(entry_p * 0.04, 0.01), 4)
            if stop_lv is None:
                stop_lv = round(max(profit_lv * 0.5, 0.01), 4)

            pos_prices.extend([
                entry_p,
                entry_p + profit_lv if is_long else entry_p - profit_lv,
                entry_p - stop_lv if is_long else entry_p + stop_lv,
            ])

            pts = [{"time": p0["time"], "price": entry_p}, {"time": right_t, "price": entry_p}]
            style = {
                "color": "#787b86",
                "width": 1,
                "lineStyle": "solid",
                "fontSize": 11,
                "textColor": "#ffffff",
                "targetColor": "#089981",
                "targetTransparency": 78,
                "stopColor": "#f23645",
                "stopTransparency": 78,
                "profitLevel": profit_lv,
                "stopLevel": stop_lv,
                "showPriceLabels": True,
            }
        elif kind in ("horizontal-line", "horizontal-ray"):
            horz_count += 1
            style["horzLabelsAlign"] = "left"
            style["vertLabelsAlign"] = "top"
        elif kind in ("rectangle", "parallel-channel"):
            style["fillBackground"] = True
            style["backgroundColor"] = color
            style["transparency"] = 86

        drw: dict = {
            "id": f"ai_{base_ts:x}_{len(out)}_{uuid.uuid4().hex[:6]}",
            "kind": kind,
            "points": pts,
            "style": style,
            "owner": "ai",
            "updated_at": int(time.time() * 1000),
        }
        if any(isinstance(p, dict) and p.get("projected") for p in pts) or item_projected:
            drw["projected"] = True
        txt = _clean_short_label(item.get("text") or "")
        if txt and kind not in ("long-position", "short-position"):
            drw["text"] = txt
            style["text"] = txt
            style["textColor"] = color
        out.append(drw)
    return out, errs


def _fmt_drawing_time(t_raw) -> str:
    """Normalize lightweight-charts time (ISO string / Unix seconds / BusinessDay dict) to readable ISO string."""
    import datetime as _dt
    if isinstance(t_raw, (int, float)) and not isinstance(t_raw, bool):
        try:
            ts = float(t_raw)
            if abs(ts) > 1e11:
                ts /= 1000.0
            dt = _dt.datetime.fromtimestamp(ts, tz=_dt.timezone.utc)
            if dt.hour == 0 and dt.minute == 0 and dt.second == 0:
                return dt.strftime("%Y-%m-%d")
            return dt.strftime("%Y-%m-%d %H:%M:%S") if dt.second else dt.strftime("%Y-%m-%d %H:%M")
        except Exception:
            return str(t_raw)
    if isinstance(t_raw, dict) and {"year", "month", "day"} <= set(t_raw.keys()):
        try:
            base = f"{int(t_raw['year']):04d}-{int(t_raw['month']):02d}-{int(t_raw['day']):02d}"
            if any(k in t_raw for k in ("hour", "minute", "second")):
                return f"{base} {int(t_raw.get('hour') or 0):02d}:{int(t_raw.get('minute') or 0):02d}:{int(t_raw.get('second') or 0):02d}"
            return base
        except Exception:
            pass
    return str(t_raw or "").strip()[:19]


def _fmt_num(val: float, digits: int = 4) -> float:
    return round(float(val), digits)


def _format_drawing_for_ai(d: dict) -> dict:
    """Enrich a stored drawing with exact semantic price levels, percentages, and dates for AI reading.

    Strips noisy/uneditable lightweight-charts-drawing factory defaults (such as accountSize/riskPercent/leverage)
    so the model reads exact user-drawn price levels without ambiguity or false risk-parameter assumptions.
    """
    if not isinstance(d, dict):
        return {}
    kind = str(d.get("kind") or "").strip().lower()
    style = d.get("style") if isinstance(d.get("style"), dict) else {}
    owner = "ai" if str(d.get("owner") or "").strip().lower() == "ai" else "user"
    label = str(d.get("text") or style.get("text") or "").strip()

    pts: list[dict] = []
    for p in (d.get("points") or []):
        if not isinstance(p, dict):
            continue
        t_str = _fmt_drawing_time(p.get("time"))
        try:
            pr = _fmt_num(float(p.get("price")), 4)
        except (TypeError, ValueError):
            pr = None
        if pr is not None:
            pts.append({"time": t_str, "price": pr})

    out: dict = {
        "id": str(d.get("id") or ""),
        "kind": kind,
        "owner": owner,
        "source": "AI绘制" if owner == "ai" else "用户手绘",
        "points": pts,
    }
    if label:
        out["label"] = label

    if kind in ("long-position", "short-position") and pts:
        is_long = (kind == "long-position")
        entry_p = float(pts[0]["price"])
        p1_p = float(pts[1]["price"]) if len(pts) >= 2 else entry_p
        fallback_diff = abs(p1_p - entry_p)

        def _opt_pos(val) -> float | None:
            try:
                f = float(val)
                return f if f > 0 else None
            except (TypeError, ValueError):
                return None

        # In lightweight-charts-drawing, style.profitLevel and style.stopLevel are ALWAYS absolute price offsets
        # (in the same price unit as points[0].price), NOT percentages:
        #   long-position:  targetPrice = entry + profitLevel, stopPrice = entry - stopLevel
        #   short-position: targetPrice = entry - profitLevel, stopPrice = entry + stopLevel
        profit_off = _opt_pos(style.get("profitLevel"))
        if profit_off is None and fallback_diff > 0:
            profit_off = fallback_diff
        stop_off = _opt_pos(style.get("stopLevel"))
        if stop_off is None and fallback_diff > 0:
            stop_off = fallback_diff

        target_p = (entry_p + profit_off) if (profit_off is not None and is_long) else (
            (entry_p - profit_off) if profit_off is not None else None
        )
        stop_p = (entry_p - stop_off) if (stop_off is not None and is_long) else (
            (entry_p + stop_off) if stop_off is not None else None
        )
        denom = abs(entry_p) if abs(entry_p) > 1e-9 else None
        target_pct = round((profit_off / denom) * 100.0, 3) if (profit_off is not None and denom) else None
        stop_pct = round((stop_off / denom) * 100.0, 3) if (stop_off is not None and denom) else None
        rr = round(profit_off / stop_off, 2) if (profit_off is not None and stop_off is not None and stop_off > 1e-9) else None

        start_date = pts[0]["time"]
        end_date = pts[1]["time"] if len(pts) >= 2 else ""
        hold_days = _days_between(start_date, end_date) if (len(start_date) >= 10 and len(end_date) >= 10) else None

        out["direction"] = "做多" if is_long else "做空"
        out["entryPrice"] = _fmt_num(entry_p, 4)
        if target_p is not None:
            out["targetPrice"] = _fmt_num(target_p, 4)
            out["profitOffset"] = _fmt_num(profit_off, 4)
        if stop_p is not None:
            out["stopPrice"] = _fmt_num(stop_p, 4)
            out["stopOffset"] = _fmt_num(stop_off, 4)
        if target_pct is not None:
            out["targetGainPct"] = target_pct
        if stop_pct is not None:
            out["stopLossPct"] = stop_pct
        if rr is not None:
            out["riskRewardRatio"] = rr
        out["startDate"] = start_date
        if end_date:
            out["endDate"] = end_date
        if hold_days is not None and hold_days >= 0:
            out["holdDays"] = hold_days

        parts = [f"{out['direction']} | 入场 {out['entryPrice']}"]
        if target_p is not None:
            pct_s = f"+{target_pct:.2f}%" if target_pct is not None else ""
            parts.append(f"止盈 {out['targetPrice']} ({pct_s}, 价差 {out['profitOffset']})")
        if stop_p is not None:
            pct_s = f"-{stop_pct:.2f}%" if stop_pct is not None else ""
            parts.append(f"止损 {out['stopPrice']} ({pct_s}, 价差 {out['stopOffset']})")
        if rr is not None:
            parts.append(f"盈亏比 {rr}:1")
        if end_date:
            hd_s = f" ({hold_days}天)" if (hold_days is not None and hold_days >= 0) else ""
            parts.append(f"时间 {start_date} → {end_date}{hd_s}")
        out["summary"] = " | ".join(parts)

    elif kind in ("horizontal-line", "horizontal-ray") and pts:
        pr = pts[0]["price"]
        out["price"] = pr
        out["date"] = pts[0]["time"]
        out["summary"] = f"水平位 {pr}" + (f" ({label})" if label else "")

    elif kind == "rectangle" and len(pts) >= 2:
        p0, p1 = float(pts[0]["price"]), float(pts[1]["price"])
        top_p, bot_p = max(p0, p1), min(p0, p1)
        mid_p = (top_p + bot_p) / 2.0
        rng_pct = round(((top_p - bot_p) / abs(bot_p)) * 100.0, 2) if abs(bot_p) > 1e-9 else None
        out["topPrice"] = _fmt_num(top_p, 4)
        out["bottomPrice"] = _fmt_num(bot_p, 4)
        out["midPrice"] = _fmt_num(mid_p, 4)
        if rng_pct is not None:
            out["rangePct"] = rng_pct
        out["startDate"] = pts[0]["time"]
        out["endDate"] = pts[1]["time"]
        out["summary"] = f"矩形区间 {out['bottomPrice']} ~ {out['topPrice']} (中轴 {out['midPrice']}" + (
            f", 振幅 {rng_pct:.2f}%)" if rng_pct is not None else ")"
        ) + (f" [{label}]" if label else "")

    elif kind == "fib-retracement" and len(pts) >= 2:
        p0, p1 = float(pts[0]["price"]), float(pts[1]["price"])
        reverse = bool(style.get("reverse"))
        base = p0 if reverse else p1
        end = p1 if reverse else p0
        raw_levels = style.get("levels")
        coeffs: list[float] = []
        if isinstance(raw_levels, list) and raw_levels:
            for lv in raw_levels:
                if isinstance(lv, dict) and lv.get("visible", True):
                    try:
                        coeffs.append(float(lv["coeff"]))
                    except (KeyError, TypeError, ValueError):
                        pass
        if not coeffs:
            coeffs = [0.0, 0.236, 0.382, 0.5, 0.618, 0.786, 1.0]
        fib_map = {str(round(c, 3)).rstrip("0").rstrip(".") or "0": _fmt_num(base + c * (end - base), 4) for c in coeffs}
        out["highPrice"] = _fmt_num(max(p0, p1), 4)
        out["lowPrice"] = _fmt_num(min(p0, p1), 4)
        out["fibLevels"] = fib_map
        out["summary"] = f"斐波那契回撤 {pts[0]['time']}@{pts[0]['price']} → {pts[1]['time']}@{pts[1]['price']} (0.382={fib_map.get('0.382')}, 0.5={fib_map.get('0.5')}, 0.618={fib_map.get('0.618')})"

    elif kind in ("trend-line", "ray", "extended-line", "arrow", "price-range") and len(pts) >= 2:
        p0, p1 = float(pts[0]["price"]), float(pts[1]["price"])
        diff = p1 - p0
        pct = round((diff / abs(p0)) * 100.0, 2) if abs(p0) > 1e-9 else None
        out["start"] = pts[0]
        out["end"] = pts[1]
        out["priceDiff"] = _fmt_num(diff, 4)
        if pct is not None:
            out["pctChange"] = pct
        kind_cn = {
            "trend-line": "趋势线",
            "ray": "射线",
            "extended-line": "延长线",
            "arrow": "箭头线",
            "price-range": "价格测距",
        }.get(kind, kind)
        pct_s = f" ({pct:+.2f}%)" if pct is not None else ""
        out["summary"] = f"{kind_cn} {pts[0]['time']}@{pts[0]['price']} → {pts[1]['time']}@{pts[1]['price']} (价差 {out['priceDiff']:+g}{pct_s})" + (f" [{label}]" if label else "")

    elif kind == "parallel-channel" and len(pts) >= 3:
        out["baseStart"] = pts[0]
        out["baseEnd"] = pts[1]
        out["channelPoint"] = pts[2]
        out["summary"] = f"平行通道 基准线 {pts[0]['time']}@{pts[0]['price']}→{pts[1]['time']}@{pts[1]['price']}，平行边锚点 {pts[2]['time']}@{pts[2]['price']}" + (f" [{label}]" if label else "")

    elif pts:
        pt_desc = " → ".join(f"{p['time']}@{p['price']}" for p in pts[:4])
        out["summary"] = f"{kind} {pt_desc}" + (f" ({label})" if label else "")

    return out


def _load_anchor_bars(market_mgr, secid: str, interval: str) -> tuple[list[dict], str]:
    if market_mgr is None or not hasattr(market_mgr, "kline"):
        return [], ""
    try:
        kl = market_mgr.kline(secid, interval=interval, limit=1200, include_news=False, force=False)
    except Exception:
        return [], ""
    if not isinstance(kl, dict) or not kl.get("ok"):
        return [], ""
    return list(kl.get("bars") or []), str(kl.get("name") or "")


def _validate_drawing_anchors(drw: dict, bars: list[dict], interval: str = "1d") -> tuple[bool, list[str], dict]:
    """Validate anchored dates/timestamps and prices against retrieved bars.

    Supports date anchors for 1d/1w/1M and full timestamps for intraday intervals;
    projected prices must be explicitly marked.
    """
    kind = str(drw.get("kind") or "").strip().lower()
    pts = drw.get("points") if isinstance(drw.get("points"), list) else []
    if not bars:
        return False, ["无可用K线数据，无法校验画线锚点"], {}
    by_date: dict[str, dict] = {}
    by_time: dict[str, dict] = {}
    has_intraday_bars = False
    for b in bars:
        raw_t = b.get("time")
        t_norm = _normalize_drawing_time_value(raw_t, allow_empty=True) or _fmt_drawing_time(raw_t)
        if not t_norm:
            continue
        if len(t_norm) > 10:
            has_intraday_bars = True
        t_date = t_norm[:10]
        try:
            low = float(b.get("low"))
            high = float(b.get("high"))
        except (TypeError, ValueError):
            continue
        cur = by_date.get(t_date)
        if cur is None:
            by_date[t_date] = {"time": t_norm, "low": low, "high": high}
        else:
            cur["low"] = min(cur["low"], low)
            cur["high"] = max(cur["high"], high)
        by_time[t_norm] = {"time": t_norm, "low": low, "high": high}
    dates = sorted(by_date.keys())
    if not dates:
        return False, ["无可用K线数据，无法校验画线锚点"], {}
    first_d, last_d = dates[0], dates[-1]
    all_low = min(v["low"] for v in by_date.values())
    all_high = max(v["high"] for v in by_date.values())
    errors: list[str] = []
    anchors: list[dict] = []

    def _check_point(pt: dict, idx: int, allow_missing_date: bool = False) -> None:
        try:
            price = round(float(pt.get("price")), 4)
        except (TypeError, ValueError):
            errors.append(f"锚点#{idx + 1} 价格无效")
            return
        projected = bool(pt.get("projected"))
        t_raw = pt.get("time")
        t_str = "" if t_raw in (None, "") else _normalize_drawing_time_value(t_raw, allow_empty=False)
        if t_str is None:
            errors.append(f"锚点#{idx + 1} 时间格式无效（需 YYYY-MM-DD 或 YYYY-MM-DD HH:MM:SS）: {t_raw}")
            return
        if not t_str:
            if not allow_missing_date:
                errors.append(f"锚点#{idx + 1} 缺少日期 time(YYYY-MM-DD)")
                return
            in_range = all_low - 1e-4 <= price <= all_high + 1e-4
            if not in_range and not projected:
                errors.append(
                    f"锚点#{idx + 1}（无日期横线）价格 {price} 超出数据区间 [{round(all_low, 4)}, {round(all_high, 4)}]；"
                    "如为投影价请在 points 中显式标注 projected=true"
                )
                return
            anchors.append({
                "index": idx + 1, "date": "", "time": "", "price": price,
                "bar_low": round(all_low, 4), "bar_high": round(all_high, 4),
                "price_position": "projected" if projected else "within_period", "projected": projected, "valid": True,
            })
            return
        t_date = t_str[:10]
        if t_date < first_d or t_date > last_d:
            errors.append(f"锚点#{idx + 1} 日期 {t_date} 不在数据范围 {first_d}~{last_d} 内")
            return
        has_clock = len(t_str) > 10
        bar = None
        if has_clock and has_intraday_bars:
            bar = by_time.get(t_str)
            if bar is None:
                errors.append(f"锚点#{idx + 1} 时间 {t_str} 无对应K线（请使用当前 {interval} 周期返回的K线时间）")
                return
        else:
            day = by_date.get(t_date)
            if day is None:
                errors.append(f"锚点#{idx + 1} 日期 {t_date} 无对应K线（非交易日或数据缺口）")
                return
            bar = {"time": t_str, "low": day["low"], "high": day["high"]}
        lo, hi = bar["low"], bar["high"]
        eps = max(1e-4, abs(price) * 1e-5)
        if not (lo - eps <= price <= hi + eps) and not projected:
            scope = "该K线" if (has_clock and has_intraday_bars) else "当日"
            errors.append(
                f"锚点#{idx + 1} {t_str} 价格 {price} 不在{scope}区间 [{round(lo, 4)}, {round(hi, 4)}] 内；"
                "若为投影价请在 points 中显式标注 projected=true"
            )
            return
        pos = "projected"
        if projected:
            pos = "projected"
        elif abs(price - hi) <= eps:
            pos = "high"
        elif abs(price - lo) <= eps:
            pos = "low"
        else:
            pos = "within"
        anchors.append({
            "index": idx + 1, "date": t_date, "time": t_str, "price": price,
            "bar_low": round(lo, 4), "bar_high": round(hi, 4),
            "price_position": pos, "projected": projected, "valid": True,
        })

    if kind in ("long-position", "short-position"):
        if pts:
            _check_point(pts[0], 0)
        if not errors:
            anchors.append({
                "role": "target_stop", "projected": True,
                "note": "仓位目标/止损价属于显式投影价，不要求落在入场当日波动区间内",
            })
    elif kind in ("horizontal-line", "horizontal-ray"):
        if pts:
            _check_point(pts[0], 0, allow_missing_date=True)
    else:
        for i, pt in enumerate(pts):
            if isinstance(pt, dict):
                _check_point(pt, i)
    info = {
        "ok": not errors,
        "data_range": {"first": first_d, "last": last_d, "bar_count": len(bars), "interval": interval, "intraday": has_intraday_bars},
        "anchors": anchors,
        "policy": "anchors must exist in data range; intraday anchors use exact bar timestamps (YYYY-MM-DD HH:MM:SS), daily/weekly/monthly use dates; prices must lie within the matching bar/day [low, high] unless points[].projected=true; horizontal-line may omit date",
    }
    return not errors, errors, info


def _stored_drawing_to_input(d: dict) -> dict:
    kind = str(d.get("kind") or "").strip().lower()
    style = d.get("style") if isinstance(d.get("style"), dict) else {}
    pts = [p for p in (d.get("points") or []) if isinstance(p, dict) and p.get("price") is not None]
    out_pts = []
    for p in pts:
        t_val = ""
        if p.get("time") not in (None, ""):
            t_norm = _normalize_drawing_time_value(p.get("time"), allow_empty=True)
            t_val = t_norm if t_norm is not None else _fmt_drawing_time(p.get("time"))
        item = {"time": t_val, "price": float(p.get("price"))}
        if p.get("projected"):
            item["projected"] = True
        out_pts.append(item)
    raw = {
        "kind": kind,
        "points": out_pts,
        "text": d.get("text") or style.get("text") or "",
        "color": style.get("lineColor") or style.get("color") or "",
        "lineStyle": style.get("lineStyle") or "solid",
        "width": style.get("width") or 1.5,
    }
    if style.get("extendRight") is True:
        raw["extendRight"] = True
    if style.get("extendLeft") is True:
        raw["extendLeft"] = True
    if kind in ("long-position", "short-position") and pts:
        entry = float(pts[0]["price"])
        is_long = kind == "long-position"
        try:
            profit = float(style.get("profitLevel") or 0)
        except (TypeError, ValueError):
            profit = 0.0
        try:
            stop = float(style.get("stopLevel") or 0)
        except (TypeError, ValueError):
            stop = 0.0
        if profit > 0:
            raw["targetPrice"] = round(entry + profit if is_long else entry - profit, 4)
        if stop > 0:
            raw["stopPrice"] = round(entry - stop if is_long else entry + stop, 4)
    if d.get("projected"):
        raw["projected"] = True
    return raw


def run_kline_draw(args: dict, market_mgr) -> tuple[str, bool, str, dict | None]:
    if market_mgr is None or getattr(market_mgr, "store", None) is None:
        return "行情存储未初始化，无法保存 K 线画线。", False, "未就绪", None
    secid = str(args.get("secid") or "").strip()
    if not secid:
        return "kline_draw 必须提供有效的 secid（如 1.600519、105.NVDA）。", False, "缺 secid", None
    interval = str(args.get("interval") or "1d").strip() or "1d"
    if interval not in ("5m", "15m", "30m", "60m", "1d", "1w", "1M"):
        interval = "1d"
    act = str(args.get("action") or "replace").strip().lower()
    store = market_mgr.store

    if act == "list":
        cur = store.get_drawings(secid, interval=interval)
        enriched = [_format_drawing_for_ai(d) for d in cur if isinstance(d, dict)]
        user_cnt = sum(1 for d in enriched if d.get("owner") == "user")
        ai_cnt = sum(1 for d in enriched if d.get("owner") == "ai")
        payload_out: dict = {
            "ok": True,
            "secid": secid,
            "interval": interval,
            "scope": "symbol",
            "count": len(enriched),
            "userCount": user_cnt,
            "aiCount": ai_cnt,
            "drawings": enriched,
        }
        return (
            json.dumps(payload_out, ensure_ascii=False),
            True,
            f"{len(enriched)} 条画线",
            None,
        )

    if act == "clear":
        clear_all = bool(args.get("clear_all"))
        saved = store.clear_drawings(secid, interval=interval, owner=("" if clear_all else "ai"))
        scope = "全部" if clear_all else "AI"
        return (
            f"已清除 {secid} ({interval}) 上的{scope}画线，当前剩余 {len(saved)} 条。",
            True,
            f"已清除({len(saved)}剩)",
            {"secid": secid, "interval": interval, "drawings": saved},
        )

    existing = store.get_drawings(secid, interval=interval)

    if act == "update":
        upd_id = str(args.get("id") or "").strip()
        if not upd_id:
            return "kline_draw(action=update) 必须提供要修改的画线 id。", False, "缺 id", None
        idx = next((i for i, d in enumerate(existing) if isinstance(d, dict) and str(d.get("id") or "") == upd_id), -1)
        if idx < 0:
            ids = [str(d.get("id")) for d in existing if isinstance(d, dict) and d.get("id")]
            return f"未找到画线 id={upd_id}；当前可用 id: {', '.join(ids) or '无'}", False, "id 不存在", None
        base_raw = _stored_drawing_to_input(existing[idx])
        patch = args.get("patch") if isinstance(args.get("patch"), dict) else (args.get("drawing") if isinstance(args.get("drawing"), dict) else {})
        if patch:
            base_raw.update(patch)
        for key in ("kind", "points", "targetPrice", "stopPrice", "holdDays", "text", "color", "lineStyle", "width", "extendRight", "extendLeft", "projected"):
            if key in args and args.get(key) is not None:
                base_raw[key] = args.get(key)
        new_items, errs = _normalize_ai_drawings([base_raw], interval=interval)
        if not new_items:
            return "画线更新参数校验失败：" + "；".join(errs[:4]), False, "参数无效", None
        bars_v, _kl_name = _load_anchor_bars(market_mgr, secid, interval)
        ok_v, v_errs, v_info = _validate_drawing_anchors(new_items[0], bars_v, interval=interval)
        if not ok_v:
            return "锚点校验失败（未保存任何修改）：" + "；".join(v_errs[:4]), False, "锚点无效", None
        upd = new_items[0]
        upd["id"] = upd_id
        upd["owner"] = existing[idx].get("owner") or "ai"
        upd["validation"] = v_info
        updated_list = list(existing)
        updated_list[idx] = upd
        saved = store.save_drawings(secid, updated_list, interval=interval)
        msg = (
            f"已单条更新 {secid} ({interval}) 画线 {upd_id}（其余 {len(saved) - 1} 条保持不变，当前共 {len(saved)} 条），"
            f"锚点校验通过并已同步至前端图表。"
        )
        return msg, True, f"已更新 {upd_id}", {
            "secid": secid, "interval": interval, "updatedId": upd_id,
            "drawing": _format_drawing_for_ai(upd), "validation": v_info, "drawings": saved,
        }

    raw_drawings = args.get("drawings")
    if not isinstance(raw_drawings, list) or not raw_drawings:
        return f"kline_draw(action={act}) 需要非空的 drawings 数组。", False, "缺 drawings", None

    new_items, errs = _normalize_ai_drawings(raw_drawings, interval=interval)
    if not new_items:
        return "画线参数校验失败：" + "；".join(errs[:4]), False, "参数无效", None

    bars_v, _kl_name = _load_anchor_bars(market_mgr, secid, interval)
    validation_summaries: list[dict] = []
    validation_errors: list[str] = []
    for i_d, item_d in enumerate(new_items):
        ok_v, v_errs, v_info = _validate_drawing_anchors(item_d, bars_v, interval=interval)
        if not ok_v:
            validation_errors.extend([f"#{i_d + 1}({item_d.get('kind')}): {e}" for e in v_errs])
        else:
            item_d["validation"] = v_info
            validation_summaries.append(v_info)
    if validation_errors:
        return "锚点校验失败（未保存任何画线）：" + "；".join(validation_errors[:5]), False, "锚点无效", None

    user_kept = [d for d in existing if str(d.get("owner") or "") != "ai"]
    ai_existing = [d for d in existing if str(d.get("owner") or "") == "ai"]
    if act == "add":
        ai_merged = (ai_existing + new_items)[-4:]
    else:
        ai_merged = new_items
    merged = user_kept + ai_merged

    saved = store.save_drawings(secid, merged, interval=interval)
    warn_str = ("；提示：" + "；".join(errs[:2])) if errs else ""
    msg = (
        f"已在 {secid} ({interval}) K 线图上{'追加' if act == 'add' else '更新'} {len(new_items)} 条 AI 画线"
        f"（当前图上共 {len(saved)} 条，锚点校验通过，已实时同步至前端图表；使用 chart_control(state) 复核 rendered 回执）{warn_str}。"
        "详细交易理由与操作计划请在对话正文中阐述。"
    )
    return msg, True, f"已绘 {len(new_items)} 条", {
        "secid": secid, "interval": interval, "drawings": saved,
        "validation": validation_summaries,
    }
