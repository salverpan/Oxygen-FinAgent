from __future__ import annotations

"""
Pooled HTTP Client with Browser TLS Fingerprinting (`curl_cffi` + `httpx` + `urllib` fallback).

Shared by all built-in and external DataHub providers:
1. Browser-grade TLS/JA3 fingerprint + HTTP Keep-Alive via thread-local `curl_cffi.requests.Session`
   for anti-bot / TLS-sensitive endpoints (EastMoney, Yahoo Finance, Xueqiu, Nasdaq, Stooq, CoinGecko).
2. Shared connection-pooled `httpx.Client` for general REST/JSON APIs and transparent fallback.
3. Automatic ASCII CA-bundle staging (`%LOCALAPPDATA%/O2/cacert.pem`) so libcurl on Windows never
   fails with error (77) when the workspace resides under a non-ASCII directory path.
4. Automatic domestic CN proxy bypass, stale keep-alive eviction, and jittered retry on transient
   disconnects (`RemoteDisconnected`, `ConnectionReset`, 429/502/503/504).
"""

import gzip
import json
import os
import random
import shutil
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import zlib
from typing import Any

try:
    import certifi as _certifi
except Exception:
    _certifi = None

try:
    from curl_cffi import requests as _cffi_req
except Exception:
    _cffi_req = None

try:
    import httpx as _httpx
except Exception:
    _httpx = None


DEFAULT_UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
)

_CN_DIRECT_HOST_SUFFIXES = (
    "eastmoney.com",
    "gtimg.cn",
    "qq.com",
    "sinajs.cn",
    "sina.com.cn",
    "cninfo.com.cn",
    "xueqiu.com",
    "baostock.com",
    "tushare.pro",
)

# Hosts that benefit from Chrome TLS/JA3 fingerprint & keep-alive pooling
_TLS_IMPERSONATE_SUFFIXES = (
    "eastmoney.com",
    "finance.yahoo.com",
    "yahoo.com",
    "xueqiu.com",
    "nasdaq.com",
    "stooq.com",
    "coingecko.com",
    "gtimg.cn",
    "sinajs.cn",
    "sina.com.cn",
    "cninfo.com.cn",
    "sec.gov",
)

_RETRYABLE_STATUS = {429, 500, 502, 503, 504}
_RETRYABLE_ERR_TOKENS = (
    "remotedisconnected",
    "connection reset",
    "connection aborted",
    "broken pipe",
    "timed out",
    "timeout",
    "eof occurred",
    "empty reply",
    "curl: (28)",
    "curl: (35)",
    "curl: (52)",
    "curl: (55)",
    "curl: (56)",
    "ssl",
    "remoteprotocolerror",
    "readerror",
    "connecterror",
)

_TLS_LOCAL = threading.local()
_HTTPX_LOCK = threading.Lock()
_HTTPX_CLIENTS: dict[str, Any] = {}
_CA_LOCK = threading.Lock()
_ASCII_CA_PATH: str | None = None

_STATS_LOCK = threading.Lock()
_STATS: dict[str, int] = {
    "requests": 0,
    "retries": 0,
    "cffi_hits": 0,
    "httpx_hits": 0,
    "urllib_hits": 0,
    "errors": 0,
}


def _bump(key: str, n: int = 1) -> None:
    with _STATS_LOCK:
        _STATS[key] = _STATS.get(key, 0) + n


def _is_ascii_path(p: str) -> bool:
    try:
        p.encode("ascii")
        return True
    except UnicodeEncodeError:
        return False


def _ensure_ascii_cacert() -> str | bool:
    """
    Ensure libcurl gets an ASCII-only path to certifi's CA bundle on Windows.
    If certifi's path contains non-ASCII characters (e.g. Chinese folder names),
    stage a copy in `%LOCALAPPDATA%/O2/cacert.pem` (or system temp).
    """
    global _ASCII_CA_PATH
    if _ASCII_CA_PATH is not None:
        return _ASCII_CA_PATH if _ASCII_CA_PATH else True
    with _CA_LOCK:
        if _ASCII_CA_PATH is not None:
            return _ASCII_CA_PATH if _ASCII_CA_PATH else True
        if _certifi is None:
            _ASCII_CA_PATH = ""
            return True
        src = _certifi.where()
        if not src or not os.path.isfile(src):
            _ASCII_CA_PATH = ""
            return True
        if _is_ascii_path(src):
            _ASCII_CA_PATH = src
            return src
        # Stage to an ASCII-only directory
        candidates = []
        for env_k in ("LOCALAPPDATA", "ProgramData", "TEMP", "TMP"):
            base = os.environ.get(env_k) or ""
            if base and _is_ascii_path(base):
                candidates.append(os.path.join(base, "O2", "cacert.pem"))
        tmp_dir = tempfile.gettempdir()
        if tmp_dir and _is_ascii_path(tmp_dir):
            candidates.append(os.path.join(tmp_dir, "O2", "cacert.pem"))
        for dst in candidates:
            try:
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                need_copy = True
                if os.path.isfile(dst):
                    try:
                        if os.path.getsize(dst) == os.path.getsize(src):
                            need_copy = False
                    except OSError:
                        need_copy = True
                if need_copy:
                    tmp_dst = f"{dst}.tmp.{os.getpid()}"
                    shutil.copyfile(src, tmp_dst)
                    os.replace(tmp_dst, dst)
                _ASCII_CA_PATH = dst
                return dst
            except Exception:
                continue
        _ASCII_CA_PATH = ""
        return True


def _host_of(url: str) -> str:
    try:
        return (urllib.parse.urlsplit(url).hostname or "").lower()
    except Exception:
        return ""


def _is_cn_direct_url(url: str) -> bool:
    host = _host_of(url)
    return bool(host) and any(host == suf or host.endswith("." + suf) for suf in _CN_DIRECT_HOST_SUFFIXES)


def _prefer_cffi(url: str) -> bool:
    if _cffi_req is None:
        return False
    host = _host_of(url)
    return bool(host) and any(host == suf or host.endswith("." + suf) for suf in _TLS_IMPERSONATE_SUFFIXES)


def _resolve_proxy_mode(proxy_url: str, url: str) -> tuple[str, str]:
    """Return `(mode, proxy)` where mode is `'direct'`, `'explicit'`, or `'system'`."""
    px = (proxy_url or "").strip()
    if px.lower() in ("__direct__", "direct", "none", "off"):
        return "direct", ""
    if px:
        return "explicit", px
    if url and _is_cn_direct_url(url):
        return "direct", ""
    return "system", ""


def _is_retryable_exc(exc: Exception) -> bool:
    msg = f"{type(exc).__name__}: {exc}".lower()
    return any(tok in msg for tok in _RETRYABLE_ERR_TOKENS)


# ---------------------------------------------------------------------------
# Thread-Local curl_cffi Session Pool (Keep-Alive + Chrome TLS Fingerprint)
# ---------------------------------------------------------------------------
def _get_cffi_session(proxy_key: str) -> Any:
    sessions: dict[str, Any] = getattr(_TLS_LOCAL, "cffi_sessions", None)
    if sessions is None:
        sessions = {}
        _TLS_LOCAL.cffi_sessions = sessions
    sess = sessions.get(proxy_key)
    if sess is None:
        ca = _ensure_ascii_cacert()
        sess = _cffi_req.Session(impersonate="chrome", verify=ca)
        sessions[proxy_key] = sess
    return sess


def _reset_cffi_session(proxy_key: str) -> None:
    sessions: dict[str, Any] | None = getattr(_TLS_LOCAL, "cffi_sessions", None)
    if not sessions:
        return
    old = sessions.pop(proxy_key, None)
    if old is not None:
        try:
            old.close()
        except Exception:
            pass


# ---------------------------------------------------------------------------
# Shared Thread-Safe httpx Client Pool (Keep-Alive + Connection Pooling)
# ---------------------------------------------------------------------------
def _get_httpx_client(mode: str, proxy: str) -> Any:
    key = f"{mode}:{proxy}"
    with _HTTPX_LOCK:
        cli = _HTTPX_CLIENTS.get(key)
        if cli is not None:
            return cli
        limits = _httpx.Limits(
            max_keepalive_connections=32,
            max_connections=64,
            keepalive_expiry=45.0,
        )
        kwargs: dict[str, Any] = {
            "limits": limits,
            "follow_redirects": True,
            "verify": True,
        }
        if mode == "direct":
            kwargs["trust_env"] = False
        elif mode == "explicit":
            kwargs["trust_env"] = False
            kwargs["proxy"] = proxy
        else:
            kwargs["trust_env"] = True
        cli = _httpx.Client(**kwargs)
        _HTTPX_CLIENTS[key] = cli
        return cli


def _reset_httpx_client(mode: str, proxy: str) -> None:
    key = f"{mode}:{proxy}"
    with _HTTPX_LOCK:
        old = _HTTPX_CLIENTS.pop(key, None)
    if old is not None:
        try:
            old.close()
        except Exception:
            pass


# ---------------------------------------------------------------------------
# Legacy urllib Fallback
# ---------------------------------------------------------------------------
def _build_opener(proxy_url: str = "", url: str = "") -> urllib.request.OpenerDirector:
    mode, px = _resolve_proxy_mode(proxy_url, url)
    if mode == "direct":
        return urllib.request.build_opener(urllib.request.ProxyHandler({}))
    if mode == "explicit":
        return urllib.request.build_opener(urllib.request.ProxyHandler({"http": px, "https": px}))
    return urllib.request.build_opener()


def _decode_body(raw: bytes, content_encoding: str = "") -> bytes:
    enc = (content_encoding or "").lower()
    if "gzip" in enc:
        try:
            return gzip.decompress(raw)
        except Exception:
            return raw
    if "deflate" in enc:
        try:
            return zlib.decompress(raw)
        except Exception:
            try:
                return zlib.decompress(raw, -zlib.MAX_WBITS)
            except Exception:
                return raw
    return raw


# ---------------------------------------------------------------------------
# Unified Execution Engine
# ---------------------------------------------------------------------------
def _request_via_cffi(
    method: str,
    url: str,
    *,
    headers: dict[str, str],
    data: bytes | None,
    timeout: float,
    mode: str,
    proxy: str,
    max_retries: int,
) -> tuple[bytes, dict[str, str]]:
    proxy_key = f"{mode}:{proxy}"
    if mode == "direct":
        proxies: dict[str, str] | None = {"http": "", "https": ""}
    elif mode == "explicit":
        proxies = {"http": proxy, "https": proxy}
    else:
        proxies = None

    last_exc: Exception | None = None
    for attempt in range(max_retries + 1):
        try:
            sess = _get_cffi_session(proxy_key)
            req_kwargs: dict[str, Any] = {
                "headers": headers,
                "timeout": timeout,
                "allow_redirects": True,
            }
            if proxies is not None:
                req_kwargs["proxies"] = proxies
            if data is not None:
                req_kwargs["data"] = data
            resp = sess.request(method, url, **req_kwargs)
            status = int(resp.status_code)
            if status in _RETRYABLE_STATUS and attempt < max_retries:
                _bump("retries")
                time.sleep(0.25 * (attempt + 1) + random.uniform(0.0, 0.12))
                continue
            if status >= 400:
                raise urllib.error.HTTPError(
                    url, status, f"HTTP {status}", hdrs=None, fp=None
                )
            resp_hdrs = {str(k).lower(): str(v) for k, v in resp.headers.items()}
            _bump("cffi_hits")
            return bytes(resp.content), resp_hdrs
        except urllib.error.HTTPError:
            raise
        except Exception as e:
            last_exc = e
            _reset_cffi_session(proxy_key)
            if attempt < max_retries and _is_retryable_exc(e):
                _bump("retries")
                time.sleep(0.22 * (attempt + 1) + random.uniform(0.0, 0.1))
                continue
            raise
    assert last_exc is not None
    raise last_exc


def _request_via_httpx(
    method: str,
    url: str,
    *,
    headers: dict[str, str],
    data: bytes | None,
    timeout: float,
    mode: str,
    proxy: str,
    max_retries: int,
) -> tuple[bytes, dict[str, str]]:
    last_exc: Exception | None = None
    for attempt in range(max_retries + 1):
        try:
            cli = _get_httpx_client(mode, proxy)
            resp = cli.request(method, url, headers=headers, content=data, timeout=timeout)
            status = int(resp.status_code)
            if status in _RETRYABLE_STATUS and attempt < max_retries:
                _bump("retries")
                time.sleep(0.25 * (attempt + 1) + random.uniform(0.0, 0.12))
                continue
            if status >= 400:
                raise urllib.error.HTTPError(
                    url, status, f"HTTP {status}", hdrs=None, fp=None
                )
            resp_hdrs = {str(k).lower(): str(v) for k, v in resp.headers.items()}
            _bump("httpx_hits")
            return bytes(resp.content), resp_hdrs
        except urllib.error.HTTPError:
            raise
        except Exception as e:
            last_exc = e
            if attempt < max_retries and _is_retryable_exc(e):
                _bump("retries")
                # Do NOT close shared httpx.Client mid-flight (breaks concurrent threads); let httpx recycle sockets
                time.sleep(0.22 * (attempt + 1) + random.uniform(0.0, 0.1))
                continue
            raise
    assert last_exc is not None
    raise last_exc


def _request_via_urllib(
    method: str,
    url: str,
    *,
    headers: dict[str, str],
    data: bytes | None,
    timeout: float,
    proxy_url: str,
) -> tuple[bytes, dict[str, str]]:
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    opener = _build_opener(proxy_url, url=url)
    with opener.open(req, timeout=timeout) as resp:
        raw = resp.read()
        resp_hdrs = {k.lower(): v for k, v in resp.headers.items()}
        _bump("urllib_hits")
        return _decode_body(raw, resp_hdrs.get("content-encoding", "")), resp_hdrs


def _request_bytes(
    method: str,
    url: str,
    *,
    headers: dict[str, str],
    data: bytes | None = None,
    timeout: float = 12.0,
    proxy_url: str = "",
    max_retries: int = 2,
) -> tuple[bytes, dict[str, str]]:
    _bump("requests")
    mode, proxy = _resolve_proxy_mode(proxy_url, url)

    # Tier 1: curl_cffi (Chrome TLS fingerprint + thread-local Keep-Alive) for sensitive hosts
    def _is_timeout_err(exc: Exception) -> bool:
        s = (str(exc) + " " + type(exc).__name__).lower()
        return "timed out" in s or "timeout" in s or isinstance(exc, TimeoutError)

    if _prefer_cffi(url):
        try:
            return _request_via_cffi(
                method, url,
                headers=headers, data=data, timeout=timeout,
                mode=mode, proxy=proxy, max_retries=min(max_retries, 1),
            )
        except urllib.error.HTTPError as he:
            # Propagate definitive 4xx/429 (only retry on httpx for 403 TLS/WAF fingerprint mismatch)
            if he.code != 403 or _httpx is None:
                _bump("errors")
                raise
        except Exception as e:
            # Do not amplify timeouts across 3 tiers (prevents 7x-14x retry storms)
            if _is_timeout_err(e):
                _bump("errors")
                raise
            if _httpx is None:
                pass

    # Tier 2: httpx pooled client (Keep-Alive connection pool)
    if _httpx is not None:
        try:
            return _request_via_httpx(
                method, url,
                headers=headers, data=data, timeout=timeout,
                mode=mode, proxy=proxy, max_retries=min(max_retries, 1),
            )
        except urllib.error.HTTPError:
            _bump("errors")
            raise
        except Exception as e:
            if _is_timeout_err(e):
                _bump("errors")
                raise
            # Final fallback to urllib for unusual proxy/TLS environments
            pass

    # Tier 3: urllib zero-dependency fallback
    try:
        return _request_via_urllib(
            method, url, headers=headers, data=data, timeout=timeout, proxy_url=proxy_url
        )
    except Exception:
        _bump("errors")
        raise


def http_client_info() -> dict[str, Any]:
    with _STATS_LOCK:
        st = dict(_STATS)
    return {
        "curl_cffi_available": _cffi_req is not None,
        "httpx_available": _httpx is not None,
        "ascii_ca_path": _ASCII_CA_PATH or "",
        "httpx_pools": len(_HTTPX_CLIENTS),
        "stats": st,
    }


# ---------------------------------------------------------------------------
# Public Helper API (100% backward-compatible)
# ---------------------------------------------------------------------------
def http_get_bytes(
    url: str,
    *,
    headers: dict[str, str] | None = None,
    timeout: float = 12.0,
    proxy_url: str = "",
) -> tuple[bytes, dict[str, str]]:
    hdrs = {"User-Agent": DEFAULT_UA, "Accept-Encoding": "gzip, deflate"}
    if headers:
        hdrs.update(headers)
    return _request_bytes("GET", url, headers=hdrs, timeout=timeout, proxy_url=proxy_url, max_retries=2)


def http_get_text(
    url: str,
    *,
    headers: dict[str, str] | None = None,
    timeout: float = 12.0,
    proxy_url: str = "",
    encoding: str = "utf-8",
) -> str:
    raw, _ = http_get_bytes(url, headers=headers, timeout=timeout, proxy_url=proxy_url)
    return raw.decode(encoding, errors="replace")


def http_get_json(
    url: str,
    *,
    headers: dict[str, str] | None = None,
    timeout: float = 12.0,
    proxy_url: str = "",
) -> Any:
    hdrs = {"Accept": "application/json"}
    if headers:
        hdrs.update(headers)
    txt = http_get_text(url, headers=hdrs, timeout=timeout, proxy_url=proxy_url)
    return json.loads(txt)


def http_post_json(
    url: str,
    payload: dict[str, Any] | list[Any],
    *,
    headers: dict[str, str] | None = None,
    timeout: float = 20.0,
    proxy_url: str = "",
) -> Any:
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    hdrs = {
        "User-Agent": DEFAULT_UA,
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Accept-Encoding": "gzip, deflate",
    }
    if headers:
        hdrs.update(headers)
    raw, _ = _request_bytes(
        "POST", url, headers=hdrs, data=body, timeout=timeout, proxy_url=proxy_url, max_retries=1
    )
    return json.loads(raw.decode("utf-8", errors="replace"))


def http_post_form_json(
    url: str,
    form: dict[str, Any],
    *,
    headers: dict[str, str] | None = None,
    timeout: float = 15.0,
    proxy_url: str = "",
) -> Any:
    body = urllib.parse.urlencode({k: "" if v is None else str(v) for k, v in form.items()}).encode("utf-8")
    hdrs = {
        "User-Agent": DEFAULT_UA,
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "Accept": "application/json",
        "Accept-Encoding": "gzip, deflate",
    }
    if headers:
        hdrs.update(headers)
    raw, _ = _request_bytes(
        "POST", url, headers=hdrs, data=body, timeout=timeout, proxy_url=proxy_url, max_retries=1
    )
    return json.loads(raw.decode("utf-8", errors="replace"))
