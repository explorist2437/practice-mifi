"""Расчёт метрик, обещанных на КП2.

  python -m evaluation.run_eval            с нейросетью (нужен ключ в .env)
  python -m evaluation.run_eval --rules    прежние правила без нейросети (baseline, бесплатно)

Результаты: results/llm.json или results/rules.json, рядом CSV с ответом на каждый пример.
"""
import argparse
import csv
import json
import statistics
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from pathlib import Path

from backend.agents import memory, router
from backend.agents.base import Tools
from backend.config import ROOT, load_settings
from backend.course import TOPICS
from backend.graph import Tutor
from backend.llm import LLM
from backend.storage import Storage

DATA, RESULTS = ROOT / "evaluation" / "data", ROOT / "results"
WORKERS = 5  # параллельные запросы к API

# Диалоги для замера времени и стабильности: обычные сообщения всех четырёх видов.
MESSAGES = ["Hi! Yesterday I go to the cinema with my friend.", "The film was very interesting, I liked it a lot.",
            "Объясни разницу между Past Simple и Present Perfect", "Дай мне задание", "Какие у меня ошибки?",
            "Почему нельзя сказать I am knowing?", "I want to travel to Italy next summer.", "Хочу потренироваться",
            "Проверь: She don't like coffee", "What do you think about winter holidays?"]
# Сессия 1: фраза с ошибкой по теме. Сессия 2: агент должен дать задание по этой же теме.
SESSIONS = {"3B": "My mother is doctor in a big hospital.", "2A": "I have seen him yesterday.", "2B": "She has been knowing him for ten years.",
            "3A": "My brother is more taller than me.", "4A": "You must to wear a helmet here.",
            "5B": "I am not used to drive on the left.", "6A": "This house built in 1990.",
            "7A": "If it will rain tomorrow we will stay at home.", "8A": "She asked me where did I live.",
            "9A": "If I would have known about it, I would have come."}


ALLOWED = {"requests": ("label", {"speaking", "curriculum", "srs", "memory"}), "phrases": ("label", {"0", "1"}),
           "topics": ("expected", {*TOPICS, ""})}


def load(name):
    """Читает примеры и сразу называет строку с опечаткой: файлы дополняют вручную."""
    with (DATA / f"{name}.csv").open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    column, allowed = ALLOWED[name]
    seen = set()
    for r in rows:
        where = f"Файл {name}.csv, строка {r['id']}: "
        if None in r or not r.get("text"):
            sys.exit(where + "проверьте запятые. Фразу с запятой внутри возьмите в двойные кавычки.")
        if r[column] not in allowed:
            sys.exit(where + f"неизвестная метка «{r[column]}». Можно: {', '.join(sorted(a for a in allowed if a))}")
        if r["id"] in seen:
            sys.exit(where + "такой номер уже есть.")
        seen.add(r["id"])
    return rows


def save_rows(name, rows):
    with (RESULTS / f"{name}.csv").open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=rows[0], lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def parallel(fn, items, *, audit=None, retries=0):
    """Retry failed calls only, retaining the attempts for the first three sets."""
    items = list(items)
    rows = []
    remaining = list(range(len(items)))
    for run in range(retries+1):
        batch = [items[i] for i in remaining]
        attempt = run_batch(fn, batch)
        if audit and retries:
            save_rows(f"{audit}_attempt_{run+1}", attempt)
        if not rows:
            rows = attempt.copy()
        else:
            for i, value in zip(remaining, attempt):
                rows[i] = value
        remaining = [i for i in remaining if rows[i]["failed"]] if retries else []
        if not remaining:
            break
    return rows


def run_batch(fn, items):
    if WORKERS == 1:
        return list(map(fn, items))
    with ThreadPoolExecutor(WORKERS) as pool:
        return list(pool.map(fn, items))


def ratio(a, b):
    return round(a / b, 4) if b else None


def detection(rows):
    """rows: expected и found — есть ли ошибка на самом деле и нашёл ли её агент."""
    tp = sum(r["expected"] and r["found"] for r in rows)
    fp = sum(not r["expected"] and r["found"] for r in rows)
    fn = sum(r["expected"] and not r["found"] for r in rows)
    return {"n": len(rows), "correct": len(rows) - fp - fn, "tp": tp, "fp": fp, "fn": fn,
            "precision": ratio(tp, tp + fp), "recall": ratio(tp, tp + fn), "f1": ratio(2 * tp, 2 * tp + fp + fn)}


def eval_router(tools, tag, retries=0):
    def one(r):
        out = router.run({"text": r["text"], "mode": "auto"}, tools)
        return {**r, "actual": out["route"], "failed": bool(out.get("fallbacks"))}
    rows = parallel(one, load("requests"), audit=f"{tag}_router", retries=retries)
    save_rows(f"{tag}_router", rows)
    return {"n": len(rows), "correct": sum(r["label"] == r["actual"] for r in rows),
            "by_agent": {a: ratio(sum(r["actual"] == a for r in rows if r["label"] == a),
                                  sum(r["label"] == a for r in rows)) for a in sorted({r["label"] for r in rows})}}, rows


def eval_phrases(tools, tag, retries=0):
    """Тот же набор, на котором измеряли прошлую версию: сравнение «до и после»."""
    def one(r):
        out = memory.analyze(r["text"], tools)
        return {"id": r["id"], "text": r["text"], "expected": r["label"] == "1", "found": bool(out["errors"]),
                "topics": " ".join(e["topic_id"] for e in out["errors"]), "failed": bool(out["fallback"])}
    rows = parallel(one, load("phrases"), audit=f"{tag}_phrases", retries=retries)
    save_rows(f"{tag}_phrases", rows)
    return detection(rows), rows


def eval_topics(tools, tag, retries=0):
    """Точность извлечения памяти: верная тема, без выдумок и дублей."""
    def one(r):
        out = memory.analyze(r["text"], tools)
        topics = [e["topic_id"] for e in out["errors"]]
        return {"id": r["id"], "text": r["text"], "expected_topic": r["expected"], "topics": " ".join(topics),
                "corrections": " | ".join(e["correction"] for e in out["errors"]), "expected": bool(r["expected"]),
                "found": bool(topics), "topic_ok": r["expected"] in topics, "saved": len(topics),
                "duplicates": len(topics) - len(set(topics)), "rejected": len(out["rejected"]), "failed": bool(out["fallback"])}
    rows = parallel(one, load("topics"), audit=f"{tag}_topics", retries=retries)
    save_rows(f"{tag}_topics", rows)
    saved, right = sum(r["saved"] for r in rows), sum(r["topic_ok"] for r in rows)
    return {**detection(rows), "topic_correct": right, "topic_total": sum(r["expected"] for r in rows),
            "saved": saved, "memory_precision": ratio(right, saved), "duplicates": sum(r["duplicates"] for r in rows),
            "rejected_by_code": sum(r["rejected"] for r in rows)}, rows


def eval_sessions(llm, tag, folder):
    """Память между сессиями: вторая сессия открывает базу заново, как после перезапуска сервера."""
    def one(item):
        topic, text = item
        path = Path(folder) / f"s_{topic}.db"
        Tutor(Tools(llm, Storage(path))).ask("student", "first", text)
        second = Tutor(Tools(llm, Storage(path)))
        got = second.ask("student", "second", "Что мне повторить?", mode="srs")["card"]["topicId"]
        control = second.ask("newcomer", "second", "Что мне повторить?", mode="srs")["card"]["topicId"]
        return {"topic": topic, "first_session": text, "second_session_topic": got, "ok": got == topic,
                "newcomer_topic": control}
    rows = parallel(one, SESSIONS.items())
    save_rows(f"{tag}_sessions", rows)
    return {"n": len(rows), "correct": sum(r["ok"] for r in rows),
            "newcomer_same_topic": sum(r["newcomer_topic"] == r["topic"] for r in rows)}


def eval_dialogs(llm, tag, folder):
    """Время ответа и стабильность. Сообщения идут по одному, чтобы параллельность не искажала время."""
    tutor, rows = Tutor(Tools(llm, Storage(Path(folder) / "dialog.db"))), []
    for text in MESSAGES:
        started = time.perf_counter()
        try:
            out = tutor.ask("student", "dialog", text)
            ok, tokens, note = not out["fallbacks"], out["tokens"], "; ".join(out["fallbacks"])
        except Exception as exc:  # падение — тоже результат
            ok, tokens, note = False, 0, repr(exc)
        rows.append({"text": text, "seconds": round(time.perf_counter() - started, 2), "tokens": tokens, "ok": ok, "note": note})
    save_rows(f"{tag}_dialogs", rows)
    seconds = [r["seconds"] for r in rows]
    return {"n": len(rows), "ok": sum(r["ok"] for r in rows), "mean_seconds": round(statistics.mean(seconds), 2),
            "median_seconds": round(statistics.median(seconds), 2), "max_seconds": max(seconds),
            "mean_tokens": round(statistics.mean(r["tokens"] for r in rows))}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--rules", action="store_true", help="baseline без нейросети")
    global WORKERS
    parser.add_argument("--serial", action="store_true", help="проверять по одному примеру")
    parser.add_argument("--retry-failed", type=int, default=0, choices=range(4),
                        help="до 3 дополнительных попыток на сбоях первых трёх наборов")
    args = parser.parse_args()
    if args.serial:
        WORKERS = 1
    settings = load_settings()
    if not args.rules and not settings.has_key:
        sys.exit("В файле .env нет ключа. Вставьте его или запустите с --rules.")
    llm, tag = (None, "rules") if args.rules else (LLM(settings), "llm")
    RESULTS.mkdir(exist_ok=True)
    started = time.perf_counter()
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        tools = Tools(llm, Storage(Path(folder) / "x.db"))
        print("1/5 диспетчер"); router_result, a = eval_router(tools, tag, args.retry_failed)
        print("2/5 поиск ошибок (набор прошлой версии)"); phrases, b = eval_phrases(tools, tag, args.retry_failed)
        print("3/5 темы и память"); topics, c = eval_topics(tools, tag, args.retry_failed)
        failed = sum(r["failed"] for r in a + b + c)
        if llm and failed > len(a + b + c) * 0.1:
            sys.exit(f"Нейросеть не ответила на {failed} запросов из {len(a + b + c)}. Метрики не сохранены: "
                     "проверьте ключ командой python check_key.py")
        print("4/5 память между сессиями"); sessions = eval_sessions(llm, tag, folder)
        print("5/5 время и стабильность"); dialogs = eval_dialogs(llm, tag, folder)
    summary = {"mode": tag, "model": settings.model if llm else "правила без LLM",
               "date": datetime.now().strftime("%d.%m.%Y %H:%M"), "topics_in_course": len(TOPICS) - 1,
               "router": router_result, "phrases": phrases, "memory": topics, "sessions": sessions, "dialogs": dialogs,
               "failed_calls": failed}
    (RESULTS / f"{tag}.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    print(f"\nГотово за {time.perf_counter() - started:.0f} с. Сводка и ответы сохранены в results/")


if __name__ == "__main__":
    main()
