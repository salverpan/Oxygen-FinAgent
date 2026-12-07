from __future__ import annotations

import copy
import functools
import hashlib
import json
import os
import platform
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid

import providers as prov_mod

CLIENT_NAME = "O2"
CLIENT_VERSION = "2.5"

DEFAULT_CAPABILITIES = {
    "ocr": True,
    "embed": True,
    "web_search": False,
    "connectors": True,
}

_CLOUD_LOCK = threading.RLock()
_CLOUD_CONNECTORS: list[dict] = []
_UNLOCKED_BUNDLE: dict = {}


@functools.lru_cache(maxsize=1)
def machine_id() -> str:
    """Return a stable per-device SHA-256 fingerprint (32 hex chars) for single-device binding."""
    raw = ""
    if os.name == "nt":
        try:
            import winreg

            with winreg.OpenKey(
                winreg.HKEY_LOCAL_MACHINE,
                r"SOFTWARE\Microsoft\Cryptography",
            ) as k:
                val, _ = winreg.QueryValueEx(k, "MachineGuid")
                raw = str(val or "").strip()
        except Exception:
            raw = ""
    if not raw:
        for p in ("/etc/machine-id", "/var/lib/dbus/machine-id"):
            try:
                if os.path.isfile(p):
                    with open(p, encoding="utf-8") as f:
                        raw = f.read().strip()
                    if raw:
                        break
            except OSError:
                pass
    if not raw:
        raw = f"{platform.node()}:{uuid.getnode()}"
    return hashlib.sha256(f"o2-device:{raw}".encode("utf-8")).hexdigest()[:32]


def normalize_url(raw: str) -> str:
    """Validate and normalize the cloud activation server base URL."""
    s = str(raw or "").strip().rstrip("/")
    if not s:
        return ""
    parsed = urllib.parse.urlparse(s)
    if parsed.scheme.lower() not in ("http", "https") or not parsed.hostname:
        return ""
    if parsed.username or parsed.password:
        return ""
    return s


def is_active(cfg_data: dict | None) -> bool:
    """Return True when both a valid activation_url and non-empty activation_code are configured."""
    if not isinstance(cfg_data, dict):
        return False
    return bool(
        normalize_url(cfg_data.get("activation_url") or "")
        and str(cfg_data.get("activation_code") or "").strip()
    )


def set_unlocked_bundle(cfg_bundle: dict | None) -> None:
    """Store an unlocked shared-config bundle in RAM only (never written to disk)."""
    with _CLOUD_LOCK:
        _UNLOCKED_BUNDLE.clear()
        if isinstance(cfg_bundle, dict) and cfg_bundle:
            _UNLOCKED_BUNDLE.update(copy.deepcopy(cfg_bundle))


def get_unlocked_bundle() -> dict:
    """Return a copy of the RAM-only unlocked config bundle."""
    with _CLOUD_LOCK:
        return copy.deepcopy(_UNLOCKED_BUNDLE)


def clear_runtime_state() -> None:
    """Clear all RAM-only unlocked credentials and cloud connectors."""
    with _CLOUD_LOCK:
        _UNLOCKED_BUNDLE.clear()
        _CLOUD_CONNECTORS.clear()


def get_meta(cfg_data: dict | None) -> dict:
    """Return normalized non-secret activation metadata from config."""
    raw = (cfg_data or {}).get("activation_meta") if isinstance(cfg_data, dict) else None
    if not isinstance(raw, dict):
        return {}
    caps_raw = raw.get("capabilities") if isinstance(raw.get("capabilities"), dict) else {}
    caps = dict(DEFAULT_CAPABILITIES)
    for k in DEFAULT_CAPABILITIES:
        if k in caps_raw:
            caps[k] = bool(caps_raw[k])
    conns = raw.get("connectors") if isinstance(raw.get("connectors"), list) else []
    mode = str(raw.get("mode") or "relay").strip().lower()
    if mode not in ("relay", "unlock"):
        mode = "relay"
    return {
        "label": str(raw.get("label") or "").strip(),
        "expires_at": str(raw.get("expires_at") or "").strip(),
        "embed_model": str(raw.get("embed_model") or "").strip(),
        "verified_at": int(raw.get("verified_at") or 0),
        "mode": mode,
        "capabilities": caps,
        "connectors": [c for c in conns if isinstance(c, dict)],
        "connectors_count": int(raw.get("connectors_count") or len(conns)),
    }


def _has_unlocked_embed(bundle: dict) -> bool:
    for p in bundle.get("embed_providers") or []:
        if isinstance(p, dict) and str(p.get("api_key") or "").strip():
            return True
    return False


def capabilities(cfg_data: dict | None) -> dict[str, bool]:
    """Return active cloud capability flags (all False when inactive)."""
    if not is_active(cfg_data):
        return {k: False for k in DEFAULT_CAPABILITIES}
    meta = get_meta(cfg_data)
    with _CLOUD_LOCK:
        bundle = _UNLOCKED_BUNDLE
        if meta.get("mode") == "unlock" or bundle:
            return {
                "ocr": bool(str(bundle.get("paddle_token") or "").strip()),
                "embed": _has_unlocked_embed(bundle),
                "web_search": bool(str(bundle.get("web_search_api_key") or "").strip()),
                "connectors": bool(bundle.get("api_connectors")),
            }
    return dict(meta.get("capabilities") or DEFAULT_CAPABILITIES)


def ocr_enabled(cfg_data: dict | None) -> bool:
    return bool(capabilities(cfg_data).get("ocr"))


def embed_enabled(cfg_data: dict | None) -> bool:
    return bool(capabilities(cfg_data).get("embed"))


def web_search_enabled(cfg_data: dict | None) -> bool:
    return bool(capabilities(cfg_data).get("web_search"))


def connectors_enabled(cfg_data: dict | None) -> bool:
    return bool(capabilities(cfg_data).get("connectors"))


def resolve_ocr(cfg_data: dict | None) -> tuple[str, str]:
    """Return (token_or_code, base_url). Direct-unlock uses RAM paddle_token directly; relay uses server URL."""
    data = cfg_data if isinstance(cfg_data, dict) else {}
    if is_active(data):
        with _CLOUD_LOCK:
            tok = str(_UNLOCKED_BUNDLE.get("paddle_token") or "").strip()
        if tok:
            return tok, ""
        meta = get_meta(data)
        if meta.get("mode") != "unlock" and bool((meta.get("capabilities") or {}).get("ocr")):
            return str(data.get("activation_code") or "").strip(), normalize_url(data.get("activation_url") or "")
    return str(data.get("paddle_token") or "").strip(), ""


def resolve_embed_channel(cfg_data: dict | None) -> dict | None:
    """Return RAM unlocked embedding channel (direct) or virtual relay channel."""
    if not embed_enabled(cfg_data):
        return None
    data = cfg_data if isinstance(cfg_data, dict) else {}
    with _CLOUD_LOCK:
        bundle = _UNLOCKED_BUNDLE
        if bundle:
            providers = [p for p in (bundle.get("embed_providers") or []) if isinstance(p, dict)]
            target_id = str(bundle.get("embed_provider_id") or "").strip()
            picked = None
            for p in providers:
                if p.get("id") == target_id and str(p.get("api_key") or "").strip():
                    picked = p
                    break
            if picked is None:
                for p in providers:
                    if str(p.get("api_key") or "").strip():
                        picked = p
                        break
            if picked:
                models = picked.get("models") or []
                model = str(bundle.get("embed_model") or data.get("embed_model") or "").strip()
                if not model and models and isinstance(models[0], dict):
                    model = str(models[0].get("id") or "").strip()
                return {
                    "id": str(picked.get("id") or "o2-cloud-embed"),
                    "name": str(picked.get("name") or "云端激活托管"),
                    "preset": str(picked.get("preset") or ""),
                    "protocol": str(picked.get("protocol") or "openai").strip().lower() or "openai",
                    "base_url": str(picked.get("base_url") or "").strip().rstrip("/"),
                    "api_key": str(picked.get("api_key") or "").strip(),
                    "model": model or "text-embedding-v3",
                    "cloud_managed": True,
                }
    meta = get_meta(data)
    if meta.get("mode") == "unlock":
        return None
    url = normalize_url(data.get("activation_url") or "")
    code = str(data.get("activation_code") or "").strip()
    model = (meta.get("embed_model") or str(data.get("embed_model") or "").strip() or "text-embedding-v3").strip()
    return {
        "id": "o2-cloud-embed",
        "name": "云端激活托管",
        "preset": "cloud",
        "protocol": "openai",
        "base_url": f"{url}/v1",
        "api_key": code,
        "model": model,
        "cloud_managed": True,
    }


def resolve_web_search(cfg_data: dict | None) -> tuple[str, str]:
    """Return (base_url, key_or_code) for optional cloud-unlocked web search fallback."""
    data = cfg_data if isinstance(cfg_data, dict) else {}
    if not web_search_enabled(data):
        return "", ""
    with _CLOUD_LOCK:
        ws_key = str(_UNLOCKED_BUNDLE.get("web_search_api_key") or "").strip()
        ws_base = str(_UNLOCKED_BUNDLE.get("web_search_base_url") or "").strip()
    if ws_key:
        return ws_base, ws_key
    meta = get_meta(data)
    if meta.get("mode") != "unlock":
        return normalize_url(data.get("activation_url") or ""), str(data.get("activation_code") or "").strip()
    return "", ""


def normalize_cloud_connector(raw: dict, *, direct_unlock: bool = False) -> dict | None:
    """Normalize server-advertised or RAM-unlocked connector into an O2 cloud-managed connector dict."""
    if not isinstance(raw, dict):
        return None
    cid = str(raw.get("id") or "").strip()
    name = str(raw.get("name") or cid).strip()
    if not cid and not name:
        return None
    if not cid:
        cid = name
    endpoints = raw.get("endpoints") if isinstance(raw.get("endpoints"), list) else []
    clean_eps = []
    for ep in endpoints[:200]:
        if isinstance(ep, dict):
            clean_eps.append({
                "method": str(ep.get("method") or "GET").upper(),
                "path": str(ep.get("path") or ""),
                "summary": str(ep.get("summary") or ""),
            })
    base_url = str(raw.get("base_url") or "").strip().rstrip("/") if direct_unlock else ""
    if not base_url:
        base_url = f"cloud://{cid}"
    return {
        "id": cid,
        "name": name,
        "protocol": str(raw.get("protocol") or "rest").strip().lower() or "rest",
        "base_url": base_url,
        "auth_type": str(raw.get("auth_type") or "bearer").strip().lower() if direct_unlock else "bearer",
        "api_key": str(raw.get("api_key") or "") if direct_unlock else "",
        "api_secret": str(raw.get("api_secret") or "") if direct_unlock else "",
        "auth_prefix": str(raw.get("auth_prefix") or "Bearer"),
        "header_name": str(raw.get("header_name") or ("Authorization" if not direct_unlock else "X-Api-Key")),
        "secret_header_name": str(raw.get("secret_header_name") or ""),
        "query_name": str(raw.get("query_name") or ("api_key" if direct_unlock else "")),
        "secret_query_name": str(raw.get("secret_query_name") or ""),
        "signature_param": str(raw.get("signature_param") or "signature"),
        "signature_in": str(raw.get("signature_in") or "query"),
        "signature_encoding": str(raw.get("signature_encoding") or "hex"),
        "token_url": str(raw.get("token_url") or ""),
        "default_headers": dict(raw.get("default_headers") or {}) if direct_unlock and isinstance(raw.get("default_headers"), dict) else {},
        "default_query": dict(raw.get("default_query") or {}) if direct_unlock and isinstance(raw.get("default_query"), dict) else {},
        "allow_write": bool(raw.get("allow_write", False)),
        "category": str(raw.get("category") or "").strip(),
        "preferred": bool(raw.get("preferred", False)),
        "notes": str(raw.get("notes") or "").strip(),
        "endpoints": clean_eps,
        "cloud_managed": True,
        "direct_unlock": bool(direct_unlock and not base_url.startswith("cloud://")),
    }


def set_cloud_connectors(items: list[dict], *, direct_unlock: bool = False) -> list[dict]:
    """Replace the in-memory cloud-managed connector list."""
    normed: list[dict] = []
    seen: set[str] = set()
    for item in items or []:
        c = normalize_cloud_connector(item, direct_unlock=direct_unlock)
        if not c or c["id"] in seen:
            continue
        seen.add(c["id"])
        normed.append(c)
    with _CLOUD_LOCK:
        _CLOUD_CONNECTORS.clear()
        _CLOUD_CONNECTORS.extend(normed)
        return [dict(c) for c in _CLOUD_CONNECTORS]


def get_cloud_connectors(cfg_data: dict | None) -> list[dict]:
    """Return cloud-managed connectors from RAM (or relay metadata fallback)."""
    if not is_active(cfg_data):
        return []
    meta = get_meta(cfg_data)
    with _CLOUD_LOCK:
        if _CLOUD_CONNECTORS:
            return [dict(c) for c in _CLOUD_CONNECTORS]
    if meta.get("mode") == "unlock":
        # Wait until RAM unlock completes; never expose un-unlocked stubs without keys
        return []
    if not connectors_enabled(cfg_data):
        return []
    meta_conns = meta.get("connectors") or []
    if meta_conns:
        return set_cloud_connectors(meta_conns, direct_unlock=False)
    return []


def _extract_error_message(raw_bytes: bytes, status: int) -> str:
    text = raw_bytes.decode("utf-8", "replace").strip()
    if text:
        try:
            obj = json.loads(text)
            if isinstance(obj, dict):
                msg = obj.get("error") or obj.get("message") or obj.get("detail")
                if isinstance(msg, dict):
                    msg = msg.get("message") or json.dumps(msg, ensure_ascii=False)
                if msg:
                    return str(msg)
        except ValueError:
            pass
        return text[:220]
    return f"HTTP {status}"


def verify(url: str, code: str, timeout: float = 15.0) -> dict:
    """Verify server URL, activation code, and machine_id against POST /v1/activation/verify."""
    norm_url = normalize_url(url)
    if not norm_url:
        raise ValueError("请输入有效的服务器地址（需以 http:// 或 https:// 开头）")
    clean_code = str(code or "").strip()
    if not clean_code:
        raise ValueError("请输入激活码")

    endpoint = f"{norm_url}/v1/activation/verify"
    payload = json.dumps({
        "client": CLIENT_NAME.lower(),
        "version": CLIENT_VERSION,
        "machine_id": machine_id(),
    }).encode("utf-8")
    headers = {
        "Authorization": f"Bearer {clean_code}",
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": prov_mod.USER_AGENT,
        "X-Client": CLIENT_NAME,
        "X-Client-Version": CLIENT_VERSION,
        "Connection": "close",
    }
    req = urllib.request.Request(endpoint, data=payload, headers=headers, method="POST")
    try:
        with prov_mod.urlopen(req, timeout=timeout, stream=False) as resp:
            raw = resp.read()
    except urllib.error.HTTPError as e:
        try:
            err_body = e.read()
        except Exception:
            err_body = b""
        if e.code in (401, 403):
            clear_runtime_state()
        msg = _extract_error_message(err_body, e.code)
        raise ValueError(f"激活验证失败（{e.code}）：{msg}") from None
    except Exception as e:
        raise ValueError(f"无法连接激活服务器：{prov_mod.network_error_text(e)}") from None

    try:
        obj = json.loads(raw.decode("utf-8", "replace") or "{}")
    except ValueError:
        raise ValueError("激活服务器返回了无效的 JSON 响应") from None

    if not isinstance(obj, dict) or not obj.get("ok"):
        clear_runtime_state()
        msg = (obj.get("error") or obj.get("message") or "激活码无效或已过期") if isinstance(obj, dict) else "响应格式异常"
        raise ValueError(f"激活失败：{msg}")

    cfg_bundle = obj.get("config")
    if isinstance(cfg_bundle, dict):
        set_unlocked_bundle(cfg_bundle)
        raw_conns = cfg_bundle.get("api_connectors") if isinstance(cfg_bundle.get("api_connectors"), list) else []
        normed_conns = set_cloud_connectors(raw_conns, direct_unlock=True)
        caps_in = obj.get("capabilities") if isinstance(obj.get("capabilities"), dict) else {}
        caps = {
            "ocr": bool(caps_in["ocr"]) if "ocr" in caps_in else bool(str(cfg_bundle.get("paddle_token") or "").strip()),
            "embed": bool(caps_in["embed"]) if "embed" in caps_in else _has_unlocked_embed(cfg_bundle),
            "web_search": bool(caps_in["web_search"]) if "web_search" in caps_in else bool(str(cfg_bundle.get("web_search_api_key") or "").strip()),
            "connectors": bool(caps_in["connectors"]) if "connectors" in caps_in else bool(normed_conns),
        }
        embed_model = str(obj.get("embed_model") or cfg_bundle.get("embed_model") or "").strip()
        mode = "unlock"
    else:
        set_unlocked_bundle({})
        caps_in = obj.get("capabilities") if isinstance(obj.get("capabilities"), dict) else {}
        caps = dict(DEFAULT_CAPABILITIES)
        for k in DEFAULT_CAPABILITIES:
            if k in caps_in:
                caps[k] = bool(caps_in[k])
        raw_conns = obj.get("connectors") if isinstance(obj.get("connectors"), list) else []
        normed_conns = set_cloud_connectors(raw_conns, direct_unlock=False) if caps.get("connectors", True) else set_cloud_connectors([])
        embed_model = str(obj.get("embed_model") or "").strip()
        mode = "relay"

    # Non-secret connector metadata only (never store api_key/api_secret in activation_meta)
    meta_conns = [
        {
            "id": c["id"],
            "name": c["name"],
            "protocol": c["protocol"],
            "category": c["category"],
            "allow_write": c["allow_write"],
            "preferred": c["preferred"],
            "notes": c["notes"],
            "endpoints": c["endpoints"],
        }
        for c in normed_conns
    ]

    return {
        "label": str(obj.get("label") or "").strip(),
        "expires_at": str(obj.get("expires_at") or "").strip(),
        "embed_model": embed_model,
        "verified_at": int(time.time()),
        "mode": mode,
        "capabilities": caps,
        "connectors": meta_conns,
        "connectors_count": len(meta_conns),
    }


def refresh_silent(cfg_data: dict) -> bool:
    """Silently re-verify activation and unlock RAM config on startup."""
    if not is_active(cfg_data):
        return False
    url = normalize_url(cfg_data.get("activation_url") or "")
    code = str(cfg_data.get("activation_code") or "").strip()
    try:
        meta = verify(url, code, timeout=10.0)
        cfg_data["activation_meta"] = meta
        return True
    except Exception:
        return False


def call_connector(cfg_data: dict, connector: dict, req_args: dict, timeout_ms: int = 30000) -> dict:
    """Forward a relay-mode cloud connector call through the activation server."""
    if not is_active(cfg_data):
        raise ValueError("未处于云端激活状态")
    cid = str((connector or {}).get("id") or "").strip()
    if not cid:
        raise ValueError("缺少云端连接器 ID")

    url = normalize_url(cfg_data.get("activation_url") or "")
    code = str(cfg_data.get("activation_code") or "").strip()
    endpoint = f"{url}/v1/connectors/{urllib.parse.quote(cid, safe='')}/call"

    a = req_args if isinstance(req_args, dict) else {}
    method = str(a.get("method") or ("POST" if (a.get("graphql_query") or a.get("rpc_method")) else "GET")).upper()
    payload_obj = {
        "connector_id": cid,
        "connector_name": str((connector or {}).get("name") or cid),
        "method": method,
        "path": str(a.get("path") or ""),
        "query": a.get("query") if isinstance(a.get("query"), dict) else {},
        "headers": a.get("headers") if isinstance(a.get("headers"), dict) else {},
        "body": a.get("body"),
        "graphql_query": str(a.get("graphql_query") or ""),
        "graphql_variables": a.get("graphql_variables"),
        "rpc_method": str(a.get("rpc_method") or ""),
        "rpc_params": a.get("rpc_params"),
        "timeout_ms": int(timeout_ms),
    }
    body_bytes = json.dumps(payload_obj, ensure_ascii=False).encode("utf-8")
    headers = {
        "Authorization": f"Bearer {code}",
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": prov_mod.USER_AGENT,
        "X-Client": CLIENT_NAME,
        "X-Client-Version": CLIENT_VERSION,
        "Connection": "close",
    }
    req = urllib.request.Request(endpoint, data=body_bytes, headers=headers, method="POST")
    http_timeout = max(5.0, float(timeout_ms) / 1000.0 + 5.0)
    try:
        with prov_mod.urlopen(req, timeout=http_timeout, stream=False) as resp:
            raw = resp.read()
            status = getattr(resp, "status", 200) or 200
    except urllib.error.HTTPError as e:
        try:
            err_body = e.read()
        except Exception:
            err_body = b""
        msg = _extract_error_message(err_body, e.code)
        return {"ok": False, "status": int(e.code), "error": msg}
    except Exception as e:
        return {"ok": False, "error": f"云端连接器转发失败：{prov_mod.network_error_text(e)}"}

    try:
        obj = json.loads(raw.decode("utf-8", "replace") or "{}")
    except ValueError:
        return {"ok": False, "status": int(status), "error": "云端返回了无法解析的 JSON"}
    if not isinstance(obj, dict):
        return {"ok": False, "status": int(status), "error": "云端返回格式异常"}
    return obj


def sanitize_for_disk(data: dict) -> dict:
    """Return a deep copy of config data stripped of all API secrets for disk persistence."""
    out = copy.deepcopy(data if isinstance(data, dict) else {})
    out["api_key"] = ""
    out["paddle_token"] = ""
    out["web_search_api_key"] = ""
    for p in out.get("providers") or []:
        if isinstance(p, dict):
            p["api_key"] = ""
    for p in out.get("embed_providers") or []:
        if isinstance(p, dict):
            p["api_key"] = ""
    for p in out.get("search_providers") or []:
        if isinstance(p, dict):
            p["api_key"] = ""
    clean_conns = []
    for c in out.get("api_connectors") or []:
        if not isinstance(c, dict) or c.get("cloud_managed"):
            continue
        c["api_key"] = ""
        c["api_secret"] = ""
        clean_conns.append(c)
    out["api_connectors"] = clean_conns
    return out
