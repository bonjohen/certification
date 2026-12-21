// Index page: provider card counts and the hero totals come from data/catalog.json.
// Retired exams don't count; training courses count as study guides.
import { loadCatalog } from './catalog.js';

async function main() {
  let doc;
  try { doc = await loadCatalog(); } catch { return; }
  const live = doc.exams.filter(e => e.status !== 'retired');
  const fmt = n => n.toLocaleString('en-US');
  for (const card of document.querySelectorAll('a.pcard[href$=".html"]')) {
    const provider = card.getAttribute('href').replace(/\.html$/, '');
    const mine = live.filter(e => e.provider === provider);
    if (!mine.length) continue;
    const count = card.querySelector('.exam-count');
    if (count) count.textContent = `${mine.length} exam${mine.length === 1 ? '' : 's'}`;
    const q = card.querySelector('.pmeta span');
    if (q) q.textContent = `${fmt(mine.reduce((n, e) => n + (e.questions || 0), 0))} questions`;
  }
  const stats = document.querySelectorAll('.hero-stats .stat b');
  if (stats.length >= 3) {
    stats[0].textContent = fmt(new Set(live.map(e => e.provider)).size);
    stats[1].textContent = fmt(live.length);
    stats[2].textContent = fmt(live.reduce((n, e) => n + (e.questions || 0), 0));
  }
}
main();
