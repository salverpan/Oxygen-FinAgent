from __future__ import annotations

import contextlib
import datetime
import json
import os
import re
import sqlite3
import subprocess
import sys
import tempfile
import threading
import time
import uuid

import unified_db as udb_mod

SCHEMA = """
CREATE TABLE IF NOT EXISTS quant_jobs (
    id TEXT PRIMARY KEY,
    job_type TEXT NOT NULL,
    title TEXT NOT NULL,
    engine TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending',
    progress INTEGER NOT NULL DEFAULT 0,
    stage TEXT NOT NULL DEFAULT '',
    params_json TEXT NOT NULL DEFAULT '{}',
    result_json TEXT NOT NULL DEFAULT '',
    error TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    finished_at INTEGER DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_quant_jobs_created ON quant_jobs(created_at DESC);
CREATE TABLE IF NOT EXISTS factor_leaderboard (
    factor_id TEXT NOT NULL,
    universe TEXT NOT NULL,
    horizon TEXT NOT NULL DEFAULT '5D',
    ic_1d REAL DEFAULT 0,
    ic_mean REAL DEFAULT 0,
    icir REAL DEFAULT 0,
    ic_win_rate REAL DEFAULT 0,
    ls_spread_bps REAL DEFAULT 0,
    turnover_pct REAL DEFAULT 0,
    tested_at INTEGER NOT NULL,
    PRIMARY KEY (factor_id, universe)
);
"""

# Lightweight static factor catalog mirror so UI works immediately even before worker cold start
STRATEGY_TEMPLATES: list[dict] = [
    {
        "id": "dual_ma",
        "engine": "vectorbt",
        "name": "双均线趋势",
        "category": "单标的择时",
        "desc": "快慢均线交叉择时",
        "default_params": {"fast": 10, "slow": 30, "ema": True},
    },
    {
        "id": "macd_trend",
        "engine": "vectorbt",
        "name": "MACD 趋势共振",
        "category": "单标的择时",
        "desc": "MACD 动能配合长期均线过滤",
        "default_params": {"fast": 12, "slow": 26, "signal": 9, "ma_filter": 60},
    },
    {
        "id": "rsi_boll_reversion",
        "engine": "vectorbt",
        "name": "RSI 布林均值回归",
        "category": "单标的择时",
        "desc": "RSI 超买超卖结合布林通道回归",
        "default_params": {"rsi_window": 14, "rsi_low": 32, "rsi_high": 68, "boll_window": 20},
    },
    {
        "id": "turtle_breakout",
        "engine": "vectorbt",
        "name": "海龟通道突破",
        "category": "单标的择时",
        "desc": "唐奇安高低点通道突破",
        "default_params": {"entry_window": 20, "exit_window": 10},
    },
    {
        "id": "etf_momentum_rotation",
        "engine": "vectorbt",
        "name": "多资产动量轮动",
        "category": "多资产组合",
        "desc": "跨资产风险调整动量定期轮动",
        "default_params": {"lookback": 20, "rebalance_days": 10, "top_k": 3, "abs_momentum_filter": True, "risk_adjusted": True},
    },
    {
        "id": "factor_timing",
        "engine": "vectorbt",
        "name": "单因子分位择时",
        "category": "因子择时",
        "desc": "按因子历史滚动分位数触发信号",
        "default_params": {"factor_id": "ta_rsi14", "pct_window": 120, "buy_quantile": 0.75, "sell_quantile": 0.30},
    },
    {
        "id": "custom_code",
        "engine": "vectorbt",
        "name": "自定义 Python 策略",
        "category": "自定义代码",
        "desc": "自定义向量化信号与指标图层",
        "default_params": {"code_name": "自定义策略", "code": ""},
    },
    {
        "id": "qlib_multifactor",
        "engine": "qlib",
        "name": "Qlib 多因子选股",
        "category": "多因子选股",
        "desc": "横截面多因子合成与 TopK 轮换",
        "default_params": {
            "model_type": "lightgbm",
            "factor_set": "alpha158_core",
            "topk": 15,
            "n_drop": 3,
            "rebalance_days": 5,
            "label_horizon": 5,
            "train_ratio": 0.55,
        },
    },
]


class QuantManager:
    """Manages isolated .venv_quant worker execution, SQLite job history & unified O2 quant warehouse."""

    def __init__(self, base_dir: str, db_path: str, cfg, market_mgr=None):
        self.base_dir = base_dir
        self.db_path = db_path
        self.store_dir = os.path.join(base_dir, "data", "quant_store")
        self.cfg = cfg
        self.market_mgr = market_mgr
        self._lock = threading.Lock()
        self._env_lock = threading.Lock()
        self._compute_sem = threading.Semaphore(2)
        self._env_cache: dict | None = None
        self._env_cache_at: float = 0.0
        self._catalog_cache: list[dict] | None = None
        self._sync_cancel_files: dict[str, str] = {}
        os.makedirs(os.path.dirname(db_path) or ".", exist_ok=True)
        with self.con() as c:
            c.executescript(SCHEMA)
            c.execute(
                """CREATE TABLE IF NOT EXISTS o2_migrations (
                       name TEXT PRIMARY KEY,
                       applied_at INTEGER NOT NULL,
                       note TEXT NOT NULL DEFAULT ''
                   )"""
            )
            # Mark orphaned running jobs from previous crash as failed
            c.execute(
                "UPDATE quant_jobs SET status='failed', error='服务重启导致任务中断（已同步数据已保留，可断点续传）' WHERE status IN ('pending', 'running')"
            )
            try:
                c.execute(
                    "UPDATE sync_tasks SET status='paused' WHERE status='running'"
                )
            except sqlite3.Error:
                pass
        self._auto_stop = threading.Event()
        self._auto_thread = threading.Thread(target=self._auto_sync_loop, name="o2-quant-autosync", daemon=True)
        self._auto_thread.start()

    @contextlib.contextmanager
    def con(self):
        with udb_mod.borrow(self.db_path, readonly=False) as c:
            yield c

    def quant_worker_exe(self) -> str:
        cands = [
            os.path.join(self.base_dir, "quant_worker", "quant_worker.exe"),
            os.path.join(self.base_dir, "quant_worker", "quant_worker"),
        ]
        if getattr(sys, "frozen", False):
            exe_dir = os.path.dirname(os.path.abspath(sys.executable))
            cands.insert(0, os.path.join(exe_dir, "quant_worker", "quant_worker.exe"))
            cands.insert(1, os.path.join(exe_dir, "quant_worker", "quant_worker"))
        for p in cands:
            if os.path.isfile(p):
                return p
        return ""

    def quant_python(self) -> str:
        cands = [
            os.path.join(self.base_dir, ".venv_quant", "Scripts", "python.exe"),
            os.path.join(self.base_dir, ".venv_quant", "bin", "python"),
        ]
        for p in cands:
            if os.path.isfile(p):
                return p
        if getattr(sys, "frozen", False):
            return ""
        return sys.executable

    def worker_script(self) -> str:
        cands = [
            os.path.join(self.base_dir, "quant_src", "quant_worker.py"),
            os.path.join(os.path.dirname(os.path.abspath(__file__)), "quant_worker.py"),
        ]
        for p in cands:
            if os.path.isfile(p):
                return p
        return cands[-1]

    def quant_worker_cmd(self) -> list[str]:
        exe = self.quant_worker_exe()
        if exe:
            return [exe]
        py = self.quant_python()
        script = self.worker_script()
        if py and os.path.isfile(script):
            return [py, script]
        return []

    def _run_worker_sync(self, cmd: str, params: dict | None = None, timeout: float = 60.0) -> dict:
        base_cmd = self.quant_worker_cmd()
        if not base_cmd:
            return {
                "ok": False,
                "error": "Quant Lab environment (.venv_quant) is not installed yet. Run install_quant.bat in the O2 folder to enable backtesting & factor analysis.",
            }
        td = tempfile.mkdtemp(prefix="o2-qsync-")
        in_path = os.path.join(td, "in.json")
        out_path = os.path.join(td, "out.json")
        try:
            with open(in_path, "w", encoding="utf-8") as f:
                json.dump(params or {}, f, ensure_ascii=False)
            creation = getattr(subprocess, "CREATE_NO_WINDOW", 0)
            env_utf8 = dict(os.environ)
            env_utf8["PYTHONUTF8"] = "1"
            env_utf8["PYTHONIOENCODING"] = "utf-8"
            proc = subprocess.run(
                base_cmd + ["--cmd", cmd, "--db", self.db_path, "--store", self.store_dir, "--in", in_path, "--out", out_path],
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=timeout,
                creationflags=creation,
                env=env_utf8,
            )
            if os.path.isfile(out_path):
                with open(out_path, "r", encoding="utf-8") as f:
                    return json.load(f)
            return {"ok": False, "error": (proc.stderr or proc.stdout or f"Worker 退出码 {proc.returncode}")[-800:]}
        except Exception as e:
            return {"ok": False, "error": str(e)}
        finally:
            try:
                for fn in (in_path, out_path):
                    if os.path.isfile(fn):
                        os.remove(fn)
                os.rmdir(td)
            except OSError:
                pass

    def get_active_sync(self) -> dict | None:
        try:
            with self.con() as c:
                row = c.execute(
                    """SELECT id, job_type, title, engine, status, progress, stage, error,
                              created_at, updated_at, finished_at
                       FROM quant_jobs
                       WHERE job_type='sync_data' AND status IN ('pending', 'running')
                       ORDER BY created_at DESC LIMIT 1"""
                ).fetchone()
            return dict(row) if row else None
        except Exception:
            return None

    def _get_resumable_sync(self) -> dict | None:
        try:
            with self.con() as c:
                row = c.execute(
                    """SELECT task_key, scopes_json, start_date, end_date, params_json,
                              total_symbols, done_symbols, failed_symbols, status, updated_at
                       FROM sync_tasks
                       WHERE status IN ('paused', 'partial')
                         AND (done_symbols < total_symbols OR failed_symbols > 0)
                       ORDER BY updated_at DESC LIMIT 1"""
                ).fetchone()
            if not row:
                return None
            d = dict(row)
            try:
                d["scopes"] = json.loads(d.pop("scopes_json") or "[]")
            except Exception:
                d["scopes"] = []
            try:
                d["params"] = json.loads(d.pop("params_json") or "{}")
            except Exception:
                d["params"] = {}
            return d
        except Exception:
            return None

    def stop_sync(self, job_id: str = "") -> dict:
        stopped = []
        with self._lock:
            targets = [job_id] if job_id and job_id in self._sync_cancel_files else list(self._sync_cancel_files.keys())
            for jid in targets:
                cpath = self._sync_cancel_files.get(jid)
                if cpath:
                    try:
                        with open(cpath, "w", encoding="utf-8") as f:
                            f.write("stop")
                        stopped.append(jid)
                    except OSError:
                        pass
        return {"ok": True, "stopped": stopped}

    @staticmethod
    def _norm_hhmm(val: str, default: str) -> str:
        s = str(val or "").strip()
        m = re.match(r"^(\d{1,2}):(\d{2})$", s)
        if not m:
            return default
        h, mi = int(m.group(1)), int(m.group(2))
        if 0 <= h <= 23 and 0 <= mi <= 59:
            return f"{h:02d}:{mi:02d}"
        return default

    def _get_auto_run_mark(self, slot: str) -> tuple[str, int]:
        try:
            with self.con() as c:
                r = c.execute(
                    "SELECT note, applied_at FROM o2_migrations WHERE name=?",
                    (f"quant_auto_sync_{slot}",),
                ).fetchone()
            if r:
                return str(r["note"] or ""), int(r["applied_at"] or 0)
        except Exception:
            pass
        return "", 0

    def _set_auto_run_mark(self, slot: str, date_str: str) -> None:
        try:
            with self._lock, self.con() as c:
                c.execute(
                    "INSERT OR REPLACE INTO o2_migrations(name, applied_at, note) VALUES (?,?,?)",
                    (f"quant_auto_sync_{slot}", int(time.time()), date_str),
                )
        except Exception:
            pass

    def get_auto_sync_config(self) -> dict:
        d = getattr(self.cfg, "data", {}) or {}
        enabled = bool(d.get("quant_auto_sync", True))
        cn_time = self._norm_hhmm(d.get("quant_auto_sync_cn_time"), "16:30")
        us_time = self._norm_hhmm(d.get("quant_auto_sync_us_time"), "06:30")
        scopes = d.get("quant_auto_sync_scopes")
        if not isinstance(scopes, list) or not scopes:
            scopes = ["cn_all", "cn_fundamentals", "etf_pool", "hk_stocks", "us_stocks", "us_etf", "global"]
        cn_last_date, cn_last_ts = self._get_auto_run_mark("cn_hk")
        us_last_date, us_last_ts = self._get_auto_run_mark("us_global")
        return {
            "ok": True,
            "enabled": enabled,
            "cn_time": cn_time,
            "us_time": us_time,
            "scopes": [str(x) for x in scopes if str(x).strip()],
            "default_years": int(d.get("quant_default_years") or 10),
            "last_cn_date": cn_last_date,
            "last_cn_at": cn_last_ts,
            "last_us_date": us_last_date,
            "last_us_at": us_last_ts,
        }

    def update_auto_sync_config(self, body: dict) -> dict:
        d = getattr(self.cfg, "data", None)
        if d is None:
            return {"ok": False, "error": "配置不可用"}
        if "enabled" in body:
            d["quant_auto_sync"] = bool(body["enabled"])
        if "cn_time" in body:
            d["quant_auto_sync_cn_time"] = self._norm_hhmm(body["cn_time"], "16:30")
        if "us_time" in body:
            d["quant_auto_sync_us_time"] = self._norm_hhmm(body["us_time"], "06:30")
        if isinstance(body.get("scopes"), list) and body["scopes"]:
            d["quant_auto_sync_scopes"] = [str(x).strip() for x in body["scopes"] if str(x).strip()]
        if "default_years" in body:
            try:
                d["quant_default_years"] = max(1, min(20, int(body["default_years"])))
            except Exception:
                pass
        if hasattr(self.cfg, "save"):
            self.cfg.save()
        self._env_cache = None
        return self.get_auto_sync_config()

    def trigger_incremental_sync(self, body: dict | None = None) -> dict:
        body = body or {}
        acfg = self.get_auto_sync_config()
        scopes = body.get("scopes")
        if not isinstance(scopes, list) or not scopes:
            scopes = acfg["scopes"]
        years = float(body.get("years") or acfg.get("default_years") or 10)
        payload = {
            "scopes": scopes,
            "years": years,
            "incremental_only": True,
            "include_delisted": bool(body.get("include_delisted", True)),
            "include_watchlist": bool(body.get("include_watchlist", True)),
            "custom_symbols": body.get("custom_symbols") or "",
        }
        title = str(body.get("title") or "增量更新 · 补齐最新交易日")
        return self.submit_job("sync_data", title, "Parquet + DuckDB", payload)

    def _warehouse_has_data(self) -> bool:
        for sub in ("bars", "bars_5m"):
            pq_dir = os.path.join(self.store_dir, "parquet", sub)
            if os.path.isdir(pq_dir):
                for _, _, fns in os.walk(pq_dir):
                    if any(fn.endswith(".parquet") for fn in fns):
                        return True
        try:
            with self.con() as c:
                r = c.execute("SELECT 1 FROM market_bars WHERE interval='1d' LIMIT 1").fetchone()
                return bool(r)
        except Exception:
            return False

    def _auto_sync_loop(self) -> None:
        """
        Global Official-Session Watermark Auto-Sync (with app-startup catch-up):
        - Compares each region's watermark against `latest_closed_session(...)` from `exchange_calendars`.
        - Automatically handles US/EU DST shifts, official market holidays, and missed runs
          when the app was closed overnight or over weekends (catches up immediately on next launch).
        """
        if self._auto_stop.wait(45.0):
            return
        while not self._auto_stop.is_set():
            try:
                acfg = self.get_auto_sync_config()
                if acfg.get("enabled") and not self.get_active_sync() and self._warehouse_has_data():
                    now = datetime.datetime.now()
                    today_s = now.strftime("%Y-%m-%d")
                    hhmm = now.strftime("%H:%M")
                    scopes_all = set(acfg.get("scopes") or [])

                    try:
                        from data_hub.calendars import latest_closed_session
                        cn_closed = latest_closed_session("SSE", buffer_minutes=30).isoformat()
                        hk_closed = latest_closed_session("HKEX", buffer_minutes=30).isoformat()
                        target_apac = max(cn_closed, hk_closed)
                        target_us = latest_closed_session("NYSE", buffer_minutes=60).isoformat()
                    except Exception:
                        wd = now.weekday()
                        prev_d = (now.date() - datetime.timedelta(days=1)).isoformat()
                        target_apac = today_s if (wd < 5 and hhmm >= acfg["cn_time"]) else prev_d
                        target_us = prev_d

                    # Slot 1: CN + HK post-market incremental update (with startup catch-up for prior missed days)
                    # Wait for configured `cn_time` only when catching today's session; catch up older missed sessions immediately.
                    apac_ready = (target_apac < today_s) or (hhmm >= acfg["cn_time"])
                    if apac_ready:
                        last_d, last_ts = self._get_auto_run_mark("cn_hk")
                        last_clean = last_d.split(":")[0]
                        retry_due = last_d.endswith(":retry1") and (time.time() - last_ts) >= 900.0
                        if (last_clean < target_apac) or (last_d == f"{target_apac}:retry1" and retry_due):
                            cn_scopes = [
                                s for s in ("cn_all", "cn_fundamentals", "etf_pool", "hk_stocks", "cn_5m", "cn_moneyflow")
                                if s in scopes_all
                            ]
                            if cn_scopes:
                                j = self.trigger_incremental_sync({
                                    "scopes": cn_scopes,
                                    "title": f"自动增量更新 · 亚太/A股/港股 ({target_apac})",
                                })
                                self._set_auto_run_mark("cn_hk", target_apac if (j and j.get("ok")) else f"{target_apac}:retry1")

                    # Slot 2: US + EU + Global post-market incremental update (DST-aware + startup catch-up)
                    if not self.get_active_sync():
                        last_d, last_ts = self._get_auto_run_mark("us_global")
                        last_clean = last_d.split(":")[0]
                        retry_due = last_d.endswith(":retry1") and (time.time() - last_ts) >= 900.0
                        # If target_us is yesterday (US closed this morning), respect `us_time` only for today's morning window;
                        # older missed sessions (e.g. Friday missed on Saturday, now Monday) catch up immediately on startup!
                        days_behind = 0
                        try:
                            days_behind = (now.date() - datetime.date.fromisoformat(target_us)).days
                        except ValueError:
                            days_behind = 1
                        us_ready = (days_behind >= 2) or (hhmm >= acfg["us_time"])
                        if us_ready and ((last_clean < target_us) or (last_d == f"{target_us}:retry1" and retry_due)):
                            us_scopes = [
                                s for s in ("us_stocks", "us_etf", "us_fundamentals", "global")
                                if s in scopes_all
                            ]
                            if us_scopes:
                                j = self.trigger_incremental_sync({
                                    "scopes": us_scopes,
                                    "title": f"自动增量更新 · 美股/欧美/全球 ({target_us})",
                                })
                                self._set_auto_run_mark("us_global", target_us if (j and j.get("ok")) else f"{target_us}:retry1")
            except Exception:
                pass
            if self._auto_stop.wait(60.0):
                break

    def status(self, force: bool = False) -> dict:
        now = time.time()
        with self._env_lock:
            if not force and self._env_cache and (now - self._env_cache_at) < 120.0:
                cached = dict(self._env_cache)
                cached["active_sync"] = self.get_active_sync()
                cached["resumable_sync"] = self._get_resumable_sync()
                cached["auto_sync"] = self.get_auto_sync_config()
                return cached
            res = self._run_worker_sync("env_check", {}, timeout=30.0)
            built_exe = self.quant_worker_exe()
            res["quant_python"] = built_exe or self.quant_python()
            res["isolated_venv"] = bool(built_exe) or (".venv_quant" in self.quant_python().replace("\\", "/"))
            res["builtin_quant"] = bool(built_exe)
            res["templates"] = STRATEGY_TEMPLATES
            res["active_sync"] = self.get_active_sync()
            res["resumable_sync"] = self._get_resumable_sync()
            res["auto_sync"] = self.get_auto_sync_config()
            if self.market_mgr is not None:
                try:
                    base, tok = self.market_mgr._tushare_creds()
                    res["tushare_ready"] = bool(base and tok)
                except Exception:
                    res["tushare_ready"] = False
                try:
                    if hasattr(self.market_mgr, "data_hub_health"):
                        res["data_hub"] = self.market_mgr.data_hub_health()
                except Exception:
                    pass
            if res.get("ok"):
                self._env_cache = res
                self._env_cache_at = time.time()
            return res

    def quality_check(self) -> dict:
        return self._run_worker_sync("quality_check", {}, timeout=30.0)

    def factor_catalog(self) -> dict:
        if self._catalog_cache is not None:
            return {"ok": True, "items": self._catalog_cache, "templates": STRATEGY_TEMPLATES}
        res = self._run_worker_sync("factor_catalog", {}, timeout=20.0)
        if res.get("ok") and isinstance(res.get("items"), list):
            self._catalog_cache = res["items"]
            return {"ok": True, "items": self._catalog_cache, "templates": STRATEGY_TEMPLATES}
        return res

    def list_jobs(self, job_type: str = "", limit: int = 40) -> list[dict]:
        lim = max(1, min(100, int(limit or 40)))
        cols = """id, job_type, title, engine, status, progress, stage, params_json, error,
                  created_at, updated_at, finished_at,
                  CASE WHEN result_json != '' AND json_valid(result_json)
                       THEN json_extract(result_json, '$.kpis') ELSE NULL END AS kpis_json,
                  CASE WHEN result_json != '' AND json_valid(result_json)
                       THEN json_extract(result_json, '$.summary[0]') ELSE NULL END AS sum0_json,
                  CASE WHEN result_json != '' AND json_valid(result_json)
                       THEN json_extract(result_json, '$.summary[1]') ELSE NULL END AS sum1_json,
                  CASE WHEN result_json != '' AND json_valid(result_json)
                       THEN json_extract(result_json, '$.synced_bars') ELSE NULL END AS synced_bars"""
        with self.con() as c:
            if job_type:
                rows = c.execute(
                    f"SELECT {cols} FROM quant_jobs WHERE job_type=? ORDER BY created_at DESC LIMIT ?",
                    (job_type, lim),
                ).fetchall()
            else:
                rows = c.execute(
                    f"SELECT {cols} FROM quant_jobs ORDER BY created_at DESC LIMIT ?",
                    (lim,),
                ).fetchall()
        out = []
        for r in rows:
            d = dict(r)
            try:
                d["params"] = json.loads(d.pop("params_json") or "{}")
            except Exception:
                d["params"] = {}
            summary = {}
            kpis_raw = d.pop("kpis_json", None)
            sum0_raw = d.pop("sum0_json", None)
            sum1_raw = d.pop("sum1_json", None)
            synced_bars = d.pop("synced_bars", None)
            try:
                if kpis_raw:
                    kpis = json.loads(kpis_raw) if isinstance(kpis_raw, str) else kpis_raw
                    if isinstance(kpis, dict):
                        summary = {
                            "total_return": kpis.get("total_return"),
                            "annual_return": kpis.get("annual_return"),
                            "sharpe": kpis.get("sharpe"),
                            "max_drawdown": kpis.get("max_drawdown"),
                            "excess_return": kpis.get("excess_return"),
                        }
                elif sum1_raw or sum0_raw:
                    s_raw = sum1_raw or sum0_raw
                    s0 = json.loads(s_raw) if isinstance(s_raw, str) else s_raw
                    if isinstance(s0, dict):
                        summary = {
                            "ic_mean": s0.get("ic_mean"),
                            "icir": s0.get("icir"),
                            "period": s0.get("period"),
                        }
                elif synced_bars is not None:
                    summary = {"synced_bars": synced_bars}
            except Exception:
                pass
            d["summary"] = summary
            out.append(d)
        return out

    def get_job(self, job_id: str) -> dict | None:
        with self.con() as c:
            row = c.execute("SELECT * FROM quant_jobs WHERE id=?", (job_id,)).fetchone()
        if not row:
            return None
        d = dict(row)
        try:
            d["params"] = json.loads(d.pop("params_json") or "{}")
        except Exception:
            d["params"] = {}
        raw_res = d.pop("result_json") or ""
        if raw_res:
            try:
                d["result"] = json.loads(raw_res)
            except Exception:
                d["result"] = None
        else:
            d["result"] = None
        return d

    def delete_job(self, job_id: str) -> bool:
        with self._lock, self.con() as c:
            cur = c.execute("DELETE FROM quant_jobs WHERE id=?", (job_id,))
            return cur.rowcount > 0

    def get_leaderboard(self, universe: str = "hs300") -> dict:
        with self.con() as c:
            rows = c.execute(
                "SELECT * FROM factor_leaderboard WHERE universe=? ORDER BY ABS(icir) DESC",
                (universe,),
            ).fetchall()
        return {"ok": True, "universe": universe, "items": [dict(r) for r in rows]}

    def _upsert_leaderboard(self, items: list[dict]) -> None:
        if not items:
            return
        now = int(time.time())
        with self._lock, self.con() as c:
            for it in items:
                fid = str(it.get("factor_id") or "")
                uni = str(it.get("universe") or "hs300")
                if not fid or fid == "custom":
                    continue
                c.execute(
                    """INSERT INTO factor_leaderboard
                       (factor_id, universe, horizon, ic_1d, ic_mean, icir, ic_win_rate, ls_spread_bps, turnover_pct, tested_at)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                       ON CONFLICT(factor_id, universe) DO UPDATE SET
                       horizon=excluded.horizon, ic_1d=excluded.ic_1d, ic_mean=excluded.ic_mean,
                       icir=excluded.icir, ic_win_rate=excluded.ic_win_rate,
                       ls_spread_bps=excluded.ls_spread_bps, turnover_pct=excluded.turnover_pct,
                       tested_at=excluded.tested_at""",
                    (
                        fid, uni, str(it.get("horizon") or "5D"),
                        float(it.get("ic_1d") or 0.0), float(it.get("ic_mean") or 0.0),
                        float(it.get("icir") or 0.0), float(it.get("ic_win_rate") or 0.0),
                        float(it.get("ls_spread_bps") or 0.0), float(it.get("turnover_pct") or 0.0),
                        int(it.get("tested_at") or now),
                    ),
                )

    def store_symbols(self) -> dict:
        return self._run_worker_sync("store_symbols", {}, timeout=25.0)

    def symbol_bars(self, symbol: str, start_date: str = "", end_date: str = "", interval: str = "1d", adj: str = "qfq") -> dict:
        sym = str(symbol or "").strip()
        iv = str(interval or "1d").strip() or "1d"
        adj_m = str(adj or "qfq").strip() or "qfq"
        if not sym:
            return {"ok": False, "error": "缺少标的代码"}
        # Prefer Parquet + DuckDB warehouse (dynamically adjusted, supports 1d/1w/1M/5m/15m/30m/60m)
        pq_root = os.path.join(self.store_dir, "parquet")
        if os.path.isdir(pq_root):
            try:
                import quant_store as _qstore
                if _qstore.parquet_available():
                    name, bars = _qstore.query_symbol_bars(
                        self.store_dir, sym, start_date=start_date, end_date=end_date, interval=iv, adj=adj_m
                    )
                    if bars:
                        closes = [float(b["close"]) for b in bars]
                        def _ema(vals: list[float], span: int) -> list[dict]:
                            out, alpha, cur = [], 2.0 / (span + 1.0), vals[0]
                            for idx, v in enumerate(vals):
                                cur = v if idx == 0 else (v * alpha + cur * (1.0 - alpha))
                                out.append({"time": bars[idx]["time"], "value": round(cur, 4)})
                            return out
                        overlays = []
                        if len(closes) >= 5:
                            overlays.append({"name": "EMA20", "color": "#3b82f6", "data": _ema(closes, 20)})
                        if len(closes) >= 20:
                            overlays.append({"name": "EMA60", "color": "#f59e0b", "data": _ema(closes, 60)})
                        return {"ok": True, "symbol": sym, "name": name, "interval": iv, "adj": adj_m, "bars": bars, "overlays": overlays}
            except Exception:
                pass
            wres = self._run_worker_sync(
                "symbol_bars",
                {"symbol": sym, "start_date": start_date, "end_date": end_date, "interval": iv, "adj": adj_m},
                timeout=20.0,
            )
            if wres and wres.get("ok"):
                return wres
        try:
            with self.con() as c:
                clauses = ["symbol=?", "interval='1d'"]
                args: list = [sym]
                if start_date:
                    clauses.append("trade_date >= ?")
                    args.append(start_date[:10])
                if end_date:
                    clauses.append("trade_date <= ?")
                    args.append(end_date[:10])
                rows = c.execute(
                    f"""SELECT trade_date, open, high, low, close, volume, name
                        FROM market_bars
                        WHERE {' AND '.join(clauses)}
                        ORDER BY trade_date ASC""",
                    args,
                ).fetchall()
            if not rows:
                return {"ok": False, "error": f"未找到 {sym} 本地日线"}
            bars = []
            closes: list[float] = []
            name = sym
            for r in rows:
                if r["name"]:
                    name = str(r["name"])
                cl = float(r["close"] or 0.0)
                closes.append(cl)
                bars.append({
                    "time": str(r["trade_date"])[:10],
                    "open": round(float(r["open"] or cl), 4),
                    "high": round(float(r["high"] or cl), 4),
                    "low": round(float(r["low"] or cl), 4),
                    "close": round(cl, 4),
                    "volume": round(float(r["volume"] or 0.0), 2),
                })
            # Compute lightweight EMA20 & EMA60 in pure Python without spawning worker
            def _ema(vals: list[float], span: int) -> list[dict]:
                out = []
                alpha = 2.0 / (span + 1.0)
                cur = vals[0]
                for idx, v in enumerate(vals):
                    cur = v if idx == 0 else (v * alpha + cur * (1.0 - alpha))
                    out.append({"time": bars[idx]["time"], "value": round(cur, 4)})
                return out

            overlays = []
            if len(closes) >= 5:
                overlays.append({"name": "EMA20", "color": "#3b82f6", "data": _ema(closes, 20)})
            if len(closes) >= 20:
                overlays.append({"name": "EMA60", "color": "#f59e0b", "data": _ema(closes, 60)})
            return {"ok": True, "symbol": sym, "name": name, "bars": bars, "overlays": overlays}
        except Exception as e:
            return {"ok": False, "error": str(e)}

    def factor_corr(self, params: dict) -> dict:
        return self._run_worker_sync("factor_corr", params, timeout=45.0)

    def _update_job(self, job_id: str, **fields) -> None:
        if not fields:
            return
        fields["updated_at"] = int(time.time())
        cols = ", ".join(f"{k}=?" for k in fields.keys())
        vals = list(fields.values()) + [job_id]
        with self._lock, self.con() as c:
            c.execute(f"UPDATE quant_jobs SET {cols} WHERE id=?", vals)

    def submit_job(self, job_type: str, title: str, engine: str, params: dict, *, wait: bool = False) -> dict:
        # Singleton guard for sync_data: never spawn duplicate concurrent sync workers
        if job_type == "sync_data" and not wait:
            with self._lock:
                with self.con() as c:
                    existing = c.execute(
                        """SELECT id, title, engine, status, progress, stage
                           FROM quant_jobs
                           WHERE job_type='sync_data' AND status IN ('pending', 'running')
                           ORDER BY created_at DESC LIMIT 1"""
                    ).fetchone()
                if existing:
                    return {
                        "ok": True,
                        "job_id": existing["id"],
                        "status": existing["status"],
                        "progress": existing["progress"],
                        "stage": existing["stage"],
                        "title": existing["title"],
                        "engine": existing["engine"],
                        "already_running": True,
                    }

        job_id = uuid.uuid4().hex[:12]
        now = int(time.time())
        # Store sanitized params in DB (never persist Tushare token or api_connectors credentials in sqlite)
        safe_params = {k: v for k, v in params.items() if k not in ("tushare_token", "tushare_base", "api_connectors")}
        with self._lock, self.con() as c:
            c.execute(
                """INSERT INTO quant_jobs (id, job_type, title, engine, status, progress, stage, params_json, created_at, updated_at)
                   VALUES (?, ?, ?, ?, 'pending', 2, '任务排队中...', ?, ?, ?)""",
                (job_id, job_type, title, engine, json.dumps(safe_params, ensure_ascii=False), now, now),
            )

        # Inject optional external API credentials for sync_data only in temporary worker file
        worker_params = dict(params)
        if job_type == "sync_data":
            cfg_data = getattr(self.cfg, "data", {}) or {}
            worker_params["market_source_mode"] = str(cfg_data.get("market_source_mode") or "auto")
            try:
                import api_tool as _api_mod
                worker_params["api_connectors"] = _api_mod.merged_connectors(cfg_data)
            except Exception:
                worker_params["api_connectors"] = list(cfg_data.get("api_connectors") or [])
            if self.market_mgr is not None:
                try:
                    base, tok = self.market_mgr._tushare_creds()
                    worker_params["tushare_base"] = base
                    worker_params["tushare_token"] = tok
                    worker_params["proxy_url"] = self.market_mgr.resolve_proxy()
                except Exception:
                    pass

        t = threading.Thread(
            target=self._exec_job_thread,
            args=(job_id, job_type, worker_params),
            daemon=True,
        )
        t.start()
        if wait:
            t.join(timeout=300.0)
            return self.get_job(job_id) or {"id": job_id, "status": "failed", "error": "任务读取失败"}
        return {
            "ok": True,
            "job_id": job_id,
            "status": "pending",
            "title": title,
            "engine": engine,
        }

    def _exec_job_thread(self, job_id: str, job_type: str, worker_params: dict) -> None:
        acquired_sem = False
        if job_type != "sync_data":
            self._update_job(job_id, status="pending", progress=2, stage="排队等待量化计算槽位...")
            self._compute_sem.acquire()
            acquired_sem = True
        self._update_job(job_id, status="running", progress=5, stage="正在启动量化计算引擎...")
        base_cmd = self.quant_worker_cmd()
        if not base_cmd:
            if acquired_sem:
                self._compute_sem.release()
            self._update_job(
                job_id,
                status="failed",
                progress=0,
                stage="缺少量化环境 (.venv_quant)",
                error="Quant Lab environment (.venv_quant) is not installed yet. Run install_quant.bat in the O2 folder to enable backtesting & factor analysis.",
            )
            return
        td = tempfile.mkdtemp(prefix=f"o2-qjob-{job_id}-")
        in_path = os.path.join(td, "in.json")
        out_path = os.path.join(td, "out.json")
        cancel_path = os.path.join(td, "cancel.flag")
        if job_type == "sync_data":
            with self._lock:
                self._sync_cancel_files[job_id] = cancel_path

        watchdog: threading.Timer | None = None
        timed_out = False
        try:
            wp = dict(worker_params)
            if job_type == "sync_data":
                wp["job_id"] = job_id
                wp["cancel_file"] = cancel_path
            with open(in_path, "w", encoding="utf-8") as f:
                json.dump(wp, f, ensure_ascii=False)

            creation = getattr(subprocess, "CREATE_NO_WINDOW", 0)
            env_utf8 = dict(os.environ)
            env_utf8["PYTHONUTF8"] = "1"
            env_utf8["PYTHONIOENCODING"] = "utf-8"
            # Worker communicates via --out JSON + stderr @@PROGRESS@@; discard stdout to prevent Windows 4KB pipe deadlock
            proc = subprocess.Popen(
                base_cmd + ["--cmd", job_type, "--db", self.db_path, "--store", self.store_dir, "--in", in_path, "--out", out_path],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.PIPE,
                text=True,
                encoding="utf-8",
                errors="replace",
                creationflags=creation,
                env=env_utf8,
            )

            max_sec = 3600.0 if job_type == "sync_data" else 600.0

            def _on_timeout() -> None:
                nonlocal timed_out
                timed_out = True
                try:
                    proc.kill()
                except Exception:
                    pass

            watchdog = threading.Timer(max_sec, _on_timeout)
            watchdog.daemon = True
            watchdog.start()

            stderr_tail: list[str] = []
            assert proc.stderr is not None
            for raw_line in proc.stderr:
                line = raw_line.strip()
                if line.startswith("@@PROGRESS@@"):
                    try:
                        p = json.loads(line[len("@@PROGRESS@@"):])
                        self._update_job(
                            job_id,
                            progress=max(0, min(99, int(p.get("progress") or 0))),
                            stage=str(p.get("stage") or ""),
                        )
                    except Exception:
                        pass
                elif line:
                    stderr_tail.append(line)
                    if len(stderr_tail) > 25:
                        stderr_tail.pop(0)

            proc.wait(timeout=30)
            if timed_out:
                raise TimeoutError(f"量化任务执行超时（>{int(max_sec)}s），已强制终止")

            res = None
            if os.path.isfile(out_path):
                with open(out_path, "r", encoding="utf-8") as f:
                    res = json.load(f)

            if res and res.get("ok"):
                if job_type == "sync_data":
                    self._env_cache = None
                elif job_type == "factor_batch" and isinstance(res.get("items"), list):
                    self._upsert_leaderboard(res["items"])
                elif job_type == "factor_eval" and res.get("summary"):
                    summ = res["summary"]
                    s5 = next((x for x in summ if x.get("period") == "5D"), summ[0])
                    s1 = next((x for x in summ if x.get("period") == "1D"), s5)
                    self._upsert_leaderboard([{
                        "factor_id": res.get("factor_id"),
                        "universe": res.get("universe") or "hs300",
                        "horizon": s5.get("period") or "5D",
                        "ic_1d": s1.get("ic_mean") or 0.0,
                        "ic_mean": s5.get("ic_mean") or 0.0,
                        "icir": s5.get("icir") or 0.0,
                        "ic_win_rate": s5.get("ic_win_rate") or 0.0,
                        "ls_spread_bps": s5.get("ls_spread_bps") or 0.0,
                        "turnover_pct": s5.get("top_turnover_pct") or 0.0,
                    }])
                self._update_job(
                    job_id,
                    status="done",
                    progress=100,
                    stage="计算完成",
                    result_json=json.dumps(res, ensure_ascii=False),
                    finished_at=int(time.time()),
                )
            else:
                err_msg = (res or {}).get("error") or "\n".join(stderr_tail[-6:]) or f"引擎异常退出 (code={proc.returncode})"
                self._update_job(
                    job_id,
                    status="failed",
                    progress=100,
                    stage="执行失败",
                    error=str(err_msg)[:2000],
                    finished_at=int(time.time()),
                )
        except Exception as e:
            self._update_job(
                job_id,
                status="failed",
                progress=100,
                stage="执行异常",
                error=str(e)[:2000],
                finished_at=int(time.time()),
            )
        finally:
            if watchdog is not None:
                watchdog.cancel()
            if acquired_sem:
                self._compute_sem.release()
            if job_type == "sync_data":
                with self._lock:
                    self._sync_cancel_files.pop(job_id, None)
            try:
                for fn in (in_path, out_path, cancel_path):
                    if os.path.isfile(fn):
                        os.remove(fn)
                os.rmdir(td)
            except OSError:
                pass
