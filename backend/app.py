"""Веб-сервер: отдаёт сайт и связывает его с агентами."""
import logging
from pathlib import Path

from flask import Flask, jsonify, request

from .agents.base import Tools
from .config import ROOT, SITE, load_settings
from .course import TOPICS
from .graph import Tutor
from .llm import LLM
from .storage import Storage

MODES = {"auto", "speaking", "curriculum", "srs", "memory"}


class BadRequest(ValueError):
    pass


def create_app(db_path: Path | str = ROOT / "oxfordfox.db", settings=None) -> Flask:
    settings = settings or load_settings()
    storage = Storage(db_path)
    tutor = Tutor(Tools(LLM(settings) if settings.has_key else None, storage))
    app = Flask(__name__, static_folder=str(SITE), static_url_path="")
    app.json.ensure_ascii = False
    app.config["SEND_FILE_MAX_AGE_DEFAULT"] = 0

    def field(name: str, limit: int, required=True) -> str:
        data = request.get_json(silent=True)
        value = data.get(name, "") if isinstance(data, dict) else ""
        value = value.strip() if isinstance(value, str) else ""
        if required and not value:
            raise BadRequest(f"Не заполнено поле {name}")
        if len(value) > limit:
            raise BadRequest(f"Слишком длинный текст: максимум {limit} символов")
        return value

    def number(name: str) -> int:
        value = (request.get_json(silent=True) or {}).get(name)
        if type(value) is not int:
            raise BadRequest(f"Поле {name} должно быть числом")
        return value

    @app.errorhandler(BadRequest)
    def bad_request(exc):
        return jsonify(error=str(exc)), 400

    @app.get("/")
    def index():
        return app.send_static_file("index.html")

    @app.get("/api/health")
    def health():
        return jsonify(ai=settings.has_key, model=settings.model if settings.has_key else None)

    @app.get("/api/profile")
    def profile():
        return jsonify(weakSpots=storage.weak_spots(request.args.get("student", "")[:64]))

    @app.post("/api/chat")
    def chat():
        student, text = field("student", 64), field("text", 2000)
        mode = field("mode", 20, required=False) or "auto"
        if mode not in MODES:
            raise BadRequest("Неизвестный режим")
        result = tutor.ask(student, field("session", 64), text, field("lesson_id", 40, required=False), mode)
        for reason in result["fallbacks"]:
            app.logger.warning("Запасной режим: %s", reason)
        return jsonify(**result, weakSpots=storage.weak_spots(student))

    @app.post("/api/mistake")
    def mistake():
        """Ошибка в мини-тесте урока попадает в ту же память, что и ошибки из чата."""
        student, topic_id = field("student", 64), field("topic_id", 40)
        title = TOPICS.get(topic_id) or field("title", 160)
        storage.add_mistake(student, topic_id, title, field("mistake", 300), field("correction", 300))
        return jsonify(weakSpots=storage.weak_spots(student))

    @app.post("/api/answer")
    def answer():
        student, option = field("student", 64), field("option", 300)
        card = storage.answer_card(student, number("card_id"), option)
        if not card:
            raise BadRequest("На это задание уже есть ответ")
        correct = option == card["correct"].strip()
        if not correct:
            storage.add_mistake(student, card["topicId"], TOPICS[card["topicId"]], option, card["correct"])
        else:
            storage.add_review(student, card["topicId"], 3)
        return jsonify(correct=correct, answer=card["correct"], explanation=card["explanation"],
                       weakSpots=storage.weak_spots(student))

    @app.post("/api/review")
    def review():
        student, grade = field("student", 64), number("grade")
        if grade not in (1, 2, 3, 4):
            raise BadRequest("Оценка должна быть от 1 до 4")
        was_due = storage.add_review(student, field("topic_id", 40), grade)
        if was_due is None:
            raise BadRequest("Такой темы нет в профиле")
        return jsonify(wasDue=was_due, weakSpots=storage.weak_spots(student))

    @app.post("/api/reset")
    def reset():
        storage.reset(field("student", 64))
        return jsonify(weakSpots=[])

    logging.getLogger("werkzeug").setLevel(logging.WARNING)
    return app
