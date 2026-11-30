import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, linesOf, localDigits, rows } from "../../utils/ui.js";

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
`;

export default class SwatchBoard extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private pick = 0;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-swatch-board", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), color: String(row.color || "#cccccc"), image: String(row.image || "").trim(), facts: linesOf(row.facts) }))
      .filter((row) => row.name);
    const item = items[Math.min(this.pick, Math.max(0, items.length - 1))];
    const fallback = String(cfg.image || "").trim();
    const photo = item?.image || fallback;
    return html`<section id="fabrics" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg, "is-start")}
        ${item ? html`<div class="ms-sb ms-rev">
          <figure class="ms-sb-photo">${photo ? html`<img src=${photo} alt=${item.name} loading="lazy" />` : html`<span class="ms-ph"></span>`}<figcaption>${item.name}</figcaption></figure>
          <div class="ms-sb-side">
            <h3>${item.name}</h3>
            <div class="ms-sb-grid">${items.map((row, at) => html`<button type="button" aria-pressed=${row === item ? "true" : "false"} @click=${() => { this.pick = at; }}><i style=${`--c:${row.color}`}></i>${row.name}</button>`)}</div>
            ${item.facts.length ? html`<ul class="ms-sb-facts">${item.facts.map((line) => { const [k, ...v] = line.split(":"); return html`<li><span>${k}</span>${v.length ? html`<span>${localDigits(v.join(":").trim())}</span>` : nothing}</li>`; })}</ul>` : nothing}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
