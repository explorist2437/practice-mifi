@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PY=py -3
%PY% --version >nul 2>&1 || set PY=python
%PY% --version >nul 2>&1 || (echo Python not found. Install it from https://www.python.org/downloads/ and tick "Add to PATH". & pause & exit /b 1)
if not exist .venv\Scripts\python.exe (
  echo First start: installing libraries, this takes a few minutes...
  %PY% -m venv .venv || (pause & exit /b 1)
)
if not exist .venv\installed.txt (
  .venv\Scripts\python.exe -m pip install -r requirements.txt || (pause & exit /b 1)
  echo ok> .venv\installed.txt
)
if not exist .env copy .env.example .env >nul
.venv\Scripts\python.exe run.py
pause
