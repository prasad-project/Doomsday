# DOOMSDAY — Roadmap

Sequenced from `PROJECT_AUDIT.md` §8. Rule: every step leaves the site fully working (open `index.html`, done). No step changes the visual identity.

## Step 0 — Baseline ✅ (this audit)
- [x] Full audit → `docs/PROJECT_AUDIT.md`
- [x] Architecture / features / roadmap / changelog seeded in `docs/`

## Step 1 — Protect & verify (audit F-01, F-03, F-05)
- [ ] Initialise a dedicated git repo in this folder; first commit = current state.
- [ ] Add `tests/check.mjs` (zero deps, plain `node`): syntax-check all JS, verify every internal href + asset reference, verify catalogue parity once Step 2 lands.
- [ ] Add `<noscript>` notices to all 6 pages; guard `start()` in `js/app.js` against missing `#app`/`#tpl`.

## Step 2 — One catalogue (audit F-04, F-11, F-12, F-14, F-18)
- [ ] Create `js/data/catalog.js`: movies (id, title, year, type film/series, phase, priority E/S/O, universe kind, summaries split spoiler-safe/spoiler, art key, status, verifiedOn), characters (id, team, alias, actor, first appearance + convention note, powers, relations, status), universes.
- [ ] Rewire `journey.js`, `watchlist.js`, `heroes.js`, `universe.js`, `index.js` to project from the catalogue; retire the parallel `art[]` index-pairing (art keyed by movie id).
- [ ] Migrate watchlist storage v2 (`doomsday-watch` title keys → ids, one-time fallback read of legacy keys). No user loses progress.
- [ ] Encode *Loki* as `type: series` (explains phase-grid absence honestly).

## Step 3 — Shared shell + deep links (audit F-08, F-09)
- [ ] Render nav + footer (incl. disclaimer on all pages) from one `js/core/shell.js`; `aria-current="page"` from pathname.
- [ ] Query-param state: `journey.html?film=<id>`, `heroes.html?hero=<id>`, `universe.html?universe=<id>`; update index cards/links to generate them. No-param behaviour unchanged.

## Step 4 — Stylesystem (audit F-06, F-07)
- [ ] `css/global.css` with the existing palette as custom properties; move shell styles out of inline attributes.
- [ ] `css/components.css` (cards, pills, panels, buttons, progress) then per-page sheets; remove inline `style=""` page by page, verifying pixel-parity at each step.
- [ ] Breakpoints ≤720 px / ≤480 px: fluid headings via `clamp()` everywhere, universe nodes stack, phase grid gains a scroll hint or stacks to one column with its own rail.

## Step 5 — Honesty & completeness pass (audit F-10, F-12)
- [ ] Per-item `status` + `verifiedOn` rendered on heroes/journey (confirmed / reported / theory); replace boilerplate Doomsday-relevance line with per-character text.
- [ ] Fix first-appearance convention (character vs. actor-version: Gambit, Cassie Lang).
- [ ] Spoiler-free mode covers WHAT CONNECTS/WHY and the phase grid notes.

## Step 6 — Artwork decision (audit F-02)
- [x] Ship `assets/doom.jpg` as an optimised JPEG derivative of the supplied `assets/11. Doomsday.png` (originals untouched); `alt`/`role` reviewed — decorative layers are `aria-hidden`, Doom portrait keeps its `role="img"` label. (`assets/hero.jpg` was generated the same way, then removed by request on 2026-12-15 — homepage hero is gradient-only again.) Remaining owner-side check: confirm usage rights for all supplied images (`README.txt:6`).
- [x] Give poster artwork its home: `assets/posters/<slug>.jpg` derivatives mapped by movie id/slug to the journey rail (11 titles) and homepage featured tiles (4). Watchlist/phase-grid/hero cards intentionally image-free until artwork covers those sets consistently. Owner to eyeball-verify `#7 Black Panther` and `11. Doomsday` (agent has no image input; mapping is by numbered filename, OCR-confirmed for Deadpool/Loki).

## Step 7 — Watchlist + accessibility polish (audit F-11, F-13, F-15, F-17)
- [ ] Filters: All / Essential / Strong / Optional / Saved; Essential-progress figure; clickable resume; reset progress (with confirm).
- [ ] `aria-pressed` on spoiler toggle; `role="progressbar"` + values; hero panel focus management + Esc-to-close + `aria-live`; skip link.
- [ ] Countdown updates only its four values instead of full re-render.
- [ ] Favicon, meta description/OG/theme-color, consistent branded page titles.

## Explicitly deferred / rejected
- Framework or bundler adoption — rejected; zero-build is a product feature here.
- Moving pages into `pages/` — deferred indefinitely; breaks `file://` publishing assumptions for no user gain.
- Character/poster imagery beyond the two existing slots — only with artwork the project has rights to use.
