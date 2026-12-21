/**
 * Catalog tests: the status model (data/catalog.json) and the pure helpers in js/catalog.js.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { isNew, statusLine, badges, selectExams, levelsFor, counts, byId } from '../../js/catalog.js';

const ROOT = join(__dirname, '..', '..');
const doc = JSON.parse(readFileSync(join(ROOT, 'data', 'catalog.json'), 'utf8'));
const STATUSES = new Set(['active', 'beta', 'updating', 'retiring', 'retired', 'course']);

describe('data/catalog.json', () => {
  it('has one entry per exam file, and no entry without a file', () => {
    const files = [];
    for (const p of readdirSync(join(ROOT, 'data'), { withFileTypes: true })) {
      if (!p.isDirectory() || p.name === 'schema') continue;
      for (const f of readdirSync(join(ROOT, 'data', p.name))) if (f.endsWith('.json')) files.push(`${p.name}/${f.replace(/\.json$/, '')}`);
    }
    const entries = doc.exams.map(e => `${e.provider}/${e.id}`);
    expect(new Set(entries).size).toBe(entries.length);
    expect([...entries].sort()).toEqual([...files].sort());
  });

  it('uses known statuses, ISO dates, and real replacements', () => {
    const ids = new Set(doc.exams.map(e => e.id));
    for (const e of doc.exams) {
      expect(STATUSES.has(e.status), `${e.id} status ${e.status}`).toBe(true);
      for (const k of ['gaDate', 'retireDate', 'checked']) if (e[k]) expect(e[k]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (e.replacedBy) expect(ids.has(e.replacedBy), `${e.id} replacedBy ${e.replacedBy}`).toBe(true);
      if (e.status === 'retired' || e.status === 'retiring') expect(e.retireDate, `${e.id} needs retireDate`).toBeTruthy();
      expect(e.code && e.title, `${e.id} code/title`).toBeTruthy();
    }
  });
});

describe('isNew', () => {
  const today = new Date('2026-12-21T00:00:00Z');
  it('is true inside the window and false outside it', () => {
    expect(isNew({ status: 'active', gaDate: '2026-11-01' }, today, 180)).toBe(true);
    expect(isNew({ status: 'active', gaDate: '2026-01-01' }, today, 180)).toBe(false);
    expect(isNew({ status: 'active', gaDate: '2027-01-01' }, today, 180)).toBe(false);
  });
  it('is never true for retired, courses, or missing dates', () => {
    expect(isNew({ status: 'retired', gaDate: '2026-12-01' }, today)).toBe(false);
    expect(isNew({ status: 'course', gaDate: '2026-12-01' }, today)).toBe(false);
    expect(isNew({ status: 'active' }, today)).toBe(false);
  });
});

describe('statusLine and badges', () => {
  const index = byId({ exams: [{ id: 'ai-103', code: 'AI-103' }] });
  it('names the retirement date and replacement', () => {
    expect(statusLine({ status: 'retired', retireDate: '2026-06-30', replacedBy: 'ai-103' }, index))
      .toBe('Retired Jun 30, 2026 · replaced by AI-103');
  });
  it('is empty for an active exam', () => {
    expect(statusLine({ status: 'active' }, index)).toBe('');
    expect(badges({ status: 'active' }, new Date('2026-12-21'))).toEqual([]);
  });
});

describe('selectExams', () => {
  const today = new Date('2026-12-21T00:00:00Z');
  it('hides retired exams unless asked', () => {
    const shown = selectExams(doc, { provider: 'azure', today });
    expect(shown.some(e => e.status === 'retired')).toBe(false);
    const all = selectExams(doc, { provider: 'azure', showRetired: true, today });
    expect(all.length).toBe(doc.exams.filter(e => e.provider === 'azure').length);
  });
  it('the retired filter shows retired exams even with the switch off', () => {
    const r = selectExams(doc, { provider: 'aws', status: 'retired', today });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every(e => e.status === 'retired')).toBe(true);
  });
  it('filters by level and sorts by code', () => {
    const lv = levelsFor(doc, 'aws')[0];
    const r = selectExams(doc, { provider: 'aws', level: lv, sort: 'code', today });
    expect(r.every(e => e.level === lv)).toBe(true);
    expect(r.map(e => e.code)).toEqual([...r.map(e => e.code)].sort((a, b) => a.localeCompare(b)));
  });
});

describe('counts', () => {
  it('leaves out retired exams and courses', () => {
    const c = counts(doc);
    const live = doc.exams.filter(e => e.status !== 'retired' && e.status !== 'course');
    expect(c.exams).toBe(live.length);
  });
});
