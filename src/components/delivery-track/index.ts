import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, rows } from "../../utils/ui.js";

const css = `
.ms-dt { display: grid; border-top: 1px solid var(--ink); }
@container (min-width: 820px) { .ms-dt { grid-template-columns: repeat(var(--n), 1fr); } }
.ms-dt-step { position: relative; display: grid; align-content: start; gap: 10px; padding: 26px 22px 30px; border-bottom: 1px solid var(--line); }
@container (min-width: 820px) { .ms-dt-step { border-bottom: 0; border-inline-end: 1px solid var(--line); } .ms-dt-step:last-child { border-inline-end: 0; } }
.ms-dt-step::before { content: ""; position: absolute; top: -1px; inset-inline-start: 0; width: 0; height: 3px; background: var(--accent); transition: width 1s; }
.ms-dt-step.in::before { width: 100%; }
.ms-dt-num { font-family: var(--display); font-size: 3.2rem; font-weight: 700; line-height: 1; letter-spacing: -.04em; color: var(--soft-2); }
.ms-dt-day { width: fit-content; padding: 4px 10px; background: var(--ink); color: var(--page); font-size: .7rem; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; }
.ms-dt-step h3 { font-size: 1.15rem; }
.ms-dt-step p { color: var(--muted); font-size: .9rem; }
`;

export default class DeliveryTrack extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-delivery-track", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const steps = rows<Record<string, any>>(cfg, "steps")
      .map((row) => ({ title: localizedString(row.title), day: localizedString(row.day), text: localizedString(row.text) }))
      .filter((row) => row.title);
    return html`<section id="delivery" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg, "is-start")}
        ${steps.length ? html`<ol class="ms-dt" style=${`--n:${steps.length}`}>${steps.map((row, at) => html`<li class="ms-dt-step ms-rev" style=${`--i:${at}`}>
          <span class="ms-dt-num" aria-hidden="true">${localDigits(String(at + 1).padStart(2, "0"))}</span>
          ${row.day ? html`<span class="ms-dt-day">${row.day}</span>` : nothing}
          <h3>${row.title}</h3>
          ${row.text ? html`<p>${row.text}</p>` : nothing}
        </li>`)}</ol>` : emptyCopy()}
      </div>
    </section>`;
  }
}
