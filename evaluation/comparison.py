"""Metrics shared by the historical CSV and by fresh model runs."""
import csv
import json
from pathlib import Path

RESULTS = Path(__file__).resolve().parents[1] / "results"


def metrics(data):
    def fraction(a, b):
        return a / b if b else None

    def f1(d):
        return fraction(2*d["tp"], 2*d["tp"] + d["fp"] + d["fn"])

    def share(k):
        return fraction(data[k]["correct"], data[k]["n"])

    m = data["memory"]
    return {
        "routing": share("router"),
        "phrases_f1": f1(data["phrases"]),
        "all_topics_f1": f1(m),
        "correct_topic": fraction(m["topic_correct"], m["topic_total"]),
        "memory_precision": fraction(m["topic_correct"], m["saved"]),
        "sessions": share("sessions"),
        "no_fallback": fraction(data["dialogs"]["ok"], data["dialogs"]["n"]),
    }


def load(name):
    return json.loads((RESULTS / name).read_text(encoding="utf-8"))


def percent(value):
    return round(100 * value, 1) if value is not None else None


def write_comparison(dest, current=None):
    columns = {"local_rules_pct": metrics(load("rules.json")),
               "reported_gigachat_pct": metrics(load("team_measurement.json"))}
    if current is not None:
        columns["current_run_pct"] = metrics(current)
    with (dest / "comparison.csv").open("w", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(["metric", *columns])
        for key in columns["local_rules_pct"]:
            writer.writerow([key, *(percent(col[key]) for col in columns.values())])


if __name__ == "__main__":
    write_comparison(RESULTS)
