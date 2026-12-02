# BDF — First & Last Media Kit (Next.js)

Next.js 15 (App Router, TypeScript) port of the BDF campaign media-kit
site. All four routes prerender as static HTML.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Routes

| Route              | Page                | Original URL       |
|--------------------|---------------------|--------------------|
| `/`                | landing gate        | `/`                |
| `/about-bdf`       | Branding            | `/about-bdf/`      |
| `/the-campaign`    | The Campaign        | `/the-campaign/`   |
| `/download-assets` | Download Assets     | `/download-assets/`|

URLs match the live site exactly, so existing links keep working.

## Where to change things

**Copy and data — `lib/content.ts`.** Every string on the site lives
here: the paragraphs, both spec tables, the credits, the download lists,
the nav, the social links. You can rewrite the whole site's wording
without opening a single `.tsx` file. Wrap a phrase in `*asterisks*` to
italicise it.

**Colours, type, spacing — `app/globals.css`.** The brand palette is a
block of CSS custom properties transcribed from the style guide
(`--dark-blue: #28387F` = Pantone 7687 C, and so on). Change a value
there and it propagates everywhere.

**Component styling — `app/ui.css`.** Plain classes, grouped by
component with comment headers: stage, masthead, pills, cards, spec
table, film player, downloads, gate.

## Components

| File | What it does |
|------|--------------|
| `Stage.tsx` | Full-bleed background plate + centred content shell |
| `Masthead.tsx` | Floating header; marks the current route with `aria-current` |
| `Tabs.tsx` | The pill rail that swaps panels — the core interaction |
| `Pill.tsx` | One pill; renders as `<button>`, `<Link>` or `<a download>` |
| `FilmPlayer.tsx` | Film sub-rail + `<video>`; remounts on switch so the source reloads |
| `CampaignAssets.tsx` | Two-level downloads (Key visuals / Videos) |
| `SpecTable.tsx` | Label/value table, driven by `SpecRow[]` |
| `RichText.tsx` | Renders the `*asterisk*` emphasis from the content file |
| `DesktopGate.tsx` | The below-1024px "use a desktop" screen |

`Tabs` takes a list of items and matching `<TabPanel id="…">` children,
and shows the one whose id is active. The panels stay server-rendered —
only the rail is a client component. To add a section, add an item and a
panel; nothing else changes.

## Images

Every image in `public/brand/` is the **original file from the live
site**, unmodified:

| File | Original |
|------|----------|
| `bg-landing.webp`, `bg-inner.webp` | `Asset-2@3x-scaled.png` |
| `bg-campaign.webp` | `campaign-section-background@4x-scaled.png` |
| `logo-header.webp` | `Asset-1@3x.png` |
| `logo-with-slogan.webp` | `LOGO-WITH-SLOGAN@4x.png` |
| `tree-logo.webp`, `text-logo.webp` | same names (currently unused) |

The background plates carry their own white left fade — that gradient is
part of the artwork, which is why the content column sits left and why
the CSS layers no overlay of its own.

`logo.svg`, `logo-stacked.svg` and `mark.svg` are vector reconstructions
extracted path-by-path from the style-guide PDF. Nothing on the site uses
them; they ship in `bdf-logo-pack.zip` for print and large-format work.

> **Note on `next/image`:** when you constrain an image's width in CSS you
> must also let its height scale. `globals.css` sets `img { height: auto }`
> globally for this reason — without it Next honours the `height`
> attribute literally and the logo renders squashed.

## Fonts

Raleway loads via `@import` at the top of `globals.css` — the Google
substitute the style guide names for Migrena Grotesque.

To self-host it instead (one less network request, better LCP):

```ts
// app/layout.tsx
import { Raleway } from "next/font/google";
const raleway = Raleway({ subsets: ["latin"], weight: ["300","400","500","600","700","800"] });
// <body className={raleway.className}>
```

then drop the `@import` line and set `--font-sans` to `inherit`.

## Adding the films

Copy the three MP4s from the media kit into `public/video/`:

| Media-kit file | Copy to |
|----------------|---------|
| `Beirut Duty Free Brand Film 2026 120sec.mp4` | `first-and-last-full.mp4` |
| `...49sec_Departure.mp4` | `first-and-last-departure.mp4` |
| `...49sec_Arrival.mp4` | `first-and-last-arrival.mp4` |

They total ~900 MB at source resolution — compress before deploying:

```bash
ffmpeg -i in.mp4 -vf scale=1920:-2 -c:v libx264 -crf 24 -c:a aac -b:a 128k out.mp4
```

`public/video/*.mp4` is gitignored so the repo stays small.

## Downloads

Populated in `public/downloads/`: style guide, logo pack, key visuals,
and both press releases (EN + AR).

Still placeholders — drop the file in and the link works:
`brand-overview.pdf`, `brand-signature.pdf`, `campaign-overview.pdf`,
`boilerplate-en-ar.zip`, `bts-photography.zip`, `director-portrait.zip`,
`client-portrait.zip`, `vertical-versions.zip`, `trailer.mp4`,
`social-cutdowns.zip`, `bdf-media-kit.zip`.

## Notes

- The desktop gate mirrors the original and appears below 1024px. To make
  the site responsive instead, remove `<DesktopGate />` from the four
  pages and the `.gate` rules from `ui.css`.
- The original spells it "STYLE GUILD" on the downloads page; corrected
  here.
# bdfmediakit
