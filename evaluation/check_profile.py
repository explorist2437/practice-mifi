"""Independent storage and selection checks with a known lesson ID, no model calls."""
import csv
import tempfile
from pathlib import Path
from datetime import datetime, timezone, timedelta

from backend import srs
from backend.config import ROOT, Settings
from backend.course import LESSONS
from backend.app import create_app


def session(path):
    return create_app(path, Settings("", "", "")).test_client()


def get_card(client, student):
    result = client.post("/api/chat", json={"student":student, "session":"second",
                                           "text":"Что мне повторить?"})
    assert result.status_code == 200 and result.json["agent"] == "srs"
    return result.json["card"]


def check(path):
    rows = []
    first = session(path)
    for code, lesson in LESSONS.items():
        q = lesson["quiz"][0]
        bad = next(x for x in q["options"] if x != q["correct"])
        response = first.post("/api/mistake", json={"student":"case-"+code, "topic_id":code,
                              "mistake":bad, "correction":q["correct"]})
        assert response.status_code == 200
    del first
    second = session(path)
    for code in LESSONS:
        student = "case-" + code
        spots = second.get("/api/profile", query_string={"student":student}).json["weakSpots"]
        assert len(spots) == 1 and spots[0]["topicId"] == code
        card = get_card(second, student)
        control = get_card(second, "new-" + code)
        assert card["topicId"] == code and control["topicId"] == "1A"
        assert "correct" not in card and len(set(card["options"])) == 4
        rows.append(dict(input_topic=code, restored=spots[0]["topicId"],
                         selected=card["topicId"], control=control["topicId"]))
    return rows


def intervals():
    start = datetime(2026, 12, 1, tzinfo=timezone.utc)
    first = srs.review(None, 1, start)
    tomorrow = start + timedelta(days=1)
    return [dict(grade=grade, **srs.describe(srs.review(first, grade, tomorrow), tomorrow))
            for grade in (1, 2, 3, 4)]


if __name__ == "__main__":
    dest = ROOT / "results"
    dest.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as folder:
        for name, rows in (("quiz_profile", check(Path(folder) / "sample.db")), ("intervals", intervals())):
            with (dest / f"{name}.csv").open("w", encoding="utf-8", newline="") as stream:
                writer = csv.DictWriter(stream, fieldnames=rows[0], lineterminator="\n")
                writer.writeheader()
                writer.writerows(rows)
                print(name, len(rows), "rows")
