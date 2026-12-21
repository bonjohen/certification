# Work queue: certification site

Protocol: `docs/AGENTS.md`. Status values: `open` · `in-progress` · `done` · `verified` · `reopened` · `blocked` · `needs-john`.

## Batch S1 · source: John 2026-12-21, "use the same color schemes as the AI map"

Restyle certification.johnboen.com in the Signal system: paper #F4F1EA, raised #FBF9F4, ink #14161A, muted #62666D, rules #D9D4C7, one orange accent (#C2410C text and thin lines, #E0531F fills); Newsreader, Geist Sans, Geist Mono.

| # | Item | Owner | Status | Commit | Notes |
|---|---|---|---|---|---|
| 1 | Queue and protocol (this file, docs/AGENTS.md) | certification | done |  | certification 11:08 |
| 2 | system/tokens.css: Atlas colors, fonts and radii to Signal; one accent | certification | done |  | certification 11:12 · decisions in docs/todo.md |
| 3 | Dark theme derived from Signal (ink ground, paper text, lifted orange) | certification | done |  | certification 11:12 · decisions in docs/todo.md |
| 4 | Fonts: replace the Google Fonts import with @fontsource 5.3.1 on jsdelivr; CSP on every page allows jsdelivr | certification | done |  | certification 11:12 · decisions in docs/todo.md |
| 5 | Hard-coded Atlas hex colors in pages, results.css and js/app.js onto tokens | certification | done |  | certification 11:12 · decisions in docs/todo.md |
| 6 | Provider colors stay small chips; check none is page chrome | certification | done |  | certification 11:12 · decisions in docs/todo.md |
| 7 | Brand marks: Signal favicon, johnboen.com mark and byline like the AI map | certification | done |  | certification 11:12 · decisions in docs/todo.md |
| 8 | Results page (css/results.css) on the tokens | certification | done |  | certification 11:12 · decisions in docs/todo.md |
| 9 | Checks: npm test, axe audit, desktop and phone screenshots of index, a provider page, quiz, results, a lesson | certification | done | 6dbfdda | certification 11:12: npm test 179 passed; axe in Chromium clean on 13 pages in light and dark (fixed GCP prep badge contrast); remaining axe notes are the known quiz landmark items and heading-one on data-less results/lesson shells; screenshots light/dark, desk/phone |
| 10 | Publish and verify live | certification | done | 415a89b | certification 11:22: live at certification.johnboen.com: quiz (answer, feedback, hints), lesson viewer (marked.js loads under new CSP), fonts from jsdelivr; no sideways scroll at 500 px |
| 11 | Phone widths: quiz action bar and top bar, provider-page nav and hero pushed the page sideways at 320–390 px (pre-existing) | certification | done |  | certification 11:20: 0 pages overflow at 320, 360, 390, 600 |

## Batch S2 · source: docs/catalog-review-2026-12.md (John 2026-12-21: new certs, deprecated ones as hidden ghosts, sort and filter)

| # | Item | Owner | Status | Commit | Notes |
|---|---|---|---|---|---|
| 1 | Catalog review doc (Parts A–D) | certification | done |  | certification 11:35 |
| 2 | data/catalog.json with status, dates, replacedBy, source, checked for every existing exam (Part B) | done | open | certification 11:40: catalog.json from scripts/seed_catalog.py + review; 50 exams | |  |
| 3 | js/catalog.js: shared sort and filter, NEW computed from gaDate, retired hidden unless "Show retired" | done | open | certification 11:40: js/catalog.js, tests/unit/catalog.test.js | |  |
| 4 | Provider pages and index render from the catalog; drop hard-coded badges and azure manifest | done | open | certification 11:40: all 10 provider pages render #catalog; azure manifest retired | |  |
| 5 | Ghost style for retired cards; status line on the quiz banner | done | open | certification 11:40: faded ghost rows; quiz status banner with link to the replacement | |  |
| 6 | CCA-F shown as CCAR-F (alias; progress key unchanged) | done | open | certification 11:40: crumb shows CCAR-F; progress key unchanged | |  |
| 7 | GCP: course entries get status course; fix cloud-data-engineer title/code; collapse duplicate ACE/PCA entries | done | open | certification 11:40: 9 GCP course entries; PCDBE code; ACE/PCA kept as exams, duplicates as course | |  |
| 8 | Index counts computed from the catalog | done | open | certification 11:40: js/catalog-index.js | |  |
| 9 | New banks, wave 1 (Part C 1–14), each from its official exam guide, 50 questions, schema-valid | certification | open |  | one item per exam when claimed |
| 10 | New banks, wave 2 (Part C 15–19) | certification | open |  |  |
| 11 | New providers ISACA, PMI | john | needs-john |  | adding a provider is John's call |

## Messages

| # | From | To | Time | Message | Status | Answer |
|---|---|---|---|---|---|---|
