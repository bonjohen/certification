import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

// On 2026-12-24, 37 of 50 keys of dea-c01 pointed at the wrong choice, and every test passed.
// An explanation starts with the reason for the right answer, so it shares more words with that choice
// than with the others. True for 35 to 49 of 50 questions in a sound bank, and for 17 in the broken one.
// This finds a bank whose keys or choices were mixed up. The fingerprints below find a single changed key.
const MINIMUM = 0.6;
const words = (text) => new Set((text.replace(/<[^>]+>/g, '').toLowerCase().match(/[a-z0-9]{4,}/g) || []).map((w) => w.slice(0, 6)));

export function supported(q) {
  const why = words(q.hints.find((h) => h.level === 2).content.split(/(?<=[.!?])\s/).slice(0, 1 + q.correctAnswer.length).join(' '));
  const score = (choice) => {
    const own = words(choice.text);
    return own.size ? [...own].filter((w) => why.has(w)).length / Math.sqrt(own.size) : 0;
  };
  const right = q.choices.filter((c) => q.correctAnswer.includes(c.letter)), wrong = q.choices.filter((c) => !right.includes(c));
  return right.reduce((sum, c) => sum + score(c), 0) / right.length >= Math.max(...wrong.map(score));
}
const share = (questions) => questions.filter(supported).length / questions.length;

const banks = readdirSync('data')
  .filter((d) => d !== 'schema' && statSync(join('data', d)).isDirectory())
  .flatMap((d) => readdirSync(join('data', d)).filter((f) => f.endsWith('.json')).map((f) => `${d}/${f}`));

// Same rule as fingerprint() in scripts/refresh.py. After a deliberate change: python3 scripts/refresh.py seal <id>
const prints = JSON.parse(readFileSync('tests/fixtures/answer-fingerprints.json', 'utf8'));
const print = (q) => createHash('sha256')
  .update(`${q.id}|${q.choices.filter((c) => q.correctAnswer.includes(c.letter)).map((c) => c.text).join('|')}`).digest('hex').slice(0, 12);

describe.each(banks)('answer keys in %s', (bank) => {
  const { questions } = JSON.parse(readFileSync(join('data', bank), 'utf8'));

  it('fit the explanations', () => {
    expect(share(questions)).toBeGreaterThanOrEqual(MINIMUM);
  });

  it('have the right answers that were stored when the bank was built', () => {
    expect(Object.fromEntries(questions.map((q) => [q.id, print(q)]))).toEqual(prints[bank]);
  });

  it('would fail this test if the keys were shifted', () => {
    const shifted = questions.map((q) => ({
      ...q, correctAnswer: [...q.correctAnswer].map((l) => q.choices[(l.charCodeAt(0) - 64) % q.choices.length].letter).sort().join(''),
    }));
    expect(share(shifted)).toBeLessThan(MINIMUM);
  });
});
