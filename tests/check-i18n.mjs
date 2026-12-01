// Checks that kk, ru and en have exactly the same keys and no empty strings.
// Usage: node tests/check-i18n.mjs
import fs from "node:fs";
import vm from "node:vm";
const src = fs.readFileSync(new URL("../site/assets/js/content.js", import.meta.url), "utf8");
const ctx = { window: {} }; vm.runInNewContext(src, ctx);
const C = ctx.window.SITE_CONTENT;
const shape = (o, p = "") => typeof o !== "object" || o === null ? [p]
  : Array.isArray(o) ? [p + `[${o.length}]`, ...o.flatMap((v, i) => shape(v, `${p}[${i}]`))]
  : Object.keys(o).sort().flatMap(k => shape(o[k], p ? `${p}.${k}` : k));
const base = shape(C.en); let ok = true;
for (const l of ["kk", "ru"]) {
  const s = shape(C[l]);
  const miss = base.filter(k => !s.includes(k)), extra = s.filter(k => !base.includes(k));
  if (miss.length || extra.length) { ok = false; console.log(l, "missing:", miss, "extra:", extra); }
}
const empties = []; const walk = (o, p) => typeof o === "string" ? (!o.trim() && !p.endsWith(".b") && empties.push(p)) : o && Object.entries(o).forEach(([k, v]) => walk(v, p + "." + k));
for (const l of ["kk", "ru", "en"]) walk(C[l], l);
const todos = JSON.stringify(C).match(/TODO[^"]*/g) || [];
if (empties.length) { ok = false; console.log("empty:", empties); }
if (todos.length) console.log("WARN placeholders left:", todos);
// every data-i18n / data-i18n-title key used in index.html must exist in every language
const html = fs.readFileSync(new URL("../site/index.html", import.meta.url), "utf8");
const used = [...html.matchAll(/data-i18n(?:-title)?="([^"]+)"/g)].map(m => m[1]);
for (const l of ["kk", "ru", "en"]) {
  const miss = used.filter(k => k.split(".").reduce((o, p) => (o == null ? undefined : o[p]), C[l]) === undefined);
  if (miss.length) { ok = false; console.log(l, "keys used in index.html but missing:", miss); }
}
console.log(ok ? `i18n OK: same keys in kk/ru/en; all ${used.length} keys used in index.html exist` : "i18n FAILED"); process.exit(ok ? 0 : 1);
