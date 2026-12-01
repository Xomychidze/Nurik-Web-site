/* app.js — behaviour only. Text comes from content.js (window.SITE_CONTENT). */
(function () {
  "use strict";

  var C = window.SITE_CONTENT;
  var LANGS = ["kk", "ru", "en"];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "en";
  var typingTimer = null;

  /* ---------- storage (fails gracefully, e.g. private mode) ---------- */
  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text; // textContent only: no HTML injection
    return n;
  }

  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  /* ---------- language ---------- */
  function pickInitialLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) > -1) return fromUrl;
    var saved = store("lang");
    if (LANGS.indexOf(saved) > -1) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) > -1 ? nav : "en";
  }

  function setLang(next) {
    lang = LANGS.indexOf(next) > -1 ? next : "en";
    var t = C[lang];
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var v = get(t, node.getAttribute("data-i18n"));
      if (typeof v === "string") node.textContent = v;
    });
    var title = document.getElementById("hero-title");
    title.setAttribute("data-text", t.hero.hello);

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelector(".burger").setAttribute("aria-label", t.ui.menu);

    renderLists(t);
    renderTicker(t);
    typeTerminal(t);
    updateStatus();
    updateThemeLabel();

    store("lang", lang);
    var url = new URL(location.href);
    url.searchParams.set("lang", lang);
    try { history.replaceState(null, "", url.pathname + url.search + url.hash); } catch (e) { /* file:// etc. */ }
  }

  function setMeta(sel, value) {
    var m = document.querySelector(sel);
    if (m) m.setAttribute("content", value);
  }

  /* ---------- rendering of repeated content ---------- */
  function card(title, meta, text, tags, badge) {
    var a = el("article", "card reveal");
    if (badge) a.appendChild(el("span", "chip chip--status", badge));
    a.appendChild(el("h3", null, title));
    if (meta) a.appendChild(el("p", "card__meta", meta));
    a.appendChild(el("p", null, text));
    if (tags && tags.length) {
      var ul = el("ul", "tags");
      tags.forEach(function (tg) { ul.appendChild(el("li", "chip", tg)); });
      a.appendChild(ul);
    }
    return a;
  }

  function renderLists(t) {
    var edu = document.querySelector(".js-education"); clear(edu);
    t.education.forEach(function (e) { edu.appendChild(card(e.title, e.meta, e.text)); });

    var lrn = document.querySelector(".js-learning"); clear(lrn);
    t.learning.items.forEach(function (c) { lrn.appendChild(card(c.title, null, c.text, null, t.learning.statusNow)); });

    var prj = document.querySelector(".js-projects"); clear(prj);
    t.projects.forEach(function (p) { prj.appendChild(card(p.title, null, p.text, p.tags)); });

    fillList(".js-achievements", t.life.achievements);
    fillList(".js-hobbies", t.life.hobbies);

    var plans = document.querySelector(".js-plans"); clear(plans);
    t.plans.forEach(function (p) {
      var li = el("li", "timeline__item reveal");
      li.appendChild(el("span", "timeline__when", p.when));
      li.appendChild(el("p", null, p.text));
      plans.appendChild(li);
    });

    var links = document.querySelector(".js-links"); clear(links);
    window.SITE_LINKS.forEach(function (l) {
      var li = el("li");
      if (l.url) {
        var a = el("a", "link-btn");
        a.href = l.url; a.rel = "noopener noreferrer"; a.target = "_blank";
        a.appendChild(el("strong", null, l.label));
        a.appendChild(el("span", null, l.handle));
        li.appendChild(a);
      } else {
        var s = el("span", "link-btn link-btn--off");
        s.appendChild(el("strong", null, l.label));
        s.appendChild(el("span", null, l.handle));
        li.appendChild(s);
      }
      links.appendChild(li);
    });

    observeReveals();
  }

  function fillList(sel, items) {
    var ul = document.querySelector(sel); clear(ul);
    items.forEach(function (i) { ul.appendChild(el("li", null, i)); });
  }

  function renderTicker(t) {
    var track = document.querySelector(".ticker__track"); clear(track);
    // two copies so the CSS marquee loops seamlessly
    for (var k = 0; k < 2; k++) {
      t.ticker.forEach(function (msg) {
        var sev = (msg.match(/^\[([A-Z ]+)\]/) || [])[1] || "INFO";
        var s = el("span", "ticker__item ticker__item--" + sev.toLowerCase().replace(" ", "-"), msg);
        track.appendChild(s);
      });
    }
  }

  /* ---------- terminal typing ---------- */
  function typeTerminal(t) {
    var body = document.querySelector(".terminal__body");
    var alt = document.getElementById("terminal-alt");
    alt.textContent = t.terminal.map(function (l) { return "$ " + l[0] + " — " + l[1]; }).join(". ");
    clearTimeout(typingTimer);

    var full = t.terminal.map(function (l) { return "$ " + l[0] + "\n> " + l[1]; }).join("\n");
    if (reduceMotion) { body.textContent = full; return; }

    var i = 0;
    body.textContent = "";
    (function step() {
      body.textContent = full.slice(0, i) + "▌";
      if (i <= full.length) {
        var ch = full.charAt(i);
        i++;
        typingTimer = setTimeout(step, ch === "\n" ? 260 : 18 + Math.random() * 30);
      } else {
        body.textContent = full;
      }
    })();
  }

  /* ---------- live status ---------- */
  function almatyHour() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Almaty", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
      return parts;
    } catch (e) {
      var d = new Date(Date.now() + (5 * 60 + new Date().getTimezoneOffset()) * 60000);
      return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
    }
  }

  function updateStatus() {
    var hm = almatyHour();
    var h = parseInt(hm.slice(0, 2), 10);
    var s = C[lang].status;
    document.querySelector(".js-clock").textContent = hm;
    document.querySelector(".js-doing").textContent =
      h < 7 ? s.night : h < 10 ? s.morning : h < 18 ? s.day : s.evening;
  }

  var coffee = 73;
  function setCoffee(v) {
    coffee = Math.max(0, Math.min(100, v));
    document.querySelector(".meter__fill").style.width = coffee + "%";
    var m = document.querySelector(".meter");
    m.setAttribute("aria-valuenow", String(Math.round(coffee)));
    m.classList.toggle("meter--low", coffee < 30);
    m.classList.toggle("meter--max", coffee >= 100);
  }

  /* ---------- theme (day shift / night shift) ---------- */
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    store("theme", theme);
    updateThemeLabel();
  }
  function updateThemeLabel() {
    var theme = document.documentElement.getAttribute("data-theme");
    var t = C[lang].ui;
    var btn = document.querySelector(".theme-toggle");
    // label describes the CURRENT shift; pressing switches it
    btn.querySelector(".theme-toggle__text").textContent = theme === "day" ? t.themeDay : t.themeNight;
    btn.querySelector(".theme-toggle__icon").textContent = theme === "day" ? "☀️" : "🌙";
    btn.setAttribute("aria-label", t.themeAria);
    btn.setAttribute("aria-pressed", theme === "day" ? "true" : "false");
  }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var n = document.querySelector(".toast");
    n.textContent = msg;
    n.classList.add("toast--on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { n.classList.remove("toast--on"); }, 3800);
  }

  /* ---------- reveal on scroll ---------- */
  var io = ("IntersectionObserver" in window && !reduceMotion)
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("reveal--in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 })
    : null;
  function observeReveals() {
    document.querySelectorAll(".reveal:not(.reveal--in)").forEach(function (n) {
      if (io) io.observe(n); else n.classList.add("reveal--in");
    });
  }

  /* ---------- init ---------- */
  function init() {
    var savedTheme = store("theme");
    var theme = savedTheme === "day" || savedTheme === "night" ? savedTheme
      : (window.matchMedia("(prefers-color-scheme: light)").matches ? "day" : "night");
    document.documentElement.setAttribute("data-theme", theme);

    document.querySelectorAll(".card, .card-section .sec-head").forEach(function (n) { n.classList.add("reveal"); });

    setLang(pickInitialLang());
    setCoffee(coffee);

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });

    document.querySelector(".theme-toggle").addEventListener("click", function () {
      setTheme(document.documentElement.getAttribute("data-theme") === "day" ? "night" : "day");
    });

    // mobile menu
    var burger = document.querySelector(".burger");
    var nav = document.getElementById("site-nav");
    function closeMenu() { burger.setAttribute("aria-expanded", "false"); nav.classList.remove("nav--open"); }
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") !== "true";
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("nav--open", open);
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("nav--open")) { closeMenu(); burger.focus(); }
    });

    // coffee: refill + slow drain
    document.querySelector(".js-refill").addEventListener("click", function () {
      setCoffee(coffee + 15);
      if (coffee >= 100) toast(C[lang].ui.coffeeFull);
    });
    setInterval(function () { setCoffee(coffee - 1); }, 6000);
    setInterval(updateStatus, 30000);

    // easter egg
    var code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    var pos = 0;
    document.addEventListener("keydown", function (e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = k === code[pos] ? pos + 1 : (k === code[0] ? 1 : 0);
      if (pos === code.length) {
        pos = 0;
        document.body.classList.add("party");
        setTimeout(function () { document.body.classList.remove("party"); }, 2500);
        toast(C[lang].ui.konami);
      }
    });

    console.log("%c👀 Hi, fellow hacker.", "font-size:16px;font-weight:bold;color:#39ff88");
    console.log("Scope: this site only. Found a bug? Open an issue on GitHub (@Xomychidze). Bounty: coffee.");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
