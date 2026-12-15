# DOOMSDAY — Architecture

Companion to `PROJECT_AUDIT.md` (§2). This describes the system **as it is today**, plus the incremental target settled in the audit. Nothing below is implemented yet unless marked ✅.

## Current (as found, 2026-12-15)

```
doomsday-website/
  index.html  journey.html  heroes.html  universe.html  doom.html  watchlist.html
  style.css                     3 lines: resets + focus outline only
  assets/                       hero.jpg / doom.jpg referenced, not shipped; one unreferenced poster (`2. The Avengers.jpg`) arrived during the 2026-12-15 audit
  README.txt
  js/
    app.js        DCLogic + start(): <template> renderer — {{ }}, <sc-for>, <sc-if>,
                  onClick→_click delegation, patch-in-place re-render
    index.js      countdown (1s interval) + 4 featured films
    journey.js    11-title rail (data[]) paired by index with hand-coded SVG art[]
                  34-film phase grid (E/S/O) · spoiler toggle (default ON)
    heroes.js     30 characters / 6 teams · sticky profile panel
    universe.js   3 universe nodes · detail panel
    doom.js       empty Component (page is 100% static template content)
    watchlist.js  35 entries · localStorage `doomsday-watch` {w:{}, s:{}}
```

Per page, the load order is `js/app.js` then the page script (both classic scripts, no modules, no `defer`). Content model today: each page script owns a private copy of its dataset as tuple arrays inside `renderVals()`.

Design tokens in use everywhere (inline): bg `#0A0C0B`, panel `#111513`, accent green `#35D07F`, text `#EDF1EE`/`#C9CFD4`, muted `#AAB3AD`, silver frame gradient `linear-gradient(135deg,#E8ECEE,#5B6368 35%,#C9CFD4 55%,#3B4246)`, fonts Bebas Neue (display) + Inter (body).

## Target (incremental — same pages, same look, same zero-build model)

```
index.html … watchlist.html       unchanged locations (no pages/ move — see audit §9)
css/
  global.css      tokens (:root custom properties), resets, focus, nav/footer shell
  components.css  cards, pills, buttons, panels, progress bar
  pages/          journey.css · heroes.css · universe.css · doom.css · watchlist.css · home.css
js/
  app.js          renderer, hardened (guards, <noscript> contract) — behaviour unchanged
  data/
    catalog.js    SINGLE source: movies[], characters[], universes[] with stable ids,
                  priority (E/S/O), type (film/series), universe, phase,
                  spoiler-safe summary tiers, status (confirmed/reported/theory), verifiedOn
  core/
    shell.js      shared nav + footer (aria-current from pathname)
    storage.js    versioned watchlist store keyed by movie id (migrates legacy title keys)
  pages/          index.js · journey.js · heroes.js · universe.js · watchlist.js (thin: state + view-model only)
assets/           hero.jpg · doom.jpg (only if permitted artwork is sourced — audit F-02)
docs/             PROJECT_AUDIT.md · ARCHITECTURE.md · FEATURES.md · ROADMAP.md · CHANGELOG.md
tests/            check.mjs — node --check all JS, internal-link check, catalogue parity check
```

Layering rule going forward: **data** (`data/`) ← **services** (`core/`: storage, shell) ← **pages** (`pages/`: state/view-model) ← **renderer** (`app.js`, dumb). Page scripts stop owning datasets; they project the catalogue into view models. URL state (`?film=`, `?hero=`, `?universe=`) is read on mount in the page layer — deep links work under `file://` and survive sharing.

## Decisions locked by the audit

- No framework, no bundler, no `pages/` relocation, no renderer replacement. Maintainability comes from consolidation (one catalogue, one stylesheet system, one shell), not from new tooling.
- `README.txt` stays as the quick-start; `docs/` carries the engineering record.
- Priority (`essential|strong|optional`) and kind (`universe: mcu|multiverse|fantastic-four`, `type: film|series`) become separate catalogue fields (audit F-18).
