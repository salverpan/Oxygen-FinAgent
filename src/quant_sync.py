from __future__ import annotations

"""
O2 Unified Data Hub Warehouse Sync Engine (Multi-Source Failover + Optional External APIs + 5m K-lines).

Architecture:
1. Built-in zero-config free multi-source chain works out of the box WITHOUT any external API key:
   - CN daily: EastMoney -> Baostock -> pytdx -> Tencent -> Sina -> Yahoo
   - CN 5m:    Baostock (10-year deep backfill) / EastMoney (recent) -> pytdx -> Sina -> Tencent
   - HK/US:    Yahoo -> EastMoney -> Tencent -> Stooq -> Nasdaq
   - PIT Fundamentals: EastMoney DataCenter + Baostock (CN) / SEC EDGAR (US)
   - MoneyFlow: EastMoney
2. Optional External APIs (configured in `config.json -> api_connectors`):
   - Tushare (optional!): When configured & healthy, accelerates `cn_all` via trade_date batch
     (`daily`, `adj_factor`, `daily_basic`, `stk_limit`) and `cn_fundamentals` via `fina_indicator_vip`.
     If unconfigured or circuit-broken, seamlessly falls back to free built-in providers!
   - FMP / Finnhub / any user connector with declarative `hub_binding` automatically plug into
     their matching market & dataset priority chains.
3. True gap-fill incremental updates + atomic ZSTD Parquet partitioning + `instrument_aliases` sync.
"""

import concurrent.futures
import datetime
import hashlib
import json
import math
import os
import re
import time
from typing import Any, Callable

import numpy as np

import quant_store as qstore
from data_hub import (
    DataProviderManager,
    canonicalize,
    to_eastmoney_secid,
    upsert_instrument_aliases,
)


FINA_VIP_FIELDS = (
    "ts_code,ann_date,end_date,roe,roe_dt,roa,grossprofit_margin,"
    "netprofit_margin,debt_to_assets,current_ratio,or_yoy,netprofit_yoy,ocfps,eps,bps"
)

DAILY_BASIC_FIELDS = (
    "ts_code,trade_date,pe_ttm,pb,ps_ttm,dv_ttm,total_mv,circ_mv,turnover_rate_f,volume_ratio"
)


def _effective_market_end(end_dt: datetime.date, market: str = "CN_STOCK") -> datetime.date:
    try:
        from data_hub.calendars import latest_session_on_or_before
        return latest_session_on_or_before(market, end_dt)
    except Exception:
        wd = end_dt.weekday()
        if wd == 5:
            return end_dt - datetime.timedelta(days=1)
        if wd == 6:
            return end_dt - datetime.timedelta(days=2)
        return end_dt


def _quarter_periods(start_year: int, end_dt: datetime.date) -> list[str]:
    out: list[str] = []
    q_ends = ((3, 31), (6, 30), (9, 30), (12, 31))
    for y in range(start_year, end_dt.year + 1):
        for m, d in q_ends:
            qd = datetime.date(y, m, d)
            if qd <= end_dt:
                out.append(qd.strftime("%Y%m%d"))
    return out


def _compute_symbol_gaps(
    cov: tuple[str, str, int] | None,
    start_dt: datetime.date,
    end_dt: datetime.date,
    *,
    force_full: bool = False,
    incremental_only: bool = False,
    min_rows: int = 5,
    market: str = "CN_STOCK",
) -> list[tuple[datetime.date, datetime.date]]:
    """Compute minimal date windows to fetch for a symbol without re-downloading covered history."""
    if force_full or not cov or cov[2] < min_rows:
        return [(start_dt, end_dt)]

    eff_end = _effective_market_end(end_dt, market)
    try:
        c_min = datetime.date.fromisoformat(cov[0][:10])
        c_max = datetime.date.fromisoformat(cov[1][:10])
    except ValueError:
        return [(start_dt, end_dt)]

    gaps: list[tuple[datetime.date, datetime.date]] = []
    if not incremental_only and c_min > (start_dt + datetime.timedelta(days=18)):
        head_end = min(end_dt, c_min + datetime.timedelta(days=3))
        if start_dt < head_end:
            gaps.append((start_dt, head_end))

    if c_max < eff_end:
        tail_start = max(start_dt, c_max - datetime.timedelta(days=3))
        if tail_start <= end_dt:
            gaps.append((tail_start, end_dt))

    return gaps


def run_sync(
    params: dict[str, Any],
    store_dir: str,
    dbp: str,
    *,
    ts_call_ex: Callable[..., tuple[list[dict], str]],
    fetch_yf_daily: Callable[[str, datetime.date, datetime.date, str], list[dict]],
    emit_progress: Callable[[int, str], None],
    db_con: Callable[..., Any],
    secid_from_ts: Callable[[str], str],
    parse_custom_symbol: Callable[[str], tuple[str, str, str, str]],
    iso_date: Callable[[Any], str],
    safe_float: Callable[..., float],
    env_check_fn: Callable[[str, str], dict],
    etf_defaults: list[tuple[str, str]],
    us_stocks_defaults: list[tuple[str, str, str, str]],
    us_etf_defaults: list[tuple[str, str, str, str]],
    hk_stocks_defaults: list[tuple[str, str, str, str]],
    global_defaults: list[tuple[str, str, str]],
) -> dict[str, Any]:
    ts_base = str(params.get("tushare_base") or "").strip()
    ts_token = str(params.get("tushare_token") or "").strip()
    proxy_url = str(params.get("proxy_url") or "").strip()
    api_connectors = params.get("api_connectors") if isinstance(params.get("api_connectors"), list) else []
    source_mode = str(params.get("market_source_mode") or "auto").strip().lower()
    cancel_file = str(params.get("cancel_file") or "").strip()
    force_full = bool(params.get("force"))
    incremental_only = bool(params.get("incremental_only"))
    include_delisted = bool(params.get("include_delisted", True))
    save_raw = bool(params.get("save_raw", False))
    job_id = str(params.get("job_id") or "")

    # Initialize unified DataProviderManager (builtin free sources + optional external APIs)
    explicit_ts = (ts_base, ts_token) if (ts_base and ts_token) else None
    mgr = DataProviderManager(
        proxy_url=proxy_url,
        api_connectors=api_connectors,
        explicit_tushare=explicit_ts,
        db_path=dbp,
    )
    ts_prov = mgr.get_tushare_provider()
    has_tushare = (ts_prov is not None and source_mode != "free_only")
    if has_tushare and not (ts_base and ts_token):
        ts_base, ts_token = ts_prov.base_url, ts_prov.token

    raw_custom = params.get("custom_symbols") or []
    if isinstance(raw_custom, str):
        custom_symbols = [x.strip() for x in re.split(r"[\s,;，；\n]+", raw_custom) if x.strip()]
    else:
        custom_symbols = [str(x).strip() for x in raw_custom if str(x).strip()]

    # Resolve scopes (honor explicit empty list when custom_symbols are provided)
    scopes_raw = params.get("scopes")
    if isinstance(scopes_raw, list):
        scopes = {str(x).strip().lower() for x in scopes_raw if str(x).strip()}
        if not scopes and not custom_symbols:
            scopes = {"cn_all", "cn_fundamentals", "etf_pool", "hk_stocks", "us_stocks", "us_etf", "global"}
    else:
        sc = str(params.get("scope") or ("custom" if custom_symbols else "all")).strip().lower()
        if sc in ("all", "cn_all_core", "standard"):
            scopes = {"cn_all", "cn_fundamentals", "etf_pool", "hk_stocks", "us_stocks", "us_etf", "global"}
        elif sc == "hs300_full":
            scopes = {"hs300_full", "etf_pool"}
        elif sc == "custom":
            scopes = set()
        else:
            scopes = {sc}

    # Date range (default 10 years for daily; configurable for 5m)
    today = datetime.date.today()
    raw_start = str(params.get("start_date") or "").strip()[:10]
    raw_end = str(params.get("end_date") or "").strip()[:10]
    try:
        years = max(0.25, min(20.0, float(params.get("years") or 10.0)))
    except Exception:
        years = 10.0
    try:
        years_5m = max(0.1, min(10.0, float(params.get("years_5m") or min(years, 5.0))))
    except Exception:
        years_5m = 5.0

    try:
        end_dt = datetime.date.fromisoformat(raw_end) if raw_end else today
    except ValueError:
        end_dt = today
    try:
        start_dt = (
            datetime.date.fromisoformat(raw_start)
            if raw_start
            else (end_dt - datetime.timedelta(days=int(round(years * 365.25))))
        )
    except ValueError:
        start_dt = end_dt - datetime.timedelta(days=int(round(years * 365.25)))
    if start_dt >= end_dt:
        start_dt = end_dt - datetime.timedelta(days=365)

    start_5m_dt = (
        start_dt
        if raw_start
        else (end_dt - datetime.timedelta(days=int(round(years_5m * 365.25))))
    )

    hs300_limit = max(10, min(300, int(params.get("hs300_limit") or 300)))
    zz500_limit = max(10, min(500, int(params.get("zz500_limit") or 500)))
    cn_5m_limit = max(10, min(6000, int(params.get("cn_5m_limit") or 300)))

    explicit_key = str(params.get("resume_task_key") or "").strip()
    if explicit_key:
        task_key = explicit_key
    else:
        sig_obj = {
            "scopes": sorted(scopes),
            "start": start_dt.isoformat(),
            "end": end_dt.isoformat(),
            "delisted": include_delisted if "cn_all" in scopes else False,
            "inc": incremental_only,
            "custom": sorted(custom_symbols),
        }
        task_key = "sync_" + hashlib.sha1(json.dumps(sig_obj, sort_keys=True).encode("utf-8")).hexdigest()[:12]

    def _is_cancelled() -> bool:
        return bool(cancel_file and os.path.isfile(cancel_file))

    def _ts_call(api_name: str, p: dict, fields: str = "", timeout: float = 20.0) -> list[dict]:
        if not has_tushare:
            return []
        rows, _ = ts_call_ex(ts_base, ts_token, api_name, p, fields=fields, timeout=timeout)
        return rows

    mode_lbl = "增量更新" if incremental_only else "全量/补缺同步"
    src_lbl = "可选外部 Tushare + 内置免费多源" if has_tushare else "纯内置免费多源 (东财/Baostock/通达信/腾讯/新浪/Yahoo/Stooq)"
    emit_progress(3, f"准备{mode_lbl}（{start_dt.isoformat()} ~ {end_dt.isoformat()}）· 数据通道: {src_lbl}")

    # -----------------------------------------------------------------------
    # Step 0: Load CN stock master metadata (Tushare optional -> EastMoney / Baostock free)
    # -----------------------------------------------------------------------
    stock_names: dict[str, tuple[str, str, int]] = {}  # symbol -> (name, industry, is_active)
    em_daily_basic_today: list[dict] = []
    need_cn_meta = any(
        k in scopes for k in ("cn_all", "cn_fundamentals", "cn_5m", "cn_moneyflow", "hs300", "hs300_full", "zz500")
    )

    if need_cn_meta:
        sl_rows, sl_src = mgr.fetch_stock_list("CN_STOCK", include_delisted=include_delisted, mode=source_mode)
        today_iso = today.isoformat()
        con_i = db_con(dbp, readonly=False)
        try:
            for r in sl_rows:
                sym = str(r.get("symbol") or "")
                if not sym:
                    continue
                nm = str(r.get("name") or sym)
                ind = str(r.get("industry") or "综合")
                act = int(r.get("is_active", 1))
                stock_names[sym] = (nm, ind, act)
                upsert_instrument_aliases(con_i, sym, name=nm, market="CN_STOCK", industry=ind, asset_class="EQUITY")
                # Free daily_basic snapshot from EastMoney stock list!
                if sl_src == "eastmoney" and r.get("pe_ttm") is not None:
                    em_daily_basic_today.append({
                        "symbol": sym,
                        "trade_date": today_iso,
                        "pe_ttm": r.get("pe_ttm"),
                        "pb": r.get("pb"),
                        "ps_ttm": np.nan,
                        "dv_ttm": np.nan,
                        "total_mv": (r["total_mv"] / 10000.0) if r.get("total_mv") else np.nan,
                        "circ_mv": (r["circ_mv"] / 10000.0) if r.get("circ_mv") else np.nan,
                        "turnover_rate_f": r.get("turnover_rate_f"),
                        "volume_ratio": r.get("volume_ratio"),
                    })
            con_i.commit()
        finally:
            con_i.close()

    def _index_top_codes(index_code: str, lim: int) -> list[str]:
        if has_tushare:
            w_start = (today - datetime.timedelta(days=90)).strftime("%Y%m%d")
            w_rows = _ts_call(
                "index_weight",
                {"index_code": index_code, "start_date": w_start, "end_date": today.strftime("%Y%m%d")},
            )
            if w_rows:
                latest_td = max(str(r.get("trade_date") or "") for r in w_rows)
                latest_w = [r for r in w_rows if str(r.get("trade_date") or "") == latest_td]
                latest_w.sort(key=lambda x: safe_float(x.get("weight")), reverse=True)
                return [str(r["con_code"]) for r in latest_w if r.get("con_code")][:lim]
        # Free fallback via Baostock hs300 / zz500 constituents
        try:
            import baostock as _bs
            from data_hub.providers.baostock_provider import _BS_LOCK, _ensure_login, _rs_to_rows
            with _BS_LOCK:
                if _ensure_login():
                    rs = _bs.query_hs300_stocks() if index_code == "000300.SH" else _bs.query_zz500_stocks()
                    rows, _ = _rs_to_rows(rs)
                    out_c = []
                    for r in rows:
                        c, _, _ = canonicalize(str(r.get("code") or ""))
                        if c:
                            out_c.append(c)
                    if out_c:
                        return out_c[:lim]
        except Exception:
            pass
        return list(stock_names.keys())[:lim]

    hs300_codes: list[str] = []
    zz500_codes: list[str] = []
    if any(k in scopes for k in ("cn_all", "hs300", "hs300_full", "cn_5m", "cn_fundamentals", "cn_moneyflow")):
        lim = 300 if ("cn_all" in scopes or "hs300_full" in scopes) else hs300_limit
        hs300_codes = _index_top_codes("000300.SH", lim)
    if any(k in scopes for k in ("cn_all", "zz500")):
        lim = 500 if "cn_all" in scopes else zz500_limit
        zz500_codes = _index_top_codes("000905.SH", lim)

    # -----------------------------------------------------------------------
    # Plan Phase 1: Full A-share Daily
    #   Mode A (with optional Tushare): ultra-fast trade_date batch calls
    #   Mode B (without Tushare / free-only): multi-source per-symbol failover (EastMoney/Baostock/Pytdx/Tencent/Sina)
    # -----------------------------------------------------------------------
    cn_missing_dates: list[str] = []
    cn_skipped_dates = 0
    cn_free_fallback_syms: list[tuple[str, str, str, str]] = []

    if "cn_all" in scopes:
        if has_tushare:
            cn_start_dt = start_dt
            if incremental_only and not force_full:
                st_now = qstore.get_store_stats(store_dir)
                cn_max = ((st_now.get("markets") or {}).get("CN_STOCK") or {}).get("max_date") or ""
                if cn_max:
                    try:
                        cn_start_dt = max(start_dt, datetime.date.fromisoformat(cn_max[:10]) - datetime.timedelta(days=7))
                    except ValueError:
                        cn_start_dt = max(start_dt, end_dt - datetime.timedelta(days=45))
                else:
                    cn_start_dt = max(start_dt, end_dt - datetime.timedelta(days=45))

            open_dates_iso, _cal_src = mgr.fetch_trade_calendar(cn_start_dt, end_dt, mode=source_mode)
            open_dates = [d.replace("-", "") for d in open_dates_iso]
            now_local = datetime.datetime.now()
            today_str = today.strftime("%Y%m%d")
            if today_str in open_dates and (now_local.hour < 15 or (now_local.hour == 15 and now_local.minute < 25)):
                open_dates = [d for d in open_dates if d != today_str]

            covered_dates = set() if force_full else qstore.get_cn_covered_dates(store_dir, min_symbols=1800)
            for td in open_dates:
                if iso_date(td) in covered_dates:
                    cn_skipped_dates += 1
                else:
                    cn_missing_dates.append(td)

            by_yr: dict[str, list[str]] = {}
            for td in cn_missing_dates:
                by_yr.setdefault(td[:4], []).append(td)
            cn_missing_dates = []
            for yr in sorted(by_yr.keys(), reverse=True):
                cn_missing_dates.extend(sorted(by_yr[yr]))
        else:
            # Free multi-source mode for CN stocks (no Tushare needed!)
            for sym, (nm, ind, act) in stock_names.items():
                if not include_delisted and not act:
                    continue
                cn_free_fallback_syms.append((sym, nm, "CN_STOCK", ind))

    # -----------------------------------------------------------------------
    # Plan Phase 2: PIT Fundamentals (`cn_fundamentals` + optional `us_fundamentals`)
    # -----------------------------------------------------------------------
    pending_quarters: list[str] = []
    skipped_quarters = 0
    free_fund_syms: list[tuple[str, str]] = []  # (symbol, market)

    if "cn_fundamentals" in scopes:
        if has_tushare:
            all_q = _quarter_periods(start_dt.year - 1, end_dt)
            if incremental_only and not force_full:
                pending_quarters = all_q[-2:] if all_q else []
                skipped_quarters = max(0, len(all_q) - len(pending_quarters))
            else:
                covered_q = set() if force_full else qstore.get_covered_fundamental_periods(store_dir, min_symbols=1200)
                recent_two = set(all_q[-2:]) if all_q else set()
                for q in reversed(all_q):
                    if (q in covered_q) and (q not in recent_two):
                        skipped_quarters += 1
                    else:
                        pending_quarters.append(q)
        else:
            # Free PIT fundamentals via EastMoney DataCenter + Baostock (HS300 + ZZ500 core or listed)
            cn_f_pool = list(dict.fromkeys(hs300_codes + zz500_codes)) or list(stock_names.keys())[:500]
            for s in cn_f_pool:
                free_fund_syms.append((s, "CN_STOCK"))

    if "us_fundamentals" in scopes:
        for _, ys, _, _ in us_stocks_defaults:
            free_fund_syms.append((ys, "US_STOCK"))

    # -----------------------------------------------------------------------
    # Plan Phase 3: Unified Multi-Source Per-Symbol Daily Tasks
    # (CN Indices, CN ETFs, HS300/ZZ500, CN free fallback, HK, US, Global, Custom)
    # -----------------------------------------------------------------------
    etf_name_map = dict(etf_defaults)
    benchmarks = [
        ("000300.SH", "沪深300指数", "CN_INDEX", "指数"),
        ("000905.SH", "中证500指数", "CN_INDEX", "指数"),
        ("000001.SH", "上证指数", "CN_INDEX", "指数"),
        ("399006.SZ", "创业板指", "CN_INDEX", "指数"),
    ]
    sym_daily_tasks: list[tuple[str, str, str, str, str]] = []  # (symbol, secid, name, market, industry)
    seen_daily: set[str] = set()

    def _add_daily(sym: str, secid: str, nm: str, mkt: str, ind: str) -> None:
        cs, imkt, _ = canonicalize(sym)
        if not cs or cs in seen_daily:
            return
        seen_daily.add(cs)
        sym_daily_tasks.append((cs, secid or to_eastmoney_secid(cs), nm or cs, mkt or imkt, ind or mkt or "综合"))

    if any(k in scopes for k in ("cn_all", "hs300", "hs300_full", "zz500", "etf_pool", "cn_5m")):
        for tc, nm, mkt, ind in benchmarks:
            _add_daily(tc, secid_from_ts(tc), nm, mkt, ind)
    if "etf_pool" in scopes:
        for tc, nm in etf_defaults:
            _add_daily(tc, secid_from_ts(tc), nm, "CN_ETF", "A股ETF")
    if "cn_all" not in scopes:
        for tc in hs300_codes + zz500_codes:
            nm, ind, _ = stock_names.get(tc, (tc, "A股", 1))
            _add_daily(tc, secid_from_ts(tc), nm, "CN_STOCK", ind)
    elif cn_free_fallback_syms:
        for sym, nm, mkt, ind in cn_free_fallback_syms:
            _add_daily(sym, secid_from_ts(sym), nm, mkt, ind)

    if "us_stocks" in scopes:
        for secid, ys, nm, ind in us_stocks_defaults:
            _add_daily(ys, secid, nm, "US_STOCK", ind)
        _add_daily("^GSPC", "100.SPX", "标普500指数", "GLOBAL", "US_INDEX")
        _add_daily("^NDX", "100.NDX", "纳斯达克100指数", "GLOBAL", "US_INDEX")

    if "us_etf" in scopes:
        for secid, ys, nm, ind in us_etf_defaults:
            _add_daily(ys, secid, nm, "US_ETF", ind)

    if "hk_stocks" in scopes:
        for secid, ys, nm, ind in hk_stocks_defaults:
            _add_daily(ys, secid, nm, "HK_STOCK", ind)
        _add_daily("^HSI", "100.HSI", "恒生指数", "GLOBAL", "HK_INDEX")

    if "global" in scopes:
        for secid, ys, nm in global_defaults:
            _add_daily(ys, secid, nm, "GLOBAL", "GlobalAsset")

    us_name_lookup = {ys: (nm, ind) for _, ys, nm, ind in us_stocks_defaults + us_etf_defaults}
    hk_name_lookup = {ys: (nm, ind) for _, ys, nm, ind in hk_stocks_defaults}
    custom_canonical: list[tuple[str, str, str, str, str]] = []
    for raw_c in custom_symbols:
        cs, mkt, _ = canonicalize(raw_c)
        if not cs:
            continue
        secid = to_eastmoney_secid(cs)
        nm, ind = us_name_lookup.get(cs) or hk_name_lookup.get(cs) or (
            (stock_names[cs][0], stock_names[cs][1]) if cs in stock_names else (etf_name_map.get(cs, cs), mkt)
        )
        _add_daily(cs, secid, nm, mkt, ind)
        custom_canonical.append((cs, secid, nm, mkt, ind))

    # Automatically include user's watchlist symbols in incremental/full sync so custom symbols stay fresh in Parquet
    if bool(params.get("include_watchlist", True)) and dbp and os.path.isfile(dbp):
        try:
            con_wl = db_con(dbp, readonly=True)
            try:
                wl_rows = con_wl.execute("SELECT secid, symbol, name FROM watchlist").fetchall()
            finally:
                con_wl.close()
            for wr in wl_rows or []:
                wsid = str(wr[0] or "").strip()
                wsym = str(wr[1] or wsid).strip()
                wnm = str(wr[2] or wsym).strip()
                if not wsid or wsid.startswith("CBR."):
                    continue
                cs, wmkt, _ = canonicalize(wsid)
                if cs:
                    _add_daily(cs, wsid, wnm, wmkt, wmkt or "Watchlist")
        except Exception:
            pass

    # -----------------------------------------------------------------------
    # Plan Phase 4: 5-Minute K-Line Sync Tasks (`cn_5m`, `hk_5m`, `us_5m`)
    # -----------------------------------------------------------------------
    m5_tasks_raw: list[tuple[str, str, str, str, str]] = []
    seen_5m: set[str] = set()

    def _add_5m(sym: str, secid: str, nm: str, mkt: str, ind: str) -> None:
        cs, imkt, _ = canonicalize(sym)
        if not cs or cs in seen_5m:
            return
        seen_5m.add(cs)
        m5_tasks_raw.append((cs, secid or to_eastmoney_secid(cs), nm or cs, mkt or imkt, ind or mkt or "综合"))

    if "cn_5m" in scopes:
        pool_5m: list[str] = [c[0] for c in custom_canonical if c[3].startswith("CN")]
        if "cn_all" in scopes:
            pool_5m.extend(hs300_codes + [t[0] for t in etf_defaults] + list(stock_names.keys()))
        elif "hs300" in scopes or "hs300_full" in scopes or "zz500" in scopes:
            if "hs300" in scopes or "hs300_full" in scopes:
                pool_5m.extend(hs300_codes)
            if "zz500" in scopes:
                pool_5m.extend(zz500_codes)
            if "etf_pool" in scopes:
                pool_5m.extend(t[0] for t in etf_defaults)
        elif "etf_pool" in scopes:
            pool_5m.extend(t[0] for t in etf_defaults)
        elif not pool_5m:
            pool_5m.extend(hs300_codes + [t[0] for t in etf_defaults] + list(stock_names.keys()))
        pool_5m = list(dict.fromkeys(pool_5m))[:cn_5m_limit]
        for tc in pool_5m:
            nm, ind, _ = stock_names.get(tc, (etf_name_map.get(tc, tc), "A股", 1))
            _, mkt, _ = canonicalize(tc)
            _add_5m(tc, to_eastmoney_secid(tc), nm, mkt or "CN_STOCK", ind)
    if "hk_5m" in scopes:
        for secid, ys, nm, ind in hk_stocks_defaults:
            _add_5m(ys, secid, nm, "HK_STOCK", ind)
    if "us_5m" in scopes:
        for secid, ys, nm, ind in us_stocks_defaults + us_etf_defaults:
            _, mkt, _ = canonicalize(ys)
            _add_5m(ys, secid, nm, mkt or "US_STOCK", ind)

    # -----------------------------------------------------------------------
    # Plan Phase 5: MoneyFlow Sync (`cn_moneyflow`)
    # -----------------------------------------------------------------------
    mf_syms: list[str] = []
    if "cn_moneyflow" in scopes:
        mf_syms = [c[0] for c in custom_canonical if c[3] == "CN_STOCK"] or hs300_codes[:150] or list(stock_names.keys())[:150]

    # Gap calculations against local Parquet warehouse
    cov_map = {} if force_full else qstore.get_symbol_coverage(store_dir)
    cov_5m_map = {} if force_full else qstore.get_symbol_5m_coverage(store_dir)

    pending_daily: list[tuple[tuple[str, str, str, str, str], list[tuple[datetime.date, datetime.date]]]] = []
    pending_5m: list[tuple[tuple[str, str, str, str, str], list[tuple[datetime.date, datetime.date]]]] = []
    skipped_syms = 0

    for t in sym_daily_tasks:
        gaps = _compute_symbol_gaps(
            cov_map.get(t[0]), start_dt, end_dt, force_full=force_full, incremental_only=incremental_only, market=t[3]
        )
        if gaps:
            pending_daily.append((t, gaps))
        else:
            skipped_syms += 1

    for t in m5_tasks_raw:
        gaps = _compute_symbol_gaps(
            cov_5m_map.get(t[0]), start_5m_dt, end_dt, force_full=force_full, incremental_only=incremental_only, min_rows=30, market=t[3]
        )
        if gaps:
            pending_5m.append((t, gaps))
        else:
            skipped_syms += 1

    total_units = (
        len(cn_missing_dates)
        + cn_skipped_dates
        + len(pending_quarters)
        + skipped_quarters
        + len(free_fund_syms)
        + len(sym_daily_tasks)
        + len(m5_tasks_raw)
        + len(mf_syms)
    )
    done_units = cn_skipped_dates + skipped_quarters + skipped_syms
    now_ts = int(time.time())

    safe_task_params = {
        "scopes": sorted(scopes),
        "start_date": start_dt.isoformat(),
        "end_date": end_dt.isoformat(),
        "years": years,
        "years_5m": years_5m,
        "include_delisted": include_delisted,
        "incremental_only": incremental_only,
        "hs300_limit": hs300_limit,
        "zz500_limit": zz500_limit,
        "custom_symbols": custom_symbols,
    }

    def _update_task_row(status: str = "running", failed: int = 0) -> None:
        con_t = db_con(dbp, readonly=False)
        try:
            con_t.execute(
                """INSERT INTO sync_tasks
                   (task_key, scopes_json, start_date, end_date, params_json,
                    total_symbols, done_symbols, failed_symbols, status, last_job_id, created_at, updated_at)
                   VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
                   ON CONFLICT(task_key) DO UPDATE SET
                     total_symbols=excluded.total_symbols,
                     done_symbols=excluded.done_symbols,
                     failed_symbols=excluded.failed_symbols,
                     status=excluded.status,
                     last_job_id=excluded.last_job_id,
                     updated_at=excluded.updated_at""",
                (
                    task_key,
                    json.dumps(sorted(scopes), ensure_ascii=False),
                    start_dt.isoformat(),
                    end_dt.isoformat(),
                    json.dumps(safe_task_params, ensure_ascii=False),
                    max(1, total_units),
                    done_units,
                    failed,
                    status,
                    job_id,
                    now_ts,
                    int(time.time()),
                ),
            )
            con_t.commit()
        finally:
            con_t.close()

    _update_task_row("running", 0)

    synced_bars_total = 0
    synced_5m_total = 0
    synced_basic_total = 0
    synced_limit_total = 0
    synced_fund_total = 0
    synced_mf_total = 0
    synced_cn_dates = 0
    failed_count = 0
    paused = False
    warnings: list[str] = []

    if em_daily_basic_today and not has_tushare:
        synced_basic_total += qstore.upsert_daily_basic(store_dir, em_daily_basic_today)

    def _pct() -> int:
        if total_units <= 0:
            return 94
        return max(6, min(94, 6 + int((done_units / total_units) * 88)))

    if cn_skipped_dates or skipped_quarters or skipped_syms:
        emit_progress(
            _pct(),
            f"增量校验完成：已跳过 {cn_skipped_dates} 个A股交易日 / {skipped_quarters} 季财报 / {skipped_syms} 只已最新标的",
        )

    # -----------------------------------------------------------------------
    # Execute Phase 1: Optional Tushare Fast Trade-Date Batch (`cn_all`)
    # -----------------------------------------------------------------------
    if cn_missing_dates and has_tushare and not _is_cancelled():
        emit_progress(_pct(), f"正在通过可选 Tushare 批量同步全量A股（待补 {len(cn_missing_dates)} 个交易日）...")

        def _pull_trade_date(td: str) -> tuple[str, list[dict], list[dict], list[dict], str]:
            d_rows, d_err = ts_call_ex(ts_base, ts_token, "daily", {"trade_date": td}, timeout=20.0)
            if not d_rows:
                return td, [], [], [], d_err or "当日无行情"
            af_rows = _ts_call("adj_factor", {"trade_date": td}, "ts_code,trade_date,adj_factor", timeout=20.0)
            b_rows = _ts_call("daily_basic", {"trade_date": td}, DAILY_BASIC_FIELDS, timeout=20.0)
            l_rows = _ts_call("stk_limit", {"trade_date": td}, "ts_code,trade_date,up_limit,down_limit", timeout=20.0)

            af_map: dict[str, float] = {}
            for a in af_rows:
                tc = str(a.get("ts_code") or "")
                af = safe_float(a.get("adj_factor"), 0.0)
                if tc and af > 0:
                    af_map[tc] = af

            dt = iso_date(td)
            bars_out: list[dict] = []
            for r in d_rows:
                tc = str(r.get("ts_code") or "")
                if not tc:
                    continue
                if not include_delisted and tc in stock_names and not stock_names[tc][2]:
                    continue
                c_raw = safe_float(r.get("close"), np.nan)
                if math.isnan(c_raw):
                    continue
                o_raw = safe_float(r.get("open"), c_raw)
                h_raw = safe_float(r.get("high"), max(o_raw, c_raw))
                l_raw = safe_float(r.get("low"), min(o_raw, c_raw))
                nm, ind = (stock_names[tc][0], stock_names[tc][1]) if tc in stock_names else (tc, "综合")
                bars_out.append({
                    "symbol": tc,
                    "secid": secid_from_ts(tc),
                    "trade_date": dt,
                    "name": nm,
                    "market": "CN_STOCK",
                    "industry": ind,
                    "open": round(o_raw, 4),
                    "high": round(h_raw, 4),
                    "low": round(l_raw, 4),
                    "close": round(c_raw, 4),
                    "volume": round(safe_float(r.get("vol"), 0.0), 2),
                    "amount": round(safe_float(r.get("amount"), 0.0) * 1000.0, 2),
                    "adj_factor": round(af_map.get(tc, 1.0), 6),
                    "pct_chg": round(safe_float(r.get("pct_chg"), 0.0), 4),
                    "source": "ext:tushare",
                    "is_raw": True,
                })

            basic_out: list[dict] = [
                {
                    "symbol": str(b.get("ts_code") or ""),
                    "trade_date": dt,
                    "pe_ttm": safe_float(b.get("pe_ttm"), np.nan),
                    "pb": safe_float(b.get("pb"), np.nan),
                    "ps_ttm": safe_float(b.get("ps_ttm"), np.nan),
                    "dv_ttm": safe_float(b.get("dv_ttm"), np.nan),
                    "total_mv": safe_float(b.get("total_mv"), np.nan),
                    "circ_mv": safe_float(b.get("circ_mv"), np.nan),
                    "turnover_rate_f": safe_float(b.get("turnover_rate_f"), np.nan),
                    "volume_ratio": safe_float(b.get("volume_ratio"), np.nan),
                }
                for b in b_rows
                if b.get("ts_code")
            ]

            limit_out: list[dict] = [
                {
                    "symbol": str(lr.get("ts_code") or ""),
                    "trade_date": dt,
                    "up_limit": safe_float(lr.get("up_limit"), np.nan),
                    "down_limit": safe_float(lr.get("down_limit"), np.nan),
                }
                for lr in l_rows
                if lr.get("ts_code")
            ]
            return td, bars_out, basic_out, limit_out, ""

        yr_groups: list[tuple[str, list[str]]] = []
        for td in cn_missing_dates:
            yr = td[:4]
            if not yr_groups or yr_groups[-1][0] != yr:
                yr_groups.append((yr, [td]))
            else:
                yr_groups[-1][1].append(td)

        for yr, yr_dates in yr_groups:
            if _is_cancelled():
                paused = True
                break
            buf_bars, buf_basic, buf_limit = [], [], []
            dates_in_buf = 0
            with concurrent.futures.ThreadPoolExecutor(max_workers=5) as ex:
                fut_map = {ex.submit(_pull_trade_date, td): td for td in yr_dates}
                for fut in concurrent.futures.as_completed(fut_map):
                    td = fut_map[fut]
                    done_units += 1
                    try:
                        _, bo, bso, lo, _err = fut.result()
                        if bo:
                            buf_bars.extend(bo)
                            buf_basic.extend(bso)
                            buf_limit.extend(lo)
                            synced_bars_total += len(bo)
                            synced_basic_total += len(bso)
                            synced_limit_total += len(lo)
                            synced_cn_dates += 1
                            dates_in_buf += 1
                        elif td != today.strftime("%Y%m%d"):
                            failed_count += 1
                    except Exception:
                        failed_count += 1

                    if dates_in_buf >= 10 or _is_cancelled():
                        if buf_bars:
                            qstore.upsert_bars(store_dir, buf_bars)
                        if buf_basic:
                            qstore.upsert_daily_basic(store_dir, buf_basic)
                        if buf_limit:
                            qstore.upsert_stk_limit(store_dir, buf_limit)
                        buf_bars, buf_basic, buf_limit = [], [], []
                        dates_in_buf = 0
                        _update_task_row("running", failed_count)
                        emit_progress(
                            _pct(),
                            f"全量A股 {yr}年：已同步 {synced_cn_dates}/{len(cn_missing_dates)} 交易日（落盘 {synced_bars_total:,} 条日线）",
                        )
                    if _is_cancelled():
                        paused = True
                        for f in fut_map:
                            f.cancel()
                        break

            if buf_bars:
                qstore.upsert_bars(store_dir, buf_bars)
            if buf_basic:
                qstore.upsert_daily_basic(store_dir, buf_basic)
            if buf_limit:
                qstore.upsert_stk_limit(store_dir, buf_limit)
            _update_task_row("paused" if paused else "running", failed_count)

    # -----------------------------------------------------------------------
    # Execute Phase 2: PIT Fundamentals (Tushare VIP batch -> automatic free fallback!)
    # -----------------------------------------------------------------------
    if pending_quarters and has_tushare and not paused and not _is_cancelled():
        emit_progress(_pct(), f"正在同步全量A股 PIT 财报（待同步 {len(pending_quarters)} 个报告期）...")
        perm_blocked = False
        for idx_q, q_period in enumerate(pending_quarters):
            if _is_cancelled():
                paused = True
                break
            rows_q, err_q = ts_call_ex(
                ts_base, ts_token, "fina_indicator_vip", {"period": q_period}, fields=FINA_VIP_FIELDS, timeout=30.0
            )
            done_units += 1
            if err_q and ("权限" in err_q or "40203" in err_q):
                perm_blocked = True
                warnings.append(f"Tushare VIP 季报权限不足（{err_q}），已自动切换免费东财数据中心/Baostock 补齐核心池财报")
                for s in (hs300_codes or list(stock_names.keys())[:300]):
                    free_fund_syms.append((s, "CN_STOCK"))
                done_units += len(pending_quarters) - idx_q - 1
                break
            if rows_q:
                parsed_f = [
                    {
                        "symbol": str(r.get("ts_code") or ""),
                        "ann_date": iso_date(r.get("ann_date")),
                        "end_date": iso_date(r.get("end_date") or q_period),
                        "roe": safe_float(r.get("roe"), np.nan),
                        "roe_dt": safe_float(r.get("roe_dt"), np.nan),
                        "roa": safe_float(r.get("roa"), np.nan),
                        "grossprofit_margin": safe_float(r.get("grossprofit_margin"), np.nan),
                        "netprofit_margin": safe_float(r.get("netprofit_margin"), np.nan),
                        "debt_to_assets": safe_float(r.get("debt_to_assets"), np.nan),
                        "current_ratio": safe_float(r.get("current_ratio"), np.nan),
                        "or_yoy": safe_float(r.get("or_yoy"), np.nan),
                        "netprofit_yoy": safe_float(r.get("netprofit_yoy"), np.nan),
                        "ocfps": safe_float(r.get("ocfps"), np.nan),
                        "eps": safe_float(r.get("eps"), np.nan),
                        "bps": safe_float(r.get("bps"), np.nan),
                    }
                    for r in rows_q
                    if r.get("ts_code") and iso_date(r.get("end_date") or q_period)
                ]
                if parsed_f:
                    qstore.upsert_fundamentals(store_dir, parsed_f)
                    synced_fund_total += len(parsed_f)
            _update_task_row("running", failed_count)
            emit_progress(_pct(), f"A股财报：{idx_q + 1}/{len(pending_quarters)} 报告期（累计 {synced_fund_total:,} 条）")
        if perm_blocked:
            emit_progress(_pct(), warnings[-1])

    if free_fund_syms and not paused and not _is_cancelled():
        emit_progress(_pct(), f"正在通过多源通道同步 PIT 财报（{len(free_fund_syms)} 只标的）...")
        buf_f: list[dict] = []
        done_f = 0

        def _pull_fund(pair: tuple[str, str]):
            s, _m = pair
            rows, _src = mgr.fetch_fundamentals(s, start_date=start_dt, end_date=end_dt, limit=24, mode=source_mode)
            return [r.to_dict() for r in rows]

        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
            fut_map = {ex.submit(_pull_fund, item): item[0] for item in free_fund_syms}
            for fut in concurrent.futures.as_completed(fut_map):
                done_units += 1
                done_f += 1
                try:
                    rf = fut.result()
                    if rf:
                        buf_f.extend(rf)
                        synced_fund_total += len(rf)
                except Exception:
                    failed_count += 1
                if done_f % 20 == 0 or _is_cancelled():
                    if buf_f:
                        qstore.upsert_fundamentals(store_dir, buf_f)
                        buf_f = []
                    emit_progress(_pct(), f"PIT 财报多源同步 {done_f}/{len(free_fund_syms)} 只（{synced_fund_total:,} 条）")
                if _is_cancelled():
                    paused = True
                    for f in fut_map:
                        f.cancel()
                    break
        if buf_f:
            qstore.upsert_fundamentals(store_dir, buf_f)

    # -----------------------------------------------------------------------
    # Execute Phase 3: Unified Multi-Source Per-Symbol Daily Sync
    # (Circuit-breaker failover across Builtin Free + Optional External APIs!)
    # -----------------------------------------------------------------------
    if pending_daily and not paused and not _is_cancelled():
        emit_progress(_pct(), f"正在通过多源熔断链同步日线（{len(pending_daily)} 只标的）...")
        raw_flags_1d = {} if force_full else qstore.get_symbol_raw_flags(store_dir, interval="1d")
        from data_hub.corp_actions import fetch_corporate_actions_for_symbol

        # Load per-symbol last corporate-actions check timestamps (7-day periodic auto-refresh + jump trigger)
        ca_checked_map: dict[str, int] = {}
        if dbp and os.path.isfile(dbp):
            try:
                con_ca = db_con(dbp, readonly=True)
                try:
                    r_ca = con_ca.execute("SELECT v FROM app_kv WHERE k='corp_actions_checked_v1'").fetchone()
                    if r_ca and r_ca[0]:
                        parsed_ca = json.loads(r_ca[0])
                        if isinstance(parsed_ca, dict):
                            ca_checked_map = {str(k): int(v) for k, v in parsed_ca.items()}
                finally:
                    con_ca.close()
            except Exception:
                ca_checked_map = {}
        ca_now_ts = int(time.time())
        ca_ttl_sec = 7 * 86400
        ca_updated_syms: list[str] = []

        def _pull_daily_sym(item):
            (sym, secid, nm, mkt, ind), gaps = item
            bars_out: list[dict] = []
            ca_rows: list[dict] = []
            ca_refreshed = False
            # Fetch independent corporate actions for equities: on first sync, force_full, or >=7 days since last check
            has_ca = False
            if mkt in ("CN_STOCK", "US_STOCK", "HK_STOCK", "US_ETF"):
                try:
                    existing_ca = [] if force_full else qstore.query_corporate_actions(store_dir, sym)
                    last_chk = int(ca_checked_map.get(sym) or 0)
                    stale_ca = force_full or (not existing_ca) or ((ca_now_ts - last_chk) >= ca_ttl_sec)
                    if stale_ca:
                        ca_rows = fetch_corporate_actions_for_symbol(mgr, sym, mkt)
                        ca_refreshed = True
                        has_ca = bool(ca_rows or existing_ca)
                    else:
                        has_ca = True
                except Exception:
                    ca_rows = []
            # Request raw unadjusted prices whenever raw+factor or corporate_actions exist
            req_adj = "none" if (raw_flags_1d.get(sym) or has_ca) else "qfq"
            for g_start, g_end in gaps:
                ubars, src = mgr.fetch_daily_bars(sym, g_start, g_end, mode=source_mode, adj=req_adj)
                for b in ubars:
                    d = b.to_dict()
                    d["symbol"] = sym
                    d["secid"] = secid
                    d["name"] = nm if nm != sym else (b.name or sym)
                    d["market"] = mkt
                    d["industry"] = ind
                    bars_out.append(d)
                if save_raw and ubars:
                    qstore.save_raw_snapshot(store_dir, src, "bars_1d", g_end.isoformat(), [b.to_dict() for b in ubars])

            # Immediate ex-dividend / split trigger: if a raw equity jumped >10% day-over-day and CA wasn't refreshed today
            if (
                not ca_refreshed
                and mkt in ("CN_STOCK", "US_STOCK", "HK_STOCK", "US_ETF")
                and len(bars_out) >= 2
            ):
                try:
                    c1 = float(bars_out[-1].get("close") or 0.0)
                    c0 = float(bars_out[-2].get("close") or 0.0)
                    if c0 > 0 and abs(c1 / c0 - 1.0) >= 0.10:
                        ca_rows = fetch_corporate_actions_for_symbol(mgr, sym, mkt, raw_bars=bars_out)
                        ca_refreshed = True
                except Exception:
                    pass
            return sym, secid, nm, mkt, ind, bars_out, ca_rows, ca_refreshed

        buf_bars: list[dict] = []
        buf_ca: list[dict] = []
        done_d = 0
        new_aliases: list[tuple[str, str, str, str]] = []
        with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
            fut_map = {ex.submit(_pull_daily_sym, item): item[0][0] for item in pending_daily}
            for fut in concurrent.futures.as_completed(fut_map):
                done_units += 1
                done_d += 1
                try:
                    sym, _secid, nm, mkt, ind, rows_d, ca_d, ca_ref = fut.result()
                    if ca_ref:
                        ca_updated_syms.append(sym)
                    if ca_d:
                        buf_ca.extend(ca_d)
                    if rows_d:
                        buf_bars.extend(rows_d)
                        synced_bars_total += len(rows_d)
                        new_aliases.append((sym, nm, mkt, ind))
                    else:
                        failed_count += 1
                except Exception:
                    failed_count += 1
                if done_d % 20 == 0 or _is_cancelled():
                    if buf_ca:
                        qstore.upsert_corporate_actions(store_dir, buf_ca)
                        buf_ca = []
                    if buf_bars:
                        qstore.upsert_bars(store_dir, buf_bars)
                        buf_bars = []
                    _update_task_row("running", failed_count)
                    emit_progress(_pct(), f"多源日线同步 {done_d}/{len(pending_daily)} 只（累计落盘 {synced_bars_total:,} 条）")
                if _is_cancelled():
                    paused = True
                    for f in fut_map:
                        f.cancel()
                    break
        if buf_ca:
            qstore.upsert_corporate_actions(store_dir, buf_ca)
        if buf_bars:
            qstore.upsert_bars(store_dir, buf_bars)
        if ca_updated_syms and dbp and os.path.isfile(dbp):
            try:
                for s_ca in ca_updated_syms:
                    ca_checked_map[s_ca] = ca_now_ts
                con_ca_w = db_con(dbp, readonly=False)
                try:
                    con_ca_w.execute(
                        "INSERT OR REPLACE INTO app_kv(k, v) VALUES ('corp_actions_checked_v1', ?)",
                        (json.dumps(ca_checked_map, ensure_ascii=False),),
                    )
                    con_ca_w.commit()
                finally:
                    con_ca_w.close()
            except Exception:
                pass
        if new_aliases:
            con_a = db_con(dbp, readonly=False)
            try:
                for sym, nm, mkt, ind in new_aliases:
                    upsert_instrument_aliases(con_a, sym, name=nm, market=mkt, industry=ind)
                con_a.commit()
            finally:
                con_a.close()

    # -----------------------------------------------------------------------
    # Execute Phase 4: 5-Minute K-Line Multi-Source Sync (`cn_5m`, `hk_5m`, `us_5m`)
    # -----------------------------------------------------------------------
    if pending_5m and not paused and not _is_cancelled():
        emit_progress(_pct(), f"正在通过多源链同步 5 分钟 K 线（{len(pending_5m)} 只标的，{start_5m_dt.isoformat()} ~ {end_dt.isoformat()}）...")
        raw_flags_5m = {} if force_full else qstore.get_symbol_raw_flags(store_dir, interval="5m")

        def _pull_5m_sym(item):
            (sym, secid, nm, mkt, ind), gaps = item
            out_5m: list[dict] = []
            last_src = ""
            req_adj = "none" if raw_flags_5m.get(sym) else "qfq"
            for g_start, g_end in gaps:
                ubars, src = mgr.fetch_5m_bars(sym, g_start, g_end, mode=source_mode, adj=req_adj)
                if src:
                    last_src = src
                for b in ubars:
                    d = b.to_dict()
                    d["symbol"] = sym
                    d["secid"] = secid
                    d["name"] = nm if nm != sym else (b.name or sym)
                    d["market"] = mkt
                    d["industry"] = ind
                    out_5m.append(d)
            return sym, out_5m, last_src

        buf_5m: list[dict] = []
        done_5m = 0
        last_5m_emit = time.monotonic()
        active_5m_src = ""
        # Use 4 workers; Baostock internally serializes its socket lock while HTTP/Pytdx run concurrently
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
            fut_map = {ex.submit(_pull_5m_sym, item): item[0][0] for item in pending_5m}
            for fut in concurrent.futures.as_completed(fut_map):
                done_units += 1
                done_5m += 1
                try:
                    _sym, rows_5, src_5 = fut.result()
                    if src_5:
                        active_5m_src = src_5
                    if rows_5:
                        buf_5m.extend(rows_5)
                        synced_5m_total += len(rows_5)
                    else:
                        failed_count += 1
                except Exception:
                    failed_count += 1
                now_m = time.monotonic()
                if done_5m <= 10 or done_5m % 5 == 0 or (now_m - last_5m_emit) >= 2.5 or len(buf_5m) >= 50000 or _is_cancelled():
                    last_5m_emit = now_m
                    if buf_5m:
                        qstore.upsert_bars_5m(store_dir, buf_5m)
                        buf_5m = []
                    _update_task_row("running", failed_count)
                    src_tag = f" · 通道 {active_5m_src}" if active_5m_src else ""
                    emit_progress(_pct(), f"5 分钟 K 线同步 {done_5m}/{len(pending_5m)} 只（已落盘 {synced_5m_total:,} 条{src_tag}）")
                if _is_cancelled():
                    paused = True
                    for f in fut_map:
                        f.cancel()
                    break
        if buf_5m:
            qstore.upsert_bars_5m(store_dir, buf_5m)

    # -----------------------------------------------------------------------
    # Execute Phase 5: Capital Flow (`cn_moneyflow`)
    # -----------------------------------------------------------------------
    if mf_syms and not paused and not _is_cancelled():
        emit_progress(_pct(), f"正在同步主力资金流向（{len(mf_syms)} 只）...")
        buf_mf: list[dict] = []
        for idx_m, s in enumerate(mf_syms):
            if _is_cancelled():
                paused = True
                break
            done_units += 1
            try:
                mfs, _src = mgr.fetch_moneyflow(s, limit=90, mode=source_mode)
                if mfs:
                    buf_mf.extend([x.to_dict() for x in mfs])
                    synced_mf_total += len(mfs)
            except Exception:
                failed_count += 1
            if ((idx_m + 1) % 10 == 0 or (idx_m + 1) == len(mf_syms)) and buf_mf:
                qstore.upsert_moneyflow(store_dir, buf_mf)
                buf_mf = []
                emit_progress(_pct(), f"资金流同步 {idx_m + 1}/{len(mf_syms)} 只（{synced_mf_total:,} 条）")
        if buf_mf:
            qstore.upsert_moneyflow(store_dir, buf_mf)

    # -----------------------------------------------------------------------
    # Execute Phase 6: Historical Index Constituents (Survivorship-Bias-Free)
    # -----------------------------------------------------------------------
    if (
        any(k in scopes for k in ("cn_all", "hs300", "hs300_full", "zz500", "index_constituents"))
        and not paused
        and not _is_cancelled()
    ):
        try:
            from data_hub.corp_actions import fetch_index_constituents_history
            target_indices: list[str] = []
            if any(k in scopes for k in ("cn_all", "hs300", "hs300_full", "index_constituents")):
                target_indices.append("000300.SH")
            if any(k in scopes for k in ("cn_all", "zz500", "index_constituents")):
                target_indices.append("000905.SH")
            if any(k in scopes for k in ("cn_all", "index_constituents")):
                target_indices.append("000016.SH")
            idx_rows_all: list[dict] = []
            idx_start = max(start_dt, end_dt - datetime.timedelta(days=365 * 6))
            for ic in target_indices:
                if _is_cancelled():
                    break
                # Skip historical re-pull during daily incremental if already up-to-date
                if incremental_only and not force_full:
                    existing_cur = qstore.query_index_constituents_as_of(store_dir, ic, end_dt.isoformat())
                    if existing_cur:
                        # Only fetch current rebalance snapshot
                        snaps = fetch_index_constituents_history(
                            ic, end_dt - datetime.timedelta(days=20), end_dt,
                            ts_call_fn=_ts_call if has_tushare else None,
                        )
                        idx_rows_all.extend(snaps)
                        continue
                snaps = fetch_index_constituents_history(
                    ic, idx_start, end_dt,
                    ts_call_fn=_ts_call if has_tushare else None,
                )
                idx_rows_all.extend(snaps)
            if idx_rows_all:
                qstore.upsert_index_constituents(store_dir, idx_rows_all)
        except Exception:
            pass

    # -----------------------------------------------------------------------
    # Compact accumulated delta partitions (keeps incremental writes fast & reads clean)
    # -----------------------------------------------------------------------
    try:
        if hasattr(qstore, "compact_warehouse"):
            emit_progress(95, "正在整理合并增量 Parquet 分区...")
            qstore.compact_warehouse(store_dir, min_deltas=4)
    except Exception:
        pass

    # -----------------------------------------------------------------------
    # Refresh quant_universes & persist provider_health in o2.sqlite
    # -----------------------------------------------------------------------
    emit_progress(96, "正在刷新统一数据基座标的池索引与源健康状态...")
    syms_by_mkt = qstore.list_symbols_by_market(store_dir)
    present = {s for syms in syms_by_mkt.values() for s in syms}
    health = mgr.get_health()

    con_u = db_con(dbp, readonly=False)
    try:
        ts_fin = int(time.time())
        uni_updates: dict[str, tuple[str, list[str]]] = {}
        if hs300_codes:
            valid_h = [c for c in hs300_codes if c in present]
            if valid_h:
                uni_updates["hs300"] = (f"沪深300核心池 ({len(valid_h)}只)", valid_h)
        if zz500_codes:
            valid_z = [c for c in zz500_codes if c in present]
            if valid_z:
                uni_updates["zz500"] = (f"中证500核心池 ({len(valid_z)}只)", valid_z)
        for mkt_k, u_k, u_name in [
            ("CN_STOCK", "all_cn_stocks", "全量A股池"),
            ("CN_ETF", "etf_pool", "A股主流ETF池"),
            ("US_STOCK", "us_stocks", "美股核心龙头池"),
            ("US_ETF", "us_etf", "美股核心ETF池"),
            ("HK_STOCK", "hk_stocks", "港股核心池"),
            ("GLOBAL", "global_core", "全球指数/商品/加密池"),
        ]:
            syms_m = syms_by_mkt.get(mkt_k) or []
            if syms_m:
                uni_updates[u_k] = (f"{u_name} ({len(syms_m)}只)", syms_m)
        for uid, (lbl, syms) in uni_updates.items():
            con_u.execute(
                "INSERT OR REPLACE INTO quant_universes(universe_id, label, symbols_json, updated_at) VALUES (?,?,?,?)",
                (uid, lbl, json.dumps(syms, ensure_ascii=False), ts_fin),
            )
        # Persist provider health snapshot for UI visibility
        for pinfo in (health.get("builtin_providers") or []) + (health.get("external_providers") or []):
            h = pinfo.get("health") or {}
            try:
                con_u.execute(
                    """INSERT OR REPLACE INTO provider_health
                       (provider, is_builtin, state, calls, successes, failures, last_error, updated_at)
                       VALUES (?,?,?,?,?,?,?,?)""",
                    (
                        str(pinfo.get("name") or ""),
                        1 if pinfo.get("is_builtin") else 0,
                        str(h.get("state") or "closed"),
                        int(h.get("calls") or 0),
                        int(h.get("successes") or 0),
                        int(h.get("failures") or 0),
                        str(h.get("last_error") or "")[:300],
                        ts_fin,
                    ),
                )
            except Exception:
                pass
        final_status = "paused" if paused else ("partial" if failed_count > 0 else "done")
        con_u.execute(
            "UPDATE sync_tasks SET done_symbols=?, failed_symbols=?, status=?, updated_at=? WHERE task_key=?",
            (done_units, failed_count, final_status, ts_fin, task_key),
        )
        con_u.commit()
    finally:
        con_u.close()

    if paused:
        stage_msg = "同步已暂停（已同步数据已落盘 Parquet，下次可断点续传）"
    elif synced_bars_total == 0 and synced_5m_total == 0 and synced_fund_total == 0 and synced_mf_total == 0 and failed_count == 0:
        stage_msg = "本地数据基座已是最新，无需重复下载"
    else:
        parts = []
        if synced_bars_total:
            parts.append(f"{synced_bars_total:,} 条日线")
        if synced_5m_total:
            parts.append(f"{synced_5m_total:,} 条5m")
        if synced_fund_total:
            parts.append(f"{synced_fund_total:,} 条财报")
        if synced_mf_total:
            parts.append(f"{synced_mf_total:,} 条资金流")
        suffix = f"，{failed_count} 项跳过" if failed_count else ""
        stage_msg = f"同步完成（新增 {' / '.join(parts) or '0 条'}{suffix}）"

    emit_progress(100, stage_msg)
    env = env_check_fn(store_dir, dbp)
    return {
        "ok": True,
        "task_key": task_key,
        "paused": paused,
        "incremental_only": incremental_only,
        "date_range": [start_dt.isoformat(), end_dt.isoformat()],
        "synced_bars": synced_bars_total,
        "synced_5m": synced_5m_total,
        "synced_basic": synced_basic_total,
        "synced_limit": synced_limit_total,
        "synced_fundamentals": synced_fund_total,
        "synced_moneyflow": synced_mf_total,
        "synced_cn_dates": synced_cn_dates,
        "skipped_cn_dates": cn_skipped_dates,
        "skipped_symbols": skipped_syms,
        "failed_symbols": failed_count,
        "warnings": warnings,
        "provider_health": health,
        "store": env["store"],
    }
