"""Automated QA checks for the Brothers Entertainment static site.

Usage:
  python3 scripts/qa.py [base_url] [--full] [--json results.json] [--shots DIR]

Checks:
  * every page in sitemap.xml: status, console errors, failed requests, broken images,
    metadata, single H1, horizontal overflow, images with alt/width/height
  * responsive overflow at 18 viewport widths (all pages x all widths with --full,
    otherwise all widths on key pages plus all pages at 1440)
  * device pixel ratios 1 / 1.5 / 2 / 3 and the selected responsive image candidate
  * internal links and static assets
  * interactions: mega menu, mobile menu, FAQ, process tabs, portfolio filter + search,
    lightbox, keyboard navigation
  * contact regression tests:
      A  JavaScript disabled: no values in URL, no form shown, direct contacts visible
      B  stale email draft: editing any field invalidates the prepared mailto and the
         next Open Email App uses the latest values
      C  main JavaScript blocked: safe fallback, no dead form controls
      D  prefers-reduced-motion: hero content and reveals visible immediately
      E  responsive image selection at several DPRs
"""
import argparse
import json
import os
import sys
import urllib.request
import xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument("base", nargs="?", default="http://127.0.0.1:4321")
ap.add_argument("--full", action="store_true", help="test every page at every viewport width")
ap.add_argument("--json", default="")
ap.add_argument("--shots", default="/tmp/be-shots")
args = ap.parse_args()

BASE = args.base.rstrip("/")
SHOTS = args.shots
os.makedirs(SHOTS, exist_ok=True)

WIDTHS = [320, 360, 375, 390, 412, 430, 480, 600, 768, 820, 912, 1024, 1280, 1366, 1440, 1536, 1920, 2560]
HEIGHT = 900

problems = []
notes = {}
links_checked = {}
result = {"base": BASE, "widths": WIDTHS, "problems": problems, "tests": {}}

xml = urllib.request.urlopen(f"{BASE}/sitemap.xml", timeout=15).read()
root = ET.fromstring(xml)
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
pages = [u.find("s:loc", ns).text.replace("https://brothersentertainment.in", BASE) for u in root.findall("s:url", ns)]
print(f"Pages in sitemap: {len(pages)}")

overflow_checked = 0

def load_and_scroll(page, url):
    page.goto(url, wait_until="load", timeout=30000)
    page.evaluate("""async () => {
        await new Promise(res => {
            let y = 0;
            const step = () => {
                y += 700; window.scrollTo(0, y);
                if (y < document.body.scrollHeight) setTimeout(step, 30); else { window.scrollTo(0,0); setTimeout(res, 120); }
            };
            step();
        });
    }""")

def inspect_page(page):
    return page.evaluate("""() => {
        const broken = Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.currentSrc || i.src);
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        const wideEls = Array.from(document.querySelectorAll('body *')).filter(el => {
            const r = el.getBoundingClientRect();
            if (!r.width) return false;
            const cs = getComputedStyle(el);
            if (cs.position === 'fixed') return false;
            return r.right > window.innerWidth + 1.5 && el.offsetParent !== null;
        }).slice(0, 5).map(el => el.tagName + '.' + (el.className && el.className.toString ? el.className.toString().slice(0,60) : ''));
        const imgsNoAlt = Array.from(document.images).filter(i => !i.hasAttribute('alt')).map(i => i.currentSrc || i.src);
        const imgsNoDim = Array.from(document.querySelectorAll('img')).filter(i => !i.getAttribute('width') || !i.getAttribute('height')).map(i => i.currentSrc || i.src);
        return {
            broken, overflow, wideEls, imgsNoAlt, imgsNoDim,
            h1: document.querySelectorAll('h1').length,
            title: document.title,
            desc: (document.querySelector('meta[name=description]') || {}).content || '',
            canon: (document.querySelector('link[rel=canonical]') || {}).href || '',
            lang: document.documentElement.lang,
        };
    }""")

with sync_playwright() as p:
    browser = p.chromium.launch()

    # 1. Crawl all sitemap pages at desktop width
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    errors, failed = [], []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("requestfailed", lambda r: failed.append(r.url))
    shot_paths = ("", "/services/", "/portfolio/", "/contact-us/", "/about-us/", "/services/advertising-films/",
                  "/services/event-management/", "/portfolio/work/namaste-india/", "/our-process/", "/faq/", "/clients/")
    for url in pages:
        errors.clear(); failed.clear()
        resp = page.goto(url, wait_until="networkidle", timeout=30000)
        status = resp.status if resp else None
        load_and_scroll(page, url) if False else None
        info = inspect_page(page)
        if status != 200:
            problems.append(f"[{status}] {url}")
        if errors:
            problems.append(f"console errors {url}: {errors[:3]}")
        if failed:
            problems.append(f"failed requests {url}: {failed[:3]}")
        if info["broken"]:
            problems.append(f"broken images {url}: {info['broken'][:4]}")
        if info["overflow"] > 1:
            problems.append(f"overflow {info['overflow']}px at 1440 on {url} {info['wideEls']}")
        if info["h1"] != 1:
            problems.append(f"h1 count {info['h1']} on {url}")
        if not info["desc"]:
            problems.append(f"missing meta description on {url}")
        if not info["canon"]:
            problems.append(f"missing canonical on {url}")
        if info["imgsNoAlt"]:
            problems.append(f"images without alt on {url}: {info['imgsNoAlt'][:3]}")
        if info["imgsNoDim"]:
            problems.append(f"images without width/height on {url}: {info['imgsNoDim'][:3]}")
        path = url.replace(BASE, "") or "/"
        if path in shot_paths:
            slug = path.strip("/").replace("/", "_") or "home"
            page.screenshot(path=f"{SHOTS}/desktop-{slug}.png", full_page=False)
    print("Desktop crawl done")
    ctx.close()

    # 2. Responsive overflow pass
    ctx = browser.new_context(viewport={"width": 1440, "height": HEIGHT})
    page = ctx.new_page()
    key_paths = ["/", "/services/", "/services/advertising-films/", "/portfolio/", "/portfolio/work/namaste-india/", "/contact-us/",
                 "/about-us/", "/clients/", "/our-process/", "/faq/", "/privacy-policy/", "/sitemap/", "/404.html", "/portfolio/events/"]
    if args.full:
        targets = [(u.replace(BASE, "") or "/", u) for u in pages] + [("/404.html", BASE + "/404.html")]
    else:
        targets = [(k, BASE + k) for k in key_paths]
    for w in WIDTHS:
        page.set_viewport_size({"width": w, "height": HEIGHT})
        for path, url in targets:
            page.goto(url, wait_until="domcontentloaded", timeout=30000)
            page.wait_for_timeout(60)
            info = inspect_page(page)
            overflow_checked += 1
            if info["overflow"] > 1:
                problems.append(f"overflow {info['overflow']}px at {w} on {path} {info['wideEls']}")
    page.set_viewport_size({"width": 390, "height": 844})
    for path in ("/", "/services/advertising-films/", "/contact-us/", "/portfolio/"):
        page.goto(BASE + path, wait_until="networkidle", timeout=30000)
        page.screenshot(path=f"{SHOTS}/mobile-{(path.strip('/').replace('/', '_') or 'home')}.png", full_page=False)
    print(f"Responsive pass done ({overflow_checked} page/width combinations)")
    result["tests"]["responsive_combinations"] = overflow_checked
    ctx.close()

    # 3. Internal link check
    ctx = browser.new_context(viewport={"width": 1280, "height": 800})
    page = ctx.new_page()
    for url in pages:
        page.goto(url, wait_until="domcontentloaded")
        hrefs = page.evaluate("Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href'))")
        for h in hrefs:
            if not h or h.startswith(("mailto:", "tel:", "http", "#")):
                continue
            if not h.startswith("/"):
                continue
            target = (BASE + h).split("#")[0]
            if target not in links_checked:
                try:
                    req = urllib.request.Request(target, method="HEAD")
                    r = urllib.request.urlopen(req, timeout=10)
                    links_checked[target] = r.status
                except Exception as e:  # noqa: BLE001
                    links_checked[target] = f"ERR {e}"
                if links_checked[target] != 200:
                    problems.append(f"internal link {h} on {url} -> {links_checked[target]}")
    notes["internal_links_checked"] = len(links_checked)
    print(f"Internal links checked: {len(links_checked)}")
    ctx.close()

    # 4. Interactions: mega menu, FAQ, process tabs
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
    page.locator(".faq-item summary").first.click()
    page.wait_for_timeout(150)
    if not page.locator(".faq-item").first.get_attribute("open") is not None:
        problems.append("FAQ accordion did not open")
    page.goto(BASE + "/our-process/", wait_until="networkidle")
    page.click("#tab-animation")
    page.wait_for_timeout(150)
    if not page.is_visible("#panel-animation"):
        problems.append("process tab did not switch panel")
    ctx.close()

    # 5. Mobile menu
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

    # 6. Portfolio filter + search + lightbox
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto(BASE + "/portfolio/", wait_until="networkidle")
    page.click("[data-filter=events]")
    page.wait_for_timeout(200)
    visible = page.locator(".project-card:visible").count()
    status = page.locator("[data-filter-status]").inner_text()
    if visible == 0 or "events" not in status.lower():
        problems.append(f"portfolio filter failed: visible={visible} status={status!r}")
    page.click("[data-filter=all]")
    page.fill("[data-portfolio-search]", "iffco")
    page.wait_for_timeout(200)
    search_visible = page.locator(".project-card:visible").count()
    if search_visible == 0:
        problems.append("portfolio search returned no results for 'iffco'")
    page.fill("[data-portfolio-search]", "")
    page.locator(".project-thumb[data-lightbox]").first.click()
    page.wait_for_timeout(500)
    if not page.is_visible("#lightbox"):
        problems.append("lightbox did not open")
    lb_src = page.get_attribute("#lightbox img", "src")
    page.screenshot(path=f"{SHOTS}/desktop-lightbox.png")
    page.keyboard.press("ArrowRight")
    page.wait_for_timeout(150)
    page.keyboard.press("Escape")
    page.wait_for_timeout(350)
    if page.is_visible("#lightbox"):
        problems.append("lightbox did not close on Escape")
    notes["portfolio"] = {"events_visible": visible, "search_iffco_visible": search_visible, "lightbox_src": lb_src}
    ctx.close()

    # 7. Contact regression tests
    contact = {}
    # Test A - JavaScript disabled
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, java_script_enabled=False)
    page = ctx.new_page()
    page.goto(BASE + "/contact-us/", wait_until="load")
    fallback_visible = page.is_visible("#composer-fallback")
    form_visible = page.locator("#brief-form").count() > 0 and page.is_visible("#brief-form")
    composer_visible = page.is_visible("#brief-composer")
    mail_links = page.locator("#composer-fallback a[href^='mailto:']").count()
    tel_links = page.locator("#composer-fallback a[href^='tel:']").count()
    # Try typing into the page and pressing Enter (no form is reachable)
    page.keyboard.type("Synthetic Visitor")
    page.keyboard.press("Enter")
    page.wait_for_timeout(200)
    url_after = page.url
    contact["A_no_js"] = {
        "fallback_visible": fallback_visible, "form_visible": form_visible, "composer_visible": composer_visible,
        "mailto_links": mail_links, "tel_links": tel_links, "url_after_enter": url_after,
    }
    if not fallback_visible or composer_visible or form_visible:
        problems.append(f"TEST A: no-JS contact fallback wrong: {contact['A_no_js']}")
    if "?" in url_after or "Synthetic" in url_after:
        problems.append(f"TEST A: visitor data entered URL: {url_after}")
    if mail_links < 1 or tel_links < 1:
        problems.append("TEST A: direct contact links missing in no-JS fallback")
    ctx.close()

    # Test B - stale draft regression (every editable field)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, permissions=["clipboard-read", "clipboard-write"])
    page = ctx.new_page()
    bad_requests = []
    page.on("request", lambda r: bad_requests.append(r.url) if "?" in r.url and "contact-us" in r.url else None)
    page.goto(BASE + "/contact-us/", wait_until="networkidle")
    page.fill("#bf-name", "Test User")
    page.fill("#bf-org", "Test Org")
    page.fill("#bf-email", "test@example.com")
    page.fill("#bf-phone", "+91 90000 00000")
    page.select_option("#bf-service", index=1)
    page.fill("#bf-location", "Delhi")
    page.fill("#bf-date", "2027-01-15")
    page.fill("#bf-description", "Original test content")
    page.click("#prepare-email")
    page.wait_for_timeout(150)
    href1 = page.get_attribute("#open-email-app", "href")
    checks = {}
    edits = [
        ("description", lambda: page.fill("#bf-description", "Updated test content & 50% 'quotes' हिंदी")),
        ("name", lambda: page.fill("#bf-name", "Updated Name")),
        ("email", lambda: page.fill("#bf-email", "updated@example.com")),
        ("org", lambda: page.fill("#bf-org", "Updated Org")),
        ("phone", lambda: page.fill("#bf-phone", "+91 91111 11111")),
        ("service", lambda: page.select_option("#bf-service", index=2)),
        ("location", lambda: page.fill("#bf-location", "Mumbai")),
        ("date", lambda: page.fill("#bf-date", "2027-02-20")),
    ]
    for field, action in edits:
        # re-prepare with the current values, then change one field
        page.click("#prepare-email")
        page.wait_for_timeout(100)
        action()
        page.wait_for_timeout(100)
        invalidated = page.get_attribute("#open-email-app", "href") is None and "is-disabled" in (page.get_attribute("#open-email-app", "class") or "")
        status_after_edit = page.locator("#form-status").inner_text()
        # Open Email App must rebuild from the latest values
        page.click("#open-email-app")
        page.wait_for_timeout(200)
        href = page.get_attribute("#open-email-app", "href") or ""
        checks[field] = {"invalidated": invalidated, "status_cleared": status_after_edit.strip() == "", "href_len": len(href)}
        if not invalidated:
            problems.append(f"TEST B: editing {field} did not invalidate the prepared draft")
        if status_after_edit.strip():
            problems.append(f"TEST B: stale status message kept after editing {field}: {status_after_edit[:60]}")
        if width_ok := href.startswith("mailto:info@brothersentertainment.in?"):
            pass
        else:
            problems.append(f"TEST B: mailto not rebuilt after editing {field}")
    # final values must be in the last generated link
    final_href = page.get_attribute("#open-email-app", "href") or ""
    from urllib.parse import unquote
    decoded = unquote(final_href)
    for expected in ["Updated Name", "Updated Org", "updated@example.com", "+91 91111 11111", "Mumbai", "2027-02-20", "Updated test content", "हिंदी"]:
        if expected not in decoded:
            problems.append(f"TEST B: latest value missing from mailto: {expected!r}")
    if "Original test content" in decoded:
        problems.append("TEST B: superseded description text still present in mailto")
    # copy button copies the current brief
    page.click("#copy-brief")
    page.wait_for_timeout(300)
    clip = page.evaluate("navigator.clipboard.readText()")
    if "Updated test content" not in clip or "Original test content" in clip:
        problems.append("TEST B: copied brief does not contain the latest description")
    # long description falls back to copy instructions instead of a broken mailto
    page.fill("#bf-description", "x" * 2500)
    page.click("#prepare-email")
    page.wait_for_timeout(150)
    long_status = page.locator("#form-status").inner_text()
    long_href = page.get_attribute("#open-email-app", "href")
    if "Copy Project Brief" not in long_status or long_href is not None:
        problems.append(f"TEST B: long description not handled: href={bool(long_href)} status={long_status[:80]!r}")
    # no contact form values ever reached a request URL
    if bad_requests:
        problems.append(f"TEST B: contact URL contained a query string: {bad_requests[:2]}")
    contact["B_stale_draft"] = {"fields": checks, "copied_ok": "Updated test content" in clip, "long_handled": long_href is None}
    ctx.close()

    # Test C - main JavaScript blocked
    ctx = browser.new_context(viewport={"width": 1280, "height": 900})
    page = ctx.new_page()
    page.route("**/*.js", lambda route: route.abort())
    page.goto(BASE + "/contact-us/", wait_until="load")
    page.wait_for_timeout(300)
    fallback_visible = page.is_visible("#composer-fallback")
    composer_visible = page.is_visible("#brief-composer")
    visible_copy_buttons = page.locator("button[data-copy]:visible").count()
    contact["C_blocked_js"] = {"fallback_visible": fallback_visible, "composer_visible": composer_visible, "visible_copy_buttons": visible_copy_buttons}
    if not fallback_visible or composer_visible:
        problems.append(f"TEST C: blocked-JS fallback wrong: {contact['C_blocked_js']}")
    if visible_copy_buttons:
        problems.append("TEST C: copy buttons are visible while JavaScript is blocked")
    ctx.close()

    # Test D - prefers-reduced-motion
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    page = ctx.new_page()
    page.goto(BASE + "/", wait_until="domcontentloaded")
    page.wait_for_timeout(120)
    rm = page.evaluate("""() => {
        const pick = (sel) => Array.from(document.querySelectorAll(sel)).map(el => {
            const cs = getComputedStyle(el);
            return { sel, opacity: cs.opacity, visibility: cs.visibility, animDelay: cs.animationDelay, animDur: cs.animationDuration };
        });
        return [...pick('.hero-title .line > span'), ...pick('.hero-copy .lead'), ...pick('.hero-copy .btn-row .btn'), ...pick('.hero-frame img'), ...pick('[data-reveal]')];
    }""")
    hidden = [r for r in rm if float(r["opacity"]) < 0.99 or r["visibility"] == "hidden"]
    long_delay = [r for r in rm if r["animDelay"] not in ("0s",) ]
    contact["D_reduced_motion"] = {"elements_checked": len(rm), "hidden_immediately": len(hidden), "nonzero_delay": len(long_delay)}
    if hidden:
        problems.append(f"TEST D: {len(hidden)} hero/reveal elements not visible immediately under reduced motion")
    ctx.close()

    # Test E - responsive image selection at several DPRs
    dpr_results = []
    for dpr in (1, 1.5, 2, 3):
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=dpr)
        page = ctx.new_page()
        page.goto(BASE + "/", wait_until="networkidle")
        page.wait_for_timeout(300)
        probe = """async (sel) => {
            const i = document.querySelector(sel);
            const r = i.getBoundingClientRect();
            const src = i.currentSrc;
            // naturalWidth on a srcset image is density-corrected, so decode the file directly.
            const real = await new Promise(res => { const im = new Image(); im.onload = () => res({ w: im.naturalWidth, h: im.naturalHeight }); im.onerror = () => res({ w: 0, h: 0 }); im.src = src; });
            return { currentSrc: src, natural: real.w, naturalHeight: real.h, rendered: Math.round(r.width), dpr: window.devicePixelRatio };
        }"""
        hero = page.evaluate(probe, '.hero-frame img')
        page.goto(BASE + "/services/advertising-films/", wait_until="networkidle")
        page.wait_for_timeout(200)
        svc = page.evaluate(probe, '.page-hero-media img')
        page.goto(BASE + "/portfolio/", wait_until="networkidle")
        page.wait_for_timeout(200)
        card = page.evaluate(probe, '.project-thumb img')
        dpr_results.append({"dpr": dpr, "hero": hero, "service": svc, "project_card": card})
        # The hero and service photos must have at least as many pixels as they are displayed at up to 2x.
        for label, item in (("hero", hero), ("service", svc)):
            need = item["rendered"] * min(dpr, 2)
            if item["natural"] < need * 0.9:
                problems.append(f"TEST E: {label} image is under-resolved at DPR {dpr}: natural={item['natural']} rendered={item['rendered']} ({item['currentSrc'].split('/')[-1]})")
        ctx.close()
    contact["E_dpr_selection"] = dpr_results

    # 8. copy button + toast on contact page
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, permissions=["clipboard-read", "clipboard-write"])
    page = ctx.new_page()
    page.goto(BASE + "/contact-us/", wait_until="networkidle")
    page.locator("[data-copy]").first.click()
    page.wait_for_timeout(300)
    toast = page.locator("#toast").inner_text()
    notes["copy_toast"] = toast
    if "copied" not in toast.lower():
        problems.append(f"copy toast failed: {toast!r}")
    ctx.close()

    browser.close()

result["tests"]["contact"] = contact
result["notes"] = notes
result["problems_total"] = len(problems)

if args.json:
    with open(args.json, "w", encoding="utf-8") as fh:
        json.dump(result, fh, indent=2, ensure_ascii=False)

print("\n=== TEST SUMMARY ===")
print(json.dumps({"responsive_combinations": overflow_checked, "internal_links_checked": notes.get("internal_links_checked"), "contact": contact}, indent=2, ensure_ascii=False)[:5000])
print("\n=== PROBLEMS ===")
if not problems:
    print("None")
else:
    for pr in problems:
        print("-", pr)
print(f"\nTotal problems: {len(problems)}")
print(f"Screenshots in {SHOTS}")
sys.exit(1 if problems else 0)
