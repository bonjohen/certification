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
- **Page redesign** (2026-12-23, S4 1-2 and 6; design https://claude.ai/artifact/Bj8M6m85L1WWA62fxbeA9j): provider pages, index, quiz and results share `system/system.css`; provider pages carry no styles of their own. The "Atlas" name is gone from the pages (header is John Boen and the pulse mark, title "Certification study"); `atlas:` localStorage keys and `--atlas-*` tokens stay, so saved progress and theme survive. Sort and filters were removed: exams group by level, courses last, retired behind one button.
- **Results** (2026-12-23): results.html now reads what the quiz saves (`atlas:<id>:state`). Before, nothing linked to it and it read a key the live quiz never wrote. Checked answers only are scored. "Start again" moves the old attempt to `atlas:<id>:state:previous`; nothing is deleted. The quiz adds `at` and `score.right` to its save; older saves without them still work.
- **Question titles** (2026-12-23) no longer show before answering, because several give the answer away. They appear on the results page.
- **Site files** (2026-12-23): icons in `icons/site/` plus `/favicon.ico` and `/favicon.svg`, `site.webmanifest`, `404.html`, `robots.txt`, `sitemap.xml`. Links to shared files are root-relative so 404.html works at any address.
- **Explanation letters** (2026-12-23, first part of S4 3): commit 8960319 shuffled the answers without updating the letters in explanations written before it, and later commits reordered some again. Checked against git history: the marked correct answer matches the original in all 2,500 questions, only explanations were wrong. Bracketed letters such as "(B)" were removed, since the option is already named; "Option B" was remapped to the order the text was written against, and about 30 in gcp-pca, cissp, cca-f and db-ml were matched by reading. Garbled characters in gcp-pca repaired. cca-f 8 now gives the current batch limit, 100,000 requests (https://platform.claude.com/docs/en/build-with-claude/batch-processing).
- **Never reorder choices** (2026-12-23) unless the letters in that question's hints are updated in the same commit. Write new explanations that name an option by its content.
- **CCAR-F bank refreshed** (2026-12-23, S4 3): the March bank predated the official exam guide. Now written to guide v1.2 (https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+(v1.2).pdf), five domains at 14, 9, 10, 10 and 7 questions for weights of 27, 18, 20, 20 and 15 percent. Ids 1 to 50 are unchanged, but progress saved before today refers to the old text of the replaced ids.
  - Replaced (34): 2, 6, 7, 9, 13-18, 23-27, 30-34, 36-38, 40-50. They were outside the guide (streaming, prefill, rate limits, long-document chunking) or doubled up on one objective.
  - Rewritten (5): 19 (company-wide rules belong in managed policy, not each home folder), 20 (its correct answer named hooks that do not exist: afterEdit, preCommit), 21, 28, 29 (a wrong option was arguably right).
  - Corrected (4): 4, 8 (batches are not submitted as JSONL), 10, 12 (some models reject forced tool use).
  - Kept (7): 1, 3, 5, 11, 22, 35, 39.
  - Facts checked against: https://code.claude.com/docs/en/hooks, /memory, /headless, /mcp, /sub-agents, /skills, /permission-modes; https://platform.claude.com/docs/en/build-with-claude/structured-outputs, /batch-processing; https://platform.claude.com/docs/en/models/opus-5-6/migration-guide
- **AIP-C01 bank rewritten** (2026-12-23, S4 3): all 50 questions replaced. The old ones were short definitions ("What is prompt injection?") with no scenario at professional level, and hardly named an AWS service. New ones follow the official guide (https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html): 16, 13, 10, 6 and 5 questions for weights of 31, 26, 20, 12 and 11 percent. Progress saved before today refers to the old questions.
  - Single-answer only. The real exam also has multiple-response questions, which the schema and quiz don't support.
  - Amazon Bedrock Agents is now Agents Classic, closed to new customers. The guide still names it, so question 17 covers both.
  - Facts checked in the Amazon Bedrock User Guide: kb-chunking, kb-test-config, guardrails, cross-region-inference, prompt-caching, model-invocation-logging, evaluation, structured-output, batch-inference, prompt-routing, agents, quotas-token-burndown. General AWS facts (Lambda, Step Functions, VPC endpoints, Macie, Outposts, Model Cards) were written from knowledge and not looked up.
- **Guessing test** (2026-12-23, S4 9): `tests/unit/guessing.test.js` scores every bank for a reader who only follows a rule: pick the longest, pick the shortest, always pick one letter, or avoid choices with words like "only" and "never". Chance is 25 percent. New and refreshed banks must stay at or under 36 (34 for words). 43 older banks have their current score as a ceiling, which only goes down: a refreshed bank removes its entry. GitHub Pages publishes from main whether or not CI passes, so the protection is running `npm test` before the push.
