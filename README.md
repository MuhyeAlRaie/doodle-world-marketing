# Doodle World — Marketing Website (Bilingual EN / العربية)

A premium, fully static, single-page marketing site for **Doodle World by Vortigate**.
No build step, no external requests (no CDNs, web fonts, analytics or third-party assets) —
everything ships in this folder.

## Folder structure

```
marketing/
├── index.html                  ← the whole page (all copy injected from data.js)
├── css/styles.css              ← styling (palette variables, RTL-aware, responsive)
├── js/data.js                  ← ALL site text: window.DW_STRINGS = { en, ar }
├── js/main.js                  ← i18n engine, language toggle, FAQ, reveal animations, contact rendering
├── config/contact.config.json  ← your contact details (see below)
└── assets/                     ← your images (optional, see below)
    ├── hero.png
    ├── worlds/  magical-garden.webp · underwater-adventure.webp · outer-space.webp
    └── gallery/ gallery-1.jpg … gallery-6.jpg
```

## 0. Prices (edit before publishing)

All prices live in **one place**: `window.DW_PRICING` at the top of `js/data.js`
(numbers only — the currency symbol is set in `currency`, per language: `{ en: "JD ", ar: "د.أ " }`). The values shipped are
**placeholders**:

| Plan | Field | Placeholder |
|---|---|---|
| Ready Worlds | `ready.day` / `ready.month` / `ready.year` | 35 / 105 / 1050 (JOD) |
| Your Own World & Story | `custom.setup` (one-time, includes the first month) / `custom.month` / `custom.year` | 1050 / 140 / 1400 (JOD) |
| Your Creative Team | `team.from` (per month) / `team.worlds` / `team.stories` (per month) | 1750 / 2 / 4 (JOD) |

The plan names, features and notes (both languages) are under `pricing` in `js/data.js`.
`currencyNote` is the line under the plans.

## 0b. Design & fonts

Hand-drawn "sketchbook" design (v2): colorful sections with cloud edges, ink outlines, paper texture.
Fonts are bundled in `assets/fonts/` (all SIL Open Font License, no external requests):
Caveat Brush + Gochi Hand + Baloo 2 (English), Marhey + Baloo Bhaijaan 2 (Arabic).
Section colors are set by id at the top of `css/styles.css` (`#how { --sec: … }`).

## 1. Editing contact details

Open `config/contact.config.json` and replace the placeholders:

| Field      | Notes |
|------------|-------|
| `email`    | Shown on the Email card and used for the `mailto:` button. |
| `phone`    | Display format is up to you, e.g. `"+962 7 1234 5678"`. |
| `whatsapp` | **Digits only** — country code + number, no `+`, spaces or dashes (used to build the `https://wa.me/…` link). |
| `website`  | Full URL including `https://`. |
| `address`  | Two versions: `"en"` (used in English mode) and `"ar"` (used in Arabic mode). |

⚠️ The values currently in the file are **placeholders** (marked in the `_comment` field).
Replace them before going live.

If the JSON file cannot be loaded (e.g. the page is opened directly from the file
system in a browser that blocks local `fetch`), the site silently falls back to
`DW_CONTACT_FALLBACK` at the bottom of `js/data.js`. Keep that fallback in sync
with your real details.

## 2. Replacing images

All images are **optional decorations** — every `<img>` has a themed gradient
fallback, so a missing file still looks intentional.

| File | Suggested size | Notes |
|------|----------------|-------|
| `assets/hero.png` | ~1400 × 1120 (4:3.2) | Hero visual; sits inside a gradient frame. |
| `assets/worlds/magical-garden.webp` | ~1280 × 800 (16:10) | Enchanted garden scene. |
| `assets/worlds/underwater-adventure.webp` | ~1280 × 800 (16:10) | Coral reef scene. |
| `assets/worlds/outer-space.webp` | ~1280 × 800 (16:10) | Stars & planets scene. |
| `assets/gallery/gallery-1.jpg … gallery-6.jpg` | ~1200 × 900 (4:3) | Real photos from venues. |

Keep the exact filenames, or update the `src` attributes in `index.html`.
Gallery photos: crop consistently, keep the faces of children unidentifiable or
use written permission — the site shows these images publicly.

## 3. Changing the text (both languages)

All copy lives in `js/data.js` inside `window.DW_STRINGS.en` and
`window.DW_STRINGS.ar`. Nothing is hardcoded in `index.html` — elements carry a
`data-i18n="dotted.key"` attribute and the text is injected at load.

Rules of thumb:
- Keep the `en` and `ar` trees **structurally identical** (same keys).
- `footer.rights` contains a `{year}` placeholder that is replaced at runtime.
- The header toggle label (`nav.langLabel`) intentionally shows the *other*
  language's name ("العربية" in the English dictionary, "English" in the Arabic one).

## 4. Language behaviour

- Toggle button in the header switches English ⇄ العربية.
- `<html lang>` and `dir` (ltr/rtl) switch automatically; the CSS uses logical
  properties so layouts mirror correctly.
- The visitor's choice is persisted in `localStorage` under the key
  `dw-marketing-lang`. Default: English.

## 5. Deploying

This is a plain static folder:

1. Upload the `marketing/` folder (or its contents) to any static hosting,
   file server or object storage bucket — no build, no install.
2. Point the domain at `index.html`.
3. Make sure `.webp`, `.svg` and `.json` files are served with their standard
   MIME types (any modern host does this by default).
4. HTTPS recommended (required for the WhatsApp link to open reliably on mobile).

No form data is collected anywhere on the page: the demo request happens over
email / WhatsApp only.

## 6. Pre-publish checklist

- [ ] Replaced every placeholder in `config/contact.config.json`.
- [ ] Updated `DW_CONTACT_FALLBACK` in `js/data.js` to match.
- [ ] Added `assets/hero.png`, the three world images and six gallery photos.
- [ ] Opened the site in both languages and checked the Arabic text renders correctly.
- [ ] Verified the `mailto:` and WhatsApp links open with your real details.

## World categories (synced from the app)

The **Worlds** section is built from `js/worlds-data.js`: category filters (Letters & Words, Numbers & Math,
Nature & Animals, Fantasy & Adventure, Sports & Play, Holidays, Special Occasions + occasions such as
Ramadan, Eid al-Adha, Christmas, Birthday) and one card per public world with its ages, categories and story.
A category with no world yet shows **Soon** and a "custom world" call-to-action.

`js/worlds-data.js` is **generated** from the app — don't edit it by hand. After adding or editing a world
in `doodle-world-story/app/worlds/<id>/guide.json` (and listing it in `app/clients/demo/client.json`), run:

```
python tools/sync-worlds.py
```

It rewrites `js/worlds-data.js` and copies any missing world preview image to `assets/worlds/`.
The section's own labels (All worlds, Soon, Ages…) are in `js/data.js` → `worlds`.
