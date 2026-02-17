@echo off
setlocal

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0windows.ps1"
set EXITCODE=%ERRORLEVEL%

if not "%EXITCODE%"=="0" (
  echo Script failed with exit code %EXITCODE%
)

exit /b %EXITCODE%
