# Certification refresh: what should change

December 24, 2026. For John. 42 banks were rewritten and then checked by a second session: 33 exams and 9 courses on Google Cloud. MLA-C01 was skipped, because it ends on January 14. The details are in `docs/refresh/findings/`, and the work below waits as batch S5 in `docs/WORKQUEUE.md`.

## Do these first

1. **Show code correctly in the quiz.** 53 questions show code tags as plain text: 44 in GH-200, 6 in GH-300, 3 in Associate Cloud Engineer. Fix the page, or take the tags out. Found by 4 sessions.
2. **Add a test that compares each answer key with its explanation.** For about 100 minutes today, 37 of 50 answers in DEA-C01 were wrong on the live site, and all tests passed. The cause was never found. The second check caught it, and it's fixed. Anyone who took that exam between about 3:26 and 5:05 a.m. Pacific got a wrong score.
3. **Add AZ-401.** AZ-400 retires on February 1, and AZ-401 replaces it. Many of the new AZ-400 questions should fit it.
4. **Look at the live site once.** No session could open it, so the new questions were seen only in tests or a local copy.

## What was wrong

- 2,084 of the 2,100 questions were replaced, 9 were corrected and 7 were kept.
- **The longest answer was right.** In 15 banks, that was so in at least 45 of 50 questions. Now it's 34 percent or less in every refreshed bank.
- **Wrong level.** Nearly every bank asked for definitions or product names. The exams give a situation and ask for a decision.
- **Wrong exam.** Several banks covered other subjects. The Cisco bank taught network products, the Database Engineer bank taught data pipelines, and SC-500 was almost only about Azure OpenAI.
- **Old facts.** Retired services and old names were right answers, among them Amazon Forecast, Azure AD, IoT Core and Vertex AI.
- **Wrong source.** In 10 banks, the catalog named a blog, an article or a general page. It now names the official guide.

The second check answered every question without seeing the key. It agreed on 50 of 50 in 41 banks, and on 13 of 50 in DEA-C01. It also corrected or completed explanations in about 30 banks. Author and checker were both Claude, so they can share a mistake.

## Site and quiz

- **Google page: one table of old and new product names.** 13 sessions asked for it.
- **Questions with several right answers.** Real AWS, Microsoft and Databricks exams have them, and the quiz can't show them. Noted for 17 banks.
- **Shared case study text and code blocks.** PCA and the Microsoft exams use case studies. AI-200, AI-901 and DP-600 show code.
- **Date of the guide on each card.** The PMLE guide changed on June 1, and nobody noticed. The AI Practitioner guide had three versions in 2026.
- **Catalog names.** NV-GENAI is officially NCA-GENL. Microsoft titles mix exam and certification names. SC-500 is probably Associate, not Advanced.
- **Course cards.** Name the company that made the course. Four of the nine aren't Google's: three by Whizlabs, one by LearnKartS.

## Exams to add, retire or drop

- **Add:** AZ-401. SY0-801 and MLA-C02 are already planned (S4 5).
- **Consider:** NVIDIA's NCA-AMAD, which is closer to current work than NCA-GENL, and Google's Professional Cloud Network Engineer.
- **Retire on the day:** MLA-C01 on January 14, AZ-400 on February 1, SY0-701 on June 11.
- **Drop, if you agree:** GCP-DB-DEVOPS. Its course still teaches three Google services that are closed or gone.

## Dates that make questions out of date

| Date (2027) | What to change |
|---|---|
| January 1 | AWS support plans: CLF-C02, question 50 |
| January 31 | Azure Blueprints ends: AZ-305, question 43 |
| February | VS Code drops prompt files: GH-300, question 18 |
| March 31 | SSTP and Front Door (classic) end: AZ-700, question 18 |
| April 15 | New CISSP outline: new weights, some new topics |
| April 20 | Prompt flow retires: AI-300, question 35 |

Two questions are about products that have already ended, because the exam guides still list them: Sora 2 (AI-103, question 33) and GitHub Spark (GH-300, question 20).

## Never checked

- Pages were read as summaries, often from copies some weeks old, not word for word.
- Many general facts come from Claude's own knowledge. Each findings file lists them by question.
- For the nine courses, nobody saw the videos or quizzes, only titles and outlines.
- The Security+ terms come from version 5.0 of the objectives. The current version is 7.0, and the difference is unknown.
- The seven banks of retired exams weren't touched, and neither was MLA-C01. The seven are hidden. MLA-C01 is still shown, and there the longest answer is always right. In DVA-C02, question 30 is wrong now: Lambda functions can run for 30 minutes.

## Questions for you

1. Should AZ-401 come before the other new exams? Suggested: yes, AZ-400 has about five weeks left.
2. Should the Google page list courses by other companies? Suggested: yes, under a heading of their own, but without GCP-DB-DEVOPS.
3. Two banks serve the Professional Cloud Architect exam, GCP-PCA and GCP-CLOUD-ARCH. Keep both, or join them into 100 questions? Suggested: keep both, and link them.
4. Is Professional Cloud Network Engineer worth a bank? Suggested: later, after the exams already planned.
