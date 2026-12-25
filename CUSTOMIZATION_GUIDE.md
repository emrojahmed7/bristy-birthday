# Customization Guide

You only need to edit **one file** for almost everything: `js/data.js`. Open it in any text editor (Notepad, TextEdit, VS Code). Keep the quotation marks and commas exactly as they are. Save, then refresh the browser.

Photos and music go in two folders. No code changes are needed for them.

---

## Step 1: Names, date and sender (`js/data.js`, section 1)

```js
fullName: "Samiya Jannat Bristy",
friendName: "Bristy",
senderName: "Emroj",
birthdayDate: "26th December",
```

These values fill in the whole site automatically. You can also use these placeholders inside any text, and they are replaced for you:

| Write this | It shows |
|---|---|
| `[FRIEND_NAME]` | the `friendName` value |
| `[FULL_NAME]` | the `fullName` value |
| `[BIRTHDAY_DATE]` | the `birthdayDate` value |
| `[SENDER_NAME]` | the `senderName` value |

## Step 2: Photos (`assets/images/`)

Copy your photos into `assets/images/` using these names:

| Where it appears | File name |
|---|---|
| Home portrait | `friend-hero.jpg` |
| Memory gallery (10 photos) | `memory-01.jpg` to `memory-10.jpg` |
| Reasons page banner | `reasons-photo.jpg` |
| Letter keepsake | `wishes-photo.jpg` |
| Surprise portrait | `surprise-photo.jpg` |

`.jpg`, `.jpeg`, `.png`, and `.webp` all work. If you use a different name or extension, change the path in `js/data.js`, for example `image: "assets/images/my-photo.png"`. Any photo you leave out simply shows a tasteful card instead.

## Step 3: The birthday song (`assets/audio/`)

1. The supplied `nuvole-bianche.mp3` is already installed in `assets/audio/`.
2. The visible player title is set by `audio.title` in `js/data.js`.
3. The initial background volume is set by `audio.defaultVolume` (`0` to `1`); it is currently a gentle 0.40.
4. To use a different authorized MP3, place it in `assets/audio/` and update `audio.src`. The player remains global and continues across SPA page navigation.

Only use music you are allowed to share.

## Step 4: Memories (`memories.items`)

Each memory is one block of text between `{` and `},`:

```js
{
  id: "mem-01",
  title: "The Beginning of Our Friendship",
  category: "Beginnings",          // groups memories into filter buttons
  date: "",                        // e.g. "Winter 2023" (leave "" to hide)
  image: "assets/images/memory-01.jpg",
  alt: "A cherished early memory of our friendship",   // read aloud to screen readers
  layout: "feature",               // feature | editorial | polaroid | tall
  shortDescription: "...",         // shown on the card
  fullDescription: "...",          // shown when the card is opened
  caption: "...",                  // short handwritten line under the story
  personalNote: ""                 // optional: a real detail in italics (see below)
}
```

**To add a memory:** copy one whole block, paste it at the end of the list, change `id` to something new (such as `mem-11`), then edit the text and photo. Its category filter appears automatically.

## Step 5: Reasons (`reasons.items`)

There are 12 cards. Each has an `icon`, a `title`, an `explanation`, a `quote`, and an optional `personalNote`.

Available icons: `heart`, `diamond`, `smile`, `feather`, `sun`, `shield`, `users`, `home`, `sparkles`, `gift`, `star`, `flower`.

**Make them personal:** the `personalNote` field is shown in handwriting under the explanation, only on that card. Write one real example there, such as a moment you remember:

```js
personalNote: "The time you ... and I still think about it.",
```

Leave it as `""` to show nothing.

## Step 6: The birthday letter (`wishes`)

- `paragraphs`: each item is one paragraph. Edit, add, or remove them freely.
- `personalNote`: an optional private line. Leave `""` to hide it. When filled, it appears just before the closing paragraph.
- `closingParagraph`: the final paragraph before the sign-off.
- `salutation`, `closingLine`, `signatureName`, `sealInitial`: the greeting and signature.
- `typingSpeedMs`: lower is faster (default `15`).
- `defaultHandwrittenMode`: `true` starts in handwriting style, `false` in classic serif. The reader can switch at any time.

## Step 7: Home, transitions and the finale

- `home`: the hero headline, greeting, the introduction paragraphs, and the four chapter cards.
- `transitions`: the short message shown while moving between chapters.
- `surprise`: each step of the finale. This includes the countdown buttons, the cake title (`cakeTopperName`), and the final message (`finalHeading`, `finalMessage`, `finalSign`).

## Step 8: Colours

- **Accent colours (simplest):** set `accentPrimary`, `accentSecondary`, or `accentDeep` in `themeOverrides` to a hex colour such as `"#b66d78"`. Leave `""` to keep the original palette.
- **Full palette:** the colours are CSS variables at the top of `css/style.css`, in the `body[data-page="..."]` blocks, one per chapter.

## Step 9: Setup hints (optional, for you only)

`showSetupHints: true` in `js/data.js` shows the exact file path under each missing photo while you are working. Set it back to `false` before sharing.

## Quick final checklist before sending

- [ ] Read every memory, reason, and letter paragraph and change anything that does not sound like you
- [ ] Photos are in `assets/images/` with the right names
- [x] Supplied song is bundled at `assets/audio/nuvole-bianche.mp3`
- [ ] `showSetupHints` is `false`
- [ ] Tested on your phone: all five chapters, the letter, and the cake
- [ ] The link opens and works after publishing
