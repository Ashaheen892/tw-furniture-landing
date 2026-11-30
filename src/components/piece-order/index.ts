import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, getLocale, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { linesOf, localDigits, numOf, priceText, rows } from "../../utils/ui.js";

const css = `
.ms-po { display: grid; border: 1px solid var(--ink); }
@container (min-width: 900px) { .ms-po { grid-template-columns: 1.1fr .9fr; } }
.ms-po-gallery { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 3fr 2fr; gap: 1px; background: var(--ink); }
.ms-po-gallery figure { min-height: 180px; background: var(--soft); overflow: hidden; }
.ms-po-gallery figure:first-child { grid-column: 1 / -1; min-height: 280px; }
.ms-po-gallery figure:only-child { grid-row: 1 / -1; }
.ms-po-gallery img, .ms-po-gallery .ms-ph { width: 100%; height: 100%; object-fit: cover; }
.ms-po-info { display: grid; align-content: start; gap: 18px; padding: clamp(20px, 3vw, 40px); border-top: 1px solid var(--ink); }
@container (min-width: 900px) { .ms-po-info { border-top: 0; border-inline-start: 1px solid var(--ink); } }
.ms-po-info h2 { font-family: var(--display); font-size: clamp(1.8rem, 3.6vw, 2.8rem); line-height: 1.05; letter-spacing: -.02em; }
.ms-po-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px 16px; }
.ms-po-price b { font-size: 2rem; }
.ms-po-price s { color: var(--muted); }
.ms-po-split { border: 1px solid var(--line); }
.ms-po-split > p { padding: 10px 14px; font-size: .74rem; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); border-bottom: 1px solid var(--line); }
.ms-po-plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr)); }
.ms-po-plans button { display: grid; gap: 2px; padding: 12px 8px; border: 0; border-inline-end: 1px solid var(--line); background: transparent; color: var(--ink); cursor: pointer; }
.ms-po-plans button:last-child { border-inline-end: 0; }
.ms-po-plans button small { color: var(--muted); font-size: .72rem; }
.ms-po-plans button[aria-pressed="true"] { background: var(--ink); color: var(--page); }
.ms-po-plans button[aria-pressed="true"] small { color: inherit; opacity: .75; }
.ms-po-eta { display: flex; justify-content: space-between; gap: 12px; padding: 14px; background: var(--card); border-inline-start: 4px solid var(--accent); font-size: .9rem; }
.ms-po-eta b { white-space: nowrap; }
.ms-po-specs { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--line); }
.ms-po-specs li { padding: 10px 0; border-bottom: 1px solid var(--line); font-size: .86rem; }
.ms-po-specs li:nth-child(odd) { color: var(--muted); }
.ms-po-buy .ms-btn { width: 100%; }
`;

export default class PieceOrder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private plan = 0;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-piece-order", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const photos = rows<Record<string, any>>(cfg, "photos").map((row) => String(row.image || "").trim()).filter(Boolean).slice(0, 3);
    const price = numOf(cfg.price);
    const old = numOf(cfg.old_price);
    const plans = [1, ...String(cfg.plans || "4").split(/[,،\s]+/).map((n) => numOf(n)).filter((n) => n > 1)];
    const months = plans[Math.min(this.plan, plans.length - 1)];
    const eta = new Date(Date.now() + Math.max(1, numOf(cfg.delivery_days, 7)) * 864e5);
    const etaText = eta.toLocaleDateString(getLocale() === "ar" ? "ar-SA-u-ca-gregory" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
    const specs = linesOf(cfg.specs).map((line) => line.split(":")).filter((pair) => pair.length > 1);
    return html`<section id="product" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        <div class="ms-po ms-rev">
          <div class="ms-po-gallery">${(photos.length ? photos : [""]).map((src) => html`<figure>${src ? html`<img src=${src} alt=${localizedString(cfg.title)} loading="lazy" />` : html`<span class="ms-ph"></span>`}</figure>`)}</div>
          <div class="ms-po-info">
            ${localizedString(cfg.kicker) ? html`<p class="ms-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2>${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${price ? html`<div class="ms-po-price"><b>${priceText(price)}</b>${old > price ? html`<s>${priceText(old)}</s>` : nothing}</div>` : nothing}
            ${price && plans.length > 1 ? html`<div class="ms-po-split">
              <p>${localizedString(cfg.split_title) || t({ ar: "قسّط المبلغ", en: "Split the amount" })}</p>
              <div class="ms-po-plans">${plans.map((n, at) => html`<button type="button" aria-pressed=${n === months ? "true" : "false"} @click=${() => { this.plan = at; }}><b>${n === 1 ? t({ ar: "دفعة واحدة", en: "Pay once" }) : `${localDigits(n)} × ${priceText(price / n)}`}</b><small>${n === 1 ? priceText(price) : t({ ar: "بدون فوائد", en: "No interest" })}</small></button>`)}</div>
            </div>` : nothing}
            <p class="ms-po-eta"><span>${localizedString(cfg.eta_label) || t({ ar: "يصلك ويُركّب قبل", en: "Delivered and assembled by" })}</span><b>${etaText}</b></p>
            <div class="ms-po-buy">${renderCta(cfg.button, String(cfg.url || ""))}</div>
            ${specs.length ? html`<ul class="ms-po-specs">${specs.map(([k, ...v]) => html`<li>${k}</li><li>${localDigits(v.join(":").trim())}</li>`)}</ul>` : nothing}
          </div>
        </div>
      </div>
    </section>`;
  }
}
