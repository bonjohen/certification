// Index page: provider counts, the totals line and the resume bar come from data/catalog.json.
// Retired exams don't count; training courses count.
import { loadCatalog } from './catalog.js';
import { lastUnfinished } from './progress.js';
import { resumeHtml } from './ui.js';

async function main() {
  let doc;
  try { doc = await loadCatalog(); } catch { return; }
  const live = doc.exams.filter(e => e.status !== 'retired');
  const fmt = n => n.toLocaleString('en-US');
  for (const row of document.querySelectorAll('a[data-provider]')) {
    const n = live.filter(e => e.provider === row.dataset.provider).length;
    row.querySelector('.exam-count').textContent = `${n} exam${n === 1 ? '' : 's'}`;
  }
  document.getElementById('totals').textContent =
    `${fmt(live.length)} exams, ${fmt(live.reduce((n, e) => n + (e.questions || 0), 0))} questions, ${new Set(live.map(e => e.provider)).size} providers.`;
  document.getElementById('resume').innerHTML = resumeHtml(lastUnfinished(live));
}
main();
