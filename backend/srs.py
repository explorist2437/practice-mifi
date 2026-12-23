"""Интервальное повторение на библиотеке fsrs (настоящий алгоритм FSRS, веса по умолчанию)."""
from datetime import datetime, timezone

from fsrs import Card, Rating, Scheduler

# Шаги «через минуту / через 10 минут» отключены: темы планируем сразу на дни.
_scheduler = Scheduler(learning_steps=(), relearning_steps=(), enable_fuzzing=False)


def now() -> datetime:
    return datetime.now(timezone.utc)


def review(card_json: str | None, grade: int, at: datetime | None = None) -> str:
    """grade: 1 Again, 2 Hard, 3 Good, 4 Easy. Возвращает обновлённое состояние темы."""
    card = Card.from_json(card_json) if card_json else Card()
    card, _ = _scheduler.review_card(card, Rating(grade), at or now())
    return card.to_json()


def describe(card_json: str, at: datetime | None = None) -> dict:
    card = Card.from_json(card_json)
    days = max(0, round((card.due - card.last_review).total_seconds() / 86400))
    return {"stability": round(card.stability, 2), "difficulty": round(card.difficulty, 2),
            "intervalDays": days, "due": card.due.isoformat(), "isDue": card.due <= (at or now())}
