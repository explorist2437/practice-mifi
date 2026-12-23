"""Агент 5. Curriculum / Content Generator — объясняет правила, опираясь на материалы урока."""
from ..course import LESSONS, lesson_material
from ..llm import LLMError
from .base import STYLE, Tools, TutorState, entry

NAME = "Agent #5 Curriculum"

PROMPT = """Ты методист курса английского уровня B1. Объясни на русском то, о чём спрашивает ученик.
Структура: суть правила в 1–2 предложениях, затем 2–3 примера на английском с переводом, затем типичная ошибка.
Не больше 150 слов. {style}

Опирайся на материал урока и не противоречь ему. Если вопрос не об этом уроке, ответь по общим правилам английского.
Если вопрос вообще не об английском, вежливо верни разговор к урокам.
{material}
{weak}"""


def run(state: TutorState, tools: Tools) -> dict:
    topic_id = state.get("topic_id") or state.get("lesson_id", "")
    failure = []
    if tools.llm:
        last = next((s["lastMistake"] for s in tools.storage.weak_spots(state["student"]) if s["topicId"] == topic_id), "")
        system = PROMPT.format(style=STYLE, material=lesson_material(topic_id),
                               weak=f"Ученик раньше ошибался в этой теме: «{last}». Разбери и этот случай." if last else "")
        history = tools.storage.history(state["student"], state["session"], limit=4)
        try:
            reply, tokens = tools.llm.chat(system, history + [{"role": "user", "text": state["text"]}], temperature=0.3)
            return {"reply": reply, "agent": "curriculum", "tokens": tokens,
                    "log": [entry(NAME, f"Объяснение LLM, материал: {topic_id or 'без урока'}", f"{tokens} ток.")]}
        except LLMError as exc:
            failure = [f"curriculum: {exc}"]
    lesson = LESSONS.get(topic_id)
    if lesson:
        rule, example = lesson["rules"][0], lesson["examples"][0]
        reply = f"**{rule['heading']}**\n{rule['body']}\nПример: {example['en']} — {example['ru']}"
    else:
        reply = "Открой урок на карте курса, и я покажу правило с примером."
    return {"reply": reply, "agent": "curriculum", "fallbacks": failure, "log": [entry(NAME, "Правило из урока (без LLM)")]}
