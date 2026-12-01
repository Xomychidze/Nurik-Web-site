# AGENTS.md: instructions for AI coding agents

## Scope
Static personal website for one person (Nurik). Three languages: kk, ru, en. Hosted on Vercel as static files (no build step, Root Directory = `site`). `.htaccess` is kept for Apache hosts.
Out of scope: login/authentication, databases, contact forms that send email (InfinityFree blocks `mail()`), analytics, third-party scripts and CDN fonts.

## Repository map
- `site/index.html`: structure only. Text nodes use `data-i18n="path.to.key"` and are filled at runtime.
- `site/assets/js/content.js`: the only place for user-visible text. `window.SITE_CONTENT = { en, ru, kk }`.
- `site/assets/js/app.js`: behaviour. Build DOM with `textContent` only. Never use `innerHTML` with content.
- `site/assets/css/style.css`: tokens at the top. Palette: paper, ink, orange, teal. Fonts are self-hosted (`fonts.css`); never add a CDN.
- `site/vercel.json` and `site/.htaccess`: security headers + CSP (keep both in sync). The CSP forbids inline scripts and styles, so do not add `<script>` blocks, `style=""` attributes or `on*=""` handlers.
- `docs/`: requirements (FR/NFR/US/AC IDs) and design/UML. Keep IDs stable.

## Conventions
- Any new text needs a key in **all three** languages. Run `node tests/check-i18n.mjs` and keep it green.
- Do not invent facts about the owner. If information is missing, write `TODO:` and ask.
- Never publish a phone number, address, IIN, student ID, grades or documents.
- Every animation needs to respect `prefers-reduced-motion`.
- Keep colour contrast at WCAG AA (dark text on orange/teal, never white). Interactive elements need a visible `:focus-visible` style.
- Mobile first. Check widths of 360, 390, 768 and 1366 px. There must be no horizontal scroll.

## Commands
- Serve: `cd site && python3 -m http.server 8000`
- i18n check: `node tests/check-i18n.mjs`

## Acceptance criteria
See `docs/requirements.md` (AC-01 … AC-12). A change is done when the related ACs still pass locally and on the deployed HTTPS URL.
