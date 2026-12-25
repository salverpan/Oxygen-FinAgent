from __future__ import annotations

import hashlib
import os
import shutil
import subprocess
import sys
import tempfile
import zipfile

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, "dist")


def _default_app_version() -> str:
    sys.path.insert(0, os.path.join(ROOT, "src"))
    try:
        from version import APP_VERSION
        return str(APP_VERSION).strip() or "0.1.0"
    except Exception:
        return "0.1.0"


APP_VERSION = os.environ.get("O2_VERSION", "").strip() or _default_app_version()
ISCC_CANDIDATES = [
    os.path.join(os.environ.get("ProgramFiles(x86)", r"C:\Program Files (x86)"), "Inno Setup 6", "ISCC.exe"),
    os.path.join(os.environ.get("ProgramFiles", r"C:\Program Files"), "Inno Setup 6", "ISCC.exe"),
    os.path.join(os.environ.get("LOCALAPPDATA", ""), "Programs", "Inno Setup 6", "ISCC.exe"),
]


def ensure_icon() -> str:
    path = os.path.join(ROOT, "assets", "app.ico")
    if os.path.isfile(path):
        return path
    raise FileNotFoundError(f"Missing app icon: {path}")


def find_iscc() -> str:
    for p in ISCC_CANDIDATES:
        if p and os.path.isfile(p):
            return p
    found = shutil.which("iscc")
    if found:
        return found
    raise FileNotFoundError("Inno Setup 6 (ISCC.exe) not found.")


def folder_mb(path: str) -> float:
    if os.path.isfile(path):
        return os.path.getsize(path) / 1024 / 1024
    total = 0
    for r, _d, fs in os.walk(path):
        for f in fs:
            total += os.path.getsize(os.path.join(r, f))
    return total / 1024 / 1024


def sha256_file(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        while True:
            chunk = f.read(1024 * 1024)
            if not chunk:
                break
            h.update(chunk)
    return h.hexdigest()


def bundle_electron_runtime(app_dir: str) -> None:
    """Copy minimal Electron 35 desktop runtime into dist/O2/desktop/ so O2.exe
    launches the native Chromium shell & Browser-Use out of the box."""
    src_desk = os.path.join(ROOT, "desktop")
    dst_desk = os.path.join(app_dir, "desktop")
    if os.path.isdir(dst_desk):
        shutil.rmtree(dst_desk)
    os.makedirs(dst_desk, exist_ok=True)

    for fname in ("main.js", "preload.js", "aria-inject.js", "package.json"):
        src_f = os.path.join(src_desk, fname)
        if os.path.isfile(src_f):
            shutil.copy2(src_f, os.path.join(dst_desk, fname))

    src_elec = os.path.join(src_desk, "node_modules", "electron", "dist")
    dst_elec = os.path.join(dst_desk, "node_modules", "electron", "dist")
    if os.path.isdir(src_elec):
        shutil.copytree(src_elec, dst_elec)
        # Keep only EN/ZH Chromium locales to optimize package size & startup I/O
        loc_dir = os.path.join(dst_elec, "locales")
        keep_locales = {"en-US.pak", "en-GB.pak", "zh-CN.pak", "zh-TW.pak"}
        if os.path.isdir(loc_dir):
            for fn in os.listdir(loc_dir):
                if fn not in keep_locales:
                    try:
                        os.remove(os.path.join(loc_dir, fn))
                    except OSError:
                        pass
        print(f"Bundled Electron runtime: {folder_mb(dst_desk):.1f} MB")
    else:
        print("[WARN] Electron dist not found; packaged app will fall back to WebView2.")


def build_web_frontend() -> None:
    """Rebuild src/web bundle (app.js, chunks/, styles/shadcn.css) before packaging."""
    web_dir = os.path.join(ROOT, "src", "web")
    build_js = os.path.join(web_dir, "build.js")
    node_exe = shutil.which("node")
    if node_exe and os.path.isfile(build_js):
        print("Building web frontend (node build.js) ...")
        subprocess.check_call([node_exe, "build.js"], cwd=web_dir)


def bundle_quant_worker(app_dir: str) -> bool:
    """Build standalone, relocatable quant_worker.exe from .venv_quant and embed it
    into dist/O2/quant_worker/ so Quant Lab works out of the box with zero Python setup."""
    qpy = os.path.join(ROOT, ".venv_quant", "Scripts", "python.exe")
    qspec = os.path.join(ROOT, "quant_worker.spec")
    if not (os.path.isfile(qpy) and os.path.isfile(qspec)):
        print("[WARN] .venv_quant or quant_worker.spec not found; skipping built-in quant_worker.")
        return False

    built_dir = os.path.join(DIST, "quant_worker")
    if os.path.isdir(built_dir):
        shutil.rmtree(built_dir)

    print("Building built-in Quant Lab worker (quant_worker.spec) ...")
    subprocess.check_call([qpy, "-m", "PyInstaller", "--noconfirm", "--clean", qspec], cwd=ROOT)

    dst_qdir = os.path.join(app_dir, "quant_worker")
    if os.path.isdir(dst_qdir):
        shutil.rmtree(dst_qdir)
    shutil.move(built_dir, dst_qdir)
    print(f"Bundled built-in Quant Lab worker: {folder_mb(dst_qdir):.1f} MB")
    return True


def bundle_quant_addon(app_dir: str) -> None:
    """Copy lightweight Python quant worker scripts & 1-click installer so binary
    release users can optionally activate the isolated .venv_quant Quant Lab."""
    for fname in ("install_quant.bat", "requirements-quant.txt", "LICENSE"):
        src_f = os.path.join(ROOT, fname)
        if os.path.isfile(src_f):
            shutil.copy2(src_f, os.path.join(app_dir, fname))

    src_dir = os.path.join(ROOT, "src")
    dst_qsrc = os.path.join(app_dir, "quant_src")
    if os.path.isdir(dst_qsrc):
        shutil.rmtree(dst_qsrc)
    os.makedirs(dst_qsrc, exist_ok=True)

    for fn in os.listdir(src_dir):
        if fn.endswith(".py"):
            shutil.copy2(os.path.join(src_dir, fn), os.path.join(dst_qsrc, fn))

    src_hub = os.path.join(src_dir, "data_hub")
    if os.path.isdir(src_hub):
        shutil.copytree(
            src_hub,
            os.path.join(dst_qsrc, "data_hub"),
            ignore=shutil.ignore_patterns("__pycache__", "*.pyc"),
        )


def write_quickstart(app_dir: str, has_builtin_quant: bool = True) -> None:
    q_en = (
        "4. Built-in Quant Lab (VectorBT + LightGBM + 80 Factors + DuckDB PIT Warehouse) works out of the box.\n"
        if has_builtin_quant
        else "4. (Optional) Run install_quant.bat in this folder to enable the VectorBT/LightGBM Quant Lab.\n"
    )
    q_zh = (
        "4. 已内置量化实验舱（VectorBT + LightGBM + 80 因子 + DuckDB 数仓），开箱即用无需额外安装 Python。\n"
        if has_builtin_quant
        else "4. （可选）双击本目录下的 install_quant.bat，可一键安装独立量化实验舱环境 (.venv_quant)。\n"
    )
    text = (
        f"O2 v{APP_VERSION} — Quick Start / 快速上手\n"
        "============================================================\n\n"
        "[English]\n"
        "1. Launch O2.exe (or from Start Menu / Desktop shortcut).\n"
        "2. 13 free market data providers & 84 multilingual news feeds work out of the box.\n"
        "3. Open Settings -> Providers to add your LLM API key (OpenAI / DeepSeek / Anthropic / Gemini).\n"
        + q_en +
        "5. Switch language (English / 简体中文) or Light/Dark theme anytime in Settings -> General.\n\n"
        "[简体中文]\n"
        "1. 双击 O2.exe（或从开始菜单/桌面快捷方式）启动。\n"
        "2. 内置 13 个免费行情源与 84 路四语种新闻流，开箱即用。\n"
        "3. 打开「设置 -> 提供商」，填入您自己的大模型 API Key 即可解锁 AI 智能体。\n"
        + q_zh +
        "5. 在「设置 -> 通用」中可随时热切换中/英文界面与浅色/深色主题。\n"
    )
    with open(os.path.join(app_dir, "README-QuickStart.txt"), "w", encoding="utf-8") as f:
        f.write(text)


def build_portable_zip(app_dir: str, out_zip: str) -> None:
    if os.path.isfile(out_zip):
        os.remove(out_zip)
    print(f"Creating portable ZIP: {out_zip} ...")
    with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for root, _dirs, files in os.walk(app_dir):
            for fn in files:
                abs_p = os.path.join(root, fn)
                rel_p = os.path.relpath(abs_p, app_dir)
                zf.write(abs_p, os.path.join("O2", rel_p))
    print(f"Portable ZIP ready: {folder_mb(out_zip):.1f} MB  {out_zip}")


def main() -> None:
    skip_electron = "--no-electron" in sys.argv[1:]
    skip_quant = "--no-quant" in sys.argv[1:]
    ensure_icon()
    build_web_frontend()

    # Clean stale docs_pack so public releases never accidentally bundle private docs
    docs_pack_root = os.path.join(ROOT, "build", "docs_pack")
    if os.path.isdir(docs_pack_root):
        shutil.rmtree(docs_pack_root)

    app_dir = os.path.join(DIST, "O2")
    if os.path.isdir(app_dir):
        shutil.rmtree(app_dir)

    py = os.path.join(ROOT, ".venv", "Scripts", "python.exe")
    spec = os.path.join(ROOT, "build.spec")
    env = dict(os.environ)
    env["O2_INCLUDE_DB"] = "0"
    subprocess.check_call([py, "-m", "PyInstaller", "--noconfirm", "--clean", spec], cwd=ROOT, env=env)

    if not skip_electron:
        bundle_electron_runtime(app_dir)
    # Trim unused jieba/lac_small data to reduce package footprint
    lac_dir = os.path.join(app_dir, "_internal", "jieba", "lac_small")
    if os.path.isdir(lac_dir):
        shutil.rmtree(lac_dir, ignore_errors=True)
    has_builtin_quant = False
    if not skip_quant:
        has_builtin_quant = bundle_quant_worker(app_dir)
    bundle_quant_addon(app_dir)
    write_quickstart(app_dir, has_builtin_quant=has_builtin_quant)
    print(f"Uncompressed app dir: {folder_mb(app_dir):.1f} MB  {app_dir}")

    base_name = f"O2-v{APP_VERSION}-win-x64"
    portable_zip = os.path.join(DIST, f"{base_name}-portable.zip")
    setup_base = f"{base_name}-setup"
    setup_exe = os.path.join(DIST, f"{setup_base}.exe")

    build_portable_zip(app_dir, portable_zip)

    iscc = find_iscc()
    tmp_iscc_out = tempfile.mkdtemp(prefix="o2_iscc_out_")
    try:
        subprocess.check_call(
            [
                iscc,
                f"/DMyAppVersion={APP_VERSION}",
                f"/DOutputBaseFilename={setup_base}",
                f"/O{tmp_iscc_out}",
                os.path.join(ROOT, "setup.iss"),
            ],
            cwd=ROOT,
        )
        built_setup = os.path.join(tmp_iscc_out, f"{setup_base}.exe")
        if os.path.isfile(built_setup):
            if os.path.isfile(setup_exe):
                os.remove(setup_exe)
            shutil.move(built_setup, setup_exe)
            print(f"Installer EXE ready: {folder_mb(setup_exe):.1f} MB  {setup_exe}")
    finally:
        shutil.rmtree(tmp_iscc_out, ignore_errors=True)

    # Generate SHA256SUMS.txt for GitHub Release verification
    checksums = []
    for p in (setup_exe, portable_zip):
        if os.path.isfile(p):
            checksums.append(f"{sha256_file(p)}  {os.path.basename(p)}")
    sums_path = os.path.join(DIST, "SHA256SUMS.txt")
    with open(sums_path, "w", encoding="utf-8") as f:
        f.write("\n".join(checksums) + "\n")
    print("SHA256SUMS.txt written:")
    for line in checksums:
        print(" ", line)


if __name__ == "__main__":
    main()
