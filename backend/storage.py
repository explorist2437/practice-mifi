"""Память между сессиями: профиль слабых мест, история диалога и карточки в SQLite."""
import json
import sqlite3
from contextlib import contextmanager
from pathlib import Path

from . import srs

SCHEMA = """
CREATE TABLE IF NOT EXISTS weak_spots(
  student TEXT, topic_id TEXT, title TEXT, weight REAL, mistakes INTEGER, correct INTEGER,
  last_mistake TEXT, last_correction TEXT, card TEXT, PRIMARY KEY(student, topic_id));
CREATE TABLE IF NOT EXISTS messages(
  id INTEGER PRIMARY KEY, student TEXT, session TEXT, role TEXT, agent TEXT, text TEXT,
  created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS cards(
  id INTEGER PRIMARY KEY, student TEXT, topic_id TEXT, payload TEXT, answer TEXT);
"""


class Storage:
    def __init__(self, path: Path | str):
        self.path = str(path)
        with self._db() as db:
            db.executescript(SCHEMA)

    @contextmanager
    def _db(self):
        db = sqlite3.connect(self.path, timeout=10)
        db.row_factory = sqlite3.Row
        try:
            with db:  # фиксирует изменения или откатывает их при ошибке
                yield db
        finally:
            db.close()

    # --- слабые места -------------------------------------------------
    def add_mistake(self, student, topic_id, title, mistake, correction, severity=2):
        with self._db() as db:
            db.execute("BEGIN IMMEDIATE")
            row = db.execute("SELECT * FROM weak_spots WHERE student=? AND topic_id=?", (student, topic_id)).fetchone()
            card = srs.review(row["card"] if row else None, 1)  # ошибка = «не вспомнил»
            db.execute("INSERT OR REPLACE INTO weak_spots VALUES(?,?,?,?,?,?,?,?,?)", (
                student, topic_id, title, (row["weight"] if row else 0) + severity,
                (row["mistakes"] if row else 0) + 1, row["correct"] if row else 0, mistake, correction, card))

    def add_review(self, student, topic_id, grade) -> bool | None:
        """Оценка повторения. True, если срок повторения подошёл; None, если темы нет."""
        with self._db() as db:
            db.execute("BEGIN IMMEDIATE")
            row = db.execute("SELECT * FROM weak_spots WHERE student=? AND topic_id=?", (student, topic_id)).fetchone()
            if not row:
                return None
            was_due = srs.describe(row["card"])["isDue"]
            delta = 1 if grade == 1 else -1
            db.execute("UPDATE weak_spots SET weight=?, correct=correct+?, card=? WHERE student=? AND topic_id=?",
                       (max(0, row["weight"] + delta), int(grade > 1), srs.review(row["card"], grade), student, topic_id))
            return was_due

    def weak_spots(self, student) -> list[dict]:
        """Темы в порядке повторения: сначала просроченные, затем с наибольшим весом."""
        with self._db() as db:
            rows = db.execute("SELECT * FROM weak_spots WHERE student=?", (student,)).fetchall()
        spots = [{"topicId": r["topic_id"], "title": r["title"], "weight": r["weight"], "mistakesCount": r["mistakes"],
                  "correctCount": r["correct"], "lastMistake": r["last_mistake"], "lastCorrection": r["last_correction"],
                  **srs.describe(r["card"])} for r in rows]
        return sorted(spots, key=lambda s: (not s["isDue"], -s["weight"], s["title"]))

    # --- диалог -------------------------------------------------------
    def add_message(self, student, session, role, text, agent=""):
        with self._db() as db:
            db.execute("INSERT INTO messages(student,session,role,agent,text) VALUES(?,?,?,?,?)",
                       (student, session, role, agent, text))

    def history(self, student, session, limit=8) -> list[dict]:
        with self._db() as db:
            rows = db.execute("SELECT role,text FROM messages WHERE student=? AND session=? ORDER BY id DESC LIMIT ?",
                              (student, session, limit)).fetchall()
        return [dict(r) for r in reversed(rows)]

    # --- карточки -----------------------------------------------------
    def add_card(self, student, topic_id, payload: dict) -> int:
        with self._db() as db:
            return db.execute("INSERT INTO cards(student,topic_id,payload) VALUES(?,?,?)",
                              (student, topic_id, json.dumps(payload, ensure_ascii=False))).lastrowid

    def answer_card(self, student, card_id, option) -> dict | None:
        """Засчитывает только первый ответ. None, если карточки нет или на неё уже ответили."""
        with self._db() as db:
            done = db.execute("UPDATE cards SET answer=? WHERE id=? AND student=? AND answer IS NULL",
                              (option, card_id, student)).rowcount
            if not done:
                return None
            row = db.execute("SELECT * FROM cards WHERE id=?", (card_id,)).fetchone()
        return {"topicId": row["topic_id"], **json.loads(row["payload"])}

    def reset(self, student):
        with self._db() as db:
            for table in ("weak_spots", "messages", "cards"):
                db.execute(f"DELETE FROM {table} WHERE student=?", (student,))
