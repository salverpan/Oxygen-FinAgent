#!/usr/bin/env python3
"""极简 O2 激活码单接口校验服务（零第三方依赖，Python 3 标准库即可运行）。

特点：
1. 每次请求热读取同目录下的 unlock_config.json，改激活码/停用/延期无需重启。
2. 自动将每个激活码绑定到首次使用的电脑机器码 (machine_id)，防转发扩散。
3. 支持校验失败 IP 防爆破限流。
"""
from __future__ import annotations

import hmac
import json
import os
import threading
import time
from datetime import date
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
CONFIG_PATH = os.environ.get("UNLOCK_CONFIG", os.path.join(HERE, "unlock_config.json"))
BINDINGS_PATH = os.environ.get("UNLOCK_BINDINGS", os.path.join(HERE, "bindings.json"))
HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8000"))

_LOCK = threading.RLock()
_FAILS: dict[str, list[float]] = {}
_BLOCKED_UNTIL: dict[str, float] = {}


def _load_json(path: str, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return default


def _save_json_atomic(path: str, obj) -> None:
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    tmp = f"{path}.tmp.{os.getpid()}.{threading.get_ident()}"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)
    os.replace(tmp, path)


def _match_code(codes: dict, raw_code: str) -> tuple[str, dict] | None:
    if not isinstance(codes, dict) or not raw_code:
        return None
    matched = None
    for k, v in codes.items():
        if hmac.compare_digest(str(k), raw_code):
            matched = (str(k), v if isinstance(v, dict) else {})
    return matched


def _is_expired(expires_at: str) -> bool:
    s = (expires_at or "").strip()
    if not s:
        return False
    try:
        return date.today().isoformat() > s[:10]
    except Exception:
        return False


def _client_ip(handler: BaseHTTPRequestHandler) -> str:
    fwd = handler.headers.get("X-Forwarded-For", "").split(",")[0].strip()
    return fwd or (handler.client_address[0] if handler.client_address else "unknown")


def _check_rate_limit(ip: str) -> bool:
    now = time.time()
    with _LOCK:
        if _BLOCKED_UNTIL.get(ip, 0) > now:
            return False
        hist = [t for t in _FAILS.get(ip, []) if now - t < 600]
        _FAILS[ip] = hist
        return True


def _record_fail(ip: str) -> None:
    now = time.time()
    with _LOCK:
        hist = [t for t in _FAILS.get(ip, []) if now - t < 600]
        hist.append(now)
        _FAILS[ip] = hist
        if len(hist) >= 20:
            _BLOCKED_UNTIL[ip] = now + 900


def verify_request(raw_code: str, machine_id: str) -> tuple[int, dict]:
    cfg = _load_json(CONFIG_PATH, {})
    if not isinstance(cfg, dict) or not cfg.get("codes"):
        return 500, {"ok": False, "error": "服务端尚未配置 unlock_config.json"}

    hit = _match_code(cfg.get("codes") or {}, raw_code)
    if not hit:
        return 401, {"ok": False, "error": "激活码无效"}

    code_key, rule = hit
    if not rule.get("enabled", True):
        return 403, {"ok": False, "error": "该激活码已被管理员停用"}

    expires_at = str(rule.get("expires_at") or "").strip()
    if _is_expired(expires_at):
        return 403, {"ok": False, "error": f"该激活码已于 {expires_at} 过期"}

    mid = (machine_id or "").strip()
    if not mid:
        return 400, {"ok": False, "error": "缺少设备标识 machine_id"}

    max_devices = max(1, int(rule.get("max_devices") or 1))
    with _LOCK:
        bindings = _load_json(BINDINGS_PATH, {})
        if not isinstance(bindings, dict):
            bindings = {}
        bound = list(bindings.get(code_key) or [])
        if mid not in bound:
            if len(bound) >= max_devices:
                return 403, {"ok": False, "error": "该激活码已绑定其他设备，请联系管理员"}
            bound.append(mid)
            bindings[code_key] = bound
            _save_json_atomic(BINDINGS_PATH, bindings)

    shared = cfg.get("shared_config")
    if not isinstance(shared, dict):
        shared = {}
    return 200, {
        "ok": True,
        "label": str(rule.get("label") or "").strip(),
        "expires_at": expires_at,
        "config": shared,
    }


class UnlockHandler(BaseHTTPRequestHandler):
    server_version = "O2Unlock/1.0"

    def log_message(self, fmt: str, *args) -> None:
        print(f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] {_client_ip(self)} {fmt % args}", flush=True)

    def _send(self, status: int, obj: dict) -> None:
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:  # noqa: N802
        if self.path.split("?", 1)[0] == "/healthz":
            return self._send(200, {"ok": True})
        return self._send(404, {"ok": False, "error": "not found"})

    def do_POST(self) -> None:  # noqa: N802
        if self.path.split("?", 1)[0] != "/v1/activation/verify":
            return self._send(404, {"ok": False, "error": "not found"})
        ip = _client_ip(self)
        if not _check_rate_limit(ip):
            return self._send(429, {"ok": False, "error": "尝试次数过多，请 15 分钟后再试"})
        ln = int(self.headers.get("Content-Length") or 0)
        if ln > 65536:
            return self._send(413, {"ok": False, "error": "请求体过大"})
        raw = self.rfile.read(ln) if ln > 0 else b"{}"
        try:
            body = json.loads(raw.decode("utf-8", "replace") or "{}")
        except ValueError:
            body = {}
        auth = str(self.headers.get("Authorization") or "").strip()
        code = auth[7:].strip() if auth.lower().startswith("bearer ") else ""
        status, resp = verify_request(code, str((body or {}).get("machine_id") or ""))
        if status == 401:
            _record_fail(ip)
        return self._send(status, resp)


def main() -> None:
    srv = ThreadingHTTPServer((HOST, PORT), UnlockHandler)
    print(f"O2 Unlock Server listening on http://{HOST}:{PORT}", flush=True)
    print(f"Config: {CONFIG_PATH} (hot-reload enabled)", flush=True)
    srv.serve_forever()


if __name__ == "__main__":
    main()
