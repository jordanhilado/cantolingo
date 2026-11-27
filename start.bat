@echo off
rem Starts CantoLingo so your phone can reach it over your network or tailnet.
rem Double-click this file, or run it from a terminal.
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get it from https://nodejs.org and run this again.
  pause
  exit /b 1
)
node server.js --lan
pause
