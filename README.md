# The Lamp & the Book

Interactive watercolor storybook portfolio for **Amna Muhammad** (AI Software Engineer).

## Quick Start

```bash
npm install
npm run dev
```

Build for static deployment (Vercel, Netlify, or GitHub Pages):

```bash
npm run build
npm run preview
```

## Editing Content

All copy, links, project cards, coloring palette swatches, and experience entries live in [`src/data/portfolio.json`](./src/data/portfolio.json). You can update text, replace the two placeholder experience slots, and plug in individual repository URLs without touching any React component.

## Assets & Audio

- **Images (`/public/assets/`)**: Optimized watercolor scenes plus the transparent faceless avatar (`image-17.png`) and lantern coloring line art (`image-13.jpeg`). `image-16.jpeg` is included for future expansion and is not shown in the main 7-page flow.
- **Sound effects (`/public/sfx/`)**: Synthesized soft storybook `.wav` files (`lamp-click`, `chime`, `page-flip`, `shimmer`, `book-close`). Audio initializes strictly after the first user click (clicking the lamp). A mute toggle stays visible in the top-left corner for the session.

## Deployment

- **Vercel / Netlify**: Connect the repository; use build command `npm run build` and output directory `dist`.
- **GitHub Pages**: `vite.config.ts` uses `base: './'`, so the static `dist/` folder works cleanly from either a root domain or a project subpath.
