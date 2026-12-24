import { describe, it, expect, vi, beforeEach } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// The quiz once showed <code> as plain text in 53 questions. This runs the real page script on real banks.
const source = readFileSync('js/quiz-page.js', 'utf8');
const body = readFileSync('quiz.html', 'utf8').match(/<body>([\s\S]*?)<script/)[1];
const text = (sel) => document.querySelector(sel).textContent;

let fetched;
async function open(exam, questions) {
  document.body.innerHTML = body;
  history.replaceState(null, '', `/quiz.html?exam=${exam}`);
  vi.stubGlobal('fetch', (url) => { fetched = url; return Promise.resolve({ ok: true, json: () => Promise.resolve({ metadata: {}, questions }) }); });
  new Function(source)();
  await vi.waitFor(() => expect(document.querySelector('.scenario')).toBeTruthy());
}

beforeEach(() => localStorage.clear());

const sample = (scenario) => ({
  id: 1, scenario, questionText: 'Which <em>one</em>?', correctAnswer: 'A',
  choices: ['A', 'B', 'C', 'D'].map((letter) => ({ letter, text: `<code>x-${letter}</code>` })),
  hints: [{ level: 1, content: 'h' }, { level: 2, content: '<code>on</code> comes first.' }, { level: 3, content: '<ul><li>d</li></ul>' }],
});

describe('markup in the quiz', () => {
  it('shows code, em and strong as elements', async () => {
    await open('gh-200', [sample('A <code>schedule</code> trigger')]);
    expect(text('.scenario')).toBe('A schedule trigger');
    expect(text('.scenario code')).toBe('schedule');
    expect(text('#qroot h1 em')).toBe('one');
    expect(document.querySelectorAll('.choice code')).toHaveLength(4);
    document.querySelector('.choice').click();
    document.getElementById('next-btn').click();
    expect(text('.why p code')).toBe('on');
    expect(document.querySelectorAll('.deep li')).toHaveLength(1);
  });

  it('keeps other markup and comparison signs as text', async () => {
    const raw = 'x <= 5, a <=> b, <img src=x onerror=alert(1)> <code onclick="x">';
    await open('gh-200', [sample(`${raw} Q&amp;A &lt;code&gt;`)]);
    expect(text('.scenario')).toBe(`${raw} Q&A <code>`);
    expect(document.querySelector('.scenario').children).toHaveLength(0);
  });

  const banks = readdirSync('data')
    .filter((d) => d !== 'schema' && statSync(join('data', d)).isDirectory())
    .flatMap((d) => readdirSync(join('data', d)).filter((f) => f.endsWith('.json')).map((f) => [d, f]));

  it.each(banks)('leaves no visible tags in %s/%s', async (dir, file) => {
    const { questions } = JSON.parse(readFileSync(join('data', dir, file), 'utf8'));
    const tagged = questions.filter((q) => /<\/?(?:code|em|strong)>|&(?:lt|gt|amp|quot);/.test(JSON.stringify(q)));
    for (const q of tagged) {
      localStorage.clear();
      localStorage.setItem(`atlas:x:state`, JSON.stringify({ answers: { [q.id]: 'A' }, revealed: { [q.id]: true } }));
      await open('x', [q]);
      expect(text('#qroot'), `question ${q.id}`).not.toMatch(/<\/?(?:code|em|strong)>|&(?:lt|gt|amp|quot);/);
    }
  });
});

describe('finding the bank', () => {
  const { exams } = JSON.parse(readFileSync('data/catalog.json', 'utf8'));
  it.each(exams.map((e) => [e.id, e.provider]))('%s loads from data/%s', async (id, provider) => {
    await open(id, [sample('x')]);
    expect(fetched).toBe(`data/${provider}/${id}.json`);
  });
});

describe('a question with two right answers', () => {
  const two = { ...sample('S'), correctAnswer: 'BD', choices: ['A', 'B', 'C', 'D', 'E'].map((letter) => ({ letter, text: letter })) };
  const tap = (l) => document.querySelector(`.choice[data-letter="${l}"]`).click();
  const next = () => document.getElementById('next-btn');
  const saved = () => JSON.parse(localStorage.getItem('atlas:x:state'));
  const marks = () => [...document.querySelectorAll('.choice')].map((c) => c.querySelector('.mark')?.textContent || '');

  it('waits for two, and never swaps an answer by itself', async () => {
    await open('x', [two]);
    expect(text('.howmany')).toContain('Choose two.');
    expect([next().textContent, next().disabled]).toEqual(['Choose 2', true]);
    tap('D');
    expect([next().textContent, next().disabled]).toEqual(['Choose 1 more', true]);
    next().click();
    expect(document.querySelector('.why')).toBeNull();
    tap('C');
    tap('A');
    expect(text('.full')).toContain('already chosen two');
    expect(saved().answers[1]).toBe('CD');
    tap('C');
    tap('B');
    expect(document.querySelector('.full')).toBeNull();
    expect([saved().answers[1], next().textContent]).toEqual(['BD', 'Check answer']);
    next().click();
    expect(text('.why h2')).toBe('That\u2019s right');
    expect(saved().score.right).toBe(1);
  });

  it('counts one of two as missed, and says so', async () => {
    await open('x', [two]);
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'b', bubbles: true }));
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'e', bubbles: true }));
    next().click();
    expect(marks()).toEqual(['', 'Correct, your answer', '', 'Correct, you missed this one', 'Your answer']);
    expect(text('.why h2')).toBe('Why it\u2019s B and D');
    expect(text('.partly')).toBe('You had one of the two. The question counts as missed.');
    expect(saved().score.right).toBe(0);
  });

  it('opens a replaced question again, and keeps the old answer', async () => {
    localStorage.setItem('atlas:x:state', JSON.stringify({ answers: { 1: 'B' }, revealed: { 1: true } }));
    await open('x', [two]);
    expect(document.querySelector('.why')).toBeNull();
    expect(saved()).toMatchObject({ answers: {}, revealed: {}, replaced: { 1: 'B' } });
  });
});
