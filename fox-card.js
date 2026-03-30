import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";

export class FoxCard extends DDDSuper(LitElement) {
  static get tag() {
    return "fox-card";
  }

  constructor() {
    super();

    // perfil
    this.username = "fer pa mexico";
    this.initials = "FPM";

    // tus imágenes CDMX street food
    this.images = [
      "https://culturestraveled.com/wp-content/uploads/2026/02/torta-mexico-city-street-food-918x1024.jpg",
      "https://www.pelago.com/img/products/MX-Mexico/mexico-city-street-food-a-beginner-s-guide/8d7f7cd4-a200-424f-b31f-8b7e62cbf291_mexico-city-street-food-a-beginner-s-guide.jpg",
      "https://culturestraveled.com/wp-content/uploads/2026/02/fresh-fruit-juice-cdmx-street-food-1024x785.jpg",
      "https://culturestraveled.com/wp-content/uploads/2026/02/elote-street-food-mexico-city-962x1024.jpg",
      "https://eating.nyc/wp-content/uploads/2019/08/IMG_0784.jpg",
      "https://saltandwind.com/wp-content/uploads/2021/08/Tlacoyos-Mexico-City-Street-Food-740x493.jpg"
    ];

    this.currentIndex = 0;
    this.liked = false;

    // caption personalizado
    this.caption = "cdmx street food 🌮🇲🇽";
  }

  static get properties() {
    return {
      username: { type: String },
      initials: { type: String },
      images: { type: Array },
      currentIndex: { type: Number },
      liked: { type: Boolean },
      caption: { type: String },
    };
  }

  connectedCallback() {
    super.connectedCallback();
    this.loadLike();
  }

  // navegación
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  // swipe
  firstUpdated() {
    let startX = 0;

    this.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    });

    this.addEventListener("touchend", (e) => {
      let endX = e.changedTouches[0].clientX;

      if (endX - startX > 50) this.prevImage();
      if (startX - endX > 50) this.nextImage();
    });
  }

  // like
  toggleLike() {
    this.liked = !this.liked;
    localStorage.setItem("fer-like", this.liked);
  }

  loadLike() {
    const saved = localStorage.getItem("fer-like");
    if (saved === "true") this.liked = true;
  }

  // share
  share() {
    navigator.clipboard.writeText(window.location.href);
    alert("link copied ✨");
  }

  static get styles() {
    return [
      super.styles,
      css`
        :host {
          display: block;
          max-width: 400px;
          margin: auto;
          font-family: Arial, sans-serif;
        }

        .card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #ddd;
        }

        /* HEADER */
        .header {
          display: flex;
          align-items: center;
          padding: 10px;
        }

        .avatar {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          background: #ff7a00;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: bold;
          margin-right: 10px;
        }

        .username {
          font-weight: bold;
          font-size: 14px;
        }

        /* IMAGE */
        .image-container {
          position: relative;
        }

        img {
          width: 100%;
          height: auto;
          display: block;
        }

        .nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(0, 0, 0, 0.4);
          color: white;
          border: none;
          padding: 6px 10px;
          cursor: pointer;
        }

        .left {
          left: 10px;
        }

        .right {
          right: 10px;
        }

        /* ACTIONS */
        .actions {
          display: flex;
          padding: 10px;
          gap: 10px;
        }

        button {
          border: none;
          background: none;
          font-size: 18px;
          cursor: pointer;
        }

        .liked {
          color: red;
        }

        /* CAPTION */
        .caption {
          padding: 0 10px 10px;
          font-size: 14px;
        }
      `,
    ];
  }

  render() {
    return html`
      <div class="card">
        <!-- HEADER -->
        <div class="header">
          <div class="avatar">${this.initials}</div>
          <div class="username">${this.username}</div>
        </div>

        <!-- IMAGE -->
        <div class="image-container">
          <img src="${this.images[this.currentIndex]}" />

          <button class="nav left" @click=${this.prevImage}>‹</button>
          <button class="nav right" @click=${this.nextImage}>›</button>
        </div>

        <!-- ACTIONS -->
        <div class="actions">
          <button
            class="${this.liked ? "liked" : ""}"
            @click=${this.toggleLike}
          >
            ❤️
          </button>

          <button @click=${this.share}>🔗</button>
        </div>

        <!-- CAPTION -->
        <div class="caption">
          <strong>${this.username}</strong> ${this.caption}
        </div>
      </div>
    `;
  }
}

globalThis.customElements.define(FoxCard.tag, FoxCard);