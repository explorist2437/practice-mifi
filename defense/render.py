"""Generate printable material and a portable deck with embedded offline video."""
import argparse
import base64
import re
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent
SRC = OUT / "source"
REPO = "https://github.com/explorist2437/practice-mifi"
APP = (OUT.parent/"site/js/app.js").read_text(encoding="utf-8")
FOX = re.search(r"<svg .*?</svg>", APP, re.S).group()
STYLE = (SRC/"style.css").read_text(encoding="utf-8")
TEAM = "26_WhatInChest"


def data(path):
    mime = {".png":"image/png", ".svg":"image/svg+xml",".mp4":"video/mp4"}[path.suffix]
    return "data:" + mime + ";base64," + base64.b64encode(path.read_bytes()).decode()


def render(browser, content, output, slides=False):
    css_class = "slide" if slides else "report"
    size = "1280px 720px" if slides else "A4"
    content = content.replace("{{fox}}", FOX).replace("{{repo}}", REPO)
    content = re.sub(r'<img([^>]*?)src="([^"]+)"',lambda m:'<img'+m[1]+'src="'+data(SRC/m[2])+'"',content)
    head = f"""<!doctype html><html lang="ru"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{output.stem}</title><style>{STYLE}
    @page {{size:{size};margin:0}}</style></head>
    <body class="{css_class}"><main>"""
    page = browser.new_page(viewport={"width":1280 if slides else 794,"height":1123})
    page.emulate_media(media="print")
    page.set_content(head + content + "</main></body></html>")
    issues = page.evaluate("""async () => {
      await document.fonts.ready;
      if ([...document.images].some(img=>!img.naturalWidth))throw Error("missing image");
      const pages = [...document.querySelectorAll('section')], issues = [];
      for(const [i,s] of pages.entries()){
        const h=document.createElement('header'), f=document.createElement('footer');
        h.innerHTML='<span>'+s.dataset.part+'</span>OxfordFox AI';
        f.innerHTML='КП3 &nbsp; / &nbsp; Б26-265 &nbsp; / &nbsp; WhatInChest <b>'+String(i+1).padStart(2,'0')+' &nbsp; / &nbsp; '+pages.length+'</b>';
        s.prepend(h);s.append(f);
        const delta=f.previousElementSibling.getBoundingClientRect().bottom-f.getBoundingClientRect().top;
        if(delta>-6 || s.scrollWidth>s.clientWidth+1) issues.push([i+1,Math.round(delta),s.scrollWidth]);
      }
      return issues;
    }""")
    if issues:
        print(output.name,"overflow",issues)
    page.pdf(path=output, print_background=True, prefer_css_page_size=True)
    if slides:
        player = (SRC/"player.html").read_text(encoding="utf-8").replace("{{video}}",data(OUT/"media/demo.mp4"))
        markup = page.locator("main").inner_html()
        (OUT/"Показ_офлайн.html").write_text(head+markup+"</main>"+player+"</body></html>", encoding="utf-8")
    page.close()
    print(output.name)
    return not issues


def read(name):
    return (SRC / f"{name}.html").read_text(encoding="utf-8")


if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("parts",nargs="*",default=["slides","report","cards"])
    parts=parser.parse_args().parts
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium") or shutil.which("google-chrome"))
        ok = True
        if "slides" in parts:
            ok &= render(browser,read("slides"),OUT/f"{TEAM}_презентация.pdf",True)
        if "report" in parts:
            ok &= render(browser,read("report")+read("members"),OUT/f"{TEAM}_отчёт.pdf")
        if "cards" in parts:
            (OUT/"cards").mkdir(exist_ok=True)
            entries = read("cards").split("<!-- split -->")
            ok &= render(browser,read("order")+"".join(entries),OUT/"Репетиция.pdf")
            for part in entries:
                name = re.search('data-person="([^"]+)"',part)[1]
                ok &= render(browser,part,OUT/"cards"/f"Речь_{name}.pdf")
        browser.close()
        if not ok:
            raise SystemExit("Check overflowing pages")
