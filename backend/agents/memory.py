"""Агент 3. Error Analysis & Memory Agent — находит ошибки ученика и ведёт профиль слабых мест."""
import re
from typing import Literal

from pydantic import BaseModel, Field

from .. import rules
from ..course import TOPICS, topics_for_prompt
from ..llm import LLMError
from .base import Tools, TutorState, entry

NAME = "Agent #3 Memory"

PROMPT = """Ты проверяешь английский ученика уровня B1. Найди в его сообщении настоящие ошибки в грамматике и словах.

Правила:
- Проверяй только английский текст, который написал сам ученик. Русский текст не проверяй.
- Не считай ошибкой: пропущенную заглавную букву или точку, разговорный стиль, сокращения, британский или американский вариант.
- Если предложение допустимо, ошибок нет. Сомневаешься — не отмечай.
- Одна ошибка — одна запись. Не повторяй одну и ту же ошибку в разных темах.
- mistake — точная цитата из сообщения, без изменений. correction — та же фраза в исправленном виде.
- explanation — одно короткое предложение на русском.
- topic_id — код темы курса, к которой относится ошибка:
{topics}"""


class ErrorItem(BaseModel):
    topic_id: Literal[tuple(TOPICS)] = Field(description="Код темы курса")
    mistake: str = Field(description="Точная цитата с ошибкой")
    correction: str = Field(description="Исправленный вариант")
    explanation: str = Field(description="Почему это ошибка, одно предложение на русском")
    severity: int = Field(ge=1, le=3, description="1 — мелочь, 2 — заметная, 3 — мешает понять смысл")


class Analysis(BaseModel):
    """Найденные ошибки. Пустой список, если ошибок нет."""
    errors: list[ErrorItem] = Field(description="Список ошибок")


def _norm(text: str) -> str:
    return " ".join(re.findall(r"[a-z0-9']+", text.lower().replace("’", "'")))


def verify(errors: list[dict], text: str) -> tuple[list[dict], list[dict]]:
    """Проверка ответа модели обычным кодом. Возвращает (принятые, отброшенные)."""
    source, seen, good, bad = f" {_norm(text)} ", set(), [], []
    for e in errors:
        quote, fixed = _norm(e["mistake"]), _norm(e["correction"])
        key = (e["topic_id"], quote)
        # Цитаты нет в сообщении, «исправление» ничего не меняет или это повтор.
        if not quote or f" {quote} " not in source or quote == fixed or key in seen:
            bad.append(e)
        else:
            seen.add(key)
            good.append(e)
    return good, bad


def analyze(text: str, tools: Tools) -> dict:
    """Только поиск ошибок, без записи в память (нужно и агенту, и оценке качества)."""
    if len(re.findall(r"[A-Za-z']+", text)) < 2:
        return {"errors": [], "rejected": [], "tokens": 0, "fallback": []}
    failure = []
    if tools.llm:
        try:
            result, tokens = tools.llm.structured(PROMPT.format(topics=topics_for_prompt()), text, Analysis)
            good, bad = verify([e.model_dump() for e in result.errors], text)
            return {"errors": good, "rejected": bad, "tokens": tokens, "fallback": []}
        except LLMError as exc:
            failure = [f"memory: {exc}"]
    return {"errors": rules.find_errors(text), "rejected": [], "tokens": 0, "fallback": failure}


def run(state: TutorState, tools: Tools) -> dict:
    """Фоновый узел: работает параллельно с диспетчером на каждом сообщении."""
    found = analyze(state["text"], tools)
    log = []
    for e in found["errors"]:
        title = TOPICS[e["topic_id"]]
        tools.storage.add_mistake(state["student"], e["topic_id"], title, e["mistake"], e["correction"], e["severity"])
        log.append(entry(NAME, f"Записана ошибка: {title}", f"+{e['severity']} к весу"))
    if found["rejected"]:
        log.append(entry(NAME, "Отброшены непроверенные ошибки модели", str(len(found["rejected"]))))
    if not log:
        log.append(entry(NAME, "Ошибок не найдено", "OK"))
    return {"errors": found["errors"], "tokens": found["tokens"], "fallbacks": found["fallback"], "log": log}


def report(state: TutorState, tools: Tools) -> dict:
    """Ответ о слабых местах. Собирается из базы без LLM, поэтому не может ничего выдумать."""
    parts = []
    if state["errors"]:
        parts.append("Вот что я нашёл в твоём тексте:")
        parts += [f"- «{e['mistake']}» → **{e['correction']}**. {e['explanation']}" for e in state["errors"]]
    elif len(re.findall(r"[A-Za-z']+", state["text"])) > 3:
        parts.append("В этой фразе я ошибок не нашёл. 👍")
    spots = tools.storage.weak_spots(state["student"])
    if spots:
        parts.append("Твои слабые места сейчас:")
        parts += [f"- **{s['title']}** — ошибок: {s['mistakesCount']}, верных повторений: {s['correctCount']}. "
                  f"Последняя: «{s['lastMistake']}»" for s in spots[:5]]
        parts.append("Напиши «дай задание», и потренируем первую тему.")
    else:
        parts.append("В профиле пока нет ошибок. Напиши что-нибудь по-английски или пройди мини-тест урока.")
    return {"reply": "\n".join(parts), "agent": "memory", "log": [entry(NAME, "Показан профиль ученика", f"тем: {len(spots)}")]}
