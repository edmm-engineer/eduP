@echo off
setlocal EnableExtensions
cd /d "%~dp0"

title Portfolio Launcher

echo.
echo  ========================================
echo   Eduardo Portfolio - Local Server
echo  ========================================
echo.

REM Find Python (avoid Windows Store stub)
set "PYTHON_EXE="
if exist "%LocalAppData%\Programs\Python\Python314\python.exe" (
    set "PYTHON_EXE=%LocalAppData%\Programs\Python\Python314\python.exe"
)
if not defined PYTHON_EXE if exist "%LocalAppData%\Programs\Python\Python313\python.exe" (
    set "PYTHON_EXE=%LocalAppData%\Programs\Python\Python313\python.exe"
)
if not defined PYTHON_EXE if exist "%LocalAppData%\Programs\Python\Python312\python.exe" (
    set "PYTHON_EXE=%LocalAppData%\Programs\Python\Python312\python.exe"
)
if not defined PYTHON_EXE (
    where py >nul 2>&1 && set "PYTHON_EXE=py -3"
)
if not defined PYTHON_EXE (
    where python >nul 2>&1 && set "PYTHON_EXE=python"
)

if not defined PYTHON_EXE (
    echo ERROR: Python not found.
    echo Install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)

echo Using: %PYTHON_EXE%
echo.

REM Stop old servers on common ports
for %%P in (5500 5501 8080 8000) do (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":%%P" ^| findstr "LISTENING"') do (
        taskkill /F /PID %%a >nul 2>&1
    )
)

if exist server-url.txt del /f /q server-url.txt

echo Starting server...
start "Portfolio Server - DO NOT CLOSE" cmd /k pushd "%~dp0" ^&^& %PYTHON_EXE% serve.py --open

echo Waiting for server to start...
set /a WAIT=0
:WAIT_LOOP
if exist server-url.txt goto OPEN_BROWSER
ping 127.0.0.1 -n 2 >nul
set /a WAIT+=1
if %WAIT% LSS 20 goto WAIT_LOOP

echo.
echo ERROR: Server did not start in time.
echo Check the "Portfolio Server" window for error messages.
echo.
pause
exit /b 1

:OPEN_BROWSER
set /p SITE_URL=<server-url.txt
echo.
echo Portfolio ready at: %SITE_URL%
echo Opening browser...
start "" "%SITE_URL%"
echo.
echo If the browser did not open, copy this URL:
echo   %SITE_URL%
echo.
timeout /t 8
exit /b 0
