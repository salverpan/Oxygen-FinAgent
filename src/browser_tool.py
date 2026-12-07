from __future__ import annotations

import json
import threading
import urllib.error
import urllib.request

_lock = threading.Lock()
_ctl_url = ""
_ctl_token = ""

_DIRECT_OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}))

_COMMON_BROWSER_RULES = (
    "- 元素交互一律用快照中的 `ref`（如 `e12`）或 `selector`，勿传坐标 `x,y`；`open/click/fill/type/select/press/scroll` 会自动附带新快照，无需每次重调 `snapshot`。"
    "大页面找按钮/输入框优先 `find(text/regex)`，读长正文用 `read`，看验证码/纯图用 `screenshot`。\n"
    "- 遇验证码/滑块/扫码/登录/支付等需人工操作时立即调 `wait_for_human(reason=...)`；若用户主动关闭窗口则勿强弹，改走替代方案。\n"
    "- 任务结束不再需要的标签立即 `close_tab(tab_id=...)` 关闭，不要误关用户原有无关标签。"
)

PROMPT_WITH_WEB_SEARCH = (
    "\n12. 仅在需操作网页、使用已登录态、动态渲染、查看截图或用户围绕前台页面提问时调 `browser`；"
    "普通联网搜索/读公开正文一律优先用联网搜索，勿用 `browser` 打开搜索引擎。\n"
    + _COMMON_BROWSER_RULES
)

PROMPT = (
    "\n11. 需浏览网页、操作已登录站点或读取实时页面状态时调 `browser`（与用户共享持久化内置 Chromium）。\n"
    + _COMMON_BROWSER_RULES
)

_COMMON_BROWSER_RULES_EN = (
    "- Always interact via snapshot `ref` (e.g. `e12`) or CSS `selector`, never raw `x,y` coordinates; `open/click/fill/type/select/press/scroll` automatically return an updated snapshot. "
    "Use `find(text/regex)` to locate controls on large pages, `read` for long articles, and `screenshot` for visual checks.\n"
    "- If a CAPTCHA, login, QR scan, or payment requires human action, immediately call `wait_for_human(reason=...)`; if the user dismissed the panel, do not force-reopen it.\n"
    "- Close temporary tabs via `close_tab(tab_id=...)` once finished; never close the user's unrelated tabs."
)

PROMPT_WITH_WEB_SEARCH_EN = (
    "\n12. Use `browser` only when you must interact with a web app, use logged-in sessions, inspect dynamic rendering/screenshots, or work on the user's foreground page; "
    "for ordinary public web search/reading, prefer web search tools.\n"
    + _COMMON_BROWSER_RULES_EN
)

PROMPT_EN = (
    "\n11. Use `browser` (shared persistent Chromium) when browsing web pages, interacting with logged-in sites, or inspecting live page state.\n"
    + _COMMON_BROWSER_RULES_EN
)

TOOL = {
    "type": "function",
    "function": {
        "name": "browser",
        "description": (
            "控制内置持久化 Chromium（共享登录态与虚拟鼠标）。"
            "常用动作：open/tabs/switch_tab/close_tab、snapshot/find(大页面首选)/read/screenshot、"
            "click/fill/type/select/press/hover/scroll/wait、wait_for_human(验证码/登录)、"
            "eval/console/network/cookies/storage/downloads/cdp。"
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "action": {
                    "type": "string",
                    "enum": [
                        "status", "tabs", "open", "switch_tab", "close_tab",
                        "back", "forward", "reload", "snapshot", "find", "read",
                        "click", "hover", "fill", "type", "select", "press",
                        "scroll", "wait", "wait_for_human", "screenshot", "eval",
                        "console", "network", "cookies", "storage", "downloads", "cdp",
                    ],
                },
                "reason": {"type": "string", "description": "wait_for_human 人工操作提示"},
                "url": {"type": "string", "description": "open/cookies 用网址或搜索词"},
                "new_tab": {"type": "boolean"},
                "tab_id": {"type": "string", "description": "标签页 ID（如 t1），默认当前页"},
                "ref": {"type": "string", "description": "snapshot 元素编号（如 e1）"},
                "selector": {"type": "string", "description": "CSS 选择器"},
                "text": {"type": "string", "description": "find/click/wait 文本匹配"},
                "regex": {"type": "string", "description": "find 正则（如 /error/i）"},
                "max_results": {"type": "number"},
                "value": {"type": "string", "description": "fill/type/select/storage 值"},
                "label": {"type": "string", "description": "select 显示文本"},
                "clear": {"type": "boolean"},
                "press_enter": {"type": "boolean"},
                "key": {"type": "string", "description": "press 按键（如 Enter、Control+a）"},
                "x": {"type": "number"},
                "y": {"type": "number"},
                "button": {"type": "string", "enum": ["left", "right", "middle"]},
                "double": {"type": "boolean"},
                "direction": {"type": "string", "enum": ["down", "up", "top", "bottom"]},
                "amount": {"type": "number", "description": "滚动像素，默认 650"},
                "format": {"type": "string", "enum": ["text", "html"]},
                "max_chars": {"type": "number"},
                "full_page": {"type": "boolean"},
                "ms": {"type": "number"},
                "timeout_ms": {"type": "number"},
                "expression": {"type": "string", "description": "eval JS 表达式"},
                "url_filter": {"type": "string", "description": "network URL 子串过滤"},
                "request_id": {"type": "string", "description": "network 响应体 requestId"},
                "op": {"type": "string", "enum": ["get", "set", "remove", "clear"]},
                "domain": {"type": "string"},
                "cookie": {"type": "object"},
                "kind": {"type": "string", "enum": ["local", "session"]},
                "key_name": {"type": "string"},
                "method": {"type": "string", "description": "cdp 命令名"},
                "params": {"type": "object", "description": "cdp 参数"},
            },
            "required": ["action"],
        },
    },
}


def prompt_for(web_search_on: bool = False, lang: str = "zh") -> str:
    if str(lang or "").lower().startswith("en"):
        return PROMPT_WITH_WEB_SEARCH_EN if web_search_on else PROMPT_EN
    return PROMPT_WITH_WEB_SEARCH if web_search_on else PROMPT


def tool_for(web_search_on: bool = False) -> dict:
    if not web_search_on:
        return TOOL
    spec = json.loads(json.dumps(TOOL, ensure_ascii=False))
    fn = spec["function"]
    fn["description"] = (
        "控制内置持久化 Chromium（仅用于网页交互、登录态、动态页或截图；普通搜索/查公开正文请走联网搜索）。"
        "常用动作：open/tabs/switch_tab/close_tab、snapshot/find(大页面首选)/read/screenshot、"
        "click/fill/type/select/press/hover/scroll/wait、wait_for_human(验证码/登录)、"
        "eval/console/network/cookies/storage/downloads/cdp。"
    )
    fn["parameters"]["properties"]["url"]["description"] = "完整网页 URL（勿传搜索词代替联网搜索）"
    return spec


def enabled(cfg) -> bool:
    data = getattr(cfg, "data", None) or {}
    return bool(data.get("browser", True))


def register_bridge(ctl_url: str, token: str) -> None:
    global _ctl_url, _ctl_token
    with _lock:
        _ctl_url = (ctl_url or "").strip().rstrip("/")
        _ctl_token = (token or "").strip()


def bridge_ready() -> bool:
    with _lock:
        return bool(_ctl_url and _ctl_token)


def call_bridge(payload: dict, timeout: float = 35.0) -> dict:
    with _lock:
        url = _ctl_url
        token = _ctl_token
    if not url or not token:
        return {
            "ok": False,
            "error": "内置浏览器未就绪（请使用 O2 桌面端启动窗口以加载内置 Chromium 视图）",
        }
    body = json.dumps(payload or {}, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        url + "/action",
        data=body,
        headers={
            "Content-Type": "application/json; charset=utf-8",
            "x-o2-token": token,
        },
        method="POST",
    )
    try:
        with _DIRECT_OPENER.open(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", "replace")
            return json.loads(raw) if raw else {"ok": False, "error": "empty bridge response"}
    except urllib.error.HTTPError as e:
        detail = e.read(1000).decode("utf-8", "replace")
        return {"ok": False, "error": f"browser bridge HTTP {e.code}: {detail}"}
    except Exception as e:
        return {"ok": False, "error": f"内置浏览器连接失败: {e}"}


def notify_session_start() -> dict | None:
    if not bridge_ready():
        return None
    try:
        res = call_bridge({"action": "co_panel", "sessionStart": True}, timeout=2.5)
        return res if isinstance(res, dict) and res.get("ok") else None
    except Exception:
        return None


def resolve_foreground_state(client_ctx: dict | None = None, bridge_state: dict | None = None) -> dict | None:
    c = client_ctx if isinstance(client_ctx, dict) else {}
    b = bridge_state if isinstance(bridge_state, dict) else {}
    co = b.get("coPanel") if isinstance(b.get("coPanel"), dict) else {}
    vp = b.get("viewport") if isinstance(b.get("viewport"), dict) else {}

    if "foreground" in c:
        foreground = bool(c.get("foreground"))
    else:
        foreground = bool(b.get("foreground") or co.get("open") or vp.get("visible"))
    if not foreground:
        return None

    mode = str(c.get("mode") or "").strip()
    if not mode:
        if co.get("open") or vp.get("inline"):
            mode = "co_panel"
        elif vp.get("visible"):
            mode = "tab"
        else:
            mode = "foreground"

    open_source = str(c.get("open_source") or co.get("openSource") or "").strip()

    raw_tabs = b.get("tabs") if isinstance(b.get("tabs"), list) and b.get("tabs") else c.get("tabs")
    tabs: list[dict] = []
    if isinstance(raw_tabs, list):
        for item in raw_tabs[:12]:
            if not isinstance(item, dict):
                continue
            tabs.append({
                "id": str(item.get("id") or "").strip(),
                "title": str(item.get("title") or "").strip(),
                "url": str(item.get("url") or "").strip(),
                "loading": bool(item.get("loading")),
                "active": bool(item.get("active")),
            })

    active_id = str(b.get("activeTabId") or "").strip()
    active_tab = None
    if active_id:
        for t in tabs:
            if t["id"] == active_id:
                active_tab = t
                break
    if active_tab is None:
        for t in tabs:
            if t.get("active"):
                active_tab = t
                break
    if active_tab is None and isinstance(c.get("active_tab"), dict):
        at = c["active_tab"]
        active_tab = {
            "id": str(at.get("id") or "").strip(),
            "title": str(at.get("title") or "").strip(),
            "url": str(at.get("url") or "").strip(),
            "loading": bool(at.get("loading")),
            "active": True,
        }
    if active_tab is None and tabs:
        active_tab = tabs[0]

    return {
        "foreground": True,
        "mode": mode,
        "open_source": open_source,
        "active_tab": active_tab,
        "tabs": tabs,
    }


def foreground_context_prompt(fg: dict | None) -> str:
    if not isinstance(fg, dict) or not fg.get("foreground"):
        return ""
    mode = fg.get("mode") or ""
    open_source = fg.get("open_source") or ""
    if mode == "tab":
        mode_desc = "用户当前正停留在内置浏览器工作台标签页"
    elif open_source == "user":
        mode_desc = "用户主动在对话界面上方展开了内置协同浏览器"
    else:
        mode_desc = "对话界面上方的内置协同浏览器当前处于展开显示状态"

    lines = [
        "",
        "【当前内置浏览器前台状态】",
        f"- 前台状态：{mode_desc}，用户正在直接查看内置浏览器画面。",
    ]
    active = fg.get("active_tab") if isinstance(fg.get("active_tab"), dict) else None
    if active:
        tid = active.get("id") or "当前标签"
        title = (active.get("title") or "未命名页面")[:120]
        url = (active.get("url") or "")[:300]
        loading = "（加载中）" if active.get("loading") else ""
        if url:
            lines.append(f"- 当前活动标签页：[{tid}] {title}{loading} — {url}")
        else:
            lines.append(f"- 当前活动标签页：[{tid}] {title}{loading}")

    tabs = fg.get("tabs") if isinstance(fg.get("tabs"), list) else []
    others = [
        t for t in tabs
        if isinstance(t, dict) and (not active or t.get("id") != active.get("id"))
    ]
    if others:
        brief = []
        for t in others[:6]:
            tid = t.get("id") or ""
            title = (t.get("title") or "未命名")[:40]
            url = (t.get("url") or "")[:90]
            tag = f"[{tid}] " if tid else ""
            brief.append(f"{tag}{title}" + (f" ({url})" if url else ""))
        extra = f" 等共 {len(tabs)} 个标签" if len(others) > 6 else ""
        lines.append("- 其他已打开标签页：" + "；".join(brief) + extra)

    lines.append(
        "- 处理原则：当用户提问涉及“这个页面 / 当前网页 / 这里 / 帮我看看 / 总结 / 提取 / 点击 / 填写 / 下载”等指代眼前内容，"
        "或问题明显与上述前台网页相关时，直接调用 browser（如 snapshot / read / find / screenshot）读取或操作当前活动标签页，"
        "不要让用户重复提供网址，也不要绕道用普通联网搜索去猜测当前页内容；若问题与当前网页无关，则按正常策略作答，"
        "且不要擅自覆盖或关闭用户主动留在前台的标签页（需另开网页时优先传 new_tab=true）。"
    )
    return "\n".join(lines)


def notify_session_end(used_browser: bool = False) -> None:
    if not bridge_ready():
        return
    try:
        call_bridge(
            {
                "action": "co_panel",
                "sessionEnd": True,
                "autoCloseDelayMs": 850 if used_browser else 0,
            },
            timeout=2.5,
        )
    except Exception:
        pass


def action_label(args: dict, lang: str = "zh") -> str:
    is_en = str(lang or "").lower().startswith("en")
    act = str((args or {}).get("action") or "status").strip()
    if is_en:
        names = {
            "status": "Browser Status",
            "tabs": "List Tabs",
            "open": "Open " + str(args.get("url") or ""),
            "switch_tab": "Switch Tab " + str(args.get("tab_id") or ""),
            "close_tab": "Close Tab " + str(args.get("tab_id") or ""),
            "back": "Back",
            "forward": "Forward",
            "reload": "Reload Page",
            "snapshot": "Page Snapshot",
            "find": "Find " + str(args.get("text") or args.get("query") or args.get("regex") or "element"),
            "read": "Read Page",
            "click": "Click " + str(args.get("ref") or args.get("text") or args.get("selector") or f"({args.get('x')},{args.get('y')})"),
            "hover": "Hover " + str(args.get("ref") or args.get("selector") or ""),
            "fill": "Fill " + str(args.get("ref") or args.get("selector") or ""),
            "type": "Type Text",
            "select": "Select Option",
            "press": "Press " + str(args.get("key") or "Enter"),
            "scroll": "Scroll Page",
            "wait": "Wait",
            "wait_for_human": "Wait for Human · " + str(args.get("reason") or "CAPTCHA / Login"),
            "screenshot": "Screenshot",
            "eval": "Run Script",
            "console": "Read Console",
            "network": "Read Network",
            "cookies": "Cookies",
            "storage": "Storage",
            "downloads": "Downloads",
            "cdp": "CDP " + str(args.get("method") or ""),
        }
        label = names.get(act, act).strip()
        return label[:80]
    names = {
        "status": "查看状态",
        "tabs": "标签页列表",
        "open": "打开 " + str(args.get("url") or ""),
        "switch_tab": "切换标签 " + str(args.get("tab_id") or ""),
        "close_tab": "关闭标签 " + str(args.get("tab_id") or ""),
        "back": "后退",
        "forward": "前进",
        "reload": "刷新页面",
        "snapshot": "获取页面快照",
        "find": "查找 " + str(args.get("text") or args.get("query") or args.get("regex") or "元素"),
        "read": "读取页面内容",
        "click": "点击 " + str(args.get("ref") or args.get("text") or args.get("selector") or f"({args.get('x')},{args.get('y')})"),
        "hover": "悬停 " + str(args.get("ref") or args.get("selector") or ""),
        "fill": "填写 " + str(args.get("ref") or args.get("selector") or ""),
        "type": "输入文本",
        "select": "选择下拉项",
        "press": "按键 " + str(args.get("key") or "Enter"),
        "scroll": "滚动页面",
        "wait": "等待页面",
        "wait_for_human": "等待人工操作 · " + str(args.get("reason") or "人机验证/登录"),
        "screenshot": "截取页面画面",
        "eval": "执行页面脚本",
        "console": "读取控制台",
        "network": "读取网络请求",
        "cookies": "访问 Cookie",
        "storage": "访问本地存储",
        "downloads": "查看下载记录",
        "cdp": "CDP " + str(args.get("method") or ""),
    }
    label = names.get(act, act).strip()
    return label[:80]


def _fmt_snapshot(snap: dict, tab: dict | None = None) -> str:
    t = tab or snap.get("tab") or {}
    tid = t.get("id") or ""
    title = snap.get("title") or t.get("title") or ""
    url = snap.get("url") or t.get("url") or ""
    head = f"[Tab {tid}] {title}\nURL: {url}"
    if "scrollY" in snap:
        head += (
            f"\nViewport: {snap.get('viewportWidth')}x{snap.get('viewportHeight')} | "
            f"ScrollY: {snap.get('scrollY')}/{snap.get('scrollHeight')}"
        )
    hv = snap.get("humanVerification")
    if isinstance(hv, dict) and hv.get("detected"):
        reason = hv.get("reason") or "检测到人机验证或登录拦截"
        head += (
            f"\n[检测到需要人工操作] {reason} —— "
            "若该验证或登录阻碍了后续获取目标内容，请调用 browser(action=\"wait_for_human\", reason=\"...\") 交由用户在上方浏览器窗口完成。"
        )
    yaml = str(snap.get("aria") or "").strip()
    if yaml:
        return head + "\n\n" + yaml
    els = snap.get("elements") or []
    lines = [head, f"\nInteractive Elements ({len(els)}):"]
    for el in els:
        tag = el.get("tag") or "el"
        if el.get("type"):
            tag += f"[{el['type']}]"
        elif el.get("role"):
            tag += f"[role={el['role']}]"
        txt = el.get("text") or ""
        val = f" value={el['value']!r}" if el.get("value") else ""
        href = f" -> {el['href']}" if el.get("href") else ""
        flags = ""
        if el.get("checked"):
            flags += " [checked]"
        if el.get("disabled"):
            flags += " [disabled]"
        lines.append(
            f"  [{el.get('ref')}] <{tag}>{flags} {txt!r}{val}{href} @({el.get('x')},{el.get('y')})"
        )
    excerpt = (snap.get("textExcerpt") or "").strip()
    if excerpt:
        lines.append("\nVisible Text Excerpt:\n" + excerpt)
    return "\n".join(lines)


def run_browser(args: dict) -> tuple[str, bool, dict | None]:
    payload = dict(args or {})
    if "key_name" in payload and "key" not in payload:
        payload["key"] = payload.pop("key_name")
    act = str(payload.get("action") or "status").strip()

    timeout_s = 35.0
    if act == "wait_for_human":
        ms = float(payload.get("timeout_ms") or 180000)
        timeout_s = max(40.0, min(310.0, ms / 1000.0 + 10.0))

    res = call_bridge(payload, timeout=timeout_s)
    if not res.get("ok"):
        return f"Error: {res.get('error') or '操作失败'}", False, None

    if act == "wait_for_human":
        status = str(res.get("humanStatus") or "auto_detected")
        snap = res.get("snapshot") if isinstance(res.get("snapshot"), dict) else {}
        snap_text = _fmt_snapshot(snap, res.get("tab")) if snap else ""
        if status == "user_closed":
            return (
                "[用户主动关闭了上方浏览器窗口，放弃了当前人工验证/登录操作。"
                "请尊重用户意愿（用户优先），不要再次强行弹出该验证页面，改用其他无需登录的公开渠道或直接基于现有信息回答。]",
                True,
                None,
            )
        if status == "timeout":
            return (
                "[等待用户操作超时，当前页面最新状态如下：]\n\n" + snap_text,
                True,
                None,
            )
        return (
            "[用户已在上方浏览器窗口完成操作，系统自动检测完成并继续下一步。当前页面最新快照如下：]\n\n" + snap_text,
            True,
            None,
        )

    if act == "screenshot":
        tab = res.get("tab") or {}
        path = res.get("path") or ""
        b64 = res.get("data") or ""
        mime = res.get("mime") or "image/jpeg"
        text = (
            f"[Tab {tab.get('id', '')}] {tab.get('title', '')}\n"
            f"URL: {tab.get('url', '')}\n"
            f"Screenshot saved: {path}"
        )
        img = {"name": "browser-screenshot.jpg", "mime": mime, "data": b64} if b64 else None
        return text, True, img

    if act == "snapshot":
        return _fmt_snapshot(res, res.get("tab")), True, None

    if act == "find":
        tab = res.get("tab") or {}
        tid = tab.get("id") or ""
        title = res.get("title") or tab.get("title") or ""
        url = res.get("url") or tab.get("url") or ""
        lines = [f"[Tab {tid}] {title}", f"URL: {url}"]
        hv = res.get("humanVerification")
        if isinstance(hv, dict) and hv.get("detected"):
            reason = hv.get("reason") or "检测到人机验证或登录拦截"
            lines.append(
                f"[检测到需要人工操作] {reason} —— "
                "若该验证阻碍后续操作，请调用 browser(action=\"wait_for_human\", reason=\"...\")"
            )
        lines.append("")
        lines.append(str(res.get("header") or "").strip() or "No matches.")
        snippets = str(res.get("snippets") or "").strip()
        if snippets:
            lines.append("")
            lines.append(snippets)
        lines.append("")
        lines.append("用片段中的 [ref=eN] 去 click/fill；这些 ref 只对这次 find 的当前页有效。")
        return "\n".join(lines), True, None

    if act == "read":
        tab = res.get("tab") or {}
        lines = [
            f"[Tab {tab.get('id', '')}] {res.get('title') or tab.get('title', '')}",
            f"URL: {res.get('url') or tab.get('url', '')}",
            "",
            res.get("content") or "(empty)",
        ]
        links = res.get("links") or []
        if links:
            lines.append("\nLinks:")
            for lk in links[:40]:
                lines.append(f"  - {lk.get('text')}: {lk.get('href')}")
        return "\n".join(lines), True, None

    nested = res.get("snapshot") if isinstance(res.get("snapshot"), dict) else None
    if nested:
        prefix = ""
        if act != "open":
            prefix = f"[{act} 完成。请用下面快照里的 ref 继续；不要使用更早的 ref。]\n\n"
        return prefix + _fmt_snapshot(nested, res.get("tab")), True, None

    slim = {k: v for k, v in res.items() if k not in ("data", "snapshot")}
    return json.dumps(slim, ensure_ascii=False, indent=2), True, None
