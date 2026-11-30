import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, linkHref, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { localDigits, numOf, rows } from "../../utils/ui.js";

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
`;

export default class RoomHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private open = -1;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-room-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const spots = rows<Record<string, any>>(cfg, "spots")
      .map((row) => ({ name: localizedString(row.name), price: localizedString(row.price), tag: localizedString(row.tag), x: Math.min(96, Math.max(4, numOf(row.x, 50))), y: Math.min(92, Math.max(6, numOf(row.y, 50))), url: linkHref(row.url) }))
      .filter((row) => row.name);
    const image = String(cfg.image || "").trim();
    return html`<section id="hero" class=${`ms-root ms-rh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-rh-stage">
        ${image ? html`<img src=${image} alt=${localizedString(cfg.image_alt) || localizedString(cfg.title)} />` : html`<span class="ms-ph"></span>`}
        ${spots.map((spot, at) => html`
          <button type="button" class="ms-rh-dot" style=${`inset-inline-start:${spot.x}%;top:${spot.y}%`} aria-expanded=${this.open === at ? "true" : "false"} aria-label=${spot.name} @click=${() => { this.open = this.open === at ? -1 : at; }}>+</button>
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
}
