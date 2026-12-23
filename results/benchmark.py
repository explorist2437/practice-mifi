"""Run from the extracted archive or the repository: python results/benchmark.py --help"""
import argparse
import csv
import os
import random
import sys
import tempfile
from datetime import datetime, timezone
from getpass import getpass
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

from backend.agents.router import PROMPT, Route
from backend.config import DEFAULT_BASE_URL, Settings
from backend.course import topics_for_prompt
from backend.llm import LLM, LLMError
from evaluation import check_profile, comparison, run_eval
from results import verify

REFERENCE = comparison.load("team_measurement.json")
NAMES = {
    "routing": "Выбор агента",
    "phrases_f1": "F1 на двух конструкциях",
    "all_topics_f1": "F1 по 15 темам",
    "correct_topic": "Верная тема среди ошибочных фраз",
    "memory_precision": "Верные темы на число принятых записей",
    "sessions": "Тема после смены сессии",
    "no_fallback": "Диалоги без резервного ответа",
}


def model_settings(model, url, no_key):
    url = url.rstrip("/")
    parsed = urlsplit(url)
    local = parsed.hostname in {"localhost", "127.0.0.1", "::1"}
    if (not parsed.hostname or parsed.username is not None or parsed.query or parsed.fragment
            or not (parsed.scheme == "https" or local and parsed.scheme == "http")):
        raise SystemExit("Нужен адрес API с HTTPS без ключа в URL. Для localhost допустим HTTP.")
    if no_key and not local:
        raise SystemExit("--no-key разрешён только для локального сервера.")
    # Never forward a Cloud.ru credential to a custom endpoint.
    env = "CLOUD_API_KEY" if url == DEFAULT_BASE_URL else "BENCHMARK_API_KEY"
    key = "local" if no_key else os.getenv(env, "").strip()
    if not key:
        if not sys.stdin.isatty():
            raise SystemExit(f"Нет ключа. Задайте {env} в окружении или запустите в терминале.")
        key = getpass(f"Ключ для {parsed.hostname} (ввод скрыт): ").strip()
    if not key or not key.isascii() or any(ch.isspace() for ch in key):
        raise SystemExit("Проверьте формат ключа.")
    if key == model and not no_key:
        raise SystemExit("В --model укажите название модели, ключ вводится отдельно.")
    return Settings(key, url, model)


def check_connection(llm):
    """Two probes outside the scored datasets. No provider response or key is printed."""
    try:
        llm.chat("Reply in one word.", [{"role": "user", "text": "Say hello."}], max_tokens=200)
        llm.structured(PROMPT.format(topics=topics_for_prompt()), "Хочу обсудить поездку.", Route, max_tokens=200)
    except LLMError as error:
        raise SystemExit(f"Проверка API не пройдена. {error}. Замер не начат.") from None
    print("API отвечает. Получены текст и структурированный ответ.", flush=True)


def control(dest):
    with tempfile.TemporaryDirectory() as folder:
        rows = check_profile.check(Path(folder) / "control.db")
    run_eval.save_rows(dest / "quiz_profile", rows)
    run_eval.save_rows(dest / "intervals", check_profile.intervals())
    return sum(r["restored"] == r["selected"] == r["input_topic"] for r in rows), len(rows)


def display(x):
    return "н/д" if x is None else f"{comparison.percent(x):.1f}%"


def report(dest, summary, profiles):
    comparison.write_comparison(dest, summary)
    base = comparison.metrics(comparison.load("rules.json"))
    historical = comparison.metrics(REFERENCE)
    measured = comparison.metrics(summary)
    model = summary["model"]
    r, m, s, d = (summary[k] for k in ("router", "memory", "sessions", "dialogs"))
    lines = [
        "# OxfordFox · проверка модели" if summary["mode"] == "llm" else "# OxfordFox · проверка правил",
        "", f"Текущий запуск — `{model}` · {summary['date']} · Python {sys.version.split()[0]}.",
        "В столбце GigaChat приведена сводка команды от 23 декабря. Последний столбец рассчитан заново.",
        "", "| Метрика | Правила, архив | GigaChat, презентация | Текущий запуск |",
        "|---|---:|---:|---:|",
        *(f"| {label} | {display(base[k])} | {display(historical[k])} | {display(measured[k])} |"
          for k, label in NAMES.items()),
        "", "## Контрольные числа текущего запуска", "",
        f"- Выбор агента — {r['correct']}/{r['n']}.",
        f"- Обнаружение ошибок на {m['n']} фразах — TP {m['tp']}, FP {m['fp']}, FN {m['fn']}.",
        f"- Ожидаемые темы — {m['topic_correct']}/{m['topic_total']}. Принято записей — {m['saved']}.",
        f"- Выбор темы после смены сессии — {s['correct']}/{s['n']}. Пар с резервным ответом — {s['pairs_with_fallback']}.",
        f"- Независимая проверка профиля с известным кодом урока — {profiles[0]}/{profiles[1]}.",
        f"- Диалоги без сбоев — {d['ok']}/{d['n']}. Медиана {d['median_seconds']} с, максимум {d['max_seconds']} с.",
        f"- Среднее число учтённых токенов на сообщение — {d['mean_tokens']}.",
    ]
    if summary["mode"] == "llm":
        initial = summary["failed_calls"]
        if summary["retries"]:
            initial = 0
            for name in ("router", "phrases", "topics"):
                with (dest / f"llm_{name}_attempt_1.csv").open(encoding="utf-8", newline="") as f:
                    initial += sum(row["failed"] == "True" for row in csv.DictReader(f))
        total = r["n"] + summary["phrases"]["n"] + m["n"]
        lines += [
            f"- Технические сбои на первых {total} примерах — сначала {initial}, в итоге {summary['failed_calls']}.",
            f"- Повторяли только сбойные примеры, до {summary['retries']} раз. Итог включает ответы по правилам при сбоях.",
        ]
    else:
        lines.append("- В этом запуске внешняя модель отключена. Стабильность правил не измеряет доступность API.")
    lines.append("\nПустое значение в CSV и «н/д» означают нулевой знаменатель. Качество обучения здесь не измеряется.")
    text = "\n".join(lines) + "\n"
    (dest / "report.md").write_text(text, encoding="utf-8")
    print(text)


def interactive():
    print("OxfordFox · проверка на пяти наборах")
    print("Для облачных моделей выполняется несколько сотен запросов по тарифу провайдера.")
    print("1. Своя модель     2. GigaChat из презентации     3. Правила без сети")
    choice = input("Режим [1]: ").strip() or "1"
    if choice == "3":
        return ["--rules"]
    if choice == "2":
        return ["--gigachat"]
    if choice != "1":
        raise SystemExit("Выберите 1, 2 или 3.")
    url = input(f"Адрес API [{DEFAULT_BASE_URL}]: ").strip() or DEFAULT_BASE_URL
    name = input("Название модели (ключ вводится отдельно): ").strip()
    if not name:
        raise SystemExit("Укажите имя модели.")
    options = ["--model", name, "--base-url", url]
    if urlsplit(url).hostname in {"localhost", "127.0.0.1", "::1"}:
        if input("Сервер требует ключ? [y/N]: ").lower() not in ("y", "yes", "д", "да"):
            options.append("--no-key")
    return options


def main():
    parser = argparse.ArgumentParser(description="Сравнить OxfordFox с показателями презентации на тех же наборах.")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--rules", action="store_true", help="бесплатная проверка без модели")
    mode.add_argument("--gigachat", action="store_true", help="Cloud.ru, модель из презентации")
    mode.add_argument("--model", help="точное имя модели OpenAI-совместимого API")
    parser.add_argument("--base-url", help="базовый URL API, обычно заканчивается на /v1")
    parser.add_argument("--no-key", action="store_true", help="локальная модель без авторизации")
    parser.add_argument("--check", action="store_true", help="только проверить доступность модели и формат ответа")
    parser.add_argument("--retry-failed", type=int, default=1, choices=range(4), help="повторы после сбоя, по умолчанию 1")
    args = parser.parse_args(interactive() if len(sys.argv) == 1 and sys.stdin.isatty() else None)
    if (args.rules and args.check) or ((args.base_url or args.no_key) and not args.model):
        parser.error("--check требует модель, --base-url и --no-key применяются только с --model")
    try:
        verify.check_inputs()
    except (ValueError, OSError) as exc:
        raise SystemExit(f"Проверка наборов не пройдена. {exc}") from None
    llm = None
    if not args.rules:
        name = REFERENCE["model"] if args.gigachat else args.model
        settings = model_settings(name, args.base_url or DEFAULT_BASE_URL, args.no_key)
        llm = LLM(settings)
        check_connection(llm)
        if args.check:
            return

    random.seed(26)
    run_eval.WORKERS = 1
    dest = HERE / "runs" / datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S_%fZ")
    dest.mkdir(parents=True)
    print(f"Папка запуска — {dest}", flush=True)
    summary = run_eval.evaluate(llm, dest, args.retry_failed if llm else 0)
    report(dest, summary, control(dest))
    verify.verify(dest)
    print(f"OK · Все семь метрик сверены с CSV. Отчёт — {dest / 'report.md'}")


if __name__ == "__main__":
    main()
