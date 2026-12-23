// Saved quiz progress, as quiz.html writes it to localStorage (`atlas:<exam id>:state`). No DOM.
// Older saves have no `score` or `at`; both are optional.

export const stateKey = id => `atlas:${id}:state`;

export function readState(id, storage = localStorage) {
  try {
    const s = JSON.parse(storage.getItem(stateKey(id)));
    return s && typeof s === 'object' ? { idx: 0, ...s, answers: s.answers || {}, revealed: s.revealed || {} } : null;
  } catch { return null; }
}

/** Progress for a list row: { checked, total, right, done, at }, or null when nothing has been checked. */
export function progressFor(exam, storage = localStorage) {
  const s = readState(exam.id, storage);
  if (!s) return null;
  const checked = Object.values(s.revealed).filter(Boolean).length;
  if (!checked) return null;
  const total = exam.questions || 50;
  return { checked, total, right: s.score ? s.score.right : null, done: checked >= total, at: s.at || 0 };
}

export function progressText(p) {
  if (!p) return 'Not started';
  return p.done && p.right !== null ? `${p.right} / ${p.total} correct` : `${p.checked} / ${p.total} answered`;
}

/** The unfinished exam worked on last, as { exam, progress }, or null. */
export function lastUnfinished(exams, storage = localStorage) {
  return exams.map(exam => ({ exam, progress: progressFor(exam, storage) }))
    .filter(x => x.progress && !x.progress.done)
    .sort((a, b) => b.progress.at - a.progress.at)[0] || null;
}

/** Start an exam again. The old attempt is kept under a second key, never deleted. */
export function restart(id, storage = localStorage) {
  const old = storage.getItem(stateKey(id));
  if (old === null) return;
  storage.setItem(`${stateKey(id)}:previous`, old);
  storage.removeItem(stateKey(id));
}
