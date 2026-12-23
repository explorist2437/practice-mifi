"""Offline screen recording and end-to-end verification with a restarted HTTP server."""
import random
import shutil
import subprocess
import tempfile
import threading
from contextlib import contextmanager
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from werkzeug.serving import make_server
from backend.app import create_app
from backend.config import Settings
from backend.course import LESSONS

OUT = Path(__file__).parent / "media"
OUT.mkdir(exist_ok=True)


@contextmanager
def serve(db, port=0):
    server = make_server("127.0.0.1", port, create_app(db, Settings("", "", "")))
    worker = threading.Thread(target=server.serve_forever)
    worker.start()
    try:
        yield server.server_port
    finally:
        server.shutdown()
        worker.join()
        server.server_close()


def demo(folder, browser):
    context = browser.new_context(viewport={"width":1280,"height":720}, reduced_motion="reduce")
    errors = []
    context.on("request", lambda r: None if r.url.startswith("http://127.0.0.1:") else errors.append(r.url))
    context.on("weberror", lambda e: errors.append(str(e.error)))
    shots = []
    elapsed = 0

    def shot(seconds, caption, target=None, name=None):
        nonlocal elapsed
        page.wait_for_timeout(400)
        if name:
            (target or page).screenshot(path=OUT / (name + ".png"), animations="disabled")
        page.screenshot(path=folder / f"{len(shots)}.png", animations="disabled")
        shots.append((elapsed, elapsed + seconds, caption))
        elapsed += seconds

    db = folder / "demo.db"
    with serve(db) as port:
        url = f"http://127.0.0.1:{port}/"
        page = context.new_page()
        page.goto(url)
        student, session = page.evaluate("[STUDENT_ID, SESSION_ID]")
        shot(2, "OxfordFox AI   /   Курс B1   •   Показ без внешней модели", name="home")
        page.get_by_text("Спросить Барнаби →").click()
        entry = page.locator("#hub-chat-input")
        entry.fill("I have seen him yesterday.")
        shot(3, "01    /    Пишем фразу с ошибкой в выборе времени")
        entry.press("Enter")
        expect(page.locator("#hub-chat-log")).to_contain_text("I saw him yesterday")
        shot(4, "02    /    Маркер yesterday подсказывает Past Simple", page.locator("#hub-chat-log > div").last, "fix")
        page.keyboard.press("Escape")
        page.locator('[data-nav-page="debug"]').click()
        row = page.get_by_text("Последняя ошибка: I have seen him yesterday.", exact=False).first.locator("../..")
        expect(row).to_contain_text("Unit 2A")
        row.evaluate("el=>el.scrollIntoView({block:'center'})")
        shot(4, "03    /    В профиле появилась тема 2A. Следующее повторение через день", row, "profile")
        page.close()
    with serve(db, port):
        page = context.new_page()
        page.goto(url + "#chat")
        assert page.evaluate("STUDENT_ID") == student and page.evaluate("SESSION_ID") != session
        expect(page.locator("#hub-chat-log")).not_to_contain_text("yesterday")
        entry = page.locator("#hub-chat-input")
        entry.fill("Что мне повторить?")
        shot(4, "04    /    Сервер перезапущен. В новой вкладке задаём вопрос без названия темы")
        with page.expect_response("**/api/chat") as info:
            entry.press("Enter")
        card = info.value.json()["card"]
        assert card["topicId"] == "2A" and "correct" not in card
        expect(page.locator(".card-option")).to_have_count(4)
        shot(4, "05    /    Помощник выбрал упражнение из урока 2A по сохранённой ошибке",
             page.locator("#hub-chat-log > div").last, "card")
        answer = next(q["correct"] for q in LESSONS["2A"]["quiz"] if q["q"] == card["question"])
        page.get_by_role("button", name=answer, exact=True).click()
        expect(page.locator("#hub-chat-log")).to_contain_text("Верно!")
        expect(page.locator("#chat")).to_have_css("position", "fixed")
        shot(4, "06    /    Выбираем верный ответ. Сервер засчитывает его один раз",
             page.locator("#hub-chat-log > div").last, "solved")
        page.keyboard.press("Escape")
        page.locator('[data-nav-page="debug"]').click()
        row = page.get_by_text("Последняя ошибка: I have seen him yesterday.", exact=False).first.locator("../..")
        row.evaluate("el=>el.scrollIntoView({block:'center'})")
        shot(3, "07    /    В профиле сохранилась исходная ошибка. Срок повторения пересчитан", row, "after")
        page.close()
    context.close()
    assert not errors, errors
    srt, frames = "", ""
    for i, (start,end,caption) in enumerate(shots):
        srt += f"{i+1}\n00:00:{start:02},000 --> 00:00:{end:02},000\n{caption}\n\n"
        frames += f"file '{i}.png'\nduration {end-start}\n"
    (folder/"captions.srt").write_text(srt,encoding="utf-8")
    (folder/"frames.txt").write_text(frames+f"file '{i}.png'\n", encoding="utf-8")
    subprocess.run(["ffmpeg","-v","error","-y","-f","concat","-i","frames.txt",
                    "-vf","fps=15,pad=1280:792:0:0:0x142842,subtitles=captions.srt:force_style='FontName=Noto Sans,FontSize=8,MarginV=8,Outline=0,Bold=1'",
                    "-t",str(elapsed),"-c:v","libx264","-threads","3","-pix_fmt","yuv420p","-crf","16",
                    "-movflags","+faststart",str(OUT.resolve() / "demo.mp4")], check=True, cwd=folder)
    print("Verified server restart, new session, old profile, quiz submission.", elapsed,"s")


if __name__ == "__main__":
    random.seed(1)
    with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium") or shutil.which("google-chrome"))
        demo(Path(tmp), browser)
        browser.close()
