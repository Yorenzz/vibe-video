@echo off
setlocal
set "PATH=%~dp0.venv\Scripts;%PATH%"
set "PYTHONUTF8=1"
"%~dp0.venv\Scripts\python.exe" "%~dp0.venv\vibe-knowledge-film\engine\render_win.py" %*
exit /b %errorlevel%
