import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, localDigits, numOf } from "../../utils/ui.js";

const css = `
.ms-fc { display: grid; border: 1px solid var(--ink); }
@container (min-width: 900px) { .ms-fc { grid-template-columns: 1.2fr .8fr; } }
.ms-fc-draw { padding: clamp(20px, 3vw, 36px); border-bottom: 1px solid var(--ink); }
@container (min-width: 900px) { .ms-fc-draw { border-bottom: 0; border-inline-end: 1px solid var(--ink); } }
.ms-fc-draw svg { width: 100%; height: auto; display: block; color: var(--ink); }
.ms-fc-draw text { font-size: 13px; fill: var(--ink); font-family: inherit; }
.ms-fc-specs { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 18px; border-top: 1px solid var(--line); }
.ms-fc-specs div { padding: 12px 8px; border-inline-end: 1px solid var(--line); }
.ms-fc-specs div:last-child { border: 0; }
.ms-fc-specs small { display: block; color: var(--muted); font-size: .7rem; letter-spacing: .14em; text-transform: uppercase; }
.ms-fc-specs b { font-size: 1.2rem; }
.ms-fc-calc { display: grid; align-content: start; gap: 16px; padding: clamp(20px, 3vw, 36px); background: var(--card); }
.ms-fc-calc h3 { font-size: 1.15rem; }
.ms-fc-calc label { display: grid; gap: 6px; font-size: .84rem; font-weight: 600; }
.ms-fc-calc input { min-height: 48px; padding: 0 14px; border: 1px solid var(--ink); border-radius: 0; background: var(--page); color: var(--ink); font-size: 1rem; }
.ms-fc-out { display: grid; gap: 8px; }
.ms-fc-out p { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border: 1px solid var(--line); font-size: .9rem; }
.ms-fc-out p::before { content: ""; flex: none; width: 12px; height: 12px; background: var(--muted); }
.ms-fc-out p.ok::before { background: var(--accent-2); }
.ms-fc-out p.no { border-color: var(--accent); }
.ms-fc-out p.no::before { background: var(--accent); }
.ms-fc-note { color: var(--muted); font-size: .8rem; }
`;

export default class FitCheck extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private door = 0;
  @state() private wall = 0;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-fit-check", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const w = Math.max(1, numOf(cfg.width, 280));
    const d = Math.max(1, numOf(cfg.depth, 95));
    const h = Math.max(1, numOf(cfg.height, 82));
    const seat = Math.min(h, numOf(cfg.seat_height, 45));
    const unit = localizedString(cfg.unit) || t({ ar: "سم", en: "cm" });
    const sx = 520 / Math.max(w, 1);
    const fw = w * sx;
    const fh = h * sx;
    const fs = seat * sx;
    const thin = Math.min(d, h);
    const door = this.door;
    const wall = this.wall;
    const verdict = (ok: boolean, yes: string, no: string) => html`<p class=${ok ? "ok" : "no"}>${ok ? yes : no}</p>`;
    return html`<section id="fit" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg, "is-start")}
        <div class="ms-fc ms-rev">
          <div class="ms-fc-draw">
            <svg viewBox=${`0 0 600 ${Math.round(fh + 90)}`} role="img" aria-label=${t({ ar: "مخطط المقاسات", en: "Dimension drawing" })}>
              <g fill="none" stroke="currentColor" stroke-width="2">
                <rect x="40" y="30" width=${fw} height=${fh} />
                <line x1="40" y1=${30 + fh - fs} x2=${40 + fw} y2=${30 + fh - fs} stroke-dasharray="6 6" />
                <rect x="40" y="30" width=${fw * 0.08} height=${fh} />
                <rect x=${40 + fw * 0.92} y="30" width=${fw * 0.08} height=${fh} />
              </g>
              <g stroke="var(--accent)" stroke-width="1.5">
                <line x1="40" y1=${fh + 55} x2=${40 + fw} y2=${fh + 55} /><line x1="40" y1=${fh + 48} x2="40" y2=${fh + 62} /><line x1=${40 + fw} y1=${fh + 48} x2=${40 + fw} y2=${fh + 62} />
                <line x1="20" y1="30" x2="20" y2=${30 + fh} /><line x1="13" y1="30" x2="27" y2="30" /><line x1="13" y1=${30 + fh} x2="27" y2=${30 + fh} />
              </g>
              <text x=${40 + fw / 2} y=${fh + 80} text-anchor="middle">${localDigits(w)} ${unit}</text>
              <text x="12" y=${30 + fh / 2} text-anchor="middle" transform=${`rotate(-90 12 ${30 + fh / 2})`}>${localDigits(h)} ${unit}</text>
            </svg>
            <div class="ms-fc-specs">
              <div><small>${t({ ar: "العرض", en: "Width" })}</small><b>${localDigits(w)} ${unit}</b></div>
              <div><small>${t({ ar: "العمق", en: "Depth" })}</small><b>${localDigits(d)} ${unit}</b></div>
              <div><small>${t({ ar: "الارتفاع", en: "Height" })}</small><b>${localDigits(h)} ${unit}</b></div>
            </div>
          </div>
          <div class="ms-fc-calc">
            <h3>${localizedString(cfg.calc_title) || t({ ar: "هل تدخل بيتك؟", en: "Will it fit?" })}</h3>
            <label>${localizedString(cfg.door_label) || t({ ar: "عرض أضيق باب في الطريق", en: "Narrowest door on the way" })} (${unit})<input type="number" inputmode="numeric" min="0" .value=${door ? String(door) : ""} @input=${(e: Event) => { this.door = Number((e.target as HTMLInputElement).value) || 0; }} /></label>
            <label>${localizedString(cfg.wall_label) || t({ ar: "طول الجدار المخصص", en: "Wall length available" })} (${unit})<input type="number" inputmode="numeric" min="0" .value=${wall ? String(wall) : ""} @input=${(e: Event) => { this.wall = Number((e.target as HTMLInputElement).value) || 0; }} /></label>
            <div class="ms-fc-out" aria-live="polite">
              ${door ? verdict(door >= thin + 2, t({ ar: "تمرّ من الباب بسهولة", en: "It passes the door" }), t({ ar: "أضيق من القطعة؛ نوصلها مفككة", en: "Too narrow; we deliver it unassembled" })) : nothing}
              ${wall ? verdict(wall >= w + 10, t({ ar: "تناسب الجدار مع مسافة جانبية", en: "Fits the wall with side space" }), t({ ar: "الجدار أقصر من القطعة", en: "The wall is shorter than the piece" })) : nothing}
            </div>
            ${localizedString(cfg.note) ? html`<p class="ms-fc-note">${localizedString(cfg.note)}</p>` : nothing}
          </div>
        </div>
      </div>
    </section>`;
  }
}
