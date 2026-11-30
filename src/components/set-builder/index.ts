import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, numOf, priceText, rows } from "../../utils/ui.js";

const css = `
.ms-sx { display: grid; gap: 0; border: 1px solid var(--ink); }
@container (min-width: 900px) { .ms-sx { grid-template-columns: 1.4fr .6fr; } }
.ms-sx-list { display: grid; grid-template-columns: 1fr; gap: 1px; background: var(--line); }
@container (min-width: 560px) { .ms-sx-list { grid-template-columns: repeat(2, 1fr); } }
.ms-sx-item { position: relative; display: grid; grid-template-rows: auto 1fr; padding: 0; border: 0; background: var(--card); color: var(--ink); text-align: start; cursor: pointer; }
.ms-sx-item figure { aspect-ratio: 4/3; overflow: hidden; background: var(--soft); }
.ms-sx-item img, .ms-sx-item .ms-ph { width: 100%; height: 100%; object-fit: cover; transition: transform .6s; }
.ms-sx-item:hover img { transform: scale(1.04); }
.ms-sx-item div { display: grid; gap: 2px; padding: 14px 16px; }
.ms-sx-item small { color: var(--muted); }
.ms-sx-item::after { content: ""; position: absolute; top: 12px; inset-inline-end: 12px; width: 26px; height: 26px; border: 2px solid #fff; background: rgba(0,0,0,.25); }
.ms-sx-item[aria-pressed="true"]::after { content: "✓"; display: grid; place-items: center; background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 700; }
.ms-sx-item[aria-pressed="true"] { outline: 2px solid var(--ink); outline-offset: -2px; }
.ms-sx-sum { display: grid; align-content: start; gap: 14px; padding: clamp(20px, 3vw, 32px); border-top: 1px solid var(--ink); }
@container (min-width: 900px) { .ms-sx-sum { border-top: 0; border-inline-start: 1px solid var(--ink); position: sticky; top: 80px; } }
.ms-sx-sum p { display: flex; justify-content: space-between; gap: 10px; font-size: .9rem; }
.ms-sx-sum p span:first-child { color: var(--muted); }
.ms-sx-total b { font-size: 1.8rem; }
.ms-sx-hint { padding: 10px 12px; background: var(--soft); font-size: .82rem; }
.ms-sx-hint.on { background: var(--accent-2); color: #fff; }
.ms-sx-sum .ms-btn { width: 100%; }
`;

export default class SetBuilder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private picked: Set<number> | null = null;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-set-builder", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), size: localizedString(row.size), price: numOf(row.price), image: String(row.image || "").trim() }))
      .filter((row) => row.name);
    const picked = this.picked || new Set(items.map((_, at) => at).slice(0, Math.min(items.length, 2)));
    const chosen = items.filter((_, at) => picked.has(at));
    const sum = chosen.reduce((total, row) => total + row.price, 0);
    const need = Math.max(2, numOf(cfg.bundle_min, 3));
    const off = Math.min(60, Math.max(0, numOf(cfg.bundle_off, 12)));
    const on = chosen.length >= need;
    const total = on ? sum * (1 - off / 100) : sum;
    const toggle = (at: number) => {
      const next = new Set(picked);
      if (next.has(at)) next.delete(at); else next.add(at);
      this.picked = next;
    };
    return html`<section id="set" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg, "is-start")}
        ${items.length ? html`<div class="ms-sx ms-rev">
          <div class="ms-sx-list">${items.map((row, at) => html`<button type="button" class="ms-sx-item" aria-pressed=${picked.has(at) ? "true" : "false"} @click=${() => toggle(at)}>
            <figure>${row.image ? html`<img src=${row.image} alt="" loading="lazy" />` : html`<span class="ms-ph"></span>`}</figure>
            <div><b>${row.name}</b>${row.size ? html`<small>${localDigits(row.size)}</small>` : nothing}<span>${priceText(row.price)}</span></div>
          </button>`)}</div>
          <aside class="ms-sx-sum" aria-live="polite">
            <p><span>${t({ ar: "القطع المختارة", en: "Pieces chosen" })}</span><b>${localDigits(chosen.length)}</b></p>
            <p><span>${t({ ar: "المجموع", en: "Subtotal" })}</span><span>${priceText(sum)}</span></p>
            <p class=${`ms-sx-hint ${on ? "on" : ""}`}>${on ? `${localizedString(cfg.bundle_on) || t({ ar: "خصم الطقم مُطبّق", en: "Set discount applied" })} · ${localDigits(off)}${t({ ar: "٪", en: "%" })}` : `${localizedString(cfg.bundle_hint) || t({ ar: "اختر قطعاً أكثر لخصم الطقم", en: "Pick more pieces for the set discount" })} (${localDigits(chosen.length)}/${localDigits(need)})`}</p>
            <p class="ms-sx-total"><span>${t({ ar: "الإجمالي", en: "Total" })}</span><b>${priceText(total)}</b></p>
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </aside>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
