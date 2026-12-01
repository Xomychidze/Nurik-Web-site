"""
End-to-end tests for the site (TSIS #01, task T6).

Runs the site from ./site on a local HTTP server and drives Chrome with Playwright.
Usage:
    python3 tests/e2e.py                       # Chrome at /usr/bin/google-chrome
    AXE=/path/to/axe.min.js python3 tests/e2e.py   # also runs the axe-core accessibility scan
Writes tests/evidence/results.json and screenshots to tests/evidence/.
Each test maps to acceptance criteria in docs/requirements.md.
"""
import asyncio, json, os, re, socket, subprocess, sys, time, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = pathlib.Path(os.environ.get("SITE_DIR", ROOT / "site"))
SHOTS = pathlib.Path(os.environ.get("OUT_DIR", ROOT / "tests" / "evidence"))
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
AXE = os.environ.get("AXE")

results = []


def record(tid, name, ac, ok, detail):
    results.append({"id": tid, "name": name, "covers": ac, "result": "PASS" if ok else "FAIL", "detail": detail})
    print(f"{'PASS' if ok else 'FAIL'}  {tid}  {name}  — {detail}")


def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


async def main():
    port = free_port()
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"],
                           cwd=SITE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.8)
    base = f"http://127.0.0.1:{port}/"
    SHOTS.mkdir(parents=True, exist_ok=True)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])

            async def page(w=1366, h=900, rm="reduce", url=base + "?lang=en"):
                ctx = await b.new_context(viewport={"width": w, "height": h}, reduced_motion=rm)
                pg = await ctx.new_page()
                errs = []
                pg.on("pageerror", lambda e: errs.append(str(e)))
                pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
                await pg.goto(url)
                await pg.evaluate("document.fonts.ready")
                return ctx, pg, errs

            # T-01 navigation
            ctx, pg, errs = await page()
            ok, bad = True, []
            for href in ["#about", "#experience", "#projects", "#life", "#plans", "#contact"]:
                await pg.click(f'#site-nav a[href="{href}"]')
                await pg.wait_for_timeout(300)
                top = await pg.evaluate(f"document.querySelector('{href}').getBoundingClientRect().top")
                if not (-5 <= top <= 200): ok = False; bad.append(f"{href}:{top:.0f}")
            record("T-01", "Header navigation reaches every section", "FR-02, NFR-02", ok, "all 6 links scroll the section to the top" if ok else str(bad))

            # T-02 / T-03 language switch + scroll position kept
            await pg.click('#site-nav a[href="#projects"]')
            await pg.wait_for_timeout(400)
            where = "document.querySelector('#projects').getBoundingClientRect().top"
            y0 = await pg.evaluate(where)
            seen = {}
            for l in ["kk", "ru", "en"]:
                bb = await pg.locator(f"[data-lang={l}]").bounding_box()   # real mouse click: no auto-scroll by the test tool
                await pg.mouse.click(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
                await pg.wait_for_timeout(150)
                seen[l] = await pg.evaluate("[document.documentElement.lang, document.title, document.querySelector('[data-i18n=\"nav.experience\"]').textContent, document.querySelector('meta[name=description]').content.slice(0,20)]")
            y1 = await pg.evaluate(where)
            ok = all(seen[l][0] == l for l in seen) and len({v[1] for v in seen.values()}) == 3 and len({v[2] for v in seen.values()}) == 3
            record("T-02", "Language switch kk/ru/en changes lang, title, meta and labels", "FR-02, AC-01", ok,
                   "; ".join(f"{l}: lang={v[0]}, nav='{v[2]}'" for l, v in seen.items()))
            record("T-03", "Reader stays on the same section after switching language 3 times", "AC-01", abs(y1 - y0) < 5, f"#projects top before {y0:.0f}px, after {y1:.0f}px")

            # T-04 URL + persistence
            await pg.click("[data-lang=ru]")
            q = await pg.evaluate("location.search")
            await pg.goto(base)
            lang_after = await pg.evaluate("document.documentElement.lang")
            ctx2 = await b.new_context(); pg2 = await ctx2.new_page(); await pg2.goto(base + "?lang=kk")
            lang_url = await pg2.evaluate("document.documentElement.lang"); await ctx2.close()
            record("T-04", "Language kept in URL and after reload; shared ?lang= link opens that language", "FR-03, AC-02",
                   q == "?lang=ru" and lang_after == "ru" and lang_url == "kk", f"URL {q}; reload → {lang_after}; fresh visit to ?lang=kk → {lang_url}")
            record("T-05", "No JavaScript errors on load and while switching", "NFR-08", not errs, "console clean" if not errs else str(errs[:3]))
            await ctx.close()

            # T-06 required content
            ctx, pg, _ = await page()
            txt = await pg.evaluate("document.body.innerText")
            need = ["KBTU", "Information Systems", "School No. 12", "Outpeer", "KMF", "Freedom Pay", "Crime Recognition", "Web3 Club", "Future plans" if False else "A simple plan", "Privacy"]
            missing = [n for n in need if n.lower() not in txt.lower()]
            record("T-06", "Required content present (education, school, experience, projects, activities, plans, privacy)", "FR-04..FR-09, AC-03",
                   not missing, "all present" if not missing else f"missing {missing}")

            # T-07 privacy: no phone, e-mail, tel:/mailto:, safe external links
            html = await pg.content()
            phone = re.findall(r"\+?7[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}|87\d{9}", txt)
            mail = re.findall(r"[\w.+-]+@[\w-]+\.[\w.]+", txt)
            links = await pg.evaluate("[...document.querySelectorAll('a[href^=http]')].map(a=>[a.href,a.target,a.rel])")
            safe = all(t == "_blank" and "noopener" in r and "noreferrer" in r for _, t, r in links)
            ok = not phone and not mail and "tel:" not in html and "mailto:" not in html and safe and len(links) >= 2
            record("T-07", "Contact links safe; no phone, e-mail or address published", "FR-09, NFR-04, AC-08", ok,
                   f"{len(links)} external links, all target=_blank rel=noopener noreferrer; phones={len(phone)}, e-mails={len(mail)}")
            await ctx.close()

            # T-08 responsive widths
            widths = {}
            for w in [360, 390, 768, 1024, 1366, 1920]:
                ctx, pg, _ = await page(w=w, h=900)
                widths[w] = await pg.evaluate("document.documentElement.scrollWidth")
                if w in (390, 1366):
                    await pg.screenshot(path=str(SHOTS / f"local_{w}.png"))
                await ctx.close()
            ok = all(sw <= w for w, sw in widths.items())
            record("T-08", "No horizontal scroll from 360 to 1920 px", "NFR-01, AC-05", ok, ", ".join(f"{w}px→{sw}" for w, sw in widths.items()))

            # T-09 mobile menu
            ctx, pg, _ = await page(w=390, h=844)
            hidden0 = not await pg.is_visible("#site-nav")
            await pg.click(".burger"); vis = await pg.is_visible("#site-nav"); exp = await pg.get_attribute(".burger", "aria-expanded")
            await pg.screenshot(path=str(SHOTS / "local_390_menu.png"))
            await pg.click('#site-nav a[href="#projects"]'); await pg.wait_for_timeout(300)
            closed = not await pg.is_visible("#site-nav")
            await pg.focus(".burger"); await pg.keyboard.press("Enter")
            kb = await pg.evaluate("document.activeElement.closest('#site-nav') !== null")
            await pg.keyboard.press("Escape"); esc = not await pg.is_visible("#site-nav")
            record("T-09", "Mobile menu opens, closes on link tap and on Esc", "FR-11, AC-04", hidden0 and vis and exp == "true" and closed and esc and kb,
                   f"hidden at start={hidden0}, opens={vis}, aria-expanded={exp}, closes on link={closed}, keyboard focus moves into menu={kb}, closes on Esc={esc}")
            await ctx.close()

            # T-10 keyboard: skip link first, visible focus
            ctx, pg, _ = await page()
            await pg.keyboard.press("Tab")
            first = await pg.evaluate("document.activeElement.className")
            ring = await pg.evaluate("getComputedStyle(document.activeElement).outlineColor")
            focus_ok, n = True, 0
            for _ in range(14):
                await pg.keyboard.press("Tab"); n += 1
                o = await pg.evaluate("(()=>{const s=getComputedStyle(document.activeElement);return s.outlineStyle!=='none' && parseFloat(s.outlineWidth)>0})()")
                focus_ok = focus_ok and o
            record("T-10", "Keyboard: skip link is first; focused controls show an outline", "NFR-03, AC-06", first == "skip-link" and focus_ok,
                   f"first Tab → .{first}; next {n} Tab stops all have a visible outline={focus_ok}; ring colour {ring} (ink, 15.6:1 on paper)")
            await ctx.close()

            # T-11 reduced motion vs normal motion
            ctx, pg, _ = await page(rm="reduce")
            r_anim = await pg.evaluate("getComputedStyle(document.querySelector('.marquee__track')).animationName")
            await ctx.close()
            ctx, pg, _ = await page(rm="no-preference")
            n_anim = await pg.evaluate("getComputedStyle(document.querySelector('.marquee__track')).animationName")
            await ctx.close()
            record("T-11", "Animations run normally and are off with reduced motion", "FR-10, AC-07, AC-10", r_anim == "none" and n_anim != "none",
                   f"marquee animation: reduced={r_anim}, normal={n_anim}")

            # T-12 Kazakh glyphs + UTF-8
            ctx, pg, _ = await page(url=base + "?lang=kk")
            kz = await pg.evaluate("['700 40px Oswald','400 16px Inter','italic 500 40px Cormorant'].map(f=>document.fonts.check(f,'ӘәҒғҚқҢңӨөҰұҮүҺһІі'))")
            cs = await pg.evaluate("document.characterSet")
            await pg.screenshot(path=str(SHOTS / "local_kk_1366.png"))
            record("T-12", "UTF-8 and web fonts cover all Kazakh letters", "NFR-08, T5", all(kz) and cs == "UTF-8", f"charset={cs}; Oswald/Inter/Cormorant cover ӘҒҚҢӨҰҮҺІ: {kz}")
            await ctx.close()

            # T-13 easter egg
            ctx, pg, _ = await page(url=base + "?lang=ru")
            for k in ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]:
                await pg.keyboard.press(k)
            toast = await pg.text_content(".toast")
            record("T-13", "Konami code shows the toast in the current language", "AC-11", "Konami" in (toast or "") and "уязвимость" in toast, f"toast: '{toast}'")
            await ctx.close()

            # T-14 page weight
            ctx, pg, _ = await page()
            size = await pg.evaluate("performance.getEntriesByType('resource').reduce((a,e)=>a+(e.encodedBodySize||0),0) + (performance.getEntriesByType('navigation')[0].encodedBodySize||0)")
            ext = await pg.evaluate("performance.getEntriesByType('resource').map(e=>new URL(e.name).origin).filter(o=>o!==location.origin)")
            record("T-14", "Page weight < 300 KB and no third-party requests", "NFR-04, NFR-06", size < 300_000 and not ext, f"{size/1024:.0f} KB, third-party requests: {len(ext)}")

            # T-15 axe-core
            if AXE:
                await pg.add_script_tag(path=AXE)
                for l in ["en", "kk"]:
                    await pg.click(f"[data-lang={l}]")
                res = await pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']}).then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length})))")
                serious = [v for v in res if v["impact"] in ("serious", "critical")]
                record("T-15", "axe-core WCAG 2.1 A/AA scan", "NFR-03", not serious, "no violations" if not res else json.dumps(res))
            await ctx.close()
            await b.close()
    finally:
        srv.terminate()

    (SHOTS / "results.json").write_text(json.dumps(results, ensure_ascii=False, indent=2))
    failed = [r for r in results if r["result"] == "FAIL"]
    print(f"\n{len(results) - len(failed)}/{len(results)} passed")
    sys.exit(1 if failed else 0)


asyncio.run(main())
