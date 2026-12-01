var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement, render } from "lit";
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
function flag(value) {
  const raw = unwrapValue(value);
  if (raw === !0 || raw === 1) return !0;
  if (typeof raw == "string") {
    const text = raw.trim().toLowerCase();
    return text === "true" || text === "1" || text === "on" || text === "yes";
  }
  return !1;
}
__name(flag, "flag");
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
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `
.ms-slip-host.ms-host { height: 0; min-height: 0; overflow: visible; background: transparent; container-type: normal; }
.ms-slip-layer { height: 0; overflow: visible; }
.ms-slip-hint { margin: 12px; }
.ms-slip-tab { position: fixed; z-index: 70; top: 42%; inset-inline-start: 0; min-height: 8.5rem; padding: 16px 10px; border: 2px solid var(--ink, #151515); border-radius: 0; background: var(--color-primary, #151515); color: var(--color-primary-reverse, #f3f1ec); font-family: var(--font-main, inherit); font-weight: 700; letter-spacing: .14em; cursor: pointer; box-shadow: 6px 6px 0 var(--ink, #151515); }
[dir="rtl"] .ms-slip-tab { box-shadow: -6px 6px 0 var(--ink, #151515); }
.ms-slip-tab span { writing-mode: vertical-rl; }
.ms-slip-back { position: fixed; z-index: 120; inset: 0; display: grid; place-items: center; padding: 28px 18px; background: rgb(21 21 21 / 46%); }
.ms-slip-board { width: min(440px, 100%); max-height: min(720px, 92vh); overflow: auto; display: grid; align-content: start; gap: 12px; padding: 14px; border: 2px solid var(--ink, #151515); background: var(--card, #fff); color: var(--ink, #151515); font-family: var(--font-main, inherit); box-shadow: 12px 12px 0 var(--ink, #151515); }
[dir="rtl"] .ms-slip-board { box-shadow: -12px 12px 0 var(--ink, #151515); }
.ms-slip-board button, .ms-slip-board a { font: inherit; }
.ms-slip-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 40px; }
.ms-slip-x { width: 40px; height: 40px; padding: 0; border: 2px solid var(--ink, #151515); border-radius: 0; background: var(--card, #fff); color: inherit; cursor: pointer; font-size: 1.35rem; line-height: 1; }
.ms-slip-kicker { margin: 0; font-size: .78rem; letter-spacing: .08em; color: var(--muted, #666); }
.ms-slip-shot { margin: 0; border: 2px solid var(--ink, #151515); background: var(--soft, #e7e3db); }
.ms-slip-shot img { width: 100%; height: 220px; object-fit: cover; display: block; }
.ms-slip-board h2 { margin: 0; font-family: var(--display, var(--font-main, inherit)); font-size: clamp(1.55rem, 3vw, 2rem); line-height: 1.2; font-weight: 700; letter-spacing: -.02em; text-wrap: balance; }
.ms-slip-size { margin: 0; color: var(--muted, #666); font-size: .88rem; }
.ms-slip-text { margin: 0; color: var(--ink-soft, #333); }
.ms-slip-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 2px; padding-top: 12px; border-top: 2px solid var(--ink, #151515); }
.ms-slip-price { margin: 0; display: flex; gap: 10px; align-items: baseline; }
.ms-slip-price b { font-size: 1.45rem; }
.ms-slip-price s { color: var(--muted, #777); }
.ms-slip-board .ms-btn { width: auto; border-radius: 0; box-shadow: none; }
html.ms-slip-lock { overflow: hidden; }
html.ms-slip-lock .ms-slip-tab, html.ms-slip-lock .ms-dock { visibility: hidden; }
@media (prefers-reduced-motion: reduce) {
  .ms-slip-back, .ms-slip-board { animation: none; }
}
`, shutKey = "ms-room-slip-shut", _RoomSlip = class _RoomSlip extends LitElement {
  constructor() {
    super(...arguments), this.open = !1, this.stop = () => {
    }, this.layerEl = null, this.wait = 0, this.started = !1, this.onKey = (e) => {
      e.key === "Escape" && this.shut();
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.classList.add("ms-slip-host"), this.stop = mount(this, "ms-room-slip", css), this.kick();
  }
  disconnectedCallback() {
    this.stop(), this.layerEl && (render(nothing, this.layerEl), this.layerEl.remove(), this.layerEl = null), window.clearTimeout(this.wait), window.removeEventListener("keydown", this.onKey), document.documentElement.classList.remove("ms-slip-lock"), super.disconnectedCallback();
  }
  kick() {
    this.started || !Object.keys(getConfig(this.config)).length || (this.started = !0, this.arm());
  }
  editing() {
    return document.documentElement.dataset.lpEditing !== "0";
  }
  remembered() {
    try {
      return sessionStorage.getItem(shutKey) === "1";
    } catch {
      return !1;
    }
  }
  arm() {
    const cfg = getConfig(this.config);
    if (flag(cfg.show)) {
      if (this.editing()) {
        this.open = !0;
        return;
      }
      flag(cfg.once) && this.remembered() || (this.wait = window.setTimeout(() => {
        this.open = !0;
      }, Math.max(0, numOf(cfg.delay, 5)) * 1e3));
    }
  }
  shut() {
    if (this.open = !1, !this.editing())
      try {
        sessionStorage.setItem(shutKey, "1");
      } catch {
      }
  }
  updated(changed) {
    changed.has("config") && this.kick();
    const live = this.open && flag(getConfig(this.config).show);
    document.documentElement.classList.toggle("ms-slip-lock", live), live ? window.addEventListener("keydown", this.onKey) : window.removeEventListener("keydown", this.onKey), this.paint();
  }
  ensureLayer() {
    var _a;
    if ((_a = this.layerEl) != null && _a.isConnected) return this.layerEl;
    const el = document.createElement("div");
    return el.className = "ms-slip-layer", document.body.appendChild(el), this.layerEl = el, el;
  }
  paint() {
    render(this.overlay(), this.ensureLayer());
  }
  render() {
    const cfg = getConfig(this.config), title = localizedString(cfg.title), text = localizedString(cfg.text), image = String(cfg.image || "").trim(), filled = !!(title || text || image || localizedString(cfg.price));
    return flag(cfg.show), html`${filled ? nothing : html`<p class="ms-hint ms-slip-hint">${t({ ar: "أضف نص بطاقة العرض من الإعدادات", en: "Add the offer card text in the settings" })}</p>`}`;
  }
  overlay() {
    const cfg = getConfig(this.config), title = localizedString(cfg.title), text = localizedString(cfg.text), image = String(cfg.image || "").trim(), filled = !!(title || text || image || localizedString(cfg.price)), show = flag(cfg.show), tab = localizedString(cfg.tab) || t({ ar: "عرض", en: "Offer" });
    return !show || !filled ? nothing : html`
      <button type="button" class="ms-slip-tab" @click=${() => {
      this.open = !0;
    }}><span>${tab}</span></button>
      ${this.open ? html`
        <div class="ms-slip-back" @click=${() => this.shut()}>
          <aside class=${`ms-root ms-slip-board ${schemeOf(cfg)}`} role="dialog" aria-modal="true" aria-label=${title || t({ ar: "عرض", en: "Offer" })} @click=${(e) => e.stopPropagation()}>
            <div class="ms-slip-top">
              ${localizedString(cfg.kicker) ? html`<p class="ms-slip-kicker">${localizedString(cfg.kicker)}</p>` : html`<span></span>`}
              <button type="button" class="ms-slip-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => this.shut()}>×</button>
            </div>
            ${image ? html`<figure class="ms-slip-shot"><img src=${image} alt=${title} /></figure>` : nothing}
            ${title ? html`<h2>${title}</h2>` : nothing}
            ${localizedString(cfg.size) ? html`<p class="ms-slip-size">${localizedString(cfg.size)}</p>` : nothing}
            ${text ? html`<p class="ms-slip-text">${text}</p>` : nothing}
            <div class="ms-slip-foot">
              ${localizedString(cfg.price) || localizedString(cfg.old_price) ? html`<p class="ms-slip-price">${localizedString(cfg.price) ? html`<b>${localizedString(cfg.price)}</b>` : nothing}${localizedString(cfg.old_price) ? html`<s>${localizedString(cfg.old_price)}</s>` : nothing}</p>` : html`<span></span>`}
              <div @click=${(e) => {
      e.target.closest(".ms-btn") && this.shut();
    }}>${renderCta(cfg.button, String(cfg.url || ""))}</div>
            </div>
          </aside>
        </div>
      ` : nothing}
    `;
  }
};
__name(_RoomSlip, "RoomSlip");
let RoomSlip = _RoomSlip;
__decorateClass([
  property({ type: Object })
], RoomSlip.prototype, "config");
__decorateClass([
  state()
], RoomSlip.prototype, "open");
typeof RoomSlip < "u" && RoomSlip.registerSallaComponent("salla-room-slip");
export {
  RoomSlip as default
};
