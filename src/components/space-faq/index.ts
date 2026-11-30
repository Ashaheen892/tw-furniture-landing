import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, rows } from "../../utils/ui.js";

const css = `
.ms-sq { display: grid; border-top: 1px solid var(--ink); }
@container (min-width: 820px) { .ms-sq { grid-template-columns: 1fr 1fr; column-gap: 48px; } }
.ms-sq-item { display: grid; grid-template-columns: auto 1fr; gap: 6px 18px; padding: 22px 0; border-bottom: 1px solid var(--line); }
.ms-sq-item span { grid-row: span 2; font-size: .74rem; font-weight: 700; color: var(--accent); letter-spacing: .1em; padding-top: 4px; }
.ms-sq-item h3 { font-size: 1.05rem; }
.ms-sq-item p { color: var(--muted); font-size: .92rem; }
`;

export default class SpaceFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-space-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg, "is-start")}
        ${items.length ? html`<div class="ms-sq">${items.map((row, at) => html`<article class="ms-sq-item ms-rev" style=${`--i:${at % 4}`}><span>${localDigits(String(at + 1).padStart(2, "0"))}</span><h3>${row.q}</h3><p>${row.a}</p></article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
