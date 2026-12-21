# Project TODO

Review date: 2026-05-08

## Important

All important items resolved (2026-05-08).

## Nice-to-have

No items remaining.

## Resolved Decisions

- **XML removal complete** (2026-05-07): All XML data, parser, scripts, tests, and schema removed. JSON is the sole data format.
- **Lessons exposed on website** (2026-05-07): lessons.html (card grid with filters) + lesson.html (markdown viewer via marked.js from esm.sh). Nav updated site-wide.
- **CSP on lesson viewer** (2026-05-07): Allows esm.sh (scripts), Google Fonts (styles), gstatic (font files), and unsafe-inline for the module script.
- **Accessibility audit refreshed** (2026-05-08): 15 pages audited, 1 pre-existing moderate violation on quiz.html (landmark regions). All new pages clean.
- **Lessons nav scoping** (2026-05-08): Lessons link appears on index, provider pages, lessons.html, and lesson.html. Excluded from quiz.html (focused interface) and results.html (post-quiz flow).
- **Stale artifacts cleaned** (2026-05-08): log/, output/, tmp/ added to .gitignore. Tracked artifacts removed. deployment-guide.md updated to current file structure.
- **Signal restyle** (2026-12-21, queue S1): Atlas tokens now carry the Signal palette of johnboen.com/ai-map (paper #F4F1EA, raised #FBF9F4 for cards, ink #14161A, muted #62666D, rules #D9D4C7). One accent: `--atlas-accent` #C2410C (text, thin lines, progress); `--atlas-accent-2` #E0531F kept for fills (unused today). Status colors retuned to pass 4.5:1 on paper and raised (good #4F6B2E, bad #A3302A, warn #7E6018). Fonts Newsreader / Geist Sans / Geist Mono from @fontsource 5.3.1 on jsdelivr, CSP updated on every page. Radii tightened to 3/4/6 px. Token names and the `atlas:` localStorage keys stay, so saved progress and theme survive.
- **Dark theme** (2026-12-21): Signal has no dark mode, so it's derived: ink ground #14161A, raised #1D2025, paper text, orange lifted to #FF6A2B (Signal's favicon stroke). Text on accent, good or bad fills uses `--atlas-paper`, not white, so it holds contrast in both themes.
- **Provider colors** (2026-12-21): stay as chips, logo tiles, the 3px hover bar and the results banner's top edge. Results buttons and filters moved from the provider color to ink.
- **Brand marks** (2026-12-21): favicon.svg and the nav mark are the Signal pulse mark from the AI map; footers link johnboen.com in the AI map's mono orange. The "Atlas" name stays (renaming is John's call).
- **Phone layout** (2026-12-21, S1 11): under 560 px the site nav wraps its links under the brand and provider heroes stack the logo above the title; under 720 px the quiz action bar bleeds to the narrower shell padding; under 480 px the quiz hides keyboard hints and the 'n correct' label. No page scrolls sideways at 320–600 px.
- **Catalog and status model** (2026-12-21, S2): `data/catalog.json` replaces the hard-coded badges in each provider page and `data/azure/manifest.js` (renamed to `manifest.retired.js`, kept for history). NEW is computed for 180 days after `gaDate` so it can't go stale. Retired exams are hidden by default and shown as faded ghosts with a struck code under "Show retired" (stored in `atlas:show-retired`). GCP training-course banks get status `course`. Anthropic's CCA-F is shown as CCAR-F; the file and saved progress keep the old id. Index counts exclude retired exams.
