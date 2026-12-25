# QA Report

This report covers what was checked in a real headless Chromium browser (Playwright) and what still needs a quick manual check on your own device.

## 1. Automated end-to-end journey: 38 / 38 passed

Desktop (1366 × 900) and phone (390 × 844) journeys:

| Area | Checks |
|---|---|
| Home | Hero renders; page title is personalized; no setup placeholders visible |
| Memories | All 10 cards render; category filter narrows to 2; lightbox opens; ArrowRight moves to the next memory; Escape closes it; focus returns to the card; optional personal note stays hidden when empty |
| Reasons | 12 cards; selecting card 3 shows its detail; progress counter reads "1 of 12"; Next moves to card 4; no bracket text |
| Wishes | Letter types out; Skip reveals all 7 paragraphs and the signature; Replay appears; handwritten/serif toggle updates its label; Replay restarts typing; no bracket text |
| Surprise | Start → 3-2-1 countdown → "Happy Birthday!" → reveal (about 4 s) → cake stage → Cut the Cake → final message shows; the cut button disables after use |
| Navigation | Rapid hash changes settle on the last route with no stale page; the mobile menu opens, navigates, and closes; the phone menu eyebrow shows the birthday date |
| Errors | Zero JavaScript page errors on desktop and mobile |

## 2. Responsive sweep

No horizontal scrolling on any of the five chapters at 360, 375, 390, 430, 768, 1024, 1366, or 1920 px.

## 3. Customization features

Verified in a test copy with sample values filled in:

- A `personalNote` on a reason appears only on that card.
- A `personalNote` on a memory appears in the lightbox in handwriting.
- A `personalNote` on the letter appears as its own paragraph, just before the closing paragraph, and the letter shows 8 paragraphs in total.
- `showSetupHints: true` shows the file path under missing photos; `false` hides it.

## 4. Static checks

- Every JavaScript file passes `node --check`.
- No bracketed setup text (`[YOUR…]`, `[ADD…]`, `[OPTIONAL…]`, `[Insert…]`) remains in the site.
- Undefined CSS custom properties are only the per-element values that JavaScript sets at runtime.

## 5. Changes in this release

- Replaced all setup prompts in the memories, reasons, and letter with finished copy. Optional `personalNote` fields are provided for real details.
- Photo fallback cards no longer show developer file paths unless `showSetupHints` is `true`.
- Removed the hard-coded "26th December Edition" label from the phone menu; it now comes from `birthdayDate`.
- Added a message for browsers with JavaScript turned off.
- Added CSS for the new personal-note elements.
- Rewrote README and added CUSTOMIZATION_GUIDE.md.

## 6. Not verified here (please check on your phone)

- **Final audio asset:** `nuvole-bianche.mp3` is bundled, its MP3 stream was fully decoded with FFmpeg, and its duration/codec were verified. Browser playback still requires a real user tap/click because autoplay restrictions vary by browser; confirm sound once on the target phone/desktop.
- **Real Google Fonts:** the test environment could not reach Google Fonts, so screenshots used system fallbacks. On a normal connection the editorial fonts (Cormorant Garamond, DM Sans, Caveat) load as designed.
- **Physical devices:** touch swipes in the lightbox and the feel of animations on an actual iPhone or Android phone should be tried once.
- **Other browsers:** the test ran in Chromium. Safari and Firefox are expected to behave the same, but a quick check on Safari (iPhone) is recommended, since Apple's browser can differ with audio.


## 7. Final audio integration (25 December 2026)

- Bundled the supplied Ludovico Einaudi — “Nuvole Bianche” audio as `assets/audio/nuvole-bianche.mp3`.
- Removed only the approximately 4.93-second near-silent lead-in; preserved the full musical ending.
- Verified the resulting MP3 stream decodes end-to-end and that its configured source path exists.
- Set initial background volume to 40% so the piece stays underneath the page content; visitors can adjust or mute it in the floating player.
- Confirmed by source inspection that there is one `<audio>` element outside `#app-view`, and route changes use the hash-based SPA renderer without reloading the document or replacing that element. Playback position is therefore retained across chapter navigation.
- The track loops after its full duration; browser autoplay is not forced. A visitor starts it via the player or Home page Begin button.
- A live, audible browser playback test on physical devices was not available in this environment.

## 8. Release 2 — revision and browser re-test

What changed in this release:

- **Photos optimized.** The 14 images were re-encoded to JPEG at up to 1600 px on the long side (quality 82). The camera orientation was applied first, then metadata (including any GPS location) was removed. Total image weight went from about 33 MB to about 3.7 MB. `wishes-photo.png` became `wishes-photo.jpg`, and `js/data.js` now points to it.
- **Music unchanged.** `nuvole-bianche.mp3` was not modified.
- **Writing unchanged.** No memory, reason, letter, or surprise text was edited. Only the phone-menu sub-labels moved from the HTML into `js/data.js` (`navSubtitles`), with the same wording.
- **Social previews.** Open Graph and Twitter card title and description tags were added. A preview image is not included because social platforms need an absolute image URL, which exists only after the site is published.
- **Search engines.** `noindex, nofollow` was added.
- **Theme colour.** The initial theme colour now matches the dark home page.
- **Letter speed.** `typingSpeedMs` changed from 20 to 15 (about 30 seconds instead of 40 for the whole letter). This is a setting and can be reverted in `js/data.js`.
- **Code cleanup.** Removed an unused flag (`isTransitioning`) and an unused variable (`clickedBtn`).
- **Documentation corrections.** The image guide no longer claims the photos were untouched, and the README no longer lists browsers that were not tested.

Automated browser test (Chromium, headless, real clicks, both desktop 1366×900 and phone 390×844 with touch emulation): **76 of 76 checks passed.** The checks cover all five chapters, the mobile menu, the memory filter and lightbox (keyboard and arrows), the reasons counter, the letter (skip and signature), the 3-2-1 countdown and cake cut, the confetti cleanup, no bracket placeholders, no horizontal scrolling, no broken images, no JavaScript errors, and the music-pill position at the bottom of the page.

Still not verified in this environment: real iPhone and Android devices, Safari and Firefox, real Google Fonts (the test sandbox has no internet access), and audible music playback (browsers require a user tap, and the sandbox has no audio output).

## 9. Release 3 — wishes letter and final checks

- The Wishes page now shows the new letter from Emroj (salutation "Dear Bristy,", 12 paragraphs, sign-off "With genuine gratitude, warm wishes, and a friendship I truly value," and signature "Emroj").
- Typing speed changed from 15 to 12 ms per character so the letter feels lively on a phone. Skip and Replay still work, and the speed can be changed in `js/data.js`.
- Corrected `assets/images/README_PHOTOS.txt`: it previously said the photos were untouched copies, which is not true of the current files.
- Music, memory, reasons and surprise text were not changed.
- Headless Chromium checks (phone 390×844 and desktop 1366×900): all five chapters load, the letter shows all paragraphs after Skip, no bracket placeholders remain, no horizontal scrolling, and zero JavaScript page errors.
- Still to check on a real phone: audio playback after a tap, and the handwritten font (the test sandbox has no access to Google Fonts).
