# DOOMSDAY — Features

What exists today, page by page (audit date 2026-12-15). Status: ✅ shipped · ⚠️ partial · ➕ planned (see `ROADMAP.md`).

## `index.html` — Home
- ✅ Hero: "THE ROAD TO DOOMSDAY", display title, radial-gradient backdrop only (background-image layer removed by request 2026-12-15; `assets/hero.jpg` derivative deleted, original `assets/11. Doomsday.png` untouched) (`index.html:20-21`).
- ✅ Live countdown to **18 Dec 2026** (days/hours/mins/secs, 1 s tick) (`js/index.js:5-7`).
- ✅ CTAs to Journey / Heroes.
- ✅ "Three universes colliding" cards (MCU / X-Men / Fantastic Four) → `universe.html` (⚠️ no preselection — F-08).
- ✅ Featured movies ×4 (Infinity War, Endgame, Thunderbolts*, First Steps) with poster artwork (`assets/posters/…`, gradient overlay for legibility; broken images self-remove to the gradient tile) → `journey.html` (⚠️ always film #1 — F-08).
- ✅ Important characters list → `heroes.html` / `doom.html` (⚠️ no profile preselection — F-08).
- ✅ Announcements strip (release / cast / Secret Wars date) (`index.html:73-75`) — ⚠️ unsourced, undated (F-12).
- ✅ Footer: unofficial fan project disclaimer (`index.html:78`) — currently the only page with a footer (F-09 ➕ shared shell).

## `journey.html` — MCU Journey
- ✅ 11-title horizontal rail with poster artwork (`assets/posters/…`, matched 1:1 to supplied `assets/1…11` images) layered over the hand-coded SVG case art, which remains the fallback if an image fails to load; numbered 01–11, colour-coded by universe kind; click selects (`journey.js:5-30`). Title/number overlays kept, with added text-shadow for legibility over posters. Note: posters exist only for these 11 rail titles — the 34-film phase grid and watchlist rows deliberately stay image-free rather than inconsistent.
- ✅ Detail panel: title, WHAT HAPPENS / WHAT CONNECTS / WHY BEFORE DOOMSDAY, source type (`journey.html:46-57`).
- ✅ Spoiler-free toggle, **default ON** — hides only WHAT HAPPENS (⚠️ F-10).
- ✅ Phase-by-phase grid, Phases 1–6, 34 films, each with priority pill (Essential/Strong/Optional) + connection note; per-phase "Watch:" summary boxes (`journey.js:36-76`).

## `heroes.html` — Heroes
- ✅ 30 characters in 6 groups: The Avengers (5), The New Avengers (6), The Fantastic Four (4), The X-Men (7), Wakanda (2), Other returning (6) (`heroes.js:4-40`).
- ✅ Cards: initials monogram, name, alias.
- ✅ Sticky profile panel: first screen appearance, powers & abilities, journey/relationships, Doomsday relevance (⚠️ boilerplate — F-12), actor in subtitle.
- ❌ No search/filter; ❌ no per-character image (monograms only — by design until permitted art exists).

## `universe.html` — Multiverse
- ✅ 3 selectable universe nodes (MCU / X-Men / Fantastic Four) with dashed-connector SVG funnel into an "Avengers: Doomsday" destination (`universe.js:4-8`, `universe.html:22-31`).
- ✅ Detail panel per universe: characters, watch list, connection summary.
- ⚠️ No per-connection confirmed/theoretical labels; connectors are decorative, not data-driven (F-14).

## `doom.html` — Doctor Doom
- ✅ Hero block: Victor von Doom, portrait artwork `assets/doom.jpg` (optimised derivative of supplied `assets/11. Doomsday.png`; original kept untouched).
- ✅ Comic-book canon card: origin (FF #5, 1962), powers/intellect, Reed Richards rivalry, reading list (`doom.html:29-33`).
- ✅ Confirmed MCU card: *First Steps* credits introduction, Doomsday lead villain, RDJ (`doom.html:36-40`).
- ✅ "Fan theory · not confirmed" dashed panel on the Stark/RDJ question (`doom.html:43-45`) — the site's honesty pattern to generalise (F-12).
- ✅ Fully static content (`js/doom.js` is an empty component).

## `watchlist.html` — Watchlist
- ✅ 35 entries (34 films + *Loki* S1–S2), chronological, with year + priority meta (`watchlist.js:6-10`).
- ✅ Mark watched (✓) / Save for later (☆/★) per title; persisted in `localStorage` (`doomsday-watch`) across visits (`watchlist.js:3-4,13-14`).
- ✅ Progress: "% complete", "n of 35 watched", progress bar, "Resume: <first unwatched>" (`watchlist.js:15-17`).
- ✅ Tabs: All / Essential / Saved (⚠️ no Strong/Optional views, resume is text-only, no reset — F-11).

## Cross-cutting
- ✅ Zero-dependency, works from `file://`, Google Fonts with system fallback.
- ✅ Mobile-responsive (≤720px): fluid headings, stacked journey phase timeline, 2-column hero grid, compact header/nav, scroll-snapping poster rail (see CHANGELOG). Desktop layout unchanged.
- ✅ Shared header on every page (provided design, 2026-12-15): amber hazard stripe, compass brand mark + DOOMSDAY wordmark, numbered tabs 01–06 with ember active-tab underline and `aria-current="page"`, ember warning-icon Doom tab; on mobile (≤720px) the header becomes two rows — brand on top, all six tabs visible in a second row with 48px tap targets and numbers hidden. Space Grotesk/Space Mono header fonts (page body fonts unchanged). Styles in `style.css` (`.dd-*` classes). ⚠️ Markup still hand-duplicated per page (shared-shell extraction remains ROADMAP Step 3); footer/disclaimer still homepage-only (F-09).
- ✅ Keyboard-focus outline site-wide (`style.css:2`); buttons are real `<button>`s.
- ❌ No `<noscript>` fallback, favicon, meta description/OG, deep links, or tests (F-03/F-05/F-08/F-17).
