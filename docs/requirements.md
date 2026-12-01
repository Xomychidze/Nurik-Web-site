# T1. Requirements baseline and Agile plan

## Audience, goals, scope
- **Audience:** SE course teacher and classmates; potential employers and internship leads (SOC / pentest); club members (Web3 Club KBTU).
- **User goals:** quickly understand who Nurik is, what he studies, what he has built, and how to reach him, in their own language and on any device.
- **Scope:** a single-page static website with 7 sections (home, about: KBTU / school / Outpeer, experience, projects, beyond class, plans, contact) and three languages.
- **Constraints:** free static hosting only (Vercel Hobby plan, chosen after the teacher allowed any free host; InfinityFree was tried first, but the new account's FTP was not yet active); no purchased hosting, domain or subscriptions; deadline 06.12.2026.
- **Exclusions:** authentication and private areas (not needed, so there is no fake login page), contact forms, blog/CMS, analytics.
- **Risks:** R1 oversharing personal data → privacy classification (T2); R2 wrong Kazakh translation → manual review by the owner; R3 hosting downtime → keep a source backup in the repo and a zip; R4 AI-fabricated claims → every claim is checked by the owner, and unknown facts are marked `TODO`.

## Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | The home section shows a short introduction and a visible language selector. |
| FR-02 | The visitor can switch between kk / ru / en from the header on every screen, without reloading or losing position. |
| FR-03 | The chosen language is reflected in the URL (`?lang=`) and remembered for the next visit. |
| FR-04 | The about section shows KBTU, the major (Information Systems), the previous school and Outpeer IT courses. The experience section lists jobs (company, role, dates) with the current one marked. |
| FR-05 | The home section shows a short stats strip (year of study, shift length) and links to the projects and about sections. |
| FR-06 | The projects section shows projects with tech tags; external links appear only when safe to publish. |
| FR-07 | The "Beyond class" section lists hobbies, achievements and extracurricular activities. |
| FR-08 | The plans section shows future study and career plans. |
| FR-09 | The contact section provides professional links (GitHub, Telegram) and a privacy statement. |
| FR-10 | Decorative motion (hero line reveal, marquee, rotating badge, scroll reveals) runs on load and scroll, and is switched off by the OS reduced-motion setting. |
| FR-11 | Mobile visitors get a menu button that opens and closes the navigation (and closes with Esc). |
| FR-12 | Unknown URLs show a trilingual 404 page with a link home. |

## Non-functional requirements
| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scroll and a readable layout at widths of 360–1920 px. |
| NFR-02 | Usability | Every section is reachable in ≤ 1 click from the header; buttons look clickable. |
| NFR-03 | Accessibility | Semantic landmarks, skip link, correct `lang` attribute, alt/ARIA for non-text content, keyboard operable, visible focus, WCAG AA contrast, `prefers-reduced-motion` respected. |
| NFR-04 | Privacy | No phone, address, IIN, student ID, grades or documents; no cookies, trackers or third-party requests. |
| NFR-05 | Security | HTTPS only; CSP without inline scripts; `X-Frame-Options`, `nosniff`, `Referrer-Policy`; no secrets in the repo; DOM built with `textContent`. |
| NFR-06 | Performance | Total page weight < 300 KB (fonts self-hosted, subset), no external libraries or CDNs; Lighthouse performance ≥ 90 on mobile. |
| NFR-07 | Maintainability | All text in one file (`content.js`) with an identical key structure for the 3 languages, checked by `tests/check-i18n.mjs`. |
| NFR-08 | Compatibility | Works in current Chrome, Firefox, Safari and Edge, desktop and mobile. |

## User stories and acceptance criteria
- **US01** As a teacher, I want to switch the language from any section so that I can check all three versions.
  - **AC-01** Given any section is visible, When I press ҚАЗ/РУС/ENG, Then all labels, content, the page title and `<html lang>` change to that language, and the scroll position stays.
  - **AC-02** Given I chose РУС, When I reload or share the URL, Then the page opens in Russian.
- **US02** As an employer, I want to see education and work quickly so that I can judge the candidate's background.
  - **AC-03** Given I open the site, When I open "About" and "Experience", Then I see KBTU, the major, the school, Outpeer and the SOC analyst role with dates.
- **US03** As a phone user, I want a usable menu so that I can navigate on a small screen.
  - **AC-04** Given a 390 px wide screen, When I tap the menu button, Then the navigation opens; When I tap a link, Then it closes and scrolls to the section.
  - **AC-05** Given a 360–1920 px screen, Then there is no horizontal scrolling.
- **US04** As a keyboard or screen-reader user, I want accessible navigation so that I can use the site without a mouse.
  - **AC-06** Given I press Tab on load, Then "Skip to content" appears first, and every control is reachable with a visible focus outline.
  - **AC-07** Given reduced motion is enabled in the OS, Then the hero line reveal, marquee, rotating badge and scroll reveals are disabled.
- **US05** As a visitor, I want to contact Nurik without seeing his private data so that he stays safe.
  - **AC-08** Given the contact section, Then GitHub/Telegram links open in a new tab with `rel="noopener noreferrer"`, and no phone, email or address is shown.
  - **AC-09** Given the deployed site, When I open `http://…`, Then I am redirected to `https://…`, and the response has CSP and `X-Frame-Options` headers.
- **US06** As a visitor, I want a fun experience so that I remember the site.
  - **AC-10** Given reduced motion is off, When the page loads, Then the hero lines slide in and the marquee and badge move; When I scroll, Then cards fade in.
  - **AC-11** Given any page, When I type ↑↑↓↓←→←→BA, Then the cards wobble and a toast with the "bounty" message appears in the current language.
- **US07** As a visitor who mistyped a URL, I want a helpful error page.
  - **AC-12** Given `/does-not-exist`, Then the trilingual 404 page appears with a link home.

## Backlog and iterations
| Priority | Item | Iteration |
|---|---|---|
| Must | FR-01..FR-09, NFR-01..05 (core content, i18n, responsive, privacy, security headers) | 1 |
| Must | Deployment to free hosting (Vercel) + HTTPS (AC-09) | 1 |
| Should | FR-10 motion, FR-11 mobile menu polish, FR-12 404 | 2 |
| Should | Tests T-01..T-15 (automated) + D-01..D-04 (deployed) + U-01 (user test), traceability, agentic review fixes | 2 |
| Could | Easter eggs (Konami code, console message) | 2 |
| Won't (now) | Login area, blog, 4th language | — |

**Iteration 1** (prompt → v1 → owner reviews → v4 content). **Iteration 2** (hosting change, deployment, agentic review, tests and fixes).
Changes after each review checkpoint:

- 2026-12-01 (owner review of v1): v1 ("SOC console" neon theme) looked too generic and AI-made → redesigned as an editorial streetwear poster (cream/ink/orange/teal, condensed display type). Courses section removed at the owner's request; day/night theme toggle dropped (FR-10 and AC-10/11 rewritten).
- 2026-12-01 (owner review of v2): added Experience section (KMF, koz AI, Freedom, outsourcing), school and Outpeer tiles; projects replaced with game projects (GameHub, Forest Racing) and Outpeer work; Telegram link added.
- 2026-12-01 (owner review of v3, dates from CV): experience filled (KMF, Koz AI, Freedom Pay with dates and results); projects = Outpeer AI Engineer course (Crime Recognition, Emotion Recognition, Movie Recommender) + Unity games from CV; outsourcing row and non-CV games removed; achievements: Senate Head of Education, ICPC 2024, CTF 2024.
- 2026-12-01: hosting changed from InfinityFree to Vercel (teacher allowed any working host). Security headers moved from `.htaccess` to `vercel.json`; `.htaccess` kept for Apache hosts.
- 2026-12-01 (first automated audit): axe-core found 16 colour-contrast failures (orange small text) → darker `--orange-text`; language buttons got native-language names for screen readers; canonical and absolute hreflang URLs; the reader is kept on the same section when switching language (drift 27 px → 0 px).
- 2026-12-01 (agentic review R1–R11, see report T7): focus ring ink instead of orange (2.75:1 → 15.6:1), keyboard focus moves into the opened mobile menu, project titles h3 → h4, "now"/shift hours moved into content.js, toast live region fixed, HSTS added to both header configs, dead CSS removed, docs/design.md brought up to date.
