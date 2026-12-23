#!/bin/sh
set -e
cd "$(dirname "$0")"
if [ ! -f .venv/installed.txt ]; then
  echo "Первый запуск: устанавливаю библиотеки, это займёт несколько минут..."
  python3 -m venv .venv
  .venv/bin/python -m pip install -r requirements.txt
  echo ok > .venv/installed.txt
fi
[ -f .env ] || cp .env.example .env
exec .venv/bin/python run.py
