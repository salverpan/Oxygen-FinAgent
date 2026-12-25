import os
import sys

from PyInstaller.utils.hooks import (
    collect_data_files,
    collect_dynamic_libs,
    collect_submodules,
)

BASE = os.path.dirname(os.path.abspath(SPEC))
SRC = os.path.join(BASE, "src")
WEB = os.path.join(BASE, "src", "web")
ICON = os.path.join(BASE, "assets", "app.ico")
VER = os.path.join(BASE, "version_info.txt")

if SRC not in sys.path:
    sys.path.insert(0, SRC)

datas = [
    (os.path.join(WEB, "index.html"), "web"),
    (os.path.join(WEB, "app.js"), "web"),
    (os.path.join(WEB, "favicon.ico"), "web"),
    (os.path.join(WEB, "vendor"), os.path.join("web", "vendor")),
]
if os.path.isdir(os.path.join(WEB, "chunks")):
    datas.append((os.path.join(WEB, "chunks"), os.path.join("web", "chunks")))
if os.path.isdir(os.path.join(WEB, "styles")):
    datas.append((os.path.join(WEB, "styles"), os.path.join("web", "styles")))

db_file = os.path.join(BASE, "data", "o2.sqlite")
if os.environ.get("O2_INCLUDE_DB", "0") == "1" and os.path.isfile(db_file):
    datas.append((db_file, "data"))

datas += [
    x for x in collect_data_files("jieba")
    if "lac_small" not in x[0].replace("\\", "/")
    and "/analyse/" not in x[0].replace("\\", "/")
    and "\\analyse\\" not in x[0]
]
datas += collect_data_files("webview")
datas += collect_data_files("certifi")
datas += collect_data_files("curl_cffi")
datas += collect_data_files("trafilatura")
datas += collect_data_files("dateparser")

binaries = []
binaries += collect_dynamic_libs("webview")
binaries += collect_dynamic_libs("curl_cffi")
binaries += collect_dynamic_libs("pyarrow")
binaries += collect_dynamic_libs("duckdb")
binaries += collect_dynamic_libs("usearch")
binaries += collect_dynamic_libs("tantivy")

hiddenimports = [
    # Local O2 core modules
    "agent",
    "api_tool",
    "attach",
    "brief_context",
    "browser_tool",
    "build",
    "catalog",
    "chunk",
    "config",
    "embed",
    "extract",
    "geo_intel",
    "ingest",
    "market_data",
    "market_tool",
    "news",
    "news_attribution",
    "news_engine",
    "news_tool",
    "normalize",
    "ocr_all",
    "ocr_cloud",
    "providers",
    "quant_engine",
    "quant_factors",
    "quant_store",
    "quant_sync",
    "risk_radar",
    "search",
    "shell_tool",
    "unified_db",
    "updater",
    "version",
    "web_search_tool",
    "widget_runtime",
    "widget_tool",
    # Data Hub package & all providers
    *collect_submodules("data_hub"),
    # Third-party runtime dependencies
    "numpy",
    "pandas",
    "duckdb",
    "pyarrow",
    "pyarrow.compute",
    "pyarrow.parquet",
    "networkx",
    "httpx",
    "curl_cffi",
    "curl_cffi.requests",
    "requests",
    "truststore",
    "certifi",
    "charset_normalizer",
    "xxhash",
    "usearch",
    "usearch.index",
    "tantivy",
    "jieba",
    "trafilatura",
    "dateparser",
    "lxml",
    "lxml.etree",
    "lxml.html",
    "yaml",
    "pymupdf",
    "fitz",
    "docx",
    "PIL",
    "PIL.Image",
    "win32com.client",
    "pythoncom",
    "pywintypes",
    "webview",
    "webview.platforms.winforms",
    "webview.platforms.edgechromium",
    "webview.platforms.win32",
    "clr",
    "clr_loader",
    "pythonnet",
    "bottle",
    "proxy_tools",
    "cffi",
]

a = Analysis(
    [os.path.join(SRC, "server.py")],
    pathex=[SRC],
    binaries=binaries,
    datas=datas,
    hiddenimports=hiddenimports,
    hookspath=[],
    runtime_hooks=[],
    excludes=[
        "tkinter",
        "matplotlib",
        "scipy",
        "PyQt5",
        "PySide2",
        "onnxruntime",
        "cv2",
        "rapidocr_onnxruntime",
        "torch",
        "transformers",
        "safetensors",
        "tokenizers",
        "sentencepiece",
        "huggingface_hub",
        "sympy",
        "IPython",
        "pytest",
        "setuptools",
        "pymupdf4llm",
        "webview.platforms.android",
        "webview.platforms.qt",
        "webview.platforms.gtk",
        "webview.platforms.cocoa",
    ],
    noarchive=False,
)

pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name="O2",
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    console=False,
    disable_windowed_traceback=False,
    icon=ICON if os.path.isfile(ICON) else None,
    version=VER if os.path.isfile(VER) else None,
)

coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=False,
    name="O2",
)
