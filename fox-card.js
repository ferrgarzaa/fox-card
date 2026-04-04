import { LitElement, html, css } from "lit";

export class FoxCard extends LitElement {
  static get tag() {
    return "fox-card";
  }

  constructor() {
    super();
    this.images = [];
    this.caption = "";
    this.currentIndex = 0;
    this.liked = false;
    this.postId = null;
    this.likeCount = 0;
    this.darkMode = false;
    this.author = {};
  }

  static get properties() {
    return {
      images: { type: Array },
      caption: { type: String },
      currentIndex: { type: Number },
      liked: { type: Boolean },
      postId: { type: Number },
      likeCount: { type: Number },
      darkMode: { type: Boolean },
      author: { type: Object }
    };
  }

  updated(changedProperties) {
    if (changedProperties.has("postId")) {
      this.loadLikes();
      this.loadDarkMode();
    }
  }

  toggleLike() {
    if (this.liked) {
      this.liked = false;
      this.likeCount = Math.max(0, this.likeCount - 1);
    } else {
      this.liked = true;
      this.likeCount = this.likeCount + 1;
    }

    localStorage.setItem(`like-${this.postId}`, this.liked);
    localStorage.setItem(`like-count-${this.postId}`, this.likeCount);
  }

  loadLikes() {
    const savedLike = localStorage.getItem(`like-${this.postId}`);
    const savedCount = localStorage.getItem(`like-count-${this.postId}`);

    this.liked = savedLike === "true";

    if (savedCount !== null) {
      this.likeCount = Number(savedCount);
    } else {
      this.likeCount = this.liked ? 1 : 0;
    }
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    localStorage.setItem("dark-mode", this.darkMode);
  }

  loadDarkMode() {
    const saved = localStorage.getItem("dark-mode");
    this.darkMode = saved === "true";
  }

  share() {
    navigator.clipboard.writeText(window.location.href);
    alert("link copied ✨");
  }

  nextImage() {
    if (this.currentIndex < this.images.length - 1) {
      this.currentIndex++;
    }
  }

  prevImage() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  goToImage(index) {
    this.currentIndex = index;
  }

  static get styles() {
    return css`
      :host {
        display: block;
      }

      .card {
        border: 1px solid #ddd;
        border-radius: 12px;
        overflow: hidden;
        transition: 0.3s;
      }

      .light {
        background: white;
        color: black;
      }

      .dark {
        background: #1e1e1e;
        color: white;
      }

      .header {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px;
        font-weight: bold;
      }

      .pfp {
        width: 35px;
        height: 35px;
        border-radius: 50%;
        background: orange;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        overflow: hidden;
      }

      .pfp img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .dark-toggle {
        margin-left: auto;
        cursor: pointer;
      }

      .image-container {
        position: relative;
        height: 400px;
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(0,0,0,0.5);
        color: white;
        border: none;
        padding: 8px;
        cursor: pointer;
      }

      .left { left: 10px; }
      .right { right: 10px; }

      .dots {
        text-align: center;
        padding: 8px;
      }

      .dot {
        width: 8px;
        height: 8px;
        margin: 0 4px;
        background: #ccc;
        border-radius: 50%;
        display: inline-block;
        cursor: pointer;
      }

      .active {
        background: #333;
      }

      .actions {
        padding: 10px;
        font-size: 20px;
        display: flex;
        gap: 15px;
        align-items: center;
      }

      .liked {
        color: red;
      }

      .like-count {
        font-size: 14px;
      }

      .caption {
        padding: 0 10px 10px;
      }
    `;
  }

  render() {
    return html`
      <div class="card ${this.darkMode ? "dark" : "light"}">

        <div class="header">
          <div class="pfp">
            ${this.author?.image
              ? html`<img src="${this.author.image}" />`
              : this.author?.name?.[0] || "F"}
          </div>

          <div>
            ${this.author?.name || "fer pa mexico"}
          </div>

          <div class="dark-toggle" @click=${this.toggleDarkMode}>
            ${this.darkMode ? "☀️" : "🌙"}
          </div>
        </div>

        <div class="image-container">
          <img 
            src="${this.images?.[this.currentIndex] || ''}" 
            loading="lazy"
          />

          ${this.currentIndex > 0 ? html`
            <button class="nav left" @click=${this.prevImage}>‹</button>
          ` : ""}

          ${this.currentIndex < this.images.length - 1 ? html`
            <button class="nav right" @click=${this.nextImage}>›</button>
          ` : ""}
        </div>

        <div class="dots">
          ${this.images?.map((_, i) => html`
            <span
              class="dot ${i === this.currentIndex ? "active" : ""}"
              @click=${() => this.goToImage(i)}
            ></span>
          `)}
        </div>

        <div class="actions">
          <span 
            class="${this.liked ? "liked" : ""}" 
            @click=${this.toggleLike}
          >
            ❤️
          </span>

          <span class="like-count">
            ${this.likeCount} likes
          </span>

          <span @click=${this.share}>
            🔗
          </span>
        </div>

        <div class="caption">
          ${this.caption}
        </div>

      </div>
    `;
  }
}

customElements.define(FoxCard.tag, FoxCard);