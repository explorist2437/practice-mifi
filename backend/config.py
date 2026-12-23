"""Настройки из файла .env. Ключ читает только сервер, в браузер он не попадает."""
import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
DEFAULT_BASE_URL = "https://foundation-models.api.cloud.ru/v1"
DEFAULT_MODEL = "Qwen/Qwen3-Coder-Next"


@dataclass(frozen=True)
class Settings:
    api_key: str
    base_url: str
    model: str

    @property
    def has_key(self) -> bool:
        return bool(self.api_key)


def _read(name: str, default: str = "") -> str:
    return os.getenv(name, "").strip().strip("\"'").strip() or default


def load_settings() -> Settings:
    load_dotenv(ROOT / ".env", encoding="utf-8-sig")
    key = _read("CLOUD_API_KEY")
    if not key.isascii():  # осталась подсказка «ВСТАВЬТЕ_КЛЮЧ_СЮДА»
        key = ""
    return Settings(key, _read("CLOUD_BASE_URL", DEFAULT_BASE_URL), _read("CLOUD_MODEL", DEFAULT_MODEL))
