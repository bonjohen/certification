// Provider page: draws the exam list from data/catalog.json with the visitor's progress.
// The page supplies <div id="catalog" data-provider="aws"></div>; nothing here is provider-specific.
import { loadCatalog, selectExams, statusLine, byId, isNew, SHOW_RETIRED_KEY } from './catalog.js';
import { progressFor, progressText, lastUnfinished } from './progress.js';
import { esc, quizUrl, resumeHtml } from './ui.js';

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const word = n => WORDS[n] || String(n);
const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;

function store(key, val) {
  try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch { return null; }
}

const COURSES = 'Training courses', OTHERS = 'Courses by other companies';

/** Sections in order: certification exams by level, the provider's courses, courses by other companies (`by`). Retired exams are left out. */
export function groupExams(list) {
  const groups = new Map();
  for (const e of list) {
    if (e.status === 'retired') continue;
    const name = e.status === 'course' ? (e.by ? OTHERS : COURSES) : e.level || 'Other';
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(e);
  }
  for (const last of [COURSES, OTHERS]) {
    const courses = groups.get(last);
    if (courses) { groups.delete(last); groups.set(last, courses); }
  }
  return [...groups];
}

function rowHtml(e, index, today, newDays) {
  const p = progressFor(e);
  const line = e.status === 'course' ? '' : [statusLine(e, index), isNew(e, today, newDays) ? 'New' : ''].filter(Boolean).join(' · ');
  const note = e.note && e.status !== 'active' && e.status !== 'course' ? ` ${esc(e.note)}` : '';
  return `<a class="exam-row" href="${quizUrl(e.id)}" data-status="${esc(e.status)}">
    <span class="what"><b>${esc(e.title)}</b><span class="desc">${esc(e.desc)}</span>${line ? `<span class="status-line">${esc(line)}.${note}</span>` : ''}</span>
    <span class="facts"><span class="code">${esc(e.code)}</span><span class="${p ? 'begun' : ''}">${progressText(p)}</span></span>
  </a>`;
}

export async function mount(root) {
  const provider = root.dataset.provider;
  let doc;
  try { doc = await loadCatalog(); } catch {
    root.innerHTML = '<p class="cat-empty">Could not load the exam list. Reload the page to try again.</p>';
    return;
  }
  const index = byId(doc), today = new Date(), newDays = doc.newDays ?? 180;
  const all = selectExams(doc, { provider, showRetired: true });
  const live = all.filter(e => e.status !== 'retired'), retired = all.filter(e => e.status === 'retired');
  let open = store(SHOW_RETIRED_KEY) === '1';

  const lede = document.getElementById('hero-count');
  if (lede) {
    const exams = live.filter(e => e.status !== 'course').length, courses = live.length - exams;
    lede.textContent = `${word(exams)} practice exam${exams === 1 ? '' : 's'}${courses ? ` and ${word(courses).toLowerCase()} course review${courses === 1 ? '' : 's'}` : ''}, 50 questions each.`;
  }

  function render() {
    const section = ([name, es]) => `<section class="level-section"><h2>${esc(name)}</h2><div class="rows">${es.map(e => rowHtml(e, index, today, newDays)).join('')}</div></section>`;
    root.innerHTML = resumeHtml(lastUnfinished(live)) + groupExams(live).map(section).join('')
      + (retired.length ? `<p class="retired-toggle"><button type="button" class="btn ghost" id="cat-retired" aria-expanded="${open}">${open ? 'Hide' : 'Show'} ${plural(retired.length, 'retired exam')}</button></p>` : '')
      + (open && retired.length ? `<section class="level-section retired"><h2>Retired</h2><div class="rows">${retired.map(e => rowHtml(e, index, today, newDays)).join('')}</div></section>` : '');
  }

  root.addEventListener('click', ev => {
    if (!ev.target.closest('#cat-retired')) return;
    open = !open;
    store(SHOW_RETIRED_KEY, open ? '1' : '0');
    render();
    document.getElementById('cat-retired').focus();
  });
  render();
}

const root = typeof document !== 'undefined' && document.getElementById('catalog');
if (root) mount(root);
