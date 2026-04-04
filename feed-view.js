import { LitElement, html, css } from "lit";
import "./fox-card.js";

export class FeedView extends LitElement {
  static get tag() {
    return "feed-view";
  }

  constructor() {
    super();
    this.posts = [];
    this.activePost = null;
  }

  static get properties() {
    return {
      posts: { type: Array },
      activePost: { type: Number },
    };
  }

  connectedCallback() {
    super.connectedCallback();
    this.loadData();
    this.checkRoute();
  }

  async loadData() {
    try {
      const res = await fetch("./data.json");
      this.posts = await res.json();
    } catch (e) {
      console.error("Error loading data:", e);
    }
  }

  checkRoute() {
    const params = new URLSearchParams(window.location.search);
    const post = params.get("post");
    if (post !== null) {
      this.activePost = Number(post);
    }
  }

  openPost(index) {
    this.activePost = index;
    window.history.pushState({}, "", `?post=${index}`);
  }

  goBack() {
    this.activePost = null;
    window.history.pushState({}, "", `/`);
  }

  static get styles() {
    return css`
      :host {
        display: block;
        font-family: Arial;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
      }

      .post {
        cursor: pointer;
      }

      .mini-card {
        background: white;
        border-radius: 10px;
        overflow: hidden;
        border: 1px solid #ddd;
      }

      .mini-header {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px;
        font-size: 12px;
        font-weight: bold;
      }

      .pfp {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: orange;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 10px;
      }

      .mini-card img {
        width: 100%;
        aspect-ratio: 1/1;
        object-fit: cover;
      }

      .mini-caption {
        font-size: 11px;
        padding: 6px;
      }

      .back {
        margin-bottom: 10px;
        cursor: pointer;
      }
    `;
  }

  render() {

    if (!this.posts || this.posts.length === 0) {
      return html`<p>Loading...</p>`;
    }

    if (this.activePost !== null) {
      const post = this.posts[this.activePost];

      if (!post) return html`<p>Loading...</p>`;

      return html`
        <div class="back" @click=${this.goBack}>← back</div>

        <fox-card
          .images=${post.images.map(img => img.full)}
          .caption=${post.caption}
          .postId=${this.activePost}
          .author=${post.author}
        ></fox-card>
      `;
    }

    return html`
      <div class="grid">
        ${this.posts.map(
          (post, i) => html`
            <div class="post" @click=${() => this.openPost(i)}>
              <div class="mini-card">

                <div class="mini-header">
                  <div class="pfp">FPM</div>
                  <div>${post.author?.name || "fer pa mexico"}</div>
                </div>

                <img src="${post.images?.[0]?.full || ""}" loading="lazy" />

                <div class="mini-caption">
                  ${post.caption?.slice(0, 40) || ""}...
                </div>

              </div>
            </div>
          `
        )}
      </div>
    `;
  }
}

customElements.define(FeedView.tag, FeedView);