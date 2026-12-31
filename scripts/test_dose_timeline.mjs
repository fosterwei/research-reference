// node --experimental-strip-types --test scripts/test_dose_timeline.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { doseFigureGroup, doseFigureTimeline, trialDoseLookup } from '../src/lib/protocol.ts';

const sources = [{ id: 'label', kind: 'regulatory' }, { id: 'trial', kind: 'clinical-registry' }];
const label = { evidence_label: 'approved-label', source_ids: ['label'], fields: { dose: '1 mg' } };
const study = {
  evidence_label: 'human-clinical-trial', source_ids: ['trial'], fields: { dose: '2.4 mg' },
  dose_timeline: {
    source_id: 'trial', end_week: 68,
    steps: [0.25, 0.5, 1, 1.7, 2.4].map((amount, i) => ({ week: 4 * i, amount })),
  },
};

test('a documented timeline takes priority over label doses, but only for a cited human study', () => {
  const selected = row => doseFigureGroup([label, row], sources).claim;
  assert.equal(selected(study), study);
  assert.equal(selected({ ...study, dose_timeline: undefined }), label);
  assert.equal(selected({ ...study, pending_source: true }), label);
  assert.equal(selected({ ...study, evidence_label: 'community-reported' }), label);
  assert.equal(selected({ ...study, source_ids: ['label'] }), label);
});

test('STEP 1 treatment weeks use inclusive ranges without moving the elapsed-week plot', () => {
  const lookup = timeline => trialDoseLookup(doseFigureTimeline(
    doseFigureGroup([{ ...study, dose_timeline: timeline }, label], sources), sources));
  const original = lookup(study.dose_timeline);
  const treatment = { ...study.dose_timeline, week_basis: 'treatment' };
  const published = lookup(treatment);
  assert.deepEqual(original.columns.map(c => c.label), ['Week 0', 'Week 4', 'Week 8', 'Week 12', 'Weeks 16–68']);
  assert.deepEqual(published.columns.map(c => c.label), ['Weeks 1–4', 'Weeks 5–8', 'Weeks 9–12', 'Weeks 13–16', 'Weeks 17–68']);
  assert.deepEqual(published.columns.map(c => c.week), [0, 4, 8, 12, 16]);
  assert.deepEqual(published.rows, original.rows);
  assert.equal(lookup({ ...treatment, end_week: 17 }).columns.at(-1).label, 'Week 17');
});
