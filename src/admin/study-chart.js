// Reuse the site's choice of cited rows, units and chart renderer in the CMS.
// Save changes on those same records, preserving other claims and source excerpts.
import { doseFigureGroup, doseFigureTimeline, plottedDoses } from '../lib/protocol';
import { renderDoseChartImage } from '../lib/dose-chart-image';
import './study-chart.css';

const { createElement: h, useState } = window.CMS.React;
const button = (text, onClick, disabled = false) => h('button', { type: 'button', onClick, disabled }, text);
const positive = value => /^\d+(\.\d+)?$/.test(value) && Number.isFinite(+value) && +value > 0;

function editRows(group, timeline) {
  return group.claims.map(claim => timeline
    ? claim.dose_timeline.steps.map(step => ({ week: String(step.week), amount: String(step.amount) }))
    : plottedDoses(claim.fields.dose).map(dose => ({ amount: String(dose.value) })));
}

function applyRows(rows, claims, group, timeline, slug, sources) {
  const result = [...claims];
  for (const [index, claim] of group.claims.entries()) {
    const row = rows[index];
    for (const [i, step] of row.entries()) {
      if (!positive(step.amount)) throw Error('Enter a positive number for every amount.');
      if (slug === 'cjc-1295' && !/^\d+$/.test(step.amount)) throw Error('These study groups use whole numbers.');
      if (timeline && (!/^\d+$/.test(step.week) || +step.week >= timeline.endWeek ||
        (i > 0 && +step.week <= +row[i - 1].week))) {
        throw Error('Weeks must increase within each group and come before week ' + timeline.endWeek + '.');
      }
    }
    // Preserve units and punctuation, including lists written with a shared unit.
    let position = 0;
    const dose = claim.fields.dose.replace(/\d+(?:\.\d+)?/g, original => {
      const amount = (timeline ? row.at(-1) : row[position++]).amount;
      return +amount === +original ? original : amount;
    });
    const updated = { ...claim, fields: { ...claim.fields, dose } };
    if (timeline) updated.dose_timeline = { ...claim.dose_timeline,
      steps: row.map(step => ({ week: +step.week, amount: +step.amount })) };
    result[claims.indexOf(claim)] = updated;
  }
  const next = doseFigureGroup(result, sources, slug);
  if (!next || next.claims.length !== group.claims.length ||
      next.claims.some((claim, i) => result.indexOf(claim) !== claims.indexOf(group.claims[i])) ||
      new Set(next.doses.map(dose => dose.value)).size !== group.doses.length) {
    throw Error('Keep the same study groups and give each a distinct target.');
  }
  if (timeline && !doseFigureTimeline(next, sources)) {
    throw Error('The timeline needs at least one change after week zero and a valid source.');
  }
  return result;
}

function preview(group, sources, name, chart) {
  const timeline = doseFigureTimeline(group, sources);
  if (timeline) {
    const source = sources.find(item => item.id === timeline.sourceId);
    const svg = renderDoseChartImage(name, timeline, source, chart);
    return h('img', { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
      alt: chart.alt || name + ' study timeline' });
  }
  const largest = Math.max(...group.doses.map(dose => dose.value));
  return h('div', { className: 'study-bars' }, group.doses.map(dose =>
    h('div', { key: dose.text }, h('span', null, dose.text),
      h('div', null, h('div', { style: { width: (dose.value / largest * 100) + '%' } })))));
}

function StudyChart({ entry, onChange }) {
  const data = entry.get('data');
  const claims = data.getIn(['attributes', 'protocol'])?.toJS() ?? [];
  const sources = data.get('sources')?.toJS() ?? [];
  const slug = data.get('slug');
  const name = data.get('preferred_name');
  const chart = data.get('dose_chart')?.toJS() ?? {};
  const group = doseFigureGroup(claims, sources, slug);
  const timeline = doseFigureTimeline(group, sources);
  const [rows, setRows] = useState(null);
  if (!group?.doses.length) return h('p', null, 'No chart data found. Check the cited study and units.');
  const source = sources.find(item => item.id === (timeline?.sourceId ?? group.sourceId));
  const unit = group.doses[0].unit;
  let updated, error;
  if (rows) {
    try { updated = applyRows(rows, claims, group, timeline, slug, sources); }
    catch (e) { error = e.message; }
  }
  const replace = (i, row) => setRows(rows.map((old, index) => index === i ? row : old));
  const input = (i, j, property, label) => h('label', null, label, h('input', {
    inputMode: property === 'week' ? 'numeric' : 'decimal',
    value: rows[i][j][property], readOnly: property === 'week' && j === 0,
    onChange: event => replace(i, rows[i].map((step, index) =>
      index === j ? { ...step, [property]: event.target.value } : step)),
  }));
  const heading = name + (timeline ? ' dose changes by study week' :
    group.doses.length > 1 ? ' dose groups' : ' dosage evidence');
  const displayed = updated ? doseFigureGroup(updated, sources, slug) : group;
  return h('div', { className: 'study-chart' },
    h('strong', null, chart.title || heading),
    chart.hidden && h('p', null, 'Chart hidden on the page.'),
    chart.image && h('p', null, 'A replacement image is selected. The generated data is shown below.'),
    preview(displayed, sources, name, chart),
    chart.caption && h('p', null, chart.caption),
    h('small', null, 'Source · ', /^https?:\/\//i.test(source.url)
      ? h('a', { href: source.url, target: '_blank', rel: 'noopener noreferrer' }, source.title) : source.title),
    onChange && !rows && button('Edit chart data', () => setRows(editRows(group, timeline))),
    rows && h('div', { className: 'study-inputs' },
      h('p', null, 'Verify values against the cited study, then apply or cancel your edits before saving. ',
        timeline && 'The final amount sets the group target. Week zero is fixed.'),
      rows.map((row, i) => h('fieldset', { key: i },
        h('legend', null, timeline ? 'Group ' + (i + 1) + ' · ' + timeline.arms[i].target.text : 'Reported amounts'),
        row.map((_, j) => h('div', { key: j },
          timeline && input(i, j, 'week', 'Week'),
          input(i, j, 'amount', 'Amount (' + unit + ')'),
          timeline && j > 0 && button('Remove step', () => replace(i, row.filter((_, k) => k !== j))))),
        timeline && button('Add step', () => replace(i, [...row, { week: '', amount: '' }])))),
      error && h('p', { role: 'alert' }, error),
      h('div', null, button('Apply chart data', () => { onChange(updated); setRows(null); }, !updated),
        button('Cancel', () => setRows(null)))));
}

window.CMS.registerFieldType('study-chart', StudyChart, StudyChart);

// Sveltia validates the saved array's leaf fields. The inputs above are local
// until Apply, so also guard the entry-level Save and its keyboard shortcut.
window.CMS.registerEventListener({
  name: 'preSave',
  handler: ({ entry }) => {
    const inputs = document.querySelector('.study-inputs');
    if (entry.get('collection') === 'compounds' && inputs) {
      inputs.scrollIntoView({ block: 'start' });
      throw Error('Apply or cancel the chart edits before saving.');
    }
  },
});
