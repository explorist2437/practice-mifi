"""Тесты логики без ключа и интернета: python -m pytest"""
import csv
from datetime import timedelta

import pytest

from backend import rules, srs
from backend.agents.memory import verify
from backend.agents.practice import Exercise, is_valid
from backend.app import create_app
from backend.config import ROOT, Settings
from backend.course import LESSONS, TOPICS
from backend.storage import Storage

from .fake_llm import fake_llm


@pytest.fixture
def fake():
    with fake_llm() as f:
        yield f


@pytest.fixture
def ai(tmp_path, fake):
    return create_app(tmp_path / "t.db", Settings("test-key", fake.url, "fake")).test_client()


@pytest.fixture
def offline(tmp_path):
    return create_app(tmp_path / "t.db", Settings("", "", "")).test_client()


def chat(client, text, student="s1", session="a", **kw):
    r = client.post("/api/chat", json={"student": student, "session": session, "text": text, **kw})
    assert r.status_code == 200, r.json
    return r.json


# --- курс ---
def test_course_is_consistent():
    assert len(LESSONS) == 15
    assert len(set(TOPICS.values())) == 16
    assert len({l["youtubeId"] for l in LESSONS.values()}) == 15
    for lesson in LESSONS.values():
        for q in lesson["quiz"]:
            assert q["correct"] in q["options"] and len(set(q["options"])) == len(q["options"])


# --- агенты с нейросетью ---
def test_each_route_reaches_its_agent(ai):
    assert chat(ai, "Hello, I like music")["agent"] == "speaking"
    assert chat(ai, "Объясни правило")["agent"] == "curriculum"
    assert chat(ai, "Дай задание")["agent"] == "srs"
    assert chat(ai, "Какие у меня ошибки?")["agent"] == "memory"


def test_mistake_is_saved_and_invented_one_is_rejected(ai):
    r = chat(ai, "I goed to school")
    assert r["ai"] and [e["topic_id"] for e in r["errors"]] == ["5A"]
    assert [s["topicId"] for s in r["weakSpots"]] == ["5A"]
    assert any("Отброшены" in l["event"] for l in r["log"])


def test_memory_works_in_a_new_session_after_restart(tmp_path, fake):
    settings = Settings("k", fake.url, "fake")
    chat(create_app(tmp_path / "t.db", settings).test_client(), "I goed to school", session="first")
    second = create_app(tmp_path / "t.db", settings).test_client()
    assert chat(second, "Что мне повторить?", session="second")["card"]["topicId"] == "5A"
    assert chat(second, "Что мне повторить?", student="new", session="second")["card"]["topicId"] != "5A"


def test_speaking_prompt_uses_weak_topics_and_history(ai, fake):
    chat(ai, "I goed to school")
    chat(ai, "It was fun yesterday evening")
    request = [r for r in fake.requests if not r.get("tools")][-1]
    assert TOPICS["5A"] in request["messages"][0]["content"]
    assert "I goed to school" in [m["content"] for m in request["messages"]]


def test_named_topic_wins(ai):
    assert chat(ai, "Дай задание на артикли")["card"]["topicId"] == "3B"


def test_russian_message_does_not_spend_tokens_on_error_search(ai, fake):
    chat(ai, "Объясни правило")
    assert "Analysis" not in [r["tools"][0]["function"]["name"] for r in fake.requests if r.get("tools")]


# --- задания ---
def test_card_flow(ai):
    card = chat(ai, "Дай задание")["card"]
    assert "correct" not in card and "explanation" not in card
    body = {"student": "s1", "card_id": card["id"], "option": "writes"}
    r = ai.post("/api/answer", json=body)
    assert r.json["correct"] is False and r.json["weakSpots"][0]["mistakesCount"] == 1
    assert ai.post("/api/answer", json=body).status_code == 400  # второй ответ не засчитывается


def test_other_student_cannot_answer_card(ai):
    card = chat(ai, "Дай задание")["card"]
    assert ai.post("/api/answer", json={"student": "x", "card_id": card["id"], "option": "wrote"}).status_code == 400


def test_card_with_disputed_answer_is_replaced_by_course_question(ai, fake):
    fake.solver_answer = "has written"
    r = chat(ai, "Дай задание")
    assert r["fallbacks"] and r["card"]["question"] in [q["q"] for q in LESSONS[r["card"]["topicId"]]["quiz"]]


def test_exercise_validation():
    ok = dict(question="He ___ tea.", options=["a", "b", "c", "d"], correct="a", explanation="")
    assert is_valid(Exercise(**ok))
    assert not is_valid(Exercise(**{**ok, "correct": "z"}))
    assert not is_valid(Exercise(**{**ok, "options": ["a", "a", "b", "c"]}))
    assert not is_valid(Exercise(**{**ok, "question": "He drinks tea."}))


# --- сбои ---
@pytest.mark.parametrize("status,word", [(401, "ключ"), (402, "средств"), (404, "модель не найдена"), (500, "500")])
def test_api_failure_switches_to_rules_with_reason(ai, fake, status, word):
    fake.status = status
    r = chat(ai, "I have seen him yesterday")
    assert not r["ai"] and word in r["fallbacks"][0]
    assert [e["topic_id"] for e in r["errors"]] == ["2A"] and r["reply"]


def test_model_without_function_calling_answers_with_json(ai, fake):
    fake.use_tools = False
    r = chat(ai, "I goed to school")
    assert r["ai"] and r["errors"][0]["topic_id"] == "5A"


def test_works_without_key(offline):
    assert offline.get("/api/health").json == {"ai": False, "model": None}
    r = chat(offline, "Дай задание")
    assert not r["ai"] and not r["fallbacks"] and r["card"]


@pytest.mark.parametrize("body", [{}, {"student": "s", "session": "a", "text": ""},
                                  {"student": "s", "session": "a", "text": "x" * 2001},
                                  {"student": "s", "session": "a", "text": "hi", "mode": "hack"}])
def test_bad_input_is_rejected(offline, body):
    assert offline.post("/api/chat", json=body).status_code == 400


def test_env_file_is_not_served(offline):
    for path in ("/.env", "/../.env", "/%2e%2e/.env", "/backend/config.py"):
        assert offline.get(path).status_code == 404


# --- память и FSRS ---
def test_fsrs_grades_change_interval():
    start = srs.review(None, 1)
    later = srs.now() + timedelta(days=1)
    again, good, easy = (srs.describe(srs.review(start, g, later)) for g in (1, 3, 4))
    assert again["stability"] < good["stability"] < easy["stability"]
    assert again["intervalDays"] <= good["intervalDays"] <= easy["intervalDays"]


def test_due_topic_goes_before_heavy_topic(tmp_path):
    db = Storage(tmp_path / "t.db")
    for _ in range(3):
        db.add_mistake("s", "1A", "heavy", "a", "b")
    db.add_mistake("s", "2A", "due", "a", "b")
    old = srs.review(None, 1, srs.now() - timedelta(days=5))
    with db._db() as con:
        con.execute("UPDATE weak_spots SET card=? WHERE topic_id='2A'", (old,))
    assert [s["title"] for s in db.weak_spots("s")] == ["due", "heavy"]


def test_review_reward_only_when_due(offline):
    offline.post("/api/mistake", json={"student": "s", "topic_id": "8A", "mistake": "a", "correction": "b"})
    r = offline.post("/api/review", json={"student": "s", "topic_id": "8A", "grade": 3})
    assert r.json["wasDue"] is False


def test_reset_removes_only_this_student(offline):
    for s in ("a", "b"):
        offline.post("/api/mistake", json={"student": s, "topic_id": "8A", "mistake": "x", "correction": "y"})
    offline.post("/api/reset", json={"student": "a"})
    assert offline.get("/api/profile?student=a").json["weakSpots"] == []
    assert len(offline.get("/api/profile?student=b").json["weakSpots"]) == 1


def test_verify_rejects_duplicates_and_non_corrections():
    e = {"topic_id": "2A", "mistake": "I has", "correction": "I have"}
    good, bad = verify([e, e, {**e, "correction": "I has!"}, {**e, "mistake": "she have"}], "Well, I has a dog")
    assert good == [e] and len(bad) == 3


# --- прежние правила перенесены без изменений (сверка с отчётом прошлой версии) ---
def test_baseline_matches_old_javascript():
    def rows(name):
        with open(ROOT / "evaluation" / "data" / f"{name}.csv", encoding="utf-8") as f:
            return list(csv.DictReader(f))[:40]  # исходные примеры; новые добавляйте в конец файла
    assert sum(bool(rules.find_errors(r["text"])) == (r["label"] == "1") for r in rows("phrases")) == 34
    assert sum(rules.route(r["text"]) == r["label"] for r in rows("requests")) == 29
