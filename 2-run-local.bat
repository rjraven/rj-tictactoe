@echo off
setlocal
title RJ's Tic-Tac-Toe - Step 2: Run on this computer
cd /d "%~dp0"

echo ==============================================================
echo   STEP 2 of 4: RUN THE GAME ON THIS COMPUTER
echo ==============================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [X] Node.js is not installed. Please run 1-setup.bat first.
  goto stop
)

if not exist "node_modules\" (
  echo Installing the project first ^(npm install^)...
  call npm install
  if errorlevel 1 (
    echo [X] "npm install" failed. Check your internet and try again.
    goto stop
  )
)

echo [1/2] Running the tests...
call npm test
if errorlevel 1 (
  echo.
  echo [X] Some tests failed. Read the red lines above.
  goto stop
)
echo       OK - all tests passed.
echo.

echo [2/2] Starting the game at http://localhost:3000
echo       Your browser will open in a few seconds.
echo       To stop the game: click this window and press Ctrl + C, then Y.
echo.
start "" cmd /c "timeout /t 6 /nobreak >nul & start "" http://localhost:3000"
call npm run dev

echo.
echo The game server has stopped.
pause
exit /b 0

:stop
echo.
pause
exit /b 1
