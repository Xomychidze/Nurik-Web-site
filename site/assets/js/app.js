/* app.js — behaviour only. Text comes from content.js (window.SITE_CONTENT). */
(function () {
  "use strict";

  var C = window.SITE_CONTENT;
  var LANGS = ["kk", "ru", "en"];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "en";

  /* ---------- helpers ---------- */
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
  function hidden(node) { node.setAttribute("aria-hidden", "true"); return node; }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  function $(sel) { return document.querySelector(sel); }
  function pad(i) { return (i < 9 ? "0" : "") + (i + 1); }

  /* ---------- language ---------- */
  function pickInitialLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) > -1) return fromUrl;
    var saved = store("lang");
    if (LANGS.indexOf(saved) > -1) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) > -1 ? nav : "en";
  }

  function setMeta(sel, value) { var m = document.querySelector(sel); if (m) m.setAttribute("content", value); }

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
    // titles with an italic accent word: { a, em, b }
    document.querySelectorAll("[data-i18n-title]").forEach(function (node) {
      var v = get(t, node.getAttribute("data-i18n-title"));
      clear(node);
      if (v.a) node.appendChild(document.createTextNode(v.a + " "));
      node.appendChild(el("em", null, v.em));
      if (v.b) node.appendChild(document.createTextNode(" " + v.b));
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    $(".burger").setAttribute("aria-label", t.ui.menu);

    render(t);

    store("lang", lang);
    try {
      var url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) { /* file:// or sandboxed frame */ }
  }

  /* ---------- rendering ---------- */
  function render(t) {
    // hero lines: every 2nd line is outlined; a final "." becomes orange
    var h = $(".js-hero-lines"); clear(h);
    t.hero.lines.forEach(function (line, i) {
      var span = el("span", "line" + (i % 2 ? " line--alt" : ""));
      var inner = el("span", "line__in");
      var dot = line.slice(-1) === ".";
      inner.appendChild(document.createTextNode(dot ? line.slice(0, -1) : line));
      if (dot) inner.appendChild(el("span", "dot-o", "."));
      inner.style.animationDelay = (i * 90) + "ms";
      span.appendChild(inner);
      h.appendChild(span);
      h.appendChild(document.createTextNode(" "));
    });

    var stats = $(".js-stats"); clear(stats);
    t.hero.stats.forEach(function (s) {
      var d = el("div");
      d.appendChild(el("dt", null, s.n));
      d.appendChild(el("dd", null, s.l));
      stats.appendChild(d);
    });
    $(".js-badge").textContent = t.hero.badge;

    var mq = $(".js-marquee"); clear(mq);
    for (var k = 0; k < 2; k++) {
      t.marquee.forEach(function (m) {
        mq.appendChild(el("span", null, m));
        mq.appendChild(el("span", "star", "✶"));
      });
    }

    var pr = $(".js-projects"); clear(pr);
    [["outpeer", t.projects.outpeerTitle], ["games", t.projects.gamesTitle]].forEach(function (g) {
      var items = t.projects.items.filter(function (p) { return p.group === g[0]; });
      if (!items.length) return;
      pr.appendChild(el("h3", "proj-group", g[1]));
      var grid = el("div", "projects projects--" + g[0]);
      items.forEach(function (p, i) {
        var a = el("article", "proj reveal");
        var poster = hidden(el("div", "proj__poster proj__poster--" + g[0] + i));
        poster.appendChild(el("span", "proj__num", pad(i)));
        poster.appendChild(el("span", "proj__glyph", p.glyph || ""));
        poster.appendChild(el("span", "sticker", p.sticker));
        a.appendChild(poster);
        var body = el("div", "proj__body");
        body.appendChild(el("h4", "proj__title", p.title));   // R6: h2 section > h3 group > h4 project
        body.appendChild(el("p", null, p.text));
        var ul = el("ul", "tags");
        p.tags.forEach(function (tg) { ul.appendChild(el("li", null, tg)); });
        body.appendChild(ul);
        a.appendChild(body);
        grid.appendChild(a);
      });
      pr.appendChild(grid);
    });

    var jobs = $(".js-jobs"); clear(jobs);
    t.experience.jobs.forEach(function (j, i) {
      var li = el("li", "job reveal" + (j.current ? " job--now" : ""));
      li.appendChild(el("p", "job__when", j.when));
      var head = el("div", "job__head");
      var co = el("h3", "job__company", j.company);
      if (j.current) co.appendChild(el("span", "job__now", "● " + t.experience.now));   // R3: text from content.js
      head.appendChild(co);
      head.appendChild(el("p", "job__role", j.role));
      li.appendChild(head);
      var body = el("div", "job__body");
      body.appendChild(el("p", null, j.text));
      if (j.current) body.appendChild(shiftCycle(t.experience));
      li.appendChild(body);
      jobs.appendChild(li);
    });

    var ach = $(".js-ach"); clear(ach);
    t.life.achievements.forEach(function (x, i) {
      var li = el("li", "ach__tile ach__tile--" + i + " reveal");
      var top = hidden(el("span", "ach__top"));
      top.appendChild(el("span", null, pad(i)));
      top.appendChild(el("span", "ach__arrow", "↗"));
      li.appendChild(top);
      li.appendChild(el("span", "ach__text", x));
      ach.appendChild(li);
    });

    var hb = $(".js-hobbies"); clear(hb);
    t.life.hobbies.forEach(function (x) { hb.appendChild(el("li", null, x)); });

    var st = $(".js-steps"); clear(st);
    t.plans.steps.forEach(function (s, i) {
      var li = el("li", "step reveal");
      li.appendChild(hidden(el("span", "step__n", pad(i))));
      var b = el("div");
      b.appendChild(el("p", "step__when", s.when));
      b.appendChild(el("h3", "step__title", s.title));
      b.appendChild(el("p", "step__text", s.text));
      li.appendChild(b);
      st.appendChild(li);
    });

    var links = $(".js-links"); clear(links);
    window.SITE_LINKS.forEach(function (l, i) {
      var li = el("li");
      var cls = "pill pill--big " + (i === 0 ? "pill--orange" : "pill--light");
      var node;
      if (l.url) {
        node = el("a", cls);
        node.href = l.url; node.rel = "noopener noreferrer"; node.target = "_blank";
      } else {
        node = el("span", cls + " pill--off");
      }
      node.appendChild(el("strong", null, l.label));
      node.appendChild(el("span", "pill__sub", l.handle));
      if (l.url) node.appendChild(hidden(el("span", null, "↗")));
      li.appendChild(node);
      links.appendChild(li);
    });

    observeReveals();
  }

  function shiftCycle(x) {
    var wrap = el("div", "cycle-wrap");
    var id = "cycle-label";
    var lab = el("p", "cycle__label", x.cycleLabel); lab.id = id;
    var ol = el("ol", "cycle"); ol.setAttribute("aria-labelledby", id);
    [["cycle__day", x.dayHours, x.day], ["cycle__night", x.nightHours, x.night], ["cycle__off", "zzz", x.off], ["cycle__off", "zzz", x.off]]
      .forEach(function (c) {
        var li = el("li", c[0]);
        li.appendChild(el("b", null, c[1]));
        li.appendChild(el("span", null, c[2]));
        ol.appendChild(li);
      });
    wrap.appendChild(lab); wrap.appendChild(ol);
    return wrap;
  }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var n = $(".toast");
    n.textContent = msg;
    n.classList.add("toast--on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { n.classList.remove("toast--on"); n.textContent = ""; }, 3800);   // R7
  }

  /* ---------- reveal on scroll ---------- */
  var io = ("IntersectionObserver" in window && !reduceMotion)
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("reveal--in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.1 })
    : null;
  function observeReveals() {
    document.querySelectorAll(".reveal:not(.reveal--in)").forEach(function (n) {
      if (io) io.observe(n); else n.classList.add("reveal--in");
    });
  }

  /* ---------- init ---------- */
  function init() {
    if (window.SITE_PORTRAIT) {
      var img = el("img", "portrait");
      img.src = window.SITE_PORTRAIT;
      img.alt = "";
      $(".hero__art").insertBefore(img, $(".badge-rot"));
      document.body.classList.add("has-portrait");
    }

    setLang(pickInitialLang());

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        // keep the reader on the same section: texts differ in length between languages
        var anchor = null, offset = 0;
        document.querySelectorAll("main > section[id]").forEach(function (sec) {
          var top = sec.getBoundingClientRect().top;
          if (top <= 120) { anchor = sec; offset = top; }
        });
        setLang(b.getAttribute("data-lang"));
        if (anchor) window.scrollTo(0, anchor.getBoundingClientRect().top + window.scrollY - offset);
      });
    });

    // mobile menu
    var burger = $(".burger");
    var nav = document.getElementById("site-nav");
    function closeMenu() { burger.setAttribute("aria-expanded", "false"); nav.classList.remove("nav--open"); }
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") !== "true";
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("nav--open", open);
      if (open) nav.querySelector("a").focus();   // R2: keyboard users land in the opened menu
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("nav--open")) { closeMenu(); burger.focus(); }
    });

    // header gets a border once the page is scrolled
    var top = $(".top");
    function onScroll() { top.classList.toggle("top--scrolled", window.scrollY > 8); }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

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

    console.log("%c👀 Hi, fellow hacker.", "font-size:16px;font-weight:bold;color:#ff4d00");
    console.log("Scope: this site only. Found a bug? Open an issue on GitHub (@Xomychidze). Bounty: coffee.");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
