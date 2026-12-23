"""Запасной режим без нейросети: прежние правила сайта, перенесённые из JavaScript.

Нужны для двух задач: сайт не ломается без ключа или интернета, и есть baseline для сравнения с LLM.
"""
import re

PERFECT = re.compile(r"\b(?:have|has|haven't|hasn't)\b|'ve\b|'s\b", re.A)
PAST_TIME = re.compile(
    r"\b(?:yesterday|ago|last (?:week|month|year|night|summer|winter|spring|autumn|fall|monday|tuesday|wednesday"
    r"|thursday|friday|saturday|sunday)|in (?:19|20)\d{2})\b", re.A)
IF_WOULD = re.compile(r"\bif (?:i|you|he|she|we|they|it) would\b", re.A)
KEYWORDS = [
    ("curriculum", ("правил", "почему", "разниц", "объясн", "понят", "как работ", "приме")),
    ("srs", ("тренир", "задан", "тест", "fsrs", "повтор")),
    ("memory", ("ошибк", "проверь")),
]


def find_errors(text: str) -> list[dict]:
    phrase = re.sub(r"\s+", " ", text.lower().replace("’", "'"))
    if PERFECT.search(phrase) and PAST_TIME.search(phrase) and not re.search(r"\bsince\b", phrase):
        return [{"topic_id": "2A", "mistake": text, "correction": "Past Simple, например: I saw him yesterday",
                 "explanation": "С точным временем в прошлом (yesterday, ago, last week) нужен Past Simple.", "severity": 2}]
    if IF_WOULD.search(phrase):
        return [{"topic_id": "9A", "mistake": text, "correction": "If + Past Perfect, например: If I had known",
                 "explanation": "После if в условии would не ставится.", "severity": 2}]
    return []


def route(text: str) -> str:
    lower = text.lower()
    return next((agent for agent, words in KEYWORDS if any(w in lower for w in words)), "speaking")
