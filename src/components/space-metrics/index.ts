import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { flag, getConfig, localizedString } from "../../utils/config.js";
import { countUp } from "../../utils/count.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.ms-sm { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); border-top: 1px solid var(--ink); border-bottom: 1px solid var(--ink); }
.ms-sm-item { display: grid; gap: 30px; padding: 26px 20px 22px; border-inline-end: 1px solid var(--line); }
.ms-sm-item:last-child { border-inline-end: 0; }
.ms-sm-item small { font-size: .7rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--muted); }
.ms-sm-item b { font-family: var(--display); font-size: clamp(2.6rem, 5vw, 4rem); font-weight: 700; line-height: .9; letter-spacing: -.04em; }
.ms-sm-item span { color: var(--ink-soft); font-size: .9rem; }
`;

export default class SpaceMetrics extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-space-metrics", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".ms-sm-item b");
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg, "is-start")}
        ${items.length ? html`<div class="ms-sm">${items.map((row, at) => html`<article class="ms-sm-item ms-rev" style=${`--i:${at}`}><small>${String(at + 1).padStart(2, "0")}</small><b .textContent=${row.value}></b><span>${row.label}</span></article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
