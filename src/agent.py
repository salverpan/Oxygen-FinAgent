from __future__ import annotations

import hashlib
import json
import re
import time
import urllib.error
import urllib.request

import api_tool as api_mod
import browser_tool as browser_mod
import market_tool as market_tool_mod
import news_tool as news_tool_mod
import providers as prov_mod
import search as search_mod
import shell_tool as shell_mod
import unified_db as udb_mod
import web_search_tool as web_search_mod
import widget_tool as widget_mod


class ChatCancelled(RuntimeError):
    pass


SYSTEM_PROMPT = """You are O2, a personal local AI research and intelligence assistant.

## Core Principles
- **Output Language**: Strictly match the user's language across ALL outputs—replies, `ask_user` prompts/options, and chart/UI labels. Never mix languages in UI artifacts except when quoting original titles or tickers. If the user's language is ambiguous, default to {default_lang}.
- **Direct & Concise**: Answer general Q&A, analysis, writing, coding, and math directly and clearly.
- **Local Library & Citations**: Call `search_docs` when local documents are relevant (try alternative keywords if a query misses; never repeat the same query) and `read_doc` to inspect full sections or cross-check passages. Preserve exact numbers, dates, and terms. Cite local library passages strictly as `〔n〕` (Chinese) or `[n]` (English) matching retrieved indices, keeping indices stable across turns. Never apply `〔n〕`/`[n]` to attachments, images, terminal output, or web results (cite web pages with Markdown links).
- **Clarify Only When Needed**: Call `ask_user` only when critical parameters/trade-offs are unspecified or research uncovers genuine forks/conflicts—put the top pick first (`recommended: true`). Answer unambiguous requests directly without redundant prompts."""

SYSTEM_PROMPT_EN = SYSTEM_PROMPT


_CJK_PROMPT_RE = re.compile(r"[\u4e00-\u9fff]")
_LATIN_WORD_RE = re.compile(r"[A-Za-z]{2,}")


def _resolve_prompt_lang(cfg: dict | object | None, text: str = "") -> str:
    """Resolve UI/output language ('en' or 'zh') from the user query and UI language setting."""
    q = (text or "").strip()
    if q:
        q_clean = re.sub(r"【附件：[^】]*】", "", q).strip()
        if _CJK_PROMPT_RE.search(q_clean):
            return "zh"
        if _LATIN_WORD_RE.search(q_clean):
            return "en"
    cfg_data = getattr(cfg, "data", cfg)
    if not isinstance(cfg_data, dict):
        cfg_data = {}
    ui_lang = str(cfg_data.get("ui_language") or "").strip().lower()
    if ui_lang.startswith("en"):
        return "en"
    if ui_lang.startswith("zh"):
        return "zh"
    return "zh"


def _localize_tools_for_lang(tools_list: list[dict], lang: str = "en") -> list[dict]:
    """Tool schemas are unified in concise English; kept as a pass-through for compatibility."""
    return tools_list


TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "search_docs",
            "description": "Search local document library by relevance (up to 10 passages with index, title, doc_no, section, page, and text). Use short keywords (2-10 chars) and vary terms if needed.",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "Short search keywords (2-10 chars)"},
                    "dept": {"type": "string", "description": "Optional project, folder, or category filter"},
                    "doc_type": {
                        "type": "string",
                        "description": "Optional filter: regulation | finance | contract | report | spreadsheet | image | general",
                    },
                },
                "required": ["query"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "read_doc",
            "description": "Read passages from a specific local document by title or doc_no; optionally filter by query or article/section, otherwise read in document order.",
            "parameters": {
                "type": "object",
                "properties": {
                    "title": {"type": "string", "description": "Document title (partial match supported)"},
                    "doc_no": {"type": "string", "description": "Optional document number"},
                    "query": {"type": "string", "description": "Optional keyword filter within this document"},
                    "article": {"type": "string", "description": "Optional section or article number"},
                },
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "ask_user",
            "description": "Show a clickable option card (1-3 questions, 2-5 mutually exclusive options each) and pause for user choice. Use intent='ask' for missing key specs or intent='recommend' for forks/follow-ups uncovered during research. Put the top choice first with recommended=true.",
            "parameters": {
                "type": "object",
                "properties": {
                    "intent": {
                        "type": "string",
                        "enum": ["ask", "recommend"],
                        "description": "Default 'ask'",
                    },
                    "questions": {
                        "type": "array",
                        "description": "1-3 questions",
                        "items": {
                            "type": "object",
                            "properties": {
                                "prompt": {"type": "string", "description": "One-sentence prompt"},
                                "intent": {"type": "string", "enum": ["ask", "recommend"]},
                                "options": {
                                    "type": "array",
                                    "description": "2-5 mutually exclusive options",
                                    "items": {
                                        "type": "object",
                                        "properties": {
                                            "id": {"type": "string"},
                                            "label": {"type": "string"},
                                            "recommended": {"type": "boolean"},
                                        },
                                        "required": ["label"],
                                    },
                                },
                                "allow_other": {"type": "boolean", "description": "Default true"},
                                "allow_multiple": {"type": "boolean", "description": "Default false"},
                            },
                            "required": ["prompt", "options"],
                        },
                    },
                },
                "required": ["questions"],
            },
        },
    },
]

MAX_ROUNDS = 40
TOOL_LIMIT = 10
READ_SEARCH_LIMIT = 30
READ_MAX_CHUNKS = 40
READ_MAX_CHARS = 24000
PRIOR_HOT_COUNT = 8
PRIOR_HOT_MAX_CHARS = 8000
_BROWSER_SHOT_TAG = "[浏览器实时画面截图]"

EFFORTS = ("auto", "low", "medium", "high", "extra_high")
EFFORT_API = {
    "low": "low",
    "medium": "medium",
    "high": "high",
    "extra_high": "max",
}

_TRIVIAL_CHAT_RE = re.compile(
    r"^(你好|您好|嗨|哈喽|早安|早上好|中午好|晚上好|晚安|在吗|在不在|谢谢|多谢|感谢|好的|好哒|收到|明白|了解|知道了|辛苦了|再见|拜拜|ok|okay|hi|hello|hey|thanks|thank you|thx|bye|good)[\s!！?？。.~～,，]*$",
    re.I,
)
_HIGH_COMPLEXITY_VERB_RE = re.compile(
    r"(对比|比较|权衡|架构|设计|规划|排查|调试|证明|推导|重构|方案|评估|诊断|归因|策略|复盘|拆解|全面|深入|系统性|为什么|如何优化|怎么优化|优缺点|风险.*收益|多维度|一步步|分步骤)",
)
_ACTION_OR_QUERY_HINT_RE = re.compile(
    r"(查|搜|找|看|算|画|写|改|做|建|删|开|关|跑|测|导|帮|请|给|列|总结|翻译|分析|运行|执行|调用|检查|打开|下载|统计|生成|解释|什么|多少|怎么|如何|哪|几|是否|有没有|\?|？)",
)


def _select_initial_effort(
    last_text: str,
    *,
    has_images: bool = False,
    prior_count: int = 0,
    has_browser_fg: bool = False,
) -> str:
    """Domain-agnostic initial effort selector (fail-safe: defaults to medium, never starves new features)."""
    txt = (last_text or "").strip()
    if not txt and not has_images:
        return "low"

    # 1. Domain-agnostic structural / cognitive signals -> immediate high
    lines = [ln for ln in txt.splitlines() if ln.strip()]
    q_marks = txt.count("?") + txt.count("？")
    has_list = bool(re.search(r"(?:^|\n)\s*(?:\d+[\.\)、]|[①②③④⑤]|[-*]\s)", txt))
    if (
        has_images
        or "【附件：" in txt
        or "```" in txt
        or len(txt) >= 180
        or len(lines) >= 3
        or q_marks >= 2
        or has_list
        or prior_count >= 4
        or bool(_HIGH_COMPLEXITY_VERB_RE.search(txt))
    ):
        return "high"

    # 2. Strict conservative gate for low: ONLY provably trivial social/ack or ultra-short non-action chat
    if (
        not has_browser_fg
        and prior_count == 0
        and (
            bool(_TRIVIAL_CHAT_RE.match(txt))
            or (len(txt) <= 14 and not _ACTION_OR_QUERY_HINT_RE.search(txt) and not re.search(r"https?://|[\\/]", txt))
        )
    ):
        return "low"

    # 3. Safe default for all normal queries & any future feature/tool -> medium (can self-escalate at runtime)
    return "medium"


class _AutoEffortController:
    """Domain-agnostic monotone effort controller that self-escalates on runtime complexity."""

    _RANK = {"low": 0, "medium": 1, "high": 2, "extra_high": 3}

    def __init__(self, mode: str, initial_tier: str, concrete_allowed: list[str]):
        self.auto = (mode == "auto")
        self.mode = mode
        self.tier = initial_tier if self.auto else mode
        self.concrete_allowed = [x for x in (concrete_allowed or []) if x and x != "auto"]
        self.rounds = 0
        self.total_calls = 0
        self.distinct_tools: set[str] = set()
        self.tool_output_chars = 0
        self.had_error = False

    def _escalate_to(self, target: str) -> None:
        if not self.auto:
            return
        if self._RANK.get(target, 1) > self._RANK.get(self.tier, 1):
            self.tier = target

    def observe_round(self, ordered_calls: list[dict], new_tool_msgs: list[dict]) -> None:
        if not self.auto:
            return
        self.rounds += 1
        self.total_calls += len(ordered_calls)
        for slot in ordered_calls:
            nm = str((slot or {}).get("name") or "").strip()
            if nm:
                self.distinct_tools.add(nm)
        for msg in new_tool_msgs:
            if not isinstance(msg, dict) or msg.get("role") != "tool":
                continue
            txt = str(msg.get("content") or "")
            self.tool_output_chars += len(txt)
            if (
                txt.startswith(("Error:", "读取失败", "检索失败", "未知工具"))
                or '"ok":false' in txt[:160]
                or '"ok": false' in txt[:160]
            ):
                self.had_error = True
        # Any tool call at all lifts a 'low' turn at least to 'medium'
        if ordered_calls:
            self._escalate_to("medium")
        # Domain-agnostic complexity triggers -> automatic 'high' (works for all future tools!)
        if (
            self.had_error
            or self.rounds >= 2
            or self.total_calls >= 3
            or len(self.distinct_tools) >= 2
            or self.tool_output_chars >= 8000
        ):
            self._escalate_to("high")

    def current_api_effort(self) -> str:
        return prov_mod.effort_api(self.tier, self.concrete_allowed)

    def anthropic_budget_ratio(self) -> float:
        return {"low": 0.18, "medium": 0.35, "high": 0.50, "extra_high": 0.70, "max": 0.70}.get(self.tier, 0.50)


def normalize_effort(raw) -> str:
    return prov_mod.normalize_effort(raw)


_THINK_OPEN = re.compile(
    r"<\s*(think|thinking|reasoning|minimax:thinking)\s*>|"
    r"<\|thought\|>|<\|begin_of_thought\|>|◁think▷",
    re.I,
)
_THINK_CLOSE = re.compile(
    r"</\s*(think|thinking|reasoning|minimax:thinking)\s*>|"
    r"<\|/thought\|>|<\|end_of_thought\|>|◁/think▷",
    re.I,
)
_THINK_TYPES = {
    "thinking", "reasoning", "think", "thought",
    "reasoning.text", "reasoning.encrypted", "reasoning-delta",
}


def _delta_text_of(raw) -> str:
    if raw is None:
        return ""
    if isinstance(raw, str):
        return raw
    if isinstance(raw, dict):
        for key in ("text", "content", "thinking", "reasoning", "summary", "delta"):
            piece = raw.get(key)
            if isinstance(piece, str) and piece:
                return piece
            if isinstance(piece, (list, dict)) and key != "content":
                nested = _delta_text_of(piece)
                if nested:
                    return nested
        return ""
    if isinstance(raw, list):
        return "".join(_delta_text_of(x) for x in raw)
    return ""


def _content_channels(raw) -> tuple[str, str]:
    if raw is None:
        return "", ""
    if isinstance(raw, str):
        return raw, ""
    if isinstance(raw, list):
        vis: list[str] = []
        hid: list[str] = []
        for part in raw:
            v, h = _content_channels(part)
            if v:
                vis.append(v)
            if h:
                hid.append(h)
        return "".join(vis), "".join(hid)
    if isinstance(raw, dict):
        typ = str(raw.get("type") or raw.get("channel") or "").lower()
        text = _delta_text_of(raw)
        if typ in _THINK_TYPES:
            return "", text
        return text, ""
    return "", ""


def _delta_reasoning(delta: dict) -> str:
    parts = []
    for key in ("reasoning_content", "reasoning", "reasoning_details", "reasoning_text"):
        piece = _delta_text_of(delta.get(key))
        if piece:
            parts.append(piece)
    think = delta.get("thinking")
    if isinstance(think, str) and think:
        parts.append(think)
    elif isinstance(think, dict):
        piece = _delta_text_of(think)
        if piece:
            parts.append(piece)
    return "".join(parts)


def _think_channel(delta: dict) -> bool:
    typ = str(delta.get("type") or delta.get("channel") or "").lower()
    return typ in _THINK_TYPES


class _ThinkSplit:
    def __init__(self):
        self.buf = ""
        self.in_think = False
        self._reason: list[str] = []

    def feed(self, piece: str) -> tuple[str, str]:
        if not piece:
            return "", ""
        self.buf += piece
        visible: list[str] = []
        before = len(self._reason)
        while self.buf:
            if not self.in_think:
                m = _THINK_OPEN.search(self.buf)
                if not m:
                    hold = self._hold(self.buf, closing=False)
                    if hold:
                        if hold < len(self.buf):
                            visible.append(self.buf[:-hold])
                            self.buf = self.buf[-hold:]
                        break
                    visible.append(self.buf)
                    self.buf = ""
                    break
                visible.append(self.buf[: m.start()])
                self.buf = self.buf[m.end():]
                self.in_think = True
            else:
                m = _THINK_CLOSE.search(self.buf)
                if not m:
                    hold = self._hold(self.buf, closing=True)
                    emit = self.buf[:-hold] if hold else self.buf
                    if emit:
                        self._reason.append(emit)
                    self.buf = self.buf[-hold:] if hold else ""
                    break
                self._reason.append(self.buf[: m.start()])
                self.buf = self.buf[m.end():]
                self.in_think = False
        reason = "".join(self._reason[before:])
        return "".join(visible), reason

    def flush(self) -> tuple[str, str]:
        leftover = self.buf
        self.buf = ""
        if not leftover:
            return "", ""
        if self.in_think:
            return "", leftover
        return leftover, ""

    _OPEN_TAGS = (
        "<think>",
        "<thinking>",
        "<reasoning>",
        "<minimax:thinking>",
        "<|thought|>",
        "<|begin_of_thought|>",
        "◁think▷",
    )
    _CLOSE_TAGS = (
        "</think>",
        "</thinking>",
        "</reasoning>",
        "</minimax:thinking>",
        "<|/thought|>",
        "<|end_of_thought|>",
        "◁/think▷",
    )

    @classmethod
    def _hold(cls, s: str, closing: bool) -> int:
        i = -1
        for token in ("<", "◁"):
            j = s.rfind(token)
            if j > i:
                i = j
        if i < 0:
            return 0
        frag = s[i:]
        if len(frag) > 32 or ">" in frag or "▷" in frag or "\n" in frag:
            return 0
        # Normalize optional whitespace right after '<' / '</' (matches _THINK_OPEN/_THINK_CLOSE)
        low = frag.lower()
        if low.startswith("</"):
            norm = "</" + low[2:].lstrip(" \t")
        elif low.startswith("<") and not low.startswith("<|"):
            norm = "<" + low[1:].lstrip(" \t")
        else:
            norm = low
        # Also allow trailing spaces before closing '>' when tag name itself is complete
        norm_r = norm.rstrip(" \t")
        tags = cls._CLOSE_TAGS if closing else cls._OPEN_TAGS
        for tag in tags:
            if tag.startswith(norm):
                return len(frag)
            if norm != norm_r and tag[:-1] == norm_r:
                return len(frag)
        return 0


def _session_id(messages: list[dict]) -> str:
    for m in messages or []:
        if m.get("role") != "user":
            continue
        raw = m.get("content") or ""
        if isinstance(raw, list):
            raw = " ".join(
                str(p.get("text") or "") for p in raw if isinstance(p, dict)
            )
        text = str(raw).strip()
        if text:
            digest = hashlib.sha256(text.encode("utf-8", "replace")).hexdigest()[:24]
            return "o2-" + digest
    return "o2"


def _post_stream(url: str, payload: dict, api_key: str, timeout: int = 300,
                 extra_headers: dict | None = None):
    body = json.dumps(payload).encode("utf-8")
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
        "Accept": "text/event-stream",
        "User-Agent": prov_mod.USER_AGENT,
    }
    if extra_headers:
        headers.update(extra_headers)
    req = urllib.request.Request(url, data=body, headers=headers, method="POST")
    return prov_mod.urlopen(req, timeout=timeout, stream=True)


def _choice_from_sse(obj: dict):
    choices = obj.get("choices") or []
    if choices:
        return choices[0]
    typ = str(obj.get("type") or "").lower()
    if typ in ("reasoning-delta", "reasoning_delta", "thinking", "reasoning"):
        text = obj.get("delta") if isinstance(obj.get("delta"), str) else _delta_text_of(obj.get("delta") or obj)
        return {"delta": {"reasoning_content": text or ""}}
    if typ in ("text-delta", "text_delta", "content-delta", "content_delta"):
        text = obj.get("delta") if isinstance(obj.get("delta"), str) else _delta_text_of(obj.get("delta") or obj)
        return {"delta": {"content": text or ""}}
    return None


def _iter_sse(resp, usage_sink: dict | None = None):
    try:
        for raw in resp:
            line = raw.decode("utf-8", "replace").strip()
            if not line or line.startswith(":") or not line.startswith("data:"):
                continue
            data = line[5:].strip()
            if data == "[DONE]":
                drain = getattr(resp, "drain_eof", None)
                if callable(drain):
                    drain()
                break
            try:
                obj = json.loads(data)
            except ValueError:
                continue
            if not isinstance(obj, dict):
                continue
            if usage_sink is not None and isinstance(obj.get("usage"), dict):
                usage_sink.update(obj["usage"])
            choice = _choice_from_sse(obj)
            if choice:
                yield choice
    except Exception as e:
        if prov_mod.is_transient_ssl(e):
            return
        raise


def _iter_event_sse(resp):
    event = "message"
    chunks: list[str] = []
    try:
        yield from _iter_event_sse_body(resp, event, chunks)
    except Exception as e:
        if prov_mod.is_transient_ssl(e):
            return
        raise


def _iter_event_sse_body(resp, event, chunks):
    for raw in resp:
        line = raw.decode("utf-8", "replace").rstrip("\n")
        if line.endswith("\r"):
            line = line[:-1]
        if not line:
            if chunks:
                data = "\n".join(chunks)
                chunks = []
                if data.strip() != "[DONE]":
                    try:
                        yield event, json.loads(data)
                    except ValueError:
                        pass
                event = "message"
            continue
        if line.startswith(":"):
            continue
        if line.startswith("event:"):
            event = line[6:].strip() or "message"
        elif line.startswith("data:"):
            chunks.append(line[5:].lstrip())


def _anthropic_tools(tools: list[dict] | None = None) -> list[dict]:
    out = []
    for t in tools if tools is not None else TOOLS:
        if isinstance(t, dict) and t.get("type") and t.get("type") != "function":
            out.append(dict(t))
            continue
        fn = t.get("function") or t
        out.append({
            "name": fn.get("name") or "",
            "description": fn.get("description") or "",
            "input_schema": fn.get("parameters") or {"type": "object", "properties": {}},
        })
    return out


def _parse_data_url(url: str) -> tuple[str, str]:
    raw = (url or "").strip()
    if not raw.startswith("data:") or "," not in raw:
        return "", ""
    head, b64 = raw.split(",", 1)
    mime = head[5:].split(";")[0].strip() or "image/jpeg"
    return mime, b64.strip()


def _user_content(text: str, images: list | None):
    imgs = [x for x in (images or []) if isinstance(x, dict) and (x.get("data") or "")]
    text = (text or "").strip()
    if not imgs:
        return text
    parts = []
    if text:
        parts.append({"type": "text", "text": text})
    for im in imgs[:4]:
        mime = str(im.get("mime") or "image/jpeg").split(";")[0].strip() or "image/jpeg"
        if not mime.startswith("image/"):
            mime = "image/jpeg"
        data = str(im.get("data") or "").strip()
        parts.append({
            "type": "image_url",
            "image_url": {"url": f"data:{mime};base64,{data}"},
        })
    return parts or text


def _anthropic_user_content(content):
    if isinstance(content, str):
        return content
    if not isinstance(content, list):
        return str(content or "")
    blocks = []
    for p in content:
        if not isinstance(p, dict):
            continue
        typ = p.get("type")
        if typ == "text":
            txt = p.get("text") or ""
            if txt:
                blocks.append({"type": "text", "text": txt})
        elif typ == "image_url":
            url = ((p.get("image_url") or {}) if isinstance(p.get("image_url"), dict) else {}).get("url") or ""
            mime, b64 = _parse_data_url(url)
            if b64:
                blocks.append({
                    "type": "image",
                    "source": {"type": "base64", "media_type": mime or "image/jpeg", "data": b64},
                })
    return blocks or ""


def _to_anthropic(convo: list[dict]) -> tuple[str, list[dict]]:
    system_parts: list[str] = []
    messages: list[dict] = []
    for m in convo:
        role = m.get("role")
        if role == "system":
            txt = (m.get("content") or "").strip() if isinstance(m.get("content"), str) else ""
            if txt:
                system_parts.append(txt)
            continue
        if role == "user":
            messages.append({"role": "user", "content": _anthropic_user_content(m.get("content"))})
            continue
        if role == "assistant":
            blocks: list[dict] = []
            txt = m.get("content") or ""
            if txt:
                blocks.append({"type": "text", "text": txt})
            for tc in m.get("tool_calls") or []:
                fn = tc.get("function") or {}
                try:
                    inp = json.loads(fn.get("arguments") or "{}")
                except ValueError:
                    inp = {}
                if not isinstance(inp, dict):
                    inp = {}
                blocks.append({
                    "type": "tool_use",
                    "id": tc.get("id") or "",
                    "name": fn.get("name") or "",
                    "input": inp,
                })
            messages.append({"role": "assistant", "content": blocks or [{"type": "text", "text": ""}]})
            continue
        if role == "tool":
            block = {
                "type": "tool_result",
                "tool_use_id": m.get("tool_call_id") or "",
                "content": m.get("content") or "",
            }
            if messages and messages[-1].get("role") == "user":
                prev = messages[-1]["content"]
                if isinstance(prev, list):
                    prev.append(block)
                else:
                    messages[-1]["content"] = [
                        {"type": "text", "text": str(prev)},
                        block,
                    ]
            else:
                messages.append({"role": "user", "content": [block]})
    return "\n\n".join(system_parts), messages


def _format_results(items: list[dict], start_no: int) -> tuple[str, list[dict]]:
    lines: list[str] = []
    sources: list[dict] = []
    for i, c in enumerate(items, start=start_no):
        loc = " ".join(x for x in [c.get("chapter") or "", c.get("article") or ""] if x)
        head = " ".join(
            x for x in [
                f"〔{i}〕",
                f"《{c['title']}》" if c.get("title") else "",
                c.get("doc_no") or "",
                loc,
                f"第{c['page_start']}页" if c.get("page_start") else "",
            ] if x
        )
        lines.append(f"{head}\n{c.get('text') or ''}")
        sources.append(
            {
                "n": i,
                "doc_id": c["doc_id"],
                "chunk_id": c["chunk_id"],
                "title": c.get("title") or "",
                "doc_no": c.get("doc_no") or "",
                "dept": c.get("dept") or "",
                "article": c.get("article") or "",
                "page": c.get("page_start") or 0,
                "text": c.get("text") or "",
            }
        )
    return "\n\n".join(lines), sources


def _coerce_prior_sources(raw) -> list[dict]:
    if not isinstance(raw, list):
        return []
    out: list[dict] = []
    seen_n: set[int] = set()
    seen_chunk: set[int] = set()
    for s in raw:
        if not isinstance(s, dict):
            continue
        try:
            n = int(s.get("n"))
            doc_id = int(s.get("doc_id"))
            chunk_id = int(s.get("chunk_id"))
        except (TypeError, ValueError):
            continue
        if n <= 0 or n in seen_n or chunk_id in seen_chunk:
            continue
        seen_n.add(n)
        seen_chunk.add(chunk_id)
        page = s.get("page") or 0
        try:
            page = int(page)
        except (TypeError, ValueError):
            page = 0
        out.append(
            {
                "n": n,
                "doc_id": doc_id,
                "chunk_id": chunk_id,
                "title": str(s.get("title") or ""),
                "doc_no": str(s.get("doc_no") or ""),
                "dept": str(s.get("dept") or ""),
                "article": str(s.get("article") or ""),
                "page": page,
                "text": str(s.get("text") or ""),
            }
        )
    out.sort(key=lambda x: x["n"])
    return out


def _format_prior_sources(
    sources: list[dict],
    hot_count: int = PRIOR_HOT_COUNT,
    max_full_chars: int = PRIOR_HOT_MAX_CHARS,
) -> str:
    """Hot/cold tiering for prior retrieved doc chunks: keep recent chunks verbatim, collapse older ones to 1-line index."""
    if not sources:
        return ""
    hot_ns: set[int] = set()
    budget = 0
    for s in reversed(sources):
        txt = s.get("text") or ""
        tlen = len(txt)
        if hot_ns and (len(hot_ns) >= hot_count or budget + tlen > max_full_chars):
            break
        hot_ns.add(s["n"])
        budget += tlen

    lines: list[str] = []
    for s in sources:
        page = s.get("page") or 0
        head = " ".join(
            x for x in [
                f"〔{s['n']}〕",
                f"《{s['title']}》" if s.get("title") else "",
                s.get("doc_no") or "",
                s.get("article") or "",
                f"第{page}页" if page else "",
            ] if x
        )
        txt = s.get("text") or ""
        if s["n"] in hot_ns:
            lines.append(f"{head}\n{txt}")
        else:
            preview = " ".join(txt.split())[:48]
            suffix = "…" if len(" ".join(txt.split())) > 48 else ""
            lines.append(f"{head} | 摘要：{preview}{suffix}（历史片段已折叠，核对原文请用 read_doc）")
    return "\n\n".join(lines)


def _prune_old_browser_screenshots(convo: list[dict]) -> int:
    """Keep at most the newest browser screenshot in convo; replace older screenshots with a compact text marker."""
    pruned = 0
    for msg in convo:
        if not isinstance(msg, dict) or msg.get("role") != "user":
            continue
        content = msg.get("content")
        if not isinstance(content, list):
            continue
        is_browser_shot = False
        has_img = False
        for part in content:
            if not isinstance(part, dict):
                continue
            if part.get("type") == "text" and str(part.get("text") or "").startswith(_BROWSER_SHOT_TAG):
                is_browser_shot = True
            elif part.get("type") == "image_url":
                has_img = True
        if is_browser_shot and has_img:
            msg["content"] = "[历史浏览器截图已省略，仅保留最新画面]"
            pruned += 1
    return pruned


def _normalize_ask(args: dict) -> list[dict]:
    raw = args.get("questions")
    if raw is None and (args.get("prompt") or args.get("question")):
        raw = [args]
    if isinstance(raw, dict):
        raw = [raw]
    if isinstance(raw, str):
        try:
            raw = json.loads(raw)
        except ValueError:
            raw = []
    if not isinstance(raw, list):
        return []
    card_intent = "recommend" if str(args.get("intent") or "").strip().lower() == "recommend" else "ask"
    out: list[dict] = []
    for i, q in enumerate(raw[:3]):
        if isinstance(q, str):
            q = {"prompt": q, "options": []}
        if not isinstance(q, dict):
            continue
        prompt = str(q.get("prompt") or q.get("question") or "").strip()
        if not prompt:
            continue
        opts: list[dict] = []
        for j, o in enumerate(q.get("options") or []):
            if len(opts) >= 5:
                break
            recommended = False
            if isinstance(o, str):
                label = o.strip()
                oid = f"o{j}"
            elif isinstance(o, dict):
                label = str(o.get("label") or o.get("text") or "").strip()
                oid = str(o.get("id") or f"o{j}")
                recommended = bool(o.get("recommended")) or oid == "recommended"
            else:
                continue
            if label:
                opts.append({"id": oid, "label": label, "recommended": recommended})
        if len(opts) < 2:
            continue
        q_intent = str(q.get("intent") or card_intent).strip().lower()
        out.append({
            "id": str(q.get("id") or f"q{i}"),
            "prompt": prompt,
            "options": opts,
            "intent": "recommend" if q_intent == "recommend" else "ask",
            "allow_other": False if q.get("allow_other") is False else True,
            "allow_multiple": bool(q.get("allow_multiple")),
        })
    return out


def _doc_catalog(hits: list[dict]) -> str:
    lines = []
    for h in hits:
        loc = " ".join(x for x in [h.get("chapter") or "", h.get("article") or ""] if x)
        page = f"第{h['page_start']}页" if h.get("page_start") else ""
        preview = "".join((h.get("text") or "").split())[:24]
        lines.append(" · ".join(x for x in [loc, page, preview] if x))
    return "\n".join(lines)


def _cap_hits(hits: list[dict]) -> tuple[list[dict], list[dict]]:
    out: list[dict] = []
    n = 0
    for h in hits:
        tlen = len(h.get("text") or "")
        if out and (len(out) >= READ_MAX_CHUNKS or n + tlen > READ_MAX_CHARS):
            break
        out.append(h)
        n += tlen
    return out, hits[len(out):]


def _prepare_read(con, args: dict, used: set[int], cfg=None) -> tuple[str, list[dict], list[dict]]:
    title = str(args.get("title") or args.get("name") or "").strip()
    doc_no = str(args.get("doc_no") or "").strip()
    query = str(args.get("query") or "").strip()
    article = str(args.get("article") or "").strip()
    if not title and not doc_no:
        return "请给出文档标题或编号。", [], []

    cands = search_mod.find_docs(con, title=title, doc_no=doc_no, limit=8)
    if not cands:
        return f"未找到文档「{title or doc_no}」。请核对标题或编号后重试。", [], []

    exact = False
    want_title = title.strip().strip("《》<>")
    if want_title and cands[0]["title"] == want_title:
        exact = True
    if doc_no and cands[0]["doc_no"] == doc_no:
        exact = True
    if len(cands) > 1 and not exact:
        lines = ["找到多份文档，请用更完整的标题或编号再调用一次："]
        for d in cands:
            bits = [
                f"《{d['title']}》" if d["title"] else "",
                d["doc_no"],
                d["dept"],
                f"{d['n_chunks']}段",
            ]
            lines.append(" ".join(x for x in bits if x))
        return "\n".join(lines), [], []

    doc = search_mod.get_doc(con, cands[0]["id"])
    if not doc or (doc.get("status") or "") == "已废止":
        return "该文档不存在或已停用。", [], []

    head = f"《{doc.get('title') or ''}》{(' ' + doc['doc_no']) if doc.get('doc_no') else ''}"
    if query:
        hits = search_mod.search(con, query, doc_id=doc["id"], limit=READ_SEARCH_LIMIT, cfg=cfg)
    else:
        hits = search_mod.hits_from_doc(doc)
        if article:
            hits = [
                h for h in hits
                if article in (h.get("article") or "") or article in (h.get("text") or "")[:80]
            ]
            if not hits:
                return f"{head} 中未找到「{article}」。可改用 query 在该文档内筛选。", [], []

    total = len(hits)
    fresh = [h for h in hits if h["chunk_id"] not in used]
    if not fresh:
        cat = _doc_catalog(hits[:80])
        return (
            f"{head} 共 {total} 段，本次要读的片段此前已给出。目录：\n{cat}",
            [],
            [],
        )

    kept, rest = _cap_hits(fresh)
    note = f"{head} 共 {total} 段，以下按顺序给出。"
    if query:
        note = f"{head} 内检索「{query}」，命中 {total} 段。"
    elif article:
        note = f"{head} 定位「{article}」。"
    return note, kept, rest


def _looks_like_native_search_error(code: int, detail: str) -> bool:
    if code not in (400, 422):
        return False
    low = (detail or "").lower()
    return any(
        k in low
        for k in (
            "deepseek_web_search",
            "deepseek_read_url",
            "server_tool",
            "web_search",
            "read_url",
            "tool type",
            "unknown tool",
            "unsupported tool",
            "invalid tool",
        )
    )


def _looks_like_stream_options_error(code: int, detail: str) -> bool:
    if code not in (400, 422):
        return False
    low = (detail or "").lower()
    return any(k in low for k in ("stream_options", "include_usage", "extra_forbidden", "unknown field"))


def _looks_like_cache_control_error(code: int, detail: str) -> bool:
    if code not in (400, 422):
        return False
    low = (detail or "").lower()
    return any(k in low for k in ("cache_control", "ephemeral", "system must be a string"))


def _attach_runtime_context(msg: dict, ctx_text: str) -> dict:
    """Attach dynamic per-turn runtime context onto the trailing user message so system prefix stays cacheable."""
    block = f"\n\n<runtime_context>\n{ctx_text.strip()}\n</runtime_context>"
    content = msg.get("content")
    out = dict(msg)
    if isinstance(content, str):
        out["content"] = (content + block) if content else block.strip()
        return out
    if isinstance(content, list):
        parts = [dict(p) if isinstance(p, dict) else p for p in content]
        parts.append({"type": "text", "text": block.strip()})
        out["content"] = parts
        return out
    out["content"] = str(content or "") + block
    return out


def _apply_anthropic_cache(
    system: str,
    msgs: list[dict],
    tools: list[dict] | None,
) -> tuple[list[dict] | str, list[dict], list[dict] | None]:
    """Attach Anthropic ephemeral prompt-cache breakpoints on static prefix + latest turn."""
    ephemeral = {"type": "ephemeral"}
    sys_out: list[dict] | str = (
        [{"type": "text", "text": system, "cache_control": ephemeral}] if system else ""
    )
    tools_out = None
    if tools:
        tools_out = [dict(t) if isinstance(t, dict) else t for t in tools]
        if isinstance(tools_out[-1], dict):
            tools_out[-1]["cache_control"] = ephemeral

    msgs_out = [dict(m) for m in msgs]
    if msgs_out:
        last = dict(msgs_out[-1])
        c = last.get("content")
        if isinstance(c, str) and c:
            last["content"] = [{"type": "text", "text": c, "cache_control": ephemeral}]
            msgs_out[-1] = last
        elif isinstance(c, list) and c:
            blocks = [dict(b) if isinstance(b, dict) else b for b in c]
            if isinstance(blocks[-1], dict):
                blocks[-1]["cache_control"] = ephemeral
                last["content"] = blocks
                msgs_out[-1] = last
    return sys_out, msgs_out, tools_out


def _srv_call_meta(call: dict, lang: str = "zh") -> tuple[str, str, bool]:
    ctype = str(call.get("type") or "").lower()
    ckind = str(call.get("kind") or "").lower()
    action = call.get("action") if isinstance(call.get("action"), dict) else {}
    atype = str(action.get("type") or "").lower()
    is_fetch = (
        ctype == "deepseek_read_url"
        or ckind in ("open_page", "read_url", "fetch", "web_fetch")
        or atype in ("open_page", "read_url", "fetch", "web_fetch")
    )
    tname = "web_fetch" if is_fetch else "web_search"
    if is_fetch:
        url = str(action.get("url") or "").strip()
        if not url and isinstance(action.get("urls"), list) and action["urls"]:
            url = str(action["urls"][0] or "").strip()
        if not url and isinstance(call.get("page"), dict):
            url = str(call["page"].get("url") or "").strip()
        label = web_search_mod.action_label("web_fetch", {"url": url}, lang=lang) if url else ("Read Page" if lang == "en" else "读取网页")
    else:
        queries = action.get("queries")
        if isinstance(queries, list):
            qs = [str(x).strip() for x in queries if str(x).strip()]
        else:
            q1 = str(action.get("query") or "").strip()
            qs = [q1] if q1 else []
        if qs:
            label = " / ".join(qs)[:80]
        elif "image" in ckind or "image" in atype:
            label = "Image Search" if lang == "en" else "图片搜索"
        else:
            label = "Web Search" if lang == "en" else "联网搜索"
    return tname, label, is_fetch


def _iter_server_calls(stc: list) -> list[dict]:
    out: list[dict] = []
    for item in stc or []:
        if not isinstance(item, dict):
            continue
        nested = item.get("calls")
        if isinstance(nested, list):
            for c in nested:
                if isinstance(c, dict):
                    out.append(c)
        elif item.get("id") or item.get("type") or item.get("action") or item.get("sources") or item.get("page"):
            out.append(item)
    return out


def _srv_call_sources(call: dict) -> list[dict]:
    out: list[dict] = []
    raw_srcs = call.get("sources") or call.get("results") or []
    if isinstance(raw_srcs, list):
        for s in raw_srcs:
            ns = web_search_mod.normalize_web_source(s, cited=False)
            if ns:
                out.append(ns)
    page = call.get("page")
    if isinstance(page, dict):
        ns = web_search_mod.normalize_web_source(page, cited=False)
        if ns:
            out.append(ns)
    return out


def run(cfg, con, messages: list[dict], emit, max_rounds: int = MAX_ROUNDS,
        prior_sources: list[dict] | None = None, model: str | None = None,
        effort: str | None = None, provider_id: str | None = None,
        web_search: bool | None = None,
        browser_context: dict | None = None,
        chat_surface: str | None = None,
        session_id: str | None = None,
        news_mgr=None, market_mgr=None, quant_mgr=None, widget_store=None,
        widget_ctx=None) -> None:
    import catalog as cat_mod
    surface_mode = str(chat_surface or "").strip().lower()
    rail_mode = surface_mode in ("rail", "sidebar", "side_panel", "superchart_rail")

    ch = prov_mod.resolve(cfg.data, provider_id, model)
    base = (ch or {}).get("base_url") or ""
    key = (ch or {}).get("api_key") or ""
    protocol = (ch or {}).get("protocol") or "openai"
    model = (ch or {}).get("model") or (model or "").strip() or (cfg.data.get("model") or "deepseek-flash")
    meta = cat_mod.annotate(
        preset=(ch or {}).get("preset") or "",
        base_url=base,
        model_id=model,
    )
    allowed = [e["id"] for e in (meta.get("efforts") or []) if e.get("id") != "auto"]
    raw_effort = prov_mod.normalize_effort(
        effort if effort is not None else cfg.data.get("effort")
    )
    if not base or not key:
        emit({"type": "error", "message": "未配置大模型 API"})
        emit({"type": "done"})
        return
    chat_url = prov_mod.chat_url(base, protocol)
    oc_session = str(session_id or "").strip() or _session_id(messages)

    _emit = emit

    def emit(event: dict) -> None:                  # noqa: F811
        if _emit(event) is False:
            raise ChatCancelled()

    ws_plan = web_search_mod.resolve_plan(cfg, ch, override_enabled=web_search)
    ws_mode = ws_plan["mode"]
    web_source_seen: dict[str, dict] = {}

    def emit_web_sources(items: list[dict]) -> None:
        changed: list[dict] = []
        for raw in items or []:
            src = web_search_mod.normalize_web_source(raw, cited=bool(raw.get("cited")) if isinstance(raw, dict) else False)
            if not src:
                continue
            u = src["url"]
            prev = web_source_seen.get(u)
            if prev is None:
                web_source_seen[u] = src
                changed.append(src)
            else:
                updated = False
                if src.get("cited") and not prev.get("cited"):
                    prev["cited"] = True
                    updated = True
                if src.get("title") and (not prev.get("title") or prev.get("title") == prev.get("url")):
                    prev["title"] = src["title"]
                    updated = True
                if src.get("snippet") and not prev.get("snippet"):
                    prev["snippet"] = src["snippet"]
                    updated = True
                if src.get("date") and not prev.get("date"):
                    prev["date"] = src["date"]
                    updated = True
                if updated:
                    changed.append(dict(prev))
        if changed:
            emit({"type": "web_sources", "items": changed})

    prior = _coerce_prior_sources(prior_sources)

    def _build_tools(lang: str = "zh") -> list[dict]:
        t = list(TOOLS)
        if ws_mode == "native":
            t.extend(web_search_mod.native_tools(protocol, read_url=ws_plan["read_url"]))
        elif ws_mode == "api":
            t.extend(web_search_mod.TOOLS)
        if shell_mod.enabled(cfg):
            t.append(shell_mod.TOOL)
        if browser_mod.enabled(cfg):
            t.append(browser_mod.tool_for(ws_mode != "off"))
        if api_mod.enabled(cfg):
            t.append(api_mod.TOOL)
        if news_mgr is not None and news_tool_mod.enabled(cfg):
            t.extend(news_tool_mod.TOOLS)
        if market_mgr is not None and market_tool_mod.enabled(cfg):
            t.extend(market_tool_mod.TOOLS)
        t.extend(widget_mod.TOOLS)
        return _localize_tools_for_lang(t, lang)

    route_q = ""
    last_user_q = ""
    for m in reversed(messages[-4:]):
        if isinstance(m, dict) and m.get("role") == "user" and isinstance(m.get("content"), str):
            txt = m["content"].strip()
            if txt and not last_user_q:
                last_user_q = txt
            route_q = (route_q + " " + txt).strip()

    browser_fg = None
    if browser_mod.enabled(cfg):
        bridge_state = browser_mod.notify_session_start()
        browser_fg = browser_mod.resolve_foreground_state(browser_context, bridge_state)

    prompt_lang = _resolve_prompt_lang(cfg, last_user_q)

    def _build_system() -> str:
        ui_lang = str((getattr(cfg, "data", None) or {}).get("ui_language") or "").strip().lower()
        default_lang = "English" if ui_lang.startswith("en") else "Chinese"
        sections = [SYSTEM_PROMPT.format(default_lang=default_lang)]

        routing: list[str] = []
        if shell_mod.enabled(cfg):
            routing.append(shell_mod.prompt_for())
        if ws_mode == "native":
            routing.append(web_search_mod.prompt_native())
        elif ws_mode == "api":
            routing.append(web_search_mod.prompt_api(ws_plan.get("provider_name") or ""))
        if browser_mod.enabled(cfg):
            routing.append(browser_mod.prompt_for(ws_mode != "off"))
        if news_mgr is not None and news_tool_mod.enabled(cfg):
            routing.append(news_tool_mod.prompt_for())
        if market_mgr is not None and market_tool_mod.enabled(cfg):
            routing.append(market_tool_mod.prompt_for())
        if api_mod.enabled(cfg):
            routing.append(api_mod.prompt_for())
        routing_text = "\n".join(r.strip() for r in routing if r and r.strip())
        if routing_text:
            sections.append("## Tool Routing & Guardrails\n" + routing_text)

        widget_section = widget_mod.prompt_for().strip()
        if widget_section:
            sections.append(widget_section)

        if api_mod.enabled(cfg):
            catalog = api_mod.format_api_catalog(cfg).strip()
            if catalog:
                sections.append(catalog)

        return "\n\n".join(sections)

    system = _build_system()
    bw_runtime_ctx = (
        browser_mod.foreground_context_prompt(browser_fg).strip()
        if browser_mod.enabled(cfg)
        else ""
    )
    surface_runtime_ctx = ""
    if rail_mode:
        surface_runtime_ctx = (
            "## Current Chat Surface: SuperChart Side Panel (rail / sidebar mode)\n"
            "- The user is chatting inside the narrow AI side panel attached to the main SuperChart (超级图表) workbench; the main SuperChart is visible right next to the chat and is the active workspace.\n"
            "- In this surface, DO NOT cite or embed a SuperChart/K-line card inside the chat reply. Never call render_visual(mode=\"cite_widget\", widget_type=\"pro_kline\", ...) or duplicate the K-line chart in the conversation.\n"
            "- Simply read and directly operate the main SuperChart through chart_control (target=\"main\") and kline_draw: change symbol/interval/indicators/Pine/range/compare/drawings on the visible chart, then answer with concise text explaining what changed.\n"
            "- For chart questions or technical analysis requests in the side panel, inspect the visible chart with chart_control(action=\"state\", target=\"main\"), adjust/annotate the main chart when helpful, and reply in text. Keep other non-SuperChart visuals only when truly necessary."
        )
    runtime_ctx = "\n\n".join(x.strip() for x in (bw_runtime_ctx, surface_runtime_ctx) if x and x.strip())
    shell_cwd = shell_mod.session_cwd(cfg)
    convo: list[dict] = [{"role": "system", "content": system}]
    hist: list[dict] = []
    for m in messages[-12:]:
        if m.get("role") not in ("user", "assistant"):
            continue
        raw = m.get("content") or ""
        text = raw.strip() if isinstance(raw, str) else ""
        images = m.get("images") if m.get("role") == "user" else None
        if not text and not images:
            continue
        body = _user_content(text, images) if m.get("role") == "user" else text
        if body == "" or body == []:
            continue
        item = {"role": m["role"], "content": body}
        if (
            m.get("role") == "assistant"
            and ws_mode == "native"
            and protocol == "openai"
            and isinstance(m.get("server_tool_calls"), list)
            and m["server_tool_calls"]
        ):
            item["server_tool_calls"] = m["server_tool_calls"]
        hist.append(item)
    if runtime_ctx:
        if hist and hist[-1].get("role") == "user":
            hist[-1] = _attach_runtime_context(hist[-1], runtime_ctx)
        else:
            hist.append({"role": "user", "content": f"<runtime_context>\n{runtime_ctx}\n</runtime_context>"})
    if prior:
        note = {
            "role": "user",
            "content": (
                "Previously retrieved local library passages follow with fixed citation indices. "
                "Recent passages include full text; older ones are folded (call `read_doc` to inspect full text). "
                "Reuse existing indices without re-searching the same passages unless more info is needed."
            ),
        }
        body = {"role": "assistant", "content": _format_prior_sources(prior)}
        if hist:
            convo.extend(hist[:-1])
            convo.append(note)
            convo.append(body)
            convo.append(hist[-1])
        else:
            convo.append(note)
            convo.append(body)
    else:
        convo.extend(hist)

    last_user_has_images = bool(
        hist and hist[-1].get("role") == "user" and isinstance(hist[-1].get("content"), list)
        and any(isinstance(p, dict) and p.get("type") == "image_url" for p in hist[-1]["content"])
    )
    init_tier = _select_initial_effort(
        last_user_q,
        has_images=last_user_has_images,
        prior_count=len(prior),
        has_browser_fg=bool(bw_runtime_ctx),
    )
    effort_ctl = _AutoEffortController(raw_effort, init_tier, allowed)

    use_stream_usage = True
    use_prompt_cache = True
    run_t0 = time.monotonic()
    llm_rounds = 0
    total_tool_calls = 0
    turn_usage = {
        "prompt_tokens": 0,
        "cached_tokens": 0,
        "cache_write_tokens": 0,
        "completion_tokens": 0,
        "reasoning_tokens": 0,
        "total_tokens": 0,
    }

    def _add_usage(u: dict | None) -> None:
        if not isinstance(u, dict):
            return
        for k in turn_usage:
            turn_usage[k] += int(u.get(k) or 0)

    def _usage_event_payload() -> dict:
        pt = turn_usage["prompt_tokens"]
        ct = turn_usage["cached_tokens"]
        return {
            "type": "usage",
            "model": model,
            "protocol": protocol,
            "rounds": llm_rounds,
            "tool_calls": total_tool_calls,
            "prompt_tokens": pt,
            "cached_tokens": ct,
            "cache_write_tokens": turn_usage["cache_write_tokens"],
            "completion_tokens": turn_usage["completion_tokens"],
            "reasoning_tokens": turn_usage["reasoning_tokens"],
            "total_tokens": turn_usage["total_tokens"],
            "cache_hit_rate": round(ct / pt, 4) if pt > 0 else 0.0,
            "effort_mode": effort_ctl.mode,
            "effort_used": effort_ctl.tier,
        }

    def _downgrade_native_search() -> bool:
        nonlocal ws_mode
        if ws_mode != "native":
            return False
        ws_mode = "api" if ws_plan["can_api"] else "off"
        if convo and convo[0].get("role") == "system":
            convo[0]["content"] = _build_system()
        for msg in convo:
            if isinstance(msg, dict) and "server_tool_calls" in msg:
                msg.pop("server_tool_calls", None)
        return True

    def _openai_payload(use_tools: bool, thinking: bool) -> dict:
        payload = {
            "model": model,
            "messages": convo,
            "stream": True,
        }
        if use_stream_usage:
            payload["stream_options"] = {"include_usage": True}
        if use_tools:
            payload["tools"] = _build_tools(prompt_lang)
            payload["tool_choice"] = "auto"
        cap = int(cfg.data.get("max_tokens") or 0)
        if cap > 0:
            payload["max_tokens"] = cap
        if thinking:
            payload["thinking"] = {"type": "enabled"}
            eff = effort_ctl.current_api_effort()
            if eff:
                payload["reasoning_effort"] = eff
        else:
            payload["temperature"] = cfg.data.get("temperature", 0.1)
        return payload

    def _anthropic_payload(use_tools: bool, thinking: bool) -> dict:
        system, msgs = _to_anthropic(convo)
        tools_list = _anthropic_tools(_build_tools(prompt_lang)) if use_tools else None
        if use_prompt_cache:
            sys_field, msgs_field, tools_field = _apply_anthropic_cache(system, msgs, tools_list)
        else:
            sys_field, msgs_field, tools_field = system, msgs, tools_list
        cap = int(cfg.data.get("max_tokens") or 0) or 8192
        payload = {
            "model": model,
            "messages": msgs_field,
            "stream": True,
            "max_tokens": cap,
        }
        if sys_field:
            payload["system"] = sys_field
        if tools_field:
            payload["tools"] = tools_field
        if thinking:
            ratio = effort_ctl.anthropic_budget_ratio()
            budget = max(1024, min(int(cap * ratio), cap - 256))
            payload["thinking"] = {"type": "enabled", "budget_tokens": budget}
            eff = effort_ctl.current_api_effort()
            if eff:
                payload["reasoning_effort"] = eff
        else:
            payload["temperature"] = cfg.data.get("temperature", 0.1)
        return payload

    def _consume_openai(payload: dict):
        nonlocal llm_rounds
        buf = ""
        reasoning = ""
        thought = False
        think_done = False
        think_t0 = 0.0
        think_seq = 0
        think_step_id = f"think_{llm_rounds}_{int(time.time() * 1000)}_0"
        calls: dict[int, dict] = {}
        server_tool_calls: list[dict] = []
        srv_started: dict[str, dict] = {}
        srv_done: set[str] = set()
        raw_usage: dict = {}
        split = _ThinkSplit()
        extra = prov_mod.extra_headers(base, protocol, key, oc_session)
        with _post_stream(chat_url, payload, key, extra_headers=extra or None) as resp:
            for choice in _iter_sse(resp, usage_sink=raw_usage):
                ste = choice.get("server_tool_event")
                if isinstance(ste, dict):
                    ste_type = str(ste.get("type") or "").lower()
                    call = ste.get("call") if isinstance(ste.get("call"), dict) else {}
                    cid = str(call.get("id") or f"srv_{ste.get('step', 0)}_{call.get('index', 0)}")
                    if ste_type == "step_reasoning_done":
                        if thought and not think_done:
                            emit({"type": "reasoning_done", "step_id": think_step_id, "duration_ms": max(0, int((time.monotonic() - think_t0) * 1000))})
                        thought = False
                        think_done = False
                        think_seq += 1
                        think_step_id = f"think_{llm_rounds}_{int(time.time() * 1000)}_{think_seq}"
                    elif ste_type == "call_started":
                        tname, label, is_fetch = _srv_call_meta(call, lang=prompt_lang)
                        srv_started[cid] = {"name": tname, "label": label, "is_fetch": is_fetch}
                        if thought and not think_done:
                            emit({"type": "reasoning_done", "step_id": think_step_id, "duration_ms": max(0, int((time.monotonic() - think_t0) * 1000))})
                        thought = False
                        think_done = False
                        think_seq += 1
                        think_step_id = f"think_{llm_rounds}_{int(time.time() * 1000)}_{think_seq}"
                        emit({"type": "tool", "name": tname, "call_id": cid, "args": {"query": label, "engine": "deepseek"}})
                    elif ste_type == "call_completed":
                        info = srv_started.get(cid)
                        if not info:
                            tname, label, is_fetch = _srv_call_meta(call, lang=prompt_lang)
                            info = {"name": tname, "label": label, "is_fetch": is_fetch}
                            srv_started[cid] = info
                            emit({"type": "tool", "name": tname, "call_id": cid, "args": {"query": label, "engine": "deepseek"}})
                        srcs = _srv_call_sources(call)
                        if srcs:
                            emit_web_sources(srcs)
                        ok_srv = str(call.get("status") or "completed").lower() != "failed"
                        n_src = len(srcs)
                        note = (
                            (f"{n_src} pages" if prompt_lang == "en" else f"{n_src} 条网页")
                            if n_src
                            else (("Read" if prompt_lang == "en" else "已读取") if (info["is_fetch"] and ok_srv) else (("Done" if prompt_lang == "en" else "完成") if ok_srv else ("Failed" if prompt_lang == "en" else "失败")))
                        )
                        srv_done.add(cid)
                        thought = False
                        emit({
                            "type": "tool_result",
                            "call_id": cid,
                            "query": info["label"],
                            "count": n_src or (1 if ok_srv else 0),
                            "exit": 0 if ok_srv else 1,
                            "note": note,
                        })

                delta = choice.get("delta") or choice.get("message") or {}
                stc = (
                    delta.get("server_tool_calls")
                    or choice.get("server_tool_calls")
                    or (choice.get("message") or {}).get("server_tool_calls")
                )
                if isinstance(stc, list) and stc:
                    server_tool_calls = stc
                    for idx_c, c_obj in enumerate(_iter_server_calls(stc)):
                        cid = str(c_obj.get("id") or f"srv_final_{idx_c}")
                        srcs = _srv_call_sources(c_obj)
                        if srcs:
                            emit_web_sources(srcs)
                        if cid not in srv_done:
                            tname, label, is_fetch = _srv_call_meta(c_obj, lang=prompt_lang)
                            if cid not in srv_started:
                                emit({"type": "tool", "name": tname, "call_id": cid, "args": {"query": label, "engine": "deepseek"}})
                            ok_srv = str(c_obj.get("status") or "completed").lower() != "failed"
                            n_src = len(srcs)
                            note = (
                                (f"{n_src} pages" if prompt_lang == "en" else f"{n_src} 条网页")
                                if n_src
                                else (("Read" if prompt_lang == "en" else "已读取") if (is_fetch and ok_srv) else (("Done" if prompt_lang == "en" else "完成") if ok_srv else ("Failed" if prompt_lang == "en" else "失败")))
                            )
                            srv_done.add(cid)
                            emit({
                                "type": "tool_result",
                                "call_id": cid,
                                "query": label,
                                "count": n_src or (1 if ok_srv else 0),
                                "exit": 0 if ok_srv else 1,
                                "note": note,
                            })

                anns = (
                    delta.get("annotations")
                    or choice.get("annotations")
                    or (choice.get("message") or {}).get("annotations")
                )
                if isinstance(anns, list) and anns:
                    cited_srcs = web_search_mod.extract_annotations_sources(anns)
                    if cited_srcs:
                        emit_web_sources(cited_srcs)

                rc = _delta_reasoning(delta) + _delta_reasoning(choice)
                text, hid_parts = _content_channels(delta.get("content"))
                if hid_parts:
                    rc += hid_parts
                if _think_channel(delta) and text:
                    rc += text
                    text = ""
                vis, hidden = split.feed(text)
                if hidden:
                    rc += hidden
                if rc:
                    reasoning += rc
                    if not thought:
                        thought = True
                        think_done = False
                        think_t0 = time.monotonic()
                        emit({"type": "thinking", "step_id": think_step_id})
                    emit({"type": "reasoning_delta", "step_id": think_step_id, "text": rc})
                if vis:
                    if thought and not think_done:
                        think_done = True
                        emit({"type": "reasoning_done", "step_id": think_step_id, "duration_ms": max(0, int((time.monotonic() - think_t0) * 1000))})
                    buf += vis
                    emit({"type": "delta", "text": vis})
                for tc in delta.get("tool_calls") or []:
                    idx = tc.get("index", 0)
                    slot = calls.setdefault(idx, {"id": "", "name": "", "args": ""})
                    if tc.get("id"):
                        slot["id"] = tc["id"]
                    fn = tc.get("function") or {}
                    if fn.get("name"):
                        slot["name"] = fn["name"]
                    if fn.get("arguments"):
                        slot["args"] += fn["arguments"]
        vis, hidden = split.flush()
        if hidden:
            reasoning += hidden
            if not thought:
                thought = True
                think_done = False
                think_t0 = time.monotonic()
                emit({"type": "thinking", "step_id": think_step_id})
            emit({"type": "reasoning_delta", "step_id": think_step_id, "text": hidden})
        if vis:
            if thought and not think_done:
                think_done = True
                emit({"type": "reasoning_done", "step_id": think_step_id, "duration_ms": max(0, int((time.monotonic() - think_t0) * 1000))})
            buf += vis
            emit({"type": "delta", "text": vis})
        if thought and not think_done:
            think_done = True
            emit({"type": "reasoning_done", "step_id": think_step_id, "duration_ms": max(0, int((time.monotonic() - think_t0) * 1000))})
        if reasoning:
            emit({"type": "reasoning", "step_id": think_step_id, "text": reasoning})
        if server_tool_calls:
            emit({"type": "server_tool_calls", "items": server_tool_calls})
        llm_rounds += 1
        if raw_usage:
            _add_usage(udb_mod.extract_llm_usage(raw_usage, "openai"))
        return buf, calls, reasoning, server_tool_calls

    def _consume_anthropic(payload: dict):
        nonlocal llm_rounds
        buf = ""
        reasoning = ""
        thought = False
        think_done = False
        think_t0 = 0.0
        think_step_id = f"think_{llm_rounds}_{int(time.time() * 1000)}"
        calls: dict[int, dict] = {}
        index_map: dict[int, int] = {}
        srv_blocks: dict[int, dict] = {}
        srv_by_id: dict[str, dict] = {}
        raw_usage: dict = {}
        next_idx = 0
        extra = prov_mod.extra_headers(base, protocol, key, oc_session)

        def _flush_srv_block(slot: dict) -> None:
            if slot.get("emitted"):
                return
            try:
                inp = json.loads(slot.get("args") or "{}") if slot.get("args") else {}
            except ValueError:
                inp = {}
            if not isinstance(inp, dict):
                inp = {}
            is_fetch = bool(slot.get("is_fetch"))
            if is_fetch:
                label = web_search_mod.action_label("web_fetch", {"url": inp.get("url") or ""}, lang=prompt_lang)
            else:
                q = inp.get("query") or ""
                if not q and isinstance(inp.get("queries"), list):
                    q = " / ".join(str(x).strip() for x in inp["queries"] if str(x).strip())
                label = (str(q).strip() or "联网搜索")[:80]
            slot["label"] = label
            slot["emitted"] = True
            emit({"type": "tool", "name": slot["name"], "call_id": slot["id"], "args": {"query": label, "engine": "deepseek"}})

        with _post_stream(chat_url, payload, key, extra_headers=extra) as resp:
            for _ev, obj in _iter_event_sse(resp):
                typ = obj.get("type") or _ev
                if typ == "message_start":
                    msg_u = (obj.get("message") or {}).get("usage")
                    if isinstance(msg_u, dict):
                        raw_usage.update(msg_u)
                elif typ == "message_delta":
                    du = obj.get("usage")
                    if isinstance(du, dict):
                        raw_usage.update(du)
                elif typ == "content_block_start":
                    block = obj.get("content_block") or {}
                    bidx = obj.get("index", 0)
                    btype = block.get("type")
                    if btype in ("thinking", "reasoning"):
                        if not thought:
                            thought = True
                            think_done = False
                            think_t0 = time.monotonic()
                            emit({"type": "thinking", "step_id": think_step_id})
                    elif btype == "tool_use":
                        i = next_idx
                        next_idx += 1
                        index_map[bidx] = i
                        args = ""
                        if isinstance(block.get("input"), dict) and block["input"]:
                            args = json.dumps(block["input"], ensure_ascii=False)
                        calls[i] = {
                            "id": block.get("id") or "",
                            "name": block.get("name") or "",
                            "args": args,
                        }
                    elif btype == "server_tool_use":
                        thought = False
                        bname = str(block.get("name") or "")
                        is_fetch = ("fetch" in bname.lower() or "read_url" in bname.lower())
                        cid = str(block.get("id") or f"srv_a_{bidx}")
                        args = ""
                        if isinstance(block.get("input"), dict) and block["input"]:
                            args = json.dumps(block["input"], ensure_ascii=False)
                        slot = {
                            "id": cid,
                            "name": "web_fetch" if is_fetch else "web_search",
                            "is_fetch": is_fetch,
                            "args": args,
                            "label": ("Read Page" if prompt_lang == "en" else "读取网页") if is_fetch else ("Web Search" if prompt_lang == "en" else "联网搜索"),
                            "emitted": False,
                        }
                        srv_blocks[bidx] = slot
                        srv_by_id[cid] = slot
                        if args:
                            _flush_srv_block(slot)
                    elif btype in ("web_search_tool_result", "web_fetch_tool_result"):
                        thought = False
                        cid = str(block.get("tool_use_id") or "")
                        slot = srv_by_id.get(cid)
                        if slot and not slot.get("emitted"):
                            _flush_srv_block(slot)
                        content = block.get("content")
                        is_err = isinstance(content, dict) and str(content.get("type") or "").endswith("_error")
                        srcs: list[dict] = []
                        if isinstance(content, list):
                            for item in content:
                                ns = web_search_mod.normalize_web_source(item, cited=False)
                                if ns:
                                    srcs.append(ns)
                        elif isinstance(content, dict) and not is_err:
                            inner = content.get("content") if isinstance(content.get("content"), dict) else {}
                            ns = web_search_mod.normalize_web_source(
                                {
                                    "url": content.get("url") or inner.get("url") or "",
                                    "title": content.get("title") or inner.get("title") or "",
                                    "date": content.get("retrieved_at") or "",
                                },
                                cited=False,
                            )
                            if ns:
                                srcs.append(ns)
                        if srcs:
                            emit_web_sources(srcs)
                        is_fetch_res = (btype == "web_fetch_tool_result") or bool(slot and slot.get("is_fetch"))
                        note = (
                            ("Failed" if prompt_lang == "en" else "失败")
                            if is_err
                            else ((f"{len(srcs)} pages" if prompt_lang == "en" else f"{len(srcs)} 条网页") if (srcs and not is_fetch_res) else (("Read" if prompt_lang == "en" else "已读取") if is_fetch_res else ("Done" if prompt_lang == "en" else "完成")))
                        )
                        emit({
                            "type": "tool_result",
                            "call_id": cid,
                            "query": (slot or {}).get("label") or (("Read Page" if prompt_lang == "en" else "读取网页") if is_fetch_res else ("Web Search" if prompt_lang == "en" else "联网搜索")),
                            "count": len(srcs) or (0 if is_err else 1),
                            "exit": 1 if is_err else 0,
                            "note": note,
                        })
                elif typ == "content_block_delta":
                    delta = obj.get("delta") or {}
                    dtyp = delta.get("type")
                    bidx = obj.get("index", 0)
                    if dtyp == "text_delta":
                        text = delta.get("text") or ""
                        if text:
                            if thought and not think_done:
                                think_done = True
                                emit({"type": "reasoning_done", "step_id": think_step_id, "duration_ms": max(0, int((time.monotonic() - think_t0) * 1000))})
                            buf += text
                            emit({"type": "delta", "text": text})
                    elif dtyp in ("thinking_delta", "reasoning_delta"):
                        piece = delta.get("thinking") or delta.get("text") or delta.get("reasoning") or ""
                        if piece:
                            reasoning += piece
                            if not thought:
                                thought = True
                                think_done = False
                                think_t0 = time.monotonic()
                                emit({"type": "thinking", "step_id": think_step_id})
                            emit({"type": "reasoning_delta", "step_id": think_step_id, "text": piece})
                    elif dtyp == "input_json_delta":
                        i = index_map.get(bidx)
                        if i is not None:
                            calls[i]["args"] += delta.get("partial_json") or ""
                        elif bidx in srv_blocks:
                            srv_blocks[bidx]["args"] += delta.get("partial_json") or ""
                    elif dtyp == "citations_delta":
                        cit = delta.get("citation")
                        if isinstance(cit, dict):
                            cited_srcs = web_search_mod.extract_annotations_sources([cit])
                            if cited_srcs:
                                emit_web_sources(cited_srcs)
                elif typ == "content_block_stop":
                    bidx = obj.get("index", 0)
                    slot = srv_blocks.get(bidx)
                    if slot and not slot.get("emitted"):
                        _flush_srv_block(slot)
                elif typ == "error":
                    err = obj.get("error") or obj
                    msg = err.get("message") if isinstance(err, dict) else str(err)
                    emit({"type": "error", "message": f"接口错误: {msg}"})
                    emit({"type": "done"})
                    raise ChatCancelled()
        if thought and not think_done:
            think_done = True
            emit({"type": "reasoning_done", "step_id": think_step_id, "duration_ms": max(0, int((time.monotonic() - think_t0) * 1000))})
        if reasoning:
            emit({"type": "reasoning", "step_id": think_step_id, "text": reasoning})
        llm_rounds += 1
        if raw_usage:
            _add_usage(udb_mod.extract_llm_usage(raw_usage, "anthropic"))
        return buf, calls, reasoning, []

    def call_model(use_tools: bool):
        nonlocal use_stream_usage, use_prompt_cache
        last_detail = ""
        last_code = 0
        want_think = meta.get("reasoning") is not False
        tries = (True, False) if want_think else (False,)
        for thinking in tries:
            downgraded_here = False
            while True:
                retry_after_downgrade = False
                for attempt in range(3):
                    try:
                        if protocol == "anthropic":
                            return _consume_anthropic(_anthropic_payload(use_tools, thinking))
                        return _consume_openai(_openai_payload(use_tools, thinking))
                    except urllib.error.HTTPError as e:
                        last_code = e.code
                        last_detail = prov_mod.http_error_text(e)
                        if (
                            protocol != "anthropic"
                            and use_stream_usage
                            and _looks_like_stream_options_error(e.code, last_detail)
                        ):
                            use_stream_usage = False
                            retry_after_downgrade = True
                            break
                        if (
                            protocol == "anthropic"
                            and use_prompt_cache
                            and _looks_like_cache_control_error(e.code, last_detail)
                        ):
                            use_prompt_cache = False
                            retry_after_downgrade = True
                            break
                        if (
                            use_tools
                            and ws_mode == "native"
                            and not downgraded_here
                            and (_looks_like_native_search_error(e.code, last_detail) or not thinking)
                            and e.code in (400, 422)
                        ):
                            downgraded_here = True
                            if _downgrade_native_search():
                                retry_after_downgrade = True
                                break
                        if thinking and e.code in (400, 422):
                            break
                        emit({"type": "error", "message": f"接口错误 {e.code}: {last_detail}"})
                        emit({"type": "done"})
                        raise ChatCancelled()
                    except Exception as e:
                        if attempt < 2 and prov_mod.is_transient_ssl(e):
                            time.sleep(0.4 * (attempt + 1))
                            continue
                        raise
                if retry_after_downgrade:
                    continue
                break
        emit({"type": "error", "message": f"接口错误 {last_code}: {last_detail}"})
        emit({"type": "done"})
        raise ChatCancelled()

    next_no = max((s["n"] for s in prior), default=0) + 1
    used: set[int] = {s["chunk_id"] for s in prior}
    last_had_tools = False
    used_browser = False

    try:
        for _round in range(max_rounds):
            try:
                content_buf, tool_calls, reasoning, server_tool_calls = call_model(True)
            except ChatCancelled:
                raise
            except urllib.error.HTTPError as e:
                emit({"type": "error", "message": f"接口错误 {e.code}: {prov_mod.http_error_text(e)}"})
                emit({"type": "done"})
                return
            except Exception as e:                  # noqa: BLE001
                emit({"type": "error", "message": f"连接失败: {prov_mod.network_error_text(e)}"})
                emit({"type": "done"})
                return

            if not tool_calls:
                last_had_tools = False
                break
            last_had_tools = True

            ordered = [tool_calls[k] for k in sorted(tool_calls)]
            total_tool_calls += len(ordered)
            has_ask = any((s.get("name") or "") == "ask_user" for s in ordered)
            cb_trim = content_buf.strip()
            if cb_trim and not has_ask and len(cb_trim) < 60 and "```" not in cb_trim and "\n" not in cb_trim:
                emit({"type": "reset"})

            asst = {
                "role": "assistant",
                "content": content_buf or "",
                "tool_calls": [
                    {
                        "id": s["id"] or f"call_{i}",
                        "type": "function",
                        "function": {"name": s["name"], "arguments": s["args"] or "{}"},
                    }
                    for i, s in enumerate(ordered)
                ],
            }
            if reasoning:
                asst["reasoning_content"] = reasoning
            if server_tool_calls and protocol == "openai":
                asst["server_tool_calls"] = server_tool_calls
            convo.append(asst)

            def _preview_input(raw) -> dict:
                if not isinstance(raw, dict):
                    return {}
                out = {}
                for k, v in raw.items():
                    if str(k).lower() in ("api_key", "api_secret", "token", "authorization", "password"):
                        out[k] = "***"
                        continue
                    if isinstance(v, str):
                        out[k] = v if len(v) <= 220 else (v[:217] + "...")
                    elif isinstance(v, (int, float, bool)) or v is None:
                        out[k] = v
                    elif isinstance(v, (list, dict)):
                        try:
                            s = json.dumps(v, ensure_ascii=False)
                            out[k] = v if len(s) <= 220 else (s[:217] + "...")
                        except Exception:
                            out[k] = str(v)[:220]
                    else:
                        out[k] = str(v)[:220]
                return out

            def _preview_output(raw_text: str) -> str:
                s = str(raw_text or "").strip()
                if not s:
                    return ""
                if len(s) <= 420:
                    return s
                return s[:417] + "..."

            tool_t0: dict[str, float] = {}

            def _emit_tool_start(cid: str, tname: str, targs: dict, raw_args=None) -> None:
                tool_t0[cid] = time.monotonic()
                emit({
                    "type": "tool",
                    "name": tname,
                    "call_id": cid,
                    "args": targs,
                    "input": _preview_input(raw_args if raw_args is not None else targs),
                })

            def _emit_tool_end(
                cid: str,
                query: str,
                count: int = 0,
                exit_code: int | None = 0,
                note: str = "",
                output_text: str = "",
                ok: bool | None = None,
            ) -> None:
                t0 = tool_t0.pop(cid, None)
                dur = max(0, int((time.monotonic() - t0) * 1000)) if t0 is not None else 0
                is_err = (ok is False) or (ok is None and exit_code is not None and exit_code != 0)
                payload = {
                    "type": "tool_result",
                    "call_id": cid,
                    "query": query,
                    "count": count,
                    "status": "error" if is_err else "done",
                    "duration_ms": dur,
                }
                if exit_code is not None:
                    payload["exit"] = exit_code
                if note:
                    payload["note"] = note
                prev = _preview_output(output_text)
                if prev:
                    payload["output_preview"] = prev
                emit(payload)

            ask_qs: list[dict] = []
            pending_images: list[dict] = []
            convo_before_tools = len(convo)
            for i, slot in enumerate(ordered):
                call_id = slot["id"] or f"call_{_round}_{i}"
                name = slot["name"] or "search_docs"
                try:
                    args = json.loads(slot["args"] or "{}")
                except ValueError:
                    args = {}
                if name == "ask_user":
                    ask_qs.extend(_normalize_ask(args))
                    continue

                if name in ("web_search", "web_fetch"):
                    label = web_search_mod.action_label(name, args, lang=prompt_lang)
                    _emit_tool_start(call_id, name, {"query": label, "engine": ws_plan.get("protocol") or "deepseek"}, args)
                    try:
                        text, ok_ws, note_ws, cnt_ws, wsrcs = web_search_mod.run_web_search_tool(
                            name,
                            args,
                            ws_plan["api_base"],
                            ws_plan["api_key"],
                            default_count=ws_plan["count"],
                            ori_question=last_user_q,
                            protocol=ws_plan.get("protocol") or "deepseek",
                            provider_name=ws_plan.get("provider_name") or "",
                        )
                    except Exception as e:
                        text, ok_ws, note_ws, cnt_ws, wsrcs = f"Error: {e}", False, "失败", 0, []
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                    if wsrcs:
                        emit_web_sources(wsrcs)
                    _emit_tool_end(call_id, label, count=cnt_ws, exit_code=0 if ok_ws else 1, note=note_ws, output_text=text, ok=ok_ws)
                    continue

                if name in ("search_news", "entity_brief", "news_digest"):
                    label = news_tool_mod.action_label(name, args, lang=prompt_lang)
                    _emit_tool_start(call_id, name, {"query": label}, args)
                    try:
                        text, ok_n, note, cnt_n = news_tool_mod.run_news_tool(name, args, news_mgr)
                    except Exception as e:
                        text, ok_n, note, cnt_n = f"Error: {e}", False, "失败", 0
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                    _emit_tool_end(call_id, label, count=cnt_n, exit_code=0 if ok_n else 1, note=note, output_text=text, ok=ok_n)
                    continue

                if name in ("market_query", "macro_query", "quant_backtest", "quant_factor_eval"):
                    label = market_tool_mod.action_label(name, args, lang=prompt_lang)
                    _emit_tool_start(call_id, name, {"query": label}, args)
                    try:
                        if name in ("quant_backtest", "quant_factor_eval"):
                            text, ok_m, note, cnt_m = market_tool_mod.run_quant_tool(name, args, quant_mgr)
                        else:
                            text, ok_m, note, cnt_m = market_tool_mod.run_market_tool(name, args, market_mgr)
                    except Exception as e:
                        text, ok_m, note, cnt_m = f"Error: {e}", False, "失败", 0
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                    _emit_tool_end(call_id, label, count=cnt_m, exit_code=0 if ok_m else 1, note=note, output_text=text, ok=ok_m)
                    continue

                if name == "render_visual":
                    vmode = str(args.get("mode") or "").strip().lower()
                    vwtype = str(args.get("widget_type") or "").strip()
                    if rail_mode and vmode == "cite_widget" and vwtype == "pro_kline":
                        # Sidebar mode: never duplicate SuperChart in chat. Convert the citation
                        # request into a direct operation on the visible main SuperChart.
                        vcfg = args.get("config") if isinstance(args.get("config"), dict) else {}
                        secid_v = str(vcfg.get("secid") or "").strip()
                        if secid_v:
                            cc_args = {
                                "action": "set_symbol",
                                "target": "main",
                                "secid": secid_v,
                                "name": str(vcfg.get("name") or ""),
                            }
                            if vcfg.get("interval"):
                                cc_args["interval"] = str(vcfg.get("interval"))
                            if vcfg.get("adj"):
                                cc_args["adj"] = str(vcfg.get("adj"))
                            label = widget_mod.chart_control_action_label(cc_args, lang=prompt_lang)
                            _emit_tool_start(call_id, "chart_control", {"query": label}, cc_args)
                            try:
                                text_c, ok_c, note_c, _payload_c = widget_mod.run_chart_control(cc_args, market_mgr=market_mgr)
                            except Exception as e:
                                text_c, ok_c, note_c = f"Error: {e}", False, "失败"
                            text = "[side_panel mode] 侧栏对话不内嵌/引用 K 线卡片，已直接操作主超级图表：\n" + text_c
                            convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                            _emit_tool_end(call_id, label, count=1 if ok_c else 0, exit_code=0 if ok_c else 1, note=note_c, output_text=text_c, ok=ok_c)
                        else:
                            label = widget_mod.action_label(args, lang=prompt_lang)
                            _emit_tool_start(call_id, name, {"query": label}, args)
                            text = (
                                "[side_panel mode] 侧栏对话不内嵌/引用 SuperChart K 线卡片。"
                                "请改用 chart_control(target=\"main\") 直接读取或操作旁边的主超级图表"
                                "（action=\"state\" / \"set_symbol\" / \"set_interval\" / \"add_indicator\" / \"set_pine\" 等）或 kline_draw，再用文字说明。"
                            )
                            convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                            _emit_tool_end(call_id, label, count=0, exit_code=1, note="已改为直接操作主图", output_text=text, ok=False)
                        continue
                    label = widget_mod.action_label(args, lang=prompt_lang)
                    _emit_tool_start(call_id, name, {"query": label}, args)
                    try:
                        text, ok_v, note_v, visual_obj = widget_mod.run_render_visual(args, cfg, widget_store, ctx=widget_ctx)
                    except Exception as e:
                        text, ok_v, note_v, visual_obj = f"Error: {e}", False, "失败", None
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                    if ok_v and visual_obj:
                        emit({"type": "visual", "visual": visual_obj})
                        if visual_obj.get("updatedExisting") and visual_obj.get("savedWidgetId") and widget_store is not None:
                            rec_u = widget_store.get_item(visual_obj["savedWidgetId"])
                            if rec_u:
                                emit({"type": "widget_updated", "widget": rec_u, "visual": visual_obj})
                    _emit_tool_end(call_id, label, count=1 if ok_v else 0, exit_code=0 if ok_v else 1, note=note_v, output_text=text, ok=ok_v)
                    continue

                if name == "manage_widget":
                    label = widget_mod.manage_action_label(args, lang=prompt_lang)
                    _emit_tool_start(call_id, name, {"query": label}, args)
                    try:
                        text, ok_w, note_w, payload_w = widget_mod.run_manage_widget(args, cfg, widget_store, ctx=widget_ctx)
                    except Exception as e:
                        text, ok_w, note_w, payload_w = f"Error: {e}", False, "失败", None
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                    if ok_w and isinstance(payload_w, dict):
                        if payload_w.get("widget"):
                            emit({"type": "widget_updated", "widget": payload_w["widget"], "visual": payload_w.get("visual")})
                        if payload_w.get("visual"):
                            emit({"type": "visual", "visual": payload_w["visual"]})
                        if payload_w.get("deletedId"):
                            emit({"type": "widget_deleted", "widgetId": payload_w["deletedId"]})
                    _emit_tool_end(call_id, label, count=1 if ok_w else 0, exit_code=0 if ok_w else 1, note=note_w, output_text=text, ok=ok_w)
                    continue

                if name == "chart_control":
                    if rail_mode:
                        tgt = str((args or {}).get("target") or "").strip().lower()
                        if not tgt or tgt == "active":
                            args = dict(args or {})
                            args["target"] = "main"
                    label = widget_mod.chart_control_action_label(args, lang=prompt_lang)
                    _emit_tool_start(call_id, name, {"query": label}, args)
                    try:
                        text_c, ok_c, note_c, payload_c = widget_mod.run_chart_control(args, market_mgr=market_mgr)
                    except Exception as e:
                        text_c, ok_c, note_c, payload_c = f"Error: {e}", False, "失败", None
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text_c})
                    _emit_tool_end(call_id, label, count=1 if ok_c else 0, exit_code=0 if ok_c else 1, note=note_c, output_text=text_c, ok=ok_c)
                    continue

                if name == "kline_draw":
                    label = widget_mod.kline_draw_action_label(args, lang=prompt_lang)
                    _emit_tool_start(call_id, name, {"query": label}, args)
                    try:
                        text, ok_d, note_d, payload_d = widget_mod.run_kline_draw(args, market_mgr)
                    except Exception as e:
                        text, ok_d, note_d, payload_d = f"Error: {e}", False, "失败", None
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                    if ok_d and isinstance(payload_d, dict) and payload_d.get("secid"):
                        emit({
                            "type": "kline_drawings_updated",
                            "secid": payload_d["secid"],
                            "interval": payload_d.get("interval") or "1d",
                            "drawings": payload_d.get("drawings") or [],
                        })
                    _emit_tool_end(
                        call_id,
                        label,
                        count=len(payload_d.get("drawings") or []) if (ok_d and isinstance(payload_d, dict)) else 0,
                        exit_code=0 if ok_d else 1,
                        note=note_d,
                        output_text=text,
                        ok=ok_d,
                    )
                    continue

                if name == "call_api":
                    label = api_mod.action_label(args, lang=prompt_lang)
                    act = str(args.get("action") or "request").strip().lower()
                    _emit_tool_start(call_id, "call_api", {"action": act, "query": label}, args)
                    try:
                        text, ok_api, note = api_mod.run_call_api(args, cfg)
                    except Exception as e:
                        text, ok_api, note = json.dumps({"ok": False, "error": str(e)}, ensure_ascii=False), False, "失败"
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                    _emit_tool_end(call_id, label, count=1 if ok_api else 0, exit_code=0 if ok_api else 1, note=note, output_text=text, ok=ok_api)
                    continue

                if name == "browser":
                    used_browser = True
                    act_b = str(args.get("action") or "status").strip()
                    label = browser_mod.action_label(args, lang=prompt_lang)
                    _emit_tool_start(call_id, "browser", {"action": act_b, "query": label}, args)
                    emit({
                        "type": "browser_panel",
                        "state": "waiting_human" if act_b == "wait_for_human" else "active",
                        "action": act_b,
                        "label": label,
                        "reason": str(args.get("reason") or "") if act_b == "wait_for_human" else "",
                    })
                    try:
                        text, ok_b, shot_img = browser_mod.run_browser(args)
                    except Exception as e:
                        text, ok_b, shot_img = f"Error: {e}", False, None
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                    if shot_img and meta.get("image"):
                        pending_images.append(shot_img)
                    _emit_tool_end(call_id, label, count=1 if ok_b else 0, exit_code=0 if ok_b else 1, note="完成" if ok_b else "失败", output_text=text, ok=ok_b)
                    continue

                if name == "pwsh":
                    label = (args.get("command") or args.get("description") or "").strip()
                    _emit_tool_start(call_id, name, {"command": label, "query": label}, args)
                    try:
                        text, code = shell_mod.run_pwsh(args, shell_cwd)
                    except shell_mod.ShellError as e:
                        text, code = f"Error: {e}", None
                    except Exception as e:
                        text, code = f"Error: {e}", None
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                    note = "完成" if code == 0 else ("失败" if code is not None else "未执行")
                    _emit_tool_end(call_id, label, count=1 if code == 0 else 0, exit_code=code, note=note, output_text=text, ok=(code == 0))
                    continue

                if name in ("read_doc", "read_regulation"):
                    label = (args.get("title") or args.get("doc_no") or args.get("query") or "").strip()
                    _emit_tool_start(call_id, "read_doc", {"title": label, "query": label}, args)
                    try:
                        note, kept, rest = _prepare_read(con, args, used, cfg)
                    except Exception as e:
                        err_t = f"读取失败: {e}"
                        convo.append({"role": "tool", "tool_call_id": call_id, "content": err_t})
                        _emit_tool_end(call_id, label, count=0, exit_code=1, note="读取失败", output_text=err_t, ok=False)
                        continue
                    if not kept:
                        convo.append({"role": "tool", "tool_call_id": call_id, "content": note})
                        _emit_tool_end(call_id, label, count=0, exit_code=0, note="无内容", output_text=note, ok=True)
                        continue
                    body, sources = _format_results(kept, next_no)
                    for c in kept:
                        used.add(c["chunk_id"])
                    next_no += len(kept)
                    extra = ""
                    if rest:
                        extra = (
                            f"\n\n还有 {len(rest)} 段未展开。如需继续阅读，再次调用 read_doc "
                            "并带上 article 或 query。\n" + _doc_catalog(rest[:40])
                        )
                    full_read = note + "\n\n" + body + extra
                    convo.append({
                        "role": "tool",
                        "tool_call_id": call_id,
                        "content": full_read,
                    })
                    _emit_tool_end(call_id, label, count=len(kept), exit_code=0, note=f"{len(kept)} 段", output_text=note, ok=True)
                    emit({"type": "sources", "items": sources})
                    continue

                query = (args.get("query") or "").strip()
                dept = (args.get("dept") or "").strip()
                doc_type = (args.get("doc_type") or "").strip()
                _emit_tool_start(call_id, "search_docs", {"query": query, "dept": dept, "doc_type": doc_type}, args)

                if name not in ("search_docs", "search_regulations", ""):
                    known = "search_docs、read_doc、ask_user"
                    if ws_mode == "api":
                        known += "、web_search、web_fetch"
                    if shell_mod.enabled(cfg):
                        known += "、pwsh"
                    if browser_mod.enabled(cfg):
                        known += "、browser"
                    if api_mod.enabled(cfg):
                        known += "、call_api"
                    if news_mgr is not None and news_tool_mod.enabled(cfg):
                        known += "、search_news、entity_brief、news_digest"
                    if market_mgr is not None and market_tool_mod.enabled(cfg):
                        known += "、market_query、macro_query、quant_backtest、quant_factor_eval"
                    known += "、render_visual、manage_widget、kline_draw、chart_control"
                    unk_msg = f"未知工具 {name}。可用 {known}。"
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": unk_msg})
                    _emit_tool_end(call_id, query or name, count=0, exit_code=1, note="未知工具", output_text=unk_msg, ok=False)
                    continue

                if not query:
                    empty_msg = "检索关键词为空，请给出 2-10 字的短词。"
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": empty_msg})
                    _emit_tool_end(call_id, "", count=0, exit_code=1, note="空关键词", output_text=empty_msg, ok=False)
                    continue

                try:
                    items = search_mod.search(con, query, dept=dept, doc_type=doc_type, limit=TOOL_LIMIT, cfg=cfg)
                except Exception as e:
                    err_s = f"检索失败: {e}"
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": err_s})
                    _emit_tool_end(call_id, query, count=0, exit_code=1, note="检索失败", output_text=err_s, ok=False)
                    continue

                fresh = [c for c in items if c["chunk_id"] not in used]
                if not fresh:
                    no_msg = f"关键词「{query}」没有检索到新的片段，请换一个词。"
                    convo.append({"role": "tool", "tool_call_id": call_id, "content": no_msg})
                    _emit_tool_end(call_id, query, count=0, exit_code=0, note="0 条", output_text=no_msg, ok=True)
                    continue

                text, sources = _format_results(fresh, next_no)
                for c in fresh:
                    used.add(c["chunk_id"])
                next_no += len(fresh)
                convo.append({"role": "tool", "tool_call_id": call_id, "content": text})
                _emit_tool_end(call_id, query, count=len(fresh), exit_code=0, note=f"{len(fresh)} 条", output_text=text, ok=True)
                emit({"type": "sources", "items": sources})
                if not has_ask and _round >= max_rounds // 2:
                    convo.append({
                        "role": "user",
                        "content": "若现有信息已足够作答，请直接给出结论；不要重复检索相同的词。",
                    })

            effort_ctl.observe_round(ordered, convo[convo_before_tools:])

            if pending_images:
                _prune_old_browser_screenshots(convo)
                convo.append({
                    "role": "user",
                    "content": _user_content(_BROWSER_SHOT_TAG, pending_images),
                })

            if ask_qs:
                if turn_usage["prompt_tokens"] > 0 or turn_usage["completion_tokens"] > 0:
                    emit(_usage_event_payload())
                emit({"type": "ask", "questions": ask_qs[:3]})
                emit({"type": "done"})
                return
            if has_ask:
                for i, slot in enumerate(ordered):
                    if (slot.get("name") or "") != "ask_user":
                        continue
                    convo.append({
                        "role": "tool",
                        "tool_call_id": slot["id"] or f"call_{i}",
                        "content": "Invalid ask_user payload: each question requires `prompt` and at least 2 options. Call `ask_user` again matching the user's language.",
                    })
                continue

        if last_had_tools:
            convo.append({
                "role": "user",
                "content": "Answer directly using the information already gathered; do not call additional tools.",
            })
            try:
                call_model(False)
            except ChatCancelled:
                raise
            except Exception as e:
                emit({"type": "error", "message": f"生成回答失败: {e}"})

        if turn_usage["prompt_tokens"] > 0 or turn_usage["completion_tokens"] > 0:
            emit(_usage_event_payload())
        emit({"type": "done"})
    except ChatCancelled:
        return
    finally:
        if turn_usage["prompt_tokens"] > 0 or turn_usage["completion_tokens"] > 0:
            udb_mod.record_llm_usage(
                con,
                source="chat",
                provider=str((ch or {}).get("name") or (ch or {}).get("id") or ""),
                protocol=protocol,
                model=model,
                usage=turn_usage,
                elapsed_ms=int((time.monotonic() - run_t0) * 1000),
                rounds=max(1, llm_rounds),
                meta={
                    "tool_calls": total_tool_calls,
                    "ws_mode": ws_mode,
                    "effort_mode": effort_ctl.mode,
                    "effort_used": effort_ctl.tier,
                },
            )
        if used_browser:
            try:
                emit({"type": "browser_panel", "state": "session_end"})
            except Exception:
                pass
        if browser_mod.enabled(cfg):
            browser_mod.notify_session_end(used_browser)


_TITLE_SYSTEM = (
    "Summarize the first exchange into a concise title in the user's language "
    "(Chinese: <=16 chars; English: 3-6 words, <=42 chars). "
    "Output ONLY the title with no quotes, trailing punctuation, or explanation."
)
_TITLE_SYSTEM_EN = _TITLE_SYSTEM


def fallback_title(question: str, lang: str = "zh") -> str:
    s = re.sub(r"\s+", " ", question or "").strip()
    s = re.sub(r"^【附件：[^】]*】", "", s).strip()
    if not s:
        return "New Chat" if lang == "en" else "新对话"
    limit = 42 if lang == "en" else 18
    if len(s) <= limit:
        return s
    return s[:limit].rstrip("，。、；,. ")


def _clean_title(text: str, lang: str = "zh") -> str:
    s = re.sub(r"(?is)<think>[\s\S]*?</think>", "", text or "")
    s = re.sub(r"(?is)<\|thought\|>[\s\S]*?<\|/thought\|>", "", s)
    s = s.strip()
    if not s:
        return ""
    s = s.splitlines()[0].strip()
    s = re.sub(r"^(标题|题目|Title)\s*[:：]\s*", "", s, flags=re.I)
    s = s.strip("「」\"'“”《》『』")
    s = re.sub(r"\s+", " ", s).strip()
    s = s.strip("。.!！?？、,，;；:：")
    limit = 44 if lang == "en" else 18
    if len(s) > limit:
        s = s[:limit].rstrip("，。、 ")
    return s


def _extract_message_text(data: dict) -> str:
    if not isinstance(data, dict):
        return ""
    choices = data.get("choices") or []
    if choices and isinstance(choices[0], dict):
        msg = choices[0].get("message") or {}
        content = msg.get("content")
        if isinstance(content, str):
            return content
        if isinstance(content, list):
            return "".join(
                str(p.get("text") or "") for p in content if isinstance(p, dict)
            )
    content = data.get("content")
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "".join(
            str(p.get("text") or "")
            for p in content
            if isinstance(p, dict) and p.get("type") in (None, "text", "")
        )
    return ""


def summarize_title(cfg, question: str, answer: str,
                    provider_id: str | None = None,
                    model: str | None = None,
                    db_path: str = "") -> tuple[str, bool]:
    cfg_data = getattr(cfg, "data", {}) or {}
    t_lang = _resolve_prompt_lang(cfg_data, question or answer)
    local = fallback_title(question or answer, lang=t_lang)
    ch = prov_mod.resolve_lightweight(
        cfg_data,
        fallback_provider_id=provider_id,
        fallback_model=model,
    )
    base = (ch or {}).get("base_url") or ""
    key = (ch or {}).get("api_key") or ""
    protocol = (ch or {}).get("protocol") or "openai"
    model_id = (ch or {}).get("model") or (model or "").strip() or ""
    if not base or not key or not model_id:
        return local, False
    t0 = time.monotonic()
    q = (question or "").strip()[:500]
    a = (answer or "").strip()[:800]
    if t_lang == "en":
        user = "Q: " + q + ("\nA: " + a if a else "")
        title_sys = _TITLE_SYSTEM_EN
    else:
        user = "问：" + q + ("\n答：" + a if a else "")
        title_sys = _TITLE_SYSTEM
    url = prov_mod.chat_url(base, protocol)
    if prov_mod.protocol_of(protocol) == "anthropic":
        payload = {
            "model": model_id,
            "max_tokens": 64,
            "temperature": 0.2,
            "system": title_sys,
            "messages": [{"role": "user", "content": user}],
        }
    else:
        payload = {
            "model": model_id,
            "max_tokens": 64,
            "temperature": 0.2,
            "messages": [
                {"role": "system", "content": title_sys},
                {"role": "user", "content": user},
            ],
        }
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {key}",
        "Accept": "application/json",
        "User-Agent": prov_mod.USER_AGENT,
    }
    extra = prov_mod.extra_headers(base, protocol, key, "o2-title")
    if extra:
        headers.update(extra)
    req = urllib.request.Request(
        url, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST",
    )
    try:
        resp = prov_mod.urlopen(req, timeout=25, stream=False)
        try:
            raw = resp.read()
        finally:
            close = getattr(resp, "close", None)
            if close:
                close()
        data = json.loads(raw.decode("utf-8", "replace"))
    except Exception:
        return local, False
    if db_path and isinstance(data, dict):
        udb_mod.record_llm_usage(
            db_path,
            source="title",
            provider=str((ch or {}).get("name") or (ch or {}).get("id") or ""),
            protocol=protocol,
            model=model_id,
            usage=udb_mod.extract_llm_usage(data, protocol),
            elapsed_ms=int((time.monotonic() - t0) * 1000),
            rounds=1,
        )
    title = _clean_title(_extract_message_text(data if isinstance(data, dict) else {}), lang=t_lang)
    if not title:
        return local, False
    return title, True
