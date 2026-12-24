import { describe, it, expect } from 'vitest';
import { progressFor, progressText, lastUnfinished, restart, readState } from '../../js/progress.js';
import { score, advice } from '../../js/results.js';
import { groupExams } from '../../js/catalog-page.js';

const mem = init => { const m = new Map(Object.entries(init).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)])); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, v), removeItem: k => m.delete(k) }; };
const bank = { metadata: { categories: { a: 'Alpha', b: 'Beta' } }, questions: [
  { id: 1, categoryRef: 'a', title: 'One', correctAnswer: 'A' }, { id: 2, categoryRef: 'a', title: 'Two', correctAnswer: 'B' }, { id: 3, categoryRef: 'b', title: 'Three', correctAnswer: 'C' }] };

describe('saved progress', () => {
  it('reads saves from before score and time were stored', () => {
    const s = mem({ 'atlas:x:state': { idx: 1, answers: { 1: 'A' }, revealed: { 1: true } } });
    expect(progressText(progressFor({ id: 'x', questions: 50 }, s))).toBe('1 / 50 answered');
  });
  it('shows the score once finished, and survives bad or missing data', () => {
    const s = mem({ 'atlas:x:state': { answers: { 1: 'A', 2: 'A' }, revealed: { 1: true, 2: true }, score: { right: 1 } }, 'atlas:bad:state': '{oops' });
    expect(progressText(progressFor({ id: 'x', questions: 2 }, s))).toBe('1 / 2 correct');
    expect(progressFor({ id: 'bad' }, s)).toBeNull();
    expect(progressText(progressFor({ id: 'none' }, s))).toBe('Not started');
  });
  it('resumes the unfinished exam used last', () => {
    const one = at => ({ answers: {}, revealed: { 1: true }, at });
    const s = mem({ 'atlas:p:state': one(5), 'atlas:q:state': one(9), 'atlas:f:state': { answers: {}, revealed: { 1: true }, at: 99 } });
    expect(lastUnfinished([{ id: 'p', questions: 3 }, { id: 'q', questions: 3 }, { id: 'f', questions: 1 }], s).exam.id).toBe('q');
  });
  it('restart keeps the old attempt', () => {
    const s = mem({ 'atlas:x:state': { answers: { 1: 'A' }, revealed: {} } });
    restart('x', s);
    expect(readState('x', s)).toBeNull();
    expect(JSON.parse(s.getItem('atlas:x:state:previous')).answers).toEqual({ 1: 'A' });
  });
});

describe('results', () => {
  it('scores checked answers only, weakest topic first', () => {
    const r = score(bank, { answers: { 1: 'A', 2: 'C', 3: 'C' }, revealed: { 1: true, 2: true } });
    expect(r).toMatchObject({ right: 1, checked: 2, total: 3 });
    expect(r.missed.map(m => m.id)).toEqual([2]);
    expect(advice(r)).toContain('2 of 3');
  });
  it('counts two right answers only together, and leaves out answers to an older question', () => {
    const b = { metadata: {}, questions: [1, 2, 3].map(id => ({ id, categoryRef: 'a', title: 't', correctAnswer: 'BD' })) };
    expect(score(b, { answers: { 1: 'BD', 2: 'BE', 3: 'B' }, revealed: { 1: true, 2: true, 3: true } })).toMatchObject({ right: 1, checked: 2 });
  });
  it('says what to study, or that all was right', () => {
    const all = { 1: true, 2: true, 3: true };
    expect(advice(score(bank, { answers: { 1: 'A', 2: 'A', 3: 'A' }, revealed: all }))).toBe('Study Beta and Alpha next. Those were your weakest topics.');
    expect(advice(score(bank, { answers: { 1: 'A', 2: 'B', 3: 'A' }, revealed: all }))).toContain('Study Beta next');
    expect(advice(score(bank, { answers: { 1: 'A', 2: 'B', 3: 'C' }, revealed: all }))).toBe('Every answer was right.');
  });
});

describe('exam list', () => {
  it('groups by level with courses last and no retired exams', () => {
    const g = groupExams([{ status: 'course', level: 'Associate' }, { status: 'active', level: 'Associate' }, { status: 'retired', level: 'Expert' }]);
    expect(g.map(([n, l]) => [n, l.length])).toEqual([['Associate', 1], ['Training courses', 1]]);
  });
});
