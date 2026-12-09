from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from concurrent.futures import ThreadPoolExecutor
from typing import Callable

from version import APP_VERSION, GITHUB_OWNER, GITHUB_REPO, GITHUB_REPO_URL

_USER_PRESERVE_NAMES = {
    "config.json",
    "data",
    "build",
    "docs",
    ".venv",
    ".venv_quant",
    ".git",
    "last_build.json",
}

_VER_RE = re.compile(r"^v?(\d+)(?:\.(\d+))?(?:\.(\d+))?(?:[-.](.+))?$", re.IGNORECASE)


def parse_version(raw: str) -> tuple[tuple[int, int, int], bool, str]:
    """Return ((major, minor, patch), is_final, prerelease_tag)."""
    s = str(raw or "").strip()
    m = _VER_RE.match(s)
    if not m:
        return (0, 0, 0), False, s
    nums = (int(m.group(1) or 0), int(m.group(2) or 0), int(m.group(3) or 0))
    pre = (m.group(4) or "").strip().lower()
    return nums, (not pre), pre


def is_newer_version(candidate: str, current: str) -> bool:
    c_num, c_final, c_pre = parse_version(candidate)
    cur_num, cur_final, cur_pre = parse_version(current)
    if c_num != cur_num:
        return c_num > cur_num
    if c_final != cur_final:
        return c_final and not cur_final
    return c_pre > cur_pre


def detect_install_mode(base_dir: str) -> str:
    if getattr(sys, "frozen", False):
        if os.path.isfile(os.path.join(base_dir, "unins000.exe")):
            return "installer"
        return "portable"
    if os.path.exists(os.path.join(base_dir, ".git")) and shutil.which("git"):
        return "git"
    return "source"


def _build_opener(proxy_url: str) -> urllib.request.OpenerDirector:
    px = str(proxy_url or "").strip()
    if px == "__DIRECT__":
        return urllib.request.build_opener(urllib.request.ProxyHandler({}))
    if px:
        return urllib.request.build_opener(urllib.request.ProxyHandler({"http": px, "https": px}))
    return urllib.request.build_opener()


def _http_get_json(url: str, proxy_url: str = "", timeout: float = 12.0) -> tuple[int, dict | list | None, str]:
    req = urllib.request.Request(
        url,
        headers={
            "Accept": "application/vnd.github+json",
            "User-Agent": f"O2-Updater/{APP_VERSION}",
            "X-GitHub-Api-Version": "2022-11-28",
        },
    )
    opener = _build_opener(proxy_url)
    try:
        with opener.open(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
            return resp.status, json.loads(raw), ""
    except urllib.error.HTTPError as e:
        try:
            body = e.read().decode("utf-8", errors="replace")[:300]
        except Exception:
            body = str(e)
        return e.code, None, body
    except Exception as e:
        return 0, None, str(e)


def _http_get_text(url: str, proxy_url: str = "", timeout: float = 12.0) -> str:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": f"O2-Updater/{APP_VERSION}"},
    )
    opener = _build_opener(proxy_url)
    with opener.open(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def _sha256_file(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        while True:
            chunk = f.read(1024 * 1024)
            if not chunk:
                break
            h.update(chunk)
    return h.hexdigest().lower()


def _parse_sha256sums(text: str) -> dict[str, str]:
    out: dict[str, str] = {}
    for line in str(text or "").splitlines():
        s = line.strip()
        if not s or s.startswith("#"):
            continue
        parts = s.split()
        if len(parts) >= 2 and re.fullmatch(r"[0-9a-fA-F]{64}", parts[0]):
            fname = os.path.basename(parts[-1].lstrip("*"))
            out[fname.lower()] = parts[0].lower()
    return out


def _pick_release_assets(assets: list[dict], mode: str) -> tuple[dict | None, str]:
    """Select the best downloadable asset for the install mode and optional SHA256SUMS URL."""
    setup_asset = None
    portable_asset = None
    sums_url = ""
    for a in assets or []:
        if not isinstance(a, dict):
            continue
        name = str(a.get("name") or "")
        low = name.lower()
        dl = str(a.get("browser_download_url") or "")
        if not dl:
            continue
        if low in ("sha256sums.txt", "sha256sums"):
            sums_url = dl
        elif low.endswith(".exe") and ("setup" in low or "installer" in low):
            setup_asset = a
        elif low.endswith(".zip") and "portable" in low:
            portable_asset = a
        elif low.endswith(".exe") and setup_asset is None:
            setup_asset = a
        elif low.endswith(".zip") and portable_asset is None:
            portable_asset = a

    if mode == "installer":
        chosen = setup_asset or portable_asset
    else:
        chosen = portable_asset or setup_asset
    return chosen, sums_url


def _safe_extract_zip(zip_path: str, dest_dir: str) -> str:
    """Safely extract zip_path into dest_dir with zip-slip protection.
    Returns the effective root directory inside dest_dir (unwrapping a single top folder)."""
    os.makedirs(dest_dir, exist_ok=True)
    real_dest = os.path.realpath(dest_dir)
    with zipfile.ZipFile(zip_path, "r") as zf:
        for info in zf.infolist():
            name = info.filename.replace("\\", "/")
            if not name or name.startswith("/") or ".." in name.split("/"):
                raise ValueError(f"Unsafe zip entry path: {info.filename}")
            target = os.path.realpath(os.path.join(real_dest, name))
            if os.path.commonpath([real_dest, target]) != real_dest:
                raise ValueError(f"Zip path traversal detected: {info.filename}")
        zf.extractall(real_dest)

    entries = [e for e in os.listdir(real_dest) if e != "__MACOSX"]
    if len(entries) == 1:
        sole = os.path.join(real_dest, entries[0])
        if os.path.isdir(sole):
            return sole
    return real_dest


def _run_git(
    base_dir: str,
    args: list[str],
    *,
    proxy_url: str = "",
    timeout: float = 25.0,
) -> tuple[int, str, str]:
    env = os.environ.copy()
    env["GIT_TERMINAL_PROMPT"] = "0"
    env["LC_ALL"] = "C"
    px = str(proxy_url or "").strip()
    if px and px != "__DIRECT__":
        env["HTTP_PROXY"] = px
        env["HTTPS_PROXY"] = px
        env["http_proxy"] = px
        env["https_proxy"] = px
    creationflags = subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0
    try:
        cp = subprocess.run(
            ["git", *args],
            cwd=base_dir,
            env=env,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=timeout,
            creationflags=creationflags,
        )
        return cp.returncode, (cp.stdout or "").rstrip(), (cp.stderr or "").strip()
    except subprocess.TimeoutExpired:
        return -1, "", "git command timed out"
    except Exception as e:
        return -1, "", str(e)


def _ps_single_quote(s: str) -> str:
    return "'" + str(s).replace("'", "''") + "'"


def _spawn_detached_ps(script_text: str, prefix: str = "o2_update_") -> str:
    fd, ps1_path = tempfile.mkstemp(prefix=prefix, suffix=".ps1", text=True)
    with os.fdopen(fd, "w", encoding="utf-8-sig") as f:
        f.write(script_text)
    flags = 0
    if os.name == "nt":
        flags = (
            subprocess.CREATE_NEW_PROCESS_GROUP
            | subprocess.DETACHED_PROCESS
            | subprocess.CREATE_NO_WINDOW
        )
    subprocess.Popen(
        [
            "powershell.exe",
            "-NoProfile",
            "-ExecutionPolicy",
            "Bypass",
            "-WindowStyle",
            "Hidden",
            "-File",
            ps1_path,
        ],
        cwd=tempfile.gettempdir(),
        stdin=subprocess.DEVNULL,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        close_fds=True,
        creationflags=flags,
    )
    return ps1_path


def _ps_stop_o2_block(base_dir: str, current_pid: int) -> str:
    q_base = _ps_single_quote(os.path.abspath(base_dir))
    return f"""
$BaseDir = {q_base}
$MainPid = {int(current_pid)}

# Wait up to 8s for graceful exit of main process
for ($i = 0; $i -lt 32; $i++) {{
    if (-not (Get-Process -Id $MainPid -ErrorAction SilentlyContinue)) {{ break }}
    Start-Sleep -Milliseconds 250
}}

# Stop any remaining O2 / Electron / Python processes rooted in BaseDir
try {{
    Get-CimInstance Win32_Process | Where-Object {{
        ($_.ProcessId -eq $MainPid) -or (
            ($_.Name -match '^(O2|electron|python|pythonw)\\.exe$') -and (
                ($_.ExecutablePath -and $_.ExecutablePath.StartsWith($BaseDir, [System.StringComparison]::OrdinalIgnoreCase)) -or
                ($_.CommandLine -and $_.CommandLine.IndexOf($BaseDir, [System.StringComparison]::OrdinalIgnoreCase) -ge 0)
            )
        )
    }} | ForEach-Object {{
        Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
    }}
}} catch {{}}
Start-Sleep -Milliseconds 900
"""


def _ps_launch_o2_block(base_dir: str, frozen: bool) -> str:
    q_base = _ps_single_quote(os.path.abspath(base_dir))
    if frozen:
        exe_path = _ps_single_quote(os.path.join(os.path.abspath(base_dir), "O2.exe"))
        return f"""
if (Test-Path {exe_path}) {{
    Start-Process -FilePath {exe_path} -WorkingDirectory {q_base}
}}
"""
    vbs_path = _ps_single_quote(os.path.join(os.path.abspath(base_dir), "O2.vbs"))
    bat_path = _ps_single_quote(os.path.join(os.path.abspath(base_dir), "O2.bat"))
    pyw_path = _ps_single_quote(os.path.join(os.path.abspath(base_dir), ".venv", "Scripts", "pythonw.exe"))
    srv_path = _ps_single_quote(os.path.join(os.path.abspath(base_dir), "src", "server.py"))
    return f"""
$env:ELECTRON_RUN_AS_NODE = $null
$env:CHROME_CRASHPAD_PIPE_NAME = $null
if (Test-Path {vbs_path}) {{
    Start-Process -FilePath 'wscript.exe' -ArgumentList @('//nologo', {vbs_path}) -WorkingDirectory {q_base}
}} elseif (Test-Path {bat_path}) {{
    Start-Process -FilePath 'cmd.exe' -ArgumentList @('/c', {bat_path}) -WorkingDirectory {q_base} -WindowStyle Hidden
}} elseif (Test-Path {pyw_path}) {{
    Start-Process -FilePath {pyw_path} -ArgumentList @({srv_path}) -WorkingDirectory {q_base}
}} else {{
    Start-Process -FilePath 'pythonw.exe' -ArgumentList @({srv_path}) -WorkingDirectory {q_base}
}}
"""


class UpdaterManager:
    """Direct in-app auto-updater supporting Windows Installer, Portable ZIP,
    Git checkout, and plain source installs."""

    def __init__(
        self,
        base_dir: str,
        user_data_dir: str,
        *,
        proxy_fn: Callable[[], str] | None = None,
        on_restart: Callable[[], None] | None = None,
    ) -> None:
        self.base_dir = os.path.abspath(base_dir)
        self.user_data_dir = os.path.abspath(user_data_dir)
        self.updates_dir = os.path.join(self.user_data_dir, "updates")
        self._proxy_fn = proxy_fn
        self._on_restart = on_restart
        self._lock = threading.RLock()
        self._cancel_ev = threading.Event()
        self._worker: threading.Thread | None = None

        self.mode = detect_install_mode(self.base_dir)
        self._state: dict = {
            "current_version": APP_VERSION,
            "install_mode": self.mode,
            "repo_url": GITHUB_REPO_URL,
            "stage": "idle",  # idle|checking|up_to_date|available|downloading|verifying|installing|restarting|error
            "stage_message": "",
            "has_update": False,
            "can_direct_update": True,
            "update_channel": "git" if self.mode == "git" else "release",
            "latest_version": "",
            "release_name": "",
            "release_notes": "",
            "release_url": f"{GITHUB_REPO_URL}/releases",
            "published_at": "",
            "asset_name": "",
            "asset_size": 0,
            "asset_url": "",
            "sums_url": "",
            "git_branch": "",
            "git_remote": "origin",
            "git_commit": "",
            "git_remote_commit": "",
            "commits_behind": 0,
            "commits_ahead": 0,
            "incoming_commits": [],
            "dirty_files": [],
            "source_archive_url": "",
            "downloaded_bytes": 0,
            "total_bytes": 0,
            "percent": 0.0,
            "speed_bps": 0,
            "can_cancel": False,
            "last_checked_at": 0,
            "error": "",
        }
        self._init_local_git_meta()

    def _get_proxy(self) -> str:
        if self._proxy_fn:
            try:
                px = str(self._proxy_fn() or "").strip()
                if px:
                    return px
            except Exception:
                pass
        try:
            ps = urllib.request.getproxies() or {}
            px = str(ps.get("https") or ps.get("http") or "").strip()
            if px:
                return px
        except Exception:
            pass
        return ""

    def _init_local_git_meta(self) -> None:
        if self.mode != "git":
            return
        rc_b, br, _ = _run_git(self.base_dir, ["rev-parse", "--abbrev-ref", "HEAD"], timeout=5)
        rc_c, commit, _ = _run_git(self.base_dir, ["rev-parse", "--short", "HEAD"], timeout=5)
        with self._lock:
            if rc_b == 0 and br and br != "HEAD":
                self._state["git_branch"] = br
            if rc_c == 0 and commit:
                self._state["git_commit"] = commit

    def status(self) -> dict:
        with self._lock:
            out = dict(self._state)
            out["incoming_commits"] = list(self._state.get("incoming_commits") or [])
            out["dirty_files"] = list(self._state.get("dirty_files") or [])
            return out

    def _set_state(self, **patch) -> None:
        with self._lock:
            self._state.update(patch)

    def _fetch_latest_release(self, proxy_url: str) -> tuple[dict | None, str, bool]:
        """Return (release_dict_or_none, error_msg, no_releases_yet)."""
        api_url = f"https://api.github.com/repos/{GITHUB_OWNER}/{GITHUB_REPO}/releases?per_page=5"
        code, list_data, err = _http_get_json(api_url, proxy_url=proxy_url, timeout=10.0)
        if code == 200 and isinstance(list_data, list):
            published = [r for r in list_data if isinstance(r, dict) and not r.get("draft")]
            if not published:
                return None, "", True
            # Prefer latest stable release; fall back to latest prerelease
            stable = [r for r in published if not r.get("prerelease")]
            return (stable[0] if stable else published[0]), "", False
        if code == 404:
            return None, "", True
        return None, err or f"GitHub API HTTP {code}", False

    def _check_git_updates(self, proxy_url: str) -> dict:
        info = {
            "ok": False,
            "branch": "",
            "remote": "origin",
            "local_commit": "",
            "remote_commit": "",
            "commits_behind": 0,
            "commits_ahead": 0,
            "incoming_commits": [],
            "dirty_files": [],
            "error": "",
        }
        rc_b, br, err_b = _run_git(self.base_dir, ["rev-parse", "--abbrev-ref", "HEAD"], timeout=8)
        if rc_b != 0 or not br or br == "HEAD":
            info["error"] = err_b or "当前仓库处于游离 HEAD 状态，无法自动拉取"
            return info
        info["branch"] = br

        rc_c, local_c, _ = _run_git(self.base_dir, ["rev-parse", "--short", "HEAD"], timeout=8)
        info["local_commit"] = local_c if rc_c == 0 else ""

        rc_r, remotes, _ = _run_git(self.base_dir, ["remote"], timeout=8)
        rem_list = [r.strip() for r in remotes.splitlines() if r.strip()] if rc_r == 0 else []
        remote = "origin" if "origin" in rem_list else (rem_list[0] if rem_list else "")
        if not remote:
            info["error"] = "未配置 Git 远程仓库"
            return info
        info["remote"] = remote

        rc_f, _out_f, err_f = _run_git(
            self.base_dir,
            ["fetch", remote, br, "--quiet"],
            proxy_url=proxy_url,
            timeout=25,
        )
        if rc_f != 0:
            info["error"] = f"拉取远程分支信息失败：{err_f or '请检查网络或代理设置'}"
            return info

        ref = f"{remote}/{br}"
        rc_rc, remote_c, _ = _run_git(self.base_dir, ["rev-parse", "--short", ref], timeout=8)
        info["remote_commit"] = remote_c if rc_rc == 0 else ""

        rc_cnt, cnt_out, _ = _run_git(self.base_dir, ["rev-list", "--left-right", "--count", f"HEAD...{ref}"], timeout=8)
        if rc_cnt == 0 and cnt_out:
            parts = cnt_out.split()
            if len(parts) == 2:
                info["commits_ahead"] = int(parts[0] or 0)
                info["commits_behind"] = int(parts[1] or 0)

        if info["commits_behind"] > 0:
            rc_log, log_out, _ = _run_git(
                self.base_dir,
                ["log", f"HEAD..{ref}", "--pretty=format:%h\t%s\t%ci", "-n", "12"],
                timeout=8,
            )
            if rc_log == 0 and log_out:
                commits = []
                for line in log_out.splitlines():
                    p = line.split("\t", 2)
                    if len(p) >= 2:
                        commits.append({
                            "hash": p[0].strip(),
                            "subject": p[1].strip(),
                            "date": p[2].strip()[:19] if len(p) > 2 else "",
                        })
                info["incoming_commits"] = commits

        rc_st, st_out, _ = _run_git(self.base_dir, ["status", "--porcelain", "--untracked-files=no"], timeout=8)
        if rc_st == 0 and st_out:
            dirty = []
            for ln in st_out.splitlines():
                if len(ln) > 3:
                    dirty.append(ln[3:].strip())
            info["dirty_files"] = dirty[:20]

        info["ok"] = True
        return info

    def check(self) -> dict:
        with self._lock:
            cur_stage = self._state.get("stage")
            if cur_stage in ("downloading", "verifying", "installing", "restarting"):
                return self.status()
            self._state.update({
                "stage": "checking",
                "stage_message": "正在检查更新…",
                "error": "",
            })

        proxy_url = self._get_proxy()
        now_ts = int(time.time())

        # 1) Query GitHub Releases (and Git remote in parallel when in git mode)
        git_info: dict | None = None
        if self.mode == "git":
            with ThreadPoolExecutor(max_workers=2) as pool:
                f_rel = pool.submit(self._fetch_latest_release, proxy_url)
                f_git = pool.submit(self._check_git_updates, proxy_url)
                git_info = f_git.result()
                try:
                    rel, rel_err, no_releases = f_rel.result(timeout=12.0)
                except Exception as e:
                    rel, rel_err, no_releases = None, str(e), False
        else:
            rel, rel_err, no_releases = self._fetch_latest_release(proxy_url)

        latest_ver = ""
        rel_name = ""
        rel_notes = ""
        rel_url = f"{GITHUB_REPO_URL}/releases"
        pub_at = ""
        asset_name = ""
        asset_size = 0
        asset_url = ""
        sums_url = ""
        release_newer = False

        if rel:
            tag = str(rel.get("tag_name") or "").strip()
            latest_ver = tag.lstrip("vV")
            rel_name = str(rel.get("name") or tag).strip()
            rel_notes = str(rel.get("body") or "").strip()
            rel_url = str(rel.get("html_url") or rel_url).strip()
            pub_at = str(rel.get("published_at") or "").strip()
            release_newer = bool(latest_ver and is_newer_version(latest_ver, APP_VERSION))
            chosen, sums_url = _pick_release_assets(rel.get("assets") or [], self.mode)
            if chosen:
                asset_name = str(chosen.get("name") or "")
                asset_size = int(chosen.get("size") or 0)
                asset_url = str(chosen.get("browser_download_url") or "")

        # 2) Mode-specific check
        if self.mode == "git":
            assert git_info is not None
            if not git_info["ok"]:
                # If git failed AND release failed, report error
                if not rel:
                    self._set_state(
                        stage="error",
                        stage_message="",
                        last_checked_at=now_ts,
                        error=git_info["error"] or rel_err or "检查更新失败",
                    )
                    return self.status()

            behind = int(git_info.get("commits_behind") or 0)
            has_update = behind > 0 or release_newer
            stage = "available" if has_update else "up_to_date"
            msg = ""
            if behind > 0:
                msg = f"发现 {behind} 个新提交可更新"
            elif release_newer:
                msg = f"发现新版本 v{latest_ver}"
            else:
                msg = "当前已是最新版本"

            self._set_state(
                stage=stage,
                stage_message=msg,
                has_update=has_update,
                can_direct_update=bool(behind > 0 or asset_url),
                update_channel="git" if behind > 0 else ("release" if asset_url else "git"),
                latest_version=latest_ver or APP_VERSION,
                release_name=rel_name,
                release_notes=rel_notes,
                release_url=rel_url,
                published_at=pub_at,
                asset_name=asset_name,
                asset_size=asset_size,
                asset_url=asset_url,
                sums_url=sums_url,
                git_branch=git_info.get("branch") or self._state.get("git_branch") or "",
                git_remote=git_info.get("remote") or "origin",
                git_commit=git_info.get("local_commit") or self._state.get("git_commit") or "",
                git_remote_commit=git_info.get("remote_commit") or "",
                commits_behind=behind,
                commits_ahead=int(git_info.get("commits_ahead") or 0),
                incoming_commits=git_info.get("incoming_commits") or [],
                dirty_files=git_info.get("dirty_files") or [],
                last_checked_at=now_ts,
                error="",
            )
            return self.status()

        # Frozen (installer / portable) or plain source mode
        if rel_err and not no_releases:
            self._set_state(
                stage="error",
                stage_message="",
                last_checked_at=now_ts,
                error=f"无法连接 GitHub 检查更新：{rel_err}",
            )
            return self.status()

        source_archive_url = ""
        if self.mode == "source" and not release_newer:
            # Also check latest master commit for plain source zip users
            api_commit = f"https://api.github.com/repos/{GITHUB_OWNER}/{GITHUB_REPO}/commits/master"
            c_code, c_data, _ = _http_get_json(api_commit, proxy_url=proxy_url)
            if c_code == 200 and isinstance(c_data, dict):
                remote_sha = str(c_data.get("sha") or "")[:7]
                commit_msg = str(((c_data.get("commit") or {}).get("message") or "")).splitlines()[0]
                marker_path = os.path.join(self.base_dir, ".o2_commit")
                local_sha = ""
                if os.path.isfile(marker_path):
                    try:
                        local_sha = open(marker_path, encoding="utf-8").read().strip()[:7]
                    except OSError:
                        pass
                if remote_sha and local_sha and remote_sha != local_sha:
                    source_archive_url = f"{GITHUB_REPO_URL}/archive/refs/heads/master.zip"
                    self._set_state(
                        stage="available",
                        stage_message=f"发现最新源码更新 ({remote_sha})",
                        has_update=True,
                        can_direct_update=True,
                        update_channel="source_zip",
                        latest_version=APP_VERSION,
                        release_name=f"master @ {remote_sha}",
                        release_notes=commit_msg,
                        release_url=f"{GITHUB_REPO_URL}/commits/master",
                        git_commit=local_sha,
                        git_remote_commit=remote_sha,
                        source_archive_url=source_archive_url,
                        last_checked_at=now_ts,
                        error="",
                    )
                    return self.status()

        has_update = bool(release_newer)
        can_direct = bool(asset_url) if has_update else False
        if has_update:
            msg = f"发现新版本 v{latest_ver}"
        elif no_releases:
            msg = "当前已是最新版本（暂无更高 Release 版本）"
        else:
            msg = "当前已是最新版本"

        self._set_state(
            stage="available" if has_update else "up_to_date",
            stage_message=msg,
            has_update=has_update,
            can_direct_update=can_direct,
            update_channel="release",
            latest_version=latest_ver or APP_VERSION,
            release_name=rel_name,
            release_notes=rel_notes,
            release_url=rel_url,
            published_at=pub_at,
            asset_name=asset_name,
            asset_size=asset_size,
            asset_url=asset_url,
            sums_url=sums_url,
            source_archive_url=source_archive_url,
            last_checked_at=now_ts,
            error="",
        )
        return self.status()

    def cancel(self) -> dict:
        self._cancel_ev.set()
        with self._lock:
            if self._state.get("stage") in ("downloading", "verifying"):
                self._state.update({
                    "stage": "available" if self._state.get("has_update") else "idle",
                    "stage_message": "已取消更新",
                    "can_cancel": False,
                    "downloaded_bytes": 0,
                    "percent": 0.0,
                    "speed_bps": 0,
                })
        return self.status()

    def start_apply(self) -> tuple[bool, str, dict]:
        with self._lock:
            cur_stage = self._state.get("stage")
            if cur_stage in ("downloading", "verifying", "installing", "restarting"):
                return True, "更新任务正在进行中", self.status()
            if not self._state.get("has_update"):
                return False, "当前没有可用的更新，请先点击「检查更新」", self.status()
            if not self._state.get("can_direct_update"):
                return False, "该版本未附带可直接更新的安装包，请前往 GitHub Release 页面手动下载", self.status()
            self._cancel_ev.clear()
            self._state.update({
                "stage": "downloading",
                "stage_message": "正在准备更新…",
                "error": "",
                "downloaded_bytes": 0,
                "total_bytes": int(self._state.get("asset_size") or 0),
                "percent": 0.0,
                "speed_bps": 0,
                "can_cancel": True,
            })

        t = threading.Thread(target=self._apply_worker, daemon=True, name="o2-updater")
        self._worker = t
        t.start()
        return True, "已开始更新", self.status()

    def _download_file(self, url: str, dest_path: str, proxy_url: str) -> None:
        parsed = urllib.parse.urlparse(url)
        if parsed.scheme != "https":
            raise ValueError(f"Unsupported download scheme: {parsed.scheme}")
        os.makedirs(os.path.dirname(dest_path), exist_ok=True)
        tmp_path = dest_path + ".part"
        req = urllib.request.Request(
            url,
            headers={"User-Agent": f"O2-Updater/{APP_VERSION}"},
        )
        opener = _build_opener(proxy_url)
        t0 = time.monotonic()
        downloaded = 0
        with opener.open(req, timeout=30) as resp:
            total = int(resp.headers.get("Content-Length") or 0)
            if total > 0:
                self._set_state(total_bytes=total)
            with open(tmp_path, "wb") as f:
                last_report = 0.0
                while True:
                    if self._cancel_ev.is_set():
                        raise RuntimeError("__CANCELLED__")
                    chunk = resp.read(65536)
                    if not chunk:
                        break
                    f.write(chunk)
                    downloaded += len(chunk)
                    now = time.monotonic()
                    if now - last_report >= 0.15 or (total and downloaded >= total):
                        elapsed = max(0.05, now - t0)
                        speed = int(downloaded / elapsed)
                        pct = round((downloaded * 100.0 / total), 1) if total > 0 else 0.0
                        self._set_state(
                            downloaded_bytes=downloaded,
                            total_bytes=total or downloaded,
                            percent=min(100.0, pct),
                            speed_bps=speed,
                        )
                        last_report = now
        if self._cancel_ev.is_set():
            try:
                os.remove(tmp_path)
            except OSError:
                pass
            raise RuntimeError("__CANCELLED__")
        os.replace(tmp_path, dest_path)

    def _verify_checksum_if_available(self, file_path: str, asset_name: str, sums_url: str, proxy_url: str) -> None:
        if not sums_url:
            return
        self._set_state(stage="verifying", stage_message="正在校验安装包 SHA-256 完整性…", can_cancel=False)
        try:
            txt = _http_get_text(sums_url, proxy_url=proxy_url, timeout=15)
        except Exception:
            # Do not block update if optional SHA256SUMS fetch transiently fails
            return
        table = _parse_sha256sums(txt)
        expected = table.get(os.path.basename(asset_name).lower())
        if not expected:
            return
        actual = _sha256_file(file_path)
        if actual != expected:
            try:
                os.remove(file_path)
            except OSError:
                pass
            raise RuntimeError(f"文件 SHA-256 校验失败（预期 {expected[:12]}…，实际 {actual[:12]}…），已中止更新")

    def _trigger_restart(self) -> None:
        self._set_state(
            stage="restarting",
            stage_message="更新已就绪，正在重启 O2…",
            percent=100.0,
            can_cancel=False,
        )
        if self._on_restart:
            def _delayed():
                time.sleep(1.2)
                try:
                    self._on_restart()
                except Exception:
                    os._exit(0)
            threading.Thread(target=_delayed, daemon=True).start()

    def _apply_git_update(self, snap: dict, proxy_url: str) -> None:
        branch = snap.get("git_branch") or "master"
        remote = snap.get("git_remote") or "origin"
        self._set_state(
            stage="downloading",
            stage_message=f"正在从 {remote}/{branch} 拉取最新代码…",
            percent=15.0,
            can_cancel=False,
        )

        _, old_head, _ = _run_git(self.base_dir, ["rev-parse", "HEAD"], timeout=8)
        dirty = list(snap.get("dirty_files") or [])
        stashed = False
        if dirty:
            self._set_state(stage_message="检测到本地已修改文件，正在安全暂存 (git stash)…", percent=25.0)
            rc_s, _so, err_s = _run_git(
                self.base_dir,
                ["stash", "push", "-m", f"o2-auto-update-{int(time.time())}"],
                timeout=15,
            )
            if rc_s != 0:
                raise RuntimeError(f"暂存本地修改失败，请先提交或还原修改：{err_s}")
            stashed = True

        rc_p, _po, err_p = _run_git(
            self.base_dir,
            ["pull", "--ff-only", remote, branch],
            proxy_url=proxy_url,
            timeout=60,
        )
        if rc_p != 0:
            if stashed:
                _run_git(self.base_dir, ["stash", "pop"], timeout=15)
            raise RuntimeError(f"代码拉取失败（可能存在分支分叉）：{err_p}")

        if stashed:
            _run_git(self.base_dir, ["stash", "pop"], timeout=15)

        _, new_head, _ = _run_git(self.base_dir, ["rev-parse", "HEAD"], timeout=8)
        changed_files: list[str] = []
        if old_head and new_head and old_head != new_head:
            rc_d, d_out, _ = _run_git(self.base_dir, ["diff", "--name-only", old_head, new_head], timeout=10)
            if rc_d == 0 and d_out:
                changed_files = [x.strip().replace("\\", "/") for x in d_out.splitlines() if x.strip()]

        self._set_state(stage="installing", stage_message="代码已更新，正在检查依赖与前端构建…", percent=65.0)
        creationflags = subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0
        env = os.environ.copy()
        if proxy_url and proxy_url != "__DIRECT__":
            env["HTTP_PROXY"] = proxy_url
            env["HTTPS_PROXY"] = proxy_url

        if "requirements.txt" in changed_files:
            req_file = os.path.join(self.base_dir, "requirements.txt")
            if os.path.isfile(req_file):
                self._set_state(stage_message="正在同步 Python 依赖 (requirements.txt)…", percent=72.0)
                subprocess.run(
                    [sys.executable, "-m", "pip", "install", "-r", req_file, "--quiet"],
                    cwd=self.base_dir,
                    env=env,
                    timeout=300,
                    creationflags=creationflags,
                )

        web_dir = os.path.join(self.base_dir, "src", "web")
        web_src_changed = any(f.startswith("src/web/src/") for f in changed_files)
        web_pkg_changed = any(f in ("src/web/package.json", "src/web/package-lock.json") for f in changed_files)
        web_bundle_committed = "src/web/app.js" in changed_files

        if web_pkg_changed and shutil.which("npm") and os.path.isdir(web_dir):
            self._set_state(stage_message="正在安装前端依赖 (npm install)…", percent=80.0)
            subprocess.run(
                ["npm", "install", "--no-audit", "--no-fund"],
                cwd=web_dir,
                env=env,
                timeout=240,
                creationflags=creationflags,
            )

        if web_src_changed and not web_bundle_committed and shutil.which("node") and os.path.isfile(os.path.join(web_dir, "build.js")):
            self._set_state(stage_message="正在重新构建前端资源…", percent=88.0)
            subprocess.run(
                ["node", "build.js"],
                cwd=web_dir,
                env=env,
                timeout=120,
                creationflags=creationflags,
            )

        self._set_state(stage_message="正在准备重启应用…", percent=95.0)
        ps_script = (
            "$ErrorActionPreference = 'SilentlyContinue'\n"
            + _ps_stop_o2_block(self.base_dir, os.getpid())
            + _ps_launch_o2_block(self.base_dir, frozen=False)
            + "\nRemove-Item -LiteralPath $MyInvocation.MyCommand.Path -Force -ErrorAction SilentlyContinue\n"
        )
        _spawn_detached_ps(ps_script, prefix="o2_git_restart_")
        self._trigger_restart()

    def _apply_installer_update(self, snap: dict, proxy_url: str) -> None:
        asset_url = str(snap.get("asset_url") or "")
        asset_name = str(snap.get("asset_name") or f"O2-v{snap.get('latest_version') or 'latest'}-setup.exe")
        dest_exe = os.path.join(self.updates_dir, asset_name)

        self._set_state(stage="downloading", stage_message=f"正在下载安装程序 {asset_name}…", can_cancel=True)
        self._download_file(asset_url, dest_exe, proxy_url)
        self._verify_checksum_if_available(dest_exe, asset_name, str(snap.get("sums_url") or ""), proxy_url)

        self._set_state(stage="installing", stage_message="正在启动静默升级安装程序…", percent=96.0, can_cancel=False)
        q_exe = _ps_single_quote(dest_exe)
        q_base = _ps_single_quote(self.base_dir)
        ps_script = (
            "$ErrorActionPreference = 'SilentlyContinue'\n"
            + _ps_stop_o2_block(self.base_dir, os.getpid())
            + f"""
$proc = Start-Process -FilePath {q_exe} -ArgumentList @('/SILENT', '/SUPPRESSMSGBOXES', '/NORESTART', '/CLOSEAPPLICATIONS', ('/DIR=' + {q_base})) -PassThru -Wait
Start-Sleep -Milliseconds 600
"""
            + _ps_launch_o2_block(self.base_dir, frozen=True)
            + f"""
Remove-Item -LiteralPath {q_exe} -Force -ErrorAction SilentlyContinue
Remove-Item -LiteralPath $MyInvocation.MyCommand.Path -Force -ErrorAction SilentlyContinue
"""
        )
        _spawn_detached_ps(ps_script, prefix="o2_setup_upgrade_")
        self._trigger_restart()

    def _apply_zip_update(self, snap: dict, proxy_url: str, *, is_source_archive: bool = False) -> None:
        dl_url = str(snap.get("source_archive_url") if is_source_archive else snap.get("asset_url"))
        asset_name = str(snap.get("asset_name") or f"O2-v{snap.get('latest_version') or 'latest'}.zip")
        if is_source_archive:
            asset_name = f"O2-source-{snap.get('git_remote_commit') or 'master'}.zip"
        dest_zip = os.path.join(self.updates_dir, asset_name)

        self._set_state(stage="downloading", stage_message=f"正在下载更新包 {asset_name}…", can_cancel=True)
        self._download_file(dl_url, dest_zip, proxy_url)
        if not is_source_archive:
            self._verify_checksum_if_available(dest_zip, asset_name, str(snap.get("sums_url") or ""), proxy_url)

        self._set_state(stage="installing", stage_message="正在解压更新包…", percent=92.0, can_cancel=False)
        staging_parent = os.path.join(self.updates_dir, f"staging_{int(time.time())}")
        if os.path.isdir(staging_parent):
            shutil.rmtree(staging_parent, ignore_errors=True)
        staging_root = _safe_extract_zip(dest_zip, staging_parent)

        if is_source_archive and snap.get("git_remote_commit"):
            try:
                with open(os.path.join(staging_root, ".o2_commit"), "w", encoding="utf-8") as mf:
                    mf.write(str(snap.get("git_remote_commit")))
            except OSError:
                pass

        preserve_arr = ",".join(_ps_single_quote(x) for x in sorted(_USER_PRESERVE_NAMES))
        q_stage = _ps_single_quote(staging_root)
        q_stage_parent = _ps_single_quote(staging_parent)
        q_zip = _ps_single_quote(dest_zip)
        q_base = _ps_single_quote(self.base_dir)
        frozen = getattr(sys, "frozen", False)

        ps_script = (
            "$ErrorActionPreference = 'SilentlyContinue'\n"
            + _ps_stop_o2_block(self.base_dir, os.getpid())
            + f"""
$StageRoot = {q_stage}
$TargetRoot = {q_base}
$Preserve = @({preserve_arr})

# Replace _internal cleanly for frozen builds so stale PyInstaller binaries do not accumulate
if (Test-Path (Join-Path $StageRoot '_internal')) {{
    $oldInt = Join-Path $TargetRoot '_internal'
    if (Test-Path $oldInt) {{
        Remove-Item -LiteralPath $oldInt -Recurse -Force -ErrorAction SilentlyContinue
    }}
}}

Get-ChildItem -LiteralPath $StageRoot -Force | ForEach-Object {{
    if ($Preserve -contains $_.Name) {{ return }}
    $dst = Join-Path $TargetRoot $_.Name
    if ($_.PSIsContainer) {{
        if (-not (Test-Path $dst)) {{ New-Item -ItemType Directory -Path $dst -Force | Out-Null }}
        Copy-Item -Path (Join-Path $_.FullName '*') -Destination $dst -Recurse -Force -ErrorAction SilentlyContinue
    }} else {{
        Copy-Item -LiteralPath $_.FullName -Destination $dst -Force -ErrorAction SilentlyContinue
    }}
}}
Start-Sleep -Milliseconds 500
"""
            + _ps_launch_o2_block(self.base_dir, frozen=frozen)
            + f"""
Remove-Item -LiteralPath {q_stage_parent} -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -LiteralPath {q_zip} -Force -ErrorAction SilentlyContinue
Remove-Item -LiteralPath $MyInvocation.MyCommand.Path -Force -ErrorAction SilentlyContinue
"""
        )
        _spawn_detached_ps(ps_script, prefix="o2_zip_upgrade_")
        self._trigger_restart()

    def _apply_worker(self) -> None:
        try:
            snap = self.status()
            proxy_url = self._get_proxy()
            channel = snap.get("update_channel") or ""
            asset_name = str(snap.get("asset_name") or "").lower()

            if self.mode == "git" and (channel == "git" or int(snap.get("commits_behind") or 0) > 0):
                self._apply_git_update(snap, proxy_url)
            elif channel == "source_zip" and snap.get("source_archive_url"):
                self._apply_zip_update(snap, proxy_url, is_source_archive=True)
            elif asset_name.endswith(".exe") and snap.get("asset_url"):
                self._apply_installer_update(snap, proxy_url)
            elif snap.get("asset_url"):
                self._apply_zip_update(snap, proxy_url, is_source_archive=False)
            else:
                raise RuntimeError("没有可用的直接更新源")
        except Exception as e:
            if str(e) == "__CANCELLED__":
                return
            self._set_state(
                stage="error",
                stage_message="",
                can_cancel=False,
                error=str(e),
            )
