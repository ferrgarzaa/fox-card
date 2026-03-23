import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";
import { I18NMixin } from "@haxtheweb/i18n-manager/lib/I18NMixin.js";

export class FoxCard extends DDDSuper(I18NMixin(LitElement)) {

  static get tag() {
    return "fox-card";
  }

  constructor() {
    super();
    this.title = "Random Fox 🦊";
    this.image = "";

    this.t = this.t || {};
    this.t = {
      ...this.t,
      title: "Title",
    };

    this.registerLocalization({
      context: this,
      localesPath:
        new URL("./locales/fox-card.ar.json", import.meta.url).href +
        "/../",
    });
  }

  static get properties() {
    return {
      ...super.properties,
      title: { type: String },
      image: { type: String }, // 🔥 NUEVO
    };
  }

  connectedCallback() {
    super.connectedCallback();
    this.getFox(); // 🔥 LLAMA AL FETCH
  }

  async getFox() {
    const response = await fetch("https://randomfox.ca/floof/");
    const data = await response.json();
    this.image = data.image; // 🔥 GUARDA LA IMAGEN
  }

  static get styles() {
    return [
      super.styles,
      css`
        :host {
          display: block;
          color: var(--ddd-theme-primary);
          background-color: var(--ddd-theme-accent);
          font-family: var(--ddd-font-navigation);
        }
        .wrapper {
          margin: var(--ddd-spacing-2);
          padding: var(--ddd-spacing-4);
          text-align: center;
        }
        img {
          width: 300px;
          border-radius: 10px;
        }
      `,
    ];
  }

  render() {
    return html`
      <div class="wrapper">
        <h3>${this.title}</h3>

        ${this.image
          ? html`<img src="${this.image}" />`
          : html`<p>Loading fox...</p>`}
      </div>
    `;
  }

  static get haxProperties() {
    return new URL(`./lib/${this.tag}.haxProperties.json`, import.meta.url)
      .href;
  }
}

globalThis.customElements.define(FoxCard.tag, FoxCard);