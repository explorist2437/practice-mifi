"""Re-record the narrated-by-captions offline demo. Requires ffmpeg with libass."""
import subprocess
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from evaluate import ROOT, site, launch

OUT = ROOT / "defense/media"
OUT.mkdir(exist_ok=True, parents=True)
FPS = 8


def clock(frame):
    seconds, ms = divmod(frame * 1000 // FPS, 1000)
    return f"00:{seconds // 60:02}:{seconds % 60:02},{ms:03}"


def capture(folder, page):
    frames, captions = 0, []
    def hold(seconds, caption):
        nonlocal frames
        start = frames
        for _ in range(round(seconds * FPS)):
            page.screenshot(path=folder / f"{frames:04}.png")
            frames += 1
        captions.append(f"{len(captions)+1}\n{clock(start)} --> {clock(frames)}\n{caption}\n\n")

    def center(loc):
        loc.evaluate("(e) => e.scrollIntoView({block:'center'})")

    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def nav(name):
        page.locator(f'[data-nav-page="{name}"]').click()

    page.screenshot(path=OUT / "home.png")
    hold(3, "Офлайн-демо    /    Стартовый профиль ученика · 360 XP")
    nav("roadmap")
    target = page.locator(".duo-btn[onclick*=\"openLessonFromRoadmap('2A')\"]")
    center(target)
    target.hover()
    page.screenshot(path=OUT / "map.png")
    hold(3, "01    /    На карте выбираем урок 2A")
    target.click()
    hold(3, "02    /    Сравниваем Present Perfect и Past Simple")
    chat = page.locator("#lesson-barnaby-input")
    chat.fill("I have seen him yesterday.")
    chat.press("Enter")
    expect(page.locator("#lesson-barnaby-chat")).to_contain_text("ловушку")
    page.locator("#lesson-barnaby-chat").screenshot(path=OUT / "feedback.png")
    hold(4, "03    /    Помощник замечает yesterday и предлагает Past Simple")
    center(button("have seen"))
    button("have seen").click()
    wrong = button("have seen").locator("../..")
    center(wrong)
    wrong.screenshot(path=OUT / "mistake.png")
    hold(4, "04    /    Ошибка попадает в профиль. Баллы не меняются")
    button("saw").click()
    center(button("saw"))
    button("saw").locator("../..").screenshot(path=OUT / "correct.png")
    hold(3, "05    /    Исправляем на saw и получаем 20 XP")
    button("saw").click()
    hold(2, "Повторный ответ не приносит новых баллов")
    for word in ["gone", "from"]:
        center(button(word))
        button(word).click()
        hold(2, "06    /    Следующий правильный ответ · " + word)
    finish = page.get_by_role("button", name="Завершить чекпоинт")
    center(finish)
    finish.click()
    page.reload()
    expect(page.locator("main")).to_contain_text("Чекпоинт пройден")
    assert page.evaluate("appState.stats.xp") == 480
    page.screenshot(path=OUT / "finish.png")
    hold(4, "07    /    После перезагрузки видны 480 XP и завершённый урок")
    nav("debug")
    entry = page.get_by_text("Последняя ошибка: have seen -> saw", exact=True).first.locator("../..")
    center(entry)
    entry.screenshot(path=OUT / "memory.png")
    hold(4, "08    /    В профиле осталась ошибка have seen → saw")
    entry.get_by_role("button", name="3. Good").click()
    center(entry)
    hold(3, "09    /    Самооценка Good меняет интервал повторения")
    (folder / "demo.srt").write_text("".join(captions), encoding="utf-8")


with tempfile.TemporaryDirectory() as tmp, site() as url, sync_playwright() as pw:
    browser = launch(pw)
    page = browser.new_page(viewport={"width": 1280, "height": 720}, reduced_motion="reduce")
    page.set_default_timeout(5000)
    page.goto(url)
    capture(Path(tmp), page)
    browser.close()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(FPS), "-i", "%04d.png",
                    "-vf", "pad=1280:792:0:0:0x152642,subtitles=demo.srt:force_style='FontName=Noto Sans,FontSize=8,MarginV=8,Outline=0,Bold=1'",
                    "-pix_fmt", "yuv420p", "-c:v", "libx264", "-threads", "3", "-crf", "17",
                    "-movflags", "+faststart", str(OUT / "demo.mp4")], check=True, cwd=tmp)
