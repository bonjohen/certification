# Answer Tells Beyond Position

## The Lesson

Shuffling answers fixes which letter is right. It does nothing about what the right answer looks like. If the correct choice is usually the longest one, a test-taker can pass without knowing the subject, and an even spread of A, B, C and D will hide that from you.

## Context

A certification quiz application had 50 question banks with 50 questions each. The spread of correct letters had been checked and fixed twice, and [Answer Position Bias](04-answer-position-bias.md) was written about it. Everyone involved believed that guessing patterns were dealt with. In December, seven months after the last bank was added, the lengths of the choices were measured for the first time.

## What Happened

1. In January the first 25 banks had 1,250 questions, and the correct answer was A in 1,049 of them. A script shuffled the choices, which brought the letters to between 304 and 325 each.
2. In the same 1,250 questions, the correct answer was the longest choice 746 times before the shuffle, and 746 times after it. Pure chance would give about 312.
3. In April the letters were shuffled again. The length pattern stayed where it was, at 1,100 of 1,650.
4. Later banks were written with a planned letter spread of 13, 12, 13 and 12. Nobody planned the lengths. By May the longest choice was right in 1,748 of 2,500 questions, or 70 percent.
5. The December check found a bank where the longest choice was right 50 times out of 50. In 25 of the 50 banks, always picking the longest scored 70 percent or more.
6. A third pattern turned up in the wording. Words such as "always", "never" and "only" appeared in 15 percent of the wrong choices and 4 percent of the right ones.

## Key Insights

- **A shuffle moves a tell, it doesn't remove it.** Length and wording travel with the text. Only rewriting the choices changes them.
- **The correct answer grows because it has to be defensible.** Authors add conditions until nobody can argue with it. The wrong choices get no such care, so they stay short.
- **Passing one check can end the search.** "The distribution is balanced" was true. It was about letters, and it was read as being about guessing.
- **Test the strategy, not the statistic.** Ask what score someone gets by always picking the longest choice, or by avoiding every choice that says "only". That number is easy to understand, and it covers patterns that a letter count never will.
- **A check that isn't in the build stops protecting you.** The shuffle script was run by hand and deleted in May with the old file format. After that, nothing measured even the letters. The build now has a test that scores each bank by guessing rule, and a bank may never become easier to guess than it is today.
- **Knowing about it isn't enough.** Two banks were rewritten in December by an author who knew the problem. The longest choice was still right 24 and 30 times out of 50. It took a second pass over the choices, with the numbers in view, to bring both down to 12.

## How to Measure It

For each question, compare the length of the correct choice with the longest wrong one, and count how often the correct one wins. With four choices, expect about 25 percent.

```python
def picks_longest(questions):
    hits = 0
    for q in questions:
        text = {c["letter"]: c["text"] for c in q["choices"]}
        right = text.pop(q["correctAnswer"])
        hits += len(right) > max(len(t) for t in text.values())
    return hits / len(questions)
```

Then fix the choices, not the number. Move the reasons out of the correct answer and into the explanation, where they teach something. Give each wrong choice the same shape as the right one, with a reason of its own that sounds plausible.

## Applicability

This applies to any multiple-choice content, and most of all to content that is written in bulk by one person or one model, because the same habit repeats in every question. It also applies to test sets for language models: a model can learn to pick the long answer too. Very short choices, such as service names, need less attention, since a few characters of difference tell a reader little.

## Related Lessons

- [Answer Position Bias](04-answer-position-bias.md) — the letter check that passed while this problem was in place
- [Verbatim Answer Leakage in Hints](07-verbatim-answer-leakage.md) — another way for a quiz to give away its answers
- [When Every Check Passes and the Content Is Wrong](30-passing-checks-wrong-content.md) — what else the checks didn't look at
