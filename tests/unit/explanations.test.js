import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// The answers were once shuffled without updating the letters in the explanations,
// so some explanations called the right answer wrong. These checks stop that returning.
const banks = readdirSync('data')
  .filter((d) => d !== 'schema' && statSync(join('data', d)).isDirectory())
  .flatMap((d) => readdirSync(join('data', d)).filter((f) => f.endsWith('.json')).map((f) => `${d}/${f}`));

const load = (bank) => JSON.parse(readFileSync(join('data', bank), 'utf8')).questions;
const plain = (html) => html.replace(/<[^>]+>/g, ' ');
const LIST = /[Oo]ptions?\s+([A-D](?:(?:, | and | or |, and |, or )(?:[Oo]ption )?[A-D]\b)*)\b([^.;]{0,90})/g;

describe.each(banks)('explanations in %s', (bank) => {
  it('never call the correct answer wrong', () => {
    const bad = [];
    for (const q of load(bank)) {
      for (const h of q.hints) {
        for (const m of plain(h.content).matchAll(LIST)) {
          const names = m[1].match(/\b[A-D]\b/g);
          const isAnswer = names.some((n) => q.correctAnswer.includes(n));
          const calledRight = /^\s*(?:is|are)\s+(?:the )?(?:correct|right)\b/.test(m[2]);
          const praised = /\b(?:correct|correctly|right)\b/.test(m[2]);
          if ((isAnswer && !praised) || (!isAnswer && calledRight)) {
            bad.push(`${q.id}: answer ${q.correctAnswer}, says "${m[0].slice(0, 70)}"`);
          }
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('name an answer by its content, not by a letter in brackets', () => {
    const bad = load(bank).filter((q) => q.hints.some((h) => /\((?:[Oo]ption )?[A-D]\)/.test(plain(h.content))));
    expect(bad.map((q) => q.id)).toEqual([]);
  });

  it('have no garbled characters', () => {
    expect(readFileSync(join('data', bank), 'utf8')).not.toMatch(/â€|Ã[\u0080-\u00bf—–]/);
  });
});
