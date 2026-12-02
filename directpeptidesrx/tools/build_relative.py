#!/usr/bin/env python3
"""Relative-link build for hosts that serve the site from a sub-path (staging previews).
Usage: python3 tools/build_relative.py OUT_DIR
Runs the normal build, then writes a copy where every root-relative URL is rewritten
relative to the page, directory links point at index.html, and window.DPRX_ROOT tells the
scripts how to build internal links. OUT_DIR/index.html is a skeleton-free main page (for
hosts that wrap it), OUT_DIR/home.html is the full homepage document."""
import os, re, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build  # runs the normal build and exposes `pages` and ROOT

OUT = os.path.abspath(sys.argv[1])
if os.path.isdir(OUT): shutil.rmtree(OUT)
os.makedirs(OUT)

def relativize(html, depth):
    pre = "../" * depth
    def link(m):
        attr, path = m.group(1), m.group(2)
        if path == "/": return f'{attr}="{pre}home.html"'
        path = re.sub(r"/(?=(\?|#|$))", "/index.html", path, count=1)
        return f'{attr}="{pre}{path.lstrip("/")}"'
    html = re.sub(r'\b(href|src|action)="(/[^"]*)"', link, html)
    html = html.replace('<script src="%sassets/js/config.js"></script>' % pre, f'<script>window.DPRX_ROOT="{pre}";</script><script src="{pre}assets/js/config.js"></script>')
    return html

for path, content in build.pages.items():
    rel = path.strip("/")
    depth = rel.count("/") + 1 if rel else 0
    out = os.path.join(OUT, "home.html") if rel == "" else os.path.join(OUT, rel, "index.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(relativize(content, depth))

# Skeleton-free main page: head links + body contents of the homepage.
home = relativize(build.pages["/"], 0)
head = re.search(r"<head>(.*?)</head>", home, re.S).group(1)
body = re.search(r"<body[^>]*>(.*?)</body>", home, re.S).group(1)
keep = "\n".join(l for l in head.splitlines() if re.match(r"\s*<(title|link rel=\"stylesheet\"|link rel=\"preload\"|script)", l))
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(keep + '\n<meta name="claude:viewport-fit-sides" content="cover">\n<div class="dp">' + body + "</div>\n")

shutil.copytree(os.path.join(build.ROOT, "assets"), os.path.join(OUT, "assets"))
# body.dp padding-top lives on <body>; the main page has no body of its own, so the wrapper takes it.
with open(os.path.join(OUT, "assets", "css", "site.css"), "a", encoding="utf-8") as f:
    f.write("\ndiv.dp { padding-top: calc(var(--dp-header-h) + var(--dp-strip-h)); }\nbody { padding-left: max(0px, env(safe-area-inset-left, 0px)); padding-right: max(0px, env(safe-area-inset-right, 0px)); }\n")
n = sum(len(f) for _, _, f in os.walk(OUT))
print(f"relative build: {n} files in {OUT}")
