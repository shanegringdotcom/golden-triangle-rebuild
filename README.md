# Golden Triangle Motorcycle rebuild

Concept rebuild of goldentrianglemotorcycle.com by Easton Gring. Private preview, not the live site (pages are `noindex`).

- Astro static site. `npm install`, then `npm run dev` or `npm run build` (output in `dist/`).
- Maps: MapLibre with OpenFreeMap tiles (`src/scripts/maps.ts`, `src/components/RouteMap.astro`).
- Parallax and reveal: `src/scripts/motion.ts`.
- Trip data: `src/data/trips.json`. Photos are Golden Triangle's own, served from their image CDN.
- Logo: `public/logo-badge.svg` and `public/logo-mark.svg`, redrawn as vectors. Generator in `tools/logo/make.mjs`.
- `tools/` holds the scripts used to build the trip data and swap in their photos, kept for reference.

Deploys to Cloudflare Pages (build command `npm run build`, output directory `dist`).
