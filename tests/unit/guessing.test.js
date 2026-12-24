import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// How many percent would someone score who knows nothing and only follows a guessing rule?
// With four choices, pure chance gives 25. Why this exists: docs/lessons/29-answer-length-tells.md.
//
// Every bank must stay at or under LIMIT. Banks written before this test have a higher ceiling
// in tests/fixtures/guessing-ceilings.json. A ceiling only ever goes down: when a bank improves,
// the test asks for the new number, and an entry that is no longer needed has to be removed.
const LIMIT = { longest: 36, shortest: 36, letter: 36, absolutes: 34 };
const ceilings = JSON.parse(readFileSync('tests/fixtures/guessing-ceilings.json', 'utf8'));

const banks = readdirSync('data')
  .filter((d) => d !== 'schema' && statSync(join('data', d)).isDirectory())
  .flatMap((d) => readdirSync(join('data', d)).filter((f) => f.endsWith('.json')).map((f) => `${d}/${f}`));

const ABSOLUTE = /\b(?:always|never|only|all|none|every|completely)\b/i;

// Share of the point earned when the rule leaves `picked` choices and the reader guesses among them.
const share = (picked, answer) => (picked.some((c) => c.letter === answer) ? 1 / picked.length : 0);

const byLength = (best) => (q) => {
  const target = best(...q.choices.map((c) => c.text.length));
  return share(q.choices.filter((c) => c.text.length === target), q.correctAnswer);
};

const strategies = {
  longest: byLength(Math.max),
  shortest: byLength(Math.min),
  absolutes: (q) => {
    const plain = q.choices.filter((c) => !ABSOLUTE.test(c.text));
    return share(plain.length ? plain : q.choices, q.correctAnswer);
  },
};

export function guessingScores(questions) {
  const percent = (sum) => Math.round((100 * sum) / questions.length);
  const scores = {};
  for (const [name, rule] of Object.entries(strategies)) {
    scores[name] = percent(questions.reduce((sum, q) => sum + rule(q), 0));
  }
  scores.letter = percent(Math.max(...['A', 'B', 'C', 'D'].map((l) => questions.filter((q) => q.correctAnswer === l).length)));
  return scores;
}

describe('guessing scores', () => {
  const question = (texts, correctAnswer) => ({
    choices: texts.map((text, i) => ({ letter: 'ABCD'[i], text })), correctAnswer,
  });

  it('sees a right answer that is the longest', () => {
    expect(guessingScores([question(['aaaa', 'b', 'cc', 'dd'], 'A')])).toMatchObject({ longest: 100, shortest: 0, letter: 100 });
  });

  it('sees wrong answers marked by absolute words', () => {
    expect(guessingScores([question(['do it', 'always', 'never', 'only this'], 'A')]).absolutes).toBe(100);
  });

  it('has no ceiling for a bank that does not exist', () => {
    expect(Object.keys(ceilings).filter((b) => !banks.includes(b))).toEqual([]);
  });
});

describe.each(banks)('guessing in %s', (bank) => {
  const scores = guessingScores(JSON.parse(readFileSync(join('data', bank), 'utf8')).questions);
  const allowed = ceilings[bank] || {};

  it.each(Object.keys(LIMIT))('gives little away: %s', (rule) => {
    const ceiling = allowed[rule];
    if (ceiling === undefined) {
      expect(scores[rule], `"${rule}" scores ${scores[rule]}%, the limit is ${LIMIT[rule]}%`).toBeLessThanOrEqual(LIMIT[rule]);
    } else {
      const want = scores[rule] <= LIMIT[rule] ? 'remove this ceiling' : `set this ceiling to ${scores[rule]}`;
      expect(scores[rule], `"${rule}" scores ${scores[rule]}%, the ceiling is ${ceiling}%. If it went down, ${want}`).toBe(ceiling);
    }
  });
});
