// node --experimental-strip-types --test scripts/test_dose_groups.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { doseFigureGroup, doseFigureTimeline, trialDoseLookup } from '../src/lib/protocol.ts';

const sources = [{ id: 'pi', kind: 'regulatory' }, { id: 'study', kind: 'clinical-registry' }];
const label = { evidence_label: 'approved-label', source_ids: ['pi'], fields: { dose: '2.5 mg' } };
const arms = [5, 10, 15].map(target => ({
  evidence_label: 'human-clinical-trial',
  source_ids: ['study'],
  fields: {
    phase: 'maintenance', population: 'Adults', route: 'Subcutaneous',
    frequency: 'Weekly', duration: '72 weeks', dose: `${target} mg`,
  },
  dose_timeline: {
    source_id: 'study', end_week: 72,
    steps: Array.from({ length: target / 2.5 }, (_, i) => ({ week: 4 * i, amount: (i + 1) * 2.5 })),
  },
}));

test('a product label does not hide a documented multi-arm trial timeline', () => {
  const group = doseFigureGroup([label, ...arms], sources);
  const timeline = doseFigureTimeline(group, sources);
  assert.equal(timeline?.sourceId, 'study');
  const { columns, rows } = trialDoseLookup(timeline);
  assert.deepEqual(columns.map(c => c.week), [0, 4, 8, 12, 16, 20]);
  assert.deepEqual(rows.map(r => r.cells.map(c => c.amount)), [
    [2.5, 5, 5, 5, 5, 5],
    [2.5, 5, 7.5, 10, 10, 10],
    [2.5, 5, 7.5, 10, 12.5, 15],
  ]);
  assert.deepEqual(rows.map(r => r.cells.filter(c => c.increased).length), [1, 3, 5]);
});

test('a group missing one schedule cannot displace an exact label dose', () => {
  const incomplete = [...arms.slice(0, 2), { ...arms[2], dose_timeline: undefined }];
  assert.equal(doseFigureGroup([...incomplete, label], sources).claim, label);
});
