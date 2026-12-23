// Results page: reads the attempt quiz.html saved, scores it against the exam bank and draws it.
import { loadCatalog, byId } from './catalog.js';
import { readState, restart } from './progress.js';
import { score, advice } from './results.js';
import { esc, quizUrl } from './ui.js';

const root = document.getElementById('results');
const id = (new URLSearchParams(location.search).get('exam') || '').toLowerCase();

const empty = (title, text, href, label) => `<h1>${esc(title)}</h1><p class="lede">${esc(text)}</p><p class="hero-actions"><a class="btn primary" href="${href}">${esc(label)}</a></p>`;

async function main() {
  let exam, bank;
  try {
    exam = byId(await loadCatalog()).get(id);
    if (!exam) { root.innerHTML = empty('No exam chosen', 'Results open from the last question of an exam.', 'index.html', 'See all exams'); return; }
    const res = await fetch(`data/${exam.provider}/${exam.id}.json`);
    if (!res.ok) throw new Error(res.status);
    bank = await res.json();
  } catch {
    root.innerHTML = empty('Results didn\u2019t load', 'Your progress is safe in this browser. Reload the page to try again.', 'index.html', 'See all exams');
    return;
  }
  const state = readState(id);
  const r = state && score(bank, state);
  document.title = `${exam.code} results · Certification study`;
  if (!r || !r.checked) { root.innerHTML = empty('No answers yet', `Answer a question in ${exam.title} and your results will show here.`, quizUrl(id), 'Start the exam'); return; }

  const done = r.checked === r.total, list = `${exam.provider}.html`;
  root.innerHTML = `<header class="results-head">
      <div><p class="kicker">${esc(exam.title)}</p><h1>${r.right} of ${r.checked} correct</h1><p class="lede">${esc(advice(r))}</p></div>
      <p class="hero-actions no-print">${!done ? `<a class="btn primary" href="${quizUrl(id)}">Continue the exam</a>`
        : r.missed.length ? `<a class="btn primary" href="#missed">Review the ${r.missed.length} you missed</a>` : `<a class="btn primary" href="${list}">Choose another exam</a>`}
        <button type="button" class="btn ghost" id="print">Print</button></p>
    </header>
    <section class="level-section"><h2>By topic, weakest first</h2><div class="cols">${r.topics.map(t => `<div class="topic${t.right / t.total <= .5 ? ' weak' : ''}"><p><span>${esc(t.name)}</span><span class="num">${t.right} of ${t.total}</span></p><div class="track"><i style="width:${t.right / t.total * 100}%"></i></div></div>`).join('')}</div></section>
    ${r.missed.length ? `<section class="level-section" id="missed"><h2>The ${r.missed.length === 1 ? 'one' : r.missed.length} you missed</h2><p class="muted">Each one opens the question with your answer, the right answer and why.</p><div class="cols">${r.missed.map(m => `<a class="miss" href="${quizUrl(id, m.id)}"><span class="num">${esc(m.id)}</span><span><b>${esc(m.title)}</b><span class="muted">${esc(m.topic)}</span></span></a>`).join('')}</div></section>` : ''}
    <p class="after no-print"><button type="button" class="textlink" id="again">Start this exam again</button><a href="${list}">Choose another exam</a><button type="button" class="textlink" id="save">Save results as a file</button></p>`;

  document.getElementById('print').addEventListener('click', () => window.print());
  document.getElementById('again').addEventListener('click', () => { restart(id); location.href = quizUrl(id); });
  document.getElementById('save').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ exam: exam.code, title: exam.title, ...r }, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = `${exam.code}-results.json`; a.click();
    URL.revokeObjectURL(url);
  });
}
main();
