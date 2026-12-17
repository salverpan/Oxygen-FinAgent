@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title O2 启动器

echo ============================================================
echo   O2 正在启动，请稍候...
echo   (首次启动约需 30~90 秒，请勿重复双击)
echo ============================================================
echo.

:: ---------- 1) 若 O2 服务已在运行：直接结束（窗口由服务自动打开） ----------
powershell -NoProfile -ExecutionPolicy Bypass -Command "try { $r = Invoke-WebRequest -Uri 'http://127.0.0.1:8765/api/ping' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } } catch {} ; exit 1" >nul 2>&1
if not errorlevel 1 (
  echo [O2] 检测到服务已在运行，正在显示窗口...
  goto done
)

:: ---------- 2) 清理本目录残留的旧进程，确保干净启动 ----------
powershell -NoProfile -ExecutionPolicy Bypass -Command "$root = (Resolve-Path '.').Path; Get-CimInstance Win32_Process | Where-Object { ($_.Name -match '^(pythonw?|electron)\.exe$') -and $_.CommandLine -and ($_.CommandLine.IndexOf($root, [System.StringComparison]::OrdinalIgnoreCase) -ge 0 -or $_.CommandLine -match 'src[\\/]server\.py') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }" >nul 2>&1
ping -n 2 127.0.0.1 >nul

:: ---------- 2.5) 语法预检：代码损坏时快速报错，避免白等 ----------
if exist ".venv\Scripts\python.exe" (
  ".venv\Scripts\python.exe" -X utf8 -m py_compile "src\server.py" >nul 2>&1
  if errorlevel 1 (
    echo.
    echo [错误] src\server.py 存在语法错误，无法启动。
    echo.
    ".venv\Scripts\python.exe" -X utf8 -m py_compile "src\server.py"
    pause
    exit /b 1
  )
)

:: ---------- 3) 后台启动服务（隐藏窗口） ----------
if exist "%~dp0O2.vbs" (
  start "" wscript //nologo "%~dp0O2.vbs"
) else if exist "%~dp0.venv\Scripts\pythonw.exe" (
  start "" "%~dp0.venv\Scripts\pythonw.exe" "%~dp0src\server.py"
) else (
  start "" pythonw "%~dp0src\server.py"
)

:: ---------- 4) 等待 HTTP 服务就绪（最长约 150 秒，带进度反馈） ----------
set /a tries=0
set /a max=75
:wait_up
set /a tries+=1
powershell -NoProfile -ExecutionPolicy Bypass -Command "try { $r = Invoke-WebRequest -Uri 'http://127.0.0.1:8765/api/ping' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } } catch {} ; exit 1" >nul 2>&1
if not errorlevel 1 (
  echo [O2]  服务已就绪。
  goto done
)
if %tries% geq %max% goto timeout
set /a mod=%tries% %% 5
if "%mod%"=="0" echo [O2]  正在启动中... %tries%/75
ping -n 2 127.0.0.1 >nul
goto wait_up

:done
echo.
echo [OK] O2 已启动，窗口将自动打开。
echo     关闭窗口即退出 O2。
exit /b 0

:: ---------- 5) 超时：显示启动日志尾部，方便排查 ----------
:timeout
echo.
echo [超时] O2 服务在约 150 秒内未就绪。
echo 最近启动日志 (%%LOCALAPPDATA%%\O2\startup.log)：
echo.
if exist "%LOCALAPPDATA%\O2\startup.log" (
  powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-Content -Encoding UTF8 -LiteralPath \"$env:LOCALAPPDATA\O2\startup.log\" -Tail 30 -ErrorAction SilentlyContinue"
)
echo.
echo 如果提示端口被占用，请关闭占用 8765 端口的其他程序后重试。
pause
exit /b 1