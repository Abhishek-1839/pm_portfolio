@echo off
rem Double-click to start the portfolio on http://localhost:3000
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies, this only happens once...
  call npm install
  if errorlevel 1 (
    echo.
    echo Install failed. Check that Node.js 20.9 or newer is installed: https://nodejs.org
    pause
    exit /b 1
  )
)

rem Open the browser a few seconds after the server starts.
start "" cmd /c "timeout /t 6 /nobreak >nul & start http://localhost:3000"

call npm run dev
pause
