#!/usr/bin/env python3
"""Static regression gate for the public EO pages; not a runtime/vendor audit."""
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
PAGES = ("index.html", "beta/index.html", "iphone-preview/index.html")
BETA_FRAME = "https://form.jotform.com/263445647573063"
BLOCKED = re.compile(
    r"fonts\.(?:googleapis|gstatic)\.com|googletagmanager\.com|google-analytics\.com|"
    r"connect\.facebook\.net|static\.hotjar\.com|hotjar\.com|fullstory\.com|"
    r"clarity\.ms|mouseflow\.com|logrocket\.com|smartlook\.com|sessionstack\.com|"
    r"cdn\.segment\.com|posthog\.com|rrweb(?:\.min)?\.js", re.I
)
errors = []

def external(url):
    parsed = urlsplit(url)
    return bool(parsed.netloc or parsed.scheme in ("http", "https"))

class Page(HTMLParser):
    def __init__(self, name):
        super().__init__()
        self.name = name
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        resources = {"script": "src", "iframe": "src", "link": "href",
                     "img": "src", "video": "src", "source": "src", "audio": "src"}
        if tag not in resources:
            return
        url = a.get(resources[tag], "") or ""
        if not external(url):
            return
        if self.name == "beta/index.html" and tag == "iframe" and url == BETA_FRAME:
            return
        errors.append(f"{self.name}: unexpected external {tag} resource {url}")

sources = set()
for name in PAGES:
    path = ROOT / name
    source = path.read_text(encoding="utf-8")
    Page(name).feed(source)
    sources.add(path)
for folder in (ROOT, ROOT / "beta", ROOT / "iphone-preview"):
    for pattern in ("*.js", "*.css", "*.html"):
        iterator = folder.rglob(pattern) if folder.name == "iphone-preview" else folder.glob(pattern)
        sources.update(iterator)
for path in sorted(sources):
    match = BLOCKED.search(path.read_text(encoding="utf-8"))
    if match:
        errors.append(f"{path.relative_to(ROOT)}: unapproved remote font/tracker marker {match.group(0)}")
home = (ROOT / "index.html").read_text(encoding="utf-8")
for filename in ("dm-sans.ttf", "manrope.ttf"):
    relative = "media/fonts/" + filename
    if relative not in home or not (ROOT / relative).is_file():
        errors.append(f"Required local font missing: {relative}")
if errors:
    raise SystemExit("\n".join(errors))
print("Website source privacy gate passed (local font files, declared external resources, known tracking markers).")
print("Runtime network, storage, cookies and Jotform vendor behavior still require separate review.")
