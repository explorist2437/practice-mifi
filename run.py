"""Запуск сайта: python run.py"""
import threading
import webbrowser

from backend.app import create_app
from backend.config import load_settings

PORT = 3000

if __name__ == "__main__":
    settings = load_settings()
    print("\n  OxfordFox AI")
    if settings.has_key:
        print(f"  Нейросеть: ключ найден, модель {settings.model}")
        print("  Проверить ключ: python check_key.py")
    else:
        print("  Нейросеть НЕ подключена: в файле .env нет ключа. Сайт работает по простым правилам.")
    print(f"  Откройте http://127.0.0.1:{PORT}  (остановить: Ctrl+C)\n")
    threading.Timer(1.0, webbrowser.open, [f"http://127.0.0.1:{PORT}"]).start()
    create_app(settings=settings).run(host="127.0.0.1", port=PORT, threaded=True)
