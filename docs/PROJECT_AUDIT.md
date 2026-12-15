# DOOMSDAY — Project Audit

- **Audit date:** 2026-12-15
- **Scope:** entire repository as found — 6 HTML pages, 7 JS files, 1 CSS file, `assets/`, `README.txt`.
- **Method:** every HTML/JS/CSS file read in full; `node --check` on all JS; headless Microsoft Edge smoke test (`--dump-dom`) on all 6 pages; static link/asset/binding counts. No code was changed for this audit.
- **Rule applied:** preserve existing identity, features and purpose. Findings below recommend *incremental* changes only — nothing here requires a destructive migration.

---

## 1. Snapshot

| Item | Value |
|---|---|
| Runtime model | Static multi-page site, **no build step, no dependencies, no framework package** |
| Entry point | `index.html` (works from `file://`, per `README.txt:3`) |
| Pages | `index`, `journey`, `heroes`, `universe`, `doom`, `watchlist` (all at repo root) |
| Scripts | `js/app.js` (shared mini-renderer) + one page script per page in `js/` |
| Styles | `style.css` (3 lines) + inline `style="…"` attributes (229 in total) |
| Images shipped | **None of the referenced ones.** `assets/hero.jpg` and `assets/doom.jpg` are referenced but absent. (One unreferenced file, `assets/2. The Avengers.jpg`, appeared in `assets/` *during* this audit — apparently the start of a poster drop; no page links to it yet.) |
| External requests | Google Fonts only (`fonts.googleapis.com` / `fonts.gstatic.com`) |
| Persistence | `localStorage` key `doomsday-watch` (watchlist only) |
| Tests / lint / CI | **None** — no `package.json`, no `tests/`, no CI config |
| Version control | **No `.git` in the project.** The folder sits untracked inside an unrelated home-directory repo (`git status` → `?? ./`) |

Total project size at audit start: 15 files, 49,737 bytes. At audit close (after the arrived image above and the five new `docs/` files): 21 files, 161,702 bytes.

## 2. Current architecture

```
index.html ─┬─ <template id="tpl"> …inline styles + {{ }} bindings… </template>
            ├─ js/app.js     (DCLogic base class + start(): template renderer)
            └─ js/index.js   (class Component extends DCLogic … start(Component))
journey.html ─┘  (same pattern, js/journey.js)      heroes.html ── js/heroes.js
universe.html ── js/universe.js                     doom.html ──── js/doom.js (empty)
                                                      watchlist.html ─ js/watchlist.js
style.css  (3 lines: body/a/button resets + focus outline)
assets/    (hero.jpg/doom.jpg referenced but absent; one unreferenced poster arrived during audit)
```

How it works (`js/app.js`):

1. `start(Component)` (`app.js:8`) instantiates the page class, reads `#app` and `#tpl`.
2. `build()` (`app.js:13-29`) clones the `<template>` into live DOM, resolving `{{ path }}` text/attribute interpolation (`app.js:11`), `<sc-for>` loops (`app.js:18-21`), `<sc-if>` conditionals (`app.js:17`), and converting `onClick="{{ fn }}"` attributes into a `_click` property that is **removed from the DOM** (`app.js:24`).
3. Clicks are handled by one delegated listener on `#app` (`app.js:46-48`).
4. `patch()` (`app.js:31-44`) re-renders **in place** — it mutates the existing DOM instead of replacing it, so scroll position and keyboard focus survive re-renders (comment at `app.js:30`).
5. Lifecycle: `componentDidMount` after first render (`app.js:56`), `componentDidUpdate` after every `setState` (`app.js:5`). There is no working unmount path (see F-05).

Each page script declares `class Component extends DCLogic`, keeps page state in `this.state`, returns view data from `renderVals()`, and hard-codes its dataset inside `renderVals()` as compact tuple arrays.

### What is good and must be preserved

- **Zero-dependency, open-in-browser portability.** No build, no server, no CDN JS. This is a genuine asset for a fan site — keep it.
- **The patch-in-place renderer** preserves focus/scroll on re-render — better than most hand-rolled `innerHTML` renderers. It also avoids `innerHTML` entirely: interpolation goes through text nodes and `setAttribute`, so static data cannot inject markup (see §7).
- **Consistent visual identity:** near-black green-tinted surfaces (`#0A0C0B`), single accent green (`#35D07F`), Bebas Neue display + Inter body, per-universe accent colours reused across pages.
- **Confirmed-vs-theory labelling instinct** already present: Doom page separates comic canon / confirmed MCU / fan theory (`doom.html:29-45`); universe page disclaims itself as conceptual (`universe.html:21`); journey rows carry a `src` "source type" field (`journey.js:4`).
- **Fan-project disclaimer** in `README.txt:1` and homepage footer (`index.html:78`).

## 3. Feature inventory vs. brief (§4 of the master prompt)

| Brief feature | Status | Evidence |
|---|---|---|
| A. Homepage hero + countdown | ✅ Works | `index.html:20-38`; countdown `js/index.js:5-7` to 2026-12-18 |
| A. Movie highlights / featured characters | ✅ Works (links are context-free, see F-08) | `index.html:43-45, 52-69` |
| B. Phase-wise timeline | ✅ Works | Rail of 11 titles (`journey.html:24-45`) + phase grid of 34 films (`journey.html:58-89`, `journey.js:36-76`) |
| B. Essential / Strong / Optional categories | ✅ Works | `journey.js:33` (`P` map); consistent with watchlist (see §6) |
| B. Descriptions, story + multiverse connections | ✅ Works | `journey.js:5-16` (`what` / `link` / `why` fields) |
| B. Spoiler-free mode | ⚠️ Partial (F-10) | Toggle at `journey.html:49`; hides only the "what happens" text (`journey.js:77`) |
| B. Movie selection + detail panel | ✅ Works | `journey.html:46-57`, state `i` in `journey.js:2,30` |
| C. Heroes grouped by team/universe | ✅ Works | 6 teams, 30 characters (`heroes.js:4-40`) |
| C. Profile: first appearance, powers, relationships, Doomsday relevance | ✅ Works (relevance is boilerplate, F-12) | `heroes.html:29-34` |
| D. Interactive universe map | ⚠️ Partial (F-14) | 3 selectable nodes + dashed SVG connectors (`universe.html:22-31`); per-connection confirmed/theoretical labels absent |
| D. Character/movie connections per universe | ✅ Works (text lists) | `universe.js:4-7` (`who`/`watch`/`link`) |
| E. Doctor Doom profile (comic, MCU, powers, Reed rivalry, facts vs theories) | ✅ Works | `doom.html:19-46` |
| F. Watchlist: watched, save-for-later, %, resume, filters, persistence | ✅ Works (see F-11) | `watchlist.js:3-4,14-17`; key `doomsday-watch` |

Everything in the brief exists in at least a functional form. The gaps are depth, linkage and maintainability — not missing pages.

## 4. Findings

Severity: **P1** = risks losing/breaking the project, **P2** = user-visible defects or real maintenance traps, **P3** = polish.

### P1 — protect the project

**F-01 · No version control inside the project.**
There is no `.git` in this folder; it is untracked (`?? ./`) inside a home-directory repository containing everything else on the machine. One stray `git add`/`clean` elsewhere, or one lost Downloads folder, ends the project with no history. *Fix (next step, not part of this audit): initialise a dedicated repo here and commit the current state as the baseline.*

**F-02 · Referenced artwork is not shipped.**
`assets/hero.jpg` (`index.html:21`) and `assets/doom.jpg` (`doom.html:25`) do not exist. Both requests 404. The pages degrade to gradients (hero still looks intentional; the Doom portrait is an empty framed box with `role="img"` labelling a picture that isn't there). `README.txt:6-8` calls the images "optional", which contradicts layouts built around them. Meanwhile `assets/2. The Avengers.jpg` (73,892 bytes) arrived during the audit — poster-style naming suggests more artwork is intended, but nothing references the file yet, and its rights/licence status is undocumented. *Fix: either ship permitted artwork under the two referenced names (and give any poster collection a documented home in the catalogue, F-04), or restyle those two blocks so the no-image state is the designed state (and drop the `role="img"` until a real image exists).* 

**F-03 · No tests, lint, or CI of any kind.**
No `package.json`, no test folder, no check script. The audit's `node --check` pass and headless render pass were run ad-hoc. Any future edit can silently break the renderer or a data tuple. *Fix: add a zero-dependency `tests/` check (syntax check all JS + link check + data-consistency check, §6) runnable with plain `node`, documented in `README.md`.*

**F-04 · Content data is triplicated with fragile hand-pairing.**
The movie catalogue exists three times, with no shared IDs:

- `journey.js:5-16` — 11-title rail dataset (title, year, label, colour, 3 texts, source, bg).
- `journey.js:36-75` — 34-film phase grid (title, priority, connection note, colour key).
- `watchlist.js:6-10` — 35-entry watchlist (title, year, priority), keyed **by title string** in `localStorage`.
- Plus a 4-film featured subset in `index.js:8`.

Worse, the journey rail pairs `data[i]` with a completely separate hand-coded SVG art table `art[i]` (`journey.js:18-29`, joined at `journey.js:30`). Adding a film to `data` without adding matching art crashes the render (`art[i][0]` on `undefined`). Adding a film "properly" today means editing 3–4 places in 2 files and keeping priorities in sync by hand. *Fix: one `js/data/catalog.js` exposing movies/characters as keyed objects (`id, title, year, phase, priority, universe, …`); each page script derives its view from it. Priorities are currently consistent (§6) — a shared catalogue makes that structural instead of lucky.*

**F-05 · The site is a blank page without JS, and the renderer has no failure path.**
All content lives inside `<template id="tpl">`; with JS disabled (or blocked/failing), `#app` stays empty on the dark background — no `<noscript>` message anywhere. `app.js:9` dereferences `#app`/`#tpl` without a guard. The framework also has lifecycle holes: `componentWillUnmount` (`index.js:3`) is never called by `app.js` (pages are full reloads, so the countdown interval in `index.js:2` is only cleaned up by page unload), and `get()` (`app.js:10`) throws if a `{{ }}` binding is ever whole-value-missing — a malformed template edit white-screens the page with no fallback. *Fix: `<noscript>` notice per page; guard in `start()`; keep the renderer (it works) but treat template edits as code edits under test (F-03).*

### P2 — user-visible defects & maintenance traps

**F-06 · Styling lives in 229 inline `style` attributes; `style.css` is 3 lines.**
Counts per page: index 62, journey 58, heroes 32, watchlist 27, universe 26, doom 24. There are **zero `@media` queries** in the project. Consequences: the palette (`#35D07F`, `#0A0C0B`, silver gradients) is retyped hundreds of times; a theme change is a 229-site edit; responsive behaviour relies solely on `flex-wrap`, `auto-fit/minmax` grids and `clamp()` used inconsistently. *Fix: migrate to `css/global.css` + `css/components.css` (+ page files) with custom properties for the existing palette — same look, one definition per token. Do this incrementally, page by page, so the site renders identically throughout.*

**F-07 · Responsive weak points (no media queries).**
- Fixed `font-size:72px` headings on journey/heroes/watchlist (`journey.html:20`, `heroes.html:20`, `watchlist.html:20`) vs. `clamp()` on index/universe — at 320 px wide these wrap awkwardly and can overflow with `letter-spacing:3px`.
- Universe selector is hard-coded `repeat(3, minmax(0,1fr))` (`universe.html:22`) and never stacks; three circles squeeze to ~85 px on a phone.
- Journey phase grid is `repeat(5, minmax(220px,1fr))` inside `overflow-x:auto` (`journey.html:61-62`) — by design a horizontal scroll (~1,180 px of columns), undiscoverable on mobile with no scroll hint.
- Homepage hero is fixed `min-height:760px` (`index.html:20`).
- Navigation wraps rather than collapsing (`index.html:17` and clones) — functional, but the header grows tall on small screens.

**F-08 · Cross-page links lose all context.**
Every inbound link is a bare `*.html` href. Index universe cards (`index.html:43-45`) all land on `universe.html` with state `i=0` (MCU) — clicking "X-Men Universe" shows the MCU panel. Featured-film cards (`index.html:53`) all open `journey.html` at film 1 (Iron Man). Character links (`index.html:66-68`) open `heroes.html` with no profile selected. There is no URL state anywhere (no `?film=`, `?hero=`, `?universe=`), so selections can't be shared, deep-linked, or restored by Back. *Fix: read a query param on mount (`?hero=steve-rogers`, `?film=endgame`, `?universe=xmen`) and generate those hrefs — works unchanged under `file://`.*

**F-09 · Navigation (and shell) is copy-pasted ×6.**
The identical `<nav>` block is duplicated in all six templates (e.g. `index.html:15-18`, `doom.html:15-18`), differing only in which link is coloured green. There is no `aria-current="page"` on the active link. Any nav change is a 6-site edit. The disclaimer footer exists **only** on the homepage (`index.html:78`); the other five pages have no footer at all. *Fix: render nav/footer from `app.js` (or one shared JS include) using `location.pathname` for the active state; put the unofficial-fan-project line in the shared footer.*

**F-10 · Spoiler-free mode is partial.**
Default ON is the right call (`journey.js:2,77`), but the toggle only replaces the "WHAT HAPPENS" text with "Hidden in spoiler-free mode." The "WHAT CONNECTS" and "WHY BEFORE DOOMSDAY" columns still show plot outcomes (e.g. Thanos's victory, Doom's credits appearance — `journey.js:8,15`), and the phase-by-phase grid below (`journey.html:58-89`) always shows its connection notes regardless of the toggle.

**F-11 · Watchlist semantics need one decision pass.**
Implemented: watched toggle, save-for-later, `% complete`, resume line, All/Essential/Saved tabs, `localStorage` persistence with `try/catch` (`watchlist.js:3-4,14-17`). Issues:
- No **Strong** (or Optional) filter: tabs are All/Essential/Saved (`watchlist.js:16`), so the two Strong titles (Age of Ultron, Love and Thunder) vanish under "Essential" with no way to isolate them.
- "Resume" is simply the first unwatched entry in list order (`watchlist.js:15`) — if the user deliberately skipped an Optional title, resume points at the skipped film; and it is text only, not clickable.
- Progress % counts Optional titles equally; there is no "Essential progress" figure.
- State keys are raw titles (`watchlist.js:13-14`) — renaming a title in the data silently orphans users' saved progress (another reason for F-04's IDs).
- No reset/clear-progress control; storage write failures are swallowed silently (acceptable, but worth a `catch` comment).

**F-12 · "Confirmed" claims are asserted without sources or dates.**
Heroes are introduced as "Confirmed characters" (`heroes.html:21`) and every profile's Doomsday relevance is the same boilerplate — *"Officially confirmed in the '{team}' group"* (`heroes.html:33`) — generated from the team name, not per-person evidence. The journey `src` field is the constant string *"Story connection (released MCU content)"* for 10 of 11 titles (`journey.js:4`). Cast/release announcements on the homepage (`index.html:73-75`) carry no source or verification date. For a site whose purpose is separating fact from theory (it does this well on the Doom page), hero/journey claims need a per-item `status` (`confirmed` / `reported` / `theory`) and a `verifiedOn` date, rendered honestly in the UI. Two first-appearance entries also blur character vs. actor-version: Gambit is listed as first appearing in *Deadpool & Wolverine* (2024) (`heroes.js:30` — true for the Channing Tatum variant, not the character) and Cassie Lang under *Ant-Man* (2015) (`heroes.js:38` — true of the character, not the listed actor Kathryn Newton). Pick one convention and label it.

**F-13 · Accessibility gaps.**
Positives first: `lang`, viewport meta, visible `:focus-visible` outline (`style.css:2`), real `<button>`s for cards, 44 px targets on key controls, decorative SVGs `aria-hidden`, Doom portrait has `role="img"` + label (`doom.html:25`). Gaps: no skip link; active nav link has colour-only indication (no `aria-current`); spoiler toggle is text-only state (no `aria-pressed`); progress bar is a plain `<div>` with no `role="progressbar"` (`watchlist.html:23`); the sticky hero profile (`heroes.html:24-36`) moves no focus, announces nothing (`aria-live`), and can't be dismissed with Esc; small 11–12 px muted text (`#8F9A93`/`#AAB3AD` on `#0A0C0B`) should be contrast-checked before it is relied on for meaning.

**F-14 · Universe "map" is a selector, not a map — and labels are missing.**
`universe.html` offers 3 circular buttons over a decorative dashed SVG funnel into a Doomsday box. Selection works and detail text is honest ("Conceptual relationship map", `universe.html:21`), but there are no drawn connections between specific characters/films, and no per-connection confirmed-vs-theoretical marking (the brief asks for exactly that distinction). Acceptable as v1; the natural upgrade is F-04's catalogue (universes/characters/movies as data) driving an SVG with labelled edges.

### P3 — polish

- **F-15 · Countdown re-renders the whole page every second** (`index.js:2` → full `build`+`patch` cycle); `componentWillUnmount` that would clear it is dead code (F-05). Works fine at this page size; targeting just the four clock values would be cleaner. Target is local midnight 2026-12-18 (`index.js:5`) — fine, but say "Dec 18" timezone explicitly if precision ever matters.
- **F-16 · `doom.html` runs the JS renderer for a page with zero bindings** (`doom.js:1-3` returns `{}`; 0 `{{ }}` in the template). It still clones/patches the whole DOM once. Harmless, but it's the one page that could be pure static HTML — relevant if F-05's `<noscript>` fallback is ever built.
- **F-17 · Metadata/SEO basics absent:** no favicon (browser 404s `/favicon.ico`), no meta description/OG/theme-color, page titles inconsistent (`<title>Movie Journey</title>`, `journey.html:6`, vs. branded homepage title). Add a shared head block.
- **F-18 · Priority vocabulary collision on the journey rail:** the pill mixes watch-priority with type — "Multiverse Connection" sits where Essential/Optional sit (`journey.js:4-6,10-13`), while the colour legend (`journey.html:22`) encodes universe type. Two axes (priority ⨯ universe) are squeezed into one label+colour pair. The shared catalogue (F-04) should store them as separate fields.
- **F-19 · Code readability:** page scripts are dense one-liner tuple arrays (`heroes.js`, `watchlist.js:6-10`) — compact but hostile to diffs and review; `Component`/`DCLogic`/`start` are un-namespaced globals; templates use capitalised `onClick="{{…}}"` which only works because the HTML parser lower-cases attribute names before `app.js:24` sees them. All functional today; all worth normalising during the F-04/F-06 work, not before.
- **F-20 · `README.txt`, not `README.md`:** instructions are accurate and short (`README.txt:3-12`) but there's no feature/architecture doc. The `docs/` set created alongside this audit fills that gap without touching the original file.

## 5. Broken-functionality check (what was actually verified)

| Check | Result |
|---|---|
| JS syntax (`node --check` ×7) | ✅ All pass |
| Headless Edge render, all 6 pages (`--dump-dom`, `file://`) | ✅ All 6 render live content (countdown target, "0% complete / 0 of 35", spoiler panel, hero cards, universe nodes, Doom page) |
| Internal links | ✅ All hrefs resolve to existing pages (6-page fully cross-linked nav) |
| Referenced assets | ❌ `assets/hero.jpg`, `assets/doom.jpg` missing (F-02); favicon missing (F-17) |
| Interactive paths (clicks) | ⚠️ Verified by code path + render, not by automated clicking — no test harness exists (F-03). Delegated handlers (`app.js:46-48`) cover all `onClick` bindings exercised in templates. |

No load-time JavaScript errors were observed in headless rendering. Nothing in the brief is currently *broken* — the defects above are fragility, missing polish and maintenance risk, not failures.

## 6. Data consistency (cross-checked title-by-title)

- **Priorities agree** between the journey phase grid and the watchlist for all 34 shared films (E/S/O everywhere). This invariant currently holds by hand (F-04).
- **Counts:** journey rail 11 titles · phase grid 34 films (P1:6 P2:6 P3:9 P4:6 P5:6 P6:1) · watchlist 35 entries (the same 34 + *Loki (S1–S2)*, watchlist `journey.js`-absent but present on the rail as a Multiverse title) · heroes 30 characters in 6 teams (Avengers 5, New Avengers 6, Fantastic Four 4, X-Men 7, Wakanda 2, Other 6) · featured films on home 4 · universes 3.
- **Release date** "December 18, 2026" is consistent across `index.html:31,73`, `journey.js:16`, `watchlist.js:17`.
- The asymmetries that *are* inconsistent: *Loki* is Essential in the watchlist, "Multiverse Connection" on the rail, and absent from the phase grid (it's a series, so the grid exclusion is defensible — but the catalogue should encode `type: series|film` and say so).

## 7. Security & performance notes

**Security — posture is good for a static site.**
No backend, forms, cookies, tracking, secrets, `eval`, or `innerHTML` anywhere (grep-verified). The renderer's interpolation is inherently safe: text via text nodes, attributes via `setAttribute`, inline `onClick` handlers stripped and replaced with JS properties (`app.js:24`). `localStorage` values are only ever used as boolean keys, never rendered as markup. Remaining notes, none urgent: (1) no CSP — when one is added, the 229 inline `style` attributes and inline-handler *source* in templates will require `'unsafe-inline'` unless F-06 lands first; (2) all data is internal and static, so there's no injection surface today — keep it that way by never rendering remote/user text with anything stronger than the current text-node path.

**Performance — fine at this size, two waste points.**
~50 KB of first-party text total; only external cost is Google Fonts (Bebas Neue + Inter 400–700 — could trim weights). The waste: (1) the 1 s full-tree rebuild behind the countdown (F-15); (2) renderer overhead on the fully static Doom page (F-16). Fonts need internet (`README.txt:12` acknowledges this); offline, the stack falls back to system sans gracefully.

## 8. Recommended order of work (additive, identity-preserving)

1. **Baseline:** dedicated git repo + initial commit (F-01). Zero code change.
2. **Safety net:** `tests/` zero-dependency checks (syntax, links, data parity) + `<noscript>` notes (F-03, F-05). Zero visual change.
3. **One catalogue:** `js/data/catalog.js` with IDs; rewire journey/watchlist/heroes/universe/index to derive from it; migrate `doomsday-watch` storage keys to IDs with a one-time title-key fallback (F-04, F-11, F-12 status fields included here).
4. **Deep links + shared shell:** `?film=/?hero=/?universe=` on mount, JS-rendered nav/footer with `aria-current` and the disclaimer on every page (F-08, F-09).
5. **CSS extraction:** design tokens from the existing palette → `css/global.css`, components, pages; add the missing media queries at 720 px/480 px breakpoints; same pixels, maintainable code (F-06, F-07).
6. **Content honesty pass:** per-item confirmed/reported/theory + verified-on dates; fix Gambit/Cassie first-appearance convention; complete spoiler-free coverage (F-10, F-12).
7. **Artwork decision:** ship permitted `assets/hero.jpg` + `assets/doom.jpg`, or redesign those blocks for the no-image state (F-02).
8. **Polish:** favicon/meta/titles, `aria-pressed`/`progressbar`/focus-management for the hero panel, Strong/Optional watchlist filters + clickable resume + reset (F-11, F-13, F-17).

Detailed sequencing lives in `ROADMAP.md`; the target structure in `ARCHITECTURE.md`; per-page feature detail in `FEATURES.md`.

## 9. Explicitly not recommended

- **Framework migration / build step.** The zero-dependency `file://`-friendly model is a feature of this project. The catalogue + CSS work above gets the maintainability wins without surrendering it.
- **Moving pages into `pages/` now.** Broke-nothing beats tidiness: relative links, `file://` publishing and the README all assume root-level pages. Revisit only if a build step is ever adopted deliberately.
- **Deleting the custom renderer** while pages depend on its patch-in-place behaviour. Harden and test it (steps 2–3) instead.
