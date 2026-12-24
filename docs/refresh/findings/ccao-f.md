# CCAO-F, Claude Certified Associate, Foundations

Guide: exam guide version 1.1, effective December 7, 2026, https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf
Result: new bank, 50 questions. By section: prompting 8 (15%), output evaluation 10 (20%), capability, model and context 7 (15%), workflow 9 (18%), configuration 8 (15%), responsible use 8 (17%).

## What was wrong
Nothing, there was no bank. The guide was read through WebFetch, which paraphrases, so its exact wording wasn't seen. Each of the 21 objectives has at least one question. The topics of the guide's three sample questions were avoided or given another situation.

## Not checked
- Beta or generally available: neither the guide nor the Pearson VUE page says it. Anthropic's changelog entry of July 23, 2026 on the role-based certifications is tagged "Generally available".
- The level: the guide doesn't name one. "Foundational" follows from the title, "no prerequisites" and the business audience.
- Pages that couldn't be opened, because the permission request wasn't answered: the claude.com blog post on the four certifications, the Partner Academy certification FAQ, the help article "Create and edit files with Claude" with its Academy tutorial, and the full text of the 2026 Usage Policy.
- So question 43 rests on Anthropic's news post about the policy, not on the policy. Questions 17 and 47 rest on general knowledge about running code on an uploaded file, including that hidden sheets can be read.
- Question 19: that a file added to one chat stays in that chat is from memory.
- Memory, incognito and Project sharing are changing: the new Claude experience is rolled out in stages. Check questions 25, 31, 36, 37 and 46 again in spring 2027.

## Should change, not done
- `js/quiz-page.js` (line 24) and `js/app.js` (line 49) map just the prefix `cca-` to Anthropic. `ccao-f` doesn't match, so add it before the bank goes live, and test the quiz page.
- The catalog needs a row for `ccao-f`.
- An older guide without "Updated Dec 7" in its name is still online. Link the new one.

## Questions for John
None.

## Review
December 24, 2026, by a lighter model (Sonnet, low effort) without the key: 50 of 50 agree, no doubts.
The facts listed above as not confirmed were not looked up again.
