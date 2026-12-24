#!/usr/bin/env node
// Checks the published site against this checkout, in a real browser.
//   node scripts/live_check.cjs [base url]      default https://certification.johnboen.com
// Input:   data/catalog.json, the banks, js/quiz-page.js of this checkout
// Process: 1. every bank and the quiz script on the site equal the files here
//          2. one question per provider and up to three each with code tags and with several right answers: answer it, on a desktop and a phone width
// Output:  one line per problem; exit code 1 if there is any. Nothing is written.
// Needs playwright, which isn't a dependency of the site: npm install --no-save playwright
const { readFileSync } = require('node:fs');
const { chromium } = require('playwright');

const base = (process.argv[2] || 'https://certification.johnboen.com').replace(/\/$/, '');
const { exams } = JSON.parse(readFileSync('data/catalog.json', 'utf8'));
const TAG = /<\/?(?:code|em|strong)>|&(?:lt|gt|amp|quot);/;
const plain = (s) => s.replace(/<\/?(?:code|em|strong)>/g, '')
  .replace(/&(lt|gt|quot|amp);/g, (_, e) => ({ lt: '<', gt: '>', quot: '"', amp: '&' }[e])).replace(/\s+/g, ' ').trim();
const problems = [];

async function sameFile(path) {
  const res = await fetch(`${base}/${path}?check=${Date.now()}`);
  if (!res.ok) problems.push(`${path}: HTTP ${res.status}`);
  else if (await res.text() !== readFileSync(path, 'utf8')) problems.push(`${path}: the site has another version`);
}

async function answer(browser, exam, q, width) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  const where = `${exam} question ${q.id} at ${width} px`;
  page.on('pageerror', (e) => problems.push(`${where}: script error ${e.message}`));
  try {
    await page.goto(`${base}/quiz.html?exam=${exam}&q=${q.id}`);
    await page.waitForSelector('.choice', { timeout: 15000 });
    const scenario = (await page.textContent('.scenario')).replace(/\s+/g, ' ').trim();
    if (scenario !== plain(q.scenario)) problems.push(`${where}: shows another scenario`);
    for (const letter of q.correctAnswer) await page.click(`.choice[data-letter="${letter}"]`);
    await page.click('#next-btn');
    const mark = await page.textContent('.choice[data-state="correct"] .mark', { timeout: 5000 });
    if (mark !== 'Correct, your answer') problems.push(`${where}: the right answer isn't accepted`);
    if (TAG.test(await page.innerText('#qroot'))) problems.push(`${where}: shows tags as text`);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) problems.push(`${where}: wider than the screen`);
  } catch (e) {
    problems.push(`${where}: ${e.message.split('\n')[0]}`);
  }
  await page.close();
}

(async () => {
  await sameFile('js/quiz-page.js');
  await sameFile('data/catalog.json');
  for (const e of exams) await sameFile(`data/${e.provider}/${e.id}.json`);

  const picks = [];
  for (const provider of new Set(exams.map((e) => e.provider))) {
    const exam = exams.find((e) => e.provider === provider && e.status !== 'retired');
    if (exam) picks.push([exam.id, JSON.parse(readFileSync(`data/${provider}/${exam.id}.json`, 'utf8')).questions[6]]);
  }
  const tagged = exams.map((e) => [e.id, JSON.parse(readFileSync(`data/${e.provider}/${e.id}.json`, 'utf8')).questions
    .find((q) => TAG.test(q.scenario))]).filter(([, q]) => q).slice(0, 3);

  const several = exams.map((e) => [e.id, JSON.parse(readFileSync(`data/${e.provider}/${e.id}.json`, 'utf8')).questions
    .find((q) => q.correctAnswer.length > 1)]).filter(([, q]) => q).slice(0, 3);

  const browser = await chromium.launch();
  for (const [exam, q] of [...picks, ...tagged, ...several]) for (const width of [1100, 360]) await answer(browser, exam, q, width);
  await browser.close();

  problems.forEach((p) => console.log(p));
  console.log(`${base}: ${exams.length} banks compared, ${(picks.length + tagged.length + several.length) * 2} questions answered, ${problems.length} problems`);
  process.exit(problems.length ? 1 : 0);
})();
