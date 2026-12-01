# nurik.soc: personal website (TSIS #01, Software Engineering, KBTU)

A personal website about Nurik (Timuruly Nurmukhamed): a KBTU Information Systems student, SOC analyst and future web pentester.
Design: an editorial streetwear poster. Giant condensed type, cream paper with ink and hot orange, sticker labels, and dry jokes ("Sleep: 404 not found").

- **Languages:** Kazakh, Russian, English (switch from the header on every screen; the choice is kept in `?lang=` and in localStorage)
- **Stack:** plain HTML + CSS + JavaScript. No framework, no build step, no external requests (self-hosted fonts, no analytics)
- **Hosting:** InfinityFree (free subdomain, HTTPS)

## Structure

```
site/                    ← upload THIS folder's contents to InfinityFree /htdocs
  index.html             layout and semantic structure (no text content)
  404.html               trilingual 404 page
  .htaccess              HTTPS redirect, security headers, CSP, 404, UTF-8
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

## Deploy (InfinityFree)

1. Create an account at infinityfree.com and add a free subdomain.
2. In the control panel, issue the free SSL certificate for the subdomain and wait until it shows as active.
3. Open the File Manager (or FTP), go to `htdocs/`, delete the default `index2.html`, and upload everything from `site/`, including `.htaccess`.
4. Open `https://<subdomain>/?lang=kk`, then `?lang=ru` and `?lang=en`, and run the deployed-site tests from `docs/requirements.md`.

> Upload `.htaccess` only after SSL is active. Its HTTPS redirect will break the site if no certificate exists yet.

## Licence

Code: MIT (see `LICENSE`). Text content and personal information © 2026 Timuruly Nurmukhamed. All rights reserved.
Fonts: Oswald, Inter, Cormorant Garamond (SIL OFL 1.1, via Fontsource). No other third-party code or images.
