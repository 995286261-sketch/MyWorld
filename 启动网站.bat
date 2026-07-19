@echo off
chcp 65001 >nul
title MyWorld Portfolio Preview
cd /d "%~dp0"

echo.
echo ==========================================
echo   MyWorld Portfolio Preview
echo ==========================================
echo.
echo Checking local environment...

set "RUNNER="

where pnpm.cmd >nul 2>nul
if not errorlevel 1 (
  set "RUNNER=pnpm.cmd exec vite --host 127.0.0.1 --port 5173 --strictPort"
) else (
  where npx.cmd >nul 2>nul
  if not errorlevel 1 (
    set "RUNNER=npx.cmd vite --host 127.0.0.1 --port 5173 --strictPort"
  )
)

if "%RUNNER%"=="" (
  echo.
  echo Node.js command tools were not found.
  echo Please install Node.js, then double-click this launcher again.
  echo.
  pause
  exit /b 1
)

netstat -ano | findstr ":5173" | findstr "LISTENING" >nul 2>nul
if not errorlevel 1 (
  echo.
  echo Port 5173 is already running.
  echo Opening the site now. If it looks stale, close the old preview window and run this launcher again.
  start "" "http://127.0.0.1:5173/?from=launcher"
  echo.
  pause
  exit /b 0
)

echo.
echo Starting the website at:
echo http://127.0.0.1:5173/
echo.

start "" "http://127.0.0.1:5173/?from=launcher"
%RUNNER%

echo.
echo Preview server stopped.
pause
