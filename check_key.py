"""Проверка ключа API: python check_key.py (два коротких запроса, стоят копейки)."""
import sys

from pydantic import BaseModel

from backend.config import load_settings
from backend.llm import LLM, LLMError


class Ping(BaseModel):
    """Проверочный ответ."""
    word: str


def main() -> int:
    settings = load_settings()
    if not settings.has_key:
        print("Ключ не найден. Откройте файл .env и вставьте ключ после CLOUD_API_KEY=")
        return 1
    print(f"Модель: {settings.model}\nАдрес:  {settings.base_url}")
    llm = LLM(settings)
    try:
        text, _ = llm.chat("Answer with one word.", [{"role": "user", "text": "Say hello"}], max_tokens=200)
        print(f"1/2 Текстовый ответ: OK ({text[:40]})")
        llm.structured("Верни слово fox.", "Начинай.", Ping, max_tokens=200)
        print("2/2 Ответ по схеме (function calling): OK\n\nВсё работает. Запускайте: python run.py")
        return 0
    except LLMError as exc:
        print(f"ОШИБКА: {exc}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
