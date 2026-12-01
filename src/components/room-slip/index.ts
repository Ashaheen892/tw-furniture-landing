import { html, LitElement, nothing, render } from "lit";
import { property, state } from "lit/decorators.js";
import { flag, getConfig, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { numOf } from "../../utils/ui.js";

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
`;

const shutKey = "ms-room-slip-shut";

export default class RoomSlip extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private open = false;
  private stop = () => {};
  private layerEl: HTMLElement | null = null;
  private wait = 0;
  private started = false;
  private onKey = (e: KeyboardEvent) => { if (e.key === "Escape") this.shut(); };

  protected createRenderRoot() { return this; }

  connectedCallback() {
    super.connectedCallback();
    this.classList.add("ms-slip-host");
    this.stop = mount(this, "ms-room-slip", css);
    this.kick();
  }

  disconnectedCallback() {
    this.stop();
    if (this.layerEl) { render(nothing, this.layerEl); this.layerEl.remove(); this.layerEl = null; }
    window.clearTimeout(this.wait);
    window.removeEventListener("keydown", this.onKey);
    document.documentElement.classList.remove("ms-slip-lock");
    super.disconnectedCallback();
  }

  private kick() {
    if (this.started || !Object.keys(getConfig(this.config)).length) return;
    this.started = true;
    this.arm();
  }

  private editing() { return document.documentElement.dataset.lpEditing !== "0"; }

  private remembered() {
    try { return sessionStorage.getItem(shutKey) === "1"; } catch { return false; }
  }

  private arm() {
    const cfg = getConfig(this.config);
    if (!flag(cfg.show)) return;
    if (this.editing()) { this.open = true; return; }
    if (flag(cfg.once) && this.remembered()) return;
    this.wait = window.setTimeout(() => { this.open = true; }, Math.max(0, numOf(cfg.delay, 5)) * 1000);
  }

  private shut() {
    this.open = false;
    if (!this.editing()) {
      try { sessionStorage.setItem(shutKey, "1"); } catch { /* private mode */ }
    }
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has("config")) this.kick();
    const live = this.open && flag(getConfig(this.config).show);
    document.documentElement.classList.toggle("ms-slip-lock", live);
    if (live) window.addEventListener("keydown", this.onKey);
    else window.removeEventListener("keydown", this.onKey);
    this.paint();
  }

  private ensureLayer() {
    if (this.layerEl?.isConnected) return this.layerEl;
    const el = document.createElement("div");
    el.className = "ms-slip-layer";
    document.body.appendChild(el);
    this.layerEl = el;
    return el;
  }

  private paint() { render(this.overlay(), this.ensureLayer()); }

  render() {
    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const text = localizedString(cfg.text);
    const image = String(cfg.image || "").trim();
    const filled = Boolean(title || text || image || localizedString(cfg.price));
    const show = flag(cfg.show);
    return html`${!filled ? html`<p class="ms-hint ms-slip-hint">${t({ ar: "أضف نص بطاقة العرض من الإعدادات", en: "Add the offer card text in the settings" })}</p>` : nothing}`;
  }

  private overlay() {
    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const text = localizedString(cfg.text);
    const image = String(cfg.image || "").trim();
    const filled = Boolean(title || text || image || localizedString(cfg.price));
    const show = flag(cfg.show);
    const tab = localizedString(cfg.tab) || t({ ar: "عرض", en: "Offer" });
    if (!show || !filled) return nothing;
    return html`
      <button type="button" class="ms-slip-tab" @click=${() => { this.open = true; }}><span>${tab}</span></button>
      ${this.open ? html`
        <div class="ms-slip-back" @click=${() => this.shut()}>
          <aside class=${`ms-root ms-slip-board ${schemeOf(cfg)}`} role="dialog" aria-modal="true" aria-label=${title || t({ ar: "عرض", en: "Offer" })} @click=${(e: Event) => e.stopPropagation()}>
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
              <div @click=${(e: Event) => { if ((e.target as HTMLElement).closest(".ms-btn")) this.shut(); }}>${renderCta(cfg.button, String(cfg.url || ""))}</div>
            </div>
          </aside>
        </div>
      ` : nothing}
    `;
  }
}
