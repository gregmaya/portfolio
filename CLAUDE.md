# Portfolio: working rules for Claude

Gregorio (Greg) Maya's portfolio: https://gregmaya.github.io/portfolio/ (Spanish at /portfolio/es).
A separate deployment from his CVs (https://gregmaya.github.io/cv/ and /cv/ac/). Keep them independent; only link between them.

The brief and every decision so far live in the claude.ai project "CV and porfolio", doc `portfolio/brief-and-decisions.md`. Read it before changing direction on anything.

## Stack
- Astro 7, static output. Node >= 22.23 locally; CI builds with Node 24.
- `npm run dev` → http://localhost:4321/portfolio
- Deploys automatically: every push to `main` runs `.github/workflows/deploy.yml` (Pages source = GitHub Actions).

## Where things live
- `src/data/projects.ts`: the master project list. `projects` = live on the site; `longlist` = known projects not yet published; `toCheck` = facts to settle.
- `PROJECTS.md`: generated from the data file. Run `npm run list` after every change to the list and commit both. Never edit PROJECTS.md by hand.
- `src/i18n/ui.ts`: interface text, EN and ES.
- `src/styles/tokens.css`: every open visual value (typeface, colours, spacing, type sizes, transition timings). Restyle here first.
- `src/styles/global.css`: layout and behaviour.
- `src/lib/link.ts`: link helper and the CV chooser addresses.
- `src/views/`: Home, Project, About; `src/pages/` and `src/pages/es/` only route to them.

## Content rules
- Facts must match Greg's CV profile. Never invent clients, figures, dates or outcomes. Anything unknown is shown as "To add" / "Por añadir" or goes in `toCheck`.
- Every page and string exists in English and Spanish. English is the default.
- Areas: m² first, sq ft in brackets, e.g. "46,000 m² (500,000 sq ft)".
- No project numbering on the site. Sequence comes from the hidden `order` field.
- Each project defines its own info table rows to suit its type.
- Positioning: spatial planner first; data work shows range.
- Write prose in Greg's voice: direct, specific, no stock AI phrasing (no "not X but Y" constructions, no padded lists of three, no throat-clearing, few em dashes).

## Design rules
- Layout follows an editorial 12-column grid (reference: abduzeedo.com), on white.
- Avoid template looks: no stat tiles, skill pills, gradients, rounded cards with shadows, or centred hero with two buttons.
- Keep native View Transitions working: a project's cover uses `view-transition-name: cover-<slug>` on both the home card and the project page; only one visible element per name.
- Check every change at phone width (390 px) as well as desktop.

## Images
- Commit web-ready images only: JPEG or WebP, max ~2400 px wide. Originals and video live outside the repo; embed video from Vimeo/YouTube.
- Large map data stays in its own repo (e.g. bogota-atlas) and is linked or embedded.

## Before launch
- Remove the `noindex` meta in `src/layouts/Base.astro`.
