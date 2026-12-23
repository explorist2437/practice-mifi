"""Recompute the report from the offline run and the team's archived counts."""
import csv
import json
from pathlib import Path

RESULTS = Path(__file__).resolve().parents[1] / "results"


def metrics(data):
    def f1(d):
        return 2*d["tp"]/(2*d["tp"] + d["fp"] + d["fn"])
    def share(k):
        return data[k]["correct"]/data[k]["n"]
    m = data["memory"]
    return {
        "routing": share("router"),
        "phrases_f1": f1(data["phrases"]),
        "all_topics_f1": f1(m),
        "correct_topic": m["topic_correct"]/m["topic_total"],
        "memory_precision": m["topic_correct"]/m["saved"],
        "sessions": share("sessions"),
        "no_fallback": data["dialogs"]["ok"]/data["dialogs"]["n"],
    }


if __name__ == "__main__":
    def load(name):
        return metrics(json.loads((RESULTS/name).read_text(encoding="utf-8")))
    rules = load("rules.json")
    team = load("team_measurement.json")
    with (RESULTS/"comparison.csv").open("w", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(["metric", "local_rules_pct", "reported_gigachat_pct"])
        for key in rules:
            writer.writerow([key, round(100*rules[key],1), round(100*team[key],1)])
