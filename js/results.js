// Scoring for the results page. Pure functions, no DOM.

/** Score one attempt. Only checked answers count, so an unfinished attempt scores what was done. */
export function score(exam, state) {
  const names = exam.metadata?.categories || {}, topics = new Map(), missed = [];
  let right = 0, checked = 0;
  for (const q of exam.questions) {
    // An answer with another number of letters belongs to an older question with this id
    if (!state.revealed[q.id] || (state.answers[q.id] || '').length !== q.correctAnswer.length) continue;
    checked++;
    const name = names[q.categoryRef] || q.categoryRef || 'Other';
    const t = topics.get(name) || { name, right: 0, total: 0 };
    topics.set(name, t);
    t.total++;
    if (state.answers[q.id] === q.correctAnswer) { right++; t.right++; }
    else missed.push({ id: q.id, title: q.title, topic: name });
  }
  const list = [...topics.values()].sort((a, b) => a.right / a.total - b.right / b.total || b.total - a.total);
  return { right, checked, total: exam.questions.length, topics: list, missed };
}

/** One sentence on what to do next. */
export function advice(r) {
  if (r.checked < r.total) return `You've answered ${r.checked} of ${r.total} questions so far.`;
  if (!r.missed.length) return 'Every answer was right.';
  const [a, b] = r.topics.filter(t => t.right < t.total);
  return b ? `Study ${a.name} and ${b.name} next. Those were your weakest topics.` : `Study ${a.name} next. It was the only topic with a miss.`;
}
