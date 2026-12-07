from __future__ import annotations

import html as html_lib
import json
import re
import urllib.error
import urllib.parse
import urllib.request

import activation as activation_mod
import providers as prov_mod

DEFAULT_DEEPSEEK_BASE = "https://api.deepseek.com"
SEARCH_MODES = ("auto", "native", "api")
MAX_FETCH_CHARS = 24000
MAX_QUERY_CHARS = 128

PROTOCOLS = [
    {"id": "deepseek", "label": "DeepSeek 官方 (Search / Fetch API)", "requires_key": True},
    {"id": "bocha", "label": "博查 AI Search (v1/web-search)", "requires_key": True},
    {"id": "tavily", "label": "Tavily Search (/search & /extract)", "requires_key": True},
    {"id": "serper", "label": "Serper.dev Google (/search)", "requires_key": True},
    {"id": "brave", "label": "Brave Search (/res/v1/web/search)", "requires_key": True},
    {"id": "exa", "label": "Exa.ai 语义搜索 (/search)", "requires_key": True},
    {"id": "jina", "label": "Jina Search & Reader (s.jina.ai)", "requires_key": False},
    {"id": "searxng", "label": "SearXNG 开源自建 (/search?format=json)", "requires_key": False},
]
PROTOCOL_IDS = {p["id"] for p in PROTOCOLS}
PROTOCOL_MAP = {p["id"]: p for p in PROTOCOLS}

PRESETS = {
    "deepseek": {
        "name": "DeepSeek 官方",
        "protocol": "deepseek",
        "base_url": "https://api.deepseek.com",
        "requires_key": True,
        "desc": "官方搜索与读页，可复用 DeepSeek 密钥",
    },
    "bocha": {
        "name": "博查 AI Search",
        "protocol": "bocha",
        "base_url": "https://api.bochaai.com",
        "requires_key": True,
        "desc": "中文联网搜索，国内直连",
    },
    "tavily": {
        "name": "Tavily",
        "protocol": "tavily",
        "base_url": "https://api.tavily.com",
        "requires_key": True,
        "desc": "AI 搜索与网页正文抽取",
    },
    "serper": {
        "name": "Serper (Google)",
        "protocol": "serper",
        "base_url": "https://google.serper.dev",
        "requires_key": True,
        "desc": "Google 搜索接口",
    },
    "brave": {
        "name": "Brave Search",
        "protocol": "brave",
        "base_url": "https://api.search.brave.com",
        "requires_key": True,
        "desc": "独立索引搜索接口",
    },
    "exa": {
        "name": "Exa.ai",
        "protocol": "exa",
        "base_url": "https://api.exa.ai",
        "requires_key": True,
        "desc": "语义神经搜索",
    },
    "jina": {
        "name": "Jina Search",
        "protocol": "jina",
        "base_url": "https://s.jina.ai",
        "requires_key": False,
        "desc": "搜索与 Markdown 读页（免 Key 可用）",
    },
    "searxng": {
        "name": "SearXNG 自建",
        "protocol": "searxng",
        "base_url": "http://127.0.0.1:8080",
        "requires_key": False,
        "desc": "开源自建聚合搜索（免 Key）",
    },
}

PROMPT_NATIVE = """
11. 【联网搜索（最高优先级）】当前会话已开启官方内置联网搜索与读页能力（由服务端原生执行，不会出现在外部自定义 function 列表里；切勿因为外部函数列表里没看到 search 工具就误判不可用）。只要用户要求「搜索」「查一下」「联网查」、询问任何外部/实时/公开信息，或消息中包含公开网页链接，必须直接使用内置联网搜索与读页能力获取信息并作答，不要对网页结果伪造本地知识库的〔n〕编号。严禁为了普通搜索去调用 browser 打开必应/百度/谷歌等搜索引擎网页，也不要去打开聊天网站主页。"""

PROMPT_NATIVE_EN = """
11. [Web Search — Highest Priority] Official built-in web search and page reading are enabled for this session (executed natively server-side, so they will not appear in custom function schemas — never assume search is unavailable). Whenever the user asks to search, look up external/real-time/public info, or shares a public URL, use built-in web search/fetch directly and cite web sources with Markdown links (never fabricate local knowledge-base `[n]` citations). Never open search engines like Google/Bing/Baidu via `browser` for ordinary searches."""

PROMPT_API = """
11. 【联网搜索（最高优先级）】当前会话已开启联网搜索工具 `web_search` 与网页正文抓取工具 `web_fetch`。只要用户要求「搜索」「查一下」「联网查」、询问任何外部/实时/公开信息，或需要阅读公开网页正文，必须优先调用 `web_search` 和 `web_fetch` 获取信息，并用 Markdown 链接标注来源（不得伪造本地知识库的〔n〕编号）。严禁为了普通搜索去调用 `browser` 打开必应/百度/谷歌等搜索引擎网页。"""

PROMPT_API_EN = """
11. [Web Search — Highest Priority] `web_search` and `web_fetch` are enabled for this session. Whenever the user asks to search, look up external/real-time/public info, or read public web pages, prefer `web_search` and `web_fetch`, citing sources with Markdown links (never fabricate local knowledge-base `[n]` citations). Never use `browser` to open search engine pages for ordinary searches."""


def prompt_native(lang: str = "zh") -> str:
    return PROMPT_NATIVE_EN if str(lang or "").lower().startswith("en") else PROMPT_NATIVE


def prompt_api(provider_name: str = "", lang: str = "zh") -> str:
    label = (provider_name or "").strip()
    if str(lang or "").lower().startswith("en"):
        if not label:
            return PROMPT_API_EN
        return (
            f"\n11. [Web Search — Highest Priority] `web_search` (provider: {label}) and `web_fetch` are enabled. "
            "Whenever the user asks to search, look up external/real-time/public info, or read public web pages, "
            "prefer `web_search` and `web_fetch`, citing sources with Markdown links (never fabricate local knowledge-base `[n]` citations). "
            "Never use `browser` to open search engine pages for ordinary searches."
        )
    if not label:
        return PROMPT_API
    return (
        f"\n11. 【联网搜索（最高优先级）】当前会话已开启联网搜索工具 `web_search`（引擎：{label}）"
        "与网页正文抓取工具 `web_fetch`。只要用户要求「搜索」「查一下」「联网查」、询问任何外部/实时/公开信息，"
        "或需要阅读公开网页正文，必须优先调用 `web_search` 和 `web_fetch` 获取信息，并用 Markdown 链接标注来源"
        "（不得伪造本地知识库的〔n〕编号）。严禁为了普通搜索去调用 `browser` 打开必应/百度/谷歌等搜索引擎网页。"
    )


TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "web_search",
            "description": (
                "调用当前已配置的联网搜索引擎实时搜索互联网公开信息，返回排序后的标题、URL、摘要、发布日期与站点信息。"
                "适合查最新资讯、官方文档、政策公告与外部事实核查。"
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {
                        "type": "string",
                        "description": "搜索关键词或检索式（1-128 字符，支持 site: / -site: / \"短语\"）",
                    },
                    "count": {
                        "type": "integer",
                        "description": "返回结果条数（1-20，不填则使用系统默认配置）",
                    },
                    "need_content": {
                        "type": "boolean",
                        "description": "是否尽量直接返回网页正文（默认 false，仅在需立刻细读原文时设为 true）",
                    },
                },
                "required": ["query"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "web_fetch",
            "description": (
                "抓取单个公开网页（http/https）并返回清洗后的正文与标题。"
                "比启动完整浏览器更轻快，适合阅读文章、文档与公告详情。"
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "url": {
                        "type": "string",
                        "description": "要读取的网页完整 URL（必须为 http:// 或 https://）",
                    },
                },
                "required": ["url"],
            },
        },
    },
]


def protocol_of(raw) -> str:
    s = str(raw or "").strip().lower()
    aliases = {
        "deepseek-api": "deepseek",
        "deepseek_api": "deepseek",
        "bochaai": "bocha",
        "bocha-ai": "bocha",
        "serper.dev": "serper",
        "google-serper": "serper",
        "brave-search": "brave",
        "exa.ai": "exa",
        "jina.ai": "jina",
        "jina-search": "jina",
        "searx": "searxng",
    }
    s = aliases.get(s, s)
    return s if s in PROTOCOL_IDS else "deepseek"


def protocol_requires_key(protocol: str) -> bool:
    proto = protocol_of(protocol)
    return bool((PROTOCOL_MAP.get(proto) or {}).get("requires_key", True))


def normalize_mode(raw) -> str:
    s = str(raw or "").strip().lower()
    return s if s in SEARCH_MODES else "auto"


def is_deepseek_official(preset: str = "", base_url: str = "") -> bool:
    host = prov_mod.host_of(base_url)
    if host:
        return host == "deepseek.com" or host.endswith(".deepseek.com")
    return prov_mod.canonical_preset(preset) == "deepseek"


def normalize_deepseek_root(base_url: str = "") -> str:
    raw = (base_url or "").strip().rstrip("/")
    if not raw:
        return DEFAULT_DEEPSEEK_BASE
    if "://" not in raw:
        raw = "https://" + raw
    parsed = urllib.parse.urlparse(raw)
    if not parsed.hostname:
        return DEFAULT_DEEPSEEK_BASE
    path = (parsed.path or "").rstrip("/")
    for suf in (
        "/chat/completions",
        "/anthropic/v1/messages",
        "/anthropic/messages",
        "/anthropic/v1",
        "/anthropic",
        "/v1/messages",
        "/v1/tools/search",
        "/v1/tools/fetch",
        "/v1",
        "/beta",
    ):
        if path.lower().endswith(suf):
            path = path[: -len(suf)]
            break
    root = f"{parsed.scheme}://{parsed.netloc}{path}".rstrip("/")
    return root or DEFAULT_DEEPSEEK_BASE


def _normalize_http_base(base_url: str, default_url: str) -> str:
    raw = (base_url or "").strip().rstrip("/")
    if not raw:
        return default_url.rstrip("/")
    if "://" not in raw:
        raw = "https://" + raw
    return raw.rstrip("/")


def make_preset(pid: str) -> dict:
    spec = PRESETS.get(pid) or PRESETS["deepseek"]
    key = pid if pid in PRESETS else "deepseek"
    return {
        "id": key,
        "name": spec["name"],
        "preset": key,
        "protocol": spec["protocol"],
        "base_url": spec["base_url"],
        "url_custom": False,
        "api_key": "",
    }


def _normalize_channel(raw: dict) -> dict | None:
    if not isinstance(raw, dict):
        return None
    preset = str(raw.get("preset") or "").strip().lower()
    if preset and preset not in PRESETS:
        preset = ""
    proto = protocol_of(raw.get("protocol") or (PRESETS[preset]["protocol"] if preset else "deepseek"))
    spec = PRESETS.get(preset) or PRESETS.get(proto) or PRESETS["deepseek"]
    cid = str(raw.get("id") or "").strip() or (preset or prov_mod.new_id("s"))
    name = str(raw.get("name") or "").strip() or spec["name"]
    base_url = str(raw.get("base_url") or "").strip() or spec["base_url"]
    return {
        "id": cid,
        "name": name,
        "preset": preset,
        "protocol": proto,
        "base_url": base_url,
        "url_custom": bool(raw.get("url_custom")),
        "api_key": str(raw.get("api_key") or "").strip(),
    }


def public_channel(p: dict) -> dict:
    proto = protocol_of(p.get("protocol"))
    return {
        "id": p.get("id") or "",
        "name": p.get("name") or "",
        "preset": p.get("preset") or "",
        "protocol": proto,
        "base_url": p.get("base_url") or (PRESETS.get(proto, {}).get("base_url") or ""),
        "url_custom": bool(p.get("url_custom")),
        "api_key_set": bool((p.get("api_key") or "").strip()),
        "requires_key": protocol_requires_key(proto),
    }


def find(data: dict | None, pid: str | None) -> dict | None:
    if not isinstance(data, dict):
        return None
    items = data.get("search_providers") or []
    if pid:
        for p in items:
            if isinstance(p, dict) and p.get("id") == pid:
                return p
    return items[0] if items and isinstance(items[0], dict) else None


def migrate(data: dict) -> dict:
    if not isinstance(data, dict):
        return data
    raw = data.get("search_providers")
    if not isinstance(raw, list) or not raw:
        ds = make_preset("deepseek")
        legacy_key = str(data.get("web_search_api_key") or "").strip()
        legacy_base = str(data.get("web_search_base_url") or "").strip()
        if legacy_key:
            ds["api_key"] = legacy_key
        if legacy_base:
            ds["base_url"] = normalize_deepseek_root(legacy_base)
            ds["url_custom"] = True
        data["search_providers"] = [
            ds,
            make_preset("bocha"),
            make_preset("tavily"),
        ]
    else:
        cleaned = []
        seen = set()
        for item in raw:
            ch = _normalize_channel(item)
            if not ch or ch["id"] in seen:
                continue
            seen.add(ch["id"])
            cleaned.append(ch)
        if not cleaned:
            cleaned = [make_preset("deepseek")]
        data["search_providers"] = cleaned
        # 兼容旧单字段密钥同步到 deepseek 渠道
        legacy_key = str(data.get("web_search_api_key") or "").strip()
        if legacy_key:
            ds_ch = next(
                (p for p in cleaned if p.get("id") == "deepseek" or p.get("protocol") == "deepseek"),
                None,
            )
            if ds_ch and not ds_ch.get("api_key"):
                ds_ch["api_key"] = legacy_key

    pid = str(data.get("search_provider_id") or "").strip()
    if not pid or not any(p.get("id") == pid for p in data["search_providers"]):
        data["search_provider_id"] = data["search_providers"][0]["id"]
    return data


def merge_save(data: dict, body: dict) -> None:
    migrate(data)
    if "search_provider_id" in body and body["search_provider_id"] not in (None, ""):
        data["search_provider_id"] = str(body["search_provider_id"]).strip()
    raw = body.get("search_providers")
    if not isinstance(raw, list):
        return
    old = {p["id"]: p for p in data.get("search_providers") or [] if p.get("id")}
    out = []
    seen = set()
    for item in raw:
        if not isinstance(item, dict):
            continue
        cid = str(item.get("id") or "").strip() or prov_mod.new_id("s")
        if cid in seen:
            continue
        seen.add(cid)
        prev = old.get(cid) or {}
        ch = _normalize_channel({**prev, **item, "id": cid})
        if not ch:
            continue
        key = item.get("api_key")
        if key:
            ch["api_key"] = str(key).strip()
        elif item.get("clear_key"):
            ch["api_key"] = ""
        else:
            ch["api_key"] = prev.get("api_key") or ""
        out.append(ch)
    if out:
        data["search_providers"] = out
        if not any(p["id"] == data.get("search_provider_id") for p in out):
            data["search_provider_id"] = out[0]["id"]
    # 保持旧字段与默认 deepseek 渠道同步，确保向后兼容
    ds_ch = next(
        (p for p in data.get("search_providers") or [] if p.get("id") == "deepseek" or p.get("protocol") == "deepseek"),
        None,
    )
    if ds_ch:
        data["web_search_api_key"] = ds_ch.get("api_key") or ""
        data["web_search_base_url"] = ds_ch.get("base_url") or ""


def search_endpoint(base_url: str = "", protocol: str = "deepseek") -> str:
    proto = protocol_of(protocol)
    if proto == "deepseek":
        return normalize_deepseek_root(base_url) + "/v1/tools/search"
    if proto == "bocha":
        b = _normalize_http_base(base_url, PRESETS["bocha"]["base_url"])
        return b if b.lower().endswith("/web-search") else f"{b}/v1/web-search"
    if proto == "tavily":
        b = _normalize_http_base(base_url, PRESETS["tavily"]["base_url"])
        return b if b.lower().endswith("/search") else f"{b}/search"
    if proto == "serper":
        b = _normalize_http_base(base_url, PRESETS["serper"]["base_url"])
        return b if b.lower().endswith("/search") else f"{b}/search"
    if proto == "brave":
        b = _normalize_http_base(base_url, PRESETS["brave"]["base_url"])
        return b if b.lower().endswith("/web/search") else f"{b}/res/v1/web/search"
    if proto == "exa":
        b = _normalize_http_base(base_url, PRESETS["exa"]["base_url"])
        return b if b.lower().endswith("/search") else f"{b}/search"
    if proto == "jina":
        return _normalize_http_base(base_url, PRESETS["jina"]["base_url"])
    if proto == "searxng":
        b = _normalize_http_base(base_url, PRESETS["searxng"]["base_url"])
        return b if b.lower().endswith("/search") else f"{b}/search"
    return normalize_deepseek_root(base_url) + "/v1/tools/search"


def fetch_endpoint(base_url: str = "", protocol: str = "deepseek") -> str:
    proto = protocol_of(protocol)
    if proto == "deepseek":
        return normalize_deepseek_root(base_url) + "/v1/tools/fetch"
    if proto == "tavily":
        b = _normalize_http_base(base_url, PRESETS["tavily"]["base_url"])
        if b.lower().endswith("/search"):
            b = b[:-7]
        return b if b.lower().endswith("/extract") else f"{b}/extract"
    if proto == "jina":
        return "https://r.jina.ai"
    return ""


def resolve_deepseek_credentials(
    cfg_data: dict | None,
    active_channel: dict | None = None,
    search_channel: dict | None = None,
) -> tuple[str, str]:
    """解析可用于 DeepSeek 官方 Search/Fetch API 的 (base_url, api_key)。"""
    data = cfg_data if isinstance(cfg_data, dict) else {}
    ch_key = str((search_channel or {}).get("api_key") or "").strip()
    ch_base = str((search_channel or {}).get("base_url") or "").strip()
    if ch_key:
        return normalize_deepseek_root(ch_base or DEFAULT_DEEPSEEK_BASE), ch_key

    custom_key = str(data.get("web_search_api_key") or "").strip()
    custom_base = ch_base or str(data.get("web_search_base_url") or "").strip()
    if custom_key:
        return normalize_deepseek_root(custom_base or DEFAULT_DEEPSEEK_BASE), custom_key

    if isinstance(active_channel, dict):
        if (
            is_deepseek_official(active_channel.get("preset") or "", active_channel.get("base_url") or "")
            and (active_channel.get("api_key") or "").strip()
        ):
            base = custom_base or (active_channel.get("base_url") or DEFAULT_DEEPSEEK_BASE)
            return normalize_deepseek_root(base), str(active_channel.get("api_key") or "").strip()

    for p in data.get("providers") or []:
        if not isinstance(p, dict):
            continue
        key = str(p.get("api_key") or "").strip()
        if not key:
            continue
        if is_deepseek_official(p.get("preset") or "", p.get("base_url") or ""):
            base = custom_base or (p.get("base_url") or DEFAULT_DEEPSEEK_BASE)
            return normalize_deepseek_root(base), key

    ws_base, ws_key = activation_mod.resolve_web_search(data)
    if ws_key:
        return normalize_deepseek_root(ws_base or DEFAULT_DEEPSEEK_BASE), ws_key

    return normalize_deepseek_root(custom_base or DEFAULT_DEEPSEEK_BASE), ""


def resolve_search_channel(
    cfg_data: dict | None,
    active_channel: dict | None = None,
    provider_id: str = "",
) -> dict:
    """解析当前选中的搜索引擎渠道及最终凭据。"""
    data = cfg_data if isinstance(cfg_data, dict) else {}
    migrate(data)
    ch = find(data, provider_id or data.get("search_provider_id")) or make_preset("deepseek")
    proto = protocol_of(ch.get("protocol"))
    req_key = protocol_requires_key(proto)
    if proto == "deepseek":
        base, key = resolve_deepseek_credentials(data, active_channel, search_channel=ch)
        ready = bool(key)
    else:
        default_base = (PRESETS.get(proto) or {}).get("base_url") or ""
        base = _normalize_http_base(ch.get("base_url") or "", default_base)
        key = str(ch.get("api_key") or "").strip()
        ready = bool(key) if req_key else bool(base)
    return {
        "id": ch.get("id") or proto,
        "name": ch.get("name") or (PRESETS.get(proto, {}).get("name") or proto),
        "protocol": proto,
        "base_url": base,
        "api_key": key,
        "requires_key": req_key,
        "ready": ready,
    }


def deepseek_ready(cfg_data: dict | None) -> bool:
    data = cfg_data if isinstance(cfg_data, dict) else {}
    migrate(data)
    ds_ch = next(
        (p for p in data.get("search_providers") or [] if p.get("id") == "deepseek" or p.get("protocol") == "deepseek"),
        None,
    )
    _base, key = resolve_deepseek_credentials(data, search_channel=ds_ch)
    return bool(key)


def active_search_ready(cfg_data: dict | None, active_channel: dict | None = None) -> bool:
    resolved = resolve_search_channel(cfg_data, active_channel)
    if resolved["ready"]:
        return True
    if resolved["protocol"] == "deepseek" and native_supported(active_channel):
        return True
    return False


def native_supported(active_channel: dict | None, protocol: str = "openai") -> bool:
    if not isinstance(active_channel, dict):
        return False
    proto = prov_mod.protocol_of(protocol or active_channel.get("protocol"))
    if proto not in ("openai", "anthropic"):
        return False
    if not is_deepseek_official(active_channel.get("preset") or "", active_channel.get("base_url") or ""):
        return False
    return bool((active_channel.get("api_key") or "").strip())


def native_tools(protocol: str = "openai", read_url: bool = True) -> list[dict]:
    """返回 DeepSeek 官方服务端内置 Web Tools 声明。"""
    _proto = prov_mod.protocol_of(protocol)
    items = [{"type": "deepseek_web_search", "name": "deepseek_web_search"}]
    if read_url:
        items.append({"type": "deepseek_read_url", "name": "deepseek_read_url"})
    return items


def resolve_plan(cfg, active_channel: dict | None, override_enabled: bool | None = None) -> dict:
    """决定当前对话的联网搜索策略：native / api / off。"""
    data = getattr(cfg, "data", None) or (cfg if isinstance(cfg, dict) else {})
    enabled = bool(data.get("web_search", True)) if override_enabled is None else bool(override_enabled)
    pref = normalize_mode(data.get("web_search_mode"))
    read_url = bool(data.get("web_search_read_url", True))
    count = int(data.get("web_search_count") or 8)
    count = max(1, min(20, count))
    llm_proto = prov_mod.protocol_of((active_channel or {}).get("protocol"))

    sch = resolve_search_channel(data, active_channel)
    s_proto = sch["protocol"]
    api_base = sch["base_url"]
    api_key = sch["api_key"]
    can_native = s_proto == "deepseek" and native_supported(active_channel, llm_proto)
    can_api = bool(sch["ready"])

    base_out = {
        "preferred": pref,
        "read_url": read_url,
        "count": count,
        "provider_id": sch["id"],
        "provider_name": sch["name"],
        "protocol": s_proto,
        "api_base": api_base,
        "api_key": api_key,
        "requires_key": sch["requires_key"],
        "can_native": can_native,
        "can_api": can_api,
    }

    if not enabled:
        return {"enabled": False, "mode": "off", "reason": "", **base_out}

    if s_proto != "deepseek":
        if can_api:
            mode = "api"
            reason = ""
        else:
            mode = "off"
            reason = f"未配置「{sch['name']}」的 API Key 或地址，请在「设置 → 搜索引擎」中完善配置"
    elif pref == "native":
        if can_native:
            mode = "native"
            reason = ""
        else:
            mode = "off"
            reason = "当前渠道非 DeepSeek 官方接口，无法使用原生服务端搜索"
    elif pref == "api":
        if can_api:
            mode = "api"
            reason = ""
        else:
            mode = "off"
            reason = "未配置 DeepSeek API Key，无法调用 DeepSeek Search API"
    else:  # auto + deepseek
        if can_native:
            mode = "native"
            reason = ""
        elif can_api:
            mode = "api"
            reason = ""
        else:
            mode = "off"
            reason = "未配置搜索引擎密钥，请在「设置 → 搜索引擎」中配置"

    return {
        "enabled": enabled and mode != "off",
        "mode": mode,
        "reason": reason,
        **base_out,
    }


def _clean_text(raw, limit: int = 0) -> str:
    s = str(raw or "").strip()
    if limit > 0 and len(s) > limit:
        s = s[:limit].strip()
    return s


def _validate_http_url(url: str) -> str:
    u = str(url or "").strip()
    if not u:
        raise ValueError("URL 不能为空")
    if len(u) > 8192:
        raise ValueError("URL 长度超过 8192 字符限制")
    parsed = urllib.parse.urlparse(u)
    if parsed.scheme.lower() not in ("http", "https") or not parsed.hostname:
        raise ValueError("仅支持有效的 http:// 或 https:// 网址")
    if parsed.username or parsed.password:
        raise ValueError("URL 不允许包含用户名或密码")
    return u


def _http_json(
    url: str,
    *,
    method: str = "POST",
    payload: dict | None = None,
    headers: dict | None = None,
    timeout: float = 35.0,
    label: str = "Web Search",
) -> dict:
    req_headers = {
        "Accept": "application/json",
        "User-Agent": prov_mod.USER_AGENT,
        "Connection": "close",
    }
    if headers:
        req_headers.update(headers)
    body = None
    if payload is not None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        req_headers.setdefault("Content-Type", "application/json")
    req = urllib.request.Request(url, data=body, headers=req_headers, method=method)
    try:
        with prov_mod.urlopen(req, timeout=timeout, stream=False) as resp:
            raw = resp.read()
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{label} HTTP {e.code}: {prov_mod.http_error_text(e)}") from None
    except Exception as e:
        raise RuntimeError(f"{label} 请求失败: {prov_mod.network_error_text(e)}") from None
    try:
        data = json.loads(raw.decode("utf-8", "replace"))
    except ValueError:
        raise RuntimeError(f"{label} 返回了无法解析的 JSON 响应") from None
    if not isinstance(data, dict):
        raise RuntimeError(f"{label} 返回格式异常")
    return data


def _post_json(url: str, payload: dict, api_key: str, timeout: float = 35.0) -> dict:
    if not (api_key or "").strip():
        raise RuntimeError("缺少 DeepSeek API Key")
    return _http_json(
        url,
        method="POST",
        payload=payload,
        headers={"Authorization": f"Bearer {api_key.strip()}"},
        timeout=timeout,
        label="DeepSeek Search",
    )


def normalize_web_source(item: dict, *, cited: bool = False) -> dict | None:
    if not isinstance(item, dict):
        return None
    url = str(item.get("url") or item.get("link") or "").strip()
    if not url or not url.lower().startswith(("http://", "https://")):
        return None
    title = str(item.get("title") or item.get("name") or "").strip()
    if not title:
        title = urllib.parse.urlparse(url).hostname or url
    host = urllib.parse.urlparse(url).hostname or ""
    site = str(item.get("site_name") or item.get("site") or item.get("siteName") or "").strip() or host
    snippet = str(
        item.get("snippet") or item.get("summary") or item.get("description") or item.get("content") or ""
    ).strip()
    if len(snippet) > 360:
        snippet = snippet[:360].rstrip() + "…"
    date_str = str(
        item.get("date")
        or item.get("published_at")
        or item.get("publishedDate")
        or item.get("datePublished")
        or item.get("page_age")
        or item.get("age")
        or ""
    ).strip()
    score = item.get("rerank_score")
    if score is None:
        score = item.get("score")
    try:
        score = round(float(score), 2) if score is not None else None
    except (TypeError, ValueError):
        score = None
    out = {
        "url": url,
        "title": title,
        "site": site,
        "snippet": snippet,
        "date": date_str,
        "cited": bool(cited or item.get("cited")),
    }
    if item.get("site_icon") or item.get("siteIcon"):
        out["icon"] = str(item.get("site_icon") or item.get("siteIcon") or "").strip()
    if score is not None:
        out["score"] = score
    return out


def extract_annotations_sources(annotations) -> list[dict]:
    """从 DeepSeek Chat Completions / Anthropic citations 提取标准网页引用列表。"""
    out: list[dict] = []
    if not isinstance(annotations, list):
        return out
    for ann in annotations:
        if not isinstance(ann, dict):
            continue
        inner = ann.get("url_citation") if isinstance(ann.get("url_citation"), dict) else ann
        src = normalize_web_source(
            {
                "url": inner.get("url") or ann.get("url") or "",
                "title": inner.get("title") or ann.get("title") or "",
                "snippet": inner.get("cited_text") or ann.get("cited_text") or inner.get("snippet") or "",
                "date": inner.get("page_age") or inner.get("published_at") or "",
            },
            cited=True,
        )
        if src:
            out.append(src)
    return out


def _adapt_results(items: list[dict], limit: int) -> dict:
    out: list[dict] = []
    for raw in items[:limit]:
        if not isinstance(raw, dict):
            continue
        url = str(raw.get("url") or raw.get("link") or "").strip()
        if not url:
            continue
        out.append(
            {
                "url": url,
                "title": str(raw.get("title") or raw.get("name") or "").strip() or url,
                "site_name": str(
                    raw.get("site_name")
                    or raw.get("siteName")
                    or raw.get("site")
                    or (raw.get("meta_url") or {}).get("hostname")
                    or urllib.parse.urlparse(url).hostname
                    or ""
                ).strip(),
                "summary": str(
                    raw.get("summary") or raw.get("snippet") or raw.get("description") or ""
                ).strip(),
                "content": str(raw.get("content") or raw.get("raw_content") or raw.get("text") or "").strip(),
                "date": str(
                    raw.get("date")
                    or raw.get("publishedDate")
                    or raw.get("datePublished")
                    or raw.get("published_date")
                    or raw.get("age")
                    or raw.get("page_age")
                    or ""
                ).strip(),
                "rerank_score": raw.get("rerank_score") if raw.get("rerank_score") is not None else raw.get("score"),
                "site_icon": str(raw.get("site_icon") or raw.get("siteIcon") or "").strip(),
            }
        )
    return {"results": out}


def call_search_api(
    base_url: str,
    api_key: str,
    query: str,
    *,
    count: int = 8,
    ori_question: str = "",
    need_content: bool = False,
    localization: str = "",
    protocol: str = "deepseek",
) -> dict:
    q = _clean_text(query, MAX_QUERY_CHARS)
    if not q:
        raise ValueError("搜索关键词不能为空")
    n = max(1, min(50, int(count or 8)))
    proto = protocol_of(protocol)
    key = (api_key or "").strip()

    if proto == "deepseek":
        payload: dict = {
            "query": q,
            "count": n,
            "need_content": bool(need_content),
        }
        oq = _clean_text(ori_question, MAX_QUERY_CHARS)
        if oq:
            payload["ori_question"] = oq
        loc = _clean_text(localization, 64)
        if loc:
            payload["localization"] = loc
        return _post_json(search_endpoint(base_url, "deepseek"), payload, key, timeout=35.0)

    if proto == "bocha":
        if not key:
            raise RuntimeError("缺少博查 AI API Key")
        data = _http_json(
            search_endpoint(base_url, "bocha"),
            method="POST",
            payload={"query": q, "count": min(n, 50), "summary": True},
            headers={"Authorization": f"Bearer {key}"},
            label="博查 Search",
        )
        inner = data.get("data") if isinstance(data.get("data"), dict) else data
        pages = ((inner.get("webPages") or {}).get("value")) if isinstance(inner, dict) else []
        if not isinstance(pages, list):
            pages = inner.get("results") or []
        return _adapt_results(pages, n)

    if proto == "tavily":
        if not key:
            raise RuntimeError("缺少 Tavily API Key")
        data = _http_json(
            search_endpoint(base_url, "tavily"),
            method="POST",
            payload={
                "api_key": key,
                "query": q,
                "max_results": min(n, 20),
                "search_depth": "basic",
                "include_raw_content": bool(need_content),
            },
            headers={"Authorization": f"Bearer {key}"},
            label="Tavily Search",
        )
        items = data.get("results") or []
        return _adapt_results(items if isinstance(items, list) else [], n)

    if proto == "serper":
        if not key:
            raise RuntimeError("缺少 Serper API Key")
        data = _http_json(
            search_endpoint(base_url, "serper"),
            method="POST",
            payload={"q": q, "num": min(n, 20)},
            headers={"X-API-KEY": key},
            label="Serper Search",
        )
        items = data.get("organic") or []
        return _adapt_results(items if isinstance(items, list) else [], n)

    if proto == "brave":
        if not key:
            raise RuntimeError("缺少 Brave Search API Key")
        ep = search_endpoint(base_url, "brave")
        qs = urllib.parse.urlencode({"q": q, "count": min(n, 20)})
        data = _http_json(
            f"{ep}?{qs}",
            method="GET",
            headers={"X-Subscription-Token": key},
            label="Brave Search",
        )
        items = ((data.get("web") or {}).get("results")) or []
        return _adapt_results(items if isinstance(items, list) else [], n)

    if proto == "exa":
        if not key:
            raise RuntimeError("缺少 Exa API Key")
        payload = {
            "query": q,
            "numResults": min(n, 20),
            "contents": {"text": {"maxCharacters": 3000 if need_content else 600}},
        }
        data = _http_json(
            search_endpoint(base_url, "exa"),
            method="POST",
            payload=payload,
            headers={"x-api-key": key},
            label="Exa Search",
        )
        items = data.get("results") or []
        return _adapt_results(items if isinstance(items, list) else [], n)

    if proto == "jina":
        ep = search_endpoint(base_url, "jina").rstrip("/")
        url = f"{ep}/{urllib.parse.quote(q, safe='')}"
        hdrs = {"Accept": "application/json", "X-Return-Format": "markdown"}
        if key:
            hdrs["Authorization"] = f"Bearer {key}"
        data = _http_json(url, method="GET", headers=hdrs, label="Jina Search")
        items = data.get("data") or data.get("results") or []
        return _adapt_results(items if isinstance(items, list) else [], n)

    if proto == "searxng":
        ep = search_endpoint(base_url, "searxng")
        qs = urllib.parse.urlencode({"q": q, "format": "json"})
        hdrs = {}
        if key:
            hdrs["Authorization"] = f"Bearer {key}"
        data = _http_json(f"{ep}?{qs}", method="GET", headers=hdrs, label="SearXNG Search")
        items = data.get("results") or []
        return _adapt_results(items if isinstance(items, list) else [], n)

    raise RuntimeError(f"暂不支持的搜索协议: {proto}")


def _html_to_readable_text(raw_html: str) -> tuple[str, str]:
    title_m = re.search(r"<title[^>]*>([\s\S]*?)</title>", raw_html, re.IGNORECASE)
    title = html_lib.unescape(re.sub(r"\s+", " ", title_m.group(1)).strip()) if title_m else ""
    cleaned = re.sub(r"(?is)<(script|style|noscript|svg|iframe|header|footer|nav)\b[^>]*>[\s\S]*?</\1>", " ", raw_html)
    cleaned = re.sub(r"(?is)<!--[\s\S]*?-->", " ", cleaned)
    cleaned = re.sub(r"(?i)<br\s*/?>", "\n", cleaned)
    cleaned = re.sub(r"(?i)</(p|div|li|tr|h[1-6]|article|section|blockquote)>", "\n", cleaned)
    cleaned = re.sub(r"(?is)<[^>]+>", " ", cleaned)
    text = html_lib.unescape(cleaned)
    lines = [re.sub(r"[ \t\r\f\v]+", " ", ln).strip() for ln in text.splitlines()]
    lines = [ln for ln in lines if ln]
    return title, "\n".join(lines)


def _fetch_local_http(url: str, timeout: float = 28.0) -> dict:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8",
            "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
            "Connection": "close",
        },
        method="GET",
    )
    try:
        with prov_mod.urlopen(req, timeout=timeout, stream=False) as resp:
            ctype = (resp.headers.get("Content-Type") or "").lower()
            raw = resp.read(1500000)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"网页访问 HTTP {e.code}: {prov_mod.http_error_text(e)}") from None
    except Exception as e:
        raise RuntimeError(f"网页抓取失败: {prov_mod.network_error_text(e)}") from None

    decoded = raw.decode("utf-8", "replace")
    if "html" in ctype or "<html" in decoded[:600].lower():
        title, content = _html_to_readable_text(decoded)
        return {"title": title, "content": content}
    return {"title": urllib.parse.urlparse(url).hostname or url, "content": decoded.strip()}


def call_fetch_api(base_url: str, api_key: str, url: str, *, protocol: str = "deepseek") -> dict:
    clean_url = _validate_http_url(url)
    proto = protocol_of(protocol)
    key = (api_key or "").strip()

    if proto == "deepseek" and key:
        return _post_json(fetch_endpoint(base_url, "deepseek"), {"url": clean_url}, key, timeout=45.0)

    if proto == "tavily" and key:
        try:
            data = _http_json(
                fetch_endpoint(base_url, "tavily"),
                method="POST",
                payload={"api_key": key, "urls": [clean_url]},
                headers={"Authorization": f"Bearer {key}"},
                timeout=45.0,
                label="Tavily Extract",
            )
            results = data.get("results") or []
            if isinstance(results, list) and results and isinstance(results[0], dict):
                r0 = results[0]
                return {
                    "title": str(r0.get("title") or "").strip(),
                    "content": str(r0.get("raw_content") or r0.get("content") or "").strip(),
                }
        except Exception:
            pass

    if proto == "jina":
        try:
            hdrs = {"Accept": "application/json"}
            if key:
                hdrs["Authorization"] = f"Bearer {key}"
            data = _http_json(
                f"https://r.jina.ai/{clean_url}",
                method="GET",
                headers=hdrs,
                timeout=45.0,
                label="Jina Reader",
            )
            inner = data.get("data") if isinstance(data.get("data"), dict) else data
            return {
                "title": str(inner.get("title") or "").strip(),
                "content": str(inner.get("content") or inner.get("text") or "").strip(),
            }
        except Exception:
            pass

    return _fetch_local_http(clean_url, timeout=28.0)


def action_label(name: str, args: dict, lang: str = "zh") -> str:
    is_en = str(lang or "").lower().startswith("en")
    a = args if isinstance(args, dict) else {}
    if name == "web_fetch":
        u = str(a.get("url") or "").strip()
        if u:
            try:
                p = urllib.parse.urlparse(u)
                short = (p.hostname or "") + (p.path if p.path and p.path != "/" else "")
                return (short or u)[:80]
            except ValueError:
                return u[:80]
        return "Read Page" if is_en else "读取网页"
    q = str(a.get("query") or "").strip()
    return (q or ("Web Search" if is_en else "联网搜索"))[:80]


def run_web_search_tool(
    name: str,
    args: dict,
    base_url: str,
    api_key: str,
    *,
    default_count: int = 8,
    ori_question: str = "",
    protocol: str = "deepseek",
    provider_name: str = "",
) -> tuple[str, bool, str, int, list[dict]]:
    a = args if isinstance(args, dict) else {}
    proto = protocol_of(protocol)
    engine_label = (provider_name or (PRESETS.get(proto) or {}).get("name") or proto).strip()

    if name == "web_search":
        query = str(a.get("query") or "").strip()
        if not query:
            return "搜索关键词为空，请给出明确的搜索查询词。", False, "参数无效", 0, []
        try:
            cnt = int(a.get("count") or default_count or 8)
        except (TypeError, ValueError):
            cnt = default_count or 8
        cnt = max(1, min(20, cnt))
        need_content = bool(a.get("need_content"))
        try:
            res = call_search_api(
                base_url,
                api_key,
                query,
                count=cnt,
                ori_question=ori_question,
                need_content=need_content,
                protocol=proto,
            )
        except Exception as e:
            return f"联网搜索失败: {e}", False, "失败", 0, []

        raw_items = res.get("results") or []
        if not isinstance(raw_items, list) or not raw_items:
            return f"未搜索到与「{query}」相关的网页结果，请换一组关键词重试。", True, "0 条网页", 0, []

        lines = [f"{engine_label} 搜索「{query}」，共返回 {len(raw_items)} 条网页结果："]
        web_sources: list[dict] = []
        for i, item in enumerate(raw_items, 1):
            if not isinstance(item, dict):
                continue
            src = normalize_web_source(item, cited=False)
            if src:
                web_sources.append(src)
            title = str(item.get("title") or "").strip() or str(item.get("url") or "")
            url = str(item.get("url") or "").strip()
            site = str(item.get("site_name") or item.get("site") or "").strip()
            date_str = str(item.get("date") or item.get("page_age") or "").strip()
            score = item.get("rerank_score")
            meta_bits = []
            if site:
                meta_bits.append(site)
            if date_str:
                meta_bits.append(date_str)
            if score is not None:
                try:
                    meta_bits.append(f"相关度 {float(score):.2f}")
                except (TypeError, ValueError):
                    pass
            meta_line = f" ({' | '.join(meta_bits)})" if meta_bits else ""
            body_text = str(item.get("summary") or item.get("snippet") or "").strip()
            content_text = str(item.get("content") or "").strip() if need_content else ""
            block = [f"[{i}] {title}{meta_line}", f"URL: {url}"]
            if body_text:
                block.append(f"摘要: {body_text}")
            if content_text:
                if len(content_text) > 4000:
                    content_text = content_text[:4000].rstrip() + "\n...(正文已截断，如需完整内容请对该 URL 调用 web_fetch)"
                block.append(f"正文:\n{content_text}")
            lines.append("\n".join(block))

        return "\n\n".join(lines), True, f"{len(web_sources)} 条网页", len(web_sources), web_sources

    if name == "web_fetch":
        url = str(a.get("url") or "").strip()
        if not url:
            return "请提供要抓取的 http/https 网址。", False, "参数无效", 0, []
        try:
            res = call_fetch_api(base_url, api_key, url, protocol=proto)
        except Exception as e:
            return f"网页抓取失败: {e}", False, "失败", 0, []
        title = str(res.get("title") or "").strip()
        content = str(res.get("content") or "").strip()
        truncated = False
        if len(content) > MAX_FETCH_CHARS:
            content = content[:MAX_FETCH_CHARS].rstrip() + f"\n\n[正文已截断，仅保留前 {MAX_FETCH_CHARS} 字符]"
            truncated = True
        src = normalize_web_source(
            {
                "url": url,
                "title": title or url,
                "snippet": content[:240].replace("\n", " "),
            },
            cited=False,
        )
        web_sources = [src] if src else []
        head = f"网页标题: {title or '(无标题)'}\nURL: {url}"
        if truncated:
            head += " (已截断)"
        text = head + "\n\n" + (content or "(页面正文为空)")
        return text, True, "已读取", 1, web_sources

    return f"未知联网工具: {name}", False, "失败", 0, []


def test_connection(cfg_data: dict | None, query: str = "DeepSeek", provider_id: str = "") -> dict:
    sch = resolve_search_channel(cfg_data, provider_id=provider_id)
    proto = sch["protocol"]
    base = sch["base_url"]
    key = sch["api_key"]
    ep = search_endpoint(base, proto)
    if sch["requires_key"] and not key:
        hint = (
            "未找到可用的 DeepSeek API Key，请先在「提供商 → DeepSeek」中配置密钥，或在当前渠道填写独立密钥。"
            if proto == "deepseek"
            else f"请先填写「{sch['name']}」的 API Key 后再测试。"
        )
        return {"ok": False, "error": hint, "endpoint": ep, "provider": sch["name"]}
    try:
        res = call_search_api(base, key, query or "DeepSeek", count=3, need_content=False, protocol=proto)
        items = res.get("results") or []
        return {
            "ok": True,
            "count": len(items) if isinstance(items, list) else 0,
            "endpoint": ep,
            "provider": sch["name"],
            "sample_title": (items[0].get("title") if items and isinstance(items[0], dict) else "") or "",
        }
    except Exception as e:
        return {"ok": False, "error": str(e), "endpoint": ep, "provider": sch["name"]}
