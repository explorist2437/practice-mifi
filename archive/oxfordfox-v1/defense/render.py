"""Build both PDFs. Update the narrative if measurements change."""
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import re
import shutil
from html import escape
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent
SRC = OUT / "source"
REPO = "https://github.com/explorist2437/practice-mifi"
team = json.loads((SRC / "team.json").read_text(encoding="utf-8"))
summary = json.loads((OUT.parent / "results/summary.json").read_text(encoding="utf-8"))
if (summary["assertions"], summary["router_correct"], summary["current"]["tp"],
    summary["current"]["tn"], summary["baseline"]["tp"], summary["baseline"]["tn"]) != (320,29,18,16,9,15):
    raise ValueError("Update report and slides to reflect new evaluation results")
app = (OUT.parent / "projects/oxfordfox/js/app.js").read_text(encoding="utf-8")
fox = re.search(r"<svg .*?</svg>", app, re.S).group()
people = team["people"]


def profile(person, n):
    p = {k: escape(v) for k, v in person.items() if isinstance(v, str)}
    tasks = "".join(f"<li>{escape(t)}</li>" for t in person["tasks"])
    return f"""
    <section class="member" data-part="Приложение   /   Индивидуальный вклад   ·   {n:02}">
    <h2>{p['role']}<br>{p['name']}</h2>
    <p class="fine">Б26-265 &nbsp; / &nbsp; {p['status']}</p>
    <h3>Задачи</h3><ol>{tasks}</ol>
    <h3>Результат</h3><p>{p['result']}</p>
    <div class="hint"><b>Материалы для проверки</b><br><span class="fine">{p['evidence']}</span></div>
    <h3>Как воспроизвести</h3><p>{p['verify']}</p>
    <h3>{p['question']}</h3><p>{p['answer']}</p>
    </section>"""


def render(browser, part, css_class, size, suffix):
    html = (SRC / f"{part}.html").read_text(encoding="utf-8")
    if part == "report":
        html += "".join(profile(p, i) for i, p in enumerate(people, 1))
    replacements = {
        "fox": fox, "repo": REPO, "team": escape(team["name"]),
        "people": "".join("<tr><td>" + escape(p["name"]) + "</td><td>Б26-265</td><td>" +
                          ("Капитан" if i == 0 else "Участник") + "</td></tr>" for i,p in enumerate(people)),
        "names": " &nbsp; · &nbsp; ".join(escape(p["name"].split()[0]) for p in people)
    }
    for key, value in replacements.items():
        html = html.replace("{{" + key + "}}", value)
    page = browser.new_page(viewport={"width": 794 if part == "report" else 1280, "height": 1123})
    page.emulate_media(media="print")
    page.goto(f"http://127.0.0.1:{server.server_port}/source/{part}.html")
    page.set_content(f"""<!doctype html><html lang="ru"><head><meta charset="utf-8">
    <title>OxfordFox AI — {suffix} КП3</title><link rel="stylesheet" href="style.css">
    <style>@page {{ size:{size}; margin:0 }}</style></head>
    <body class="{css_class}">{html}</body></html>""")
    issues = page.evaluate("""async () => {
      await document.fonts.ready;
      if ([...document.images].some(img => !img.naturalWidth)) throw Error('missing image');
      const pages = [...document.querySelectorAll('section')];
      const issues = [];
      for (const [i, section] of pages.entries()) {
        const header = document.createElement('header');
        header.innerHTML = '<span>' + section.dataset.part + '</span>OxfordFox AI';
        const footer = document.createElement('footer');
        footer.innerHTML = 'МИФИ &nbsp; / &nbsp; Б26-265 <b>' + String(i+1).padStart(2,'0') + ' &nbsp; / &nbsp; ' + pages.length + '</b>';
        section.prepend(header);
        section.append(footer);
        const delta = footer.previousElementSibling.getBoundingClientRect().bottom - footer.getBoundingClientRect().top;
        if (delta > -7 || section.scrollWidth > section.clientWidth + 1)
          issues.push([i+1, delta, section.scrollWidth]);
      }
      return issues;
    }""")
    if issues:
        raise ValueError(f"{part}: overflow (page, vertical px, width): {issues}")
    filename = f"{team['number']}_{team['name']}_{suffix}.pdf"
    page.pdf(path=OUT / filename, print_background=True, prefer_css_page_size=True)
    print(filename)
    page.close()


with ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(OUT))) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=shutil.which("chromium") or shutil.which("google-chrome"))
    render(browser, "report", "report", "A4", "отчёт")
    render(browser, "slides", "slide", "1280px 720px", "презентация")
    browser.close()
    server.shutdown()
