import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, numOf, rows } from "../../utils/ui.js";

const css = `
.ms-hs { display: grid; gap: 1px; background: var(--ink); border: 1px solid var(--ink); }
@container (min-width: 760px) { .ms-hs { grid-template-columns: repeat(2, 1fr); } }
@container (min-width: 1100px) { .ms-hs { grid-template-columns: repeat(3, 1fr); } }
.ms-hs-card { display: grid; grid-template-rows: auto 1fr; background: var(--page); }
.ms-hs-card figure { aspect-ratio: 16/10; background: var(--soft); overflow: hidden; }
.ms-hs-card img, .ms-hs-card .ms-ph { width: 100%; height: 100%; object-fit: cover; }
.ms-hs-body { display: grid; align-content: start; gap: 12px; padding: 20px; }
.ms-hs-body blockquote { margin: 0; font-size: 1.02rem; }
.ms-hs-meta { display: flex; justify-content: space-between; gap: 10px; padding-top: 12px; border-top: 1px solid var(--line); font-size: .82rem; }
.ms-hs-meta span { color: var(--muted); }
.ms-hs-rate { font-weight: 700; color: var(--accent); letter-spacing: .06em; }
`;

export default class HomeStories extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-home-stories", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), city: localizedString(row.city), text: localizedString(row.text), image: String(row.image || "").trim(), stars: Math.min(5, Math.max(1, numOf(row.stars, 5))) }))
      .filter((row) => row.text);
    return html`<section id="reviews" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg, "is-start")}
        ${items.length ? html`<div class="ms-hs">${items.map((row, at) => html`<article class="ms-hs-card ms-rev" style=${`--i:${at % 3}`}>
          <figure>${row.image ? html`<img src=${row.image} alt="" loading="lazy" />` : html`<span class="ms-ph"></span>`}</figure>
          <div class="ms-hs-body">
            <span class="ms-hs-rate" aria-label=${`${row.stars}/5`}>${localDigits(row.stars)}.0 / ${localDigits(5)}</span>
            <blockquote>${row.text}</blockquote>
            <p class="ms-hs-meta"><b>${row.name}</b>${row.city ? html`<span>${row.city}</span>` : nothing}</p>
          </div>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
