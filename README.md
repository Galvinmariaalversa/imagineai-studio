# ImagineAI

A premium frontend design preview for a text-to-image studio. Dark "darkroom" aesthetic: ink surfaces, warm paper text, and a single safelight-amber accent.

This is a **frontend-only** project. There is no backend, database, auth, payments, or real model integration. Explore and Prompt Library are curated static content, and the generator simulates its lifecycle locally.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4 (via `@tailwindcss/vite`, no config file)
- React Router 7
- No UI kit, animation library, icon library, or form library
- Cormorant Garamond (display) + Inter (UI) via Google Fonts

## Scripts

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build
npm run lint     # oxlint
npm run preview  # preview the production build
```

## Pages

| Route          | Page                |
| -------------- | ------------------- |
| `/`            | Landing             |
| `/explore`     | Explore gallery     |
| `/image/:id`   | Image details       |
| `/prompts`     | Prompt library      |
| `/pricing`     | Pricing             |
| `/about`       | About               |
| `/help`        | Help & FAQ          |
| `/generate`    | Studio generator    |

## Project structure

```
src/
  components/
    layout/      Marketing shell, studio shell, header, footer
    marketing/   Section headings, heroes, image cards, grids, plans, prompts
    ui/          Buttons, inputs, modal, accordion, toast, alerts, etc.
  data/          Curated showcase images, prompts, plans, FAQ
  lib/           Small helpers (cn, format)
  pages/         One file per route
  index.css      Design tokens, base styles, component utilities
```

## Motion

The studio uses a small, CSS-only motion system (no animation library):

- A fast, skippable boot splash (~0.9s, click or press any key to skip) with an aperture mark and progress hairline.
- A subtle page-enter transition and a safelight progress bar on every client-side route change.
- Staggered reveals for filtered galleries and pricing cards.
- Fade-in on images as they load, so image-heavy pages never pop.
- Hover lift on cards, press feedback on buttons, and an animated nav underline.

All motion collapses to instant under `prefers-reduced-motion: reduce`.

## Notes

- The generator runs a simulated `queued → running → finishing → succeeded` flow. A prompt containing `fail` triggers the error state.
- Photography is sourced from Unsplash and attributed in the footer.
- `Ctrl/Cmd + Enter` triggers generation from the prompt editor.
- Prices are displayed in INR as part of the fictional preview.
