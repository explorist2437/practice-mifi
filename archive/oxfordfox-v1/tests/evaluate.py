"""Reproduce the two annotated evaluations and browser regression checks."""
import csv
import json
import shutil
import threading
from collections import Counter
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright, expect

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
SITE = ROOT / "projects/oxfordfox"
RESULTS = ROOT / "results"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def site():
    handler = partial(QuietHandler, directory=str(SITE))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}"
        finally:
            server.shutdown()
            thread.join()


def launch(pw):
    return pw.chromium.launch(executable_path=shutil.which("chromium") or shutil.which("google-chrome"))


def dataset(name):
    with (HERE / f"{name}.csv").open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    if len(rows) != 40 or len({r["id"] for r in rows}) != 40 or len({r["text"] for r in rows}) != 40:
        raise ValueError(f"{name}: expected 40 unique rows")
    return rows


def metrics(rows, field):
    counts = Counter((r["expected"], r[field]) for r in rows)
    tp, tn, fp, fn = (counts[k] for k in [(1, 1), (0, 0), (0, 1), (1, 0)])
    return dict(tp=tp, tn=tn, fp=fp, fn=fn, accuracy=(tp+tn)/len(rows),
                precision=tp/(tp+fp) if tp+fp else 0, recall=tp/(tp+fn),
                f1=2*tp/(2*tp+fp+fn))


def main():
    with site() as url, sync_playwright() as pw:
        browser = launch(pw)
        errors = []
        page = browser.new_page()
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("request", lambda r: None if r.url.startswith(url + "/") else errors.append(r.url))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.goto(url)
        result = page.evaluate((HERE / "check.js").read_text(encoding="utf-8"),
                               {key: dataset(key) for key in ["requests", "phrases"]})
        page.close()
        # A separate profile for the visible interactions, independent of check.js.
        page = browser.new_page()
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("request", lambda r: None if r.url.startswith(url + "/") else errors.append(r.url))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.goto(url)
        expect(page.locator("#nav-btn-admin")).to_be_hidden()
        page.locator('[data-nav-page="roadmap"]').click()
        expect(page.locator('.duo-btn[onclick^="openLessonFromRoadmap"]')).to_have_count(15)
        page.locator(".duo-btn[onclick*=\"openLessonFromRoadmap('2A')\"]").click()
        expect(page.locator("h2").first).to_contain_text("Present Perfect")
        page.get_by_role("button", name="have seen", exact=True).click()
        expect(page.locator("main")).to_contain_text("Ошибка (Записано")
        for answer in ["saw", "gone", "from"]:
            page.get_by_role("button", name=answer, exact=True).click()
        page.get_by_role("button", name="Завершить чекпоинт").click()
        page.reload()
        expect(page.locator("main")).to_contain_text("Чекпоинт пройден")
        page.get_by_role("button", name="saw", exact=True).click()
        if page.evaluate("appState.stats.xp") != 480:
            raise AssertionError("Unexpected XP after reload")
        for name in ["debug", "leaderboard", "settings", "admin"]:
            page.goto(f"{url}/{name}.html")
            expect(page.locator("main")).not_to_be_empty()
        version = browser.version
        browser.close()
        if errors:
            raise AssertionError(errors)
    router = result["router"]
    labels = sorted({r["expected"] for r in router})
    matrix = {key: [sum(r["expected"] == key and r["actual"] == col for r in router)
                    for col in labels] for key in labels}
    summary = dict(chromium=version, assertions=len(result["cases"]), quiz=len(result["items"]),
                   ui="2A: wrong, 3 correct, complete, reload, duplicate → 480 XP",
                   baseline=metrics(result["detector"], "baseline"),
                   current=metrics(result["detector"], "actual"),
                   router_correct=sum(r["actual"] == r["expected"] for r in router),
                   router_total=len(router), columns=labels, matrix=matrix)
    RESULTS.mkdir(exist_ok=True)
    for name in ["router", "detector", "items"]:
        with (RESULTS / f"{name}.csv").open("w", encoding="utf-8", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=result[name][0], lineterminator="\n")
            writer.writeheader()
            writer.writerows(result[name])
    data = json.dumps(summary, indent=2, ensure_ascii=False)
    (RESULTS / "summary.json").write_text(data + "\n", encoding="utf-8")
    print(data)


if __name__ == "__main__":
    main()
