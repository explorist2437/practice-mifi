#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
if [ ! -f results/benchmark.py ]; then cd ..; fi
if [ ! -x .venv/bin/python ]; then
  if command -v python3.12 >/dev/null; then
    python3.12 -m venv .venv
  else
    python3 -m venv .venv
  fi
fi
.venv/bin/python -m pip install --disable-pip-version-check -q -r results/requirements.txt
.venv/bin/python results/benchmark.py
