/**
 * ============================================================================
 * MAIN SPA ROUTER, ICON LIBRARY & VIEW RENDERER (js/app.js)
 * ============================================================================
 * Powers seamless multi-page navigation (#home, #memories, #reasons, #wishes,
 * #surprise) without reloading the document—keeping the global background
 * birthday song playing continuously across every chapter.
 * ============================================================================
 */

window.AppHelpers = (() => {
  function escapeHTML(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Replaces identity tokens dynamically from SITE_DATA so editing once
   * updates the entire website cleanly.
   */
  function personalize(text) {
    if (typeof text !== "string") return "";
    const d = window.SITE_DATA || {};
    return text
      .replace(/\[FRIEND_NAME\]/g, d.friendName || "Bristy")
      .replace(/\[FULL_NAME\]/g, d.fullName || "Samiya Jannat Bristy")
      .replace(/\[BIRTHDAY_DATE\]/g, d.birthdayDate || "26th December")
      .replace(/\[SENDER_NAME\]/g, d.senderName || "Emroj");
  }

  /**
   * Refined editorial SVG icon set (replaces OS-inconsistent emojis).
   */
  function getIconSVG(name) {
    const icons = {
      camera: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
      sparkle: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`,
      sparkles: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.6 4.8L18.5 9.5l-4.9 1.7L12 16l-1.6-4.8-4.9-1.7 4.9-1.7L12 3z"/><path d="M5 17l.7 2.1L7.8 20l-2.1.7L5 22.8l-.7-2.1L2.2 20l2.1-.9L5 17z"/><path d="M19 15l.6 1.8L21.4 17.5l-1.8.6L19 20l-.6-1.9-1.8-.6 1.8-.7L19 15z"/></svg>`,
      letter: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>`,
      cake: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>`,
      heart: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
      diamond: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 18 3 22 9 12 21 2 9 6 3"/><line x1="2" y1="9" x2="22" y2="9"/></svg>`,
      smile: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,
      feather: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>`,
      sun: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
      shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      users: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      home: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
      gift: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
      star: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      flower: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2a3 3 0 0 1 3 3c0 1.8-1.5 3-3 4-1.5-1-3-2.2-3-4a3 3 0 0 1 3-3z"/><path d="M12 22a3 3 0 0 1-3-3c0-1.8 1.5-3 3-4 1.5 1 3 2.2 3 4a3 3 0 0 1-3 3z"/><path d="M2 12a3 3 0 0 1 3-3c1.8 0 3 1.5 4 3-1 1.5-2.2 3-4 3a3 3 0 0 1-3-3z"/><path d="M22 12a3 3 0 0 1-3 3c-1.8 0-3-1.5-4-3 1-1.5 2.2-3 4-3a3 3 0 0 1 3 3z"/></svg>`
    };
    return icons[name] || icons.sparkle;
  }

  /**
   * Builds an <img> with an editorial framed fallback when the real photograph
   * has not been placed in assets/images/ yet — zero broken-image icons.
   */
  function buildPhotoMarkup(src, alt, label, options = {}) {
    const safeSrc = escapeHTML(src || "");
    const safeAlt = escapeHTML(personalize(alt || label || "Photograph"));
    const safeLabel = escapeHTML(personalize(label || "Your Photo Here"));
    const loading = options.loading === "eager" ? "eager" : "lazy";
    const fetchPriority = options.fetchPriority === "high" ? "high" : "auto";
    const showHint = Boolean(window.SITE_DATA && window.SITE_DATA.showSetupHints);

    return `
      <img
        src="${safeSrc}"
        alt="${safeAlt}"
        loading="${loading}"
        decoding="async"
        fetchpriority="${fetchPriority}"
        data-fallback-img="true"
      />
      <div class="photo-fallback" style="display: none;">
        <span class="photo-fallback-crest" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="3"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
        </span>
        <span class="photo-fallback-label">${safeLabel}</span>
        ${showHint ? `<span class="photo-fallback-hint">Add photo at: ${safeSrc}</span>` : ""}
      </div>
    `;
  }

  function buildMemoryCardsMarkup(items) {
    if (!items.length) {
      return `<p class="memories-empty-state">No memories in this category yet.</p>`;
    }

    return items
      .map((item, idx) => {
        const layoutClass = `layout-${item.layout || "editorial"}`;
        const delayClass = `reveal-delay-${(idx % 3) + 1}`;
        const title = escapeHTML(personalize(item.title));
        const category = escapeHTML(item.category || "Memory");
        const date = escapeHTML(personalize(item.date || ""));
        const shortDesc = escapeHTML(personalize(item.shortDescription || ""));
        const caption = escapeHTML(personalize(item.caption || ""));

        return `
          <article
            class="memory-card ${layoutClass} reveal ${delayClass}"
            tabindex="0"
            role="button"
            aria-haspopup="dialog"
            aria-controls="memory-lightbox"
            aria-label="Open memory: ${title}"
          >
            <div class="photo-frame memory-photo-wrap">
              ${buildPhotoMarkup(item.image, item.alt, item.title)}
              <div class="memory-photo-overlay" aria-hidden="true">
                <span class="memory-overlay-pill">Open Memory</span>
              </div>
            </div>
            <div class="memory-card-body">
              <div class="memory-card-meta">
                <span class="memory-badge">${category}</span>
                ${date ? `<span class="memory-date">${date}</span>` : ""}
              </div>
              <h3>${title}</h3>
              <p class="memory-short">${shortDesc}</p>
              <div class="memory-card-footer">
                <span class="memory-caption-preview">${caption}</span>
                <span class="memory-open-hint">Read Story &rarr;</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /**
   * Returns the letter as an array of personalized paragraphs. The optional
   * personalNote and closingParagraph from data.js are appended in order.
   */
  function getLetterParagraphs() {
    const w = (window.SITE_DATA && window.SITE_DATA.wishes) || {};
    const list = (w.paragraphs || []).map((p) => personalize(p));
    const note = personalize((w.personalNote || "").trim());
    if (note) list.push(note);
    if (w.closingParagraph) list.push(personalize(w.closingParagraph));
    return list.filter(Boolean);
  }

  return {
    escapeHTML,
    personalize,
    getLetterParagraphs,
    getIconSVG,
    buildPhotoMarkup,
    buildMemoryCardsMarkup
  };
})();

(() => {
  const VALID_ROUTES = ["home", "memories", "reasons", "wishes", "surprise"];
  let currentRoute = null;
  let transitionStartTimer = null;
  let transitionEndTimer = null;
  let navigationRequestId = 0;
  let mobileMenuPreviousFocus = null;

  const appView = document.getElementById("app-view");
  const transitionOverlay = document.getElementById("page-transition");
  const transitionMsg = document.getElementById("transition-message");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileBackdrop = document.getElementById("mobile-nav-backdrop");

  const { escapeHTML, personalize, getIconSVG, buildPhotoMarkup, buildMemoryCardsMarkup } =
    window.AppHelpers;

  /* --------------------------------------------------------------------------
     APPLY THEME OVERRIDES & DYNAMIC LABELS
     -------------------------------------------------------------------------- */
  function applyThemeAndIdentity() {
    const data = window.SITE_DATA;
    const overrides = data.themeOverrides || {};
    const root = document.documentElement;

    // Per-page palettes are declared on <body>, so user overrides belong there
    // as well; setting only :root would be silently superseded by page themes.
    const themeTarget = document.body || root;
    if (overrides.accentPrimary) themeTarget.style.setProperty("--accent-primary", overrides.accentPrimary);
    if (overrides.accentSecondary)
      themeTarget.style.setProperty("--accent-secondary", overrides.accentSecondary);
    if (overrides.accentDeep) themeTarget.style.setProperty("--accent-deep", overrides.accentDeep);

    document.title = personalize(data.siteTitle);

    const brandText = document.getElementById("nav-brand-text");
    if (brandText) brandText.textContent = personalize(data.navBrand);

    const mobileBrand = document.getElementById("mobile-nav-brand");
    if (mobileBrand) mobileBrand.textContent = data.fullName || data.friendName;

    const mobileEyebrow = document.getElementById("mobile-nav-eyebrow");
    if (mobileEyebrow) mobileEyebrow.textContent = `${data.birthdayDate} Edition`;

    const mobileFoot = document.getElementById("mobile-nav-footnote");
    if (mobileFoot) {
      mobileFoot.textContent = `Crafted with genuine appreciation by ${data.senderName}.`;
    }

    document.querySelectorAll("[data-nav-sub]").forEach((el) => {
      const text = (data.navSubtitles || {})[el.dataset.navSub];
      if (text) el.textContent = text;
    });
  }

  /* --------------------------------------------------------------------------
     SHARED FOOTER COMPONENT
     -------------------------------------------------------------------------- */
  function renderFooter(closingSentence, nextRoute, nextLabel) {
    const d = window.SITE_DATA;
    return `
      <footer class="page-footer reveal">
        <span class="footer-ornament" aria-hidden="true">✦</span>
        <p class="footer-closing-line">“${escapeHTML(personalize(closingSentence))}”</p>
        ${
          nextRoute
            ? `<div class="footer-nav-next">
                 <a href="#${nextRoute}" class="btn btn-secondary" data-route="${nextRoute}">
                   ${escapeHTML(nextLabel)} &rarr;
                 </a>
               </div>`
            : ""
        }
        <p class="footer-credit">
          Crafted with genuine appreciation by ${escapeHTML(d.senderName)} · Celebrating ${escapeHTML(d.fullName)} · ${escapeHTML(d.birthdayDate)}
        </p>
      </footer>
    `;
  }

  /* --------------------------------------------------------------------------
     PAGE 1: HOME
     -------------------------------------------------------------------------- */
  function renderHome() {
    const h = window.SITE_DATA.home;
    const d = window.SITE_DATA;

    const journeyMarkup = (h.journeyCards || [])
      .map(
        (card, i) => `
          <a href="#${escapeHTML(card.route)}" class="journey-card reveal reveal-delay-${(i % 4) + 1}" data-route="${escapeHTML(card.route)}">
            <div class="journey-card-top">
              <span class="journey-card-icon" aria-hidden="true">${getIconSVG(card.icon)}</span>
              <span class="journey-card-num">Chapter ${escapeHTML(card.num)}</span>
            </div>
            <h3>${escapeHTML(card.title)}</h3>
            <p>${escapeHTML(personalize(card.description))}</p>
            <span class="journey-card-cta">${escapeHTML(card.cta)} &rarr;</span>
          </a>
        `
      )
      .join("");

    return `
      <div class="page-shell page-enter">
        <section class="hero-section">
          <div class="container">
            <div class="hero-grid">
              <div class="hero-content">
                <span class="hero-date-pill">
                  <span aria-hidden="true">✦</span>
                  ${escapeHTML(h.datePillPrefix)} ${escapeHTML(d.birthdayDate)}
                </span>
                <h1 class="hero-title">
                  ${escapeHTML(personalize(h.headlinePrefix))}<em>${escapeHTML(personalize(h.headlineAccent))}</em>
                </h1>
                <p class="hero-subheadline">${escapeHTML(personalize(h.subHeadline))}</p>
                <p class="hero-greeting">${escapeHTML(personalize(h.greeting))}</p>
                <div class="hero-actions">
                  <button type="button" id="begin-celebration-btn" class="btn btn-primary">
                    ${escapeHTML(h.ctaPrimary)}
                  </button>
                  <a href="#memories" class="btn btn-secondary" data-route="memories">
                    ${escapeHTML(h.ctaSecondary)}
                  </a>
                </div>
                <p class="hero-note">${escapeHTML(h.musicHint)}</p>
              </div>

              <div class="hero-visual">
                <figure class="hero-portrait-card">
                  <span class="portrait-corner corner-tl" aria-hidden="true"></span>
                  <span class="portrait-corner corner-br" aria-hidden="true"></span>
                  <div class="photo-frame hero-photo-frame">
                    ${buildPhotoMarkup(h.heroPhoto, h.heroPhotoAlt, d.fullName, { loading: "eager", fetchPriority: "high" })}
                  </div>
                  <figcaption class="hero-portrait-caption">
                    <span>${escapeHTML(personalize(h.heroCaption))}</span>
                    <span>${escapeHTML(personalize(h.heroTag))}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section class="home-story-section" id="home-story">
          <div class="container-narrow">
            <div class="story-card reveal">
              <span class="eyebrow">${escapeHTML(h.introEyebrow)}</span>
              <h2>${escapeHTML(personalize(h.introTitle))}</h2>
              ${(h.introParagraphs || [])
                .map((p) => `<p>${escapeHTML(personalize(p))}</p>`)
                .join("")}
            </div>
          </div>
        </section>

        <section class="journey-section">
          <div class="container">
            <div class="section-heading reveal">
              <span class="eyebrow">${escapeHTML(h.journeyEyebrow)}</span>
              <h2>${escapeHTML(h.journeyTitle)}</h2>
              <p>${escapeHTML(h.journeySubtitle)}</p>
            </div>
            <div class="journey-grid">${journeyMarkup}</div>
            ${renderFooter(h.closingSentence, "memories", "Step Into Memories")}
          </div>
        </section>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     PAGE 2: MEMORIES
     -------------------------------------------------------------------------- */
  function renderMemories() {
    const m = window.SITE_DATA.memories;
    const items = m.items || [];
    const categoryCounts = items.reduce((acc, item) => {
      const cat = item.category || "Memory";
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});

    const categories = ["All", ...Object.keys(categoryCounts)];

    const filterMarkup = categories
      .map((cat, idx) => {
        const count = cat === "All" ? items.length : categoryCounts[cat];
        return `
          <button
            type="button"
            class="filter-pill${idx === 0 ? " is-active" : ""}"
            data-category="${escapeHTML(cat)}"
            aria-pressed="${idx === 0 ? "true" : "false"}"
          >
            <span>${escapeHTML(cat)}</span>
            <span class="filter-count">${count}</span>
          </button>
        `;
      })
      .join("");

    return `
      <div class="page-shell page-enter">
        <div class="container">
          <header class="page-intro">
            <span class="eyebrow">${escapeHTML(m.eyebrow)}</span>
            <h1>${escapeHTML(personalize(m.title))}</h1>
            <p class="page-intro-lead">${escapeHTML(personalize(m.lead))}</p>
          </header>

          <div class="memory-filters" role="group" aria-label="Filter memories by category">
            ${filterMarkup}
          </div>

          <section id="memories-grid" class="memories-grid" aria-label="Memory gallery">
            ${buildMemoryCardsMarkup(items)}
          </section>

          ${renderFooter(m.closingSentence, "reasons", "Continue to Reasons")}
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     PAGE 3: REASONS
     -------------------------------------------------------------------------- */
  function renderReasons() {
    const r = window.SITE_DATA.reasons;
    const items = r.items || [];

    const cardsMarkup = items
      .map((item, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        return `
          <button
            type="button"
            class="reason-topic-card"
            data-reason-id="${escapeHTML(item.id)}"
            aria-pressed="false"
          >
            <span class="reason-card-icon" aria-hidden="true">${getIconSVG(item.icon)}</span>
            <span class="reason-card-copy">
              <span class="reason-card-num">${num}</span>
              <span class="reason-card-title">${escapeHTML(personalize(item.title))}</span>
            </span>
          </button>
        `;
      })
      .join("");

    return `
      <div class="page-shell page-enter">
        <div class="container">
          <header class="page-intro">
            <span class="eyebrow">${escapeHTML(r.eyebrow)}</span>
            <h1>${escapeHTML(personalize(r.title))}</h1>
            <p class="page-intro-lead">${escapeHTML(personalize(r.lead))}</p>
          </header>

          <section class="reasons-top-banner reveal">
            <div class="photo-frame reasons-photo-frame">
              ${buildPhotoMarkup(r.bannerPhoto, r.bannerPhotoAlt, "A Keepsake Moment")}
            </div>
            <div class="reasons-banner-text">
              <span class="reasons-progress-pill" id="reasons-read-counter">0 of ${items.length} explored</span>
              <h2>${escapeHTML(personalize(r.bannerHeading))}</h2>
              <p>${escapeHTML(personalize(r.bannerText))}</p>
            </div>
          </section>

          <section class="reasons-workspace" aria-label="Interactive reasons cards">
            <div class="reasons-cards-grid">
              ${cardsMarkup}
            </div>

            <aside id="reason-detail-panel" class="reason-detail-panel" aria-live="polite">
              <div class="reason-empty-state">
                <div class="reason-empty-icon" aria-hidden="true">${getIconSVG("sparkle")}</div>
                <h3>Select Any Card to Open</h3>
                <p>Choose a quality to read the full note behind it. Only one note opens at a time so each reminder has its own quiet moment.</p>
              </div>
            </aside>
          </section>

          ${renderFooter(r.closingSentence, "wishes", "Read Your Birthday Letter")}
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     PAGE 4: WISHES (STATIONERY BIRTHDAY LETTER)
     -------------------------------------------------------------------------- */
  function renderWishes() {
    const w = window.SITE_DATA.wishes;
    const wordCount = window.AppHelpers.getLetterParagraphs()
      .join(" ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    const readMinutes = Math.max(1, Math.round(wordCount / 180));
    const handClass = w.defaultHandwrittenMode !== false ? " is-handwritten" : "";

    return `
      <div class="page-shell page-enter">
        <div class="container-narrow">
          <header class="page-intro">
            <span class="eyebrow">${escapeHTML(w.eyebrow)}</span>
            <h1>${escapeHTML(personalize(w.title))}</h1>
            <p class="page-intro-lead">${escapeHTML(personalize(w.lead))}</p>
          </header>

          <article id="letter-sheet" class="letter-sheet${handClass}" aria-label="Personal Birthday Letter">
            <span class="letter-flourish flourish-tl" aria-hidden="true">✦</span>
            <span class="letter-flourish flourish-tr" aria-hidden="true">✦</span>

            <div class="letter-progress-track" aria-hidden="true">
              <div id="letter-typing-progress" class="letter-progress-fill"></div>
            </div>

            <div class="letter-top-row">
              <div class="letter-meta-group">
                <div class="photo-frame letter-keepsake-thumb">
                  ${buildPhotoMarkup(w.keepsakePhoto, w.keepsakePhotoAlt, "Keepsake")}
                </div>
                <div>
                  <span class="letter-salutation-meta">${escapeHTML(personalize(w.letterMetaLabel))}</span>
                  <div class="letter-date-row">
                    <span class="letter-date-label">${escapeHTML(personalize(w.letterDateLabel))}</span>
                  </div>
                </div>
              </div>

              <div class="letter-controls">
                <button type="button" id="letter-font-toggle" class="btn btn-ghost" aria-pressed="true">
                  Classic Serif
                </button>
                <button type="button" id="letter-skip-btn" class="btn btn-ghost">Skip</button>
                <button type="button" id="letter-replay-btn" class="btn btn-ghost" style="display: none;">
                  Replay
                </button>
              </div>
            </div>

            <p class="letter-opening">${escapeHTML(personalize(w.salutation))}</p>

            <div id="letter-body" class="letter-body"></div>

            <div id="letter-signature-block" class="letter-signature-block">
              <div>
                <p class="signature-closing">${escapeHTML(personalize(w.closingLine))}</p>
                <p class="signature-name">${escapeHTML(personalize(w.signatureName))}</p>
              </div>
              <span class="wax-seal" aria-hidden="true">${escapeHTML(w.sealInitial || "B")}</span>
            </div>
          </article>

          ${renderFooter(w.closingSentence, "surprise", "Open Your Birthday Surprise")}
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     PAGE 5: SURPRISE (BESPOKE ARTISAN SVG CAKE & GRAND FINALE)
     -------------------------------------------------------------------------- */
  function renderBirthdayCakeSVG() {
    const topperName = escapeHTML(
      personalize(window.SITE_DATA.surprise.cakeTopperName || window.SITE_DATA.friendName)
    );

    return `
      <svg class="cake-svg" viewBox="0 0 380 320" role="img" aria-label="Artisan two-tier birthday cake with glowing candles and a celebratory topper">
        <defs>
          <linearGradient id="standGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#b98e4c"/>
            <stop offset="48%" stop-color="#f6dfa9"/>
            <stop offset="100%" stop-color="#a87c3c"/>
          </linearGradient>
          <linearGradient id="bottomTier" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f4e4c5"/>
            <stop offset="55%" stop-color="#ddc18d"/>
            <stop offset="100%" stop-color="#b98e4c"/>
          </linearGradient>
          <linearGradient id="topTier" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff8f0"/>
            <stop offset="100%" stop-color="#f2dad0"/>
          </linearGradient>
          <linearGradient id="creamDrip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fffdf9"/>
            <stop offset="100%" stop-color="#f7e5dc"/>
          </linearGradient>
          <linearGradient id="roseDrip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ead29e"/>
            <stop offset="100%" stop-color="#c39a59"/>
          </linearGradient>
          <linearGradient id="knifeBlade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="55%" stop-color="#e2e6ef"/>
            <stop offset="100%" stop-color="#b5bece"/>
          </linearGradient>
          <radialGradient id="flameGlow" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stop-color="#fffde8"/>
            <stop offset="48%" stop-color="#ffd56b"/>
            <stop offset="100%" stop-color="#ff7a3d"/>
          </radialGradient>
          <radialGradient id="flameHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(255, 224, 140, 0.55)"/>
            <stop offset="100%" stop-color="rgba(255, 224, 140, 0)"/>
          </radialGradient>
        </defs>

        <!-- Soft Ambient Ground Shadow -->
        <ellipse cx="190" cy="294" rx="108" ry="13" fill="rgba(0,0,0,0.34)" />

        <!-- Champagne Gold Pedestal Stand -->
        <rect x="172" y="250" width="36" height="38" rx="8" fill="url(#standGold)" />
        <ellipse cx="190" cy="288" rx="70" ry="11" fill="url(#standGold)" />
        <ellipse cx="190" cy="250" rx="142" ry="17" fill="url(#standGold)" />
        <ellipse cx="190" cy="247" rx="132" ry="12" fill="#fff7ea" opacity="0.52" />

        <!-- Bottom Tier -->
        <rect x="76" y="172" width="228" height="74" rx="14" fill="url(#bottomTier)" />
        <!-- Bottom Tier Cream Drips -->
        <path d="M76 184 Q96 202 116 184 T156 184 T196 184 T236 184 T276 184 Q290 194 304 184 L304 172 L76 172 Z" fill="url(#creamDrip)" />
        <!-- Gold Pearl Trim -->
        <g fill="#f5d89e">
          <circle cx="94" cy="240" r="4.2"/>
          <circle cx="114" cy="242" r="4.2"/>
          <circle cx="134" cy="243" r="4.2"/>
          <circle cx="154" cy="244" r="4.2"/>
          <circle cx="174" cy="244" r="4.2"/>
          <circle cx="194" cy="244" r="4.2"/>
          <circle cx="214" cy="244" r="4.2"/>
          <circle cx="234" cy="243" r="4.2"/>
          <circle cx="254" cy="242" r="4.2"/>
          <circle cx="274" cy="240" r="4.2"/>
          <circle cx="290" cy="238" r="3.6"/>
        </g>

        <!-- Decorative Gold Plaque on Bottom Tier -->
        <rect x="148" y="201" width="84" height="24" rx="12" fill="rgba(255,250,242,0.88)" stroke="#d9b26f" stroke-width="1.3" />
        <text x="190" y="217" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="13.5" font-style="italic" font-weight="600" fill="#5a4528">${topperName}</text>

        <!-- Top Tier Base -->
        <rect x="110" y="108" width="160" height="66" rx="12" fill="url(#topTier)" />
        <!-- Rose Frosting Drip -->
        <path d="M110 120 Q128 136 146 120 T182 120 T218 120 T270 120 L270 108 L110 108 Z" fill="url(#roseDrip)" opacity="0.92" />
        <ellipse cx="190" cy="108" rx="80" ry="11" fill="#fffaf4" />

        <!-- Piped Rosettes & Berries on Top Rim -->
        <g>
          <circle cx="122" cy="105" r="7" fill="#f3e4c6" />
          <circle cx="136" cy="103" r="5.5" fill="#b98e4c" />
          <circle cx="244" cy="103" r="5.5" fill="#b98e4c" />
          <circle cx="258" cy="105" r="7" fill="#f3e4c6" />
        </g>

        <!-- Detachable Layered Cake Slice (Slides out smoothly on Cut the Cake) -->
        <g class="cake-slice-group">
          <path d="M222 108 L270 108 L270 172 L222 172 Z" fill="#fae5da" stroke="#c39a59" stroke-width="1.4" />
          <!-- Visible Sponge & Berry Cream Layers -->
          <rect x="222" y="124" width="48" height="8" fill="#d7b775" opacity="0.82" />
          <rect x="222" y="142" width="48" height="7" fill="#f5d59c" opacity="0.88" />
          <rect x="222" y="156" width="48" height="6" fill="#d7b775" opacity="0.72" />
          <path d="M222 108 Q246 102 270 108 L270 118 Q246 124 222 118 Z" fill="#fffaf4" />
          <circle cx="248" cy="103" r="6" fill="#b98e4c" />
        </g>

        <!-- Five Tapered Birthday Candles + Flickering Flames + Post-Cut Smoke Wisps -->
        <g>
          ${[138, 164, 190, 216, 242]
            .map((x, idx) => {
              const isCenter = idx === 2;
              const yTop = isCenter ? 60 : 66;
              const h = isCenter ? 46 : 40;
              const flameY = isCenter ? 45 : 51;
              return `
                <rect x="${x - 3.8}" y="${yTop}" width="7.6" height="${h}" rx="3.5" fill="${
                  idx % 2 === 0 ? "#e7c382" : "#d7b775"
                }" />
                <line x1="${x}" y1="${yTop}" x2="${x}" y2="${yTop - 6}" stroke="#fff4e6" stroke-width="1.4" />
                <g class="cake-candle-flame" style="animation-delay: ${idx * 0.15}s;">
                  <circle cx="${x}" cy="${flameY}" r="16" fill="url(#flameHalo)" />
                  <ellipse cx="${x}" cy="${flameY}" rx="6.5" ry="10.5" fill="url(#flameGlow)" />
                  <ellipse cx="${x}" cy="${flameY + 2}" rx="2.8" ry="4.8" fill="#ffffff" opacity="0.88" />
                </g>
                <path class="cake-smoke-wisp" d="M${x} ${yTop - 8} Q${x - 5} ${yTop - 18} ${x + 3} ${yTop - 28}" fill="none" stroke="rgba(255,244,232,0.55)" stroke-width="1.6" stroke-linecap="round" />
              `;
            })
            .join("")}
        </g>

        <!-- Animated Silver Cake Knife (Glides in during Cut the Cake) -->
        <g class="cake-knife-group" aria-hidden="true">
          <path d="M236 32 L308 82 L298 94 L228 46 Z" fill="url(#knifeBlade)" stroke="#cbd2df" stroke-width="1" />
          <rect x="298" y="78" width="42" height="12" rx="6" transform="rotate(35 298 78)" fill="#d8b06c" />
        </g>
      </svg>
    `;
  }

  function renderSurprise() {
    const s = window.SITE_DATA.surprise;
    const d = window.SITE_DATA;

    return `
      <div class="page-shell page-enter">
        <div class="container">
          <header class="page-intro">
            <span class="eyebrow">${escapeHTML(s.eyebrow)}</span>
            <h1>${escapeHTML(personalize(s.title))}</h1>
            <p class="page-intro-lead">${escapeHTML(personalize(s.lead))}</p>
          </header>

          <nav class="surprise-progress" aria-label="Surprise journey progress">
            <span class="surprise-step is-active" data-surprise-step="0" aria-current="step">
              <span class="surprise-step-number">01</span><span class="surprise-step-label">The Reveal</span>
            </span>
            <span class="surprise-step" data-surprise-step="1">
              <span class="surprise-step-number">02</span><span class="surprise-step-label">Countdown</span>
            </span>
            <span class="surprise-step" data-surprise-step="2">
              <span class="surprise-step-number">03</span><span class="surprise-step-label">Celebration</span>
            </span>
            <span class="surprise-step" data-surprise-step="3">
              <span class="surprise-step-number">04</span><span class="surprise-step-label">Make a Wish</span>
            </span>
          </nav>

          <section class="surprise-stage-wrap" aria-label="Birthday surprise experience">
            <!-- Stage 1: Anticipation Intro -->
            <div id="surprise-stage-1" class="surprise-panel">
              <div class="photo-frame surprise-intro-photo">
                ${buildPhotoMarkup(s.introPhoto, s.introPhotoAlt, d.friendName)}
              </div>
              <h2>${escapeHTML(personalize(s.stage1Title))}</h2>
              <p>${escapeHTML(personalize(s.stage1Text))}</p>
              <button type="button" id="surprise-start-btn" class="btn btn-primary btn-lg">
                ${escapeHTML(s.stage1Button)}
              </button>
            </div>

            <!-- Stage 2: Animated 3-2-1 Countdown -->
            <div id="surprise-stage-2" class="surprise-panel countdown-stage is-hidden" aria-live="assertive" aria-atomic="true">
              <span class="countdown-eyebrow">Get Ready, ${escapeHTML(d.friendName)}</span>
              <div id="countdown-display" class="countdown-number">3</div>
            </div>

            <!-- Stage 4: Celebration Reveal -->
            <div id="surprise-stage-4" class="surprise-panel is-hidden" aria-live="polite">
              <span class="eyebrow">${escapeHTML(s.stage4Eyebrow)}</span>
              <h2>${escapeHTML(personalize(s.stage4Title))}</h2>
              <p>${escapeHTML(personalize(s.stage4Text))}</p>
              <button type="button" id="surprise-open-cake-btn" class="btn btn-primary btn-lg">
                ${escapeHTML(s.stage4Button)}
              </button>
            </div>

            <!-- Stage 5: Interactive Birthday Cake & Final Message -->
            <div id="surprise-stage-5" class="surprise-panel is-hidden" aria-live="polite">
              <div id="cake-scene" class="cake-scene">
                <span class="eyebrow">${escapeHTML(s.stage5Eyebrow)}</span>
                <h2>${escapeHTML(personalize(s.stage5Title))}</h2>

                <div class="cake-stage-box">
                  ${renderBirthdayCakeSVG()}
                </div>

                <p class="cake-wish-prompt">${escapeHTML(personalize(s.stage5WishPrompt))}</p>

                <div class="cake-actions">
                  <button type="button" id="cake-cut-btn" class="btn btn-primary btn-lg">
                    ${escapeHTML(s.cutButtonLabel)}
                  </button>
                  <button type="button" id="surprise-replay-btn" class="btn btn-ghost">
                    ${escapeHTML(s.replayButtonLabel)}
                  </button>
                </div>

                <div id="cake-final-message" class="cake-final-message">
                  <h3>${escapeHTML(personalize(s.finalHeading))}</h3>
                  <p>${escapeHTML(personalize(s.finalMessage))}</p>
                  <p class="cake-final-sign">${escapeHTML(personalize(s.finalSign))}</p>
                </div>
              </div>
            </div>
          </section>

          ${renderFooter(s.closingSentence, "home", "Return to Home")}
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     MOBILE DRAWER & ACTIVE NAV STATE
     -------------------------------------------------------------------------- */
  function setMobileMenu(open, { restoreFocus = true } = {}) {
    if (!mobileDrawer || !mobileMenuBtn) return;

    if (open) {
      mobileMenuPreviousFocus = document.activeElement;
      mobileDrawer.classList.add("is-open");
      mobileDrawer.setAttribute("aria-hidden", "false");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
      mobileMenuBtn.setAttribute("aria-label", "Close navigation menu");
      document.body.classList.add("no-scroll");
      if (mobileMenuClose) mobileMenuClose.focus();
      return;
    }

    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("no-scroll");
    if (restoreFocus && mobileMenuPreviousFocus && mobileMenuPreviousFocus.isConnected) {
      mobileMenuPreviousFocus.focus();
    }
    mobileMenuPreviousFocus = null;
  }

  function updateActiveNav(route) {
    document.querySelectorAll("[data-route]").forEach((el) => {
      if (el.classList.contains("nav-link") || el.classList.contains("mobile-nav-link")) {
        const isCurrent = el.dataset.route === route;
        el.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          el.setAttribute("aria-current", "page");
        } else {
          el.removeAttribute("aria-current");
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     SPA ROUTER (NEVER RELOADS DOCUMENT — KEEPS MUSIC PLAYING CONTINUOUSLY)
     -------------------------------------------------------------------------- */
  function parseRouteFromHash() {
    const raw = (window.location.hash || "#home").replace(/^#\/?/, "").trim().toLowerCase();
    return VALID_ROUTES.includes(raw) ? raw : "home";
  }

  function renderView(route) {
    window.Interactions.cleanupPageEffects();
    document.body.setAttribute("data-page", route);
    const isDarkPage = ["home", "memories", "reasons", "surprise"].includes(route);
    const pageThemeColor = route === "surprise" ? "#09090b" : isDarkPage ? "#0B0B0D" : "#fcf8f3";
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const schemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (themeMeta) themeMeta.setAttribute("content", pageThemeColor);
    if (schemeMeta) schemeMeta.setAttribute("content", isDarkPage ? "dark" : "light");
    updateActiveNav(route);

    let html = "";
    switch (route) {
      case "memories":
        html = renderMemories();
        break;
      case "reasons":
        html = renderReasons();
        break;
      case "wishes":
        html = renderWishes();
        break;
      case "surprise":
        html = renderSurprise();
        break;
      case "home":
      default:
        html = renderHome();
        break;
    }

    appView.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "auto" });

    // Move keyboard/screen-reader focus to the new page after in-app navigation.
    if (currentRoute !== null) {
      appView.focus({ preventScroll: true });
    }

    // Bind image fallbacks & scroll reveal
    window.Interactions.bindImageFallbacks(appView);
    window.Interactions.initScrollReveal(appView);

    if (route === "home") {
      const beginBtn = appView.querySelector("#begin-celebration-btn");
      if (beginBtn) {
        beginBtn.addEventListener("click", () => {
          window.AudioController.startIfNotPlaying();
          const storyEl = appView.querySelector("#home-story");
          if (storyEl) {
            storyEl.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            navigateTo("memories");
          }
        });
      }
    } else if (route === "memories") {
      window.Interactions.bindMemoriesPage(appView);
    } else if (route === "reasons") {
      window.Interactions.bindReasonsPage(appView);
    } else if (route === "wishes") {
      window.Interactions.bindWishesPage(appView);
    } else if (route === "surprise") {
      window.Interactions.bindSurprisePage(appView);
    }

    currentRoute = route;
  }

  function clearPendingTransition() {
    navigationRequestId += 1;
    if (transitionStartTimer !== null) {
      clearTimeout(transitionStartTimer);
      transitionStartTimer = null;
    }
    if (transitionEndTimer !== null) {
      clearTimeout(transitionEndTimer);
      transitionEndTimer = null;
    }
    if (transitionOverlay) transitionOverlay.classList.remove("is-visible");
  }

  function navigateTo(route, { skipTransition = false, pushHash = true } = {}) {
    const targetRoute = VALID_ROUTES.includes(route) ? route : "home";
    setMobileMenu(false, { restoreFocus: false });

    if (pushHash && window.location.hash !== `#${targetRoute}`) {
      window.location.hash = `#${targetRoute}`;
      return;
    }

    // Cancel an earlier transition before accepting a newer route request.
    // Without this guard, rapid taps could let an older timer render a stale page.
    clearPendingTransition();

    if (targetRoute === currentRoute && !skipTransition) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (skipTransition || prefersReduced || !transitionOverlay) {
      renderView(targetRoute);
      return;
    }

    const requestId = navigationRequestId;
    if (transitionMsg) {
      transitionMsg.textContent = personalize(
        (window.SITE_DATA.transitions || {})[targetRoute] || "Opening..."
      );
    }

    transitionOverlay.classList.add("is-visible");
    transitionStartTimer = setTimeout(() => {
      transitionStartTimer = null;
      if (requestId !== navigationRequestId) return;

      renderView(targetRoute);
      transitionEndTimer = setTimeout(() => {
        transitionEndTimer = null;
        if (requestId !== navigationRequestId) return;
        transitionOverlay.classList.remove("is-visible");
      }, 170);
    }, 240);
  }

  /* --------------------------------------------------------------------------
     BOOTSTRAP
     -------------------------------------------------------------------------- */
  function init() {
    applyThemeAndIdentity();
    window.AudioController.init();
    window.Interactions.initGlobalScrollUtilities();

    if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", () => setMobileMenu(true));
    if (mobileMenuClose) mobileMenuClose.addEventListener("click", () => setMobileMenu(false));
    if (mobileBackdrop) mobileBackdrop.addEventListener("click", () => setMobileMenu(false));

    document.addEventListener("keydown", (event) => {
      if (!mobileDrawer || !mobileDrawer.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        setMobileMenu(false);
        return;
      }

      if (event.key === "Tab") {
        const focusable = Array.from(
          mobileDrawer.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.getClientRects().length > 0);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("hashchange", () => {
      const nextRoute = parseRouteFromHash();
      navigateTo(nextRoute, { pushHash: false });
    });

    const initialRoute = parseRouteFromHash();
    if (!window.location.hash) {
      history.replaceState(null, "", `#${initialRoute}`);
    }
    navigateTo(initialRoute, { skipTransition: true, pushHash: false });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
