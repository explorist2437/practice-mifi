"""Агент 1. Router Agent — решает, какой агент ответит ученику, и определяет тему курса."""
from typing import Literal

from pydantic import BaseModel, Field

from .. import rules
from ..course import LESSONS, topics_for_prompt
from ..llm import LLMError
from .base import Tools, TutorState, entry

NAME = "Agent #1 Router"

PROMPT = """Ты диспетчер в приложении для изучения английского. Выбери, кто ответит на сообщение ученика.

curriculum — ученик просит объяснить правило, разницу, теорию, задание или привести пример.
srs — ученик просит задание, тест, карточки, тренировку или спрашивает, что ему повторить.
memory — ученик спрашивает о своих ошибках и слабых местах или просит проверить и исправить его текст.
speaking — ученик просто общается: рассказывает, отвечает, здоровается, пишет фразу по-английски без просьбы.

Если в сообщении явно названа тема курса, укажи её код в topic_id, иначе укажи none.
Коды тем:
{topics}"""


class Route(BaseModel):
    """Решение диспетчера."""
    agent: Literal["speaking", "curriculum", "srs", "memory"] = Field(description="Кто ответит ученику")
    topic_id: Literal[tuple([*LESSONS, "none"])] = Field(description="Код темы курса или none")


def run(state: TutorState, tools: Tools) -> dict:
    if state.get("mode", "auto") != "auto":
        return {"route": state["mode"], "topic_id": "", "log": [entry(NAME, "Ученик нажал кнопку", state["mode"])]}
    if tools.llm:
        try:
            choice, tokens = tools.llm.structured(PROMPT.format(topics=topics_for_prompt()), state["text"], Route,
                                                  max_tokens=200)
            topic = "" if choice.topic_id == "none" else choice.topic_id
            return {"route": choice.agent, "topic_id": topic, "tokens": tokens,
                    "log": [entry(NAME, f"LLM выбрала агента, тема: {topic or 'не названа'}", choice.agent)]}
        except LLMError as exc:
            failure = [f"router: {exc}"]
    else:
        failure = []
    route = rules.route(state["text"])
    return {"route": route, "topic_id": "", "fallbacks": failure,
            "log": [entry(NAME, "Выбор по ключевым словам (без LLM)", route)]}
