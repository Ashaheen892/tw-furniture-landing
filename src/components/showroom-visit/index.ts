import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { contactActions } from "../../utils/contact.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";

const css = `
.ms-sv { display: grid; background: var(--ink); color: var(--page); }
@container (min-width: 900px) { .ms-sv { grid-template-columns: 1fr 1fr; } }
.ms-sv-copy { display: grid; align-content: center; gap: 12px; padding: clamp(26px, 5vw, 60px); }
.ms-sv-copy .ms-kicker { color: color-mix(in srgb, var(--page) 65%, transparent); }
.ms-sv-copy h2 { font-family: var(--display); font-size: clamp(2rem, 4.4vw, 3.4rem); font-weight: 700; line-height: 1; letter-spacing: -.03em; }
.ms-sv-copy p { color: color-mix(in srgb, var(--page) 75%, transparent); }
.ms-sv-hours { font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; color: var(--accent); }
.ms-sv-acts { display: grid; border-top: 1px solid color-mix(in srgb, var(--page) 20%, transparent); }
@container (min-width: 900px) { .ms-sv-acts { border-top: 0; border-inline-start: 1px solid color-mix(in srgb, var(--page) 20%, transparent); } }
.ms-sv-acts a { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 12px; padding: 24px clamp(20px, 4vw, 44px); border-bottom: 1px solid color-mix(in srgb, var(--page) 20%, transparent); transition: background .3s, color .3s; }
.ms-sv-acts a:last-child { border-bottom: 0; }
.ms-sv-acts a:hover { background: var(--accent); color: #fff; }
.ms-sv-acts small { display: block; font-size: .7rem; letter-spacing: .2em; text-transform: uppercase; opacity: .7; }
.ms-sv-acts b { font-size: 1.2rem; overflow-wrap: anywhere; }
.ms-sv-acts i { font-style: normal; font-size: 1.4rem; }
html[dir="rtl"] .ms-sv-acts i { transform: scaleX(-1); }
`;

export default class ShowroomVisit extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-showroom-visit", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        <div class="ms-sv ms-rev">
          <div class="ms-sv-copy">
            ${localizedString(cfg.kicker) ? html`<p class="ms-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2>${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="ms-sv-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="ms-sv-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><span><small>${item.kicker}</small><b>${item.value}</b></span><i aria-hidden="true">→</i></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
