# Google Cloud Professional Agentic Architect

Guide: Professional Agentic Architect exam guide, no date or version in the file, https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf (linked from the exam page https://cloud.google.com/learn/certification/agentic-architect/).
Result: new bank, 50 questions. 7, 8, 17, 11 and 7 questions for weights of about 13, 17, 33, 22 and 15 percent.

## Status
Announced on November 11, 2026 as "now available" (blog.google), and on November 12 on the Google Cloud blog. No page calls it a beta, and none uses the words "generally available". Listed under Professional. 50 to 60 multiple choice questions, 2 hours, $200, English and Japanese, valid for one year, no prerequisites. The blog posts say that hands-on labs on Google Skills are part of the certification. The exam page's summary didn't mention them. Google gives no short code.

## What was wrong
Nothing, the bank is new. Overlap with pro-ml-eng and gcp-pca was checked by title and scenario.

## Names
- Agent Runtime was Agent Engine, Agent Search was Vertex AI Search, and Workflow Builder was Agent Designer (all three in the guide). Agent Retrieval was Vector Search 2.0 (documentation).
- The documentation now says "Gemini platform" where the guide says Agent Platform.
- ADK: SequentialAgent, ParallelAgent and LoopAgent are deprecated in Python and TypeScript. The guide still speaks of parallel and sequential workflows. Question 30 explains this.
- Since December 7, 2026, the broad Agent Platform roles no longer include Memory Bank and Sessions.

## Not checked
- The guide and all documentation were read through a fetch tool that returns summaries, not the original pages.
- Checked in the documentation: flows and handlers, Workflow Builder steps, sync types, Antigravity rules and hooks and plugins, Agents CLI, Memory Bank, hybrid search, reranking, Agent Identity, Agent Gateway, Agent Registry, dry run, 3-legged OAuth, ADK criteria, online monitors, runtime scaling, GKE Agent Sandbox, Skill Registry.
- Written from knowledge: session affinity on Cloud Run (19), ADK state prefixes (20), MCP Toolbox and its values from a user's token (28), A2A agent cards (29), the default of 500 for max_llm_calls (41), row-level security with a user's token (49), limits of principal access boundary policies (45), Cloud Workstations (12), Gemini for video (7), and general points on refactoring, SQL injection and autoraters (13, 14, 36).
- "Agent vs. human mode" of Agents CLI is in the guide, but not in the documentation that was read. Question 23 treats it as non-interactive and interactive.
- Guide items without a question: Claude Code on Google Cloud, faster runtimes through coding agents, RAG Engine, BigQuery, Sensitive Data Protection and Memorystore as the right answer.

## Should change, not done
- The catalog needs a row: level Professional, status active, gaDate 2026-11-11.
- Google page: a table of old and new product names. Now five Google findings ask for it.
- The products change monthly. Skill Registry, Agent Gateway for GKE and parts of 3-legged OAuth are still a preview. Check the bank again in spring 2027.

## Questions for John
None.

## Review
December 24, 2026, by a lighter model (Sonnet, low effort) without the key: 50 of 50 agree, no doubts.
The facts listed above as not confirmed were not looked up again.
