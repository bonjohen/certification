import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// On 2026-12-24, 37 of 50 keys of dea-c01 pointed at the wrong choice, and every test passed.
// An explanation starts with the reason for the right answer, so it shares more words with that choice
// than with the others. True for 35 to 49 of 50 questions in a sound bank, and for 17 in the broken one.
// This finds a bank whose keys or choices were mixed up. It can't find a single wrong key.
const MINIMUM = 0.6;
const words = (text) => new Set((text.replace(/<[^>]+>/g, '').toLowerCase().match(/[a-z0-9]{4,}/g) || []).map((w) => w.slice(0, 6)));

export function supported(q) {
  const why = words(q.hints.find((h) => h.level === 2).content.split(/(?<=[.!?])\s/).slice(0, 2).join(' '));
  const score = (choice) => {
    const own = words(choice.text);
    return own.size ? [...own].filter((w) => why.has(w)).length / Math.sqrt(own.size) : 0;
  };
  const best = Math.max(...q.choices.map(score));
  return score(q.choices.find((c) => c.letter === q.correctAnswer)) >= best;
}
const share = (questions) => questions.filter(supported).length / questions.length;

const banks = readdirSync('data')
  .filter((d) => d !== 'schema' && statSync(join('data', d)).isDirectory())
  .flatMap((d) => readdirSync(join('data', d)).filter((f) => f.endsWith('.json')).map((f) => `${d}/${f}`));

describe.each(banks)('answer keys in %s', (bank) => {
  const { questions } = JSON.parse(readFileSync(join('data', bank), 'utf8'));

  it('fit the explanations', () => {
    expect(share(questions)).toBeGreaterThanOrEqual(MINIMUM);
  });

  it('would fail this test if the keys were shifted', () => {
    const shifted = questions.map((q) => ({ ...q, correctAnswer: 'BCDA'['ABCD'.indexOf(q.correctAnswer)] }));
    expect(share(shifted)).toBeLessThan(MINIMUM);
  });
});
