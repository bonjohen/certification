// Catalog: editorial status for every exam (data/catalog.json), shared by every page.
// Pure functions only (no DOM), so they run in tests. Provider-agnostic by design.

export const STATUS_ORDER = ['beta', 'active', 'updating', 'retiring', 'course', 'retired'];
export const LEVEL_ORDER = ['Beginner', 'Foundational', 'Practitioner', 'Intermediate', 'Associate',
  'Professional', 'Advanced', 'Specialty', 'Expert'];
export const SHOW_RETIRED_KEY = 'atlas:show-retired';

export async function loadCatalog(fetchFn = fetch, url = 'data/catalog.json') {
  const res = await fetchFn(url);
  if (!res.ok) throw new Error(`catalog: ${res.status}`);
  return res.json();
}

const DAY = 86400000;

/** NEW is computed, never stored: within doc.newDays (default 180) after gaDate. */
export function isNew(exam, today = new Date(), newDays = 180) {
  if (!exam.gaDate || exam.status === 'retired' || exam.status === 'course') return false;
  const ga = Date.parse(exam.gaDate + 'T00:00:00Z');
  if (Number.isNaN(ga)) return false;
  const age = (today.getTime() - ga) / DAY;
  return age >= 0 && age <= newDays;
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function byId(doc) {
  const m = new Map();
  for (const e of doc.exams) m.set(e.id, e);
  return m;
}

/** One line describing the exam's status, or '' for a plain active exam. */
export function statusLine(exam, index = new Map()) {
  const repl = exam.replacedBy ? (index.get(exam.replacedBy)?.code || exam.replacedBy.toUpperCase()) : '';
  switch (exam.status) {
    case 'retired':
      return ['Retired' + (exam.retireDate ? ' ' + formatDate(exam.retireDate) : ''), repl && 'replaced by ' + repl]
        .filter(Boolean).join(' · ');
    case 'retiring':
      return ['Retires' + (exam.retireDate ? ' ' + formatDate(exam.retireDate) : ''), repl && 'replaced by ' + repl]
        .filter(Boolean).join(' · ');
    case 'updating': return 'New version announced';
    case 'beta': return 'Beta exam';
    case 'course': return 'Training course, not a certification exam';
    default: return '';
  }
}

/** Badge text for a row: status word, or NEW for a recent GA. */
export function badges(exam, today = new Date(), newDays = 180) {
  const out = [];
  if (exam.status && exam.status !== 'active') {
    out.push({ status: exam.status, text: { beta: 'Beta', updating: 'Updating', retiring: 'Retiring', retired: 'Retired', course: 'Course' }[exam.status] || exam.status });
  }
  if (isNew(exam, today, newDays)) out.push({ status: 'new', text: 'New' });
  return out;
}

function levelRank(l) {
  const i = LEVEL_ORDER.indexOf(l);
  return i < 0 ? LEVEL_ORDER.length : i;
}

/**
 * Filter and sort one provider's exams.
 * opts: { provider, status: 'all'|'new'|<status>, level: 'all'|<level>, sort: 'level'|'name'|'code'|'newest'|'status',
 *         showRetired: bool, today: Date, newDays: number }
 */
export function selectExams(doc, opts = {}) {
  const today = opts.today || new Date();
  const newDays = opts.newDays ?? doc.newDays ?? 180;
  let list = doc.exams.filter(e => !opts.provider || e.provider === opts.provider);
  const wantStatus = opts.status || 'all';
  if (!opts.showRetired && wantStatus !== 'retired') list = list.filter(e => e.status !== 'retired');
  if (wantStatus === 'new') list = list.filter(e => isNew(e, today, newDays));
  else if (wantStatus !== 'all') list = list.filter(e => e.status === wantStatus);
  if (opts.level && opts.level !== 'all') list = list.filter(e => e.level === opts.level);
  const sort = opts.sort || 'level';
  const cmp = {
    level: (a, b) => levelRank(a.level) - levelRank(b.level) || a.code.localeCompare(b.code),
    name: (a, b) => a.title.localeCompare(b.title),
    code: (a, b) => a.code.localeCompare(b.code),
    newest: (a, b) => (b.gaDate || '').localeCompare(a.gaDate || '') || a.code.localeCompare(b.code),
    status: (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || a.code.localeCompare(b.code),
  }[sort] || (() => 0);
  return [...list].sort(cmp);
}

/** Levels present for a provider, in canonical order. */
export function levelsFor(doc, provider) {
  return [...new Set(doc.exams.filter(e => e.provider === provider).map(e => e.level).filter(Boolean))]
    .sort((a, b) => levelRank(a) - levelRank(b));
}

/** Counts for the index: certification exams (not courses, not retired) and their questions. */
export function counts(doc, provider) {
  const live = doc.exams.filter(e => (!provider || e.provider === provider) && e.status !== 'retired' && e.status !== 'course');
  return { exams: live.length, questions: live.reduce((n, e) => n + (e.questions || 0), 0),
    providers: new Set(live.map(e => e.provider)).size };
}
