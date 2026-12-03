# portfolio

Gregorio Maya's portfolio, published at https://gregmaya.github.io/portfolio/
(Spanish at /portfolio/es). Separate from the CV at https://gregmaya.github.io/cv/.

Built with [Astro](https://astro.build), deployed by GitHub Actions on every push to `main`.

## Working with Claude
Rules for Claude Code sessions are in `CLAUDE.md`.

## Where things live
- `src/data/projects.ts`: the master project list: live projects (order, tier, info rows) and the longlist of everything not yet published
- `PROJECTS.md`: readable version of that list, regenerated with `npm run list`
- `src/i18n/ui.ts`: interface text in English and Spanish
- `src/styles/tokens.css`: typeface, colours, spacing, type sizes, transition timings
- `src/lib/link.ts`: CV addresses for the CV chooser
- `public/`: link-preview images (og-portfolio-en/es.png)

## Commands
- `npm install`, then `npm run dev` for a local preview at http://localhost:4321/portfolio
- `npm run build` for the production build in `dist/`
- `npm run build:preview` for a relative-link build in `dist-preview/` that opens from any folder

## Images
Commit web-ready images only (max ~2400 px wide, JPEG/WebP). Keep originals and video elsewhere.
