# T3. Software design and UML

## Sitemap
```
/ (index.html, ?lang=kk|ru|en)
├── (hero)       giant title, intro, stats, art
├── #about       statement + tiles: KBTU, School No. 12, Outpeer
├── #experience  KMF (now, shift cycle), Koz AI, Freedom Pay
├── #projects    Outpeer course: Crime Recognition, Emotion Recognition, Movie Recommender;
│                games: Unity platformer, Unity 3D shooter
├── #life        6 achievement tiles + hobby stickers
├── #plans       timeline
└── #contact     links + privacy statement
/404.html        trilingual error page
```

## Wireframes (low fidelity)
```
DESKTOP (≥1100px)                               MOBILE (≤620px)
+------------------------------------------+    +----------------------+
| NURIK®  About Experience Projects Life ... |    | NURIK® [ҚАЗ|РУС|ENG][≡]|
|                   [ҚАЗ|РУС|ENG] (Say hi ↗) |    | ■ eyebrow            |
| ■ eyebrow               |   ( sun+moon    |    | STUDENT              |
| STUDENT                 |     + ribbon )  |    | BY DAY.  (outline)   |
| BY DAY.   (outline)     |  [sticker]      |    | ANALYST              |
| ANALYST                 | (rotating badge)|    | BY NIGHT.            |
| BY NIGHT.               |                 |    |   ( art )            |
| intro  [See work][About]|            01|06 |    | intro, buttons       |
| 3rd | 12h | ∞   (stats)                    |    | stats 3 cols         |
|==== black marquee: SOC ANALYST ✶ ... =====|    |== marquee ==         |
| (02) big statement with *italic* word      |    | statement            |
| [KBTU]      [School No. 12]     [Outpeer]  |    | tiles stacked        |
| WHERE I'VE *worked.*             (03) label|    | title                |
| date | KMF ● now   | text + shift cycle    |    | job rows stacked     |
| date | KOZ AI      | text                  |    |                      |
| BIG TITLE *italic*               (04) label|    | title                |
| — Outpeer: [poster][poster][poster]        |    | posters 16:11 + text |
| — Games:   [poster 16:9]  [poster 16:9]    |    |                      |
| ███ black band: 6 colour tiles + stickers  |    | tiles 2 cols, stickers|
| PLAN title *italic* | 01 / 02 / 03 rows    |    | title, rows          |
| [ black rounded CTA bar + pill links ✶ ]  |    | CTA, full-width pills|
|            N U R I K .   (giant)           |    | NURIK.               |
+------------------------------------------+    +----------------------+
```

## Architecture
A static client-side site with no backend and no build step. Three layers are kept separate:

| Layer | File | Responsibility |
|---|---|---|
| Content | `assets/js/content.js` | All text, per language (`kk`, `ru`, `en`), same key shape |
| Structure | `index.html` | Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and `data-i18n` keys |
| Presentation | `assets/css/style.css`, `fonts.css` | Design tokens, editorial poster style, responsive breakpoints, motion; self-hosted fonts |
| Behaviour | `assets/js/app.js` | i18n engine, renderers, mobile menu, scroll reveal, easter egg |
| Server config | `vercel.json` (Vercel), `.htaccess` (Apache) | Security headers, CSP; HTTPS and 404 handled by the host |

**Language switching.** On load, `pickInitialLang()` checks `?lang=`, then localStorage, then the browser language, and falls back to `en`. `setLang()` sets `<html lang>`, the title and meta tags, fills every `[data-i18n]` node, re-renders the lists, updates `?lang=` with `history.replaceState`, and saves the choice. There is no page reload. Before re-rendering, the click handler remembers which section is at the top of the screen and scrolls it back to the same offset afterwards, because texts have different lengths in each language.

**Storage.** Only the `localStorage` key `lang` is used, wrapped in try/catch so private mode still works. No cookies and no server storage.

## Design decisions and trade-offs
1. **One page + client-side i18n instead of three static copies (`/kk/`, `/ru/`, `/en/`).**
   - Pro: one source of structure, and switching keeps the scroll position.
   - Con: content needs JavaScript and search engines see the English default first. This is accepted for a personal site, and there is a `<noscript>` notice.
2. **No framework; fonts self-hosted instead of Google Fonts CDN.**
   - Pro: no third-party requests (privacy, NFR-04), a strict `'self'`-only CSP is possible, and Kazakh letters (Cyrillic Extended subset) are guaranteed.
   - Con: ~200 KB of font files to host and update ourselves; licences must be shipped (OFL files in `assets/fonts/`).
3. **No contact form.** A static host has no backend to send mail, and a form would add spam and input-validation risk. Links to GitHub/Telegram are safer and work on any host.
4. **Vercel instead of InfinityFree.**
   - Pro: HTTPS from the first deploy, auto-deploy on every push to GitHub, no anti-bot interstitial page, and headers set in `vercel.json`.
   - Con: differs from the hosting named in the brief (allowed by the teacher). The site depends on a commercial free tier.
5. **No authentication.** No private content is needed. A cosmetic login would get no credit and only adds attack surface.

**Reuse.** Fonts: Oswald, Inter, Cormorant Garamond — SIL Open Font License 1.1, taken from the Fontsource npm packages (`@fontsource/*` 5.3.0), licence texts in `site/assets/fonts/`. All code was written for this project (AI-assisted) and is MIT licensed. Visual references: Pinterest landing-page shots (layout ideas only, no assets copied).

## Use-case diagram (Mermaid)
```mermaid
flowchart LR
  V([Visitor]) --> UC1[View introduction]
  V --> UC2[Switch language kk/ru/en]
  V --> UC3[Browse about, projects, activities, plans]
  V --> UC5[Open contact link]
  V --> UC6[Trigger easter egg]
  O([Owner]) --> UC7[Edit content.js]
  O --> UC8[Deploy to Vercel]
  UC2 -. includes .-> UC9[Persist choice in localStorage + URL]
```

## Sequence diagram: language switch (Mermaid)
```mermaid
sequenceDiagram
  actor U as Visitor
  participant B as Lang button
  participant A as app.js
  participant C as content.js
  participant D as DOM
  participant S as localStorage/URL
  U->>B: click "РУС"
  B->>A: setLang("ru")
  A->>C: read SITE_CONTENT.ru
  A->>D: html[lang]=ru, title, meta
  A->>D: fill [data-i18n], render(): hero lines, projects, tiles, steps, links
  A->>S: setItem("lang","ru"), replaceState(?lang=ru)
  D-->>U: page in Russian, same scroll position
```

## Component diagram (Mermaid)
```mermaid
classDiagram
  class IndexHtml { +data-i18n nodes +sections }
  class ContentJs { +SITE_CONTENT kk/ru/en +SITE_LINKS }
  class AppJs {
    +pickInitialLang()
    +setLang(lang)
    +render(t)
    +toast(msg)
  }
  class StyleCss { +tokens +poster style +breakpoints +fonts.css }
  class VercelJson { +HSTS +CSP +X-Frame-Options +nosniff +cache }
  class Htaccess { +same headers for Apache +HTTPS redirect +ErrorDocument }
  AppJs --> ContentJs : reads
  AppJs --> IndexHtml : updates DOM
  StyleCss --> IndexHtml : styles
  VercelJson --> IndexHtml : headers on Vercel (deployed)
  Htaccess ..> IndexHtml : headers on Apache (fallback)
```
