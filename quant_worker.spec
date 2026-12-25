import os
import sys

from PyInstaller.utils.hooks import (
    collect_data_files,
    collect_dynamic_libs,
    collect_submodules,
)

BASE = os.path.dirname(os.path.abspath(SPEC))
SRC = os.path.join(BASE, "src")

if SRC not in sys.path:
    sys.path.insert(0, SRC)

datas = []
binaries = []

for pkg in (
    "certifi",
    "curl_cffi",
    "exchange_calendars",
    "lightgbm",
    "vectorbt",
    "alphalens",
    "baostock",
    "pytdx",
    "plotly",
    "matplotlib",
):
    try:
        datas += collect_data_files(pkg)
    except Exception:
        pass

for pkg in (
    "curl_cffi",
    "pyarrow",
    "duckdb",
    "lightgbm",
    "scipy",
    "sklearn",
    "llvmlite",
    "numba",
    "cvxpy",
):
    try:
        binaries += collect_dynamic_libs(pkg)
    except Exception:
        pass

hiddenimports = [
    # Local O2 quant & data modules
    "config",
    "market_data",
    "quant_engine",
    "quant_factors",
    "quant_store",
    "quant_sync",
    "unified_db",
    *collect_submodules("data_hub"),
    # Core scientific & quant runtime
    "numpy",
    "pandas",
    "scipy",
    "scipy.stats",
    "scipy.optimize",
    "scipy.special",
    "sklearn",
    "sklearn.ensemble",
    "sklearn.linear_model",
    "sklearn.preprocessing",
    "sklearn.metrics",
    "statsmodels",
    "statsmodels.api",
    "numba",
    "llvmlite",
    "duckdb",
    "pyarrow",
    "pyarrow.compute",
    "pyarrow.parquet",
    "exchange_calendars",
    "vectorbt",
    *collect_submodules("vectorbt"),
    "plotly",
    "lightgbm",
    "alphalens",
    *collect_submodules("alphalens"),
    "matplotlib",
    "seaborn",
    "empyrical",
    "cvxpy",
    "ta",
    "talib",
    "qlib",
    "baostock",
    "pytdx",
    "pytdx.hq",
    "curl_cffi",
    "curl_cffi.requests",
    "requests",
    "httpx",
    "certifi",
]

a = Analysis(
    [os.path.join(SRC, "quant_worker.py")],
    pathex=[SRC],
    binaries=binaries,
    datas=datas,
    hiddenimports=hiddenimports,
    hookspath=[],
    runtime_hooks=[],
    excludes=[
        "tkinter",
        "PyQt5",
        "PySide2",
        "IPython",
        "jupyter",
        "notebook",
        "pytest",
        "torch",
        "tensorflow",
        "dash",
    ],
    noarchive=False,
)

pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name="quant_worker",
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    console=True,
    disable_windowed_traceback=False,
)

coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=False,
    name="quant_worker",
)
