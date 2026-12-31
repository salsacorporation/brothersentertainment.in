#!/usr/bin/env python3
"""Static content checks for the built Astro site (run on ./dist, no browser needed).

Usage: python3 scripts/check-static.py dist
Exits non-zero if any problem is found. Prints a short summary.
"""
import html
import os
import re
import sys
import urllib.parse
import xml.etree.ElementTree as ET
from collections import defaultdict

DIST = sys.argv[1] if len(sys.argv) > 1 else "dist"
problems = []

def read(path):
    with open(path, encoding="utf-8", errors="replace") as fh:
        return fh.read()

def dist_path_for(url_path):
    url_path = url_path.split("#")[0].split("?")[0]
    if not url_path or url_path == "/":
        return os.path.join(DIST, "index.html")
    p = os.path.join(DIST, url_path.lstrip("/"))
    if url_path.endswith("/"):
        return os.path.join(p, "index.html")
    if os.path.isfile(p):
        return p
    if os.path.isfile(os.path.join(p, "index.html")):
        return os.path.join(p, "index.html")
    return p

html_files = []
for root, _dirs, files in os.walk(DIST):
    for f in files:
        if f.endswith(".html"):
            html_files.append(os.path.join(root, f))
html_files.sort()

# 1. sitemap.xml checks
sm_path = os.path.join(DIST, "sitemap.xml")
sitemap_urls = []
if not os.path.isfile(sm_path):
    problems.append("sitemap.xml missing from build output")
else:
    sm = read(sm_path)
    if "localhost" in sm or "127.0.0.1" in sm:
        problems.append("sitemap.xml contains a localhost URL")
    if "<lastmod>" in sm:
        problems.append("sitemap.xml should not publish generated lastmod dates")
    try:
        root = ET.fromstring(sm)
        ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
        for u in root.findall("s:url", ns):
            loc = u.find("s:loc", ns).text
            if loc in sitemap_urls:
                problems.append(f"duplicate sitemap URL: {loc}")
            sitemap_urls.append(loc)
    except Exception as exc:  # noqa: BLE001
        problems.append(f"sitemap.xml is not valid XML: {exc}")
    for loc in sitemap_urls:
        path = urllib.parse.urlparse(loc).path
        target = dist_path_for(path)
        if not os.path.isfile(target):
            problems.append(f"sitemap URL not built: {path}")
        if path.startswith("/404"):
            problems.append("404 page listed in sitemap")

if len(sitemap_urls) != 51:
    problems.append(f"sitemap URL count is {len(sitemap_urls)}, expected 51")

# 2. Per-page metadata and asset checks
titles = defaultdict(list)
descs = defaultdict(list)
canons = defaultdict(list)
checked_assets = {}
internal_links = set()

attr_re = re.compile(r'<(\w+)([^>]*)>', re.S)
def attrs_of(tag_attrs):
    return dict(re.findall(r'([\w:-]+)\s*=\s*"([^"]*)"', tag_attrs))

for f in html_files:
    rel = os.path.relpath(f, DIST)
    is_404 = rel == "404.html"
    s = read(f)
    title_m = re.search(r"<title>(.*?)</title>", s, re.S)
    title = html.unescape(title_m.group(1)).strip() if title_m else ""
    desc_m = re.search(r'<meta name="description" content="([^"]*)"', s)
    desc = html.unescape(desc_m.group(1)).strip() if desc_m else ""
    canon_m = re.search(r'<link rel="canonical" href="([^"]*)"', s)
    canon = canon_m.group(1) if canon_m else ""
    if not title:
        problems.append(f"missing title: {rel}")
    if not desc:
        problems.append(f"missing meta description: {rel}")
    if not canon:
        problems.append(f"missing canonical: {rel}")
    if 'lang="en-IN"' not in s:
        problems.append(f"missing lang attribute: {rel}")
    h1s = re.findall(r"<h1[\s>]", s)
    if len(h1s) != 1:
        problems.append(f"h1 count {len(h1s)} on {rel}")
    if not is_404:
        titles[title].append(rel)
        descs[desc].append(rel)
        canons[canon].append(rel)
        if "noindex" in s and 'content="noindex' in s:
            problems.append(f"indexable page marked noindex: {rel}")
    if "127.0.0.1" in s or "localhost" in s.replace("http://localhost", ""):
        if "localhost" in s:
            problems.append(f"localhost reference in {rel}")

    for tag, raw in attr_re.findall(s):
        a = attrs_of(raw)
        t = tag.lower()
        if t == "img":
            if "alt" not in a:
                problems.append(f"img without alt on {rel}: {a.get('src', '')[:60]}")
            if not a.get("width") or not a.get("height"):
                problems.append(f"img without width/height on {rel}: {a.get('src', '')[:60]}")
        urls = []
        if a.get("src"):
            urls.append(a["src"])
        if a.get("href") and t == "link":
            urls.append(a["href"])
        if a.get("srcset"):
            for part in a["srcset"].split(","):
                u = part.strip().split(" ")[0]
                if u:
                    urls.append(u)
        for u in urls:
            if not u or u.startswith(("data:", "mailto:", "tel:", "http:", "https:", "//")):
                continue
            if u.startswith("/"):
                target = os.path.join(DIST, u.split("#")[0].split("?")[0].lstrip("/"))
                if u not in checked_assets:
                    checked_assets[u] = os.path.isfile(target)
                if not checked_assets[u]:
                    problems.append(f"missing asset {u} referenced on {rel}")
        if t == "a" and a.get("href", "").startswith("/"):
            href = a["href"].split("#")[0]
            if href and href not in ("/",):
                internal_links.add(href)

for label, table in (("title", titles), ("description", descs), ("canonical", canons)):
    for value, pages in table.items():
        if len(pages) > 1:
            problems.append(f"duplicate {label} on: {', '.join(pages)}")

# 3. Internal links resolve to built pages or assets
for href in sorted(internal_links):
    if not os.path.isfile(dist_path_for(href)):
        problems.append(f"internal link has no built target: {href}")

# 4. Required assets
for required in ("robots.txt", "favicon/favicon-32.png", "fonts/manrope-latin-wght-normal.woff2", "images/brand/logo.png", "images/brand/logo@2x.png", "404.html"):
    if not os.path.isfile(os.path.join(DIST, required)):
        problems.append(f"required file missing: {required}")

print(f"HTML pages: {len(html_files)}")
print(f"Sitemap URLs: {len(sitemap_urls)}")
print(f"Assets referenced and checked: {len(checked_assets)}")
print(f"Internal links checked: {len(internal_links)}")
print("PROBLEMS:" if problems else "PROBLEMS: None")
for p in problems:
    print("-", p)
sys.exit(1 if problems else 0)
