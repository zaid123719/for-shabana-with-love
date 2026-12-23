@echo off
setlocal
cd /d "%~dp0"
title For Shabana, With Love - Local Preview

if not exist "index.html" (
  echo.
  echo ERROR: index.html was not found.
  echo Please extract the ZIP, open the extracted project folder,
  echo and run preview.bat from that folder.
  echo.
  pause
  exit /b 1
)

where py >nul 2>nul
if not errorlevel 1 (
  py -3 preview_server.py
  if not errorlevel 1 goto :done
  echo.
  echo The Python launcher could not start the preview. Trying "python"...
)

where python >nul 2>nul
if not errorlevel 1 (
  python preview_server.py
  if not errorlevel 1 goto :done
)

echo.
echo Python 3 was not found or could not be started.
echo Install Python 3 from https://www.python.org/downloads/
echo Then run preview.bat again.
echo.
pause
exit /b 1

:done
echo.
echo Preview server has stopped.
pause
