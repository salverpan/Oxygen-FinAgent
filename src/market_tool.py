from __future__ import annotations

import json
import time

PROMPT = (
    "- **Markets, Macro & Quant**: Prefer `market_query` over external APIs for CN/HK/US/global quotes, K-lines, "
    "symbol profiles (PIT financials/flows/filings), and sectors; use `macro_query` for yields/FX/geopolitics/shipping; "
    "use `quant_backtest` and `quant_factor_eval` for realistic backtests and Alphalens factor diagnostics."
)
PROMPT_EN = PROMPT


def prompt_for(lang: str = "en") -> str:
    return PROMPT

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "market_query",
            "description": "Unified multi-source financial data hub (global/CN/HK/US equities, commodities, FX, crypto quotes, K-lines, profiles, PIT financials, flows, filings, sectors, quant scans).",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {
                        "type": "string",
                        "enum": [
                            "overview", "quote", "kline", "context", "fundamentals",
                            "moneyflow", "announcements", "health", "sectors", "movers",
                            "search", "barcode", "formula", "analog", "factors", "divergence",
                        ],
                        "description": "context=full profile; fundamentals=PIT financials; moneyflow=flows; announcements=CNINFO/SEC filings; health=source status",
                    },
                    "secid": {
                        "type": "string",
                        "description": "Ticker (600519.SH, 0700.HK, NVDA, GC=F) or EastMoney secid (1.000001, 100.SPX, 105.NVDA, CBR.USDRUB, CG.bitcoin)",
                    },
                    "preset": {
                        "type": "string",
                        "description": "formula: gold_oil|copper_gold|ship_oil|csi_bond|us_cn_tech; factors: oversold_reversal|squeeze_breakout|macd_golden_trend|liquidity_impulse",
                    },
                    "query": {"type": "string", "description": "Search keyword or symbol name"},
                    "interval": {"type": "string", "enum": ["5m", "15m", "30m", "60m", "1d", "1w", "1M"], "description": "Default 1d"},
                    "limit": {"type": "integer", "description": "Max bars/items (default 40; kline supports up to 1000 and prints all returned bars with OHLCV+quality metadata)"},
                },
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "macro_query",
            "description": "US Treasury yields, global/CBR FX rates, FRED macro series, geopolitical prediction odds, and shipping chokepoints.",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {"type": "string", "enum": ["overview", "treasury", "fx", "geopolitics"]},
                },
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "quant_backtest",
            "description": "Run realistic backtest with fees/slippage/limits (VectorBT timing/ETF rotation or Qlib+LightGBM CN multi-factor); returns KPIs and latest signals.",
            "parameters": {
                "type": "object",
                "properties": {
                    "engine": {"type": "string", "enum": ["vectorbt", "qlib"]},
                    "strategy": {
                        "type": "string",
                        "enum": ["dual_ma", "macd_trend", "rsi_boll_reversion", "turtle_breakout", "etf_momentum_rotation", "factor_timing", "custom_code", "custom_portfolio", "qlib_multifactor"],
                        "description": "custom_code=single-asset Python (entries/exits or weights); custom_portfolio=multi-leg DataFrame (closes/opens/highs/lows/volumes/rets -> weights)",
                    },
                    "symbol": {"type": "string", "description": "Single ticker, e.g. 510300.SH, GC=F, NVDA"},
                    "symbols": {"type": "array", "items": {"type": "string"}, "description": "Multi-asset ticker list"},
                    "universe": {"type": "string", "enum": ["hs300", "etf_pool", "global_core", "all_cn_stocks"]},
                    "start_date": {"type": "string", "description": "YYYY-MM-DD"},
                    "end_date": {"type": "string", "description": "YYYY-MM-DD"},
                    "interval": {"type": "string", "enum": ["1d", "5m", "15m", "30m", "60m"], "description": "Default 1d"},
                    "strategy_params": {"type": "object", "description": "Strategy params; custom_* accepts {code_name, code, leverage, margin_rate, borrow_rate}"},
                },
                "required": ["engine", "strategy"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "quant_factor_eval",
            "description": "Alphalens cross-sectional factor IC/RankIC/ICIR and 5-quantile spread evaluation.",
            "parameters": {
                "type": "object",
                "properties": {
                    "factor_id": {"type": "string", "description": "e.g. wq_alpha006, q158_std20, ta_rsi14, fund_ep_ttm, or custom"},
                    "custom_expr": {"type": "string", "description": "Formula when factor_id=custom, e.g. -ts_corr(open, volume, 10)"},
                    "universe": {"type": "string", "enum": ["hs300", "etf_pool", "all_cn_stocks"]},
                },
                "required": ["factor_id"],
            },
        },
    },
]


def enabled(cfg) -> bool:
    return bool(cfg and (cfg.data.get("news_enabled") or cfg.data.get("api_call")))


def action_label(name: str, args: dict, lang: str = "zh") -> str:
    is_en = str(lang or "").lower().startswith("en")
    if name == "quant_backtest":
        eng = str(args.get("engine") or "vectorbt")
        st = str(args.get("strategy") or "")
        tgt = str(args.get("symbol") or args.get("universe") or "")
        return f"{'Backtest' if is_en else '量化回测'} · {eng}/{st} {tgt}".strip()
    if name == "quant_factor_eval":
        fid = str(args.get("custom_expr") or args.get("factor_id") or "")
        return f"{'Factor Eval' if is_en else '因子体检'} · {fid[:24]}"
    act = str(args.get("action") or "overview").strip()
    if name == "macro_query":
        return f"{'Macro & Geo' if is_en else '宏观地缘'} · {act}"
    target = str(args.get("secid") or args.get("query") or "").strip()
    return f"{'Market' if is_en else '行情'} · {target or act}".strip()


def run_quant_tool(name: str, args: dict, quant_mgr) -> tuple[str, bool, str, int]:
    if quant_mgr is None:
        return "量化回测引擎未初始化。", False, "未就绪", 0
    if name == "quant_factor_eval":
        fid = str(args.get("factor_id") or "wq_alpha006").strip()
        cexpr = str(args.get("custom_expr") or "").strip()
        uni = str(args.get("universe") or "hs300").strip()
        job = quant_mgr.submit_job("factor_eval", f"AI因子体检 · {cexpr or fid}", "Alphalens", {
            "factor_id": fid, "custom_expr": cexpr, "universe": uni,
        }, wait=True)
        res = job.get("result") or {}
        if job.get("status") != "done" or not res.get("ok"):
            return f"因子体检失败：{job.get('error') or res.get('error') or '未知错误'}", False, "失败", 0
        lines = [
            f"【Alphalens 因子体检完成 · {res.get('factor_name')}】({res.get('universe')}, {res.get('symbol_count')}只标的, {res.get('date_range',[ '',''])[0]} ~ {res.get('date_range',['',''])[1]})",
        ]
        for r in (res.get("summary") or []):
            lines.append(
                f"- {r['period']}: RankIC={r['ic_mean']:+.4f} | ICIR={r['icir']:+.3f} | t={r['t_stat']} | 胜率={r['ic_win_rate']}% | 多空(Q5-Q1)={r['ls_spread_bps']:+.1f}bps | 顶层换手={r['top_turnover_pct']}%"
            )
        tops = res.get("top_stocks") or []
        if tops:
            lines.append(f"\n最新横截面 Top 8 ({res.get('latest_date')}):")
            lines.append(", ".join(f"{x['name']}({x['symbol']} {x['factor_val']:+.2f})" for x in tops[:8]))
        return "\n".join(lines), True, f"{len(res.get('summary') or [])} 周期", len(tops)

    # quant_backtest
    engine = str(args.get("engine") or "vectorbt").strip().lower()
    strat = str(args.get("strategy") or "dual_ma").strip()
    tgt = str(args.get("symbol") or args.get("universe") or "hs300").strip()
    job = quant_mgr.submit_job("backtest", f"AI回测 · {engine}/{strat} ({tgt})", engine, dict(args), wait=True)
    res = job.get("result") or {}
    if job.get("status") != "done" or not res.get("ok"):
        return f"回测执行失败：{job.get('error') or res.get('error') or '未知错误'}", False, "失败", 0
    k = res.get("kpis") or {}
    m = res.get("meta") or {}
    lines = [
        f"【量化回测报告 · {m.get('strategy_label') or strat}】",
        f"引擎: {res.get('engine')} | 基准: {m.get('benchmark')} | 交易笔数: {k.get('total_trades')}",
        f"- 累计收益: {k.get('total_return'):+.2f}% | 年化收益: {k.get('annual_return'):+.2f}% | 基准收益: {k.get('benchmark_return'):+.2f}% | 超额收益: {k.get('excess_return'):+.2f}%",
        f"- 夏普比率: {k.get('sharpe')} | 索提诺: {k.get('sortino')} | 卡玛比率: {k.get('calmar')} | 信息比率: {k.get('info_ratio')}",
        f"- 最大回撤: {k.get('max_drawdown'):.2f}% ({k.get('max_dd_date')}) | 年化波动: {k.get('volatility')}% | 胜率: {k.get('win_rate')}% | 盈亏比: {k.get('profit_factor')}",
    ]
    if m.get("oos_rank_ic") is not None:
        lines.append(f"- 样本外预测 RankIC: {m.get('oos_rank_ic'):+.4f} | ICIR: {m.get('oos_icir')}")
    holds = res.get("latest_holdings") or []
    if holds:
        lines.append("\n最新持仓/推荐信号:")
        lines.append(", ".join(f"{h.get('name')}({h.get('symbol')})" for h in holds[:10]))
    return "\n".join(lines), True, f"年化 {k.get('annual_return', 0):+.1f}%", int(k.get("total_trades") or 0)


def _chat_should_force(market_mgr, cache_key: str, max_age_sec: int = 60, explicit_force: bool = False) -> bool:
    if explicit_force:
        return True
    try:
        with market_mgr.store.con() as c:
            row = c.execute("SELECT fetched_at FROM kv_cache WHERE cache_key=?", (cache_key,)).fetchone()
        if not row or not row["fetched_at"]:
            return True
        return (time.time() - float(row["fetched_at"])) >= max_age_sec
    except Exception:
        return False


def run_market_tool(name: str, args: dict, market_mgr) -> tuple[str, bool, str, int]:
    if market_mgr is None:
        return "行情数据总线未初始化。", False, "未就绪", 0

    act = str(args.get("action") or "overview").strip().lower()
    req_force = bool(args.get("force"))

    if name == "macro_query":
        if act == "geopolitics":
            geo = market_mgr.geopolitics(force=_chat_should_force(market_mgr, "geopolitics", 180, req_force))
            evs = geo.get("events") or []
            ts_str = time.strftime("%Y-%m-%d %H:%M", time.localtime(geo.get("updated_at") or time.time()))
            lines = [f"【Polymarket 宏观/地缘实时赔率 ({ts_str})】"]
            for e in evs[:12]:
                outs = e.get("outcomes") or []
                if outs and not e.get("is_binary"):
                    top_str = " / ".join(f"{o.get('label')} {o.get('pct')}%" for o in outs[:3])
                    lines.append(f"- {e['title']} | 领先选项: {top_str} | 24h量: ${int(e.get('volume24h') or 0):,}")
                else:
                    yp = f"{e['yes_pct']}%" if e.get("yes_pct") is not None else "-"
                    lines.append(f"- {e['title']} | 是: {yp} | 24h量: ${int(e.get('volume24h') or 0):,}")
            cps = geo.get("chokepoints") or []
            if cps:
                lines.append("\n【IMF PortWatch 航运咽喉点通行量】")
                for c in cps[:8]:
                    lines.append(f"- {c.get('portname')} ({str(c.get('date') or '')[:10]}): 总船次 {c.get('n_total')}, 油轮 {c.get('n_tanker')}, 集装箱 {c.get('n_container')}")
            return "\n".join(lines), True, f"{len(evs)} 条事件", len(evs)

        m = market_mgr.macro(force=_chat_should_force(market_mgr, "macro", 300, req_force))
        lines: list[str] = []
        tr = m.get("treasury") or {}
        if tr.get("rates") and act in ("overview", "treasury"):
            lines.append(f"【美国财政部国债平均利率 ({tr.get('date')})】")
            for r in tr["rates"]:
                lines.append(f"- {r['label']}: {r['rate']}%")
        fx = m.get("fx") or {}
        cbr = m.get("cbr") or {}
        if act in ("overview", "fx"):
            if fx.get("rates"):
                lines.append(f"\n【全球主力汇率 USD 基准 ({fx.get('date')})】")
                lines.append(", ".join(f"{k}={v}" for k, v in (fx.get("rates") or {}).items()))
            if cbr.get("items"):
                lines.append(f"\n【俄罗斯央行 CBR 官方汇率 ({cbr.get('date')})】")
                for it in cbr["items"].values():
                    lines.append(f"- {it['symbol']}: {it['price']} ({it['pct']:+.2f}%)")
        if m.get("fred"):
            lines.append("\n【FRED 宏观序列】")
            for f in m["fred"]:
                lines.append(f"- {f['label']} ({f['id']}): {f['value']} [{f['date']}]")
        return ("\n".join(lines) or "暂无宏观数据"), True, "已获取", 1

    # market_query
    if act in ("barcode", "formula", "analog", "factors", "divergence"):
        preset = str(args.get("preset") or "").strip()
        sid = str(args.get("secid") or "").strip()
        qs = {}
        if sid:
            qs["secid"] = [sid]
        if preset:
            qs["preset"] = [preset]
            qs["factor_pack"] = [preset]
        qres = market_mgr.quant_analytics(act, qs)
        if not qres.get("ok"):
            return qres.get("error") or "量化计算失败", False, "失败", 0
        if act == "barcode":
            items = qres.get("items") or []
            lines = ["【全景核心资产历史分位数条形码 (近200交易日)】"]
            for it in items:
                lines.append(f"- {it['name']} [{it['category']}]: 分位 {it['percentile']}% ({it['zone']}) | 最新 {it['price']} | RSI14={it['rsi14']}")
            return "\n".join(lines), True, f"{len(items)} 项分位数", len(items)
        if act == "formula":
            return (
                f"【{qres.get('title')}】\n说明: {qres.get('desc')}\n"
                f"最新值: {qres.get('latest')} | 历史分位: {qres.get('percentile')}%\n"
                f"均值: {qres.get('mean')} | ±1σ: [{qres.get('dn1')}, {qres.get('up1')}] | ±2σ: [{qres.get('dn2')}, {qres.get('up2')}]"
            ), True, f"分位 {qres.get('percentile')}%", 1
        if act == "analog":
            ans = qres.get("analogs") or []
            lines = [f"【{qres.get('name')} 近30日形态 · 历史相似剧本匹配】"]
            for a in ans:
                lines.append(f"- {a['period']}: 相似度 {a['similarity']}% | 当年后续20日涨跌 {a['forward_20d_pct']:+.2f}%")
            return "\n".join(lines), True, f"{len(ans)} 个剧本", len(ans)
        if act == "factors":
            st = qres.get("stats") or {}
            t5, t10, t20 = st.get("t5") or {}, st.get("t10") or {}, st.get("t20") or {}
            return (
                f"【{qres.get('name')} · {qres.get('title')}】({qres.get('sample_count')} 次历史触发)\n"
                f"- T+5 胜率 {t5.get('win_rate')}% (均值 {t5.get('avg', 0):+.2f}%)\n"
                f"- T+10 胜率 {t10.get('win_rate')}% (均值 {t10.get('avg', 0):+.2f}%)\n"
                f"- T+20 胜率 {t20.get('win_rate')}% (均值 {t20.get('avg', 0):+.2f}%)"
            ), True, f"{qres.get('sample_count')} 次回测", int(qres.get("sample_count") or 0)
        alerts = qres.get("alerts") or []
        turb = qres.get("turbulence") or {}
        ar = qres.get("absorption") or {}
        lines = [
            f"【跨市场系统性风险预警】综合风险分 {qres.get('risk_score', 0)}/100 ({qres.get('regime', '')})",
            f"- 5D 马氏湍流度: {turb.get('value_5d', 0)} (历史 {turb.get('pct', 50)}% 分位) | PCA 风险吸收率 AR: {ar.get('ar_pct', 0)}% (跃升 {ar.get('shift_z', 0):+.2f}σ)",
        ]
        for a in alerts:
            meta = " · ".join(x for x in [a.get("horizon"), a.get("metric_badge"), a.get("duration_label")] if x)
            lines.append(f"- [{a.get('category', '')}·{a.get('subtag', '')} | {meta}] {a['title']} — {a['detail']}")
        return "\n".join(lines), True, f"风险分 {qres.get('risk_score', 0)} ({len(alerts)} 条)", len(alerts)

    if act == "health":
        h = market_mgr.data_hub_health()
        b_list = h.get("builtin_providers") or []
        e_list = h.get("external_providers") or []
        lines = [
            f"【统一股票数据基座 · 数据源健康状态】",
            f"- 内置免费数据源: {h.get('builtin_available', 0)}/{h.get('builtin_count', 0)} 可用",
            f"- 可选外部 API 挂载: {len(e_list)} 个（Tushare: {'已挂载' if h.get('tushare_ready') else '未配置/纯免费运行'}）",
        ]
        for p in b_list:
            st = (p.get("health") or {}).get("state", "closed")
            lines.append(f"  · [内置] {p['name']} ({p.get('label')}) | {'可用' if p.get('available') else '未安装'} | 熔断={st}")
        for p in e_list:
            st = (p.get("health") or {}).get("state", "closed")
            lines.append(f"  · [外部] {p['name']} ({p.get('label')}) | {'可用' if p.get('available') else '不可用'} | 熔断={st}")
        return "\n".join(lines), True, f"{h.get('builtin_available', 0)} 内置源", len(b_list) + len(e_list)

    if act in ("context", "fundamentals", "moneyflow", "announcements"):
        sid = str(args.get("secid") or "").strip()
        q = str(args.get("query") or "").strip()
        if not sid and q:
            sr = market_mgr.search_symbols(q)
            if sr.get("items"):
                sid = sr["items"][0]["secid"]
        if not sid:
            return "请提供有效的标的代码 secid 或搜索关键词 query。", False, "缺参数", 0
        lim = max(5, min(60, int(args.get("limit") or 12)))
        if act == "fundamentals":
            res = market_mgr.fundamentals(sid, limit=lim)
            items = res.get("items") or []
            if not items:
                return f"暂无 {sid} PIT 财报指标数据。", True, "0 条", 0
            lines = [f"【{res.get('symbol') or sid} PIT 财报指标 (来源: {res.get('source')})】"]
            for it in items[:lim]:
                lines.append(
                    f"- 报告期 {it.get('end_date')} (公告 {it.get('ann_date')}) | "
                    f"ROE={it.get('roe')} | 毛利率={it.get('grossprofit_margin')} | "
                    f"营收YoY={it.get('or_yoy')}% | 净利YoY={it.get('netprofit_yoy')}% | EPS={it.get('eps')}"
                )
            return "\n".join(lines), True, f"{len(items)} 期财报", len(items)

        if act == "moneyflow":
            res = market_mgr.moneyflow(sid, limit=lim)
            items = res.get("items") or []
            if not items:
                return f"暂无 {sid} 主力资金流数据。", True, "0 条", 0
            lines = [f"【{res.get('symbol') or sid} 主力资金流 (来源: {res.get('source')})】"]
            for it in items[-lim:]:
                mn = (it.get("main_net_inflow") or 0.0) / 1e4
                sl = (it.get("super_large_net") or 0.0) / 1e4
                lg = (it.get("large_net") or 0.0) / 1e4
                lines.append(f"- {it.get('trade_date')}: 主力净流入 {mn:+.1f}万 (超大单 {sl:+.1f}万 / 大单 {lg:+.1f}万)")
            return "\n".join(lines), True, f"{len(items)} 日资金流", len(items)

        if act == "announcements":
            res = market_mgr.announcements(sid, limit=lim)
            items = res.get("items") or []
            if not items:
                return f"暂无 {sid} 官方公告/财报披露。", True, "0 条", 0
            lines = [f"【{res.get('symbol') or sid} 官方公告 (来源: {res.get('source')})】"]
            for it in items[:lim]:
                lines.append(f"- [{it.get('ann_date')}] {it.get('title')} {it.get('url') or ''}".strip())
            return "\n".join(lines), True, f"{len(items)} 条公告", len(items)

        # act == "context": full evidence-aware dossier
        ctx = market_mgr.stock_context(sid, include_5m=True, include_news=True)
        if not ctx.get("ok"):
            return f"暂无 {sid} 个股全景数据。", False, "无数据", 0
        q_obj = ctx.get("quote") or {}
        lines = [
            f"【个股全景上下文 · {ctx.get('name')} ({ctx.get('symbol')} / {ctx.get('market')})】",
        ]
        if q_obj.get("price") is not None:
            lines.append(
                f"实时行情({q_obj.get('source')}): 现价 {q_obj.get('price')} ({q_obj.get('pct', 0):+.2f}%) | "
                f"PE(TTM)={q_obj.get('pe_ttm')} | PB={q_obj.get('pb')} | 换手={q_obj.get('turnover_rate')}%"
            )
        dtail = ctx.get("daily_tail") or []
        if dtail:
            lines.append(f"\n近日线 ({ctx.get('daily_source')}, 最新5日):")
            for b in dtail[-5:]:
                lines.append(f"  {b['time']} | O:{b['open']} H:{b['high']} L:{b['low']} C:{b['close']} V:{b['volume']}")
        m5 = ctx.get("bars_5m_tail") or []
        if m5:
            lines.append(f"\n5分钟K线 ({ctx.get('bars_5m_source')}, 最新6根):")
            for b in m5[-6:]:
                lines.append(f"  {b['time']} | C:{b['close']} V:{b['volume']}")
        fnds = ctx.get("fundamentals") or []
        if fnds:
            lines.append("\nPIT 财报摘要 (最新4期):")
            for f in fnds[:4]:
                lines.append(
                    f"  {f.get('end_date')}(公告 {f.get('ann_date')}): ROE={f.get('roe')}, 营收YoY={f.get('or_yoy')}%, 净利YoY={f.get('netprofit_yoy')}%"
                )
        mfs = ctx.get("moneyflow_tail") or []
        if mfs:
            lines.append("\n主力资金流 (最新5日):")
            for m in mfs[-5:]:
                lines.append(f"  {m.get('trade_date')}: 主力 {(m.get('main_net_inflow') or 0)/1e4:+.1f}万")
        anns = ctx.get("announcements") or []
        if anns:
            lines.append("\n官方公告 (最新5条):")
            for a in anns[:5]:
                lines.append(f"  [{a.get('ann_date')}] {a.get('title')}")
        nws = ctx.get("news") or []
        if nws:
            lines.append("\n关联舆情新闻:")
            for nw in nws[:5]:
                lines.append(f"  - [{nw.get('source')}] {nw.get('title')}")
        return "\n".join(lines), True, "全景档案", 1

    if act == "search":
        q = str(args.get("query") or args.get("secid") or "").strip()
        res = market_mgr.search_symbols(q)
        items = res.get("items") or []
        if not items:
            return f"未找到匹配标的「{q}」。", True, "0 个", 0
        lines = [f"- {it['symbol']} | {it['name']} | secid={it['secid']} | {it['market']}" for it in items]
        return "\n".join(lines), True, f"{len(items)} 个", len(items)

    if act == "sectors":
        lim = max(5, min(40, int(args.get("limit") or 20)))
        res = market_mgr.sectors(limit=lim, force=_chat_should_force(market_mgr, f"sectors:{lim}", 60, req_force))
        items = res.get("items") or []
        qt = f" ({res.get('trade_date') or ''} {res.get('quote_time') or ''})".strip()
        lines = [f"【行业板块行情与主力资金流 {qt}】"]
        for it in items[:lim]:
            inflow_yi = (it.get("net_inflow") or 0.0) / 1e8
            lines.append(f"- {it['name']}: {it['pct']:+.2f}% | 指数 {it['price']} | 主力净流入 {inflow_yi:+.2f}亿")
        return "\n".join(lines), True, f"{len(items)} 个板块", len(items)

    if act == "movers":
        res = market_mgr.movers(limit=10, force=_chat_should_force(market_mgr, "movers:10", 60, req_force))
        lines = ["【A股领涨】"]
        for it in (res.get("gainers") or [])[:8]:
            lines.append(f"- {it['name']}({it['symbol']}): {it['price']} ({it['pct']:+.2f}%)")
        lines.append("\n【A股领跌】")
        for it in (res.get("losers") or [])[:8]:
            lines.append(f"- {it['name']}({it['symbol']}): {it['price']} ({it['pct']:+.2f}%)")
        lines.append("\n【成交额前列】")
        for it in (res.get("active") or [])[:8]:
            lines.append(f"- {it['name']}({it['symbol']}): {it['price']} ({it['pct']:+.2f}%) | 额 {(it.get('amount') or 0)/1e8:.2f}亿")
        return "\n".join(lines), True, "异动榜", 24

    if act in ("kline", "quote"):
        sid = str(args.get("secid") or "").strip()
        q = str(args.get("query") or "").strip()
        if not sid and q:
            sr = market_mgr.search_symbols(q)
            if sr.get("items"):
                sid = sr["items"][0]["secid"]
        if not sid:
            return "请提供有效的 secid 或标的关键词 query。", False, "缺参数", 0
        iv = str(args.get("interval") or "1d")
        lim = max(10, min(1000, int(args.get("limit") or 40)))
        kl = market_mgr.kline(
            sid,
            interval=iv,
            limit=lim,
            force=_chat_should_force(market_mgr, f"kline:{sid}:{iv}:{lim}", 60, req_force),
        )
        if not kl.get("ok"):
            return kl.get("error") or "获取 K 线失败", False, "失败", 0
        bars = kl.get("bars") or []
        ind = kl.get("indicators") or {}
        ma5 = ind.get("ma5")[-1]["value"] if ind.get("ma5") else "-"
        ma20 = ind.get("ma20")[-1]["value"] if ind.get("ma20") else "-"
        ma120 = ind.get("ma120")[-1]["value"] if ind.get("ma120") else "-"
        ma250 = ind.get("ma250")[-1]["value"] if ind.get("ma250") else "-"
        rsi = ind.get("rsi14")[-1]["value"] if ind.get("rsi14") else "-"
        macd = ind.get("macd")[-1] if ind.get("macd") else {}
        last_dt = bars[-1]["time"] if bars else "-"
        dq = kl.get("data_quality") or {}
        dq_adj = dq.get("adjustment") or {}
        quality_line = (
            f"质量: source={kl.get('source')} | volume_unit={kl.get('volume_unit', dq.get('volume_unit', 'unknown'))} | "
            f"adj={dq_adj.get('actual', kl.get('adj_actual', 'n/a'))}({dq_adj.get('method', kl.get('adj_method', ''))}, applicable={dq_adj.get('applicable', kl.get('adj_applicable', False))}) | "
            f"last_bar_closed={kl.get('last_bar_closed', dq.get('last_bar_closed', False))} | "
            f"gaps={dq.get('gap_count', 0)}(est missing={dq.get('missing_bars_est', 0)}, {dq.get('gap_policy', 'n/a')}) | "
            f"fallback_used={dq.get('fallback_used', False)}"
        )
        lines = [
            f"标的: {kl.get('name')} ({kl.get('secid')}) | 数据源: {kl.get('source')} | 周期: {iv} | 返回K线: {len(bars)} 根 ({bars[0]['time'] if bars else '-'} → {last_dt}) | 请求limit={lim}",
            f"最新收盘: {kl.get('price')} ({kl.get('pct', 0):+.2f}% / {kl.get('chg', 0):+.4f})",
            quality_line,
            f"技术指标: MA5={ma5}, MA20={ma20}, MA120={ma120}, MA250={ma250}, RSI14={rsi}, MACD(DIF={macd.get('dif','-')}, DEA={macd.get('dea','-')}, HIST={macd.get('hist','-')})",
            f"\nK 线明细 (全部 {len(bars)} 根，已按时间升序返回):",
        ]
        for b in bars:
            lines.append(f"{b['time']} | O:{b['open']} H:{b['high']} L:{b['low']} C:{b['close']} V:{b['volume']}")
        try:
            from .market_data import compute_kline_pivots
            piv = compute_kline_pivots(bars, window=4, max_pivots=10)
            ph, pl = piv.get("period_high"), piv.get("period_low")
            if ph or pl or piv.get("pivots"):
                lines.append("\n关键波段拐点 (精确坐标，供 kline_draw 绘图锚点使用):")
                if ph:
                    lines.append(f"- 区间最高: {ph['time']} @ {ph['price']}")
                if pl:
                    lines.append(f"- 区间最低: {pl['time']} @ {pl['price']}")
                for p in (piv.get("pivots") or []):
                    tag = "波段高点" if p["kind"] == "high" else "波段低点"
                    lines.append(f"- {tag}: {p['time']} @ {p['price']}")
        except Exception:
            pass
        evs = kl.get("news_events") or []
        if evs:
            lines.append("\n关联时间轴新闻事件:")
            for ev in evs[:6]:
                lines.append(f"- [{ev['time']}][{ev['lang'].upper()}][{ev['sentiment']}] {ev['title']}")
        return "\n".join(lines), True, f"{len(bars)} 根K线", len(bars)

    # overview
    ov = market_mgr.overview(force=_chat_should_force(market_mgr, "overview", 60, req_force))
    lines = [f"【全球核心行情快照 ({time.strftime('%Y-%m-%d %H:%M', time.localtime(ov.get('updated_at') or time.time()))})】"]
    for p in (ov.get("panels") or []):
        lines.append(f"\n[{p['title']}]")
        for it in (p.get("items") or [])[:12]:
            if it.get("price") is None:
                continue
            lines.append(f"- {it['name']}({it['symbol']}): {it['price']} ({it['pct']:+.2f}%)")
    return "\n".join(lines), True, f"{ov.get('stats', {}).get('total', 0)} 个标的", ov.get("stats", {}).get("total", 0)
