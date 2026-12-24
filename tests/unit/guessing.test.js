import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// How many percent would someone score who knows nothing and only follows a guessing rule?
// With four choices, pure chance gives 25. Why this exists: docs/lessons/29-answer-length-tells.md.
//
// Every bank must stay at or under LIMIT. Banks written before this test have a higher ceiling
// in tests/fixtures/guessing-ceilings.json. A ceiling only ever goes down: when a bank improves,
// the test asks for the new number, and an entry that is no longer needed has to be removed.
const LIMIT = { longest: 36, shortest: 36, letter: 36, absolutes: 34, several: 65 };
const ceilings = JSON.parse(readFileSync('tests/fixtures/guessing-ceilings.json', 'utf8'));

const banks = readdirSync('data')
  .filter((d) => d !== 'schema' && statSync(join('data', d)).isDirectory())
  .flatMap((d) => readdirSync(join('data', d)).filter((f) => f.endsWith('.json')).map((f) => `${d}/${f}`));

const ABSOLUTE = /\b(?:always|never|only|all|none|every|completely)\b/i;

// The rules are the same as in scripts/refresh.py. A reader takes the choices group by group, best group first,
// and guesses inside the last one. `chance`: how likely are all answers right? `hits`: which share of them?
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const count = (group, answer) => group.filter((c) => answer.includes(c.letter)).length;
const chance = (groups, answer) => {
  let need = answer.length;
  for (const g of groups) {
    const right = count(g, answer);
    if (g.length >= need) return right === need ? (fact(need) * fact(g.length - need)) / fact(g.length) : 0;
    if (right < g.length) return 0;
    need -= g.length;
  }
  return 0;
};
const hits = (groups, answer) => {
  let need = answer.length, got = 0;
  for (const g of groups) {
    const take = Math.min(need, g.length);
    got += (take * count(g, answer)) / g.length;
    need -= take;
  }
  return got / answer.length;
};

const bySize = (q) => [...new Set(q.choices.map((c) => c.text.length))].sort((a, b) => a - b)
  .map((size) => q.choices.filter((c) => c.text.length === size));

const strategies = {
  longest: (q) => bySize(q).reverse(),
  shortest: bySize,
  absolutes: (q) => [q.choices.filter((c) => !ABSOLUTE.test(c.text)), q.choices.filter((c) => ABSOLUTE.test(c.text))].filter((g) => g.length),
};

export function guessingScores(questions) {
  const percent = (sum) => Math.round((100 * sum) / questions.length);
  const scores = {};
  for (const [name, rule] of Object.entries(strategies)) {
    scores[name] = percent(questions.reduce((sum, q) => sum + chance(rule(q), q.correctAnswer), 0));
  }
  const single = questions.filter((q) => q.correctAnswer.length === 1), several = questions.filter((q) => q.correctAnswer.length > 1);
  scores.letter = Math.round((100 * Math.max(...['A', 'B', 'C', 'D'].map((l) => single.filter((q) => q.correctAnswer === l).length))) / (single.length || 1));
  scores.several = several.length ? Math.max(...['longest', 'shortest'].map((r) => Math.round((100 * several.reduce((sum, q) => sum + hits(strategies[r](q), q.correctAnswer), 0)) / several.length))) : 0;
  return scores;
}

describe('guessing scores', () => {
  const question = (texts, correctAnswer) => ({
    choices: texts.map((text, i) => ({ letter: 'ABCDEF'[i], text })), correctAnswer,
  });

  it('sees a right answer that is the longest', () => {
    expect(guessingScores([question(['aaaa', 'b', 'cc', 'dd'], 'A')])).toMatchObject({ longest: 100, shortest: 0, letter: 100 });
  });

  it('sees wrong answers marked by absolute words', () => {
    expect(guessingScores([question(['do it', 'always', 'never', 'only this'], 'A')]).absolutes).toBe(100);
  });

  it('counts a question with two right answers only when both are guessed', () => {
    const two = (answer) => guessingScores([question(['aaaaa', 'bbbb', 'cc', 'd', 'eee'], answer)]);
    expect(two('AB')).toMatchObject({ longest: 100, several: 100 });
    expect(two('AC')).toMatchObject({ longest: 0, shortest: 0, several: 50 });
    expect(guessingScores([question(['aa', 'bb', 'cc', 'dd', 'ee'], 'AB')])).toMatchObject({ longest: 10, several: 40 });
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
