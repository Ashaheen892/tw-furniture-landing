import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, linkHref, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.ms-mm { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); border-top: 1px solid var(--line); border-inline-start: 1px solid var(--line); }
.ms-mm-item { display: grid; grid-template-rows: 1fr auto; min-height: 200px; border-inline-end: 1px solid var(--line); border-bottom: 1px solid var(--line); transition: background .3s; }
.ms-mm-item:hover { background: var(--card); }
.ms-mm-item figure { display: grid; place-items: center; padding: 20px; }
.ms-mm-item img { max-height: 90px; width: 100%; object-fit: cover; aspect-ratio: 16/9; filter: grayscale(1); transition: filter .4s; }
.ms-mm-item:hover img { filter: none; }
.ms-mm-item figure span { font-family: var(--display); font-size: 2.4rem; font-weight: 700; color: var(--soft-2); }
.ms-mm-item div { display: flex; justify-content: space-between; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--line); font-size: .84rem; }
.ms-mm-item small { color: var(--muted); }
`;

export default class MaterialMarks extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-material-marks", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 2)}</span>`}</figure><div><b>${row.name}</b>${row.note ? html`<small>${row.note}</small>` : nothing}</div>`;
    return html`<section id="brands" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg, "is-start")}
        ${items.length ? html`<div class="ms-mm">${items.map((row, at) => row.url
          ? html`<a class="ms-mm-item ms-rev" style=${`--i:${at % 5}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="ms-mm-item ms-rev" style=${`--i:${at % 5}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
