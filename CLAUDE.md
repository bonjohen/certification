# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Multi-provider certification exam study site. Browser-based practice quizzes backed by JSON question banks. The shared quiz engine, loader, navigation, persistence, and hint system are provider-agnostic — new providers plug in by adding data and a provider page.

## Commands

```bash
npm start                    # http-server on port 8090, opens browser
npm test                     # vitest run (all tests)
npm run test:watch           # vitest in watch mode
npm run test:coverage        # vitest with v8 coverage
npx vitest run tests/unit/quiz-engine.test.js  # single test file
```

No build step — pure static site. Tests use vitest + jsdom (configured in `vitest.config.js`). ESM imports from `https://esm.sh/` are aliased to node_modules in the vitest config.

## Search the lessons first

Before you start a task or fix a bug, search John's lessons for it. Describe the problem in plain words, and run this from the repo root:

```bash
node ../lessons/scripts/find-lesson.mjs "links 404 after moving the site"
```

`bonjohen/lessons` needs to be cloned beside this repo, and pulled. If it is missing, clone it. If you can't, say so and carry on. When a lesson fits, follow it and name it in your report.

## Current Providers (10)

| Provider | Prefix pattern | Landing page | Data dir |
|----------|---------------|--------------|----------|
| Azure | `az-*`, `dp-*`, `ai-*`, `sc-*` | `azure.html` | `data/azure/` |
| AWS | `clf-*`, `saa-*`, `dva-*`, `soa-*`, `dea-*`, `mla-*`, `aif-*`, `aip-*`, `aib-*`, `sap-*` | `aws.html` | `data/aws/` |
| GCP | `gcp-*`, `cloud-data-engineer`, `gen-ai-leader`, `pro-ml-eng` | `gcp.html` | `data/gcp/` |
| Anthropic | `cca-*`, `ccar-*`, `ccdv-*`, `ccao-*` | `anthropic.html` | `data/anthropic/` |
| CompTIA | `sy0-*`, `cas-*`, `cv0-*`, `core*`, `pt0-*`, `cs0-*` | `comptia.html` | `data/comptia/` |
| ISC2 | `cissp`, `ccsp`, `sscp`, `cap` | `isc2.html` | `data/isc2/` |
| GitHub | `gh-*` | `github.html` | `data/github/` |
| Databricks | `db-*` | `databricks.html` | `data/databricks/` |
| NVIDIA | `nv-*` | `nvidia.html` | `data/nvidia/` |
| Cisco | `810-*`, `aitech` | `cisco.html` | `data/cisco/` |

## Architecture

### Core JS modules (all ES modules in `js/`)

- **`quiz-page.js`** — The live quiz (`quiz.html`), a plain script. Saves to `atlas:<exam id>:state`; `?q=<question id>` opens one question. The last question links to results.
- **`results-page.js`**, **`results.js`** — Results page and its scoring (pure). **`progress.js`** reads saved progress (pure). **`ui.js`** has the resume bar. **`theme.js`** applies light or dark.
- **`catalog-page.js`**, **`catalog-index.js`**, **`catalog-quiz.js`** — draw the exam lists, front page counts and exam status from `data/catalog.json`.

Not loaded by any page since 2026-12-23 (removal proposed as S4 7):

- **`app.js`** — Quiz page controller. `getProviderFromExam()` maps exam-code prefixes to provider keys (used for back-links, branding, data paths). `QuizApp` class orchestrates DOM, engine, loader, and progress tracker. Also exports `sanitizeHTML()` for safe innerHTML rendering.
- **`exam-loader.js`** — Fetches JSON exam files, validates against `data/schema/certification.schema.json` using Ajv 2020-12 (loaded from esm.sh in browser, aliased in vitest). Caches schema after first load.
- **`quiz-engine.js`** — Stateless quiz logic: scoring, answer checking, hint progression, question navigation. No DOM dependency.
- **`progress-tracker.js`** — localStorage persistence. Saves/restores quiz state keyed by exam code. Handles migration of old storage formats.
- **`results-app.js`** — Results page controller (`results.html`). Shows score, category/difficulty breakdowns, timeline, and per-question detail.

### Design system: Signal (`system/`; tokens keep their old `--atlas-` names)

- `system/tokens.css` — CSS custom properties (colors, spacing, typography, radii)
- `system/system.css` — Base component styles (nav, cards, buttons, layout)
- All pages use these tokens. Provider pages have no styles of their own.

### Site files

Every page head carries a description, link preview tags, icons (`favicon.ico`, `favicon.svg`, `icons/site/`) and `site.webmanifest`. Copy the whole head from an existing page when adding one, and add the page to `sitemap.xml`.

### Data format

Exam data is JSON at `data/{provider}/{exam-code}.json`, validated against `data/schema/certification.schema.json`.

`data/catalog.json` holds the editorial metadata for every exam: display code, title, description, level, `status` (`active`, `beta`, `updating`, `retiring`, `retired`, `course`), `gaDate`, `retireDate`, `replacedBy`, `note`, `source` URL and `checked` date. A course that isn't the provider's own names its company in `by` and gets its own section. "New" is computed from `gaDate` (`newDays`, default 180), never stored. Provider pages, the index counts and the quiz status banner all render from it (`js/catalog.js`, `js/catalog-page.js`, `js/catalog-index.js`, `js/catalog-quiz.js`). Retired exams are hidden unless the visitor turns on "Show retired"; their banks are kept. `tests/unit/catalog.test.js` fails if an exam file has no catalog entry.

A question has four to six choices. `correctAnswer` holds the letters of the right ones in order: `"C"`, or `"BD"` when two are right. A saved answer has the same form, and only the full set counts. When a question is replaced by one with another number of right answers, the quiz opens it again and keeps the old answer under `replaced`.

### Key pages

- `index.html` — Provider selection landing page
- `{provider}.html` — Exam card listing for a provider
- `quiz.html?exam={exam-code}` — Quiz interface (loads JSON from `data/{provider}/{exam-code}.json`)
- `results.html` — Post-quiz results with breakdowns

### Adding a New Provider

1. Create `{provider}.html` (copy an existing provider page, update branding and `data-provider` on the `#catalog` div)
2. Add provider card to `index.html`
3. Register in `js/app.js`: add prefix matching to `getProviderFromExam()`, add entries to `setBackLinks()` and `updateExamInfo()`
4. Create `data/{provider}/` with JSON exam files matching `data/schema/certification.schema.json`
5. Add an entry per exam to `data/catalog.json` (with its source URL and check date)

### Adding or retiring an exam

Add the bank under `data/{provider}/` and its row in `data/catalog.json`. To retire one, set `status: "retired"`, `retireDate` and `replacedBy`; never delete the bank (saved progress points at it).

### Scripts (`scripts/`)

- `accessibility-audit.js` — Runs axe-core accessibility checks
- `refresh.py` — Claims, checks and builds one exam bank at a time from a draft. Method: `docs/refresh/PRIMER.md`
- `blind_check.py` — A lighter model answers a bank without the key (`claude -p`) and names doubts. Changes nothing
- `live_check.cjs` — Compares the published site with the checkout and answers questions in a browser. `.github/workflows/live-check.yml` runs it after each publish

## Decision-Making

When facing architectural or implementation choices:
1. Choose the best option based on project constraints (simplicity, determinism, restart-safety)
2. Document the decision in `docs/todo.md` under "Resolved Decisions"
3. Prefer: simplicity over cleverness, determinism over parallelism, file-based over networked

## Invariants

- Never delete user data; only move or rename
- Questions must not be guessable from their form: `tests/unit/guessing.test.js` limits it. Never raise a ceiling in `tests/fixtures/guessing-ceilings.json`; fix the choices
- Bank text may use `code`, `em` and `strong` tags; the quiz shows other markup as text (`rich()` in `js/quiz-page.js`)
- `tests/unit/answer-keys.test.js` fails when a bank's keys don't fit its explanations. Fix the keys, never the limit
- After a deliberate change to a right answer, run `python3 scripts/refresh.py seal <id>` and read what it prints. Never seal to make a test pass
- Never reorder a question's choices without updating the letters in its hints; name options by content in new explanations
- Processing must be idempotent and restart-safe
- Completed outputs must never be silently overwritten
- New providers must not introduce provider-specific rendering, storage, or navigation logic
