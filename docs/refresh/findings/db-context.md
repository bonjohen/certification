# DB-CONTEXT Databricks Certified Context Engineer Associate

Guide: exam guide of August 2026 (it says that the exam was published and the guide updated on July 29, 2026), https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Context-Engineer-Associate-Exam-Guide-August-2026.pdf
Result: new bank, 50 questions. By section: 8, 5, 10, 9, 6, 6 and 6 for weights of 16, 9, 20, 18, 13, 11 and 13 percent.

## Status
Associate level by its title. 45 scored questions plus up to 10 unscored ones, 90 minutes, $200, valid for two years. Live since July 29, 2026, according to the guide. A beta ran around the Data + AI Summit (Databricks blog, May 19, 2026). The certification page itself names no status.

## What was wrong
Nothing, the bank is new.

## Not checked
- The page reader returns summaries, often from stored copies. The guide's objectives were read as a paraphrase.
- The names of the context failures (1 to 4) and their numbers come from Drew Breunig's article. The guide uses the names. Compaction, note-taking and sub-agents (39 to 50) follow Anthropic's article on context engineering, and the handoff questions (45 to 47) follow Cognition's. The Databricks documentation has no page of its own on these topics that was found.
- From knowledge: that a tool call and its result have to be removed together (41), the effect of cleared content on the prompt cache (43), prompt caching (13), Lakebase compared with Delta for small updates (25), and general advice on state, memory and handoffs.
- The documentation says both that the AI Search reranker adds 10 percent and 15 percent. The bank uses neither.
- Numbers in the scenarios are invented.
- Guide items with little coverage: diagnosing retrieval with MLflow's judges, and the comparison of static with dynamic retrieval (one question).

## Should change, not done
- The catalog needs a row: Associate, active, start date July 29, 2026.
- The guide is behind the products. Genie spaces are now Genie Agents, and self-managed memory in Lakebase is marked as legacy, in favor of managed agent memory (beta). Recheck questions 9, 30 and 32 when that leaves beta.
- The real exam also has questions with several right answers. This quiz can't show them.

## Questions for John
None.

## Review
December 24, 2026, by a lighter model (Sonnet, low effort) without the key: 50 of 50 agree, no doubts.
The facts listed above as not confirmed were not looked up again.
