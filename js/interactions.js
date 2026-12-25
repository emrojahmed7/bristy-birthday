/**
 * ============================================================================
 * PAGE INTERACTIONS & ANIMATION CONTROLLERS (js/interactions.js)
 * ============================================================================
 * Handles:
 *  - Global reading progress bar, back-to-top button, and scroll-reveal observer
 *  - Memories category filtering & accessible keyboard/touch Lightbox modal
 *  - Reasons interactive appreciation cards with read counter & Prev/Next flow
 *  - Wishes typewriter letter with Handwritten/Serif toggle, progress, Skip & Replay
 *  - Surprise 5-stage celebration, balloons, confetti, sparkles & cake cutting
 * ============================================================================
 */

window.Interactions = (() => {
  let activeTimers = [];
  let activeCelebrationOverlay = null;
  let revealObserver = null;

  // Lightbox state
  let lightboxMemories = [];
  let lightboxIndex = 0;
  let lightboxInitialized = false;
  let lastFocusedTrigger = null;
  let closeLightboxHandler = null;
  let lightboxBackgroundSnapshot = [];

  function registerTimer(id) {
    activeTimers.push(id);
    return id;
  }

  function clearTimers() {
    activeTimers.forEach((id) => clearTimeout(id));
    activeTimers = [];
  }

  function clearCelebrationOverlay() {
    if (activeCelebrationOverlay && activeCelebrationOverlay.parentNode) {
      activeCelebrationOverlay.parentNode.removeChild(activeCelebrationOverlay);
    }
    activeCelebrationOverlay = null;
    document.body.classList.remove("is-celebrating");
  }

  function cleanupPageEffects() {
    clearTimers();
    clearCelebrationOverlay();
    if (window.AudioController && typeof window.AudioController.cancelChimes === "function") {
      window.AudioController.cancelChimes();
    }

    // A gallery dialog is global (outside the SPA view), so close it before
    // replacing a route. This prevents an invisible page change behind a modal.
    if (typeof closeLightboxHandler === "function") {
      closeLightboxHandler({ restoreFocus: false });
    }

    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
  }

  /* --------------------------------------------------------------------------
     GLOBAL SCROLL UTILITIES (Reading Progress + Back to Top + Scroll Reveal)
     -------------------------------------------------------------------------- */
  function initGlobalScrollUtilities() {
    const progressEl = document.getElementById("reading-progress");
    const backToTopBtn = document.getElementById("back-to-top");

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progressEl) {
        progressEl.style.width = `${pct}%`;
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle("is-visible", scrollTop > 320);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initScrollReveal(container) {
    const targets = container.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     GRACEFUL IMAGE FALLBACK BINDER (No Inline onerror Needed)
     -------------------------------------------------------------------------- */
  function bindImageFallbacks(container) {
    const images = container.querySelectorAll("img[data-fallback-img]");
    images.forEach((img) => {
      const showFallback = () => {
        img.style.display = "none";
        const fallback = img.nextElementSibling;
        if (fallback && fallback.classList.contains("photo-fallback")) {
          fallback.style.display = "flex";
        }
      };

      const markLoaded = () => {
        img.classList.add("is-loaded");
      };

      img.addEventListener("error", showFallback, { once: true });
      img.addEventListener("load", markLoaded, { once: true });

      // Handle images that already failed or finished before listeners attached
      if (img.complete) {
        if (img.naturalWidth === 0) {
          showFallback();
        } else {
          markLoaded();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     MEMORIES PAGE: CATEGORY FILTERS & ACCESSIBLE LIGHTBOX
     -------------------------------------------------------------------------- */
  function initLightboxOnce() {
    if (lightboxInitialized) return;

    const lightbox = document.getElementById("memory-lightbox");
    const backdrop = document.getElementById("lightbox-backdrop");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const dialog = lightbox ? lightbox.querySelector(".lightbox-dialog") : null;

    if (!lightbox || !dialog) return;
    lightboxInitialized = true;

    const restoreBackground = () => {
      lightboxBackgroundSnapshot.forEach(({ element, inert: wasInert, ariaHidden }) => {
        element.inert = wasInert;
        if (ariaHidden === null) element.removeAttribute("aria-hidden");
        else element.setAttribute("aria-hidden", ariaHidden);
      });
      lightboxBackgroundSnapshot = [];
    };

    const close = ({ restoreFocus = true } = {}) => {
      if (!lightbox.classList.contains("is-open")) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      restoreBackground();

      if (restoreFocus && lastFocusedTrigger && lastFocusedTrigger.isConnected &&
          typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
      lastFocusedTrigger = null;
      lightboxMemories = [];
      lightboxIndex = 0;
    };
    closeLightboxHandler = close;

    const goPrev = () => {
      if (!lightboxMemories.length) return;
      lightboxIndex = (lightboxIndex - 1 + lightboxMemories.length) % lightboxMemories.length;
      renderLightboxItem();
    };

    const goNext = () => {
      if (!lightboxMemories.length) return;
      lightboxIndex = (lightboxIndex + 1) % lightboxMemories.length;
      renderLightboxItem();
    };

    if (backdrop) backdrop.addEventListener("click", () => close());
    if (closeBtn) closeBtn.addEventListener("click", () => close());
    if (prevBtn) prevBtn.addEventListener("click", goPrev);
    if (nextBtn) nextBtn.addEventListener("click", goNext);

    // Keep keyboard focus inside the modal and support conventional gallery keys.
    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === "Tab") {
        const focusable = Array.from(
          dialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.getClientRects().length > 0);
        if (!focusable.length) {
          event.preventDefault();
          dialog.focus();
          return;
        }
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

    // Touch swipe support for mobile lightbox browsing.
    let touchStartX = 0;
    let touchStartY = 0;
    dialog.addEventListener("touchstart", (event) => {
      if (event.changedTouches && event.changedTouches[0]) {
        touchStartX = event.changedTouches[0].clientX;
        touchStartY = event.changedTouches[0].clientY;
      }
    }, { passive: true });
    dialog.addEventListener("touchend", (event) => {
      if (!event.changedTouches || !event.changedTouches[0]) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx > 0) goPrev();
        else goNext();
      }
    }, { passive: true });
  }

  function renderLightboxItem() {
    const item = lightboxMemories[lightboxIndex];
    if (!item) return;

    const { personalize, buildPhotoMarkup } = window.AppHelpers;
    const imageWrap = document.getElementById("lightbox-image-wrap");
    const categoryEl = document.getElementById("lightbox-category");
    const dateEl = document.getElementById("lightbox-date");
    const titleEl = document.getElementById("lightbox-title");
    const descEl = document.getElementById("lightbox-description");
    const captionEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");
    const noteEl = document.getElementById("lightbox-note");

    if (imageWrap) {
      imageWrap.innerHTML = buildPhotoMarkup(item.image, item.alt, item.title);
      bindImageFallbacks(imageWrap);
    }
    if (categoryEl) categoryEl.textContent = item.category || "";
    if (dateEl) dateEl.textContent = personalize(item.date || "");
    if (titleEl) titleEl.textContent = personalize(item.title || "");
    if (descEl) descEl.textContent = personalize(item.fullDescription || "");
    if (captionEl) captionEl.textContent = item.caption ? `“${personalize(item.caption)}”` : "";
    if (noteEl) {
      noteEl.textContent = personalize(item.personalNote || "");
      noteEl.hidden = !item.personalNote;
    }
    if (counterEl) counterEl.textContent = `${lightboxIndex + 1} / ${lightboxMemories.length}`;
  }

  function openLightbox(items, index, triggerEl) {
    initLightboxOnce();
    const lightbox = document.getElementById("memory-lightbox");
    if (!lightbox || !Array.isArray(items) || !items.length) return;

    lightboxMemories = items;
    lightboxIndex = Math.max(0, Math.min(index, items.length - 1));
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderLightboxItem();

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    // Make the rest of the interface unavailable to assistive technology and
    // keyboard navigation while the modal is open.
    const targets = [
      document.getElementById("site-header"),
      document.getElementById("app-view"),
      document.getElementById("music-player"),
      document.getElementById("back-to-top")
    ].filter(Boolean);
    lightboxBackgroundSnapshot = targets.map((el) => ({
      element: el,
      inert: Boolean(el.inert),
      ariaHidden: el.getAttribute("aria-hidden")
    }));
    targets.forEach((el) => {
      el.inert = true;
      el.setAttribute("aria-hidden", "true");
    });

    const closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function bindMemoriesPage(container) {
    const allItems = window.SITE_DATA.memories.items || [];
    const filterButtons = container.querySelectorAll(".filter-pill");
    const grid = container.querySelector("#memories-grid");

    if (!grid) return;

    const attachCardClicks = (visibleItems) => {
      const cards = grid.querySelectorAll(".memory-card");
      cards.forEach((card, idx) => {
        const triggerOpen = () => openLightbox(visibleItems, idx, card);
        card.addEventListener("click", triggerOpen);
        card.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            triggerOpen();
          }
        });
      });
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selectedCategory = btn.dataset.category;
        filterButtons.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-pressed", String(isCurrent));
        });

        const filtered =
          selectedCategory === "All"
            ? allItems
            : allItems.filter((item) => item.category === selectedCategory);

        grid.innerHTML = window.AppHelpers.buildMemoryCardsMarkup(filtered);
        bindImageFallbacks(grid);
        attachCardClicks(filtered);
        initScrollReveal(grid);
      });
    });

    attachCardClicks(allItems);
  }

  /* --------------------------------------------------------------------------
     REASONS PAGE: INTERACTIVE APPRECIATION CARDS + SPOTLIGHT NAVIGATION
     -------------------------------------------------------------------------- */
  function bindReasonsPage(container) {
    const reasons = window.SITE_DATA.reasons.items || [];
    const cards = Array.from(container.querySelectorAll(".reason-topic-card"));
    const detailPanel = container.querySelector("#reason-detail-panel");
    const readCounterEl = container.querySelector("#reasons-read-counter");

    if (!cards.length || !detailPanel) return;

    const visitedIds = new Set();
    let currentIdx = -1;

    const updateReadCounter = () => {
      if (readCounterEl) {
        readCounterEl.textContent = `${visitedIds.size} of ${reasons.length} explored`;
      }
    };

    const showReasonByIndex = (idx, shouldScroll = false) => {
      if (idx < 0 || idx >= reasons.length) return;
      currentIdx = idx;
      const selected = reasons[idx];

      visitedIds.add(selected.id);
      updateReadCounter();

      cards.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-pressed", String(active));
        if (visitedIds.has(reasons[i].id)) {
          btn.classList.add("is-visited");
        }
      });

      const { escapeHTML, personalize, getIconSVG } = window.AppHelpers;
      const numLabel = String(idx + 1).padStart(2, "0");

      detailPanel.innerHTML = `
        <div class="reason-active-content">
          <div class="reason-detail-header">
            <span class="reason-detail-icon" aria-hidden="true">${getIconSVG(selected.icon)}</span>
            <div>
              <span class="reason-detail-kicker">Reason ${numLabel} of ${String(reasons.length).padStart(2, "0")}</span>
              <h3 class="reason-detail-title">${escapeHTML(personalize(selected.title))}</h3>
            </div>
          </div>
          <p class="reason-detail-text">${escapeHTML(personalize(selected.explanation))}</p>
          ${
            selected.personalNote
              ? `<p class="reason-detail-note">${escapeHTML(personalize(selected.personalNote))}</p>`
              : ""
          }
          ${
            selected.quote
              ? `<p class="reason-detail-quote">“${escapeHTML(personalize(selected.quote))}”</p>`
              : ""
          }
          <div class="reason-detail-nav">
            <button type="button" class="btn btn-ghost reason-step-btn" id="reason-prev-btn" aria-label="Previous reason">
              &#8592; Previous
            </button>
            <button type="button" class="btn btn-ghost reason-step-btn" id="reason-next-btn" aria-label="Next reason">
              Next &#8594;
            </button>
          </div>
        </div>
      `;

      const prevBtn = detailPanel.querySelector("#reason-prev-btn");
      const nextBtn = detailPanel.querySelector("#reason-next-btn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          showReasonByIndex((currentIdx - 1 + reasons.length) % reasons.length, false);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          showReasonByIndex((currentIdx + 1) % reasons.length, false);
        });
      }

      if (shouldScroll && window.innerWidth < 1025) {
        detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    };

    cards.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        showReasonByIndex(idx, true);
      });
    });

    updateReadCounter();
  }

  /* --------------------------------------------------------------------------
     WISHES PAGE: HEARTFELT TYPEWRITER LETTER + HANDWRITING STYLE TOGGLE
     -------------------------------------------------------------------------- */
  function bindWishesPage(container) {
    const wishes = window.SITE_DATA.wishes;
    const paragraphs = window.AppHelpers.getLetterParagraphs();
    const letterSheet = container.querySelector("#letter-sheet");
    const bodyEl = container.querySelector("#letter-body");
    const sigBlock = container.querySelector("#letter-signature-block");
    const skipBtn = container.querySelector("#letter-skip-btn");
    const replayBtn = container.querySelector("#letter-replay-btn");
    const fontToggleBtn = container.querySelector("#letter-font-toggle");
    const progressFill = container.querySelector("#letter-typing-progress");

    if (!bodyEl || !sigBlock) return;

    const totalChars = paragraphs.reduce((sum, p) => sum + p.length, 0) || 1;
    let isFinished = false;
    let runToken = 0;

    // Handwritten / Classic Serif toggle
    if (fontToggleBtn && letterSheet) {
      const updateFontLabel = () => {
        const isHand = letterSheet.classList.contains("is-handwritten");
        fontToggleBtn.textContent = isHand ? "Classic Serif" : "Handwritten Style";
        fontToggleBtn.setAttribute("aria-pressed", String(isHand));
      };

      fontToggleBtn.addEventListener("click", () => {
        letterSheet.classList.toggle("is-handwritten");
        updateFontLabel();
      });

      updateFontLabel();
    }

    const setLetterProgress = (charsTyped) => {
      if (!progressFill) return;
      const pct = Math.min(100, Math.round((charsTyped / totalChars) * 100));
      progressFill.style.width = `${pct}%`;
    };

    const revealCompleteLetter = () => {
      runToken += 1;
      isFinished = true;
      clearTimers();

      bodyEl.innerHTML = paragraphs
        .map((text) => `<p class="letter-paragraph">${window.AppHelpers.escapeHTML(text)}</p>`)
        .join("");

      setLetterProgress(totalChars);
      sigBlock.classList.add("is-revealed");
      if (skipBtn) skipBtn.style.display = "none";
      if (replayBtn) replayBtn.style.display = "inline-flex";
    };

    const startTypewriter = () => {
      runToken += 1;
      const currentToken = runToken;
      isFinished = false;
      clearTimers();

      bodyEl.innerHTML = "";
      setLetterProgress(0);
      sigBlock.classList.remove("is-revealed");
      if (skipBtn) skipBtn.style.display = "inline-flex";
      if (replayBtn) replayBtn.style.display = "none";

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        revealCompleteLetter();
        return;
      }

      const speed = typeof wishes.typingSpeedMs === "number" ? wishes.typingSpeedMs : 20;
      let pIdx = 0;
      let cIdx = 0;
      let typedSoFar = 0;
      let currentP = null;

      const cursorEl = document.createElement("span");
      cursorEl.className = "typing-cursor";
      cursorEl.setAttribute("aria-hidden", "true");

      const typeNext = () => {
        if (currentToken !== runToken || isFinished) return;

        if (pIdx >= paragraphs.length) {
          if (cursorEl.parentNode) cursorEl.parentNode.removeChild(cursorEl);
          isFinished = true;
          setLetterProgress(totalChars);
          sigBlock.classList.add("is-revealed");
          if (skipBtn) skipBtn.style.display = "none";
          if (replayBtn) replayBtn.style.display = "inline-flex";
          return;
        }

        if (cIdx === 0) {
          currentP = document.createElement("p");
          currentP.className = "letter-paragraph";
          bodyEl.appendChild(currentP);
        }

        const currentText = paragraphs[pIdx];
        cIdx += 1;
        typedSoFar += 1;
        currentP.textContent = currentText.slice(0, cIdx);
        currentP.appendChild(cursorEl);
        setLetterProgress(typedSoFar);

        if (cIdx < currentText.length) {
          const ch = currentText[cIdx - 1];
          const pauseExtra =
            ch === "." || ch === "!" || ch === "?" ? 120 : ch === "," || ch === "—" ? 48 : 0;
          registerTimer(setTimeout(typeNext, speed + pauseExtra));
        } else {
          pIdx += 1;
          cIdx = 0;
          registerTimer(setTimeout(typeNext, 290));
        }
      };

      registerTimer(setTimeout(typeNext, 240));
    };

    if (skipBtn) skipBtn.addEventListener("click", revealCompleteLetter);
    if (replayBtn) replayBtn.addEventListener("click", startTypewriter);

    startTypewriter();
  }

  /* --------------------------------------------------------------------------
     SURPRISE PAGE: GRAND FINALE CELEBRATION & INTERACTIVE CAKE CUTTING
     -------------------------------------------------------------------------- */
  function spawnCelebrationEffects() {
    document.body.classList.add("is-celebrating");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (activeCelebrationOverlay && activeCelebrationOverlay.parentNode) {
      activeCelebrationOverlay.parentNode.removeChild(activeCelebrationOverlay);
    }

    const overlay = document.createElement("div");
    overlay.className = "celebration-overlay";
    overlay.setAttribute("aria-hidden", "true");

    const isMobile = window.innerWidth < 768;

    // 1. Warm Champagne Fairy Lights along the top
    const lightsBar = document.createElement("div");
    lightsBar.className = "fairy-lights-bar";
    const bulbCount = isMobile ? 10 : 18;
    for (let i = 0; i < bulbCount; i += 1) {
      const bulb = document.createElement("span");
      bulb.className = "fairy-bulb";
      bulb.style.animationDelay = `${(i % 4) * 0.35}s`;
      lightsBar.appendChild(bulb);
    }
    overlay.appendChild(lightsBar);

    const palette = ["#e8cc91", "#d6b36a", "#f5ead2", "#c9a875", "#fff3d8", "#b88e55"];

    // 2. Rising Shaded Balloons
    const balloonCount = isMobile ? 10 : 16;
    for (let i = 0; i < balloonCount; i += 1) {
      const balloon = document.createElement("div");
      balloon.className = "balloon-item";
      balloon.style.left = `${4 + Math.random() * 90}%`;
      balloon.style.background = palette[i % palette.length];
      balloon.style.setProperty("--dur", `${4.6 + Math.random() * 2.1}s`);
      balloon.style.setProperty("--sway", `${(Math.random() - 0.5) * 65}px`);
      balloon.style.animationDelay = `${Math.random() * 1.0}s`;
      overlay.appendChild(balloon);
    }

    // 3. Falling Confetti & Gold Ribbons
    const confettiCount = isMobile ? 30 : 52;
    for (let i = 0; i < confettiCount; i += 1) {
      const piece = document.createElement("div");
      piece.className = `confetti-item${i % 3 === 0 ? " is-round" : ""}`;
      piece.style.left = `${Math.random() * 98}%`;
      piece.style.background = palette[i % palette.length];
      piece.style.setProperty("--dur", `${3.4 + Math.random() * 2.2}s`);
      piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 115}px`);
      piece.style.animationDelay = `${Math.random() * 1.1}s`;
      overlay.appendChild(piece);
    }

    // 4. Shimmering Four-Point Sparkles
    const sparkleCount = isMobile ? 12 : 22;
    for (let i = 0; i < sparkleCount; i += 1) {
      const star = document.createElement("span");
      star.className = "float-sparkle";
      star.textContent = i % 2 === 0 ? "✦" : "✧";
      star.style.left = `${6 + Math.random() * 88}%`;
      star.style.top = `${26 + Math.random() * 58}%`;
      star.style.setProperty("--dur", `${3.6 + Math.random() * 1.9}s`);
      star.style.setProperty("--travel-y", `${-150 - Math.random() * 160}px`);
      star.style.setProperty("--travel-x", `${(Math.random() - 0.5) * 90}px`);
      star.style.animationDelay = `${Math.random() * 0.85}s`;
      overlay.appendChild(star);
    }

    document.body.appendChild(overlay);
    activeCelebrationOverlay = overlay;

    registerTimer(
      setTimeout(() => {
        if (overlay) overlay.classList.add("is-fading");
      }, 4900)
    );

    registerTimer(
      setTimeout(() => {
        if (overlay && overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
        if (activeCelebrationOverlay === overlay) {
          activeCelebrationOverlay = null;
        }
      }, 5900)
    );
  }

  function bindSurprisePage(container) {
    const stage1 = container.querySelector("#surprise-stage-1");
    const stage2 = container.querySelector("#surprise-stage-2");
    const stage4 = container.querySelector("#surprise-stage-4");
    const stage5 = container.querySelector("#surprise-stage-5");

    const startBtn = container.querySelector("#surprise-start-btn");
    const countdownDisplay = container.querySelector("#countdown-display");
    const openCakeBtn = container.querySelector("#surprise-open-cake-btn");
    const cutCakeBtn = container.querySelector("#cake-cut-btn");
    const replayBtn = container.querySelector("#surprise-replay-btn");
    const cakeScene = container.querySelector("#cake-scene");
    const finalMsg = container.querySelector("#cake-final-message");

    if (!stage1 || !stage2 || !stage4 || !stage5) return;

    let isRunningCountdown = false;

    const progressSteps = Array.from(container.querySelectorAll("[data-surprise-step]"));
    const stageOrder = [stage1, stage2, stage4, stage5];

    const showOnlyStage = (target) => {
      stageOrder.forEach((panel) => {
        panel.classList.toggle("is-hidden", panel !== target);
      });

      const activeIndex = stageOrder.indexOf(target);
      progressSteps.forEach((step, index) => {
        const isActive = index === activeIndex;
        const isComplete = index < activeIndex;
        step.classList.toggle("is-active", isActive);
        step.classList.toggle("is-complete", isComplete);
        if (isActive) {
          step.setAttribute("aria-current", "step");
        } else {
          step.removeAttribute("aria-current");
        }
      });
    };

    const runCountdownAndCelebrate = () => {
      if (isRunningCountdown) return;
      isRunningCountdown = true;

      clearTimers();
      window.AudioController.startIfNotPlaying();
      if (typeof window.AudioController.unlockChimes === "function") {
        window.AudioController.unlockChimes();
      }
      showOnlyStage(stage2);

      const steps = [
        { label: "3", isWord: false, freq: 440 },
        { label: "2", isWord: false, freq: 493.88 },
        { label: "1", isWord: false, freq: 587.33 },
        { label: "Happy Birthday!", isWord: true, freq: 783.99 }
      ];

      steps.forEach((step, idx) => {
        registerTimer(
          setTimeout(() => {
            if (!countdownDisplay) return;
            countdownDisplay.className = `countdown-number${step.isWord ? " is-word" : ""}`;
            countdownDisplay.textContent = step.label;
            // Force reflow so the pop animation replays cleanly on every step
            void countdownDisplay.offsetWidth;
            countdownDisplay.classList.add("countdown-pop");

            if (step.isWord) {
              window.AudioController.playCelebrationChord();
              spawnCelebrationEffects();
              registerTimer(
                setTimeout(() => {
                  isRunningCountdown = false;
                  showOnlyStage(stage4);
                }, 1200)
              );
            } else {
              window.AudioController.playSoftChime(step.freq, 0.22);
            }
          }, idx * 960)
        );
      });
    };

    if (startBtn) {
      startBtn.addEventListener("click", runCountdownAndCelebrate);
    }

    if (openCakeBtn) {
      openCakeBtn.addEventListener("click", () => {
        showOnlyStage(stage5);
        window.AudioController.playSoftChime(659.25, 0.28);
      });
    }

    if (cutCakeBtn && cakeScene && finalMsg) {
      cutCakeBtn.addEventListener("click", () => {
        if (cakeScene.classList.contains("is-cut")) return;
        cakeScene.classList.add("is-cut");
        cutCakeBtn.disabled = true;
        cutCakeBtn.textContent = window.SITE_DATA.surprise.cutDoneLabel || "Wish Made & Cake Cut";
        window.AudioController.playCelebrationChord();
        spawnCelebrationEffects();

        registerTimer(
          setTimeout(() => {
            finalMsg.classList.add("is-visible");
            finalMsg.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }, 850)
        );
      });
    }

    if (replayBtn && cakeScene && finalMsg && cutCakeBtn) {
      replayBtn.addEventListener("click", () => {
        isRunningCountdown = false;
        clearTimers();
        clearCelebrationOverlay();
        if (window.AudioController && typeof window.AudioController.cancelChimes === "function") {
          window.AudioController.cancelChimes();
        }
        cakeScene.classList.remove("is-cut");
        finalMsg.classList.remove("is-visible");
        cutCakeBtn.disabled = false;
        cutCakeBtn.textContent = window.SITE_DATA.surprise.cutButtonLabel || "Cut the Cake";
        showOnlyStage(stage1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  return {
    cleanupPageEffects,
    initGlobalScrollUtilities,
    initScrollReveal,
    bindImageFallbacks,
    bindMemoriesPage,
    bindReasonsPage,
    bindWishesPage,
    bindSurprisePage
  };
})();
