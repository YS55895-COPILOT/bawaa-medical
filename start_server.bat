@echo off
title BAWAA MEDICAL Development Server Launcher
echo Starting BAWAA MEDICAL Web Server...
powershell -ExecutionPolicy Bypass -File "%~dp0start_server.ps1"
pause
