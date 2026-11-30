import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, linkHref, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, rows } from "../../utils/ui.js";

const css = `
.ms-sp2 { display: grid; gap: clamp(24px, 4vw, 60px); }
@container (min-width: 900px) { .ms-sp2 { grid-template-columns: .7fr 1.3fr; align-items: start; } }
.ms-sp2-copy p { color: var(--muted); margin-top: 10px; }
.ms-sp2-rows { border-top: 1px solid var(--ink); }
.ms-sp2-row { display: grid; grid-template-columns: 3rem 1fr auto; align-items: center; gap: 14px; min-height: 72px; padding: 10px 0; border-bottom: 1px solid var(--line); transition: padding .3s, background .3s; }
.ms-sp2-row:hover { background: var(--card); padding-inline: 12px; }
.ms-sp2-row span { font-size: .72rem; font-weight: 700; color: var(--accent); }
.ms-sp2-row b { font-size: 1.15rem; display: flex; align-items: center; gap: 12px; }
.ms-sp2-row img { height: 36px; width: auto; max-width: 120px; object-fit: contain; }
.ms-sp2-row small { color: var(--muted); font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; }
`;

export default class StudioPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-studio-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name);
    const inner = (row: (typeof items)[number], at: number) => html`<span>${String(at + 1).padStart(2, "0")}</span><b>${row.logo ? html`<img src=${row.logo} alt="" loading="lazy" />` : nothing}${row.name}</b>${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap ms-sp2">
        <div class="ms-sp2-copy ms-rev">
          ${localizedString(cfg.kicker) ? html`<p class="ms-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="ms-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="ms-sp2-rows ms-rev" style="--i:1">${items.map((row, at) => row.url ? html`<a class="ms-sp2-row" href=${row.url}>${inner(row, at)}</a>` : html`<div class="ms-sp2-row">${inner(row, at)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
