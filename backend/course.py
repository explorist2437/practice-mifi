"""Уроки курса. Источник один и тот же для сайта и агентов: site/js/lessons.js."""
import json

from .config import SITE

OTHER = "other"


def _load() -> dict[str, dict]:
    text = (SITE / "js" / "lessons.js").read_text(encoding="utf-8")
    data = json.loads(text[text.index("= [") + 2:].rstrip().rstrip(";"))
    return {lesson["id"]: lesson for lesson in data}


LESSONS = _load()


def topic_title(topic_id: str) -> str:
    """Каноническое имя темы. Из-за него одна тема не появляется в памяти дважды."""
    if topic_id == OTHER:
        return "Другие ошибки (вне тем курса)"
    lesson = LESSONS[topic_id]
    return f"{lesson['unit']}: {lesson['title'].split(';')[0]}"


TOPICS = {**{i: topic_title(i) for i in LESSONS}, OTHER: topic_title(OTHER)}


def topics_for_prompt() -> str:
    lines = [f"{i} — {lesson['title']}" for i, lesson in LESSONS.items()]
    return "\n".join(lines + [f"{OTHER} — ошибка, которая не относится ни к одной теме выше"])


def lesson_material(topic_id: str) -> str:
    """Правила и примеры урока: опора для ответа, чтобы модель не придумывала теорию."""
    lesson = LESSONS.get(topic_id)
    if not lesson:
        return ""
    rules = "\n".join(f"- {r['heading']}: {r['body']}" for r in lesson["rules"])
    examples = "\n".join(f"- {e['en']} — {e['ru']}" for e in lesson["examples"])
    return f"Урок {lesson['unit']}: {lesson['title']}\nПравила:\n{rules}\nПримеры:\n{examples}"
