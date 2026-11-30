var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "ms-dark" : scheme === "light" ? "ms-light" : "ms-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Readex+Pro:wght@300;400;600;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("ms-kit-font", on), document.getElementById("ms-fonts")) return;
  const link = document.createElement("link");
  link.id = "ms-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("ms-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--ms-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".ms-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".ms-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#151515; --ink-soft:#333; --muted:#77736d; --line:#dcd8d0; --page:#f3f1ec; --card:#ffffff; --soft:#e7e3db; --soft-2:#d6d0c4; --accent:#b4562f; --accent-2:#2f4f46; --grid:rgba(21,21,21,.06);", DARK = "--ink:#f1efea; --ink-soft:#d6d3cc; --muted:#a29d94; --line:rgba(241,239,234,.14); --page:#111111; --card:#1a1a1a; --soft:#232323; --soft-2:#2e2e2e; --accent:#e07a4f; --accent-2:#8fb3a6; --grid:rgba(241,239,234,.05);", baseCss = `
html[data-lp-editing="0"] .ms-empty, html[data-lp-editing="0"] .ms-hint { display: none !important; }
.ms-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.ms-host) { background: #f3f1ec; }
html.ms-mode-light { ${LIGHT} }
html.ms-mode-dark { ${DARK} }
html.ms-mode-dark body:has(.ms-host) { background: #111111; }
.component-card:has(> .ms-host:not(:empty)) { min-height: 0; }
.ms-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--ms-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.ms-kit-font .ms-root { --display:'Readex Pro', sans-serif; --sans:'Readex Pro', system-ui, sans-serif; font-family: var(--sans); }
.ms-root.ms-light { ${LIGHT} }
.ms-root.ms-dark, html.ms-mode-dark .ms-root.ms-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.ms-mode-light) body:has(.ms-host) { background: #111111; }
  html:not(.ms-mode-light) .ms-root.ms-auto { ${DARK} }
}
.ms-root *, .ms-root *::before, .ms-root *::after { box-sizing: border-box; }
.ms-root img { max-width: 100%; display: block; }
.ms-root a { color: inherit; text-decoration: none; }
.ms-root h1, .ms-root h2, .ms-root h3, .ms-root h4, .ms-root p, .ms-root ul, .ms-root ol, .ms-root figure { margin: 0; }
.ms-root ul, .ms-root ol { padding: 0; list-style: none; }
.ms-root button, .ms-root a, .ms-root input, .ms-root select { font: inherit; }
.ms-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.ms-sec { padding-block: clamp(56px, 8vw, 112px); }
.ms-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.ms-head.is-start { margin-inline: 0; text-align: start; }
.ms-lead { color: var(--muted); margin-top: 10px; }
.ms-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.ms-root a.ms-btn, .ms-root button.ms-btn { color: var(--color-primary-reverse, #fff); }
.ms-root a.ms-btn.ghost, .ms-root button.ms-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.ms-root a.ms-btn.ghost:hover, .ms-root button.ms-btn.ghost:hover { border-color: var(--ink); }
.ms-root a.ms-btn.light, .ms-root button.ms-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.ms-btn:focus-visible, .ms-root a:focus-visible, .ms-root button:focus-visible, .ms-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.ms-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.ms-rev.in { opacity: 1; transform: none; }
.ms-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.ms-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.ms-hint { font-size: .72rem; color: var(--muted); }
.ms-kicker { display: flex; align-items: center; gap: 14px; margin: 0 0 14px; font-size: .72rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--muted); }
.ms-kicker::before { content: ""; width: 42px; height: 2px; background: var(--accent); }
.ms-head:not(.is-start) .ms-kicker { justify-content: center; }
.ms-h2 { font-family: var(--display); font-weight: 700; font-size: clamp(2rem, 4.6vw, 3.6rem); line-height: 1.08; letter-spacing: -.02em; }
.ms-btn { border-radius: 0; padding-inline: 30px; }
.ms-btn::after { content: "←"; transition: transform .3s; }
html[dir="ltr"] .ms-btn::after { content: "→"; }
.ms-btn:hover::after { transform: translateX(-4px); }
.ms-btn:hover { background: var(--ink); border-color: var(--ink); }
.ms-root a.ms-btn:hover, .ms-root button.ms-btn:hover { color: var(--page); }
.ms-grid-bg { background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px); background-size: 64px 64px; }
.ms-ph { background: repeating-linear-gradient(45deg, var(--soft), var(--soft) 12px, var(--soft-2) 12px, var(--soft-2) 13px); }
@media (prefers-reduced-motion: reduce) {
  .ms-rev { opacity: 1; transform: none; transition: none; }
  .ms-root *, .ms-root *::before, .ms-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function mount(host, id, css2) {
  host.classList.add("ms-host"), injectFonts(), injectStyles("ms-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function emptyCopy() {
  return html`<p class="ms-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function linesOf(value) {
  return localizedString(value).split(`
`).map((line) => line.trim()).filter(Boolean);
}
__name(linesOf, "linesOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="ms-head ${extra}">
    ${kicker ? html`<p class="ms-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="ms-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="ms-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `
.ms-sb { display: grid; gap: 0; border: 1px solid var(--ink); }
@container (min-width: 900px) { .ms-sb { grid-template-columns: 1.3fr .7fr; } }
.ms-sb-photo { position: relative; aspect-ratio: 4/3; background: var(--soft); overflow: hidden; }
.ms-sb-photo img, .ms-sb-photo .ms-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ms-sb-photo figcaption { position: absolute; inset-inline-start: 0; bottom: 0; padding: 10px 16px; background: var(--page); font-size: .74rem; letter-spacing: .16em; text-transform: uppercase; }
.ms-sb-side { display: grid; align-content: start; gap: 18px; padding: clamp(20px, 3vw, 34px); background: var(--card); border-top: 1px solid var(--ink); }
@container (min-width: 900px) { .ms-sb-side { border-top: 0; border-inline-start: 1px solid var(--ink); } }
.ms-sb-side h3 { font-size: 1.5rem; letter-spacing: -.01em; }
.ms-sb-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 8px; }
.ms-sb-grid button { display: grid; gap: 6px; padding: 0; border: 0; background: none; color: var(--ink); cursor: pointer; font-size: .72rem; text-align: start; }
.ms-sb-grid i { display: block; aspect-ratio: 1; background: var(--c); outline: 1px solid var(--line); outline-offset: -1px; transition: .25s; }
.ms-sb-grid button[aria-pressed="true"] i { outline: 3px solid var(--ink); outline-offset: 3px; }
.ms-sb-facts { display: grid; border-top: 1px solid var(--line); }
.ms-sb-facts li { display: flex; justify-content: space-between; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--line); font-size: .88rem; }
.ms-sb-facts li span:first-child { color: var(--muted); }
`, _SwatchBoard = class _SwatchBoard extends LitElement {
  constructor() {
    super(...arguments), this.pick = 0, this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "ms-swatch-board", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), color: String(row.color || "#cccccc"), image: String(row.image || "").trim(), facts: linesOf(row.facts) })).filter((row) => row.name), item = items[Math.min(this.pick, Math.max(0, items.length - 1))], fallback = String(cfg.image || "").trim(), photo = (item == null ? void 0 : item.image) || fallback;
    return html`<section id="fabrics" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg, "is-start")}
        ${item ? html`<div class="ms-sb ms-rev">
          <figure class="ms-sb-photo">${photo ? html`<img src=${photo} alt=${item.name} loading="lazy" />` : html`<span class="ms-ph"></span>`}<figcaption>${item.name}</figcaption></figure>
          <div class="ms-sb-side">
            <h3>${item.name}</h3>
            <div class="ms-sb-grid">${items.map((row, at) => html`<button type="button" aria-pressed=${row === item ? "true" : "false"} @click=${() => {
      this.pick = at;
    }}><i style=${`--c:${row.color}`}></i>${row.name}</button>`)}</div>
            ${item.facts.length ? html`<ul class="ms-sb-facts">${item.facts.map((line) => {
      const [k, ...v] = line.split(":");
      return html`<li><span>${k}</span>${v.length ? html`<span>${localDigits(v.join(":").trim())}</span>` : nothing}</li>`;
    })}</ul>` : nothing}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_SwatchBoard, "SwatchBoard");
let SwatchBoard = _SwatchBoard;
__decorateClass([
  property({ type: Object })
], SwatchBoard.prototype, "config");
__decorateClass([
  state()
], SwatchBoard.prototype, "pick");
typeof SwatchBoard < "u" && SwatchBoard.registerSallaComponent("salla-swatch-board");
export {
  SwatchBoard as default
};
