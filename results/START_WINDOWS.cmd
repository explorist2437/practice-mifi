@echo off
setlocal
cd /d "%~dp0" || exit /b 1
if not exist "results\benchmark.py" cd ..
chcp 65001 >nul
set "PYTHONUTF8=1"
if not exist ".venv\Scripts\python.exe" (
  py -3.12 -m venv .venv || python -m venv .venv || goto failed
)
".venv\Scripts\python.exe" -m pip install --disable-pip-version-check -q -r results\requirements.txt || goto failed
".venv\Scripts\python.exe" results\benchmark.py || goto failed
start "" "results\runs"
pause
exit /b 0
:failed
echo Check Python 3.12, the API address and the message above.
pause
exit /b 1
