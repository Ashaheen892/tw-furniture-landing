import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.ms-cuts { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(220px, .72fr); gap: 22px; align-items: start; }
.ms-cuts-frame { position: relative; width: 100%; aspect-ratio: 4 / 5; padding: 0; border: 2px solid var(--ink, #151515); border-radius: 0; overflow: hidden; cursor: pointer; background: var(--soft, #e7e3db); box-shadow: 12px 12px 0 var(--ink, #151515); }
.ms-cuts-frame video, .ms-cuts-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ms-cuts-mark { position: absolute; inset-inline-start: 16px; bottom: 16px; min-height: 3rem; padding: 0 16px; display: inline-flex; align-items: center; border: 2px solid var(--ink, #151515); background: var(--card, #fff); color: inherit; font: inherit; font-weight: 700; }
.ms-cuts-frame.is-on .ms-cuts-mark { display: none; }
.ms-cuts-side { display: grid; gap: 12px; }
.ms-cuts-board { display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 12px; align-items: center; width: 100%; padding: 8px; border: 2px solid var(--ink, #151515); border-radius: 0; background: var(--card, #fff); color: inherit; text-align: start; cursor: pointer; font: inherit; }
.ms-cuts-board img { width: 84px; height: 64px; object-fit: cover; }
.ms-cuts-board b { display: block; }
.ms-cuts-board small { color: var(--muted, #777); }
.ms-cuts-board.is-on { background: var(--ink, #151515); color: var(--card, #fff); box-shadow: 6px 6px 0 var(--ink, #151515); }
.ms-cuts-board.is-on small { color: inherit; }
.ms-cuts-sound { grid-column: 1 / -1; justify-self: start; min-height: 3rem; padding: 0 16px; border: 2px solid var(--ink, #151515); border-radius: 0; background: transparent; color: inherit; cursor: pointer; font: inherit; font-weight: 700; box-shadow: 4px 4px 0 var(--ink, #151515); }
@container (max-width: 760px) { .ms-cuts { grid-template-columns: 1fr; } }
`;

type Clip = { title: string; caption: string; poster: string; video: string };

export default class BoardCuts extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private at = 0;
  @state() private playing = false;
  @state() private sound = false;
  private stop = () => {};

  protected createRenderRoot() { return this; }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ms-board-cuts", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  updated() { this.sync(); }

  private clips(): Clip[] {
    return rows<Record<string, any>>(getConfig(this.config), "clips")
      .map((row) => ({ title: localizedString(row.title), caption: localizedString(row.caption), poster: String(row.poster || "").trim(), video: String(row.video || "").trim() }))
      .filter((row) => row.video || row.poster);
  }

  private sync() {
    this.querySelectorAll("video").forEach((node) => {
      const video = node as HTMLVideoElement;
      const on = video.dataset.on === "1";
      video.muted = !this.sound;
      if (on && this.playing) video.play().catch(() => { video.muted = true; video.play().catch(() => {}); });
      else video.pause();
    });
  }

  private open(index: number) {
    if (this.at === index) this.playing = !this.playing;
    else { this.at = index; this.playing = true; }
  }

  render() {
    const cfg = getConfig(this.config);
    const clips = this.clips();
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    const clip = clips[at];
    return html`<section id="reels" class=${`ms-root ms-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ms-wrap">
        ${heading(cfg)}
        ${clips.length && clip ? html`<div class="ms-cuts">
          <button type="button" class=${`ms-cuts-frame${this.playing ? " is-on" : ""}`} aria-label=${clip.title || t({ ar: "تشغيل اللقطة", en: "Play the clip" })} @click=${() => this.open(at)}>
            ${clip.video ? html`<video data-on=${this.playing ? "1" : "0"} src=${clip.video} poster=${clip.poster} playsinline preload="metadata" loop></video>` : html`<img src=${clip.poster} alt=${clip.title} />`}
            <span class="ms-cuts-mark">${t({ ar: "تشغيل", en: "Play" })}</span>
          </button>
          <div class="ms-cuts-side">
            ${clips.map((row, index) => html`<button type="button" class=${`ms-cuts-board${index === at ? " is-on" : ""}`} @click=${() => this.open(index)}>
              ${row.poster ? html`<img src=${row.poster} alt="" />` : html`<span></span>`}
              <span>${row.title ? html`<b>${row.title}</b>` : nothing}${row.caption ? html`<small>${row.caption}</small>` : nothing}</span>
            </button>`)}
          </div>
          <button type="button" class="ms-cuts-sound" @click=${() => { this.sound = !this.sound; }}>${this.sound ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل الصوت", en: "Sound on" })}</button>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
