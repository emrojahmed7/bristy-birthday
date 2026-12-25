# Bristy Birthday Experience

A premium, fully static birthday keepsake for **Samiya Jannat Bristy** (birthday: **26 December**), created by **Emroj**.

It is plain **HTML, CSS, and vanilla JavaScript**. There is no build step, framework, database, account, or backend, so it runs from any folder or any static host.

> The site includes the selected photographs and the supplied **Nuvole Bianche** background track. Music starts after a user action, then continues seamlessly while moving between the five chapters. Please read every line of text in `js/data.js` before sharing, since it is written in Emroj's voice. See **CUSTOMIZATION_GUIDE.md** for a step-by-step list.

---

## 1. Project structure

```text
Bristy_Birthday_Experience/
├── index.html                 Page shell, navigation, music pill, lightbox
├── css/
│   ├── style.css              Design system, colours, typography, page layouts
│   ├── animations.css         Motion, transitions and celebration effects
│   └── responsive.css         Tablet, phone and large-screen layouts
├── js/
│   ├── data.js                ★ ALL personal text, names, dates, memories, reasons, letter
│   ├── audio.js               Persistent music player and optional sound effects
│   ├── interactions.js        Gallery, lightbox, reasons, letter and cake behaviour
│   └── app.js                 Router, page rendering, icons and cake artwork
├── assets/
│   ├── favicon.svg
│   ├── images/                Photos (see README_PHOTOS.txt)
│   └── audio/                 Nuvole Bianche (see README_AUDIO.txt)
├── README.md                  This file
├── CUSTOMIZATION_GUIDE.md     Exactly what to edit, and where
└── QA_REPORT.md               What was tested and how
```

## Image placement guide

See **IMAGE_PLACEMENT_GUIDE.md** for the exact mapping from each original photo filename to its website location, original pixel dimensions, recommended display ratio/size, and crop guidance. The selected photographs are original copies; no face editing or AI image generation was used.

## 2. Run it

**Option A (recommended): VS Code Live Server**
1. Open the `Bristy_Birthday_Experience` folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey) if needed.
3. Open `index.html` and click **Go Live** in the status bar.

**Option B: any local web server**
```bash
cd Bristy_Birthday_Experience
python3 -m http.server 8000      # then open http://localhost:8000
```

**Option C: double-click `index.html`** in a modern browser. Everything works, though Live Server gives the most consistent preview.

There is nothing to install and nothing to build.

## 3. Publish it (free)

> **Privacy:** on GitHub's free plan, Pages needs a public repository, so anyone who finds the link or repository can open the files. The site sends `noindex` so search engines skip it, but that is not a lock. Upload only `index.html`, `css/`, `js/` and `assets/`; the Markdown guides are not needed online.

### GitHub Pages
1. Create a repository, for example `bristy-birthday`.
2. Upload the **contents** of the `Bristy_Birthday_Experience` folder so that `index.html` sits at the repository root.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the URL GitHub gives you and test all five chapters before sending the link.

Netlify Drop and Cloudflare Pages also work: drag the folder in, and you get a link.

## 4. Routes

Each chapter has its own address, so links can be shared directly:

| Chapter | Address |
|---|---|
| Home | `index.html#home` |
| Memories | `index.html#memories` |
| Reasons | `index.html#reasons` |
| Wishes (letter) | `index.html#wishes` |
| Surprise | `index.html#surprise` |

Unknown hashes fall back to Home.

## 5. Accessibility and comfort

- Keyboard friendly: Tab through everything, use arrow keys in the memory lightbox, and press Escape to close menus and dialogs.
- Respects **reduced motion**: the letter appears in full, the celebration is skipped, and transitions are minimal.
- Works on touch screens: swipe left or right in the memory lightbox, and use the slide-out menu on phones.
- Screen-reader labels, live regions, and focus return are included.
- Missing photos show elegant fallback cards. The bundled background track plays after the visitor presses Play or Begin; browser autoplay rules are respected.

## 6. Browser support

Built with standard HTML, CSS and JavaScript. It was tested in Chromium on desktop and phone-sized screens. Other browsers (Safari on iPhone, Firefox, Edge, Samsung Internet) are expected to work but were not tested in this build, so please try the link once on the phone you will use. Fonts come from Google Fonts and fall back to system serif and sans-serif fonts if the font service cannot be reached.

## 7. Troubleshooting

- **A photo shows a plain card instead of your picture:** the filename or extension in `js/data.js` must match the file in `assets/images/` exactly. Filenames are case-sensitive on most hosts.
- **Music does not play:** confirm `assets/audio/nuvole-bianche.mp3` is present, then press Play once. Browsers block unrequested autoplay, so the first playback needs a tap or click.
- **I want to see where photos should go:** set `showSetupHints: true` in `js/data.js`. Photo cards will then show the path to add. Set it back to `false` before sharing.
- **Text looks different:** the page uses Google Fonts. Offline, the browser uses the fallback fonts.

## 8. Credits

Built as a close-friend birthday keepsake by **Emroj** for **Samiya Jannat Bristy**. Use only photographs and music you have the right to share.
