@echo off
setlocal
title RJ's Tic-Tac-Toe - Step 4: Update
cd /d "%~dp0"

echo ==============================================================
echo   STEP 4: UPDATE (use this after any change)
echo   Tests + build, save to GitHub, deploy to Vercel production.
echo ==============================================================
echo.

call :refresh_path
if not exist ".git\" (
  echo [X] This project is not published yet. Please run 3-publish.bat first.
  goto stop
)
if not exist "node_modules\" (
  echo Installing the project first ^(npm install^)...
  call npm install || goto fail_npm
)

echo [1/4] Running tests...
call npm test
if errorlevel 1 goto fail_test
echo       OK - tests passed.
echo.
echo [2/4] Building...
call npm run build
if errorlevel 1 goto fail_build
echo       OK - build passed.
echo.

echo [3/4] Saving your change to GitHub...
set "MSG="
set /p "MSG=Type a short note about your change (or just press Enter for "Update"): "
if "%MSG%"=="" set "MSG=Update"
git add -A
git diff --cached --quiet
if not errorlevel 1 goto nothing_new
git commit -m "%MSG%"
if errorlevel 1 goto fail_commit
goto do_push
:nothing_new
echo       No changed files to save - deploying the current version.
:do_push
REM Big uploads (screenshots) can fail with HTTP 401 unless Git sends them in one piece.
git config http.postBuffer 524288000
gh auth setup-git >nul 2>&1
git push
if errorlevel 1 goto fail_push
echo       OK - pushed to GitHub.
echo.

echo [4/4] Deploying to PRODUCTION...
call node scripts\deploy.mjs
if errorlevel 1 goto fail_vercel

echo.
echo ==============================================================
echo   UPDATE DONE. The live link is shown above ^(also in LINKS.txt^).
echo ==============================================================
echo.
pause
exit /b 0

:refresh_path
for /f "usebackq delims=" %%p in (`powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')"`) do set "PATH=%%p"
set "PATH=%PATH%;%ProgramFiles%\nodejs;%ProgramFiles%\Git\cmd;%ProgramFiles%\GitHub CLI;%APPDATA%\npm"
exit /b 0

:fail_npm
echo [X] "npm install" failed. Check your internet and try again.
goto stop
:fail_test
echo.
echo [X] Tests failed, so nothing was uploaded. Read the red lines above.
goto stop
:fail_build
echo.
echo [X] The build failed, so nothing was uploaded. Read the error above.
goto stop
:fail_commit
echo.
echo [X] Git could not save your change. Read the message above.
goto stop
:fail_push
echo.
echo [X] Could not upload to GitHub. Check your internet, then run this again.
goto stop
:fail_vercel
echo.
echo [X] Vercel deploy failed. Read the message above, then run this again.
goto stop

:stop
echo.
pause
exit /b 1
