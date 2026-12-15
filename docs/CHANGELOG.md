# DOOMSDAY — Changelog

Format: newest first. Dates are authoring dates, not release dates.

## Unreleased

### Changed
- Header status bar ("Signal // all universes monitored" / "Midnight approaching") removed from all six pages by request, along with its `.dd-status` CSS; hazard stripe now sits directly above the header bar.
- Header bar replaced with the provided design on all six pages: hazard stripe, status bar, compass brand SVG, numbered nav tabs (01 Home … 06 Watchlist, Doom tab with warning icon in ember), active-tab ember underline via `aria-current="page"` (now correctly set per page — previously colour-only). Real page hrefs wired (provided markup used `#` placeholders). CSS added to `style.css` under `.dd-*` prefixed classes matching the provided rules; Space Grotesk + Space Mono added to the Google Fonts link on every page (existing Bebas Neue/Inter body typography unchanged). Verified: old nav markup gone from all templates, active href correct per page, CSS braces balanced, headless Edge renders the header live, all pages HTTP 200 on the local server.
- Homepage hero background image removed by request: the `assets/hero.jpg` layer in `index.html` deleted (radial-gradient backdrop remains) and the generated `assets/hero.jpg` derivative removed. Supplied original `assets/11. Doomsday.png` untouched; journey rail and Doom portrait artwork unaffected.

### Added
- Supplied artwork wired into the site (resolves audit F-02): the 11 images in `assets/` (`1. Iron Man` … `11. Doomsday`) mapped 1:1 to the journey rail titles. Optimised JPEG derivatives (≤480 px posters, ~680 KB total vs ~5.3 MB originals, which are left untouched) in `assets/posters/`; `assets/hero.jpg` (homepage backdrop) and `assets/doom.jpg` (Doom portrait) generated from `11. Doomsday.png` at the paths the templates already referenced. Journey rail cases and homepage featured tiles now show poster artwork (`loading="lazy"`, `object-fit:cover`) over the previous SVG/gradient art, which still serves as fallback if an image fails (`onerror` self-removes the `<img>`). Deliberately not used: watchlist rows, phase grid and hero cards — only 11 of 34 films / 30 characters have artwork, and partial imagery there would look inconsistent. Not visually verified by the agent (no image-input support): mapping relies on the numbered filenames matching rail order exactly, plus OCR confirmation for *Deadpool & Wolverine* ("July 26") and *Loki*; the project owner should eyeball `#7 Black Panther` (Wakanda Forever slot) and `11. Doomsday` composition.
- `docs/PROJECT_AUDIT.md` — complete audit of the existing site (architecture, features, 20 findings F-01…F-20, data cross-check, security/performance notes, recommended order of work). No site code changed.
- `docs/ARCHITECTURE.md`, `docs/FEATURES.md`, `docs/ROADMAP.md`, `docs/CHANGELOG.md` — project documentation set. Audit is the baseline record for the pre-existing site below.

## Pre-audit baseline (existing site, as found 2026-12-15)

The site shipped as a zero-dependency static folder (`README.txt`): six pages (`index`, `journey`, `heroes`, `universe`, `doom`, `watchlist`) rendered by a hand-rolled `<template>` micro-framework (`js/app.js`, `DCLogic`/`start()`), inline styles throughout, data hard-coded per page script, watchlist progress persisted in `localStorage` under `doomsday-watch`, Google Fonts (Bebas Neue + Inter), unofficial-fan-project disclaimer. Verified at audit time: all JS passes `node --check`; all six pages render headlessly in Edge; all internal links resolve. Known gaps recorded as F-01…F-20 in `docs/PROJECT_AUDIT.md` (no in-project git repo, `assets/hero.jpg`/`assets/doom.jpg` referenced but not shipped, triplicated content data, no tests).
