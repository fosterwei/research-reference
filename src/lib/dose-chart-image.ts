import { esc } from './format';
import { trialDoseLookup, type TrialDoseTimeline } from './protocol';

export function doseChartImageSize(timeline: TrialDoseTimeline) {
  const { columns, rows } = trialDoseLookup(timeline);
  return { width: Math.max(720, 190 + columns.length * 132), height: 306 + rows.length * 64 };
}

export function renderDoseChartImage(name: string, timeline: TrialDoseTimeline, source: { title: string; url: string },
  chart?: { title?: string; alt?: string }) {
  const { columns, rows } = trialDoseLookup(timeline);
  const { width, height } = doseChartImageSize(timeline);
  const heading = chart?.title || `${name} dosage chart`;
  const description = chart?.alt || `Planned doses in the ${timeline.endWeek}-week trial. Each row represents a separate study group, and arrows identify planned dose increases.`;
  const subtitle = `${timeline.unit} per dose · ${timeline.frequency ?? 'One row per assigned group'}`;
  const cellWidth = (width - 190) / columns.length;
  const x = (column: number) => 158 + column * cellWidth;
  const registryId = source.title.match(/NCT\d{8}/i)?.[0];
  // Leave room between adjacent two-digit treatment ranges in the image.
  const columnTitle = (label: string) => timeline.treatmentWeeks ? label.replace(/^Weeks /, 'Wks ') : label;
  const sourceLabel = registryId ? `Study ${registryId} · View source` : 'View the original trial source';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title description">
  <title id="title">${esc(heading)}</title>
  <desc id="description">${esc(description)}</desc>
  <style>
    text { font-family: system-ui, sans-serif; fill: #183449; }
    .kicker { font-size: 19px; font-weight: 750; letter-spacing: 1.3px; fill: #a4e2d7; }
    .title { font-size: 38px; font-weight: 750; fill: #fff; }
    .subtitle { font-size: 23px; fill: #e6f3f5; }
    .column { font-size: 21px; font-weight: 650; fill: #486275; }
    .amount { font-size: 30px; font-weight: 700; }
    .target { font-size: 25px; font-weight: 750; }
    .increase { fill: #10635b; }
    .note { font-size: 20px; fill: #486275; }
    .source { font-size: 20px; fill: #135b78; text-decoration: underline; }
  </style>
  <rect width="${width}" height="${height}" rx="16" fill="#fafcfd" />
  <path fill="#183449" d="M16 0H${width - 16}Q${width} 0 ${width} 16V146H0V16Q0 0 16 0Z" />
  <text x="32" y="36" class="kicker">PLANNED TRIAL DOSES · ${timeline.endWeek} WEEKS</text>
  <text x="32" y="83" class="title"${heading.length > 34 ? ` textLength="${width - 64}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(heading)}</text>
  <text x="32" y="119" class="subtitle"${subtitle.length > 54 ? ` textLength="${width - 64}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(subtitle)}</text>
  <text x="88" y="190" class="column" text-anchor="middle">Target</text>
  ${columns.map(({ label }, index) => `<text x="${x(index) + cellWidth / 2}" y="190" class="column" text-anchor="middle">${columnTitle(label)}</text>`).join('\n  ')}
  ${rows.map(({ target, cells }, row) => {
    const y = 206 + row * 64;
    return `<g>
    <rect x="32" y="${y}" width="112" height="54" rx="8" fill="#e9f0f5" />
    <text x="88" y="${y + 36}" text-anchor="middle" class="target">${esc(target.text)}</text>
    ${cells.map(({ amount, increased }, column) => `<rect x="${x(column) + 4}" y="${y}" width="${cellWidth - 8}" height="54" rx="8" fill="${increased ? '#d5efe9' : '#f0f4f7'}" />
    <text x="${x(column) + cellWidth / 2}" y="${y + 37}" text-anchor="middle" class="amount${increased ? ' increase' : ''}">${increased ? '↑ ' : ''}${amount}</text>`).join('\n    ')}
  </g>`;
  }).join('\n  ')}
  <text x="32" y="${height - 57}" class="note"><tspan class="increase" font-weight="750">↑</tspan> Planned dose increase · Actual doses could differ</text>
  <a href="${esc(source.url)}"><text x="32" y="${height - 24}" class="source">${esc(sourceLabel)}</text></a>
  </svg>\n`;
}
