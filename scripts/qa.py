"""Local QA checks for the Brothers Entertainment static site.

Usage: python3 scripts/qa.py [base_url]
Runs a crawl of every page in sitemap.xml, checks console/network errors,
image loading, internal links, horizontal overflow at several widths, and
exercises the main interactive components. Saves screenshots to /tmp/be-shots.
"""
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4321").rstrip("/")
SHOTS = "/tmp/be-shots"
os.makedirs(SHOTS, exist_ok=True)

xml = urllib.request.urlopen(f"{BASE}/sitemap.xml", timeout=15).read()
root = ET.fromstring(xml)
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
pages = [u.find("s:loc", ns).text.replace("https://brothersentertainment.in", BASE) for u in root.findall("s:url", ns)]
print(f"Pages in sitemap: {len(pages)}")

problems = []
links_checked = {}

def check_page(browser, url, width, height, shot_name=None):
    ctx = browser.new_context(viewport={"width": width, "height": height})
    page = ctx.new_page()
    errors = []
    failed = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("requestfailed", lambda r: failed.append(r.url))
    resp = page.goto(url, wait_until="networkidle", timeout=30000)
    status = resp.status if resp else None
    # scroll through page so lazy images load
    page.evaluate("""async () => {
        await new Promise(res => {
            let y = 0;
            const step = () => {
                y += 600; window.scrollTo(0, y);
                if (y < document.body.scrollHeight) setTimeout(step, 40); else { window.scrollTo(0,0); setTimeout(res, 150); }
            };
            step();
        });
    }""")
    info = page.evaluate("""() => {
        const broken = Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.currentSrc || i.src);
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        const wideEls = Array.from(document.querySelectorAll('body *')).filter(el => {
            const r = el.getBoundingClientRect();
            if (!r.width) return false;
            const cs = getComputedStyle(el);
            if (cs.position === 'fixed') return false;
            return r.right > window.innerWidth + 1.5 && el.offsetParent !== null;
        }).slice(0, 5).map(el => el.tagName + '.' + (el.className && el.className.toString ? el.className.toString().slice(0,50) : ''));
        const h1 = document.querySelectorAll('h1').length;
        const title = document.title;
        const desc = (document.querySelector('meta[name=description]') || {}).content || '';
        const canon = (document.querySelector('link[rel=canonical]') || {}).href || '';
        const ld = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).length;
        return { broken, overflow, wideEls, h1, title, desc, canon, ld };
    }""")
    if status != 200:
        problems.append(f"[{status}] {url}")
    if errors:
        problems.append(f"console errors {url}: {errors[:3]}")
    if failed:
        problems.append(f"failed requests {url}: {failed[:3]}")
    if info["broken"]:
        problems.append(f"broken images {url}: {info['broken'][:4]}")
    if info["overflow"] > 1:
        problems.append(f"overflow {info['overflow']}px at {width} on {url} {info['wideEls']}")
    if info["h1"] != 1:
        problems.append(f"h1 count {info['h1']} on {url}")
    if not info["desc"]:
        problems.append(f"missing meta description on {url}")
    if not info["canon"]:
        problems.append(f"missing canonical on {url}")
    if shot_name:
        page.screenshot(path=f"{SHOTS}/{shot_name}.png", full_page=False)
    ctx.close()
    return info

with sync_playwright() as p:
    browser = p.chromium.launch()
    # 1. Crawl all pages at desktop width
    for i, url in enumerate(pages):
        path = url.replace(BASE, "")
        slug = path.strip("/").replace("/", "_") or "home"
        check_page(browser, url, 1440, 900, shot_name=f"desktop-{slug}" if path in ("", "/", "/services/", "/portfolio/", "/contact-us/", "/about-us/", "/services/advertising-films/", "/portfolio/work/namaste-india/", "/our-process/", "/faq/") else None)
    print("Desktop crawl done")

    # 2. Mobile overflow pass on key pages
    mobile_pages = ["/", "/services/", "/services/advertising-films/", "/portfolio/", "/portfolio/work/namaste-india/", "/contact-us/", "/about-us/", "/clients/", "/our-process/", "/faq/", "/privacy-policy/", "/sitemap/", "/404.html", "/portfolio/events/"]
    for path in mobile_pages:
        check_page(browser, BASE + path, 390, 844, shot_name="mobile-" + (path.strip("/").replace("/", "_") or "home"))
    for w in (320, 768):
        for path in ("/", "/contact-us/", "/portfolio/", "/services/film-production/"):
            check_page(browser, BASE + path, w, 800)
    print("Mobile/tablet passes done")

    # 3. Internal link check from every page
    ctx = browser.new_context(viewport={"width": 1280, "height": 800})
    page = ctx.new_page()
    for url in pages:
        page.goto(url, wait_until="domcontentloaded")
        hrefs = page.evaluate("Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href'))")
        for h in hrefs:
            if not h or h.startswith(("mailto:", "tel:", "http", "#")):
                continue
            target = BASE + h if h.startswith("/") else None
            if not target:
                continue
            target = target.split("#")[0]
            if target not in links_checked:
                try:
                    req = urllib.request.Request(target, method="HEAD")
                    r = urllib.request.urlopen(req, timeout=10)
                    links_checked[target] = r.status
                except Exception as e:
                    links_checked[target] = f"ERR {e}"
                if links_checked[target] != 200:
                    problems.append(f"internal link {h} on {url} -> {links_checked[target]}")
    print(f"Internal links checked: {len(links_checked)}")
    ctx.close()

    # 4. Interactions: desktop dropdown, FAQ, process tabs
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto(BASE + "/", wait_until="networkidle")
    page.click("button[aria-controls=mega-services]")
    page.wait_for_timeout(350)
    mega_visible = page.is_visible("#mega-services")
    page.keyboard.press("Escape")
    page.wait_for_timeout(200)
    mega_closed = not page.evaluate("document.querySelector('button[aria-controls=mega-services]').getAttribute('aria-expanded') === 'true'")
    if not mega_visible or not mega_closed:
        problems.append(f"mega menu test failed: visible={mega_visible} closedAfterEsc={mega_closed}")
    # FAQ accordion
    page.locator(".faq-item summary").first.click()
    page.wait_for_timeout(150)
    if not page.locator(".faq-item").first.get_attribute("open") is not None:
        problems.append("FAQ accordion did not open")
    # Process tabs
    page.goto(BASE + "/our-process/", wait_until="networkidle")
    page.click("#tab-animation")
    page.wait_for_timeout(150)
    if not page.is_visible("#panel-animation"):
        problems.append("process tab did not switch panel")
    ctx.close()

    # 5. Mobile menu interactions
    ctx = browser.new_context(viewport={"width": 390, "height": 844})
    page = ctx.new_page()
    page.goto(BASE + "/", wait_until="networkidle")
    page.click("#menu-open")
    page.wait_for_timeout(400)
    if not page.is_visible("#mobile-nav"):
        problems.append("mobile nav did not open")
    page.screenshot(path=f"{SHOTS}/mobile-menu-open.png")
    page.keyboard.press("Escape")
    page.wait_for_timeout(400)
    if page.is_visible("#mobile-nav"):
        problems.append("mobile nav did not close on Escape")
    if page.evaluate("document.body.classList.contains('menu-open')"):
        problems.append("body scroll lock not removed after closing menu")
    ctx.close()

    # 6. Portfolio filter + lightbox
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto(BASE + "/portfolio/", wait_until="networkidle")
    page.click("[data-filter=events]")
    page.wait_for_timeout(200)
    visible = page.locator(".project-card:visible").count()
    status = page.locator("[data-filter-status]").inner_text()
    page.screenshot(path=f"{SHOTS}/desktop-portfolio-filter.png")
    page.click("[data-filter=all]")
    page.locator(".project-thumb[data-lightbox]").first.click()
    page.wait_for_timeout(500)
    if not page.is_visible("#lightbox"):
        problems.append("lightbox did not open")
    page.screenshot(path=f"{SHOTS}/desktop-lightbox.png")
    page.keyboard.press("ArrowRight")
    page.wait_for_timeout(150)
    page.keyboard.press("Escape")
    page.wait_for_timeout(350)
    if page.is_visible("#lightbox"):
        problems.append("lightbox did not close on Escape")
    print(f"Filter events visible cards: {visible}; status: {status}")
    ctx.close()

    # 7. Contact composer
    ctx = browser.new_context(viewport={"width": 1280, "height": 900})
    page = ctx.new_page()
    page.goto(BASE + "/contact-us/", wait_until="networkidle")
    page.click("#brief-form button[type=submit]")
    page.wait_for_timeout(200)
    warn = page.locator("#form-status").inner_text()
    invalid_count = page.locator("[aria-invalid=true]").count()
    page.fill("#bf-name", "Test User")
    page.fill("#bf-email", "test@example.com")
    page.select_option("#bf-service", index=1)
    page.fill("#bf-description", "We need a corporate film for our annual event in Delhi.")
    page.click("#brief-form button[type=submit]")
    page.wait_for_timeout(200)
    ok = page.locator("#form-status").inner_text()
    href = page.get_attribute("#open-email-app", "href")
    page.screenshot(path=f"{SHOTS}/desktop-contact-filled.png")
    if "Nothing has been sent" not in ok or not href.startswith("mailto:info@brothersentertainment.in"):
        problems.append(f"composer failed: status={ok!r} href={href!r}")
    if "Message Sent" in ok or "Message sent" in ok:
        problems.append("composer claims message sent")
    print("Composer empty-submit warning:", warn[:90], "| invalid fields:", invalid_count)
    print("Composer mailto starts:", href[:90])
    ctx.close()

    # 8. copy button + toast
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, permissions=["clipboard-read", "clipboard-write"])
    page = ctx.new_page()
    page.goto(BASE + "/contact-us/", wait_until="networkidle")
    page.locator("[data-copy]").first.click()
    page.wait_for_timeout(300)
    toast = page.locator("#toast").inner_text()
    print("Toast:", toast)
    ctx.close()

    browser.close()

print("\n=== PROBLEMS ===")
if not problems:
    print("None")
else:
    for pr in problems:
        print("-", pr)
print(f"\nScreenshots in {SHOTS}")
