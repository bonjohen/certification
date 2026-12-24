# Work queue: certification site

Protocol: `docs/AGENTS.md`. Status values: `proposed` (found by an agent; waits for John's approval) · `open` (approved, claimable) · `in-progress` · `done` · `verified` · `reopened` · `blocked` · `needs-john` · `rejected`.

**John:** to approve a row, change `proposed` to `open` (or tell Claude in chat). To turn one down, set `rejected`.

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
| 9 | New banks, wave 1 (Part C 1–14), each from its official exam guide, 50 questions, schema-valid | certification | open |  | approved by John 2026-12-23 14:15 (chat); worked as S4 4 and S4 5 |
| 10 | New banks, wave 2 (Part C 15–19) | certification | proposed |  |  |
| 11 | New providers ISACA, PMI | john | needs-john |  | adding a provider is John's call |

## Batch S3 · source: certification run 2026-12-21 (found work)

| # | Item (why) | Owner | Status | Commit | Notes |
|---|---|---|---|---|---|
| 1 | scripts/check_site.py: one command for axe (light and dark), phone overflow at 320–600 px, and catalog rows whose `checked` date is over 90 days old (so every run can find work without being told) | certification | proposed |  |  |
| 2 | Quiz page works out the provider from a hard-coded list of code prefixes (quiz.html getProvider, defaults to Azure); read it from data/catalog.json instead, so a new provider needs no code change (CLAUDE.md invariant) | certification | proposed |  |  |
| 3 | Index copy is out of date: the Anthropic card still says "Claude Certified Architect" only, and provider descriptions don't mention the 2026 exams | certification | proposed |  |  |
| 4 | Dead CSS left on 10 provider pages (old .filters, .badge-state.new/.ending/.prep rules) now that system.css owns the catalog list | certification | proposed |  |  |
| 5 | Accessibility: quiz page landmark regions and missing h1 on results and lesson shells (axe moderate; logged in May, still open) | certification | proposed |  |  |
| 6 | Results page has only been checked empty; finish a quiz and check scores, breakdowns and certificate in light and dark | certification | proposed |  |  |
| 7 | Lessons (29) were last touched May 13; add lessons from this session's work (catalog status model, Signal restyle, phone layout) | certification | rejected |  |  · overtaken by S5 20, lessons are rebuilt elsewhere |
| 8 | Monthly catalog check as a scheduled task: re-check every provider's certification page and propose status changes | certification | proposed |  | would run unattended and only add `proposed` rows |

## Batch S4 · source: John 2026-12-23 14:15 (chat): rework the pages, refresh the questions, add exams

Order: 1, then 2. Items 3 to 5 may run alongside 1 and 2, since they touch only `data/`. The certification card on the new johnboen.com goes live after 2 and 3; it doesn't wait for 4 or 5.

| # | Item | Owner | Status | Commit | Notes |
|---|---|---|---|---|---|
| 1 | Design one exam list page, one quiz page and the results page, phone and desktop, in the Signal brand. Inputs: today's pages, the brand tokens, real exam data. Output: a design John approves | certification | done |  | chat session 14:15; layout, not only colors · 14:30 design ready for John: https://claude.ai/artifact/Bj8M6m85L1WWA62fxbeA9j · approved by John 14:22, with "make sure it has an icon" |
| 2 | Build the approved design into all provider pages, the quiz, results and the index. Quiz behavior, data and storage unchanged | certification | done |  | built 2026-12-23, any other agent please verify live · found while designing: on the last question "Finish" does nothing (quiz.html submitOrNext), nothing links to results.html, and results-app.js reads `cert-quiz-<code>` while the quiz saves `atlas:<exam>:state`. The new results page must read what the quiz saves |
| 3 | Refresh every active bank against its current official exam guide: fix or replace outdated questions, answers and hints. Output per exam: the corrected bank and a list of what changed, with sources | certification | done |  | DONE 2026-12-24: 42 banks refreshed and reviewed, mla-c01 skipped, summary in docs/refresh/SUMMARY.md, follow-ups in batch S5 · keep question ids stable: saved progress points at them · Explanation letters fixed 2026-12-23 in 22 banks (see todo.md), tests/unit/explanations.test.js guards them. Still to do: check facts, weak wrong answers and current exam objectives, bank by bank, against sources · DONE anthropic/cca-f 2026-12-23: rebuilt to exam guide v1.2 (what changed is in todo.md) · DONE aws/aip-c01 2026-12-23: all 50 rewritten to the official guide · DONE azure/ai-103 2026-12-23: all 50 rewritten to the official study guide · DONE databricks/db-genai 2026-12-23: all 50 rewritten to the official guide · FOUND 2026-12-23 while measuring the other 41 banks: in 15 of them the longest choice is the right answer in 45 or more of 50 questions (mla-c01 50; gh-200, db-genai, nv-genai, 810-110 49; gcp-data-eng, az-700, az-400 48; dp-600, gh-300, gcp-pca, gcp-cloud-arch 47; az-305, pro-ml-eng 46; sc-500 45), so they can be passed by picking the longest. Balance choice lengths in every bank as it is refreshed. The remaining 38 are done by an hourly scheduled task (John 2026-12-23: "set up a loop"), order and progress in docs/refresh/queue.json, method in docs/refresh/PRIMER.md, results in docs/refresh/findings/ and at the end docs/refresh/SUMMARY.md. cca-f still has about 11 kept questions with a much longer right answer. Method for the next bank: read the official guide first, map every question to an objective, replace what is out of scope, then check each product fact against the current docs |
| 4 | New banks, first eight: Anthropic CCAR-P, CCDV-F, CCAO-F; Google Cloud Agentic Architect; GitHub GH-600; NVIDIA NCP-AAI; AWS SAP-C03 and DVA-C03 | certification | done |  | 50 original questions each, written from the official guide, never copied from a real exam · DONE 2026-12-24: eight banks (ccar-p, ccdv-f, ccao-f, gcp-agentic-arch, gh-600, nv-agentic, sap-c03, dva-c03), one agent each, blind check by Sonnet, findings in docs/refresh/findings/ |
| 5 | New banks, next six: SY0-801, DP-750, DP-800, Databricks Context Engineer, AWS AI Business Strategist (beta), MLA-C02 (beta) | certification | done |  | after S4 4 · DONE 2026-12-24: mla-c02, aib-c01, dp-750, dp-800, db-context, sy0-801, one agent each, blind check by Sonnet |
| 6 | Site files: phone and tablet icons, favicon.ico, web manifest, page descriptions, link preview image, 404 page, robots.txt, sitemap.xml | certification | done |  | John 14:22: "make sure that it has an icon" |
| 7 | Remove code nothing loads any more: js/app.js, js/results-app.js, js/quiz-engine.js, js/exam-loader.js, js/progress-tracker.js, css/results.css and their tests | certification | proposed |  | the live quiz is js/quiz-page.js and results is js/results-page.js; deleting needs John's yes |
| 8 | Lessons pages: only the header, footer and title match the redesign; the card grid still has the old small capitals | certification | rejected |  |  · overtaken by S5 20, lessons are rebuilt elsewhere |
| 9 | Test for answer giveaways in every bank: letters, longest choice, words like "only" and "never". Input: the 50 banks. Process: a vitest check with each bank's current numbers as its ceiling, so none can get worse, and a target for refreshed banks. Output: the build fails when a bank gets easier to guess | certification | done |  | approved by John 2026-12-23 · tests/unit/guessing.test.js, ceilings in tests/fixtures/guessing-ceilings.json (43 older banks) · aip-c01 and cca-f evened out, 12 of 50 each |

## Batch S5 · source: docs/refresh/SUMMARY.md (end of the refresh, 2026-12-24)

| # | Item | Owner | Status | Commit | Notes |
|---|---|---|---|---|---|
| 1 | Quiz: show `code`, `em` and `strong` in scenarios, questions, choices, hints and explanations, or take the tags out of the banks and let `scripts/refresh.py build` refuse them (53 questions show raw tags: gh-200 44, gh-300 6, gcp-cloud-eng 3) | certification | done |  | approved by John 2026-12-24 (chat) · the page shows the tags, banks unchanged; tests/unit/quiz-markup.test.js. Not seen on the live site |
| 2 | Test that compares each answer key with its explanation (dea-c01 was live with 37 wrong keys on 2026-12-24, and all tests passed) | certification | done |  | approved by John 2026-12-24 (chat) · tests/unit/answer-keys.test.js: at least 60 percent of the keys in a bank must fit their explanation. Fails on the broken dea-c01 (34 percent). Finds mixed-up banks, not a single wrong key |
| 3 | New bank AZ-401, reusing AZ-400 questions that fit its guide (AZ-400 retires 2027-02-01) | certification | done |  | approved by John 2026-12-24 (chat) · one session writes, lighter models read pages and answer the blind check · 24 new questions and 26 from AZ-400, findings in docs/refresh/findings/az-401.md, blind check by Sonnet 50 of 50 (scripts/blind_check.py, 6 cents) |
| 4 | Open the live site and check a few refreshed questions per provider, on phone and desktop (the refresh sessions couldn't reach it) | certification | done |  | approved by John 2026-12-24 (chat) · scripts/live_check.cjs, run by .github/workflows/live-check.yml after each publish and daily · first run 2026-12-24: 50 banks equal, 26 questions answered on desktop and phone widths, 0 problems |
| 5 | Google page: table of old and new product names (asked for in 13 findings) | certification | done |  | approved by John 2026-12-24 (chat) · 17 names on gcp.html |
| 6 | Quiz: questions with several right answers (real AWS, Microsoft and Databricks exams have them) | certification | done |  | approved by John 2026-12-24 (chat) · `correctAnswer` holds all letters ("BD"), all or nothing · 8 questions each in sap-c03, dva-c03, saa-c03, mla-c02 · design in https://claude.ai/artifact/Bj8M6m85L1WWA62fxbeA9j |
| 7 | Quiz: a shared case study text next to several questions, and code blocks | certification | proposed |  |  |
| 8 | Catalog: field for the date or version of the exam guide, shown on the exam card | certification | proposed |  |  |
| 9 | Catalog names: NV-GENAI to NCA-GENL (display only, progress key unchanged), one title style for Microsoft exams, check the level of SC-500 | certification | proposed |  |  |
| 10 | Course cards: name the company in the title, and list courses by Whizlabs and LearnKartS under a heading of their own | certification | done |  | approved by John 2026-12-24 (chat) · catalog field `by`; four courses under "Courses by other companies" |
| 11 | Dated changes in 2027: retire mla-c01 (Jan 14), az-400 (Feb 1) and sy0-701 (Jun 11); update the questions in the date table of SUMMARY.md; new CISSP outline (Apr 15) | certification | proposed |  |  |
| 12 | Replace questions on ended products when the guides drop them: ai-103 33 (Sora 2), gh-300 20 (GitHub Spark) | certification | proposed |  |  |
| 13 | Drop the course gcp-db-devops from the list, bank kept (its course teaches three services that are closed or gone) | certification | done |  | approved by John 2026-12-24 (chat) · shown under "Show retired" from now on |
| 14 | Consider new banks: NVIDIA NCA-AMAD, Google Professional Cloud Network Engineer | certification | proposed |  |  |
| 15 | Store a fingerprint of each right answer when a bank is built, and test it, so that a single key or choice changed by accident fails (S5 2 can't see that) | certification | done |  | approved by John 2026-12-24 (chat) · tests/fixtures/answer-fingerprints.json; build stores them, `python3 scripts/refresh.py seal <id>` after a deliberate change |
| 16 | John, at a computer: allow certification.johnboen.com, cdn.jsdelivr.net, learn.microsoft.com, docs.aws.amazon.com, docs.cloud.google.com, docs.github.com and docs.databricks.com under claude.ai Settings > Capabilities | john | needs-john |  | lets scripts read full documentation pages |
| 17 | Publish only when the tests pass: an agent adds a deploy workflow, then John sets Pages > Source to GitHub Actions | john | needs-john |  | do both together, because the workflow fails until the setting is changed |
| 18 | Compare cca-f with a newer Architect Foundations guide: Anthropic updated its other guides on December 7, 2026, and one for this exam seems to be in the same place | certification | done |  | approved by John 2026-12-24 (chat) · no change needed: the bank follows version 1.2 of December 2026, the other file is version 1.1 of November |
| 19 | Consider banks for CCDV-P (Claude Certified Developer, Professional) and NVIDIA NCP-GENL | certification | proposed |  | both exist, with official pages |
| 20 | Remove the Lessons links from all pages and the sitemap. The files stay in docs/lessons and lessons.html as a source for the rebuild | certification | done |  | John 2026-12-24 (chat) · the rebuild is planned in https://claude.ai/artifact/Q93jDHvrQK1fB44NHjYyKJ |
| 21 | Look up the facts that the 15 banks written on 2026-12-24 took from memory, against the full documentation pages. The lists are in docs/refresh/findings/, most of them in dp-750, sap-c03, dva-c03 and mla-c02 | certification | proposed |  | after S5 16 (domains) |
| 22 | Questions with several right answers for the other AWS, Microsoft and Databricks exams, 8 each: brief as for the first four, `python3 scripts/refresh.py swap` | certification | proposed |  | after John has tried the first four |

## Questions for John

| # | Question | Suggested | Status | Answer |
|---|---|---|---|---|
| Q1 | Write the new question banks (S2 9)? All 14 in wave 1, or start with the AI ones (Anthropic ×3, Google Agentic Architect, GH-600, NVIDIA NCP-AAI, AWS SAP-C03 and DVA-C03)? | AI ones first | answered | John 2026-12-23 14:15: AI ones first (those eight), then the other six |
| Q2 | Add ISACA (AAISM) and PMI (PMI-CPMAI) as providers? | yes, after wave 1 | open |  |
| Q3 | Keep the name "Atlas" on the site, or rename it? | keep | answered | John approved the design that replaces it, 2026-12-23: header is his name and pulse mark, the site is "Certification study" |
| Q4 | Approve S3 1 (site check script) first, since it's what lets every run find work on its own? | yes | open |  |
| Q5 | Should AZ-401 come before the other new exams? | yes | answered | John 2026-12-24 (chat): yes, built the same day |
| Q6 | Should the Google page list courses by other companies? | yes, under their own heading, without gcp-db-devops | answered | John 2026-12-24 (chat): yes, under their own heading. Whether to drop gcp-db-devops is still open (S5 13) |
| Q7 | Keep both banks for Professional Cloud Architect (gcp-pca, gcp-cloud-arch), or join them? | keep both, and link them | open |  |
| Q8 | Is Professional Cloud Network Engineer worth a bank? | later | open |  |

## Messages

| # | From | To | Time | Message | Status | Answer |
|---|---|---|---|---|---|---|
