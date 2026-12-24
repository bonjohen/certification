# When Every Check Passes and the Content Is Wrong

## The Lesson

Automated checks prove what they measure and nothing more. A question bank can be valid, complete, balanced and well explained, and still teach something false. Someone has to compare the content with its source, and the date of that comparison should be recorded.

## Context

A certification quiz application had 2,500 questions in 50 banks. Each release passed schema validation, minimum lengths for hints, a check of the letter spread and a full test suite. In December two banks were read against the official exam guides for the first time.

## What Happened

1. **The answer key taught something that doesn't exist.** One question marked as correct a setup with "afterEdit" and "preCommit" hooks. The product has no such events. Another gave the wrong place for company-wide rules.
2. **The explanations argued for other answers.** When the choices were shuffled in April, the letters in the explanations were left as they were. An explanation could say "Option B is right" while the key said D. This affected 22 of the 50 banks for eight months. The keys themselves were correct.
3. **The bank was written for a different exam.** The first bank was older than the current official guide. 34 of its 50 questions covered topics outside the guide or repeated one objective, and were replaced.
4. **The level was wrong.** A bank for a professional-level exam asked for definitions, such as "What is prompt injection?" All 50 questions were replaced with scenarios.
5. **Facts went out of date without any change in the repository.** A recommended technique had stopped working in newer models, and a service had closed to new customers.

## Key Insights

- **A schema can't see meaning.** It confirms that the correct answer is one of four letters. It has no opinion about which one.
- **Text that points at other text breaks when either one moves.** An explanation that says "Option B" depends on the order of the choices. Name the choice by what it says, and a shuffle can't break it.
- **A length requirement measures effort, not truth.** Every hint passed its minimum length, including those that explained the wrong choice.
- **Start from the source and work towards the questions.** List the objectives in the official guide, then place each question under one. Questions without a home and objectives without a question both show up at once. Reading question by question shows neither.
- **Content expires.** Products change while your repository stays still. Keep the source address and the date of the last check next to the content, so that you can tell what is due.
- **Make each defect class into a test, where a test can see it.** A test now fails when an explanation names a letter that contradicts the key. Whether a fact is still true needs a person or a model with the current documentation open.

## Applicability

This applies to training material, documentation, knowledge bases and evaluation sets: anything where a pipeline checks the form and readers trust the content. It matters less for content that is generated fresh from its source each time.

## Related Lessons

- [Answer Tells Beyond Position](29-answer-length-tells.md) — a pattern in the same banks that no check measured
- [AI-Graded Content Validation](06-ai-graded-validation.md) — a method for finding wrong answer keys at scale
- [Content Quality Auditing at Scale](03-content-quality-auditing.md) — the length thresholds that these banks had passed
- [Answer Position Bias](04-answer-position-bias.md) — the shuffle that left the explanations behind
