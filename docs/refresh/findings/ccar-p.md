# CCAR-P, Claude Certified Architect, Professional

Guide: Claude Certified Architect, Professional Exam Guide, version 1.1, effective December 7, 2026, https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf
Result: new bank, 50 questions. By domain: 9, 6, 11, 9, 8, 3 and 4 for weights of 18, 13, 21, 17, 16, 7 and 8 percent.

## Status
Generally available since July 23, 2026 (claude.com/changelog/claude-certifications). Only employees of Claude Partner Network companies can take it. 70 questions (60 scored), 120 minutes, 720 of 1,000 to pass, $175, valid for 12 months. No prerequisite, Foundations is recommended.

## What was wrong
Nothing, the bank is new. The topics were compared with the Foundations bank by title and scenario.

## Not checked
- The documentation was read through a tool that summarizes most pages, so the wording of the guide's objectives comes from a summary.
- The full text of these pages was cut off: prompt caching, cost optimization, stop reasons, release notes before August 26, 2026.
- From general knowledge: Little's law (2), one-person approval through protected branches (50), law on automated job decisions (43), and the general design advice in the deep points.
- The advice against clearing tool results on models that check earlier turns (15) comes from the cost page. The page on context editing says that clearing works on all supported models.
- Prices, scores and times in the scenarios are invented, except the test with the CSV file (13).

## Should change, not done
- The real exam also has questions with several right answers. The quiz can't show those.
- The bank depends on Opus 5.6, Sonnet 5.6 and Haiku 5.5. Question 35 depends on the retirement of Opus 4.5 on January 22, 2027. Rewrite it after that date.
- The catalog needs a row: code CCAR-P, level Professional, status active, gaDate 2026-07-23.
- The guide says Google Vertex AI and Microsoft Foundry. The documentation now says Claude Models on Google Cloud. Question 9 explains this.

## Questions for John
None.

## Review
December 24, 2026, by a lighter model (Sonnet, low effort) without the key: 50 of 50 agree. One doubt: 9 (Google Cloud has its own batch prediction). The question asks about Anthropic's Message Batches API, so it stays. 15, which the author flagged, was compared with the migration guide for Opus 5.6: edited turns do return the error in the question.
The facts listed above as not confirmed were not looked up again.
