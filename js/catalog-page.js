// Provider page: renders the exam list from data/catalog.json with status, sort and filter.
// The page supplies <div id="catalog" data-provider="aws"></div>; nothing here is provider-specific.
import { loadCatalog, selectExams, levelsFor, badges, statusLine, byId, isNew, SHOW_RETIRED_KEY } from './catalog.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function store(key, val) {
  try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch { return null; }
}

function rowHtml(e, index, today, newDays) {
  const b = badges(e, today, newDays).map(x => `<span class="badge-state" data-status="${esc(x.status)}">${esc(x.text)}</span>`).join('');
  const line = statusLine(e, index);
  const note = e.note && e.status !== 'active' ? ` ${esc(e.note)}` : '';
  return `<a class="exam-row${e.status === 'retired' ? ' is-retired' : ''}" href="quiz.html?exam=${encodeURIComponent(e.id)}"
      data-status="${esc(e.status)}" data-level="${esc(e.level)}">
    <div class="code">${esc(e.code)}</div>
    <div>
      <div class="name">${esc(e.title)}</div>
      <div class="desc">${esc(e.desc)}</div>
      ${b ? `<div class="badges">${b}</div>` : ''}
      ${line ? `<div class="status-line">${esc(line)}.${note}</div>` : ''}
    </div>
    <div class="level">Level<b>${esc(e.level || '—')}</b></div>
    <div class="qcount">${esc(e.questions || '')} Q</div>
    <div class="arrow">→</div>
  </a>`;
}

function chips(group, label, items, current) {
  if (items.length < 2) return '';
  return `<div class="cat-group" role="group" aria-label="${esc(label)}"><span class="label">${esc(label)}</span>${
    items.map(([v, t]) => `<button type="button" class="filter-chip" data-${group}="${esc(v)}" aria-pressed="${v === current}">${esc(t)}</button>`).join('')
  }</div>`;
}

export async function mount(root) {
  const provider = root.dataset.provider;
  let doc;
  try { doc = await loadCatalog(); } catch (err) {
    root.innerHTML = '<p class="cat-empty">Could not load the exam list. Reload the page to try again.</p>';
    return;
  }
  const index = byId(doc);
  const today = new Date();
  const newDays = doc.newDays ?? 180;
  const mine = doc.exams.filter(e => e.provider === provider);
  const state = {
    status: 'all', level: 'all', sort: 'level',
    showRetired: store(SHOW_RETIRED_KEY) === '1',
  };

  const present = new Set(mine.map(e => e.status));
  const statusItems = [['all', 'All']];
  if (mine.some(e => isNew(e, today, newDays))) statusItems.push(['new', 'New']);
  for (const [s, t] of [['beta', 'Beta'], ['updating', 'Updating'], ['retiring', 'Retiring'], ['course', 'Courses']]) {
    if (present.has(s)) statusItems.push([s, t]);
  }
  const levels = levelsFor(doc, provider);
  const hasRetired = present.has('retired');

  function render() {
    const list = selectExams(doc, { provider, ...state, today, newDays });
    const liveTotal = mine.filter(e => e.status !== 'retired').length;
    const toolbar = `<div class="filters catalog-toolbar">
      ${chips('status', 'View', statusItems, state.status)}
      ${chips('level', 'Level', [['all', 'All'], ...levels.map(l => [l, l])], state.level)}
      <div class="cat-group cat-right">
        <label class="label" for="cat-sort">Sort</label>
        <select id="cat-sort" class="cat-sort">
          ${[['level', 'Level'], ['name', 'Name'], ['code', 'Code'], ['newest', 'Newest'], ['status', 'Status']]
            .map(([v, t]) => `<option value="${v}"${v === state.sort ? ' selected' : ''}>${t}</option>`).join('')}
        </select>
        ${hasRetired ? `<label class="cat-retired"><input type="checkbox" id="cat-retired"${state.showRetired ? ' checked' : ''}> Show retired</label>` : ''}
      </div>
    </div>`;
    let body;
    if (!list.length) {
      body = '<p class="cat-empty">No exams match these filters.</p>';
    } else if (state.sort === 'level') {
      const groups = new Map();
      for (const e of list) { const k = e.level || 'Other'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(e); }
      body = [...groups].map(([lvl, es]) => `<section class="level-section">
        <div class="level-head"><h2>${esc(lvl)}</h2><span class="count">${es.length} exam${es.length === 1 ? '' : 's'}</span></div>
        ${es.map(e => rowHtml(e, index, today, newDays)).join('')}
      </section>`).join('');
    } else {
      body = `<section class="level-section"><div class="level-head"><h2>All exams</h2><span class="count">${list.length} exam${list.length === 1 ? '' : 's'}</span></div>
        ${list.map(e => rowHtml(e, index, today, newDays)).join('')}</section>`;
    }
    root.innerHTML = toolbar + body;
    const count = document.getElementById('hero-count') || document.querySelector('.hero-meta b');
    if (count) count.textContent = `${list.filter(e => e.status !== 'retired').length} / ${liveTotal}`;
  }

  root.addEventListener('click', ev => {
    const btn = ev.target.closest('.filter-chip');
    if (!btn) return;
    if (btn.dataset.status) state.status = btn.dataset.status;
    if (btn.dataset.level) state.level = btn.dataset.level;
    render();
  });
  root.addEventListener('change', ev => {
    if (ev.target.id === 'cat-sort') state.sort = ev.target.value;
    if (ev.target.id === 'cat-retired') { state.showRetired = ev.target.checked; store(SHOW_RETIRED_KEY, state.showRetired ? '1' : '0'); }
    render();
  });
  render();
}

const root = typeof document !== 'undefined' && document.getElementById('catalog');
if (root) mount(root);
