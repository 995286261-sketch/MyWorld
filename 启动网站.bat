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

where pnpm >nul 2>nul
if errorlevel 1 (
  echo.
  echo pnpm was not found. Please install dependencies first, or ask Codex to help set it up.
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
pnpm exec vite --host 127.0.0.1 --port 5173 --strictPort

echo.
echo Preview server stopped.
pause
