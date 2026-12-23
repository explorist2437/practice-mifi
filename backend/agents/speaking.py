"""Агент 2. Conversation / Speaking Agent — ведёт живой диалог на английском."""
from ..course import LESSONS
from ..llm import LLMError
from .base import STYLE, Tools, TutorState, entry

NAME = "Agent #2 Speaking"

PROMPT = """Ты Лорд Барнаби, дружелюбный лис и собеседник для практики английского уровня B1.
Отвечай на простом английском, 2–4 предложения, по существу того, что написал ученик.
В конце задай один открытый вопрос, чтобы ученик написал больше.
{style}

Тема текущего урока: {lesson}
Слабые места ученика из прошлых занятий: {weak}
Если уместно, построй вопрос так, чтобы в ответе понадобилась первая слабая тема. Не говори об этом ученику.
{errors}"""


def _errors(state: TutorState) -> str:
    if not state["errors"]:
        return "В последнем сообщении ошибок не найдено. Не придумывай исправлений."
    lines = "\n".join(f"- {e['mistake']} → {e['correction']}" for e in state["errors"])
    return f"Мягко исправь в начале ответа только эти ошибки, показав правильный вариант:\n{lines}"


def run(state: TutorState, tools: Tools) -> dict:
    lesson = LESSONS.get(state.get("lesson_id", ""))
    if tools.llm:
        spots = tools.storage.weak_spots(state["student"])[:3]
        system = PROMPT.format(style=STYLE, lesson=lesson["title"] if lesson else "свободный разговор",
                               weak="; ".join(s["title"] for s in spots) or "пока неизвестны", errors=_errors(state))
        history = tools.storage.history(state["student"], state["session"])
        try:
            reply, tokens = tools.llm.chat(system, history + [{"role": "user", "text": state["text"]}], temperature=0.6)
            return {"reply": reply, "agent": "speaking", "tokens": tokens,
                    "log": [entry(NAME, f"Ответ LLM, учтено слабых тем: {len(spots)}", f"{tokens} ток.")]}
        except LLMError as exc:
            failure = [f"speaking: {exc}"]
    else:
        failure = []
    fixes = "".join(f"«{e['mistake']}»: {e['explanation']} {e['correction']}.\n" for e in state["errors"])
    reply = fixes + "Can you write one more sentence of your own" + (f" on the topic **{lesson['title']}**?" if lesson else "?")
    return {"reply": reply, "agent": "speaking", "fallbacks": failure, "log": [entry(NAME, "Шаблонный ответ (без LLM)")]}
