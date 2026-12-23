"""Агент 4. Adaptive Practice Agent — выбирает слабую тему по FSRS и создаёт проверенное задание."""
import random

from pydantic import BaseModel, Field

from ..course import LESSONS, TOPICS, lesson_material
from ..llm import LLMError
from .base import Tools, TutorState, entry

NAME = "Agent #4 Practice"

PROMPT = """Составь одно задание по английской грамматике уровня B1 для темы «{title}».
- question: одно предложение на английском, где вместо ответа стоит ___. Контекст должен оставлять только один верный вариант.
- options: ровно 4 разных варианта, все правдоподобные.
- correct: верный вариант, слово в слово как в options.
- explanation: правило на русском, 1–2 предложения.
Не повторяй примеры из урока. Возьми новую ситуацию из обычной жизни.
{mistake}
{material}"""

SOLVER = "Реши задание по английской грамматике. Выбери вариант, который верно заполняет пропуск. Верни его слово в слово."


class Exercise(BaseModel):
    """Задание с выбором ответа."""
    question: str
    options: list[str]
    correct: str
    explanation: str


class Solution(BaseModel):
    """Ответ на задание."""
    answer: str = Field(description="Выбранный вариант слово в слово")


def is_valid(e: Exercise) -> bool:
    options = [o.strip().lower() for o in e.options]
    return "___" in e.question and len(options) == 4 and len(set(options)) == 4 and e.correct in e.options


def choose_topic(state: TutorState, spots: list[dict]) -> tuple[str, str]:
    """Возвращает (код темы, причина выбора)."""
    if state.get("topic_id"):
        return state["topic_id"], "ты назвал эту тему"
    known = [s for s in spots if s["topicId"] in LESSONS]
    if known:
        reason = "подошёл срок повторения" if known[0]["isDue"] else "здесь у тебя больше всего ошибок"
        return known[0]["topicId"], reason
    lesson = state.get("lesson_id", "")
    return (lesson, "это текущий урок") if lesson in LESSONS else ("1A", "профиль пока пуст, начнём с первой темы")


def create(topic_id: str, last_mistake: str, tools: Tools) -> tuple[Exercise | None, int]:
    """Две попытки: создать задание, проверить форму кодом, затем решить его отдельным запросом."""
    system = PROMPT.format(title=LESSONS[topic_id]["title"], material=lesson_material(topic_id),
                           mistake=f"Ученик недавно ошибся так: {last_mistake}. Проверь это же правило." if last_mistake else "")
    tokens = 0
    for _ in range(2):
        exercise, used = tools.llm.structured(system, "Составь задание.", Exercise, temperature=0.7)
        tokens += used
        if not is_valid(exercise):
            continue
        random.shuffle(exercise.options)
        task = f"{exercise.question}\nВарианты: " + " | ".join(exercise.options)
        solution, used = tools.llm.structured(SOLVER, task, Solution, max_tokens=200)
        tokens += used
        if solution.answer.strip().lower() == exercise.correct.strip().lower():
            return exercise, tokens
    return None, tokens


def run(state: TutorState, tools: Tools) -> dict:
    spots = tools.storage.weak_spots(state["student"])
    topic_id, reason = choose_topic(state, spots)
    last = next((s["lastMistake"] for s in spots if s["topicId"] == topic_id), "")
    exercise, tokens, failure = None, 0, []
    if tools.llm:
        try:
            exercise, tokens = create(topic_id, last, tools)
            if not exercise:
                failure = ["practice: задание модели не прошло проверку"]
        except LLMError as exc:
            failure = [f"practice: {exc}"]
    source = "LLM, ответ проверен вторым запросом"
    if not exercise:
        # Запасной вариант: готовый вопрос из урока, проверенный вручную.
        q = random.choice(LESSONS[topic_id]["quiz"])
        exercise = Exercise(question=q["q"], options=q["options"], correct=q["correct"], explanation=q["explain"])
        source = "вопрос из урока"
    card_id = tools.storage.add_card(state["student"], topic_id, exercise.model_dump())
    # Правильный ответ остаётся на сервере до ответа ученика.
    card = {"id": card_id, "topicId": topic_id, "question": exercise.question, "options": exercise.options}
    return {"reply": f"Тренируем **{TOPICS[topic_id]}**: {reason}.", "agent": "srs", "card": card,
            "tokens": tokens, "fallbacks": failure,
            "log": [entry(NAME, f"Задание по теме {topic_id} ({source})", reason)]}
