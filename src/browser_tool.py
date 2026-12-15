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
    "Interact via snapshot `ref` (e.g. `e12`) or CSS `selector`—never raw `x,y` "
    "(`open/click/fill/type/select/press/scroll` auto-return fresh snapshots); use `find`/`read`/`screenshot` as needed. "
    "Call `wait_for_human(reason=...)` immediately for CAPTCHA/login/QR/payment (never force-reopen if dismissed). "
    "Call `close_tab` on temporary tabs when finished without closing the user's tabs."
)

PROMPT_WITH_WEB_SEARCH = (
    "- **Built-in Browser (`browser`)**: Use only for web interaction, logged-in sessions, dynamic pages, "
    "screenshots, or the user's foreground tab (use web search for public lookup). " + _COMMON_BROWSER_RULES
)
PROMPT = (
    "- **Built-in Browser (`browser`)**: Use shared persistent Chromium for browsing, logged-in sites, "
    "or live page inspection. " + _COMMON_BROWSER_RULES
)
PROMPT_WITH_WEB_SEARCH_EN = PROMPT_WITH_WEB_SEARCH
PROMPT_EN = PROMPT

TOOL = {
    "type": "function",
    "function": {
        "name": "browser",
        "description": (
            "Control shared persistent built-in Chromium (tabs, snapshot/find/read/screenshot, "
            "click/fill/type/select/press/hover/scroll/wait, wait_for_human, eval/console/network/cookies/storage/downloads/cdp)."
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
                "reason": {"type": "string", "description": "Prompt shown for wait_for_human"},
                "url": {"type": "string", "description": "URL (or search query when web search is off) for open/cookies"},
                "new_tab": {"type": "boolean"},
                "tab_id": {"type": "string", "description": "Tab ID (e.g. t1); defaults to active tab"},
                "ref": {"type": "string", "description": "Snapshot element ref (e.g. e1)"},
                "selector": {"type": "string", "description": "CSS selector"},
                "text": {"type": "string", "description": "Text match for find/click/wait"},
                "regex": {"type": "string", "description": "Regex for find (e.g. /error/i)"},
                "max_results": {"type": "number"},
                "value": {"type": "string", "description": "Value for fill/type/select/storage"},
                "label": {"type": "string", "description": "Visible option text for select"},
                "clear": {"type": "boolean"},
                "press_enter": {"type": "boolean"},
                "key": {"type": "string", "description": "Key for press (e.g. Enter, Control+a)"},
                "x": {"type": "number"},
                "y": {"type": "number"},
                "button": {"type": "string", "enum": ["left", "right", "middle"]},
                "double": {"type": "boolean"},
                "direction": {"type": "string", "enum": ["down", "up", "top", "bottom"]},
                "amount": {"type": "number", "description": "Scroll pixels (default 650)"},
                "format": {"type": "string", "enum": ["text", "html"]},
                "max_chars": {"type": "number"},
                "full_page": {"type": "boolean"},
                "ms": {"type": "number"},
                "timeout_ms": {"type": "number"},
                "expression": {"type": "string", "description": "JS expression for eval"},
                "url_filter": {"type": "string", "description": "URL substring filter for network"},
                "request_id": {"type": "string", "description": "requestId to fetch network response body"},
                "op": {"type": "string", "enum": ["get", "set", "remove", "clear"]},
                "domain": {"type": "string"},
                "cookie": {"type": "object"},
                "kind": {"type": "string", "enum": ["local", "session"]},
                "key_name": {"type": "string"},
                "method": {"type": "string", "description": "CDP method name"},
                "params": {"type": "object", "description": "CDP params"},
            },
            "required": ["action"],
        },
    },
}


def prompt_for(web_search_on: bool = False, lang: str = "en") -> str:
    return PROMPT_WITH_WEB_SEARCH if web_search_on else PROMPT


def tool_for(web_search_on: bool = False) -> dict:
    if not web_search_on:
        return TOOL
    spec = json.loads(json.dumps(TOOL, ensure_ascii=False))
    spec["function"]["parameters"]["properties"]["url"]["description"] = "Full page URL (do not pass search queries)"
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
        mode_desc = "Browser workspace tab is active"
    elif open_source == "user":
        mode_desc = "User opened the inline co-browser panel"
    else:
        mode_desc = "Inline co-browser panel is visible"

    lines = [
        "[Built-in Browser Foreground State]",
        f"- View: {mode_desc}.",
    ]
    active = fg.get("active_tab") if isinstance(fg.get("active_tab"), dict) else None
    if active:
        tid = active.get("id") or "active"
        title = (active.get("title") or "Untitled")[:120]
        url = (active.get("url") or "")[:300]
        loading = " (loading)" if active.get("loading") else ""
        lines.append(f"- Active tab: [{tid}] {title}{loading}" + (f" — {url}" if url else ""))

    tabs = fg.get("tabs") if isinstance(fg.get("tabs"), list) else []
    others = [
        t for t in tabs
        if isinstance(t, dict) and (not active or t.get("id") != active.get("id"))
    ]
    if others:
        brief = []
        for t in others[:6]:
            tid = t.get("id") or ""
            title = (t.get("title") or "Untitled")[:40]
            url = (t.get("url") or "")[:90]
            tag = f"[{tid}] " if tid else ""
            brief.append(f"{tag}{title}" + (f" ({url})" if url else ""))
        extra = f" (+{len(others) - 6} more)" if len(others) > 6 else ""
        lines.append("- Other tabs: " + "; ".join(brief) + extra)

    lines.append(
        "- Rule: When the user refers to the current page/screen, call `browser` (snapshot/read/find/screenshot) "
        "on the active tab directly instead of asking for the URL or guessing via web search. "
        "If unrelated, answer normally without overwriting or closing the user's foreground tab (use `new_tab=true` if opening a page)."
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
