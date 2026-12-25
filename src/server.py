from __future__ import annotations

import gzip
import io
import json
import os
import re
import shutil
import socket
import sqlite3
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request
from collections import OrderedDict
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

_STARTUP_LOG_PATH = os.path.join(
    os.environ.get("LOCALAPPDATA") or os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "O2",
    "startup.log",
)


def _startup_log(line: str) -> None:
    """Always-available startup trace (pythonw has no console, so failures must land on disk)."""
    line = str(line)
    try:
        with open(_STARTUP_LOG_PATH, "a", encoding="utf-8") as f:
            f.write(f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] {line}\n")
    except Exception:
        try:
            print(line, flush=True)
        except Exception:
            pass


def _fatal_startup_error(tag: str) -> None:
    import traceback as _tb
    msg = f"[{tag}] 未捕获异常：\n{_tb.format_exc()}"
    _startup_log(msg)
    try:
        import ctypes
        ctypes.windll.user32.MessageBoxW(
            0,
            "O2 启动失败，请查看日志：\n%LOCALAPPDATA%\\O2\\startup.log\n\n" + msg[-1200:],
            "O2 启动失败",
            0x10,
        )
    except Exception:
        pass


try:
    import agent as agent_mod
    import api_tool as api_mod
    import attach as attach_mod
    import browser_tool as browser_mod
    import catalog as catalog_mod
    import config as cfg_mod
    import chart_bridge as chart_bridge_mod
    import build as build_mod
    import ingest as ingest_mod
    import market_data as market_mod
    import news as news_mod
    import providers as prov_mod
    import quant_engine as quant_mod
    import search as search_mod
    import embed as embed_mod
    import unified_db as udb_mod
    import updater as updater_mod
    import version as version_mod
    import web_search_tool as web_search_mod
    import widget_tool as widget_mod
    import widget_runtime as widget_rt_mod
    import terminal_bus as terminal_bus_mod
    import terminal_modules as terminal_modules_mod
except BaseException:
    _fatal_startup_error("IMPORT")
    raise

APP_TITLE = "O2"
HERE = os.path.dirname(os.path.abspath(__file__))
_ELECTRON_PROC = None


def _request_app_shutdown() -> None:
    global _ELECTRON_PROC
    proc = _ELECTRON_PROC
    if proc is not None:
        try:
            proc.terminate()
        except Exception:
            pass
    try:
        STATE.shutdown()
    except Exception:
        pass
    os._exit(0)


def app_dir() -> str:
    if getattr(sys, "frozen", False):
        return os.path.dirname(sys.executable)
    return os.path.dirname(HERE)


def res_dir() -> str:
    if getattr(sys, "frozen", False):
        return getattr(sys, "_MEIPASS", os.path.dirname(sys.executable))
    return os.path.dirname(HERE)


def user_data_dir() -> str:
    base = os.environ.get("LOCALAPPDATA") or app_dir()
    d = os.path.join(base, APP_TITLE)
    os.makedirs(d, exist_ok=True)
    return d


def _cache_paths(base_dir: str) -> dict[str, list[str]]:
    ud = user_data_dir()
    td = tempfile.gettempdir()
    build_dir = os.path.join(base_dir, "build")
    att_dirs = []
    if os.path.isdir(build_dir):
        try:
            for fn in os.listdir(build_dir):
                if fn.startswith("att-"):
                    att_dirs.append(os.path.join(build_dir, fn))
        except OSError:
            pass
    prof = os.path.join(ud, "browser-profile")
    return {
        "uploads": [os.path.join(build_dir, "uploads")],
        "temp_logs": [
            os.path.join(td, "o2-browser-shots"),
            os.path.join(td, "o2-shell"),
            os.path.join(td, "o2-api"),
            *att_dirs,
        ],
        "downloads": [os.path.join(ud, "downloads")],
        "browser_cache": [
            os.path.join(prof, "Cache"),
            os.path.join(prof, "Code Cache"),
            os.path.join(prof, "GPUCache"),
            os.path.join(prof, "Partitions", "o2-browser", "Cache"),
            os.path.join(prof, "Partitions", "o2-browser", "Code Cache"),
            os.path.join(prof, "Partitions", "o2-browser", "GPUCache"),
            os.path.join(prof, "Partitions", "o2-browser", "Service Worker", "CacheStorage"),
        ],
        "browser_profile": [prof],
        "ocr_cache": [os.path.join(build_dir, "ocr_cloud")],
    }


def _paths_usage(paths: list[str]) -> dict:
    total_bytes = 0
    total_files = 0
    for p in paths:
        if not p or not os.path.exists(p):
            continue
        if os.path.isfile(p):
            try:
                total_bytes += os.path.getsize(p)
                total_files += 1
            except OSError:
                pass
            continue
        for root, _dirs, files in os.walk(p):
            for fn in files:
                fp = os.path.join(root, fn)
                try:
                    total_bytes += os.path.getsize(fp)
                    total_files += 1
                except OSError:
                    pass
    return {"bytes": total_bytes, "files": total_files}


def _clean_paths(paths: list[str], max_age_sec: float = 0.0) -> dict:
    now = time.time()
    freed = 0
    removed = 0
    for p in paths:
        if not p or not os.path.exists(p):
            continue
        if os.path.basename(p).startswith("att-") and os.path.isdir(p):
            try:
                if max_age_sec <= 0 or (now - os.path.getmtime(p)) >= max_age_sec:
                    st = _paths_usage([p])
                    shutil.rmtree(p, ignore_errors=True)
                    freed += st["bytes"]
                    removed += max(1, st["files"])
            except OSError:
                pass
            continue
        if not os.path.isdir(p):
            continue
        for root, dirs, files in os.walk(p, topdown=False):
            for fn in files:
                fp = os.path.join(root, fn)
                try:
                    if max_age_sec > 0 and (now - os.path.getmtime(fp)) < max_age_sec:
                        continue
                    sz = os.path.getsize(fp)
                    os.remove(fp)
                    freed += sz
                    removed += 1
                except OSError:
                    pass
            for dn in dirs:
                dp = os.path.join(root, dn)
                try:
                    if not os.listdir(dp):
                        os.rmdir(dp)
                except OSError:
                    pass
    return {"freed_bytes": freed, "removed_files": removed}


def _auto_gc_temp_files(base_dir: str) -> None:
    try:
        cp = _cache_paths(base_dir)
        # 启动时自动清理超过 12 小时的未提交上传孤儿文件与临时截图/日志
        _clean_paths(cp["uploads"] + cp["temp_logs"], max_age_sec=12 * 3600)
    except Exception:
        pass


def _fix_stdio() -> None:
    if sys.stdout is not None and sys.stderr is not None:
        return
    try:
        f = open(os.path.join(user_data_dir(), "app.log"), "a", encoding="utf-8", buffering=1)
    except OSError:
        f = open(os.devnull, "w")
    sys.stdout = sys.stderr = f


if getattr(sys, "frozen", False) or sys.stdout is None or sys.stderr is None:
    _fix_stdio()


class State:
    def __init__(self) -> None:
        self.base = app_dir()
        bundled = os.path.join(res_dir(), "data", "o2.sqlite")
        self.db_path = udb_mod.init_unified_db(self.base, bundled_zdl_path=bundled)
        self.config = cfg_mod.Config(os.path.join(self.base, "config.json"))
        self.lock = threading.Lock()
        self._rebuild_lock = threading.Lock()
        self.rebuilding = False
        self.managed_docs_dir = os.path.join(self.base, "data", "docs")
        os.makedirs(self.managed_docs_dir, exist_ok=True)
        self.src_root = self._guess_src()
        self.news = news_mod.NewsManager(self.db_path, self.config)
        self.news.start_background()
        self.market = market_mod.MarketManager(
            self.db_path,
            self.config,
            news_mgr=self.news,
        )
        self.terminal_modules = terminal_modules_mod.TerminalModulesService(
            self.market,
            self.db_path,
        )
        self.bus = terminal_bus_mod.TerminalDataBus(
            self.market,
            self.news,
            self.terminal_modules,
        )
        self.terminal_modules.bus = self.bus
        self.market.bus = self.bus
        self.bus.start_background()
        self.quant = quant_mod.QuantManager(
            self.base,
            self.db_path,
            self.config,
            market_mgr=self.market,
        )
        self.widgets = widget_mod.WidgetStore(os.path.join(self.base, "data", "widgets.json"))
        self.widget_scheduler = widget_rt_mod.WidgetScheduler(
            self.widgets,
            self.widget_ctx,
            interval_sec=180.0,
            pinned_ids_fn=lambda: widget_mod.list_pinned_widget_ids(self.config),
            on_refreshed=lambda rec: widget_mod.sync_widget_to_dashboard(self.config, rec),
        )
        self.widget_scheduler.start()
        self.updater = updater_mod.UpdaterManager(
            self.base,
            user_data_dir(),
            proxy_fn=lambda: self.market.resolve_proxy(),
            on_restart=_request_app_shutdown,
        )
        if self.config.data.get("auto_check_updates", True):
            def _bg_update_check() -> None:
                time.sleep(8.0)
                try:
                    self.updater.check()
                except Exception:
                    pass
            threading.Thread(target=_bg_update_check, daemon=True, name="o2-update-boot-check").start()
        catalog_mod.init(os.path.join(self.base, "build"))
        threading.Thread(target=catalog_mod.refresh, daemon=True).start()
        try:
            with self.db() as con:
                build_mod.ensure_schema(con)
                embed_mod.ensure_schema(con)
        except sqlite3.Error:
            pass
        if self.config.data.get("auto_clean_temp", True):
            threading.Thread(
                target=_auto_gc_temp_files, args=(self.base,), daemon=True
            ).start()
        if (self.config.data.get("embed_use") or self.config.data.get("embed_running")) and embed_mod.resolve(self.config.data):
            self.config.data["embed_running"] = True
            threading.Thread(
                target=embed_mod.start_job, args=(self.config, self.db_path), daemon=True
            ).start()

    def widget_ctx(self) -> widget_rt_mod.WidgetContext:
        return widget_rt_mod.WidgetContext(
            cfg=self.config,
            market_engine=self.market,
            news_engine=self.news,
            db_path=self.db_path,
        )

    def _guess_src(self) -> str:
        p = (self.config.data or {}).get("src_root") if hasattr(self, "config") else ""
        if p and os.path.isdir(p):
            return p
        managed = os.path.join(self.base, "data", "docs")
        os.makedirs(managed, exist_ok=True)
        return managed

    def con(self) -> sqlite3.Connection:
        return udb_mod.connect(self.db_path, readonly=False)

    def db(self):
        return udb_mod.borrow(self.db_path, readonly=False)

    def doc_path(self, rel_path: str, abs_path: str) -> str:
        rel = (rel_path or "").replace("/", os.sep).replace("\\", os.sep).lstrip("\\/")
        if rel and self.src_root and ".." not in rel.split(os.sep):
            cand = os.path.normpath(os.path.join(self.src_root, rel))
            root = os.path.normpath(self.src_root)
            try:
                if os.path.commonpath([root, cand]) == root and os.path.isfile(cand):
                    return cand
            except ValueError:
                pass
        if abs_path and os.path.isfile(abs_path):
            return abs_path
        return abs_path or ""

    def shutdown(self) -> None:
        try:
            self.bus.stop()
        except Exception:
            pass
        try:
            self.widget_scheduler.stop()
        except Exception:
            pass
        try:
            embed_mod.stop()
        except Exception:
            pass
        try:
            widget_rt_mod._EXEC_POOL.shutdown(wait=False)
        except Exception:
            pass
        try:
            prov_mod.close_http_pool()
        except Exception:
            pass
        try:
            with self.db() as con:
                con.execute("PRAGMA wal_checkpoint(TRUNCATE)")
        except Exception:
            pass


_startup_log(f"=== 启动 === python={sys.executable} args={sys.argv}")
try:
    STATE = State()
    _startup_log("STATE 初始化完成")
except BaseException:
    _fatal_startup_error("STATE-INIT")
    raise

_PAGE_CACHE: OrderedDict[tuple, bytes] = OrderedDict()
_PAGE_CACHE_LOCK = threading.Lock()
_PAGE_CACHE_MAX = 80

_STATIC_CACHE: OrderedDict[str, tuple[int, int, str, bytes, bytes | None]] = OrderedDict()
_STATIC_CACHE_LOCK = threading.Lock()
_STATIC_CACHE_MAX = 64
_CHATS_LOCK = threading.Lock()
_CHART_PREFS_LOCK = threading.Lock()
_CHATS_CACHE: tuple[str, int, int, list, str, dict[str, int]] | None = None
_CHATS_MAX_COUNT = 500
_CHATS_MAX_TOMBSTONES = 1000
_COMPRESSIBLE_CTYPES = (
    "application/javascript",
    "application/json",
    "text/",
    "image/svg+xml",
)


def _is_compressible(ctype: str) -> bool:
    ct = (ctype or "").lower()
    return any(ct.startswith(p) for p in _COMPRESSIBLE_CTYPES)


def _static_read_cached(
    cand: str, ctype: str, want_gz: bool = False, st: os.stat_result | None = None
) -> tuple[bytes, bytes | None, str]:
    if st is None:
        st = os.stat(cand)
    mtime_ns = st.st_mtime_ns
    size = st.st_size
    etag = f'W/"{mtime_ns:x}-{size:x}"'
    need_gz_raw: bytes | None = None
    with _STATIC_CACHE_LOCK:
        hit = _STATIC_CACHE.get(cand)
        if hit and hit[0] == mtime_ns and hit[1] == size:
            _STATIC_CACHE.move_to_end(cand)
            if not want_gz or hit[4] is not None or len(hit[3]) < 1024 or not _is_compressible(ctype):
                return hit[3], hit[4], hit[2]
            need_gz_raw = hit[3]
    if need_gz_raw is not None:
        # Compress outside lock so concurrent static reads are never stalled
        gz = gzip.compress(need_gz_raw, compresslevel=5)
        with _STATIC_CACHE_LOCK:
            hit2 = _STATIC_CACHE.get(cand)
            if hit2 and hit2[0] == mtime_ns and hit2[1] == size:
                _STATIC_CACHE[cand] = (mtime_ns, size, etag, need_gz_raw, gz)
        return need_gz_raw, gz, etag
    with open(cand, "rb") as f:
        raw = f.read()
    gz = gzip.compress(raw, compresslevel=5) if (want_gz and len(raw) >= 1024 and _is_compressible(ctype)) else None
    with _STATIC_CACHE_LOCK:
        _STATIC_CACHE[cand] = (mtime_ns, size, etag, raw, gz)
        _STATIC_CACHE.move_to_end(cand)
        while len(_STATIC_CACHE) > _STATIC_CACHE_MAX:
            _STATIC_CACHE.popitem(last=False)
    return raw, gz, etag


def _page_cache_get(key: tuple) -> bytes | None:
    with _PAGE_CACHE_LOCK:
        data = _PAGE_CACHE.get(key)
        if data is not None:
            _PAGE_CACHE.move_to_end(key)
        return data


def _page_cache_put(key: tuple, data: bytes) -> None:
    with _PAGE_CACHE_LOCK:
        _PAGE_CACHE[key] = data
        _PAGE_CACHE.move_to_end(key)
        while len(_PAGE_CACHE) > _PAGE_CACHE_MAX:
            _PAGE_CACHE.popitem(last=False)


def _pixmap_to_jpeg(pix) -> bytes:
    from PIL import Image
    import pymupdf

    if pix.n - pix.alpha == 4:
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    if pix.alpha:
        img = Image.frombytes("RGBA", (pix.width, pix.height), pix.samples)
        bg = Image.new("RGB", img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[3])
        img = bg
    elif pix.n == 1:
        img = Image.frombytes("L", (pix.width, pix.height), pix.samples).convert("RGB")
    else:
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=78, optimize=True)
    return buf.getvalue()


class Handler(BaseHTTPRequestHandler):
    server_version = "O2/1.0"
    protocol_version = "HTTP/1.1"
    disable_nagle_algorithm = True
    timeout = 45

    def log_message(self, fmt: str, *args) -> None:
        if os.environ.get("O2_DEBUG"):
            super().log_message(fmt, *args)

    def _is_loopback(self) -> bool:
        addr = self.client_address[0] if self.client_address else ""
        return addr in ("127.0.0.1", "::1", "localhost")

    def _accepts_gzip(self) -> bool:
        # 本机回环带宽数 GB/s，跳过昂贵的实时 gzip 压缩/解压开销
        if self._is_loopback():
            return False
        ae = self.headers.get("Accept-Encoding") or ""
        return "gzip" in ae.lower()

    def _etag_matches(self, etag: str) -> bool:
        inm = (self.headers.get("If-None-Match") or "").strip()
        if not inm:
            return False
        if inm == "*":
            return True
        norm_etag = etag[2:] if etag.startswith("W/") else etag
        for token in inm.split(","):
            t = token.strip()
            if not t:
                continue
            nt = t[2:] if t.startswith("W/") else t
            if t == etag or nt == norm_etag:
                return True
        return False

    def _is_safe_host_and_origin(self, is_post: bool = False) -> bool:
        host_hdr = (self.headers.get("Host") or "").strip().lower()
        if host_hdr:
            # Strip optional port (handling IPv6 [::1]:port)
            if host_hdr.startswith("["):
                hname = host_hdr.split("]", 1)[0].lstrip("[")
            else:
                hname = host_hdr.split(":", 1)[0]
            if hname not in ("127.0.0.1", "localhost", "::1"):
                return False
        if is_post:
            sfs = (self.headers.get("Sec-Fetch-Site") or "").strip().lower()
            if sfs == "cross-site":
                return False
            origin = (self.headers.get("Origin") or "").strip()
            if origin and origin.lower() != "null":
                pu = urllib.parse.urlparse(origin)
                if pu.scheme not in ("http", "https") or (pu.hostname or "").lower() not in ("127.0.0.1", "localhost", "::1"):
                    return False
        return True

    def _send(self, code: int, body: bytes, ctype: str = "application/json; charset=utf-8",
              cache: bool = False, etag: str | None = None,
              gz_body: bytes | None = None, cache_control: str | None = None,
              extra_headers: dict[str, str] | None = None,
              head_only: bool = False) -> None:
        if etag and self._etag_matches(etag):
            self.send_response(304)
            self.send_header("ETag", etag)
            self.send_header("Cache-Control", cache_control or "no-cache")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        use_gz = False
        payload = body
        if self._accepts_gzip() and _is_compressible(ctype) and len(body) >= 1024:
            if gz_body is not None:
                payload = gz_body
                use_gz = True
            else:
                payload = gzip.compress(body, compresslevel=5)
                use_gz = True
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("X-Content-Type-Options", "nosniff")
        if use_gz:
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Vary", "Accept-Encoding")
        if etag:
            self.send_header("ETag", etag)
        self.send_header("Content-Length", str(len(payload)))
        cc = cache_control if cache_control is not None else ("private, max-age=86400" if cache else "no-store")
        self.send_header("Cache-Control", cc)
        if extra_headers:
            for hk, hv in extra_headers.items():
                self.send_header(hk, hv)
        self.end_headers()
        if not head_only:
            self.wfile.write(payload)

    def _json(self, obj, code: int = 200) -> None:
        self._send(code, json.dumps(obj, ensure_ascii=False).encode("utf-8"))

    def _err(self, msg: str, code: int = 400) -> None:
        self._json({"ok": False, "error": msg}, code)

    def _body(self, max_bytes: int = 16 * 1024 * 1024) -> dict:
        raw_cl = self.headers.get("Content-Length")
        if not raw_cl:
            return {}
        try:
            n = int(raw_cl)
        except ValueError:
            return {}
        if n <= 0 or n > max_bytes:
            return {}
        try:
            data = json.loads(self.rfile.read(n).decode("utf-8"))
            return data if isinstance(data, dict) else {}
        except (ValueError, UnicodeDecodeError):
            return {}

    def do_HEAD(self) -> None:                      # noqa: N802
        if not self._is_safe_host_and_origin(is_post=False):
            return self._send(403, b"", "text/plain; charset=utf-8", head_only=True)
        u = urllib.parse.urlparse(self.path)
        path = u.path
        if path in ("/", "/index.html"):
            return self._serve_static("index.html", "text/html; charset=utf-8", head_only=True)
        if path == "/favicon.ico":
            return self._serve_static("favicon.ico", "image/x-icon", head_only=True)
        if path.startswith("/vendor/") or path.startswith("/chunks/") or path.startswith("/styles/") or path == "/app.js":
            rel = path.lstrip("/")
            ext = os.path.splitext(rel)[1].lower()
            ctype = {
                ".js": "application/javascript; charset=utf-8",
                ".css": "text/css; charset=utf-8",
                ".woff2": "font/woff2",
                ".woff": "font/woff",
                ".ttf": "font/ttf",
                ".svg": "image/svg+xml",
            }.get(ext, "application/octet-stream")
            return self._serve_static(rel, ctype, head_only=True)
        return self._send(404, b"", "text/plain; charset=utf-8", head_only=True)

    def do_GET(self) -> None:
        if not self._is_safe_host_and_origin(is_post=False):
            return self._err("forbidden host", 403)
        u = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(u.query)
        path = u.path

        if path == "/api/ping":
            return self._send(200, b"ok", "text/plain; charset=utf-8", cache_control="no-store")
        if path in ("/", "/index.html"):
            return self._serve_static("index.html", "text/html; charset=utf-8")
        if path == "/favicon.ico":
            return self._serve_static("favicon.ico", "image/x-icon")
        if path.startswith("/vendor/") or path.startswith("/chunks/") or path.startswith("/styles/") or path == "/app.js":
            rel = path.lstrip("/")
            ext = os.path.splitext(rel)[1].lower()
            ctype = {
                ".js": "application/javascript; charset=utf-8",
                ".css": "text/css; charset=utf-8",
                ".woff2": "font/woff2",
                ".woff": "font/woff",
                ".ttf": "font/ttf",
                ".svg": "image/svg+xml",
            }.get(ext, "application/octet-stream")
            return self._serve_static(rel, ctype)
        if path == "/api/facets":
            with STATE.db() as con:
                return self._json(search_mod.facets(con))
        if path == "/api/stats":
            return self._stats()
        if path == "/api/usage/summary":
            return self._usage_summary(qs)
        if path == "/api/config":
            return self._config()
        if path == "/api/docs":
            dept = (qs.get("dept") or [""])[0]
            project = (qs.get("project") or [""])[0]
            folder = (qs.get("folder") or [""])[0]
            doc_type = (qs.get("doc_type") or [""])[0]
            q_filter = (qs.get("q") or [""])[0]
            with STATE.db() as con:
                return self._json(
                    search_mod.list_docs(
                        con, dept=dept, project=project,
                        folder=folder, doc_type=doc_type, q=q_filter,
                    )
                )
        if path == "/api/page":
            return self._page_image(qs)
        if path == "/api/search":
            return self._search(qs)
        if path == "/api/kb":
            return self._kb_list()
        if path == "/api/models":
            return self._models()
        if path == "/api/embed/status":
            return self._embed_status()
        if path == "/api/browser/state":
            return self._browser_state()
        if path == "/api/cache/status":
            return self._cache_status()
        if path == "/api/update/status":
            return self._update_status()
        if path == "/api/chats":
            return self._chats_get()
        if path == "/api/news/status":
            return self._news_status()
        if path == "/api/news/feeds":
            return self._news_feeds()
        if path == "/api/news/feeds/export_opml":
            return self._news_export_opml()
        if path == "/api/news/items":
            return self._news_items(qs)
        if path == "/api/news/search":
            return self._news_search(qs)
        if path == "/api/news/entities":
            return self._news_entities(qs)
        if path == "/api/news/entity":
            return self._news_entity_profile(qs)
        if path == "/api/news/graph":
            return self._news_entity_graph(qs)
        if path.startswith("/api/news/item/"):
            return self._news_item_detail(path.rsplit("/", 1)[1])
        if path == "/api/dashboard/layout":
            return self._dashboard_layout_get()
        if path == "/api/market/layout":
            return self._market_layout_get()
        if path == "/api/market/overview":
            return self._market_overview(qs)
        if path == "/api/market/kline":
            return self._market_kline(qs)
        if path == "/api/market/sectors":
            return self._market_sectors(qs)
        if path == "/api/market/movers":
            return self._market_movers(qs)
        if path == "/api/market/macro":
            return self._market_macro(qs)
        if path == "/api/market/geopolitics":
            return self._market_geopolitics(qs)
        if path == "/api/market/search":
            return self._market_search(qs)
        if path == "/api/market/watchlist":
            return self._market_watchlist_get()
        if path == "/api/market/drawings":
            return self._market_drawings_get(qs)
        if path == "/api/market/chart_prefs":
            return self._market_chart_prefs_get()
        if path == "/api/chart/state":
            return self._chart_state_get(qs)
        if path == "/api/chart/commands":
            return self._chart_commands_get()
        if path == "/api/stream/terminal":
            return self._terminal_stream()
        if path == "/api/stream/status":
            return self._json(STATE.bus.status_snapshot())
        if path == "/api/market/calendar":
            return self._market_calendar(qs)
        if path == "/api/market/regime":
            return self._market_regime(qs)
        if path == "/api/market/fundamentals":
            return self._market_fundamentals(qs)
        if path == "/api/portfolio":
            return self._portfolio_get(qs)
        if path == "/api/market/quant":
            return self._market_quant(qs)
        if path == "/api/data_hub/health":
            return self._data_hub_health()
        if path == "/api/data_hub/schemas":
            return self._data_hub_schemas()
        if path == "/api/data_hub/context":
            return self._data_hub_context(qs)
        if path == "/api/data_hub/fundamentals":
            return self._data_hub_fundamentals(qs)
        if path == "/api/data_hub/moneyflow":
            return self._data_hub_moneyflow(qs)
        if path == "/api/data_hub/announcements":
            return self._data_hub_announcements(qs)
        if path == "/api/data_hub/quality":
            return self._data_hub_quality()
        if path == "/api/quant/status":
            return self._quant_status(qs)
        if path == "/api/quant/sync/active":
            return self._quant_sync_active()
        if path == "/api/quant/auto_sync":
            return self._quant_auto_sync_get()
        if path == "/api/quant/factors":
            return self._quant_factors()
        if path == "/api/quant/leaderboard":
            return self._quant_leaderboard(qs)
        if path == "/api/quant/symbols":
            return self._quant_symbols()
        if path == "/api/quant/bars":
            return self._quant_bars(qs)
        if path == "/api/quant/jobs":
            return self._quant_jobs(qs)
        if path.startswith("/api/quant/job/"):
            return self._quant_job_detail(path.rsplit("/", 1)[1])
        if path == "/api/widgets":
            return self._widgets_list()
        if path == "/api/widgets/sdk":
            return self._widgets_sdk()
        if path.startswith("/api/doc/"):
            try:
                did = int(path.rsplit("/", 1)[1])
            except ValueError:
                return self._err("doc id 无效")
            with STATE.db() as con:
                doc = search_mod.get_doc(con, did)
            if not doc:
                return self._err("未找到该文件", 404)
            return self._json(doc)
        return self._err("not found", 404)

    def do_POST(self) -> None:                      # noqa: N802
        if not self._is_safe_host_and_origin(is_post=True):
            return self._err("forbidden origin or host", 403)
        u = urllib.parse.urlparse(self.path)
        if u.path == "/api/chat":
            return self._chat()
        if u.path == "/api/chat/title":
            return self._chat_title()
        if u.path == "/api/config":
            return self._save_config()
        if u.path == "/api/open":
            return self._open_file()
        if u.path == "/api/rebuild":
            return self._rebuild()
        if u.path == "/api/docs/parse":
            return self._docs_parse()
        if u.path == "/api/docs/cancel":
            return self._docs_cancel()
        if u.path == "/api/docs/commit":
            return self._docs_commit()
        if u.path == "/api/docs/status":
            return self._docs_status()
        if u.path == "/api/docs/meta":
            return self._docs_meta()
        if u.path == "/api/docs/delete":
            return self._docs_delete()
        if u.path == "/api/docs/organize":
            return self._docs_organize()
        if u.path == "/api/folders/create":
            return self._folders_create()
        if u.path == "/api/folders/delete":
            return self._folders_delete()
        if u.path == "/api/kb":
            return self._kb_set()
        if u.path == "/api/kb/clear":
            return self._kb_clear()
        if u.path == "/api/folders/move":
            return self._folders_move()
        if u.path == "/api/attach":
            return self._attach()
        if u.path == "/api/models/sync":
            return self._models_sync()
        if u.path == "/api/embed/start":
            return self._embed_start()
        if u.path == "/api/embed/stop":
            return self._embed_stop()
        if u.path == "/api/embed/models/sync":
            return self._embed_models_sync()
        if u.path == "/api/browser/register":
            return self._browser_register()
        if u.path == "/api/browser/action":
            return self._browser_action()
        if u.path == "/api/connectors/test":
            return self._connector_test()
        if u.path == "/api/connectors/discover":
            return self._connector_discover()
        if u.path == "/api/web_search/test":
            return self._web_search_test()
        if u.path == "/api/cache/clear":
            return self._cache_clear()
        if u.path == "/api/cache/open":
            return self._cache_open_dir()
        if u.path == "/api/update/check":
            return self._update_check()
        if u.path == "/api/update/apply":
            return self._update_apply()
        if u.path == "/api/update/cancel":
            return self._update_cancel()
        if u.path == "/api/chats":
            return self._chats_save()
        if u.path == "/api/chats/delete":
            return self._chats_delete()
        if u.path == "/api/news/feeds/save":
            return self._news_feed_save()
        if u.path == "/api/news/feeds/delete":
            return self._news_feed_delete()
        if u.path == "/api/news/feeds/import_presets":
            return self._news_import_presets()
        if u.path == "/api/news/feeds/import_opml":
            return self._news_import_opml()
        if u.path == "/api/news/fetch":
            return self._news_fetch()
        if u.path == "/api/news/translate_pending":
            return self._news_translate_pending()
        if u.path == "/api/news/translate":
            return self._news_translate_one()
        if u.path == "/api/news/star":
            return self._news_star()
        if u.path == "/api/news/embed":
            return self._news_embed()
        if u.path == "/api/news/reindex":
            return self._news_reindex()
        if u.path == "/api/news/mark_read":
            return self._news_mark_all_read()
        if u.path == "/api/news/brief":
            return self._news_brief()
        if u.path == "/api/dashboard/layout":
            return self._dashboard_layout_save()
        if u.path == "/api/market/layout":
            return self._market_layout_save()
        if u.path == "/api/market/watchlist":
            return self._market_watchlist_post()
        if u.path == "/api/market/active_symbol":
            return self._market_active_symbol_post()
        if u.path == "/api/market/news_feedback":
            return self._market_news_feedback()
        if u.path == "/api/market/news_wire":
            return self._market_news_wire()
        if u.path == "/api/market/drawings":
            return self._market_drawings_post()
        if u.path == "/api/market/chart_prefs":
            return self._market_chart_prefs_post()
        if u.path == "/api/chart/state":
            return self._chart_state_post()
        if u.path == "/api/chart/command_result":
            return self._chart_command_result_post()
        if u.path == "/api/chart/command":
            return self._chart_command_post()
        if u.path == "/api/portfolio":
            return self._portfolio_post()
        if u.path == "/api/market/test_proxy":
            return self._market_test_proxy()
        if u.path == "/api/data_hub/reset_breakers":
            return self._data_hub_reset_breakers()
        if u.path == "/api/quant/sync":
            return self._quant_sync()
        if u.path == "/api/quant/sync/incremental":
            return self._quant_sync_incremental()
        if u.path == "/api/quant/sync/stop":
            return self._quant_sync_stop()
        if u.path == "/api/quant/auto_sync":
            return self._quant_auto_sync_post()
        if u.path == "/api/quant/factor_eval":
            return self._quant_factor_eval()
        if u.path == "/api/quant/backtest":
            return self._quant_backtest()
        if u.path == "/api/quant/sweep":
            return self._quant_sweep()
        if u.path == "/api/quant/factor_batch":
            return self._quant_factor_batch()
        if u.path == "/api/quant/factor_corr":
            return self._quant_factor_corr()
        if u.path == "/api/quant/job/delete":
            return self._quant_job_delete()
        if u.path == "/api/widgets/save":
            return self._widgets_save()
        if u.path == "/api/widgets/run":
            return self._widgets_run()
        if u.path == "/api/widgets/delete":
            return self._widgets_delete()
        if u.path == "/api/widgets/topic_board":
            return self._widgets_topic_board()
        return self._err("not found", 404)

    def _serve_static(self, rel: str, ctype: str, head_only: bool = False) -> None:
        rel = rel.replace("\\", "/").lstrip("/")
        if ".." in rel.split("/"):
            return self._err("bad path", 400)
        for base in (os.path.join(res_dir(), "web"), os.path.join(HERE, "web")):
            base_real = os.path.realpath(base)
            cand = os.path.realpath(os.path.join(base_real, rel))
            try:
                if os.path.commonpath([base_real, cand]) != base_real:
                    continue
            except ValueError:
                continue
            if os.path.isfile(cand):
                if rel.startswith("chunks/"):
                    cc = "public, max-age=31536000, immutable"
                elif rel.startswith("vendor/"):
                    cc = "public, max-age=604800"
                else:
                    cc = "no-cache"
                try:
                    st = os.stat(cand)
                    etag = f'W/"{st.st_mtime_ns:x}-{st.st_size:x}"'
                    if self._etag_matches(etag):
                        self.send_response(304)
                        self.send_header("ETag", etag)
                        self.send_header("Cache-Control", cc)
                        self.send_header("Content-Length", "0")
                        self.end_headers()
                        return
                    raw, gz, etag = _static_read_cached(cand, ctype, want_gz=self._accepts_gzip(), st=st)
                except OSError:
                    break
                # Content-hashed chunks & vendor static assets allow long-lived cache; entry uses ETag 304
                return self._send(200, raw, ctype, etag=etag, gz_body=gz, cache_control=cc, head_only=head_only)
        self._send(404, f"{rel} 不存在".encode("utf-8"), "text/plain; charset=utf-8", head_only=head_only)

    def _stats(self) -> None:
        out = {"docs": 0, "chunks": 0, "built_at": "", "src_root": STATE.src_root}
        try:
            with STATE.db() as con:
                out["docs"] = con.execute("SELECT COUNT(*) FROM docs").fetchone()[0]
                out["chunks"] = con.execute("SELECT COUNT(*) FROM chunks").fetchone()[0]
                row = con.execute("SELECT v FROM meta WHERE k='built_at'").fetchone()
                if row:
                    out["built_at"] = row[0]
        except sqlite3.Error as e:
            out["error"] = str(e)
        out["rebuilding"] = STATE.rebuilding
        out["llm"] = STATE.config.enabled
        return self._json(out)

    def _page_image(self, qs: dict) -> None:
        try:
            doc_id = int((qs.get("doc_id") or ["0"])[0])
            page_no = int((qs.get("page") or ["1"])[0])
            chunk_id = (qs.get("chunk_id") or [""])[0]
            zoom = float((qs.get("zoom") or ["2"])[0])
        except ValueError:
            return self._err("参数无效")
        zoom = max(1.0, min(zoom, 2.0))

        with STATE.db() as con:
            row = con.execute(
                "SELECT rel_path, abs_path FROM docs WHERE id=?", (doc_id,)
            ).fetchone()
            if not row:
                return self._err("未找到文件", 404)
            path = STATE.doc_path(row[0], row[1])
            rects: list[list[float]] = []
            if chunk_id:
                r = con.execute(
                    "SELECT block_refs FROM chunks WHERE id=?", (int(chunk_id),)
                ).fetchone()
                refs = []
                if r and r[0]:
                    try:
                        refs = json.loads(r[0])
                    except ValueError:
                        refs = []
                seqs = [int(pref[1]) for pref in refs if len(pref) == 2 and int(pref[0]) == page_no]
                if seqs:
                    ph = ",".join("?" * len(seqs))
                    for b in con.execute(
                        f"SELECT x0,y0,x1,y1 FROM blocks WHERE doc_id=? AND page=? AND seq IN ({ph})",
                        (doc_id, page_no, *seqs),
                    ).fetchall():
                        rects.append([b[0], b[1], b[2], b[3]])

        if not path or not os.path.exists(path):
            return self._err("文件不存在", 404)
        ext = os.path.splitext(path)[1].lower()
        if ext in (".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff", ".bmp", ".svg", ".heic", ".heif"):
            try:
                with open(path, "rb") as f:
                    raw_img = f.read()
                if ext == ".svg":
                    return self._send(
                        200, raw_img, "image/svg+xml", cache=True,
                        extra_headers={"Content-Security-Policy": "default-src 'none'; sandbox"},
                    )
                jpeg, mime = attach_mod.to_vision_jpeg(raw_img, ext)
                return self._send(200, jpeg, mime, cache=True)
            except Exception as e:
                return self._err(f"图像读取失败: {e}", 500)
        if ext != ".pdf":
            return self._err("该文件无原页图像可显示", 400)

        try:
            mtime = int(os.path.getmtime(path))
        except OSError:
            mtime = 0
        cache_key = (path, mtime, page_no, round(zoom, 2), chunk_id or "", "wbg")
        cached = _page_cache_get(cache_key)
        if cached:
            return self._send(200, cached, "image/jpeg", cache=True)

        try:
            import pymupdf
        except ImportError:
            return self._err("缺少 PyMuPDF 组件", 500)

        try:
            with pymupdf.open(path) as pdf:
                if page_no < 1 or page_no > pdf.page_count:
                    return self._err("页码超出范围", 400)
                page = pdf[page_no - 1]
                page.draw_rect(
                    page.rect, color=None, fill=(1, 1, 1), overlay=False,
                )
                for x0, y0, x1, y1 in rects:
                    r = pymupdf.Rect(x0, y0, x1, y1) & page.rect
                    if r.is_empty or r.width <= 0 or r.height <= 0:
                        continue
                    page.draw_rect(r, color=None, fill=(1, 0.86, 0.15),
                                   fill_opacity=0.38, overlay=True, width=0)
                pix = page.get_pixmap(
                    matrix=pymupdf.Matrix(zoom, zoom),
                    colorspace=pymupdf.csRGB,
                    alpha=False,
                )
                try:
                    data = pix.tobytes("jpeg", jpg_quality=78)
                except TypeError:
                    data = _pixmap_to_jpeg(pix)
        except Exception as e:                  # noqa: BLE001
            return self._err(f"渲染失败: {e}", 500)

        _page_cache_put(cache_key, data)
        return self._send(200, data, "image/jpeg", cache=True)

    def _kb_list(self) -> None:
        with STATE.db() as con:
            build_mod.ensure_schema(con)
            return self._json({"disabled": search_mod.kb_disabled(con)})

    def _kb_set(self) -> None:
        body = self._body()
        project = str(body.get("project") or "").strip()
        if not project:
            return self._err("缺少文库名称")
        enabled = bool(body.get("enabled"))
        try:
            with STATE.lock:
                con = STATE.con()
                try:
                    disabled = search_mod.set_kb_enabled(con, project, enabled)
                finally:
                    con.close()
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json({"ok": True, "disabled": disabled})

    def _search(self, qs: dict) -> None:
        def g(k: str) -> str:
            return (qs.get(k) or [""])[0]

        q = g("q").strip()
        if not q:
            return self._json([])
        raw = g("limit")
        limit = None
        if raw:
            try:
                n = int(raw)
                if n > 0:
                    limit = n
            except ValueError:
                limit = None
        with STATE.db() as con:
            rs = search_mod.search(
                con, q,
                dept=g("dept"), status=g("status"), category=g("category"),
                project=g("project"), folder=g("folder"),
                doc_type=g("doc_type"), chunk_type=g("chunk_type"),
                doc_id=int(g("doc_id")) if g("doc_id").isdigit() else None,
                limit=limit,
                cfg=STATE.config,
            )
        return self._json(rs)

    def _chat(self) -> None:
        body = self._body()
        messages = body.get("messages") or []
        prior_sources = body.get("sources") or []
        model = (body.get("model") or "").strip()
        effort = (body.get("effort") or "").strip()
        provider_id = (body.get("provider_id") or "").strip()
        raw_ws = body.get("web_search")
        web_search = None if raw_ws is None else bool(raw_ws)
        raw_bw_ctx = body.get("browser_context")
        browser_context = raw_bw_ctx if isinstance(raw_bw_ctx, dict) else None
        chat_surface = str(body.get("chat_surface") or "").strip().lower()
        session_id = str(body.get("session_id") or "").strip()
        if not isinstance(messages, list) or not messages:
            return self._err("消息为空")
        if not isinstance(prior_sources, list):
            prior_sources = []
        if not STATE.config.enabled:
            return self._json({
                "ok": False,
                "error": "未配置大模型 API，请在「设置」中填入接口地址、API Key 和模型。",
            })

        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream; charset=utf-8")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Accel-Buffering", "no")
        self.send_header("Transfer-Encoding", "chunked")
        self.end_headers()

        lock = threading.Lock()
        closed = False

        def emit(event: dict) -> bool:
            nonlocal closed
            data = ("data: " + json.dumps(event, ensure_ascii=False) + "\n\n").encode("utf-8")
            with lock:
                if closed:
                    return False
                try:
                    self.wfile.write(f"{len(data):X}\r\n".encode("ascii") + data + b"\r\n")
                    self.wfile.flush()
                    return True
                except (BrokenPipeError, ConnectionResetError, OSError):
                    closed = True
                    return False

        try:
            con = STATE.con()
            try:
                agent_mod.run(
                    STATE.config, con, messages, emit,
                    prior_sources=prior_sources,
                    model=model or None,
                    effort=effort or None,
                    provider_id=provider_id or None,
                    web_search=web_search,
                    browser_context=browser_context,
                    chat_surface=chat_surface,
                    session_id=session_id or None,
                    news_mgr=STATE.news,
                    market_mgr=STATE.market,
                    quant_mgr=STATE.quant,
                    widget_store=STATE.widgets,
                    widget_ctx=STATE.widget_ctx(),
                )
            finally:
                con.close()
        except Exception as e:                       # noqa: BLE001
            emit({"type": "error", "message": str(e)})
            emit({"type": "done"})
        finally:
            with lock:
                if not closed:
                    try:
                        self.wfile.write(b"0\r\n\r\n")
                        self.wfile.flush()
                    except OSError:
                        pass
            self.close_connection = True

    def _chat_title(self) -> None:
        body = self._body()
        question = str(body.get("question") or "").strip()
        answer = str(body.get("answer") or "").strip()
        if not question and not answer:
            return self._err("内容为空")
        provider_id = str(body.get("provider_id") or "").strip()
        model = str(body.get("model") or "").strip()
        title, summarized = agent_mod.summarize_title(
            STATE.config, question, answer,
            provider_id=provider_id or None,
            model=model or None,
            db_path=STATE.db_path,
        )
        return self._json({"title": title, "summarized": bool(summarized)})

    def _usage_summary(self, qs: dict) -> None:
        try:
            hours = max(1, min(24 * 90, int((qs.get("hours") or ["24"])[0] or 24)))
        except (TypeError, ValueError):
            hours = 24
        try:
            limit = max(1, min(200, int((qs.get("limit") or ["30"])[0] or 30)))
        except (TypeError, ValueError):
            limit = 30
        return self._json(udb_mod.query_llm_usage_summary(STATE.db_path, hours=hours, limit_recent=limit))

    def _config(self) -> None:
        d = dict(STATE.config.data)
        cat = catalog_mod.get()
        prov_mod.apply_catalog_urls(d.get("providers") or [], cat)
        d["providers"] = [prov_mod.public_channel(p) for p in (d.get("providers") or [])]
        d["protocols"] = prov_mod.PROTOCOLS
        d["presets"] = [
            {"id": pid, "name": spec["name"]}
            for pid, spec in prov_mod.PRESETS.items()
        ]
        d["api_key_set"] = prov_mod.any_key(STATE.config.data)
        d["paddle_token_set"] = bool(d.get("paddle_token"))
        d["web_search_api_key_set"] = bool(d.get("web_search_api_key"))
        d["web_search_deepseek_ready"] = web_search_mod.deepseek_ready(STATE.config.data)
        d["api_key"] = ""
        d["paddle_token"] = ""
        d["web_search_api_key"] = ""
        d["embed_providers"] = [embed_mod.public_channel(p) for p in (d.get("embed_providers") or [])]
        d["embed_protocols"] = embed_mod.PROTOCOLS
        d["embed_presets"] = [
            {"id": pid, "name": spec["name"]}
            for pid, spec in embed_mod.PRESETS.items()
        ]
        web_search_mod.migrate(STATE.config.data)
        d["search_provider_id"] = STATE.config.data.get("search_provider_id") or "deepseek"
        d["search_providers"] = [
            web_search_mod.public_channel(p) for p in (STATE.config.data.get("search_providers") or [])
        ]
        d["search_protocols"] = web_search_mod.PROTOCOLS
        d["search_presets"] = [
            {
                "id": pid,
                "name": spec["name"],
                "protocol": spec["protocol"],
                "base_url": spec["base_url"],
                "requires_key": bool(spec.get("requires_key", True)),
                "desc": spec.get("desc") or "",
            }
            for pid, spec in web_search_mod.PRESETS.items()
        ]
        d["api_connectors"] = [
            api_mod.public_connector(c) for c in api_mod.merged_connectors(STATE.config.data)
        ]
        d["api_protocols"] = api_mod.PROTOCOLS
        d["api_auth_types"] = api_mod.AUTH_TYPE_LABELS
        d["api_presets"] = api_mod.API_PRESETS
        d["src_root"] = STATE.src_root
        d["detected_system_proxy"] = STATE.market.system_proxy()
        d["db_path"] = STATE.db_path
        d["app_version"] = version_mod.APP_VERSION
        d["auto_check_updates"] = bool(STATE.config.data.get("auto_check_updates", True))
        return self._json(d)

    def _models(self) -> None:
        cat = catalog_mod.get()
        prov_mod.apply_catalog_urls(STATE.config.data.get("providers") or [], cat)
        channels = STATE.config.data.get("providers") or []
        current = (STATE.config.data.get("model") or "").strip()
        provider_id = (STATE.config.data.get("provider_id") or "").strip()
        models = []
        for p in channels:
            if not p.get("api_key"):
                continue
            for m in p.get("models") or []:
                meta = catalog_mod.annotate(
                    preset=p.get("preset") or "",
                    base_url=p.get("base_url") or "",
                    model_id=m.get("id") or "",
                )
                label = m.get("label") or meta.get("label") or m.get("id")
                models.append({
                    "id": m.get("id") or "",
                    "label": label,
                    "provider_id": p.get("id") or "",
                    "provider": p.get("name") or "",
                    "context": meta.get("context"),
                    "context_label": meta.get("context_label") or "",
                    "reasoning": meta.get("reasoning"),
                    "efforts": meta.get("efforts") or [],
                    "inputs": meta.get("inputs") or m.get("inputs") or [],
                    "image": bool(meta.get("image") or ("image" in (m.get("inputs") or []))),
                })
        return self._json({
            "models": models,
            "current": current,
            "provider_id": provider_id,
            "effort": prov_mod.normalize_effort(STATE.config.data.get("effort")),
            "protocols": prov_mod.PROTOCOLS,
        })

    def _models_sync(self) -> None:
        body = self._body()
        pid = str(body.get("provider_id") or "").strip()
        ch = prov_mod.find(STATE.config.data, pid)
        if not ch:
            return self._err("未找到该渠道")
        key = ch.get("api_key") or ""
        if not key:
            return self._err("请先填入 API Key")
        try:
            remote = prov_mod.fetch_remote_models(
                ch.get("base_url") or "", ch.get("protocol") or "openai", key,
            )
        except Exception as e:  # noqa: BLE001
            return self._err(f"同步失败：{e}")
        have = {m["id"] for m in (ch.get("models") or [])}
        added = 0
        for m in remote:
            if m["id"] in have:
                continue
            ch.setdefault("models", []).append(m)
            have.add(m["id"])
            added += 1
        catalog_mod.stamp_models(ch.get("preset") or "", ch.get("base_url") or "", ch.get("models") or [])
        STATE.config.save()
        return self._json({
            "ok": True,
            "added": added,
            "models": [dict(m) for m in (ch.get("models") or [])],
        })

    def _embed_status(self) -> None:
        with STATE.db() as con:
            return self._json(embed_mod.status(STATE.config, con))

    def _embed_start(self) -> None:
        try:
            embed_mod.start(STATE.config, STATE.db_path)
        except ValueError as e:
            return self._err(str(e))
        except Exception as e:  # noqa: BLE001
            return self._err(str(e))
        with STATE.db() as con:
            return self._json(embed_mod.status(STATE.config, con))

    def _embed_stop(self) -> None:
        embed_mod.stop(STATE.config)
        with STATE.db() as con:
            return self._json(embed_mod.status(STATE.config, con))

    def _embed_models_sync(self) -> None:
        body = self._body()
        pid = str(body.get("provider_id") or "").strip()
        ch = embed_mod.find(STATE.config.data, pid)
        if not ch:
            return self._err("未找到该渠道")
        key = ch.get("api_key") or ""
        if not key:
            return self._err("请先填入 API Key")
        try:
            remote = embed_mod.fetch_remote_models(
                ch.get("base_url") or "", ch.get("protocol") or "openai", key,
            )
        except Exception as e:  # noqa: BLE001
            return self._err(f"同步失败：{e}")
        have = {m["id"] for m in (ch.get("models") or [])}
        added = 0
        for m in remote:
            if m["id"] in have:
                continue
            ch.setdefault("models", []).append(m)
            have.add(m["id"])
            added += 1
        STATE.config.save()
        return self._json({
            "ok": True,
            "added": added,
            "models": [dict(m) for m in (ch.get("models") or [])],
        })

    def _attach(self) -> None:
        try:
            files, _fields = self._multipart()
        except ValueError as e:
            return self._err(str(e))
        item = files.get("file")
        if not item or not item.get("data"):
            return self._err("请选择附件")
        vision = str(_fields.get("vision") or "").strip().lower() in ("1", "true", "yes")
        emit, finish = self._sse_begin()
        try:
            meta = attach_mod.parse_file(
                STATE.config,
                os.path.join(STATE.base, "build"),
                item["filename"], item["data"],
                on_progress=lambda p: emit({"type": "progress", **p}),
                vision=vision,
            )
            emit({"type": "done", "ok": True, **meta})
        except Exception as e:                       # noqa: BLE001
            emit({"type": "error", "error": str(e)})
        finally:
            finish()

    def _save_config(self) -> None:
        body = self._body()
        for k in ("model", "temperature", "top_k"):
            if k in body and body[k] not in (None, ""):
                STATE.config.data[k] = body[k]
        if "effort" in body and body["effort"] not in (None, ""):
            STATE.config.data["effort"] = prov_mod.normalize_effort(body["effort"])
        if "providers" in body or "provider_id" in body:
            prov_mod.merge_save(STATE.config.data, body)
        else:
            if body.get("api_key"):
                ch = prov_mod.find(STATE.config.data, body.get("provider_id"))
                if ch:
                    ch["api_key"] = body["api_key"]
            if body.get("clear_key"):
                ch = prov_mod.find(STATE.config.data, body.get("provider_id"))
                if ch:
                    ch["api_key"] = ""
        if "embed_providers" in body or "embed_provider_id" in body or "embed_model" in body or "embed_use" in body:
            embed_mod.merge_save(STATE.config.data, body)
        if "search_providers" in body or "search_provider_id" in body:
            web_search_mod.merge_save(STATE.config.data, body)
        if "api_connectors" in body:
            api_mod.merge_save(STATE.config.data, body)
            try:
                STATE.market.refresh_hub_providers()
            except Exception:
                pass
        if body.get("paddle_token"):
            STATE.config.data["paddle_token"] = body["paddle_token"]
        if body.get("clear_paddle"):
            STATE.config.data["paddle_token"] = ""
        if body.get("web_search_api_key"):
            STATE.config.data["web_search_api_key"] = str(body["web_search_api_key"]).strip()
        if body.get("clear_web_search_key"):
            STATE.config.data["web_search_api_key"] = ""
        if body.get("src_root"):
            STATE.config.data["src_root"] = body["src_root"]
            STATE.src_root = body["src_root"]
        prev_news_enabled = bool(STATE.config.data.get("news_enabled"))
        for bool_k in (
            "shell", "browser", "api_call", "web_search", "web_search_read_url",
            "batch_fast_meta", "auto_clean_temp", "auto_check_updates",
            "news_enabled", "news_auto_translate",
        ):
            if bool_k in body and body[bool_k] is not None:
                STATE.config.data[bool_k] = bool(body[bool_k])
        if "web_search_mode" in body and body["web_search_mode"] not in (None, ""):
            STATE.config.data["web_search_mode"] = web_search_mod.normalize_mode(body["web_search_mode"])
        if "web_search_count" in body and body["web_search_count"] not in (None, ""):
            try:
                STATE.config.data["web_search_count"] = max(1, min(20, int(body["web_search_count"])))
            except (TypeError, ValueError):
                pass
        prev_mkt_proxy = str(STATE.config.data.get("market_proxy") or "")
        prev_mkt_mode = str(STATE.config.data.get("market_source_mode") or "auto")
        prev_ui_lang = str(STATE.config.data.get("ui_language") or "")
        for str_k in (
            "pdf_ocr_mode", "browser_download_mode", "ui_density", "ui_theme",
            "ui_language", "default_tab", "followup_mode", "web_search_base_url",
            "news_llm_provider_id", "news_llm_model", "news_rsshub_base",
            "market_proxy", "market_source_mode",
        ):
            if str_k in body and body[str_k] is not None:
                val = str(body[str_k]).strip()
                if str_k == "ui_language":
                    low = val.lower()
                    val = "zh" if low.startswith("zh") else ("en" if low.startswith("en") else "")
                if val or str_k in ("ui_language", "news_llm_provider_id", "news_llm_model", "market_proxy", "web_search_base_url"):
                    STATE.config.data[str_k] = val
        if (
            str(STATE.config.data.get("market_proxy") or "") != prev_mkt_proxy
            or str(STATE.config.data.get("market_source_mode") or "auto") != prev_mkt_mode
        ):
            STATE.market.reset_routing_cache()
        if "news_refresh_minutes" in body and body["news_refresh_minutes"] not in (None, ""):
            try:
                mins = int(body["news_refresh_minutes"])
                STATE.config.data["news_refresh_minutes"] = 0 if mins <= 0 else max(1, min(1440, mins))
            except (TypeError, ValueError):
                pass
        if "news_dedup_window_hours" in body and body["news_dedup_window_hours"] not in (None, ""):
            try:
                STATE.config.data["news_dedup_window_hours"] = max(6, min(336, int(body["news_dedup_window_hours"])))
            except (TypeError, ValueError):
                pass
        for fk in ("news_dedup_sem_threshold", "news_dedup_xlang_threshold"):
            if fk in body and body[fk] not in (None, ""):
                try:
                    STATE.config.data[fk] = round(max(0.65, min(0.98, float(body[fk]))), 3)
                except (TypeError, ValueError):
                    pass
        if "news_glossary" in body and isinstance(body["news_glossary"], list):
            cleaned_g = []
            for g in body["news_glossary"]:
                if not isinstance(g, dict):
                    continue
                term = str(g.get("term") or "").strip()
                zh = str(g.get("zh") or "").strip()
                if term and zh:
                    cleaned_g.append({"term": term, "zh": zh, "note": str(g.get("note") or "").strip()})
            STATE.config.data["news_glossary"] = cleaned_g
        if "dashboard_layout" in body and (body["dashboard_layout"] is None or isinstance(body["dashboard_layout"], dict)):
            STATE.config.data["dashboard_layout"] = body["dashboard_layout"]
        if (not prev_news_enabled and STATE.config.data.get("news_enabled")) or (
            STATE.config.data.get("news_enabled") and (body.get("news_auto_translate") or str(STATE.config.data.get("ui_language") or "") != prev_ui_lang)
        ):
            STATE.news.wake()
        if "embed_use" in body or "embed_providers" in body or "embed_model" in body:
            if STATE.config.data.get("embed_use") and embed_mod.resolve(STATE.config.data):
                STATE.config.data["embed_running"] = True
                embed_mod.start_job(STATE.config, STATE.db_path)
            elif "embed_use" in body and not STATE.config.data.get("embed_use"):
                embed_mod.stop(STATE.config)
        if "batch_concurrency" in body and body["batch_concurrency"] not in (None, ""):
            try:
                STATE.config.data["batch_concurrency"] = max(1, min(6, int(body["batch_concurrency"])))
            except (TypeError, ValueError):
                pass
        if "browser_download_mode" in body and browser_mod.bridge_ready():
            try:
                browser_mod.call_bridge(
                    {"action": "set_download_mode", "mode": STATE.config.data.get("browser_download_mode", "sandbox")},
                    timeout=2.5,
                )
            except Exception:
                pass
        STATE.config.save()
        return self._json({
            "ok": True,
            "llm": STATE.config.enabled,
            "paddle": bool(STATE.config.data.get("paddle_token")),
            "web_search_deepseek_ready": web_search_mod.deepseek_ready(STATE.config.data),
        })

    def _web_search_test(self) -> None:
        body = self._body()
        query = str(body.get("query") or "DeepSeek").strip()
        provider_id = str(body.get("provider_id") or "").strip()
        res = web_search_mod.test_connection(STATE.config.data, query=query, provider_id=provider_id)
        return self._json(res)

    def _open_file(self) -> None:
        body = self._body()
        did = body.get("doc_id")
        try:
            with STATE.db() as con:
                row = con.execute(
                    "SELECT rel_path, abs_path FROM docs WHERE id=?", (did,)
                ).fetchone()
        except sqlite3.Error as e:
            return self._err(str(e))
        if not row:
            return self._err("未找到文件", 404)
        p = STATE.doc_path(row[0], row[1])
        if not p or not os.path.exists(p):
            return self._err(f"文件不存在：{p}")
        _blocked_exec_exts = {
            ".exe", ".bat", ".cmd", ".com", ".vbs", ".vbe", ".js", ".jse",
            ".wsf", ".wsh", ".ps1", ".msi", ".scr", ".pif", ".lnk", ".hta",
        }
        if os.path.splitext(p)[1].lower() in _blocked_exec_exts:
            return self._err("禁止直接打开可执行文件", 403)
        try:
            if sys.platform == "win32":
                os.startfile(p)                    # noqa: S606
            else:
                import subprocess
                subprocess.Popen(["xdg-open", p])
        except OSError as e:
            return self._err(str(e))
        return self._json({"ok": True})

    def _rebuild(self) -> None:
        with STATE._rebuild_lock:
            if STATE.rebuilding:
                return self._json({"ok": False, "error": "正在重建，请稍候"})
            STATE.rebuilding = True

        def run() -> None:
            try:
                st = build_mod.build(
                    STATE.src_root, STATE.db_path,
                    os.path.join(STATE.base, "build"),
                )
                with open(os.path.join(STATE.base, "last_build.json"), "w",
                          encoding="utf-8") as f:
                    json.dump(st, f, ensure_ascii=False, indent=2)
            except Exception as e:                 # noqa: BLE001
                with open(os.path.join(STATE.base, "last_build.json"), "w",
                          encoding="utf-8") as f:
                    json.dump({"error": str(e)}, f, ensure_ascii=False)
            finally:
                with STATE._rebuild_lock:
                    STATE.rebuilding = False
                if STATE.config.data.get("embed_running"):
                    embed_mod.start_job(STATE.config, STATE.db_path)

        threading.Thread(target=run, daemon=True).start()
        return self._json({"ok": True, "msg": "已开始重建索引"})

    def _read_raw(self) -> bytes:
        try:
            n = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            raise ValueError("无效的 Content-Length")
        if n < 0 or n > ingest_mod.MAX_UPLOAD + 1024 * 1024:
            raise ValueError("请求体过大")
        return self.rfile.read(n) if n else b""

    def _multipart(self) -> tuple[dict, dict]:
        ctype = self.headers.get("Content-Type") or ""
        m = re.search(r'boundary="?([^";]+)"?', ctype)
        if not m:
            raise ValueError("不是 multipart 上传")
        boundary = m.group(1).encode("utf-8")
        body = self._read_raw()
        files: dict = {}
        fields: dict = {}
        for part in body.split(b"--" + boundary):
            if not part or part in (b"--", b"--\r\n", b"\r\n") or part.startswith(b"--"):
                continue
            if part.startswith(b"\r\n"):
                part = part[2:]
            header_blob, sep, content = part.partition(b"\r\n\r\n")
            if not sep:
                continue
            if content.endswith(b"\r\n"):
                content = content[:-2]
            disp = ""
            for line in header_blob.decode("utf-8", "replace").split("\r\n"):
                if line.lower().startswith("content-disposition:"):
                    disp = line
            name_m = re.search(r'name="([^"]+)"', disp)
            if not name_m:
                continue
            name = name_m.group(1)
            file_m = re.search(r'filename="([^"]*)"', disp)
            if file_m:
                files[name] = {"filename": file_m.group(1), "data": content}
            else:
                fields[name] = content.decode("utf-8", "replace")
        return files, fields

    def _sse_begin(self, on_disconnect=None):
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream; charset=utf-8")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Accel-Buffering", "no")
        self.send_header("Transfer-Encoding", "chunked")
        self.end_headers()
        lock = threading.Lock()
        closed = {"v": False}

        def emit(event: dict) -> None:
            data = ("data: " + json.dumps(event, ensure_ascii=False) + "\n\n").encode("utf-8")
            broken = False
            with lock:
                if closed["v"]:
                    return
                try:
                    self.wfile.write(f"{len(data):X}\r\n".encode("ascii") + data + b"\r\n")
                    self.wfile.flush()
                except (BrokenPipeError, ConnectionResetError, OSError):
                    closed["v"] = True
                    broken = True
            if broken and on_disconnect:
                try:
                    on_disconnect()
                except Exception:
                    pass

        def finish() -> None:
            with lock:
                if closed["v"]:
                    return
                try:
                    self.wfile.write(b"0\r\n\r\n")
                    self.wfile.flush()
                except OSError:
                    pass
                closed["v"] = True
            self.close_connection = True

        return emit, finish

    def _docs_cancel(self) -> None:
        body = self._body()
        batch_id = str(body.get("batch_id") or "").strip()
        task_id = str(body.get("task_id") or "").strip()
        n = ingest_mod.cancel_ingest(batch_id=batch_id, task_id=task_id)
        return self._json({"ok": True, "cancelled": n})

    def _docs_parse(self) -> None:
        try:
            files, _fields = self._multipart()
        except ValueError as e:
            return self._err(str(e))
        item = files.get("file")
        if not item or not item.get("data"):
            return self._err("请上传文件")
        project = str(_fields.get("project") or "").strip()
        folder = str(_fields.get("folder") or "").strip()
        rel_path = str(_fields.get("rel_path") or "").strip()
        batch_id = str(_fields.get("batch_id") or "").strip()
        task_id = str(_fields.get("task_id") or "").strip()
        auto_commit = str(_fields.get("auto_commit") or "").strip().lower() in ("1", "true", "yes")
        force_ocr_raw = str(_fields.get("force_ocr") or "").strip().lower()
        force_ocr = True if force_ocr_raw in ("1", "true", "yes") else (False if force_ocr_raw in ("0", "false", "no") else None)
        fast_meta_raw = str(_fields.get("fast_meta") or "").strip().lower()
        fast_meta = True if fast_meta_raw in ("1", "true", "yes") else (False if fast_meta_raw in ("0", "false", "no") else None)
        work_dir = os.path.join(STATE.base, "build")
        cancel_event, unregister_cancel = ingest_mod.register_cancel(batch_id=batch_id, task_id=task_id)
        emit, finish = self._sse_begin(on_disconnect=cancel_event.set)
        try:
            with STATE.db() as con:
                depts = ingest_mod.existing_depts(con)
            meta = ingest_mod.parse_upload(
                STATE.config,
                work_dir,
                item["filename"], item["data"], depts,
                on_progress=lambda p: emit({"type": "progress", **p}),
                project=project,
                folder=folder,
                rel_path=rel_path,
                db_path=STATE.db_path,
                src_root=STATE.src_root,
                skip_existing=str(_fields.get("skip_existing") or "1").strip() not in ("0", "false", "no"),
                force_ocr=force_ocr,
                fast_meta=fast_meta,
                cancel_event=cancel_event,
            )
            if auto_commit and not meta.get("skipped") and meta.get("tmp_id"):
                if cancel_event.is_set():
                    ingest_mod.discard_tmp(work_dir, meta["tmp_id"])
                    raise ingest_mod.IngestCancelled("已停止导入")
                if STATE.rebuilding:
                    raise ValueError("正在重建索引，请稍候")
                emit({"type": "progress", "percent": 94, "message": "正在写入索引库…", "stage": "commit"})
                if cancel_event.is_set():
                    ingest_mod.discard_tmp(work_dir, meta["tmp_id"])
                    raise ingest_mod.IngestCancelled("已停止导入")
                commit_meta = {
                    "project": meta.get("project") or project or "默认资料库",
                    "folder": meta.get("folder") or folder or "",
                    "dept": meta.get("dept") or "",
                    "doc_type": meta.get("doc_type") or "general",
                    "chunk_profile": meta.get("chunk_profile") or "auto",
                    "title": meta.get("title") or os.path.splitext(item["filename"])[0],
                    "doc_no": meta.get("doc_no") or "",
                    "issued_date": meta.get("issued_date") or "",
                    "status": meta.get("status") or "现行",
                    "summary": meta.get("summary") or "",
                    "tags": meta.get("tags") or [],
                    "meta": meta.get("meta") or {},
                }
                committed = ingest_mod.commit(
                    STATE.config,
                    STATE.db_path,
                    STATE.src_root,
                    work_dir,
                    meta["tmp_id"],
                    commit_meta,
                    doc_id=None,
                    db_lock=STATE.lock,
                )
                emit({"type": "done", "ok": True, "committed": True, **meta, **committed})
            else:
                emit({"type": "done", "ok": True, **meta})
        except ingest_mod.IngestCancelled as e:
            emit({"type": "error", "cancelled": True, "error": str(e) or "已停止导入"})
        except Exception as e:                       # noqa: BLE001
            emit({"type": "error", "error": str(e)})
        finally:
            unregister_cancel()
            finish()

    def _docs_commit(self) -> None:
        body = self._body()
        tmp_id = (body.get("tmp_id") or "").strip()
        if not tmp_id:
            return self._err("缺少 tmp_id")
        doc_id = body.get("doc_id")
        try:
            doc_id = int(doc_id) if doc_id else None
        except (TypeError, ValueError):
            return self._err("doc_id 无效")
        if STATE.rebuilding:
            return self._err("正在重建索引，请稍候")
        try:
            out = ingest_mod.commit(
                STATE.config, STATE.db_path, STATE.src_root,
                os.path.join(STATE.base, "build"),
                tmp_id, body, doc_id,
                db_lock=STATE.lock,
            )
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json(out)

    def _docs_status(self) -> None:
        body = self._body()
        try:
            did = int(body.get("doc_id"))
        except (TypeError, ValueError):
            return self._err("doc_id 无效")
        try:
            ingest_mod.set_status(STATE.db_path, did, (body.get("status") or "").strip())
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json({"ok": True})

    def _docs_meta(self) -> None:
        body = self._body()
        doc_ids = body.get("doc_ids")
        if isinstance(doc_ids, list) and doc_ids:
            updates = body.get("updates") if isinstance(body.get("updates"), dict) else body
            try:
                with STATE.lock:
                    for did in doc_ids:
                        build_mod.update_doc_metadata(STATE.db_path, int(did), updates, src_root=STATE.src_root)
            except Exception as e:                   # noqa: BLE001
                return self._err(str(e))
            return self._json({"ok": True, "count": len(doc_ids)})
        try:
            did = int(body.get("doc_id"))
        except (TypeError, ValueError):
            return self._err("doc_id 无效")
        try:
            with STATE.lock:
                out = build_mod.update_doc_metadata(STATE.db_path, did, body, src_root=STATE.src_root)
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json(out)

    def _docs_delete(self) -> None:
        body = self._body()
        raw_ids = body.get("doc_ids")
        if not isinstance(raw_ids, list):
            did = body.get("doc_id")
            raw_ids = [did] if did else []
        try:
            ids = [int(x) for x in raw_ids if x]
        except (TypeError, ValueError):
            return self._err("doc_id 无效")
        if not ids:
            return self._err("未选择文档")
        try:
            with STATE.lock:
                removed = build_mod.delete_documents(STATE.db_path, ids, managed_root=STATE.managed_docs_dir)
                with ingest_mod._PARSED_CACHE_LOCK:
                    ingest_mod._PARSED_CACHE.clear()
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json({"ok": True, "removed": removed})

    def _docs_organize(self) -> None:
        body = self._body()
        project = str(body.get("project") or "").strip()
        if not project:
            return self._err("请先选择一个项目")
        try:
            # Do not hold global STATE.lock across external LLM network calls
            out = ingest_mod.ai_organize_project(STATE.config, STATE.db_path, project)
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json(out)

    def _folders_create(self) -> None:
        body = self._body()
        project = str(body.get("project") or "").strip()
        path = str(body.get("path") or "").strip()
        try:
            with STATE.lock:
                out = build_mod.create_folder(STATE.db_path, STATE.src_root, project, path)
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json(out)

    def _folders_delete(self) -> None:
        body = self._body()
        project = str(body.get("project") or "").strip()
        path = str(body.get("path") or "").strip()
        force = bool(body.get("force"))
        try:
            with STATE.lock:
                out = build_mod.delete_folder(
                    STATE.db_path,
                    project,
                    path,
                    force=force,
                    managed_root=STATE.managed_docs_dir,
                )
                with ingest_mod._PARSED_CACHE_LOCK:
                    ingest_mod._PARSED_CACHE.clear()
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json(out)

    def _kb_clear(self) -> None:
        if STATE.rebuilding:
            return self._err("正在重建索引，请稍后再试")
        body = self._body()
        detach_external = body.get("detach_external_src", True) is not False
        clear_ocr = body.get("clear_ocr_cache", True) is not False
        try:
            embed_mod.stop(STATE.config)
            with STATE.lock:
                res = build_mod.clear_knowledge_base(
                    STATE.db_path,
                    managed_root=STATE.managed_docs_dir,
                    clear_managed_files=True,
                )
                embed_mod._bump_vec_cache()
                with _PAGE_CACHE_LOCK:
                    _PAGE_CACHE.clear()
                with ingest_mod._PARSED_CACHE_LOCK:
                    ingest_mod._PARSED_CACHE.clear()
                ingest_mod._hash_backfill_done = False
                cp = _cache_paths(STATE.base)
                _clean_paths(cp["uploads"])
                if clear_ocr:
                    _clean_paths(cp["ocr_cache"])
                for lb in (
                    os.path.join(STATE.base, "build", "last_build.json"),
                    os.path.join(STATE.base, "last_build.json"),
                ):
                    if os.path.isfile(lb):
                        try:
                            os.remove(lb)
                        except OSError:
                            pass
                if detach_external:
                    os.makedirs(STATE.managed_docs_dir, exist_ok=True)
                    STATE.src_root = STATE.managed_docs_dir
                    STATE.config.data["src_root"] = STATE.managed_docs_dir
                STATE.config.save()
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json({**res, "src_root": STATE.src_root})

    def _folders_move(self) -> None:
        body = self._body()
        src_project = str(body.get("src_project") or "").strip()
        src_path = str(body.get("src_path") or "").strip()
        dst_project = str(body.get("dst_project") or src_project).strip()
        dst_path = str(body.get("dst_path") or "").strip()
        try:
            with STATE.lock:
                out = build_mod.move_or_rename_folder(
                    STATE.db_path, STATE.src_root,
                    src_project, src_path, dst_project, dst_path,
                )
        except Exception as e:                       # noqa: BLE001
            return self._err(str(e))
        return self._json(out)

    def _browser_register(self) -> None:
        host = (self.client_address[0] if self.client_address else "")
        if host not in ("127.0.0.1", "::1"):
            return self._err("forbidden", 403)
        body = self._body()
        ctl_url = str(body.get("ctl_url") or "").strip()
        token = str(body.get("token") or "").strip()
        if not ctl_url or not token:
            return self._err("missing ctl_url or token")
        if not re.match(r"^http://127\.0\.0\.1:\d{1,5}/?$", ctl_url):
            return self._err("invalid ctl_url", 400)
        browser_mod.register_bridge(ctl_url, token)
        try:
            mode = STATE.config.data.get("browser_download_mode", "sandbox")
            browser_mod.call_bridge({"action": "set_download_mode", "mode": mode}, timeout=2.0)
        except Exception:
            pass
        return self._json({"ok": True})

    def _browser_state(self) -> None:
        if not browser_mod.bridge_ready():
            return self._json({"ok": True, "ready": False, "tabs": [], "downloads": []})
        out = browser_mod.call_bridge({"action": "status"}, timeout=8.0)
        return self._json(out)

    def _browser_action(self) -> None:
        body = self._body()
        out = browser_mod.call_bridge(body, timeout=35.0)
        return self._json(out)

    def _connector_test(self) -> None:
        body = self._body()
        cid = str(body.get("id") or body.get("connector") or "").strip()
        existing = api_mod.find_connector(api_mod.merged_connectors(STATE.config.data), cid)
        if body.get("base_url") or body.get("baseUrl"):
            temp = dict(existing or {})
            temp.update(body)
            if not body.get("api_key") and existing:
                temp["api_key"] = existing.get("api_key") or ""
            if not body.get("api_secret") and existing:
                temp["api_secret"] = existing.get("api_secret") or ""
            norm = api_mod.normalize_connector(temp)
            out = api_mod.execute_api_call(
                {
                    "action": "test",
                    "connector": norm["name"],
                    "path": body.get("path") or "",
                },
                {"load_connectors": lambda: [norm], "timeout_ms": 15000},
            )
            return self._json(out)
        out = api_mod.execute_api_call(
            {"action": "test", "connector": cid, "path": body.get("path") or ""},
            {"cfg": STATE.config, "timeout_ms": 15000},
        )
        return self._json(out)

    def _connector_discover(self) -> None:
        body = self._body()
        url = str(body.get("url") or body.get("base_url") or "").strip()
        if not url:
            return self._err("请填入 OpenAPI/Swagger 文档地址或 API 根地址")
        out = api_mod.discover_openapi(url)
        return self._json(out)

    def _build_cache_report(self) -> dict:
        cp = _cache_paths(STATE.base)
        uploads_st = _paths_usage(cp["uploads"])
        temp_st = _paths_usage(cp["temp_logs"])
        dl_st = _paths_usage(cp["downloads"])
        bcache_st = _paths_usage(cp["browser_cache"])
        bprof_st = _paths_usage(cp["browser_profile"])
        ocr_st = _paths_usage(cp["ocr_cache"])
        db_st = _paths_usage([STATE.db_path, STATE.db_path + "-wal", STATE.db_path + "-shm"])
        sandbox_dl = cp["downloads"][0]
        sys_dl = os.path.join(os.path.expanduser("~"), "Downloads")
        dl_mode = STATE.config.data.get("browser_download_mode", "sandbox")
        return {
            "ok": True,
            "uploads": {**uploads_st, "path": cp["uploads"][0]},
            "temp_logs": {**temp_st, "bytes": uploads_st["bytes"] + temp_st["bytes"], "files": uploads_st["files"] + temp_st["files"]},
            "downloads": {**dl_st, "path": sandbox_dl},
            "browser_cache": {**bcache_st, "profile_bytes": bprof_st["bytes"], "path": cp["browser_profile"][0]},
            "ocr_cache": {**ocr_st, "path": cp["ocr_cache"][0]},
            "database": {**db_st, "path": STATE.db_path},
            "active_download_dir": sys_dl if dl_mode == "system" else sandbox_dl,
            "sandbox_download_dir": sandbox_dl,
            "system_download_dir": sys_dl,
        }

    def _cache_status(self) -> None:
        return self._json(self._build_cache_report())

    def _update_status(self) -> None:
        return self._json({"ok": True, **STATE.updater.status()})

    def _update_check(self) -> None:
        try:
            st = STATE.updater.check()
            return self._json({"ok": True, **st})
        except Exception as e:
            return self._err(str(e))

    def _update_apply(self) -> None:
        try:
            ok, msg, st = STATE.updater.start_apply()
            if not ok:
                return self._json({"ok": False, "error": msg, **st})
            return self._json({"ok": True, "message": msg, **st})
        except Exception as e:
            return self._err(str(e))

    def _update_cancel(self) -> None:
        try:
            st = STATE.updater.cancel()
            return self._json({"ok": True, **st})
        except Exception as e:
            return self._err(str(e))

    def _cache_clear(self) -> None:
        body = self._body()
        target = str(body.get("target") or "temp").strip().lower()
        cp = _cache_paths(STATE.base)
        res = {"freed_bytes": 0, "removed_files": 0}
        if target in ("temp", "uploads", "all_temp"):
            r1 = _clean_paths(cp["uploads"] + cp["temp_logs"])
            res["freed_bytes"] += r1["freed_bytes"]
            res["removed_files"] += r1["removed_files"]
            with ingest_mod._PARSED_CACHE_LOCK:
                ingest_mod._PARSED_CACHE.clear()
        elif target == "downloads":
            r1 = _clean_paths(cp["downloads"])
            res["freed_bytes"] += r1["freed_bytes"]
            res["removed_files"] += r1["removed_files"]
            if browser_mod.bridge_ready():
                try:
                    browser_mod.call_bridge({"action": "clear_cache", "clear_downloads": True}, timeout=3.0)
                except Exception:
                    pass
        elif target == "browser_cache":
            before = _paths_usage(cp["browser_cache"])["bytes"]
            if browser_mod.bridge_ready():
                try:
                    browser_mod.call_bridge({"action": "clear_cache", "clear_cookies": False}, timeout=5.0)
                except Exception:
                    pass
            r1 = _clean_paths(cp["browser_cache"])
            after = _paths_usage(cp["browser_cache"])["bytes"]
            res["freed_bytes"] = max(r1["freed_bytes"], max(0, before - after))
            res["removed_files"] = r1["removed_files"]
        elif target == "browser_cookies":
            if browser_mod.bridge_ready():
                try:
                    browser_mod.call_bridge({"action": "clear_cache", "clear_cookies": True}, timeout=5.0)
                except Exception:
                    pass
            r1 = _clean_paths(cp["browser_cache"])
            res["freed_bytes"] = r1["freed_bytes"]
            res["removed_files"] = r1["removed_files"]
        elif target == "ocr_cache":
            r1 = _clean_paths(cp["ocr_cache"])
            res["freed_bytes"] = r1["freed_bytes"]
            res["removed_files"] = r1["removed_files"]
        else:
            return self._err(f"未知的清理目标: {target}")
        report = self._build_cache_report()
        report.update(res)
        return self._json(report)

    def _cache_open_dir(self) -> None:
        body = self._body()
        kind = str(body.get("kind") or "downloads").strip().lower()
        cp = _cache_paths(STATE.base)
        if kind == "downloads":
            dl_mode = STATE.config.data.get("browser_download_mode", "sandbox")
            target_dir = os.path.join(os.path.expanduser("~"), "Downloads") if dl_mode == "system" else cp["downloads"][0]
        elif kind == "src_root":
            target_dir = STATE.src_root
        elif kind == "data":
            target_dir = os.path.dirname(STATE.db_path)
        elif kind == "ocr_cache":
            target_dir = cp["ocr_cache"][0]
        else:
            target_dir = cp["uploads"][0]
        os.makedirs(target_dir, exist_ok=True)
        try:
            if sys.platform == "win32":
                os.startfile(target_dir)  # noqa: S606
            else:
                import subprocess
                subprocess.Popen(["xdg-open", target_dir])
        except OSError as e:
            return self._err(str(e))
        return self._json({"ok": True, "path": target_dir})

    def _chats_path(self) -> str:
        # 统一存放在 %LOCALAPPDATA%\O2\chats.json，bat/exe 与任意回退端口共用同一份数据
        canonical = os.path.join(user_data_dir(), "chats.json")
        if not os.path.isfile(canonical):
            legacy = os.path.join(os.path.dirname(STATE.db_path), "chats.json")
            if os.path.abspath(legacy) != os.path.abspath(canonical) and os.path.isfile(legacy):
                try:
                    with _CHATS_LOCK:
                        if not os.path.isfile(canonical):
                            tmp = f"{canonical}.mig.{threading.get_ident()}"
                            with open(legacy, "rb") as src, open(tmp, "wb") as dst:
                                dst.write(src.read())
                            os.replace(tmp, canonical)
                except OSError:
                    return legacy
        return canonical

    @staticmethod
    def _normalize_deleted_ids(raw: object) -> dict[str, int]:
        out: dict[str, int] = {}
        if isinstance(raw, dict):
            for k, v in raw.items():
                sid = str(k or "").strip()
                if not sid:
                    continue
                try:
                    ts = int(v or 0)
                except (TypeError, ValueError):
                    ts = 0
                out[sid] = ts
        elif isinstance(raw, list):
            now_ms = int(time.time() * 1000)
            for k in raw:
                sid = str(k or "").strip()
                if sid:
                    out[sid] = now_ms
        if len(out) > _CHATS_MAX_TOMBSTONES:
            keep = sorted(out.items(), key=lambda kv: kv[1], reverse=True)[:_CHATS_MAX_TOMBSTONES]
            out = dict(keep)
        return out

    def _chats_load_locked(self, p: str) -> tuple[list[dict], str, dict[str, int]]:
        global _CHATS_CACHE
        if not os.path.isfile(p):
            return [], "", {}
        try:
            st = os.stat(p)
            if (
                _CHATS_CACHE
                and _CHATS_CACHE[0] == p
                and _CHATS_CACHE[1] == st.st_mtime_ns
                and _CHATS_CACHE[2] == st.st_size
            ):
                return _CHATS_CACHE[3], _CHATS_CACHE[4], _CHATS_CACHE[5]
            with open(p, encoding="utf-8") as f:
                data = json.load(f)
            if isinstance(data, list):
                chats_list, active_id, deleted_ids = data, "", {}
            elif isinstance(data, dict):
                chats_list = data.get("chats") if isinstance(data.get("chats"), list) else []
                active_id = str(data.get("active_id") or "")
                deleted_ids = self._normalize_deleted_ids(data.get("deleted_ids"))
            else:
                chats_list, active_id, deleted_ids = [], "", {}
            _CHATS_CACHE = (p, st.st_mtime_ns, st.st_size, chats_list, active_id, deleted_ids)
            return chats_list, active_id, deleted_ids
        except Exception:
            return [], "", {}

    def _chats_write_locked(
        self,
        p: str,
        chats: list[dict],
        active_id: str,
        deleted_ids: dict[str, int],
    ) -> None:
        global _CHATS_CACHE
        trimmed_deleted = self._normalize_deleted_ids(deleted_ids)
        tmp = f"{p}.tmp.{threading.get_ident()}"
        payload = json.dumps(
            {"chats": chats, "active_id": active_id, "deleted_ids": trimmed_deleted},
            ensure_ascii=False,
            separators=(",", ":"),
        )
        with open(tmp, "w", encoding="utf-8") as f:
            f.write(payload)
        os.replace(tmp, p)
        st_new = os.stat(p)
        _CHATS_CACHE = (p, st_new.st_mtime_ns, st_new.st_size, chats, active_id, trimmed_deleted)

    def _chats_get(self) -> None:
        p = self._chats_path()
        if not os.path.isfile(p):
            return self._json({"ok": True, "chats": [], "active_id": "", "deleted_ids": []})
        with _CHATS_LOCK:
            chats_list, active_id, deleted_ids = self._chats_load_locked(p)
            if deleted_ids:
                chats_list = [c for c in chats_list if isinstance(c, dict) and str(c.get("id") or "") not in deleted_ids]
        return self._json({
            "ok": True,
            "chats": chats_list,
            "active_id": active_id,
            "deleted_ids": list(deleted_ids.keys()),
        })

    def _chats_delete(self) -> None:
        body = self._body()
        raw_ids = body.get("ids")
        active_id = str(body.get("active_id") or "")
        if not isinstance(raw_ids, list):
            return self._err("invalid ids")
        drop = {str(x).strip() for x in raw_ids if str(x or "").strip()}
        if not drop:
            return self._json({"ok": True, "deleted": [], "count": 0})
        p = self._chats_path()
        now_ms = int(time.time() * 1000)
        try:
            with _CHATS_LOCK:
                existing_list, cur_active, deleted_ids = self._chats_load_locked(p)
                kept = [c for c in existing_list if isinstance(c, dict) and str(c.get("id") or "") not in drop]
                next_deleted = dict(deleted_ids)
                for cid in drop:
                    next_deleted[cid] = now_ms
                next_active = active_id if "active_id" in body else cur_active
                if next_active in drop:
                    next_active = str(kept[0].get("id") or "") if kept else ""
                self._chats_write_locked(p, kept, next_active, next_deleted)
            return self._json({
                "ok": True,
                "deleted": sorted(drop),
                "count": len(kept),
                "active_id": next_active,
            })
        except Exception as e:
            return self._err(str(e))

    def _chats_save(self) -> None:
        body = self._body(max_bytes=64 * 1024 * 1024)
        incoming = body.get("chats")
        replace_all = bool(body.get("replace"))
        active_id = str(body.get("active_id") or "")
        raw_restore = body.get("restore_ids")
        restore_ids = (
            {str(x).strip() for x in raw_restore if str(x or "").strip()}
            if isinstance(raw_restore, list)
            else set()
        )
        if not isinstance(incoming, list):
            return self._err("invalid chats")
        p = self._chats_path()
        now_ms = int(time.time() * 1000)
        try:
            with _CHATS_LOCK:
                existing_list, _cur_active, deleted_ids = self._chats_load_locked(p)
                next_deleted = dict(deleted_ids)
                for rid in restore_ids:
                    next_deleted.pop(rid, None)
                if replace_all:
                    incoming_ids = {
                        str(c["id"]) for c in incoming if isinstance(c, dict) and c.get("id")
                    }
                    for c in existing_list:
                        if isinstance(c, dict) and c.get("id"):
                            cid = str(c["id"])
                            if cid not in incoming_ids:
                                next_deleted[cid] = now_ms
                    merged = [
                        c for c in incoming
                        if isinstance(c, dict) and c.get("id")
                    ][:_CHATS_MAX_COUNT]
                else:
                    by_id: dict[str, dict] = {}
                    for c in existing_list:
                        if isinstance(c, dict) and c.get("id"):
                            cid = str(c["id"])
                            if cid not in next_deleted:
                                by_id[cid] = c
                    for c in incoming:
                        if not isinstance(c, dict) or not c.get("id"):
                            continue
                        cid = str(c["id"])
                        if cid in next_deleted and cid not in restore_ids:
                            continue
                        prev = by_id.get(cid)
                        if not prev:
                            by_id[cid] = c
                        else:
                            # 保留消息更完整或更新时间更新的版本
                            prev_msgs = prev.get("messages") or []
                            new_msgs = c.get("messages") or []
                            if len(new_msgs) >= len(prev_msgs) or int(c.get("updatedAt") or 0) >= int(prev.get("updatedAt") or 0):
                                by_id[cid] = c
                    merged = sorted(
                        by_id.values(),
                        key=lambda x: int(x.get("activeAt") or x.get("updatedAt") or x.get("createdAt") or 0),
                        reverse=True,
                    )[:_CHATS_MAX_COUNT]
                self._chats_write_locked(p, merged, active_id, next_deleted)
            return self._json({"ok": True, "count": len(merged)})
        except Exception as e:
            return self._err(str(e))

    def _news_status(self) -> None:
        return self._json({"ok": True, **STATE.news.status()})

    def _news_feeds(self) -> None:
        return self._json({
            "ok": True,
            "feeds": STATE.news.store.list_feeds(),
            "presets": news_mod.PRESET_FEEDS,
            "default_glossary": news_mod.DEFAULT_GLOSSARY,
        })

    def _news_export_opml(self) -> None:
        xml = STATE.news.store.export_opml().encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/xml; charset=utf-8")
        self.send_header("Content-Disposition", 'attachment; filename="o2-news-feeds.opml"')
        self.send_header("Content-Length", str(len(xml)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(xml)

    def _news_feed_save(self) -> None:
        body = self._body()
        try:
            feed = STATE.news.store.save_feed(body)
            return self._json({"ok": True, "feed": feed})
        except Exception as e:
            return self._err(str(e))

    def _news_feed_delete(self) -> None:
        body = self._body()
        fid = str(body.get("id") or "").strip()
        if not fid:
            return self._err("缺少源 id")
        removed = STATE.news.store.delete_feed(fid, delete_items=bool(body.get("delete_items")))
        return self._json({"ok": True, "removed": removed})

    def _news_import_presets(self) -> None:
        body = self._body()
        langs = body.get("langs") if isinstance(body.get("langs"), list) else None
        res = STATE.news.store.import_presets(langs=langs)
        return self._json({"ok": True, **res, "feeds": STATE.news.store.list_feeds()})

    def _news_import_opml(self) -> None:
        body = self._body()
        xml_text = str(body.get("xml") or "").strip()
        if not xml_text:
            return self._err("OPML 内容为空")
        try:
            res = STATE.news.store.import_opml(xml_text)
            return self._json({"ok": True, **res, "feeds": STATE.news.store.list_feeds()})
        except Exception as e:
            return self._err(f"OPML 解析失败: {e}")

    def _news_items(self, qs: dict) -> None:
        lang = (qs.get("lang") or [""])[0]
        category = (qs.get("category") or [""])[0]
        feed_id = (qs.get("feed_id") or [""])[0]
        q_str = (qs.get("q") or [""])[0]
        starred = (qs.get("starred") or ["0"])[0] in ("1", "true", "yes")
        unread_only = (qs.get("unread") or ["0"])[0] in ("1", "true", "yes")
        sentiment = (qs.get("sentiment") or [""])[0]
        entity = (qs.get("entity") or [""])[0]
        try:
            hours = int((qs.get("hours") or ["0"])[0] or 0)
        except ValueError:
            hours = 0
        try:
            min_impact = int((qs.get("min_impact") or ["0"])[0] or 0)
        except ValueError:
            min_impact = 0
        try:
            limit = int((qs.get("limit") or ["40"])[0] or 40)
        except ValueError:
            limit = 40
        try:
            offset = int((qs.get("offset") or ["0"])[0] or 0)
        except ValueError:
            offset = 0
        include_dups = (qs.get("include_dups") or ["0"])[0] in ("1", "true", "yes")
        res = STATE.news.query_items_fast(
            lang=lang,
            category=category,
            feed_id=feed_id,
            q=q_str,
            starred=starred,
            unread_only=unread_only,
            sentiment=sentiment,
            min_impact=min_impact,
            hours=hours,
            entity=entity,
            canonical_only=not include_dups,
            limit=limit,
            offset=offset,
        )
        return self._json({"ok": True, **res})

    def _news_item_detail(self, raw_id: str) -> None:
        try:
            iid = int(raw_id)
        except ValueError:
            return self._err("无效新闻 ID")
        item = STATE.news.store.get_item(iid)
        if not item:
            return self._err("未找到该新闻", 404)
        STATE.news.store.mark_read(iid)
        return self._json({"ok": True, "item": item})

    def _news_fetch(self) -> None:
        body = self._body()
        fid = str(body.get("feed_id") or "").strip()
        res = STATE.news.fetch_all(feed_id=fid)
        if res.get("ok") and not res.get("busy"):
            STATE.news.wake()
        return self._json({"ok": True, **res})

    def _news_translate_pending(self) -> None:
        body = self._body()
        try:
            limit = int(body.get("limit") or 24)
        except (TypeError, ValueError):
            limit = 24
        res = STATE.news.translate_pending(limit=max(1, min(80, limit)))
        return self._json(res)

    def _news_translate_one(self) -> None:
        body = self._body()
        try:
            iid = int(body.get("id") or 0)
        except (TypeError, ValueError):
            return self._err("无效新闻 ID")
        fetch_full = bool(body.get("fetch_full"))
        target_lang = str(body.get("lang") or "").strip()
        try:
            res = STATE.news.translate_item_full(iid, fetch_full=fetch_full, target_lang=target_lang)
            return self._json(res)
        except Exception as e:
            return self._err(str(e))

    def _news_star(self) -> None:
        body = self._body()
        try:
            iid = int(body.get("id") or 0)
        except (TypeError, ValueError):
            return self._err("无效新闻 ID")
        starred = body.get("starred")
        val = STATE.news.store.toggle_star(iid, None if starred is None else bool(starred))
        return self._json({"ok": True, "id": iid, "starred": val})

    def _news_search(self, qs: dict) -> None:
        q_str = (qs.get("q") or [""])[0]
        lang = (qs.get("lang") or [""])[0]
        category = (qs.get("category") or [""])[0]
        try:
            hours = int((qs.get("hours") or ["0"])[0] or 0)
        except ValueError:
            hours = 0
        try:
            limit = int((qs.get("limit") or ["24"])[0] or 24)
        except ValueError:
            limit = 24
        res = STATE.news.semantic_search(q_str, limit=limit, lang=lang, category=category, hours=hours)
        return self._json(res)

    def _news_entities(self, qs: dict) -> None:
        etype = (qs.get("type") or [""])[0]
        q_str = (qs.get("q") or [""])[0]
        try:
            hours = int((qs.get("hours") or ["168"])[0] or 168)
        except ValueError:
            hours = 168
        try:
            limit = int((qs.get("limit") or ["40"])[0] or 40)
        except ValueError:
            limit = 40
        items = STATE.news.store.list_entities(hours=hours, entity_type=etype, q=q_str, limit=limit)
        return self._json({"ok": True, "entities": items})

    def _news_entity_profile(self, qs: dict) -> None:
        name = (qs.get("name") or qs.get("id") or [""])[0]
        try:
            hours = int((qs.get("hours") or ["168"])[0] or 168)
        except ValueError:
            hours = 168
        prof = STATE.news.store.entity_profile(name, hours=hours)
        if not prof:
            return self._err("未找到该实体", 404)
        return self._json({"ok": True, "profile": prof})

    def _news_entity_graph(self, qs: dict) -> None:
        try:
            hours = int((qs.get("hours") or ["168"])[0] or 168)
        except ValueError:
            hours = 168
        try:
            limit = int((qs.get("limit") or ["36"])[0] or 36)
        except ValueError:
            limit = 36
        return self._json({"ok": True, **STATE.news.store.entity_graph(hours=hours, max_nodes=limit)})

    def _news_embed(self) -> None:
        body = self._body()
        try:
            limit = int(body.get("limit") or 256)
        except (TypeError, ValueError):
            limit = 256
        return self._json(STATE.news.embed_pending(limit=limit))

    def _news_reindex(self) -> None:
        try:
            return self._json(STATE.news.rebuild_and_dedup_all())
        except Exception as e:
            return self._err(str(e))

    def _news_mark_all_read(self) -> None:
        n = STATE.news.store.mark_all_read()
        return self._json({"ok": True, "marked": n})

    def _news_brief(self) -> None:
        body = self._body()
        try:
            hours = int(body.get("hours") or 24)
        except (TypeError, ValueError):
            hours = 24
        force = bool(body.get("force"))
        dash_widgets = body.get("dashboard_widgets") if isinstance(body.get("dashboard_widgets"), list) else None
        ws_name = str(body.get("workspace_name") or "").strip()
        brief_lang = str(body.get("lang") or "").strip()
        try:
            return self._json(
                STATE.news.generate_brief(
                    hours=hours,
                    force=force,
                    market_mgr=STATE.market,
                    dashboard_widgets=dash_widgets,
                    workspace_name=ws_name,
                    lang=brief_lang,
                )
            )
        except Exception as e:
            return self._err(str(e))

    def _dashboard_layout_get(self) -> None:
        saved = STATE.config.data.get("dashboard_layout")
        default_layout = news_mod.DEFAULT_DASHBOARD_LAYOUT
        layout, changed = news_mod.migrate_dashboard_layout(saved)
        if changed and isinstance(saved, dict):
            STATE.config.data["dashboard_layout"] = layout
            STATE.config.save()
        return self._json({"ok": True, "layout": layout, "default": default_layout})

    def _dashboard_layout_save(self) -> None:
        body = self._body()
        if body.get("reset"):
            STATE.config.data["dashboard_layout"] = None
            STATE.config.save()
            return self._json({"ok": True, "layout": news_mod.DEFAULT_DASHBOARD_LAYOUT})
        layout = body.get("layout")
        if not isinstance(layout, dict) or not isinstance(layout.get("workspaces"), list):
            return self._err("无效的看板布局")
        STATE.config.data["dashboard_layout"] = layout
        STATE.config.save()
        return self._json({"ok": True, "layout": layout})

    def _market_layout_get(self) -> None:
        saved = STATE.config.data.get("market_layout")
        default_layout = market_mod.DEFAULT_MARKET_LAYOUT
        layout, changed = market_mod.migrate_market_layout(saved)
        if changed and isinstance(saved, dict):
            STATE.config.data["market_layout"] = layout
            STATE.config.save()
        return self._json({"ok": True, "layout": layout, "default": default_layout})

    def _market_layout_save(self) -> None:
        body = self._body()
        if body.get("reset"):
            STATE.config.data["market_layout"] = None
            STATE.config.save()
            return self._json({"ok": True, "layout": market_mod.DEFAULT_MARKET_LAYOUT})
        layout = body.get("layout")
        if not isinstance(layout, dict) or not isinstance(layout.get("workspaces"), list):
            return self._err("无效的行情布局")
        STATE.config.data["market_layout"] = layout
        STATE.config.save()
        return self._json({"ok": True, "layout": layout})

    def _market_overview(self, qs: dict) -> None:
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        try:
            return self._json(
                STATE.bus.swr.fetch(
                    "overview",
                    60,
                    lambda: STATE.market.overview(force=True),
                    force=force,
                    on_refreshed=lambda ov: STATE.bus.publish("quotes", ov) if isinstance(ov, dict) and ov.get("ok") else None,
                )
            )
        except Exception as e:
            return self._err(str(e))

    def _market_kline(self, qs: dict) -> None:
        secid = (qs.get("secid") or [""])[0]
        interval = (qs.get("interval") or ["1d"])[0]
        adj = (qs.get("adj") or ["qfq"])[0]
        name = (qs.get("name") or [""])[0]
        before = (qs.get("before") or [""])[0].strip()
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        include_news = (qs.get("include_news") or ["1"])[0] not in ("0", "false", "no")
        try:
            limit = int((qs.get("limit") or ["160"])[0] or 160)
        except ValueError:
            limit = 160
        try:
            return self._json(
                STATE.market.kline(
                    secid,
                    interval=interval,
                    limit=limit,
                    name=name,
                    force=force,
                    include_news=include_news,
                    adj=adj,
                    before=before,
                )
            )
        except Exception as e:
            return self._err(str(e))

    def _market_sectors(self, qs: dict) -> None:
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        region = (qs.get("region") or ["cn"])[0].strip().lower()
        try:
            limit = int((qs.get("limit") or ["36"])[0] or 36)
        except ValueError:
            limit = 36
        try:
            return self._json(STATE.terminal_modules.global_sectors(region=region, limit=limit, force=force))
        except Exception as e:
            return self._err(str(e))

    def _market_calendar(self, qs: dict) -> None:
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        try:
            return self._json(
                STATE.bus.swr.fetch(
                    "global_econ_calendar_v1",
                    300,
                    lambda: STATE.terminal_modules.economic_calendar(force=True),
                    force=force,
                    on_refreshed=lambda c: STATE.bus.publish("calendar", c) if isinstance(c, dict) and c.get("ok") else None,
                )
            )
        except Exception as e:
            return self._err(str(e))

    def _market_regime(self, qs: dict) -> None:
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        try:
            return self._json(
                STATE.bus.swr.fetch(
                    "global_vol_credit_regime_v1",
                    120,
                    lambda: STATE.terminal_modules.vol_credit_regime(force=True),
                    force=force,
                    on_refreshed=lambda r: STATE.bus.publish("regime", r) if isinstance(r, dict) and r.get("ok") else None,
                )
            )
        except Exception as e:
            return self._err(str(e))

    def _market_fundamentals(self, qs: dict) -> None:
        secid = (qs.get("secid") or qs.get("symbol") or [""])[0].strip()
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        if not secid:
            return self._err("缺少 secid")
        try:
            return self._json(
                STATE.bus.swr.fetch(
                    f"sec_fund_snap:{secid}",
                    900,
                    lambda: STATE.terminal_modules.security_fundamentals(secid, force=True),
                    force=force,
                )
            )
        except Exception as e:
            return self._err(str(e))

    def _portfolio_get(self, qs: dict) -> None:
        base = (qs.get("base") or ["USD"])[0].strip().upper()
        try:
            return self._json(STATE.terminal_modules.portfolio_list(base_currency=base))
        except Exception as e:
            return self._err(str(e))

    def _portfolio_post(self) -> None:
        body = self._body()
        action = str(body.get("action") or "upsert").strip().lower()
        base = str(body.get("base") or "USD").strip().upper()
        try:
            if action == "delete":
                STATE.terminal_modules.portfolio_delete(str(body.get("id") or ""))
            else:
                res = STATE.terminal_modules.portfolio_upsert(body)
                if not res.get("ok"):
                    return self._err(str(res.get("error") or "保存失败"))
            return self._json(STATE.terminal_modules.portfolio_list(base_currency=base))
        except Exception as e:
            return self._err(str(e))

    def _terminal_stream(self) -> None:
        import queue as _q
        disconnected = threading.Event()
        emit, finish = self._sse_begin(on_disconnect=disconnected.set)
        cid, sub_q = STATE.bus.subscribe()
        try:
            emit({"topic": "hello", "ts": int(time.time()), "data": STATE.bus.status_snapshot()})
            while not disconnected.is_set():
                try:
                    ev = sub_q.get(timeout=20.0)
                    emit(ev)
                except _q.Empty:
                    emit({"topic": "ping", "ts": int(time.time()), "data": STATE.bus.status_snapshot().get("session")})
        except Exception:
            pass
        finally:
            STATE.bus.unsubscribe(cid)
            finish()

    def _market_movers(self, qs: dict) -> None:
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        try:
            limit = int((qs.get("limit") or ["15"])[0] or 15)
        except ValueError:
            limit = 15
        try:
            return self._json(STATE.market.movers(limit=limit, force=force))
        except Exception as e:
            return self._err(str(e))

    def _market_macro(self, qs: dict) -> None:
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        try:
            return self._json(STATE.market.macro(force=force))
        except Exception as e:
            return self._err(str(e))

    def _market_geopolitics(self, qs: dict) -> None:
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        try:
            return self._json(STATE.market.geopolitics(force=force))
        except Exception as e:
            return self._err(str(e))

    def _market_search(self, qs: dict) -> None:
        q_str = (qs.get("q") or [""])[0]
        try:
            return self._json(STATE.market.search_symbols(q_str))
        except Exception as e:
            return self._err(str(e))

    def _market_watchlist_get(self) -> None:
        return self._json({"ok": True, "items": STATE.market.store.list_watchlist()})

    def _spawn_watchlist_quote_enrich(self, secid: str, symbol: str, name: str) -> None:
        """Non-blocking background single-symbol quote lookup so starring a stock never stalls."""
        def _run() -> None:
            try:
                from data_hub.symbols import canonicalize
                mode = str(STATE.config.data.get("market_source_mode") or "auto").strip().lower()
                STATE.market.hub_mgr.set_proxy(STATE.market.resolve_proxy())
                quotes = STATE.market.hub_mgr.fetch_realtime_quotes([secid], mode=mode)
                csym, _m, _ac = canonicalize(secid)
                uq = quotes.get(csym) or quotes.get(secid)
                if uq is None or uq.price is None:
                    return
                spark = list(uq.spark) if uq.spark else (
                    [uq.prev_close, uq.price] if (uq.prev_close and uq.price is not None) else []
                )
                qobj = {
                    "secid": secid,
                    "symbol": symbol or uq.symbol or secid,
                    "name": name or uq.name or symbol or secid,
                    "price": uq.price,
                    "chg": uq.chg,
                    "pct": uq.pct,
                    "spark": spark,
                }
                cached = STATE.market.store.cache_get("overview", allow_stale=True)
                if isinstance(cached, dict):
                    qmap = dict(cached.get("_qmap") or {})
                    qmap[secid] = qobj
                    updated = dict(cached)
                    updated["_qmap"] = qmap
                    STATE.market.store.cache_set("overview", updated, ttl=25)
                STATE.bus.publish("watchlist_quote", {"ok": True, "secid": secid, "quote": qobj})
            except Exception:
                pass

        threading.Thread(target=_run, daemon=True, name="o2-wl-quote").start()

    def _market_watchlist_post(self) -> None:
        body = self._body()
        act = str(body.get("action") or "add").strip().lower()
        secid = str(body.get("secid") or "").strip()
        try:
            if act == "remove":
                items = STATE.market.store.remove_watchlist(secid)
                return self._json({"ok": True, "items": items})
            if act == "pin":
                items = STATE.market.store.pin_watchlist(secid)
                return self._json({"ok": True, "items": items})
            sym = str(body.get("symbol") or secid)
            nm = str(body.get("name") or secid)
            items = STATE.market.store.add_watchlist(
                secid,
                sym,
                nm,
                str(body.get("market_group") or "custom"),
            )
            quote = None
            try:
                cached = STATE.market.store.cache_get("overview", allow_stale=True)
                qmap = (cached or {}).get("_qmap") if isinstance(cached, dict) else None
                if isinstance(qmap, dict) and secid in qmap:
                    quote = qmap[secid]
            except Exception:
                quote = None
            if quote is None and secid:
                self._spawn_watchlist_quote_enrich(secid, sym, nm)
            return self._json({"ok": True, "items": items, "quote": quote})
        except Exception as e:
            return self._err(str(e))

    def _market_news_feedback(self) -> None:
        body = self._body()
        secid = str(body.get("secid") or "").strip()
        verdict = str(body.get("verdict") or "irrelevant").strip().lower()
        try:
            item_id = int(body.get("item_id") or body.get("news_id") or 0)
        except (TypeError, ValueError):
            item_id = 0
        if not secid or item_id <= 0:
            return self._err("secid 与 item_id 不能为空")
        try:
            res = STATE.market.news_feedback(secid, item_id, verdict)
            return self._json(res)
        except Exception as e:
            return self._err(str(e))

    def _market_news_wire(self) -> None:
        body = self._body()
        secid = str(body.get("secid") or "").strip()
        name = str(body.get("name") or "").strip()
        force = bool(body.get("force", True))
        if not secid:
            return self._err("secid 不能为空")
        try:
            res = STATE.market.refresh_symbol_wire(secid, name=name, force=force)
            return self._json(res)
        except Exception as e:
            return self._err(str(e))

    def _chart_state_get(self, qs: dict) -> None:
        target = (qs.get("target") or ["active"])[0]
        include_all = (qs.get("all") or ["0"])[0] in ("1", "true", "yes")
        try:
            return self._json(chart_bridge_mod.BRIDGE.snapshot(target=target, include_all=include_all))
        except Exception as e:
            return self._err(str(e))

    def _market_active_symbol_post(self) -> None:
        body = self._body()
        secid = str(body.get("secid") or "").strip()
        symbol = str(body.get("symbol") or secid).strip()
        try:
            STATE.bus.set_active_chart_symbol(secid, symbol)
            return self._json({"ok": True, "secid": secid, "symbol": symbol})
        except Exception as e:
            return self._err(str(e))

    def _chart_state_post(self) -> None:
        body = self._body()
        try:
            inst_id = str(body.get("instance_id") or "main")
            st_obj = body.get("state") if isinstance(body.get("state"), dict) else {}
            res = chart_bridge_mod.BRIDGE.update_state(
                inst_id,
                st_obj,
                active=bool(body.get("active")),
            )
            if inst_id == "main" and st_obj.get("secid"):
                try:
                    STATE.bus.set_active_chart_symbol(str(st_obj.get("secid") or ""), str(st_obj.get("symbol") or ""))
                except Exception:
                    pass
            return self._json(res)
        except Exception as e:
            return self._err(str(e))

    def _chart_commands_get(self) -> None:
        try:
            cmds = chart_bridge_mod.BRIDGE.poll_commands()
            return self._json({"ok": True, "commands": cmds})
        except Exception as e:
            return self._err(str(e))

    def _chart_command_result_post(self) -> None:
        body = self._body()
        try:
            res = chart_bridge_mod.BRIDGE.post_result(
                str(body.get("id") or ""),
                bool(body.get("ok")),
                body.get("result"),
                str(body.get("error") or ""),
            )
            return self._json(res)
        except Exception as e:
            return self._err(str(e))

    def _chart_command_post(self) -> None:
        body = self._body()
        try:
            action = str(body.get("action") or "get_state")
            args = body.get("args") if isinstance(body.get("args"), dict) else {}
            target = str(body.get("target") or "active")
            timeout = float(body.get("timeout") or 6.0)
            res = chart_bridge_mod.BRIDGE.request(action, args, target=target, timeout=timeout)
            return self._json(res)
        except Exception as e:
            return self._err(str(e))

    def _market_drawings_get(self, qs: dict) -> None:
        secid = (qs.get("secid") or [""])[0].strip()
        interval = (qs.get("interval") or ["1d"])[0].strip() or "1d"
        if not secid:
            return self._json({"ok": True, "secid": "", "interval": interval, "drawings": []})
        try:
            items = STATE.market.store.get_drawings(secid, interval=interval)
            return self._json({"ok": True, "secid": secid, "interval": interval, "scope": "symbol", "drawings": items})
        except Exception as e:
            return self._err(str(e))

    def _market_drawings_post(self) -> None:
        body = self._body()
        secid = str(body.get("secid") or "").strip()
        interval = str(body.get("interval") or "1d").strip() or "1d"
        act = str(body.get("action") or "save").strip().lower()
        if not secid:
            return self._err("缺少 secid")
        try:
            if act == "clear":
                owner = str(body.get("owner") or "").strip()
                items = STATE.market.store.clear_drawings(secid, interval=interval, owner=owner)
            else:
                drawings = body.get("drawings")
                if not isinstance(drawings, list):
                    return self._err("drawings 必须是数组")
                items = STATE.market.store.save_drawings(secid, drawings, interval=interval)
            return self._json({"ok": True, "secid": secid, "interval": interval, "scope": "symbol", "drawings": items})
        except Exception as e:
            return self._err(str(e))

    def _chart_prefs_path(self) -> str:
        return os.path.join(user_data_dir(), "chart_prefs.json")

    def _market_chart_prefs_get(self) -> None:
        p = self._chart_prefs_path()
        try:
            with _CHART_PREFS_LOCK:
                if not os.path.isfile(p):
                    return self._json({"ok": True, "prefs": None})
                with open(p, encoding="utf-8") as f:
                    data = json.load(f)
            if not isinstance(data, dict):
                return self._json({"ok": True, "prefs": None})
            return self._json({"ok": True, "prefs": data})
        except Exception:
            return self._json({"ok": True, "prefs": None})

    def _market_chart_prefs_post(self) -> None:
        body = self._body()
        prefs = body.get("prefs") if isinstance(body.get("prefs"), dict) else (body if isinstance(body, dict) else None)
        if not isinstance(prefs, dict):
            return self._err("prefs 必须是对象")
        try:
            payload = json.dumps(prefs, ensure_ascii=False, separators=(",", ":"))
            if len(payload.encode("utf-8")) > 2 * 1024 * 1024:
                return self._err("chart_prefs 体积超出上限")
            p = self._chart_prefs_path()
            with _CHART_PREFS_LOCK:
                tmp = f"{p}.tmp.{threading.get_ident()}"
                with open(tmp, "w", encoding="utf-8") as f:
                    f.write(payload)
                os.replace(tmp, p)
            return self._json({"ok": True, "updatedAt": prefs.get("updatedAt") or int(time.time() * 1000)})
        except Exception as e:
            return self._err(str(e))

    def _market_test_proxy(self) -> None:
        body = self._body()
        proxy_override = body.get("proxy")
        try:
            return self._json(STATE.market.test_proxy(proxy_override))
        except Exception as e:
            return self._err(str(e))

    def _market_quant(self, qs: dict) -> None:
        act = (qs.get("action") or ["barcode"])[0]
        try:
            return self._json(STATE.market.quant_analytics(act, qs))
        except Exception as e:
            return self._err(str(e))

    def _quant_status(self, qs: dict) -> None:
        force = (qs.get("force") or ["0"])[0] in ("1", "true", "yes")
        try:
            return self._json(STATE.quant.status(force=force))
        except Exception as e:
            return self._err(str(e))

    def _quant_factors(self) -> None:
        try:
            return self._json(STATE.quant.factor_catalog())
        except Exception as e:
            return self._err(str(e))

    def _quant_jobs(self, qs: dict) -> None:
        jtype = (qs.get("type") or [""])[0].strip()
        try:
            lim = int((qs.get("limit") or ["40"])[0] or 40)
        except ValueError:
            lim = 40
        try:
            return self._json({"ok": True, "items": STATE.quant.list_jobs(job_type=jtype, limit=lim)})
        except Exception as e:
            return self._err(str(e))

    def _quant_job_detail(self, job_id: str) -> None:
        try:
            job = STATE.quant.get_job(job_id.strip())
            if not job:
                return self._err("未找到该回测/因子任务", 404)
            return self._json({"ok": True, "job": job})
        except Exception as e:
            return self._err(str(e))

    def _quant_sync(self) -> None:
        body = self._body()
        scopes = body.get("scopes")
        if isinstance(scopes, list) and scopes:
            sc_lbl = "+".join(str(x) for x in scopes[:4]) + ("…" if len(scopes) > 4 else "")
        else:
            sc_lbl = str(body.get("scope") or "standard").strip()
        rng_lbl = (
            f"{body.get('start_date')}~{body.get('end_date') or '今'}"
            if body.get("start_date")
            else f"{body.get('years') or 10}年"
        )
        title = str(body.get("title") or f"数据同步 · {sc_lbl} · {rng_lbl}")
        try:
            return self._json(STATE.quant.submit_job("sync_data", title, "Parquet + DuckDB", body))
        except Exception as e:
            return self._err(str(e))

    def _quant_sync_incremental(self) -> None:
        body = self._body()
        try:
            return self._json(STATE.quant.trigger_incremental_sync(body))
        except Exception as e:
            return self._err(str(e))

    def _quant_auto_sync_get(self) -> None:
        try:
            return self._json(STATE.quant.get_auto_sync_config())
        except Exception as e:
            return self._err(str(e))

    def _quant_auto_sync_post(self) -> None:
        body = self._body()
        try:
            return self._json(STATE.quant.update_auto_sync_config(body))
        except Exception as e:
            return self._err(str(e))

    def _quant_sync_stop(self) -> None:
        body = self._body()
        jid = str(body.get("job_id") or "").strip()
        try:
            return self._json(STATE.quant.stop_sync(jid))
        except Exception as e:
            return self._err(str(e))

    def _quant_sync_active(self) -> None:
        try:
            return self._json({
                "ok": True,
                "job": STATE.quant.get_active_sync(),
                "resumable": STATE.quant._get_resumable_sync(),
            })
        except Exception as e:
            return self._err(str(e))

    def _quant_factor_eval(self) -> None:
        body = self._body()
        fid = str(body.get("factor_id") or "wq_alpha006").strip()
        cexpr = str(body.get("custom_expr") or "").strip()
        uni = str(body.get("universe") or "hs300").strip()
        title = str(body.get("title") or f"因子检验 · {cexpr[:28] if cexpr else fid} · {uni}")
        try:
            return self._json(STATE.quant.submit_job("factor_eval", title, "Alphalens", body))
        except Exception as e:
            return self._err(str(e))

    def _quant_backtest(self) -> None:
        body = self._body()
        engine = str(body.get("engine") or "vectorbt").strip().lower()
        strat = str(body.get("strategy") or "dual_ma").strip()
        target = str(body.get("symbol") or body.get("universe") or "hs300").strip()
        strat_names = {
            "dual_ma": "双均线",
            "macd_trend": "MACD趋势",
            "rsi_boll_reversion": "RSI布林",
            "turtle_breakout": "海龟突破",
            "etf_momentum_rotation": "动量轮动",
            "factor_timing": "因子择时",
            "custom_code": "自定义策略",
            "qlib_multifactor": "多因子选股",
        }
        s_lbl = strat_names.get(strat, strat)
        title = str(body.get("title") or f"{s_lbl} · {target}")
        try:
            return self._json(STATE.quant.submit_job("backtest", title, engine, body))
        except Exception as e:
            return self._err(str(e))

    def _quant_job_delete(self) -> None:
        body = self._body()
        jid = str(body.get("id") or "").strip()
        if not jid:
            return self._err("缺少任务 id")
        try:
            ok = STATE.quant.delete_job(jid)
            return self._json({"ok": True, "deleted": ok})
        except Exception as e:
            return self._err(str(e))

    def _quant_leaderboard(self, qs: dict) -> None:
        uni = (qs.get("universe") or ["hs300"])[0].strip()
        try:
            return self._json(STATE.quant.get_leaderboard(uni))
        except Exception as e:
            return self._err(str(e))

    def _quant_symbols(self) -> None:
        try:
            return self._json(STATE.quant.store_symbols())
        except Exception as e:
            return self._err(str(e))

    def _quant_bars(self, qs: dict) -> None:
        sym = (qs.get("symbol") or [""])[0].strip()
        s_dt = (qs.get("start") or [""])[0].strip()
        e_dt = (qs.get("end") or [""])[0].strip()
        iv = (qs.get("interval") or ["1d"])[0].strip() or "1d"
        adj = (qs.get("adj") or ["qfq"])[0].strip() or "qfq"
        try:
            return self._json(STATE.quant.symbol_bars(sym, s_dt, e_dt, interval=iv, adj=adj))
        except Exception as e:
            return self._err(str(e))

    def _data_hub_health(self) -> None:
        try:
            return self._json(STATE.market.data_hub_health())
        except Exception as e:
            return self._err(str(e))

    def _data_hub_schemas(self) -> None:
        try:
            from data_hub import HUB_BINDING_SCHEMAS
            return self._json({"ok": True, "schemas": HUB_BINDING_SCHEMAS})
        except Exception as e:
            return self._err(str(e))

    def _data_hub_context(self, qs: dict) -> None:
        sym = (qs.get("symbol") or qs.get("secid") or [""])[0].strip()
        if not sym:
            return self._err("缺少 symbol")
        inc_5m = (qs.get("include_5m") or ["1"])[0] not in ("0", "false", "no")
        inc_news = (qs.get("include_news") or ["1"])[0] not in ("0", "false", "no")
        try:
            return self._json(STATE.market.stock_context(sym, include_5m=inc_5m, include_news=inc_news))
        except Exception as e:
            return self._err(str(e))

    def _data_hub_fundamentals(self, qs: dict) -> None:
        sym = (qs.get("symbol") or qs.get("secid") or [""])[0].strip()
        if not sym:
            return self._err("缺少 symbol")
        try:
            lim = int((qs.get("limit") or ["12"])[0] or 12)
        except ValueError:
            lim = 12
        try:
            return self._json(STATE.market.fundamentals(sym, limit=lim))
        except Exception as e:
            return self._err(str(e))

    def _data_hub_moneyflow(self, qs: dict) -> None:
        sym = (qs.get("symbol") or qs.get("secid") or [""])[0].strip()
        if not sym:
            return self._err("缺少 symbol")
        try:
            lim = int((qs.get("limit") or ["30"])[0] or 30)
        except ValueError:
            lim = 30
        try:
            return self._json(STATE.market.moneyflow(sym, limit=lim))
        except Exception as e:
            return self._err(str(e))

    def _data_hub_announcements(self, qs: dict) -> None:
        sym = (qs.get("symbol") or qs.get("secid") or [""])[0].strip()
        if not sym:
            return self._err("缺少 symbol")
        try:
            lim = int((qs.get("limit") or ["15"])[0] or 15)
        except ValueError:
            lim = 15
        try:
            return self._json(STATE.market.announcements(sym, limit=lim))
        except Exception as e:
            return self._err(str(e))

    def _data_hub_quality(self) -> None:
        try:
            return self._json(STATE.quant.quality_check())
        except Exception as e:
            return self._err(str(e))

    def _data_hub_reset_breakers(self) -> None:
        body = self._body()
        prov = str(body.get("provider") or "").strip() if isinstance(body, dict) else ""
        try:
            return self._json(STATE.market.reset_hub_breakers(provider=prov))
        except Exception as e:
            return self._err(str(e))

    def _quant_sweep(self) -> None:
        body = self._body()
        strat = str(body.get("strategy") or "dual_ma").strip()
        tgt = str(body.get("symbol") or body.get("universe") or "").strip()
        title = f"参数扫描 · {strat} · {tgt}"
        try:
            return self._json(STATE.quant.submit_job("param_sweep", title, "VectorBT Sweep", body))
        except Exception as e:
            return self._err(str(e))

    def _quant_factor_batch(self) -> None:
        body = self._body()
        fam = str(body.get("family") or "Alpha158").strip()
        uni = str(body.get("universe") or "hs300").strip()
        title = f"批量因子检验 · {fam} · {uni}"
        try:
            return self._json(STATE.quant.submit_job("factor_batch", title, "Batch Screen", body))
        except Exception as e:
            return self._err(str(e))

    def _quant_factor_corr(self) -> None:
        body = self._body()
        try:
            return self._json(STATE.quant.factor_corr(body))
        except Exception as e:
            return self._err(str(e))

    def _widgets_list(self) -> None:
        return self._json({"ok": True, "items": STATE.widgets.list_items()})

    def _widgets_sdk(self) -> None:
        return self._json({
            "ok": True,
            "refreshPolicies": list(widget_rt_mod.REFRESH_POLICIES),
            "templates": widget_rt_mod.LIVE_TEMPLATES,
        })

    def _widgets_run(self) -> None:
        body = self._body()
        if not isinstance(body, dict):
            return self._err("无效的运行参数")
        wid = str(body.get("id") or "").strip()
        code = str(body.get("code") or "").strip()
        params = body.get("params") if isinstance(body.get("params"), dict) else None
        refresh_policy = body.get("refreshPolicy") or body.get("refresh_policy")
        rec = STATE.widgets.get_item(wid) if wid else None
        if rec and not code:
            spec = rec.get("spec") if isinstance(rec.get("spec"), dict) else {}
            code = str(spec.get("code") or "").strip()
            if params is None:
                params = spec.get("params") if isinstance(spec.get("params"), dict) else {}
        if not code:
            return self._err("该模块未配置活数据计算代码 (build)")
        if wid:
            lk = widget_rt_mod.get_widget_run_lock(wid)
            with lk:
                res = widget_rt_mod.execute_widget_code(code, params or {}, STATE.widget_ctx(), timeout=20.0)
        else:
            res = widget_rt_mod.execute_widget_code(code, params or {}, STATE.widget_ctx(), timeout=20.0)
        if not res.get("ok"):
            if wid and rec:
                STATE.widgets.update_run_result(wid, option=None, ran_at=None, error=res.get("error") or "执行失败")
            return self._json({"ok": False, "error": res.get("error") or "执行失败"})
        updated_item = None
        if wid and rec:
            if body.get("persistSpec"):
                spec = dict(rec.get("spec") if isinstance(rec.get("spec"), dict) else {})
                spec["code"] = code
                spec["params"] = params or {}
                if refresh_policy:
                    spec["refreshPolicy"] = widget_rt_mod.normalize_refresh_policy(refresh_policy)
                spec["option"] = res["option"]
                spec["lastRunAt"] = res["ran_at"]
                spec["lastError"] = ""
                updated_item = STATE.widgets.save_item({**rec, "spec": spec})
            else:
                updated_item = STATE.widgets.update_run_result(wid, option=res["option"], ran_at=res["ran_at"], error="")
            if updated_item:
                widget_mod.sync_widget_to_dashboard(STATE.config, updated_item)
        return self._json({
            "ok": True,
            "option": res["option"],
            "lastRunAt": res["ran_at"],
            "elapsedMs": res["elapsed_ms"],
            "item": updated_item,
        })

    def _widgets_save(self) -> None:
        body = self._body()
        if not isinstance(body, dict):
            return self._err("无效的模块参数")
        try:
            item = STATE.widgets.save_item(body)
            return self._json({"ok": True, "item": item})
        except Exception as e:
            return self._err(str(e))

    def _widgets_delete(self) -> None:
        body = self._body()
        wid = str(body.get("id") or "").strip()
        if not wid:
            return self._err("缺少模块 id")
        removed = STATE.widgets.delete_item(wid)
        return self._json({"ok": True, "removed": removed})

    def _widgets_topic_board(self) -> None:
        body = self._body()
        ws_name = str(body.get("workspace_name") or body.get("title") or "AI 专题看板").strip()
        b_widgets = body.get("board_widgets") or []
        if not isinstance(b_widgets, list) or not b_widgets:
            return self._err("缺少模块列表")
        try:
            res = widget_mod.materialize_topic_board(STATE.config, ws_name, b_widgets, STATE.widgets)
            return self._json({"ok": True, **res})
        except Exception as e:
            return self._err(str(e))


def _alert(msg: str) -> None:
    try:
        import ctypes
        ctypes.windll.user32.MessageBoxW(0, msg, APP_TITLE, 0x10)
    except Exception:
        print(msg)


class QuietHTTPServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = os.name != "nt"
    request_queue_size = 64
    _max_concurrency = 64

    def __init__(self, *args, **kwargs) -> None:
        self._conn_sem = threading.Semaphore(self._max_concurrency)
        super().__init__(*args, **kwargs)

    def process_request_thread(self, request, client_address) -> None:
        try:
            super().process_request_thread(request, client_address)
        finally:
            self._conn_sem.release()

    def process_request(self, request, client_address) -> None:
        self._conn_sem.acquire()
        try:
            super().process_request(request, client_address)
        except Exception:
            self._conn_sem.release()
            raise

    def server_bind(self) -> None:
        if os.name == "nt" and hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
            try:
                self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
            except OSError:
                pass
        super().server_bind()

    def handle_error(self, request, client_address) -> None:
        exc = sys.exc_info()[1]
        if isinstance(exc, (ConnectionResetError, ConnectionAbortedError, BrokenPipeError)):
            return
        super().handle_error(request, client_address)


def _bind(preferred: int) -> ThreadingHTTPServer:
    err: OSError | None = None
    for p in (preferred, 0):
        try:
            return QuietHTTPServer(("127.0.0.1", p), Handler)
        except OSError as e:
            err = e
    raise OSError(err)


def _wait_up(url: str, timeout: float = 8.0) -> None:
    import urllib.request
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=0.5):
                return
        except Exception:
            time.sleep(0.05)


def _find_electron() -> tuple[str, str]:
    for root in (app_dir(), os.path.dirname(HERE)):
        desk = os.path.join(root, "desktop")
        exe = os.path.join(desk, "node_modules", "electron", "dist", "electron.exe")
        if os.path.isfile(exe) and os.path.isfile(os.path.join(desk, "main.js")):
            return exe, desk
    return "", ""


def _run_window(url: str) -> bool:
    global _ELECTRON_PROC
    electron_exe, desk_dir = _find_electron()
    if electron_exe and desk_dir:
        import subprocess
        env = os.environ.copy()
        env.pop("ELECTRON_RUN_AS_NODE", None)
        env.pop("CHROME_CRASHPAD_PIPE_NAME", None)
        try:
            proc = subprocess.Popen(
                [electron_exe, desk_dir, f"--app-url={url}"],
                cwd=desk_dir,
                env=env,
            )
            _ELECTRON_PROC = proc
            proc.wait()
            _ELECTRON_PROC = None
            return True
        except OSError as e:
            print(f"Electron 启动失败：{e}")

    try:
        import webview
    except ImportError:
        return False
    storage = os.path.join(user_data_dir(), "webview")
    os.makedirs(storage, exist_ok=True)
    webview.create_window(
        APP_TITLE,
        url,
        width=1440,
        height=840,
        min_size=(960, 640),
        text_select=True,
        zoomable=True,
        background_color="#FAFAFA",
    )
    try:
        webview.start(private_mode=False, storage_path=storage)
        return True
    except Exception as e:
        print(f"窗口启动失败：{e}")
        return False


def main(port: int = 8765, use_gui: bool = True) -> None:
    _fix_stdio()
    _startup_log("main(): 开始绑定端口…")
    try:
        if not os.path.exists(STATE.db_path) and os.path.isdir(STATE.src_root):
            st = build_mod.build(STATE.src_root, STATE.db_path,
                                 os.path.join(STATE.base, "build"))
            _startup_log("建库完成：" + str(st))
            print("建库完成：", st)

        httpd = _bind(port)
        real_port = httpd.server_address[1]
        if real_port != port:
            _startup_log(f"端口 {port} 被占用，回退到随机端口 {real_port}")
            print(f"端口 {port} 被占用，已使用随机端口 {real_port}")
        url = f"http://127.0.0.1:{real_port}/"
        threading.Thread(target=httpd.serve_forever, daemon=True).start()
        _wait_up(url)
        _startup_log(f"HTTP 服务就绪：{url}")
        print(f"{APP_TITLE} 已启动：{url}")
        try:
            if use_gui and _run_window(url):
                return
            if getattr(sys, "frozen", False):
                _alert("无法打开窗口。请安装 Microsoft Edge WebView2 后重试。")
                return
            import webbrowser
            webbrowser.open(url)
            print("关闭本窗口即退出。")
            threading.Event().wait()
        except KeyboardInterrupt:
            pass
        finally:
            try:
                httpd.shutdown()
                httpd.server_close()
            except Exception:
                pass
            STATE.shutdown()
    except BaseException:
        _fatal_startup_error("MAIN")
        raise


if __name__ == "__main__":
    import multiprocessing
    multiprocessing.freeze_support()
    port = 8765
    use_gui = "--no-gui" not in sys.argv
    args = [a for a in sys.argv[1:] if a != "--no-gui"]
    if args:
        try:
            port = int(args[0])
        except ValueError:
            pass
    main(port, use_gui=use_gui)
