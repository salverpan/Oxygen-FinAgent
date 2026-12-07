@echo off
setlocal
cd /d "%~dp0"

echo ============================================================
echo   O2 Quant Lab Add-on Installer (.venv_quant)
echo   Installs VectorBT, LightGBM, Alphalens, DuckDB ^& Sync
echo ============================================================
echo.

where python >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Python 3.10+ was not found in PATH.
  echo Please install Python 3.10 or 3.11 from https://www.python.org/downloads/
  pause
  exit /b 1
)

if not exist ".venv_quant\Scripts\python.exe" (
  echo [1/3] Creating isolated virtual environment: .venv_quant ...
  python -m venv .venv_quant
  if errorlevel 1 (
    echo [ERROR] Failed to create .venv_quant.
    pause
    exit /b 1
  )
) else (
  echo [1/3] Reusing existing .venv_quant ...
)

echo [2/3] Upgrading pip ...
".venv_quant\Scripts\python.exe" -m pip install --upgrade pip

echo [3/3] Installing Quant Lab dependencies from requirements-quant.txt ...
".venv_quant\Scripts\pip.exe" install -r requirements-quant.txt
if errorlevel 1 (
  echo [WARN] Some optional packages failed to install. Check output above.
  pause
  exit /b 1
)

echo.
echo [DONE] O2 Quant Lab environment is ready! Restart O2 to use Backtest ^& Factors.
pause
exit /b 0
