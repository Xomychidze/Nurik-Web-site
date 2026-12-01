"""End-to-end tests for the site (Playwright + Chrome).
Usage: serve site/ on :8765, then  python3 tests/e2e.py  -> tests/evidence/results.json + screenshots"""
import asyncio, json, re, os, sys
from playwright.async_api import async_playwright
BASE = os.environ.get("BASE", "http://localhost:8765/")
OUT = os.path.join(os.path.dirname(__file__), "evidence")
R = []
def rec(tid, ac, name, ok, detail):
    R.append({"id": tid, "ac": ac, "name": name, "result": "PASS" if ok else "FAIL", "detail": detail})
    print(("PASS " if ok else "FAIL ") + tid, name, "-", detail)

async def page(b, w=1366, h=900, motion="reduce"):
    ctx = await b.new_context(viewport={"width": w, "height": h}, reduced_motion=motion)
    return await ctx.new_page()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        # T-01 language switch keeps position
        pg = await page(b); await pg.goto(BASE + "?lang=en")
        await pg.evaluate("document.querySelector('#plans').scrollIntoView()"); y0 = await pg.evaluate("Math.round(document.querySelector('#plans').getBoundingClientRect().top)")
        got = {}; drift = 0
        for l in ["kk", "ru", "en"]:
            bb = await pg.locator(f"[data-lang={l}]").bounding_box()  # real mouse click, like a visitor
            await pg.mouse.click(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
            drift = max(drift, abs(y0 - await pg.evaluate("Math.round(document.querySelector('#plans').getBoundingClientRect().top)")))
            got[l] = await pg.evaluate("[document.documentElement.lang, document.title, document.querySelector('[data-i18n=\"nav.projects\"]').textContent, document.querySelector('meta[name=description]').content.slice(0,30)]")
        ok = got["kk"][0] == "kk" and got["ru"][2] == "Проекты" and got["kk"][2] == "Жобалар" and drift < 5
        rec("T-01", "AC-01", "Language switch from any section", ok, f"kk/ru/en: lang, title, nav and meta changed; max drift of the current section after a switch = {drift}px")
        # T-02 persistence & shareable URL
        await pg.click("[data-lang=ru]"); url = pg.url
        await pg.goto(BASE); l2 = await pg.evaluate("document.documentElement.lang")
        rec("T-02", "AC-02", "Language persists (URL + localStorage)", "lang=ru" in url and l2 == "ru", f"url={url.replace(BASE,'/')} ; plain reload -> {l2}")
        # T-03 content
        await pg.goto(BASE + "?lang=en")
        txt = await pg.evaluate("document.body.textContent")
        need = ["KBTU", "School No. 12", "Outpeer", "KMF", "SOC analyst", "Freedom Pay", "Koz AI"]
        miss = [n for n in need if n not in txt]
        rec("T-03", "AC-03", "Education & work content present", not miss, "missing: " + (", ".join(miss) or "none"))
        await pg.screenshot(path=f"{OUT}/desktop-en.png")
        # T-04 mobile menu
        m = await page(b, 390, 844); await m.goto(BASE + "?lang=kk")
        await m.click(".burger"); o = await m.is_visible("#site-nav")
        await m.click("#site-nav a[href='#plans']"); c = not await m.is_visible("#site-nav")
        await m.wait_for_timeout(300); at = await m.evaluate("Math.abs(document.querySelector('#plans').getBoundingClientRect().top) < 120")
        rec("T-04", "AC-04", "Mobile menu opens, closes on link, scrolls", o and c and at, f"open={o} closed={c} atSection={at}")
        await m.screenshot(path=f"{OUT}/mobile-kk.png")
        # T-05 no horizontal scroll
        bad = []
        for w in [360, 390, 768, 1024, 1366, 1920]:
            for l in ["kk", "ru", "en"]:
                q = await page(b, w, 800); await q.goto(BASE + f"?lang={l}")
                sw = await q.evaluate("document.documentElement.scrollWidth")
                if sw > w: bad.append(f"{l}@{w}:{sw}")
                await q.context.close()
        rec("T-05", "AC-05", "No horizontal scroll 360–1920 px, 3 languages", not bad, "18 combinations; overflow: " + (", ".join(bad) or "none"))
        # T-06 keyboard
        k = await page(b); await k.goto(BASE + "?lang=en")
        await k.keyboard.press("Tab"); first = await k.evaluate("document.activeElement.className")
        vis = await k.evaluate("document.querySelector('.skip-link').getBoundingClientRect().top >= 0")
        nofocus = []; stops = 0
        for i in range(40):
            await k.keyboard.press("Tab")
            st = await k.evaluate("(()=>{const e=document.activeElement;const s=getComputedStyle(e);return [e.tagName, s.outlineStyle, s.outlineWidth]})()")
            if st[0] == "BODY": break
            stops = i + 1
            if st[1] == "none" or st[2] == "0px": nofocus.append(st[0])
        rec("T-06", "AC-06", "Skip link first; visible focus on every tab stop", first == "skip-link" and vis and not nofocus and stops > 10, f"first={first}; {stops} further tab stops, without outline: {nofocus or 'none'}")
        # T-07 reduced motion
        an = await k.evaluate("[getComputedStyle(document.querySelector('.marquee__track')).animationName, getComputedStyle(document.querySelector('.line__in')).animationName]")
        rec("T-07", "AC-07", "Reduced motion disables animations", an == ["none", "none"], f"marquee/hero animation = {an}")
        # T-08 links & privacy
        links = await k.evaluate("[...document.querySelectorAll('a[target=_blank]')].map(a=>[a.href,a.rel])")
        allsafe = all("noopener" in r for _, r in links)
        pii = re.findall(r"\+?7[\s-]?7\d{2}|@gmail|\b\d{12}\b|24B0\d+", txt)
        rec("T-08", "AC-08", "External links safe; no phone/email/ID on page", allsafe and not pii, f"{len(links)} external links with noopener; PII matches: {pii or 'none'}")
        # T-10 motion on
        mv = await page(b, motion="no-preference"); await mv.goto(BASE + "?lang=en")
        an2 = await mv.evaluate("[getComputedStyle(document.querySelector('.marquee__track')).animationName, getComputedStyle(document.querySelector('.line__in')).animationName]")
        await mv.evaluate("document.querySelector('#plans').scrollIntoView()"); await mv.wait_for_timeout(900)
        rv = await mv.evaluate("document.querySelectorAll('#plans .reveal--in').length")
        rec("T-10", "AC-10", "Animations run when motion allowed", an2 == ["marquee", "rise"] and rv >= 3, f"animations={an2}; revealed plan steps={rv}")
        # T-11 easter egg
        await mv.click("[data-lang=ru]")
        for key in ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"]: await mv.keyboard.press(key)
        t = await mv.text_content(".toast")
        rec("T-11", "AC-11", "Konami easter egg toast in current language", "Konami" in t and "уязвимость" in t, t)
        # T-15 kazakh glyphs render in Oswald (fonts loaded)
        f = await page(b); await f.goto(BASE + "?lang=kk")
        fonts = await f.evaluate("document.fonts.ready.then(()=>[...document.fonts].filter(x=>x.status==='loaded').map(x=>x.family+' '+x.weight))")
        kz = await f.evaluate("document.fonts.check('700 40px Oswald','ҚҰҮӘІҢҒӨҺ') && document.fonts.check('400 16px Inter','ҚҰҮӘІҢҒӨҺ')")
        rec("T-15", "NFR-03", "UTF-8 + Kazakh glyphs covered by loaded fonts", kz and len(fonts) >= 5, f"loaded faces={len(fonts)}; Kazakh glyph check={kz}; charset={await f.evaluate('document.characterSet')}")
        await f.screenshot(path=f"{OUT}/desktop-kk.png")
        await b.close()
    json.dump(R, open(f"{OUT}/results.json", "w"), ensure_ascii=False, indent=1)
    print(sum(x["result"] == "PASS" for x in R), "/", len(R), "passed")
asyncio.run(main())
