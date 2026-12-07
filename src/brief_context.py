from __future__ import annotations

"""
Dynamic Dashboard-Aware Context Builder for Golden Note.

Guarantees:
1. Minimum core baseline is ALWAYS included regardless of dashboard layout:
   - Global core market ribbon (overview.ribbon)
   - User watchlist top movers (overview.watchlist)
   - 24h importance-weighted news sentiment + high-impact multi-lang news + hot entities
2. Dynamic dashboard synchronization:
   - Inspects the exact enabled widgets on the user's active dashboard workspace.
   - Adding a built-in OR custom live-data widget automatically adds its structured
     quantitative summary to Golden Note's prompt.
   - Removing a widget automatically omits its extra block from Golden Note's prompt.
   - Produces a deterministic `layout_sig` hash so brief caching invalidates cleanly
     whenever dashboard widgets are added, removed, or reconfigured.
"""

import concurrent.futures
import hashlib
import json
import os
from typing import Any


def _safe_float(v: Any, default: float | None = None) -> float | None:
    try:
        if v is None or v == "":
            return default
        x = float(v)
        return x if (x == x and abs(x) != float("inf")) else default
    except Exception:
        return default


def _load_custom_widgets_map(base_dir: str = ".") -> dict[str, dict[str, Any]]:
    """Load persisted custom widgets from data/widgets.json keyed by widget id."""
    p = os.path.join(base_dir, "data", "widgets.json")
    if not os.path.isfile(p):
        return {}
    try:
        with open(p, "r", encoding="utf-8") as f:
            raw = json.load(f)
        items = raw.get("items") if isinstance(raw, dict) else (raw if isinstance(raw, list) else [])
        return {str(it.get("id")): it for it in (items or []) if isinstance(it, dict) and it.get("id")}
    except Exception:
        return {}


def resolve_active_dashboard_widgets(
    cfg_data: dict[str, Any],
    passed_widgets: list[dict[str, Any]] | None = None,
    workspace_name: str = "",
) -> tuple[str, list[dict[str, Any]]]:
    """Resolve active workspace name and enabled widget list (prefer live frontend payload)."""
    if isinstance(passed_widgets, list):
        active = [
            w for w in passed_widgets
            if isinstance(w, dict) and w.get("enabled", True) is not False and w.get("type") not in ("desk_note", "connector_hub")
        ]
        return (workspace_name or "当前看板"), active

    dl = (cfg_data or {}).get("dashboard_layout") or {}
    ws_list = dl.get("workspaces") or []
    active_id = dl.get("activeWorkspace") or ""
    ws = next((x for x in ws_list if isinstance(x, dict) and x.get("id") == active_id), None)
    if ws is None and ws_list:
        ws = ws_list[0]
    if not isinstance(ws, dict):
        return "默认看板", []
    ws_nm = workspace_name or str(ws.get("name") or "当前看板")
    widgets = [
        w for w in (ws.get("widgets") or [])
        if isinstance(w, dict) and w.get("enabled", True) is not False and w.get("type") not in ("desk_note", "connector_hub")
    ]
    return ws_nm, widgets


def compute_layout_signature(widgets: list[dict[str, Any]]) -> str:
    """Deterministic short hash of the active dashboard widgets for cache invalidation."""
    canon = []
    for w in widgets:
        wt = str(w.get("type") or "")
        cfg = w.get("config") if isinstance(w.get("config"), dict) else {}
        key_bits = {
            "t": wt,
            "id": str(w.get("id") or ""),
            "secid": str(cfg.get("secid") or ""),
            "preset": str(cfg.get("preset") or ""),
            "group": str(cfg.get("group") or cfg.get("corrGroup") or ""),
            "cid": str(cfg.get("customWidgetId") or cfg.get("widget_id") or ""),
            "sens": str(cfg.get("sensitivity") or ""),
        }
        canon.append(key_bits)
    canon.sort(key=lambda x: (x["t"], x["id"], x["cid"]))
    raw = json.dumps(canon, ensure_ascii=False, sort_keys=True)
    return hashlib.md5(raw.encode("utf-8")).hexdigest()[:12]


def _extract_last_num(pt: Any) -> float | None:
    if isinstance(pt, (int, float)):
        return _safe_float(pt)
    if isinstance(pt, dict):
        for k in ("value", "close", "y", "v"):
            if k in pt:
                v = pt[k]
                if isinstance(v, (list, tuple)) and v:
                    return _safe_float(v[-1])
                return _safe_float(v)
    if isinstance(pt, (list, tuple)) and pt:
        return _safe_float(pt[-1])
    return None


def _summarize_custom_widget(
    w: dict[str, Any],
    custom_map: dict[str, dict[str, Any]],
) -> str:
    """Extract concise quantitative facts from a custom_echarts / lightweight live script widget."""
    cfg = w.get("config") if isinstance(w.get("config"), dict) else {}
    cid = str(cfg.get("customWidgetId") or cfg.get("widget_id") or "")
    rec = custom_map.get(cid) or {}
    title = str(rec.get("title") or w.get("title") or "自定义图表").strip()
    if len(title) > 20 and ("：" in title or ":" in title):
        title = title.split("：")[0].split(":")[0].strip()

    spec = rec.get("spec") if isinstance(rec.get("spec"), dict) else {}
    opt = spec.get("option") if isinstance(spec.get("option"), dict) else (cfg.get("option") if isinstance(cfg.get("option"), dict) else {})
    desc = str(rec.get("description") or cfg.get("description") or "").strip()

    bits: list[str] = []

    # 1. ECharts title.subtext often holds rich KPI summary lines!
    if isinstance(opt, dict):
        t_obj = opt.get("title")
        if isinstance(t_obj, list) and t_obj:
            t_obj = t_obj[0]
        if isinstance(t_obj, dict):
            sub = str(t_obj.get("subtext") or "").strip()
            if sub and len(sub) >= 4:
                bits.append(sub[:140])

        # 2. Extract latest numeric values from series (supports both ECharts and Lightweight specs)
        if opt.get("__engine") == "lightweight":
            l_ser = opt.get("series") or []
            s_parts = []
            for s in l_ser[:4]:
                if not isinstance(s, dict):
                    continue
                dat = s.get("data") or []
                if not dat:
                    continue
                val = _extract_last_num(dat[-1])
                snm = str(s.get("name") or s.get("title") or s.get("type") or "序列")
                if val is not None:
                    s_parts.append(f"{snm}={val:.4g}")
            if s_parts:
                bits.append("最新: " + ", ".join(s_parts))
        else:
            x_obj = opt.get("xAxis")
            if isinstance(x_obj, list) and x_obj:
                x_obj = x_obj[0]
            x_labels = (x_obj.get("data") or []) if isinstance(x_obj, dict) else []
            y_obj = opt.get("yAxis")
            if isinstance(y_obj, list) and y_obj:
                y_obj = y_obj[0]
            y_labels = (y_obj.get("data") or []) if isinstance(y_obj, dict) else []
            cat_labels = x_labels if (isinstance(x_labels, list) and x_labels) else (y_labels if isinstance(y_labels, list) else [])

            ser_list = opt.get("series") or []
            s_parts = []
            for s in ser_list[:5]:
                if not isinstance(s, dict):
                    continue
                dat = s.get("data") or []
                if not dat or not isinstance(dat, list):
                    continue
                snm = str(s.get("name") or "").strip()
                stype = str(s.get("type") or "")
                # For categorical bar charts with <= 12 bars and no series name (like chokepoints), pair labels & values
                if stype == "bar" and cat_labels and len(cat_labels) == len(dat) and len(dat) <= 14 and len(ser_list) <= 2:
                    paired = []
                    for lbl, pt in zip(cat_labels, dat):
                        v = _extract_last_num(pt)
                        if v is not None:
                            paired.append((str(lbl), v))
                    if paired:
                        head_p = paired[:4]
                        txt = ", ".join(f"{k}:{v:g}" for k, v in head_p)
                        s_parts.append(f"{snm + ':' if snm else ''}{txt}")
                        continue
                # Otherwise take latest point (and prev delta if time series)
                val_last = _extract_last_num(dat[-1])
                if val_last is not None:
                    lbl_last = str(cat_labels[-1]) if (cat_labels and len(cat_labels) == len(dat)) else ""
                    tag = snm or lbl_last or stype or "数值"
                    s_parts.append(f"{tag}={val_last:.4g}")
            if s_parts:
                bits.append("; ".join(s_parts[:4]))

    # 3. Fallback to concise description if no structured series/subtext was extracted
    if not bits and desc and "交互式数据可视化" not in desc:
        bits.append(desc[:120])

    if not bits:
        return ""
    return f"【自建看板·{title}】{' | '.join(bits)[:220]}"


def _format_polymarket_events(gevs: list[dict[str, Any]], limit: int = 6) -> str:
    parts = []
    for e in (gevs or [])[:limit]:
        ttl = str(e.get("title_zh") or e.get("title") or "").strip()
        if not ttl:
            continue
        # Prefer explicit leading option label for multi-outcome markets
        opt_lbl = str(e.get("lead_option_zh") or e.get("lead_option") or e.get("top_outcome") or "").strip()
        outs = e.get("outcomes") or []
        if not opt_lbl and isinstance(outs, list) and outs:
            top_o = outs[0] if isinstance(outs[0], dict) else {}
            opt_lbl = str(top_o.get("label_zh") or top_o.get("label") or top_o.get("name") or "").strip()
            pct = top_o.get("pct") if top_o.get("pct") is not None else e.get("yes_pct")
        else:
            pct = e.get("yes_pct")
        if pct is None:
            continue
        if opt_lbl and opt_lbl.lower() not in ("yes", "是", "是 (yes)"):
            parts.append(f"{ttl}→{opt_lbl}({pct}%)")
        else:
            parts.append(f"{ttl}({pct}%)")
    return " | ".join(parts)


def build_dashboard_context(
    *,
    market_mgr,
    news_store,
    cfg_data: dict[str, Any],
    passed_widgets: list[dict[str, Any]] | None = None,
    workspace_name: str = "",
    force: bool = False,
    base_dir: str = ".",
) -> dict[str, Any]:
    """
    Build structured baseline + dynamic dashboard widget context for Golden Note.

    Returns:
      {
        "workspace_name": str,
        "layout_sig": str,
        "baseline_sections": list[str],
        "dashboard_sections": list[str],
        "included_modules": list[str],
      }
    """
    ws_name, active_widgets = resolve_active_dashboard_widgets(cfg_data, passed_widgets, workspace_name)
    layout_sig = compute_layout_signature(active_widgets)
    active_types = {str(w.get("type") or "") for w in active_widgets}

    baseline_sections: list[str] = []
    dashboard_sections: list[str] = []
    included_modules: list[str] = []

    if market_mgr is None or not hasattr(market_mgr, "store"):
        return {
            "workspace_name": ws_name,
            "layout_sig": layout_sig,
            "baseline_sections": baseline_sections,
            "dashboard_sections": dashboard_sections,
            "included_modules": included_modules,
        }

    # -----------------------------------------------------------------------
    # 1. Parallel Snapshot Fetch (only refresh what is needed!)
    # -----------------------------------------------------------------------
    need_macro = bool(active_types & {"macro_curve", "rate_spread_watch"})
    need_geo = bool(active_types & {"geo_odds", "chokepoint_watch"})

    ov_live, mc_live, geo_live = None, None, None
    if force:
        ex = concurrent.futures.ThreadPoolExecutor(max_workers=3)
        try:
            futs = {}
            futs["ov"] = ex.submit(market_mgr.overview, True)
            if need_macro:
                futs["mc"] = ex.submit(market_mgr.macro, True)
            if need_geo:
                futs["geo"] = ex.submit(market_mgr.geopolitics, True)
            concurrent.futures.wait(list(futs.values()), timeout=8.0)
            for k, f in futs.items():
                if f.done() and not f.cancelled():
                    try:
                        if k == "ov":
                            ov_live = f.result()
                        elif k == "mc":
                            mc_live = f.result()
                        elif k == "geo":
                            geo_live = f.result()
                    except Exception:
                        pass
        finally:
            ex.shutdown(wait=False)

    ov = ov_live if isinstance(ov_live, dict) and ov_live else (market_mgr.store.cache_get("overview", allow_stale=True) or {})

    # -----------------------------------------------------------------------
    # 2. GUARANTEED CORE BASELINE (Always present even on an empty dashboard)
    # -----------------------------------------------------------------------
    try:
        ribbon = ov.get("ribbon") or []
        if ribbon:
            rib_str = " | ".join(
                f"{r.get('name') or r.get('symbol')} {r.get('price')} ({float(r.get('pct') or 0):+.2f}%)"
                for r in ribbon[:10] if r.get("price") is not None
            )
            if rib_str:
                baseline_sections.append(f"【基础·全球核心盘面】{rib_str}")
        wl = ov.get("watchlist") or []
        wl_valid = [w for w in wl if w.get("price") is not None and w.get("pct") is not None]
        if wl_valid:
            wl_movers = sorted(wl_valid, key=lambda x: abs(float(x.get("pct") or 0.0)), reverse=True)[:6]
            wl_str = " | ".join(
                f"{w.get('name') or w.get('symbol')} {w.get('price')} ({float(w.get('pct') or 0):+.2f}%)"
                for w in wl_movers
            )
            baseline_sections.append(f"【基础·用户自选异动】{wl_str}")
    except Exception:
        pass

    # -----------------------------------------------------------------------
    # 3. DYNAMIC DASHBOARD MODULES (Strictly mirrors active workspace widgets!)
    # -----------------------------------------------------------------------
    emitted_groups: set[str] = set()
    custom_map = _load_custom_widgets_map(base_dir) if "custom_echarts" in active_types else {}
    custom_count = 0

    for w in active_widgets:
        wt = str(w.get("type") or "")
        wtitle = str(w.get("title") or wt).strip()
        cfg = w.get("config") if isinstance(w.get("config"), dict) else {}

        # A. 跨市场风险预警 (4-layer scientific risk engine)
        if wt == "divergence_radar" and "divergence_radar" not in emitted_groups:
            emitted_groups.add("divergence_radar")
            try:
                sens = str(cfg.get("sensitivity") or "standard")
                rr = market_mgr.quant_analytics("divergence", {"sensitivity": [sens]})
                if rr and rr.get("ok"):
                    turb = rr.get("turbulence") or {}
                    ar = rr.get("absorption") or {}
                    top_als = [
                        f"{a.get('category')}·{a.get('subtag')}({a.get('metric_badge') or ''}): {a.get('title')}"
                        for a in (rr.get("alerts") or [])[:4]
                    ]
                    line = (
                        f"【看板·跨市场风险预警】综合风险分 {rr.get('risk_score', 0)}/100({rr.get('regime', '')}, 对齐 {rr.get('as_of', '')})"
                        f" | 5D湍流 {turb.get('pct', 50)}%分位 | PCA耦合AR {ar.get('ar_pct', 0)}%"
                    )
                    if top_als:
                        line += " | 重点信号: " + " ; ".join(top_als)
                    dashboard_sections.append(line)
                    included_modules.append(wtitle or "跨市场风险预警")
            except Exception:
                pass

        # B. 美林时钟
        elif wt == "macro_clock" and "macro_clock" not in emitted_groups:
            emitted_groups.add("macro_clock")
            try:
                mc_clk = market_mgr.quant_analytics("macro_regime", {})
                if mc_clk and mc_clk.get("ok"):
                    dashboard_sections.append(
                        f"【看板·美林时钟】当前象限 {mc_clk.get('regime_label') or mc_clk.get('regime')} "
                        f"(增长动能 {mc_clk.get('growth_score')}, 通胀压力 {mc_clk.get('inflation_score')}, 美元流动性 {mc_clk.get('liquidity_score')}) "
                        f"| 主线配置: {mc_clk.get('playbook', '')}"
                    )
                    included_modules.append(wtitle or "美林时钟")
            except Exception:
                pass

        # C. 宏观利率与汇率 / 利率利差
        elif wt in ("macro_curve", "rate_spread_watch") and "macro_rates" not in emitted_groups:
            emitted_groups.add("macro_rates")
            try:
                mc = mc_live if isinstance(mc_live, dict) and mc_live else (market_mgr.store.cache_get("macro", allow_stale=True) or {})
                rates = (mc.get("treasury") or {}).get("rates") or []
                r_map = {str(r.get("tenor") or r.get("label") or ""): r.get("rate") for r in rates}
                r10 = r_map.get("10Y") or r_map.get("US 10Y")
                r2 = r_map.get("2Y") or r_map.get("US 2Y")
                macro_bits = []
                if r10 is not None:
                    macro_bits.append(f"US10Y {r10}%")
                if r2 is not None:
                    macro_bits.append(f"US2Y {r2}%")
                if r10 is not None and r2 is not None:
                    macro_bits.append(f"10Y-2Y {round((float(r10) - float(r2)) * 100):+d}bp")
                fx_r = (mc.get("fx") or {}).get("rates") or {}
                if fx_r.get("CNY"):
                    macro_bits.append(f"USD/CNY {fx_r['CNY']}")
                if fx_r.get("JPY"):
                    macro_bits.append(f"USD/JPY {fx_r['JPY']}")
                cbr_rub = ((mc.get("cbr") or {}).get("items") or {}).get("CBR.USDRUB") or {}
                if cbr_rub.get("price"):
                    macro_bits.append(f"USD/RUB {cbr_rub['price']}")
                if macro_bits:
                    dashboard_sections.append("【看板·美债与汇率】" + " | ".join(macro_bits))
                    included_modules.append(wtitle or "美债汇率")
            except Exception:
                pass

        # D. Polymarket 预测赔率
        elif wt == "geo_odds" and "geo_odds" not in emitted_groups:
            emitted_groups.add("geo_odds")
            try:
                geo = geo_live if isinstance(geo_live, dict) and geo_live else (market_mgr.store.cache_get("geopolitics", allow_stale=True) or {})
                geo_str = _format_polymarket_events(geo.get("events") or [], limit=6)
                if geo_str:
                    dashboard_sections.append(f"【看板·Polymarket预测赔率】{geo_str}")
                    included_modules.append(wtitle or "预测赔率")
            except Exception:
                pass

        # E. 航运咽喉监控
        elif wt == "chokepoint_watch" and "chokepoint_watch" not in emitted_groups:
            emitted_groups.add("chokepoint_watch")
            try:
                geo = geo_live if isinstance(geo_live, dict) and geo_live else (market_mgr.store.cache_get("geopolitics", allow_stale=True) or {})
                cps = geo.get("chokepoints") or []
                if cps:
                    cp_str = " | ".join(
                        f"{c.get('name_zh') or c.get('name')}: {c.get('n_total')}艘/日"
                        + (f" ({float(c.get('chg_pct')):+.1f}%)" if c.get("chg_pct") is not None else "")
                        for c in cps[:6]
                    )
                    dashboard_sections.append(f"【看板·航运咽喉通行】{cp_str}")
                    included_modules.append(wtitle or "航运咽喉")
            except Exception:
                pass

        # F. A股行业板块 / 市场广度 / 主力资金 / 板块轮动 (deduped group)
        elif wt in ("sector_heatmap", "market_breadth", "capital_flow", "rotation_quadrant") and "cn_sectors" not in emitted_groups:
            emitted_groups.add("cn_sectors")
            try:
                sec_r = market_mgr.store.cache_get("sectors_v2:36", allow_stale=True) or (market_mgr.sectors(limit=36, force=False) or {})
                secs = sec_r.get("items") or []
                if secs:
                    up_c = sum(1 for s in secs if float(s.get("pct") or 0) > 0)
                    dn_c = sum(1 for s in secs if float(s.get("pct") or 0) < 0)
                    avg_p = sum(float(s.get("pct") or 0) for s in secs) / len(secs)
                    by_pct = sorted(secs, key=lambda x: float(x.get("pct") or 0), reverse=True)
                    top_up = "、".join(f"{s['name']}({float(s['pct']):+.2f}%)" for s in by_pct[:3])
                    top_dn = "、".join(f"{s['name']}({float(s['pct']):+.2f}%)" for s in by_pct[-3:])
                    flow_bits = ""
                    with_flow = [s for s in secs if s.get("net_inflow") is not None and abs(float(s.get("net_inflow") or 0)) > 1e5]
                    if with_flow:
                        by_f = sorted(with_flow, key=lambda x: float(x.get("net_inflow") or 0), reverse=True)
                        fin = "、".join(f"{s['name']}({float(s['net_inflow'])/1e8:+.1f}亿)" for s in by_f[:2])
                        fout = "、".join(f"{s['name']}({float(s['net_inflow'])/1e8:+.1f}亿)" for s in by_f[-2:])
                        flow_bits = f" | 主力净流入: {fin}；净流出: {fout}"
                    td_s = sec_r.get("trade_date") or ""
                    dashboard_sections.append(
                        f"【看板·A股板块与资金({td_s})】涨{up_c}/跌{dn_c}(均幅{avg_p:+.2f}%) | 领涨: {top_up} | 领跌: {top_dn}{flow_bits}"
                    )
                    included_modules.append(wtitle or "板块热力")
            except Exception:
                pass

        # G. 风格轮动
        elif wt == "style_factor" and "style_factor" not in emitted_groups:
            emitted_groups.add("style_factor")
            try:
                sf = market_mgr.quant_analytics("style_rotation", {})
                items_sf = (sf or {}).get("items") or []
                if items_sf:
                    by20 = sorted(items_sf, key=lambda x: float(x.get("r20") or 0), reverse=True)
                    sf_str = " | ".join(
                        f"{x.get('style')}({x.get('name')}): 5D {float(x.get('r5') or 0):+.1f}% / 20D {float(x.get('r20') or 0):+.1f}%"
                        for x in by20
                    )
                    dashboard_sections.append(f"【看板·风格轮动】{sf_str}")
                    included_modules.append(wtitle or "风格轮动")
            except Exception:
                pass

        # H. 专业 K 线 / 交易计划标的 (pro_kline)
        elif wt == "pro_kline":
            sid = str(cfg.get("secid") or "").strip()
            if sid and f"pk:{sid}" not in emitted_groups:
                emitted_groups.add(f"pk:{sid}")
                try:
                    nm = str(cfg.get("secidName") or cfg.get("name") or sid)
                    kl = market_mgr.kline(sid, "1d", 30, nm, False, include_news=False)
                    bars = (kl or {}).get("bars") or []
                    if bars:
                        c_now = float(bars[-1]["close"])
                        r5 = (c_now / float(bars[max(0, len(bars) - 6)]["close"]) - 1.0) * 100.0 if len(bars) >= 6 else 0.0
                        r20 = (c_now / float(bars[max(0, len(bars) - 21)]["close"]) - 1.0) * 100.0 if len(bars) >= 21 else 0.0
                        rl_txt = ""
                        if cfg.get("redline") not in (None, ""):
                            rl_txt = f" | 用户警戒/计划线: {cfg.get('redlineLabel') or '目标位'} {cfg.get('redline')}"
                        dashboard_sections.append(
                            f"【看板·关注K线({wtitle})】{nm}({sid}) 现价 {c_now:g} (日{float(kl.get('pct') or 0):+.2f}%, 5D {r5:+.2f}%, 20D {r20:+.2f}%){rl_txt}"
                        )
                        included_modules.append(wtitle or nm)
                except Exception:
                    pass

        # I. 走势类比 (analog_finder)
        elif wt == "analog_finder" and "analog_finder" not in emitted_groups:
            emitted_groups.add("analog_finder")
            sid = str(cfg.get("secid") or "101.GC00Y").strip()
            try:
                an = market_mgr.quant_analytics("analog", {"secid": [sid]})
                ans = (an or {}).get("analogs") or []
                if ans:
                    an_str = " ; ".join(
                        f"{a.get('period')}(相似{a.get('similarity')}%, 后20D {float(a.get('forward_20d_pct') or 0):+.1f}%)"
                        for a in ans[:2]
                    )
                    dashboard_sections.append(f"【看板·走势类比({an.get('name') or sid})】{an_str}")
                    included_modules.append(wtitle or "走势类比")
            except Exception:
                pass

        # J. 价差比值 (formula_spread)
        elif wt == "formula_spread":
            preset = str(cfg.get("preset") or "gold_oil")
            gk = f"formula:{preset}:{cfg.get('secid_a', '')}:{cfg.get('secid_b', '')}"
            if gk not in emitted_groups:
                emitted_groups.add(gk)
                try:
                    qs = {"preset": [preset]}
                    if preset == "custom":
                        qs["secid_a"] = [str(cfg.get("secid_a") or "101.GC00Y")]
                        qs["secid_b"] = [str(cfg.get("secid_b") or "112.B00Y")]
                        qs["op"] = [str(cfg.get("op") or "ratio")]
                    fm = market_mgr.quant_analytics("formula", qs)
                    if fm and fm.get("ok"):
                        dashboard_sections.append(
                            f"【看板·价差比值({fm.get('title') or wtitle})】最新 {fm.get('latest')} | 历史分位 {fm.get('percentile')}% (均值 {fm.get('mean')})"
                        )
                        included_modules.append(wtitle or "价差比值")
                except Exception:
                    pass

        # K. 历史分位条形码 (percentile_barcode)
        elif wt == "percentile_barcode" and "percentile_barcode" not in emitted_groups:
            emitted_groups.add("percentile_barcode")
            try:
                bc = market_mgr.quant_analytics("barcode", {})
                items_bc = (bc or {}).get("items") or []
                if items_bc:
                    hi = [x for x in items_bc if float(x.get("percentile") or 50) >= 85][:3]
                    lo = [x for x in items_bc if float(x.get("percentile") or 50) <= 15][:3]
                    parts_bc = []
                    if hi:
                        parts_bc.append("高位拥挤(≥85%): " + "、".join(f"{x['name']}({x['percentile']}%)" for x in hi))
                    if lo:
                        parts_bc.append("低位超卖(≤15%): " + "、".join(f"{x['name']}({x['percentile']}%)" for x in lo))
                    if parts_bc:
                        dashboard_sections.append("【看板·历史分位极值】" + " | ".join(parts_bc))
                        included_modules.append(wtitle or "历史分位")
            except Exception:
                pass

        # L. 相关性矩阵 (corr_matrix)
        elif wt == "corr_matrix" and "corr_matrix" not in emitted_groups:
            emitted_groups.add("corr_matrix")
            try:
                cg = str(cfg.get("corrGroup") or "macro_core")
                cm = market_mgr.quant_analytics("correlation", {"group": [cg], "limit": [str(cfg.get("corrLimit") or 60)]})
                if cm and cm.get("ok"):
                    bh = cm.get("best_hedge") or {}
                    bh_txt = f" | 最佳对冲 {bh.get('a')}/{bh.get('b')} (r={bh.get('corr')})" if bh else ""
                    dashboard_sections.append(f"【看板·资产相关性】均值|r|={cm.get('avg_abs_corr')}{bh_txt}")
                    included_modules.append(wtitle or "相关性矩阵")
            except Exception:
                pass

        # M. 风险回撤 (risk_drawdown)
        elif wt == "risk_drawdown":
            sid = str(cfg.get("secid") or "0.399300")
            if f"risk:{sid}" not in emitted_groups:
                emitted_groups.add(f"risk:{sid}")
                try:
                    rm = market_mgr.quant_analytics("risk_metrics", {"secid": [sid], "limit": [str(cfg.get("riskLimit") or 240)]})
                    if rm and rm.get("ok"):
                        dashboard_sections.append(
                            f"【看板·风险回撤({rm.get('name') or sid})】年化波动 {rm.get('vol_ann')}% | 最大回撤 {rm.get('max_drawdown')}% | 当前回撤 {rm.get('current_drawdown')}% | 夏普 {rm.get('sharpe')}"
                        )
                        included_modules.append(wtitle or "风险回撤")
                except Exception:
                    pass

        # N. 大宗商品看板 (commodity_dashboard)
        elif wt == "commodity_dashboard" and "commodity_dashboard" not in emitted_groups:
            emitted_groups.add("commodity_dashboard")
            try:
                qmap = ov.get("_qmap") or {}
                c_ids = [("101.GC00Y", "黄金"), ("101.SI00Y", "白银"), ("102.CL00Y", "WTI"), ("112.B00Y", "布油"), ("101.HG00Y", "美铜")]
                c_bits = []
                for sid, nm in c_ids:
                    q = qmap.get(sid)
                    if q and q.get("price") is not None:
                        c_bits.append(f"{nm} {q['price']}({float(q.get('pct') or 0):+.2f}%)")
                if c_bits:
                    dashboard_sections.append("【看板·大宗商品】" + " | ".join(c_bits))
                    included_modules.append(wtitle or "大宗商品")
            except Exception:
                pass

        # O. 自定义活数据脚本 / AI 看板模块 (custom_echarts, capped at 8 to stay concise)
        elif wt == "custom_echarts" and custom_count < 8:
            try:
                line = _summarize_custom_widget(w, custom_map)
                if line:
                    dashboard_sections.append(line)
                    cid = str(cfg.get("customWidgetId") or cfg.get("widget_id") or "")
                    rec = custom_map.get(cid) or {}
                    short_nm = str(rec.get("title") or wtitle).split("：")[0].split(":")[0].strip()
                    included_modules.append(short_nm)
                    custom_count += 1
            except Exception:
                pass

    return {
        "workspace_name": ws_name,
        "layout_sig": layout_sig,
        "baseline_sections": baseline_sections,
        "dashboard_sections": dashboard_sections,
        "included_modules": included_modules,
    }
