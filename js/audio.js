/**
 * ============================================================================
 * GLOBAL CONTINUOUS AUDIO CONTROLLER (js/audio.js)
 * ============================================================================
 * Controls ONE persistent <audio id="global-bg-audio"> element outside the
 * SPA view container so the birthday song never restarts when navigating:
 *   Home -> Memories -> Reasons -> Wishes -> Surprise
 * ============================================================================
 */

window.AudioController = (() => {
  let audioEl = null;
  let playerEl = null;
  let toggleBtn = null;
  let muteBtn = null;
  let volumeSlider = null;
  let statusText = null;

  let isMissing = false;
  let hasStartedOnce = false;
  let webAudioCtx = null;
  let chimeTimers = [];

  function clearChimeTimers() {
    chimeTimers.forEach((timerId) => clearTimeout(timerId));
    chimeTimers = [];
  }

  function init() {
    const config = (window.SITE_DATA && window.SITE_DATA.audio) || {};

    audioEl = document.getElementById("global-bg-audio");
    playerEl = document.getElementById("music-player");
    toggleBtn = document.getElementById("music-toggle-btn");
    muteBtn = document.getElementById("music-mute-btn");
    volumeSlider = document.getElementById("music-volume-slider");
    statusText = document.getElementById("music-status-text");

    if (!audioEl || !playerEl) return;

    const initialVolume =
      typeof config.defaultVolume === "number"
        ? Math.min(1, Math.max(0, config.defaultVolume))
        : 0.40;

    audioEl.src = config.src || "assets/audio/nuvole-bianche.mp3";
    audioEl.volume = initialVolume;

    if (volumeSlider) {
      volumeSlider.value = String(initialVolume);
    }

    if (statusText) {
      statusText.textContent = config.title || "Nuvole Bianche";
    }

    audioEl.addEventListener("canplay", () => {
      isMissing = false;
      playerEl.classList.remove("is-missing");
      syncUI();
    });

    audioEl.addEventListener("play", () => {
      hasStartedOnce = true;
      isMissing = false;
      playerEl.classList.remove("is-missing");
      syncUI();
    });

    audioEl.addEventListener("pause", syncUI);
    audioEl.addEventListener("volumechange", syncUI);

    audioEl.addEventListener("error", () => {
      isMissing = true;
      playerEl.classList.add("is-missing");
      if (statusText) {
        statusText.textContent = "Music Optional";
        statusText.title = "Check that assets/audio/nuvole-bianche.mp3 is present and readable.";
      }
      syncUI();
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", togglePlay);
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", toggleMute);
    }

    if (volumeSlider) {
      volumeSlider.addEventListener("input", (event) => {
        const nextVol = parseFloat(event.target.value);
        if (Number.isNaN(nextVol)) return;
        audioEl.volume = Math.min(1, Math.max(0, nextVol));
        if (nextVol > 0 && audioEl.muted) {
          audioEl.muted = false;
        }
        syncUI();
      });
    }

    syncUI();
  }

  /**
   * Starts playback on a valid user gesture without restarting if already playing.
   */
  function startIfNotPlaying() {
    if (!audioEl || isMissing) return;
    if (!audioEl.paused) return;

    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Autoplay blocked or file not yet added — keep UI graceful
        syncUI();
      });
    }
  }

  function togglePlay() {
    if (!audioEl) return;

    if (isMissing) {
      if (statusText) {
        statusText.textContent = "Add MP3 in assets/audio";
      }
      return;
    }

    if (audioEl.paused) {
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          syncUI();
        });
      }
    } else {
      audioEl.pause();
    }
  }

  function toggleMute() {
    if (!audioEl) return;
    audioEl.muted = !audioEl.muted;
    syncUI();
  }

  function isMuted() {
    return audioEl ? audioEl.muted || audioEl.volume === 0 : false;
  }

  function syncUI() {
    if (!audioEl || !playerEl) return;

    const playing = !audioEl.paused && !audioEl.ended && !isMissing;
    const muted = audioEl.muted || audioEl.volume === 0;

    playerEl.classList.toggle("is-playing", playing);
    playerEl.classList.toggle("is-muted", muted);

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(playing));
      toggleBtn.setAttribute(
        "aria-label",
        playing ? "Pause background music" : "Play background music"
      );
    }

    if (muteBtn) {
      muteBtn.setAttribute("aria-pressed", String(muted));
      muteBtn.setAttribute(
        "aria-label",
        muted ? "Unmute background music" : "Mute background music"
      );
    }

    if (statusText && !isMissing) {
      const baseTitle = (window.SITE_DATA && window.SITE_DATA.audio.title) || "Nuvole Bianche";
      statusText.textContent = playing
        ? `Playing · ${baseTitle}`
        : hasStartedOnce
        ? "Paused"
        : baseTitle;
    }
  }

  /**
   * Soft, warm Web Audio chime for the Surprise countdown and cake cutting.
   * Respects mute state and never interrupts or restarts the background song.
   */
  function playSoftChime(frequency = 523.25, duration = 0.24) {
    if (isMuted()) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!webAudioCtx) {
        webAudioCtx = new AudioCtx();
      }
      if (webAudioCtx.state === "suspended") {
        const resumePromise = webAudioCtx.resume();
        if (resumePromise && typeof resumePromise.catch === "function") {
          resumePromise.catch(() => {});
        }
      }

      const now = webAudioCtx.currentTime;
      const osc = webAudioCtx.createOscillator();
      const gain = webAudioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(webAudioCtx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.03);
    } catch {
      // Gracefully ignore if Web Audio API is unavailable
    }
  }

  /**
   * Initialize/resume Web Audio directly from a user gesture. Browsers may
   * block a context first created later inside a countdown timer.
   */
  function unlockChimes() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!webAudioCtx) webAudioCtx = new AudioCtx();
      if (webAudioCtx.state === "suspended") {
        const resumePromise = webAudioCtx.resume();
        if (resumePromise && typeof resumePromise.catch === "function") {
          resumePromise.catch(() => {});
        }
      }
    } catch {
      // Sound effects are optional; the visual celebration remains complete.
    }
  }

  /**
   * Gentle celebratory arpeggio chord when the surprise reveals or cake is cut.
   */
  function playCelebrationChord() {
    if (isMuted()) return;
    clearChimeTimers();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const timerId = setTimeout(() => {
        chimeTimers = chimeTimers.filter((id) => id !== timerId);
        playSoftChime(freq, 0.34);
      }, idx * 75);
      chimeTimers.push(timerId);
    });
  }

  function cancelChimes() {
    clearChimeTimers();
  }

  return {
    init,
    startIfNotPlaying,
    togglePlay,
    toggleMute,
    playSoftChime,
    playCelebrationChord,
    unlockChimes,
    cancelChimes
  };
})();
