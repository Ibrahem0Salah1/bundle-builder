# Bundle Builder (System Builder UI)

A small React app that lets you build a security system step by step: pick cameras, a plan, sensors, and extras, see live pricing in the review panel, and save your selections for later.

Built as a focused UI exercise (components + state + responsive layout) using **Vite**, **React**, **TypeScript**, **Tailwind CSS**, and **Zustand**.

## Stack

- Vite
- React + TypeScript
- Tailwind CSS
- Zustand (state management)

## Prerequisites

- Node.js (recent LTS recommended)
- npm (comes with Node)

## Run it locally (from a clean clone)

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Build & preview (production)

```bash
npm run build
npm run preview
```

`npm run build` runs the TypeScript build (`tsc -b`) followed by Vite’s production build. From a clean clone, this should complete successfully with no extra setup.

## What’s inside (quick tour)

- **Single source of truth in Zustand**: quantities, which color variant is active per product, and which accordion step is open live in one store.
- **Selectors for derived data**: totals, grouped review lines, step counts, etc. are calculated from the store (not duplicated in components).
- **Persistence (nice to have)**: the current selection can be saved to `localStorage`, so a refresh doesn’t wipe everything. If storage is unavailable (private mode, full disk, etc.), the app still runs normally.

## Decisions & tradeoffs

- **Why Zustand for state?**  
  I wanted a lightweight, single source of truth that any component can read/update without wiring a lot of context plumbing. Zustand fits this flow well: small, predictable store actions (`setQty`, `selectVariant`, `setOpenStep`) and easy subscriptions in components. It keeps the “business logic” close to the store/selectors while the UI stays mostly presentational.

- **Why not Context API + `useReducer`?**  
  I’m comfortable with Context + `useReducer` too. For this project I chose Zustand mainly to reduce boilerplate and make it easier to share state across the tree without extra provider nesting. Context would still work; Zustand was a better match for how often multiple pieces of UI need to react to the same changing data.

- **Persistence tradeoff**  
  Saving to `localStorage` is convenient, but it’s best-effort (can fail). The app treats it as optional: it loads from storage if valid data exists, otherwise falls back to the default seed in `catalog.json`.

- **Data model notes**  
  Product prices are treated in cents in the data layer and formatted for display. Variant selections and quantities are keyed together so different colors are tracked separately in the review.

## Project scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check + production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Notes

- If you change the catalog data, the UI reflects it automatically because the app reads from the local `catalog.json` via typed imports.
