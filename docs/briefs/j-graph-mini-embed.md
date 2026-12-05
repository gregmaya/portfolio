# J-Graph: mini embed for the portfolio

Brief for `gregmaya/J-Graph`. Owner: Greg Maya. Written 2026-12-05 from the portfolio side.

**Status: shipped** in J-Graph `16daea6` (2026-12-05). The portfolio uses `#/embed/mini` and the two posters, converted to WebP in `public/images/j-graph/`. Kept here as the record of what was asked.

## 1. Why

The portfolio page for J-Graph tells a story: the 2019 Salmona residency workshops, the notebooks, then the tool. Partway down, the reader should be able to try the idea once, in a few seconds, without being handed the whole tool.

The existing `#/embed` is the whole tool without editing: floor tabs, scenario tabs, pick origins, colour by, compare, the measures drawer and the space card. That's too much for a column of prose. The mini embed should teach one thing: **a justified graph changes when you change where you stand.**

The existing `#/embed` stays as it is. This is a second, smaller route.

## 2. Where it sits

- In the portfolio body column: about **520–600 px wide on desktop** and **358 px on a phone** (390 px screen minus margins).
- Loaded **on click only**. The portfolio shows a still image (the poster, §7) and swaps in the iframe when the reader presses it. The embed therefore starts after a deliberate click and can assume the reader wants to interact.
- On a white page, with thin black lines, the portfolio's own typeface and no frame. It should read as a figure in the text, not as an app pasted in.

## 3. Route

`https://gregmaya.github.io/J-Graph/#/embed/mini`

- Until this route exists, `#/embed/mini` falls through to the full `#/embed`, because the router matches on the `#/embed` prefix. So the portfolio can point at the final address now. Keep that fallback harmless: anything else under `#/embed/…` should still open the full embed.
- Optional parameter for later: `#/embed/mini?origin=X` to set the starting origin. Not needed for v1.

## 4. What it shows

Casa Río Frío, **one floor and the base scenario only**. No floor or scenario tabs.

**Layout (proposal):**
- **The J-graph fills the frame.** It's the subject.
- **The plan sits as a small inset** in one corner, about a quarter of the width, with the same nodes. Selection is linked both ways: clicking a space in the inset sets it as origin too. On a phone the inset can shrink or be hidden behind a "Plan" toggle.
- **Integration colouring always on**, with a one-line legend (low → high). No "colour by" control.
- **One line of state text** under the graph, in plain words: "Origin: X (exterior) · deepest space: 5 steps". It updates on every click.
- **A single link:** "Open the full tool ↗", new tab, to `#/example/casa-rio-frio`.
- **A reset control:** "Back to the entrance", which restores X as the origin. Show it only once the origin has moved.

**Not in it:** the editing toolbar, menus, floors, scenarios, compare, the measures drawer or table, the space card, "?" popups, references, the visual-link layer, exports, keyboard shortcuts, pan and zoom. The graph fits the frame and stays put.

## 5. The one interaction

- **Click or tap a space** in the J-graph or the plan inset, and it becomes **the single origin**. This replaces the current origin: one origin at a time, so the classic J-graph is always what's shown.
- **The J-graph re-lays itself out from the new origin with a short animation** (around 400 ms), with nodes moving to their new rows. The animation is the point: the reader sees the building reorganise around where they stand.
- **Hover (desktop only)** highlights a space in both views and shows its label. No card.
- **The default origin is X, the exterior.**

## 6. Behaviour

- **Never touch the browser's saved project.** No `localStorage` reads or writes, same as `#/embed` today. The embed and the tool share an origin.
- **No network requests** after load beyond the app's own assets.
- **Fits its iframe at any size from 340 × 340 up**, with no inner scrollbars. The portfolio will set the iframe's aspect ratio (likely 4:3 on desktop, 1:1 on a phone); the embed should fill whatever it gets.
- **Respect `prefers-reduced-motion`:** jump instead of animating.
- **Accessible names:** the J-graph SVG labelled "Justified graph of Casa Río Frío", and each node a button labelled with its letter. Arrow-key navigation can wait, but Tab + Enter should set an origin.
- **English only for now.** Optionally accept `?lang=es` later, when the Spanish interface exists; the portfolio's Spanish page will pass it.

## 7. Poster image for the portfolio

The portfolio needs a still of the embed's first state: the J-graph from X with the plan inset, at 2× pixel density.
- **Size:** 1200 × 900 for desktop and 800 × 800 for phone, as WebP or PNG.
- **How:** a Playwright script in the repo, e.g. `npm run poster`, writing to `dist/embed-poster*.png` or similar, so it can be regenerated after design changes.

## 8. Acceptance

A Playwright test, in the spirit of `tests/e2e/embed.spec.ts`, using a host page with the iframe at 560 × 420 and 358 × 358:
1. The J-graph is visible with X as the origin; there's no toolbar, menu, tab, drawer or card.
2. Clicking C in the J-graph makes C the origin: the state line says "Origin: C", and C's row is the bottom row.
3. Clicking a space in the plan inset does the same.
4. "Back to the entrance" restores X.
5. "Open the full tool" has `target="_blank"` and points at `#/example/casa-rio-frio`.
6. The visitor's saved project in `#/app` is untouched after using the embed.
7. There are no console errors, and no scrollbars inside the iframe at either size.
8. With reduced motion on, there's no animation.

## 9. Open questions (Greg)

- **The plan inset:** is the Casa Río Frío plan image cleared to show on the portfolio, and does it need a credit? If not, ship the mini embed with the J-graph only, and the inset becomes a later addition.
- **What the state line says:** the deepest space, or the selected origin's mean depth or integration? One number only.
- **Floor 1 only, or the whole building flattened?** Floor 1 keeps the plan simple. The whole building is the honest graph.
