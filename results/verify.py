"""Independent, standard-library-only recalculation from the five row-level CSVs."""
import argparse
import csv
import hashlib
import json
import statistics
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE.parent / "evaluation" / "data"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_inputs():
    manifest = json.loads((HERE / "datasets.json").read_text(encoding="utf-8"))
    for name, expected in manifest.items():
        raw = (DATA / name).read_bytes().replace(b"\r\n", b"\n")
        require(hashlib.sha256(raw).hexdigest() == expected, f"Набор {name} изменён")
    return manifest


def read(path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def percent(a, b):
    return round(a / b * 100, 1) if b else None


def verify(folder):
    check_inputs()
    tag = "llm" if (folder / "llm.json").exists() else "rules"
    summary = json.loads((folder / f"{tag}.json").read_text(encoding="utf-8"))
    percentages = {}
    counts = {}
    failures = 0

    def pairs(name):
        source = read(DATA / ("requests.csv" if name == "router" else f"{name}.csv"))
        rows = read(folder / f"{tag}_{name}.csv")
        require(len(rows) == len(source), f"{name}: число строк отличается от набора")
        for idx, (ref, row) in enumerate(zip(source, rows), 1):
            ident = "first_session" if name == "sessions" else "text"
            require(ref["text"] == row[ident], f"{name}: текст или порядок, строка {idx}")
            for field in ("id", "topic"):
                if field in ref:
                    require(ref[field] == row[field], f"{name}: {field}, строка {idx}")
        # A retry must contain exactly the rows that failed on the preceding attempt.
        if name in ("router", "phrases", "topics") and summary.get("retries"):
            pending = [row["id"] for row in source]
            accepted = {}
            for n in range(1, summary["retries"] + 2):
                if not pending:
                    break
                batch = read(folder / f"{tag}_{name}_attempt_{n}.csv")
                require([item["id"] for item in batch] == pending, f"{name}: неверный состав попытки {n}")
                accepted.update({item["id"]: item for item in batch})
                pending = [item["id"] for item in batch if item["failed"] == "True"]
            require(list(accepted.values()) == rows, f"{name}: последняя попытка расходится с ответами")
        return list(zip(source, rows))

    routed = pairs("router")
    hits = sum(ref["label"] == row["actual"] for ref, row in routed)
    percentages["routing"] = percent(hits, len(routed))
    counts["router"] = dict(n=len(routed), correct=hits)
    failures += sum(row["failed"] == "True" for _, row in routed)
    for name, key in (("phrases", "phrases_f1"), ("topics", "all_topics_f1")):
        data = pairs(name)
        tp = fp = fn = right = saved = 0
        for ref, row in data:
            predicted = row["topics"].split()
            positive = ref["label"] == "1" if name == "phrases" else bool(ref["expected"])
            tp += int(positive and bool(predicted))
            fp += int(not positive and bool(predicted))
            fn += int(positive and not predicted)
            right += int(ref.get("expected") in predicted)
            saved += len(predicted)
            failures += int(row["failed"] == "True")
        percentages[key] = percent(2*tp, 2*tp + fp + fn)
        det = dict(n=len(data), tp=tp, fp=fp, fn=fn)
        if name == "topics":
            percentages["correct_topic"] = percent(right, tp + fn)
            percentages["memory_precision"] = percent(right, saved)
            det.update(topic_correct=right, topic_total=tp + fn, saved=saved)
        counts["memory" if name == "topics" else name] = det
    sessions = pairs("sessions")
    hits = sum(ref["topic"] == row["second_session_topic"] for ref, row in sessions)
    counts["sessions"] = dict(correct=hits, n=len(sessions))
    percentages["sessions"] = percent(hits, len(sessions))
    messages = pairs("dialogs")
    ok = sum(not row["note"] for _, row in messages)
    seconds = [float(row["seconds"]) for _, row in messages]
    percentages["no_fallback"] = percent(ok, len(messages))
    counts["dialogs"] = dict(n=len(messages), ok=ok, median_seconds=round(statistics.median(seconds), 2),
                             max_seconds=max(seconds), mean_tokens=round(statistics.mean(
                                 int(row["tokens"]) for _, row in messages)))
    for group, values in counts.items():
        for key, value in values.items():
            require(summary[group][key] == value, f"Счётчик {group}.{key} расходится с CSV")
    require(summary["failed_calls"] == failures, "Не совпало число технических сбоев")
    column = "local_rules_pct" if folder.resolve() == HERE else "current_run_pct"
    table = read(folder / "comparison.csv")
    require([row["metric"] for row in table] == list(percentages), "Неполная таблица сравнения")
    for row in table:
        value = float(row[column]) if row[column] else None
        require(percentages[row["metric"]] == value, f"Расхождение для {row['metric']}")
    return percentages


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Сверить метрики с исходными CSV без запросов к модели")
    parser.add_argument("folder", nargs="?", type=Path, help="папка конкретного запуска")
    parser.add_argument("--rules", action="store_true", help="сверить архивные результаты правил")
    args = parser.parse_args()
    folder = HERE if args.rules else args.folder
    if not folder:
        folder = max((f.parent for f in (HERE / "runs").glob("*/comparison.csv")), default=None)
        if not folder:
            parser.error("Нет готового запуска. Запустите benchmark.py или укажите --rules.")
    print(folder)
    try:
        for metric, value in verify(folder).items():
            print(metric, "н/д" if value is None else f"{value:.1f}%")
    except (ValueError, KeyError, OSError) as exc:
        raise SystemExit(f"Проверка не пройдена. {exc}") from None
    print("OK · Все семь показателей совпали с пересчётом по строкам.")
