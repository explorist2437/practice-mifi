from __future__ import annotations

import json
import threading
from pathlib import Path
from typing import Any


DATABASE_DIR = Path(__file__).resolve().parent
MODEL_SETTINGS_FILE = DATABASE_DIR / "model_settings.json"
_LOCK = threading.RLock()

# Порядок в интерфейсе: от базовой модели к наиболее мощной.
MODEL_OPTIONS: list[dict[str, Any]] = [
    {
        "id": "ai-sage/GigaChat3-10B-A1.8B",
        "name": "GigaChat 3 · 10B",
        "provider": "GigaChat",
        "glyph": "G",
        "input_price": "12,20 ₽",
        "output_price": "12,20 ₽",
        "output_price_value": 12.20,
        "quality": "#E45B5B",
        "tier": "Базовая модель · самая простая",
        "hint": "Самый недорогой вариант для простых команд",
    },
    {
        "id": "openai/gpt-5-nano",
        "name": "GPT-5 Nano",
        "provider": "OpenAI",
        "glyph": "N",
        "input_price": "9,82 ₽",
        "output_price": "78,57 ₽",
        "output_price_value": 78.568,
        "quality": "#E99A4E",
        "tier": "Быстрая компактная модель",
        "hint": "Дешёвые повседневные запросы",
    },
    {
        "id": "Qwen/Qwen3.6-35B-A3B",
        "name": "Qwen 3.6 · 35B",
        "provider": "Qwen",
        "glyph": "Q",
        "input_price": "219,60 ₽",
        "output_price": "329,40 ₽",
        "output_price_value": 329.40,
        "quality": "#D3C65A",
        "tier": "Модель с reasoning",
        "hint": "Сбалансированное решение для сложных команд",
    },
    {
        "id": "deepseek-ai/DeepSeek-V4-Pro",
        "name": "DeepSeek V4 Pro",
        "provider": "DeepSeek",
        "glyph": "D",
        "input_price": "183,00 ₽",
        "output_price": "732,00 ₽",
        "output_price_value": 732.00,
        "quality": "#83B96F",
        "tier": "Продвинутая reasoning-модель",
        "hint": "Для многошагового анализа и сложных решений",
    },
    {
        "id": "openai/gpt-5.5-pro",
        "name": "GPT-5.5 Pro",
        "provider": "OpenAI",
        "glyph": "5P",
        "input_price": "5 124,00 ₽",
        "output_price": "30 744,00 ₽",
        "output_price_value": 30744.00,
        "quality": "#35B982",
        "tier": "Премиальная модель · максимум качества",
        "hint": "Самый мощный вариант в списке; значительно дороже",
        "price_note": "Тариф для контекста до 272K токенов.",
    },
]

MODEL_BY_ID = {item["id"]: item for item in MODEL_OPTIONS}
DEFAULT_MODEL_ID = "Qwen/Qwen3.6-35B-A3B"
LEGACY_MODEL_IDS = {
    "openai/gpt-5-mini": DEFAULT_MODEL_ID,
    "deepseek/deepseek-v3.2": "deepseek-ai/DeepSeek-V4-Pro",
    "Qwen/Qwen3-Coder-Next": "Qwen/Qwen3.6-35B-A3B",
}


def canonicalize_model_id(model_id: str | None) -> str:
    raw = str(model_id or "").strip()
    if not raw:
        return DEFAULT_MODEL_ID
    if raw in MODEL_BY_ID:
        return raw
    return LEGACY_MODEL_IDS.get(raw, raw)


def get_selected_model() -> str | None:
    with _LOCK:
        if not MODEL_SETTINGS_FILE.exists():
            return None
        try:
            data = json.loads(MODEL_SETTINGS_FILE.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            return None
        selected = data.get("model") if isinstance(data, dict) else None
        if not isinstance(selected, str) or not selected.strip():
            return None
        canonical = canonicalize_model_id(selected)
        if canonical not in MODEL_BY_ID:
            return None
        if canonical != selected:
            DATABASE_DIR.mkdir(parents=True, exist_ok=True)
            temporary = MODEL_SETTINGS_FILE.with_suffix(".json.tmp")
            temporary.write_text(
                json.dumps({"model": canonical}, ensure_ascii=False, indent=2) + "\n",
                encoding="utf-8",
            )
            temporary.replace(MODEL_SETTINGS_FILE)
        return canonical


def set_selected_model(model_id: str) -> dict[str, Any]:
    if model_id not in MODEL_BY_ID:
        raise ValueError("Эта модель не входит в список поддерживаемых моделей.")
    option = MODEL_BY_ID[model_id]
    with _LOCK:
        DATABASE_DIR.mkdir(parents=True, exist_ok=True)
        temporary = MODEL_SETTINGS_FILE.with_suffix(".json.tmp")
        temporary.write_text(
            json.dumps({"model": model_id}, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        temporary.replace(MODEL_SETTINGS_FILE)
    return dict(option)


def clear_selected_model() -> None:
    with _LOCK:
        try:
            MODEL_SETTINGS_FILE.unlink(missing_ok=True)
        except OSError:
            pass


def get_model_option(model_id: str | None) -> dict[str, Any]:
    canonical = canonicalize_model_id(model_id)
    return dict(MODEL_BY_ID.get(canonical, MODEL_BY_ID[DEFAULT_MODEL_ID]))
