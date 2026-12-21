// Quiz page: shows the exam's catalog status (retired, retiring, beta, updating) above the question,
// and the provider's current exam code where it changed (e.g. CCA-F -> CCAR-F). Saved progress stays keyed by the file id.
import { loadCatalog, byId, statusLine } from './catalog.js';

const id = (new URLSearchParams(location.search).get('exam') || '').toLowerCase();

async function main() {
  let doc;
  try { doc = await loadCatalog(); } catch { return; }
  const index = byId(doc);
  const exam = index.get(id);
  if (!exam) return;

  const line = statusLine(exam, index);
  if (line && exam.status !== 'active') {
    const div = document.createElement('div');
    div.className = 'status-banner';
    div.dataset.status = exam.status;
    const repl = exam.replacedBy && index.get(exam.replacedBy);
    div.innerHTML = '';
    div.append(document.createTextNode(line + '.' + (exam.note ? ' ' + exam.note : '')));
    if (repl) {
      const a = document.createElement('a');
      a.href = 'quiz.html?exam=' + encodeURIComponent(repl.id);
      a.textContent = ' Practice ' + repl.code + ' instead →';
      div.append(a);
    }
    const shell = document.querySelector('.quiz-shell');
    if (shell) shell.prepend(div);
  }

  // Relabel the code shown in the top bar once the quiz has filled it in.
  const crumb = document.getElementById('crumb-text');
  if (crumb && exam.code) {
    const relabel = () => { if (crumb.textContent.trim().toUpperCase() === id.toUpperCase() && crumb.textContent !== exam.code) crumb.textContent = exam.code; };
    relabel();
    new MutationObserver(relabel).observe(crumb, { childList: true, characterData: true, subtree: true });
  }
}
main();
