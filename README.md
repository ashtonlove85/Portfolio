# 🏮 Night Market Portfolio

A fully interactive, animated single-page portfolio styled as a **pixel-art night
market**, viewed side-on like a 16-bit side-scroller. Built with **React + Vite +
Tailwind CSS + Framer Motion**.

Wander the market, hover a stall to light it up, and click to open a
scroll/signboard popup with that category's content.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## ✏️ Editing your content (the only file you need)

All portfolio content lives in **[`src/data/stalls.js`](src/data/stalls.js)**.
Each object in the `stalls` array becomes one stall. Add, remove, or reorder them
— the scene lays everything out automatically. No layout code to touch.

Each stall has:

| field     | what it does                                                              |
| --------- | ------------------------------------------------------------------------- |
| `id`      | unique string                                                             |
| `title`   | text on the stall sign (keep short — the bitmap font is wide)             |
| `tagline` | the hover tooltip, e.g. `"Watch my videos"`                               |
| `icon`    | an emoji shown as the stall's "wares"                                     |
| `accent`  | glow/awning color: `ember` · `rose` · `teal` · `violet` · `lime`         |
| `type`    | how the popup renders: `videos` · `social` · `timeline` · `projects` · `about` |
| `content` | the data for that type                                                     |

**YouTube tip:** set each video's `videoId` to a real YouTube id and its
thumbnail loads automatically (`https://i.ytimg.com/vi/<id>/hqdefault.jpg`).

Accent colors are defined in [`src/data/accents.js`](src/data/accents.js) if you
want to add or tweak palettes.

## Features

- **Flat 2D side-view scene** — night sky with twinkling stars & moon, distant
  rooftops, swaying paper lanterns, glowing stalls, cobblestone road, drifting
  fireflies/embers.
- **A living crowd** — customers walk up to a stall, browse for a while, then
  wander off, while other shoppers stroll the road and come and go. Each stall
  has its own popularity, so some stay busy and others go quiet. There's also a
  pixel **shopkeeper working behind every counter**. All of it is randomized and
  continuous — tune crowd density, speeds, and dwell times in
  [`src/components/Shoppers.jsx`](src/components/Shoppers.jsx) (`StallCrowd`,
  `Passersby`).
- **Floating, glowing stall signs** — each category sign hovers above its stall
  with a pulsing accent glow.
- **Hover / focus** — stall brightens, scales up, and a wooden tooltip pops up.
- **Click** — opens a parchment signboard popup (scrollable, retro pixel
  scrollbar) over a dimmed market.
- **Mouse-move parallax** — sky drifts slower than the stalls for subtle depth.
- **Fully responsive** — on narrow screens the market becomes a horizontal
  scroll rail instead of stacking, preserving the side-view feel.
- **Keyboard accessible** — stalls are focusable buttons (Enter/Space to open),
  modal traps focus and closes on Escape, chunky pixel focus ring throughout.
- **Performance** — animation via CSS transforms; respects
  `prefers-reduced-motion`.

## Project structure

```
src/
  App.jsx                     # shell + modal state / scroll lock
  data/
    stalls.js                 # ← YOUR CONTENT lives here
    accents.js                # accent color palettes
  components/
    NightMarket.jsx           # scene composition + parallax layers
    Sky.jsx                   # gradient sky, stars, moon, rooftops
    Lantern.jsx               # swaying paper lantern
    Fireflies.jsx             # drifting embers
    Stall.jsx                 # a single interactive stall + tooltip
    SignboardModal.jsx        # the popup (focus trap, Escape, scrollbar)
    content/renderers.jsx     # per-category popup content renderers
```
