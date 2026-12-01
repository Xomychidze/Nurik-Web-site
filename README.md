# Nurik®: personal website (TSIS #01, Software Engineering, KBTU)

A personal website about Nurik (Timuruly Nurmukhamed): a KBTU Information Systems student, SOC analyst and future web pentester.
Design: an editorial streetwear poster. Giant condensed type, cream paper with ink and hot orange, sticker labels, and dry jokes ("Sleep: 404 not found").

- **Languages:** Kazakh, Russian, English (switch from the header on every screen; the choice is kept in `?lang=` and in localStorage)
- **Stack:** plain HTML + CSS + JavaScript. No framework, no build step, no external requests (self-hosted fonts, no analytics)
- **Hosting:** Vercel (free `*.vercel.app` subdomain, HTTPS by default). The teacher allowed any free hosting; `.htaccess` is kept so the same folder also works on Apache hosts such as InfinityFree.

## Structure

```
site/                    ← the deployed folder (Vercel Root Directory)
  index.html             layout and semantic structure (no text content)
  404.html               trilingual 404 page
  vercel.json            security headers + CSP on Vercel
  .htaccess              the same rules for Apache hosts (InfinityFree)
  robots.txt
  assets/css/style.css   all styles
  assets/css/fonts.css   @font-face for self-hosted fonts
  assets/fonts/          Oswald, Inter, Cormorant (OFL 1.1) — woff2 + licences
  assets/js/content.js   ALL text in kk / ru / en  ← edit content here
  assets/js/app.js       behaviour: i18n, rendering, mobile menu, reveal, easter egg
  assets/img/favicon.svg
docs/                    requirements, design, UML (Mermaid)
tests/check-i18n.mjs     checks that all three languages have the same keys
AGENTS.md                instructions for AI coding agents
```

## Commands

```bash
# run locally
cd site && python3 -m http.server 8000     # open http://localhost:8000/?lang=kk

# check translations
node tests/check-i18n.mjs
```

## Deploy (Vercel)

1. Push this repository to GitHub.
2. On vercel.com: **Add New → Project → Import** the repository.
3. Set **Root Directory** = `site`, **Framework Preset** = Other, leave the build command empty.
4. Deploy, then open `https://<project>.vercel.app/?lang=kk`, `?lang=ru`, `?lang=en` and run the deployed-site tests from `docs/requirements.md`.

Every push to `main` redeploys automatically. `404.html` is served for unknown paths, and `vercel.json` adds the security headers.

Alternative (Apache / InfinityFree): upload the contents of `site/` to `htdocs/`. Upload `.htaccess` only after the SSL certificate is active.

## Licence

Code: MIT (see `LICENSE`). Text content and personal information © 2026 Timuruly Nurmukhamed. All rights reserved.
Fonts: Oswald, Inter, Cormorant Garamond (SIL OFL 1.1, via Fontsource). No other third-party code or images.

## Tests

```bash
pip install playwright  # Chrome at /usr/bin/google-chrome or set CHROME=
python3 tests/e2e.py                         # 15 end-to-end checks (starts its own server) -> tests/evidence/
node tests/check-i18n.mjs                    # same keys in kk/ru/en
```
Automated audits used: axe-core 4 (WCAG 2.1 AA), html-validate, Lighthouse (mobile + desktop). Results are in `tests/evidence/`.
