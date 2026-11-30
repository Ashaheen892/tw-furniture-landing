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
function linkHref(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value.trim();
  if (Array.isArray(value)) return linkHref(value[0]);
  if (typeof value == "object") {
    const obj = value;
    if (obj.url) return linkHref(obj.url);
    if ("value" in obj) return linkHref(obj.value);
    if (obj.href) return linkHref(obj.href);
  }
  return "";
}
__name(linkHref, "linkHref");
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
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "ms-btn ghost" : tone === "light" ? "ms-btn light" : "ms-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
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
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `
.ms-rh { position: relative; }
.ms-rh-stage { position: relative; height: clamp(460px, 78vh, 820px); overflow: hidden; background: var(--soft); }
.ms-rh-stage > img, .ms-rh-stage > .ms-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ms-rh-dot { position: absolute; z-index: 2; translate: -50% -50%; width: 38px; height: 38px; border-radius: 50%; border: 0; background: #fff; color: #151515; font-size: 1.3rem; line-height: 1; cursor: pointer; box-shadow: 0 0 0 8px rgba(255,255,255,.35); transition: .3s; }
html[dir="rtl"] .ms-rh-dot { translate: 50% -50%; }
.ms-rh-dot[aria-expanded="true"] { background: var(--accent); color: #fff; rotate: 45deg; }
.ms-rh-tip { position: absolute; z-index: 3; width: 230px; padding: 14px 16px; background: var(--card); color: var(--ink); box-shadow: 0 20px 40px -20px rgba(0,0,0,.45); border-top: 3px solid var(--accent); }
.ms-rh-tip small { display: block; color: var(--muted); font-size: .7rem; letter-spacing: .14em; text-transform: uppercase; }
.ms-rh-tip b { display: block; margin: 2px 0 6px; }
.ms-rh-tip a { font-size: .8rem; font-weight: 600; color: var(--accent); }
.ms-rh-card { position: relative; z-index: 2; display: grid; gap: 14px; max-width: 560px; margin-top: -120px; margin-inline-start: var(--pad); padding: clamp(22px, 3.5vw, 40px); background: var(--page); border: 1px solid var(--ink); }
@container (max-width: 640px) { .ms-rh-card { margin-top: -60px; margin-inline: 12px; } }
.ms-rh-index { display: flex; justify-content: space-between; color: var(--muted); font-size: .72rem; letter-spacing: .2em; text-transform: uppercase; }
.ms-rh-card h1 { font-family: var(--display); font-weight: 700; font-size: clamp(2.2rem, 5vw, 3.8rem); line-height: 1.02; letter-spacing: -.03em; }
.ms-rh-card p { color: var(--muted); }
.ms-rh-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; }
.ms-rh-row b { font-size: 1.4rem; }
`, _RoomHero = class _RoomHero extends LitElement {
  constructor() {
    super(...arguments), this.open = -1, this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "ms-room-hero", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), spots = rows(cfg, "spots").map((row) => ({ name: localizedString(row.name), price: localizedString(row.price), tag: localizedString(row.tag), x: Math.min(96, Math.max(4, numOf(row.x, 50))), y: Math.min(92, Math.max(6, numOf(row.y, 50))), url: linkHref(row.url) })).filter((row) => row.name), image = String(cfg.image || "").trim();
    return html`<section id="hero" class=${`ms-root ms-rh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-rh-stage">
        ${image ? html`<img src=${image} alt=${localizedString(cfg.image_alt) || localizedString(cfg.title)} />` : html`<span class="ms-ph"></span>`}
        ${spots.map((spot, at) => html`
          <button type="button" class="ms-rh-dot" style=${`inset-inline-start:${spot.x}%;top:${spot.y}%`} aria-expanded=${this.open === at ? "true" : "false"} aria-label=${spot.name} @click=${() => {
      this.open = this.open === at ? -1 : at;
    }}>+</button>
          ${this.open === at ? html`<div class="ms-rh-tip" style=${`inset-inline-start:min(calc(${spot.x}% + 26px), calc(100% - 250px));top:calc(${spot.y}% + 26px)`} role="dialog" aria-label=${spot.name}>
            ${spot.tag ? html`<small>${spot.tag}</small>` : nothing}
            <b>${spot.name}</b>
            ${spot.price ? html`<span>${localDigits(spot.price)}</span>` : nothing}
            ${spot.url ? html`<p><a href=${spot.url}>${t({ ar: "التفاصيل", en: "Details" })}</a></p>` : nothing}
          </div>` : nothing}`)}
      </div>
      <div class="ms-rh-card ms-rev">
        <p class="ms-rh-index"><span>${localizedString(cfg.kicker)}</span><span>${localizedString(cfg.code)}</span></p>
        ${localizedString(cfg.title) ? html`<h1>${localizedString(cfg.title)}</h1>` : nothing}
        ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
        <div class="ms-rh-row">${renderCta(cfg.primary_label, String(cfg.primary_url || ""))}${localizedString(cfg.price) ? html`<b>${localDigits(localizedString(cfg.price))}</b>` : nothing}</div>
      </div>
    </section>`;
  }
};
__name(_RoomHero, "RoomHero");
let RoomHero = _RoomHero;
__decorateClass([
  property({ type: Object })
], RoomHero.prototype, "config");
__decorateClass([
  state()
], RoomHero.prototype, "open");
typeof RoomHero < "u" && RoomHero.registerSallaComponent("salla-room-hero");
export {
  RoomHero as default
};
