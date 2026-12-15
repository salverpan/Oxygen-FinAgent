from __future__ import annotations

import json
import time

PROMPT = (
    "- **Multilingual News (`search_news` / `entity_brief` / `news_digest`)**: Use for breaking global/domestic news, "
    "multilingual coverage (ZH/EN/RU/JA), and entity intelligence; combine with `search_docs` when relevant to local files."
)
PROMPT_EN = PROMPT


def prompt_for(lang: str = "en") -> str:
    return PROMPT

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "search_news",
            "description": "Hybrid semantic + keyword search across indexed ZH/EN/RU/JA news (returns translated/original titles, source, time, sentiment, and entities).",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "Search query or keywords"},
                    "lang": {"type": "string", "description": "Optional language: all | zh | en | ru | ja"},
                    "category": {"type": "string", "description": "Optional category filter"},
                    "entity": {"type": "string", "description": "Optional canonical entity name"},
                    "hours": {"type": "integer", "description": "Optional lookback hours (e.g. 24, 168)"},
                    "limit": {"type": "integer", "description": "Max items (default 10)"},
                },
                "required": ["query"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "entity_brief",
            "description": "Entity intelligence profile (company/central bank/port/person/commodity): mentions, sentiment breakdown, co-occurring entities, and recent coverage.",
            "parameters": {
                "type": "object",
                "properties": {
                    "entity": {"type": "string", "description": "Entity name (Chinese or original)"},
                    "hours": {"type": "integer", "description": "Lookback window in hours (default 168)"},
                },
                "required": ["entity"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "news_digest",
            "description": "High-impact multilingual news digest and trending entities over the last N hours.",
            "parameters": {
                "type": "object",
                "properties": {
                    "hours": {"type": "integer", "description": "Lookback hours (default 24)"},
                    "category": {"type": "string", "description": "Optional category filter"},
                    "lang": {"type": "string", "description": "Optional language: all | zh | en | ru | ja"},
                    "min_impact": {"type": "integer", "description": "Min impact score 1-5 (default 0)"},
                },
            },
        },
    },
]


def enabled(cfg) -> bool:
    return bool(cfg and cfg.data.get("news_enabled"))


def action_label(name: str, args: dict, lang: str = "zh") -> str:
    is_en = str(lang or "").lower().startswith("en")
    if name == "entity_brief":
        return f"{'Entity Profile' if is_en else '实体画像'} · {args.get('entity') or ''}".strip()
    if name == "news_digest":
        h = args.get("hours") or 24
        return f"Last {h}h Brief" if is_en else f"近 {h}h 情报速览"
    return str(args.get("query") or args.get("entity") or ("News Search" if is_en else "新闻检索")).strip()


def _fmt_ts(ts: int) -> str:
    if not ts:
        return ""
    return time.strftime("%Y-%m-%d %H:%M", time.localtime(int(ts)))


def _fmt_items(items: list[dict]) -> str:
    lines = []
    for i, it in enumerate(items, 1):
        title_zh = it.get("title_zh") or it.get("title_orig") or ""
        title_orig = it.get("title_orig") or ""
        summ = (it.get("summary_zh") or it.get("summary_orig") or "").strip()
        ents = [e.get("name", "") for e in (it.get("entities") or []) if isinstance(e, dict) and e.get("name")]
        clst = int(it.get("cluster_count") or 1)
        clst_tag = f" | 同事件:{clst}源" if clst > 1 else ""
        lines.append(
            f"[{i}] ({it.get('lang', '').upper()} | {it.get('feed_name', '')} | {_fmt_ts(it.get('published_at') or 0)} "
            f"| 情绪:{it.get('sentiment', 'neutral')} | 冲击:{it.get('impact', 0)}/5{clst_tag})\n"
            f"标题: {title_zh}"
            + (f"\n原标题: {title_orig}" if title_orig and title_orig != title_zh else "")
            + (f"\n摘要: {summ}" if summ else "")
            + (f"\n实体: {', '.join(ents)}" if ents else "")
            + (f"\n链接: {it.get('url')}" if it.get("url") else "")
        )
    return "\n\n".join(lines)


def run_news_tool(name: str, args: dict, news_mgr) -> tuple[str, bool, str, int]:
    if news_mgr is None:
        return "新闻流引擎未初始化。", False, "未就绪", 0

    if name == "search_news":
        q = str(args.get("query") or "").strip()
        lang = str(args.get("lang") or "").strip()
        cat = str(args.get("category") or "").strip()
        ent = str(args.get("entity") or "").strip()
        hours = int(args.get("hours") or 0)
        limit = max(1, min(20, int(args.get("limit") or 10)))
        if ent and not q:
            res = news_mgr.store.query_items(entity=ent, lang=lang, category=cat, hours=hours, limit=limit)
            items = res.get("items") or []
            mode = "entity"
        else:
            res = news_mgr.semantic_search(q, limit=limit, lang=lang, category=cat, hours=hours)
            items = res.get("items") or []
            mode = res.get("mode") or "keyword"
            if ent:
                items = [x for x in items if any(e.get("name") == ent for e in (x.get("entities") or []))]
        if not items:
            return f"未检索到与「{q or ent}」相关的新闻。", True, "0 条", 0
        txt = f"检索模式: {mode}，命中 {len(items)} 条：\n\n" + _fmt_items(items)
        return txt, True, f"{len(items)} 条", len(items)

    if name == "entity_brief":
        ent = str(args.get("entity") or "").strip()
        hours = int(args.get("hours") or 168)
        prof = news_mgr.store.entity_profile(ent, hours=hours)
        if not prof:
            return f"暂未在近 {hours} 小时新闻中发现实体「{ent}」。", True, "未命中", 0
        co = ", ".join(f"{c['canonical_name']}({c['co_count']})" for c in (prof.get("co_entities") or [])[:10])
        header = (
            f"实体: {prof['canonical_name']} [{prof['entity_type']}]\n"
            f"别名: {', '.join(prof.get('aliases') or []) or '无'}\n"
            f"近 {hours}h 提及: {prof['mentions']} 次 (历史累计 {prof['total_mentions']} 次)\n"
            f"情绪分布: 利多 {prof['bullish']} / 利空 {prof['bearish']} / 中性 {prof['neutral']} (净情绪 {prof['net_sentiment']})\n"
            f"共现关联实体: {co or '暂无'}\n"
        )
        items = prof.get("items") or []
        txt = header + ("\n最近相关报道:\n\n" + _fmt_items(items[:10]) if items else "")
        return txt, True, f"{len(items)} 条", len(items)

    if name == "news_digest":
        hours = int(args.get("hours") or 24)
        cat = str(args.get("category") or "").strip()
        lang = str(args.get("lang") or "").strip()
        min_imp = int(args.get("min_impact") or 0)
        res = news_mgr.store.query_items(hours=hours, category=cat, lang=lang, min_impact=min_imp, limit=15)
        items = res.get("items") or []
        ents = news_mgr.store.list_entities(hours=hours, limit=8)
        ent_line = ", ".join(f"{e['canonical_name']}({e['mentions']})" for e in ents)
        txt = (
            f"近 {hours} 小时热门实体: {ent_line or '暂无'}\n\n"
            + (_fmt_items(items) if items else "该窗口暂无符合条件的新闻。")
        )
        return txt, True, f"{len(items)} 条", len(items)

    return json.dumps({"ok": False, "error": f"未知新闻工具: {name}"}, ensure_ascii=False), False, "失败", 0
