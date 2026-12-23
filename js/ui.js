// Small shared pieces for pages that draw lists.
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const quizUrl = (id, q) => `quiz.html?exam=${encodeURIComponent(id)}${q ? `&q=${encodeURIComponent(q)}` : ''}`;

export function resumeHtml(last) {
  if (!last) return '';
  const { exam, progress: p } = last;
  return `<section class="resume" aria-label="Pick up where you stopped">
    <div class="resume-what"><span>Pick up where you stopped</span><b>${esc(exam.title)}</b></div>
    <div class="resume-bar"><span>${p.checked} of ${p.total} answered</span><div class="track"><i style="width:${Math.round(p.checked / p.total * 100)}%"></i></div></div>
    <a class="btn primary" href="${quizUrl(exam.id)}">Continue</a>
  </section>`;
}
