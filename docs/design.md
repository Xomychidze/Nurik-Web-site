# T3. Software design and UML

## Sitemap
```
/ (index.html, ?lang=kk|ru|en)
├── #home        intro, terminal, live status
├── #education   KBTU, high school, SOC analyst role + shift cycle
├── #learning    courses
├── #projects    KazKor Check, banking system, this site
├── #life        achievements + hobbies
├── #plans       timeline
└── #contact     links + privacy statement
/404.html        trilingual error page
```

## Wireframes (low fidelity)
```
DESKTOP (≥1080px)                              MOBILE (≤620px)
+-----------------------------------------+   +---------------------+
| logo   nav nav nav nav nav  [ҚАЗ|РУС|ENG][☀]|   | logo  [ҚАЗ|РУС|ENG][☀][≡]|
|--------------- alert ticker ------------|   |---- ticker ---------|
| BADGE                 | +-terminal----+ |   | BADGE               |
| BIG TITLE             | |$ whoami     | |   | BIG TITLE           |
| tagline               | +-------------+ |   | tagline / intro     |
| intro                 | +-status------+ |   | [btn] [btn]         |
| [btn] [btn]           | |time|coffee  | |   | +-terminal--------+ |
|                       | +-------------+ |   | +-status----------+ |
|-----------------------------------------|   | [INFO] Education    |
| [INFO] EDU-001 Education                |   | [card]              |
| [card KBTU]    [card school]            |   | [card]              |
| [card SOC analyst — shift cycle ☀🌙😴🎮]  |   | [shift 2x2]         |
| [LOG] Courses   [card][card]/[card][card]|   | ... one column ...  |
| [HIGH] Projects [card][card][card]      |   |                     |
| [LOW] Life      [achievements][hobbies] |   |                     |
| [PENDING] Plans  ● timeline             |   |                     |
| [OPEN] Contact  [links]   [privacy]     |   | footer              |
| footer                                  |   +---------------------+
+-----------------------------------------+
```

## Architecture
A static client-side site with no backend and no build step. Three layers are kept separate:

| Layer | File | Responsibility |
|---|---|---|
| Content | `assets/js/content.js` | All text, per language (`kk`, `ru`, `en`), same key shape |
| Structure | `index.html` | Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and `data-i18n` keys |
| Presentation | `assets/css/style.css` | Design tokens, two themes, responsive breakpoints, motion |
| Behaviour | `assets/js/app.js` | i18n engine, renderers, theme, menu, terminal, status, easter egg |
| Server config | `.htaccess` | HTTPS redirect, security headers, CSP, 404, charset |

**Language switching.** On load, `pickInitialLang()` checks `?lang=`, then localStorage, then the browser language, and falls back to `en`. `setLang()` sets `<html lang>`, the title and meta tags, fills every `[data-i18n]` node, re-renders the lists, updates `?lang=` with `history.replaceState`, and saves the choice. There is no page reload, so the scroll position stays.

**Storage.** Only `localStorage` keys `lang` and `theme` are used, wrapped in try/catch so private mode still works. No cookies and no server storage.

## Design decisions and trade-offs
1. **One page + client-side i18n instead of three static copies (`/kk/`, `/ru/`, `/en/`).**
   - Pro: one source of structure, and switching keeps the scroll position.
   - Con: content needs JavaScript and search engines see the English default first. This is accepted for a personal site, and there is a `<noscript>` notice.
2. **No framework, no CDN fonts, system fonts only.**
   - Pro: under 50 KB, nothing to license, no third-party requests (privacy, NFR-04), and a strict CSP is possible.
   - Con: less typographic control. Heading fonts vary slightly between OSes.
3. **No contact form.** InfinityFree disables `mail()`, and a form would add spam and input-validation risk. Links to GitHub/Telegram are safer and work on any host.
4. **No authentication.** No private content is needed. A cosmetic login would get no credit and only adds attack surface.

**Reuse.** No third-party components are used. All code was written for this project (AI-assisted) and is MIT licensed.

## Use-case diagram (Mermaid)
```mermaid
flowchart LR
  V([Visitor]) --> UC1[View introduction]
  V --> UC2[Switch language kk/ru/en]
  V --> UC3[Browse education, courses, projects, plans]
  V --> UC4[Switch day/night theme]
  V --> UC5[Open contact link]
  V --> UC6[Refill coffee / easter egg]
  O([Owner]) --> UC7[Edit content.js]
  O --> UC8[Deploy to InfinityFree]
  UC2 -. includes .-> UC9[Persist choice in localStorage + URL]
  UC4 -. includes .-> UC9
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
  A->>D: fill [data-i18n], renderLists(), renderTicker(), typeTerminal()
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
    +renderLists(t)
    +renderTicker(t)
    +typeTerminal(t)
    +updateStatus()
    +setTheme(theme)
    +setCoffee(v)
    +toast(msg)
  }
  class StyleCss { +tokens +night theme +day theme +breakpoints }
  class Htaccess { +HTTPS redirect +CSP +headers +ErrorDocument }
  AppJs --> ContentJs : reads
  AppJs --> IndexHtml : updates DOM
  StyleCss --> IndexHtml : styles
  Htaccess --> IndexHtml : serves with headers
```
