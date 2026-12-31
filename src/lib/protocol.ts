// Shared reading of attributes.protocol (docs/content-contract.md, "Protocol
// layer"). The page shows the same reviewed records three ways, in the layout
// readers of dosing guides expect: a quick-start box, a week-by-week table, and
// FAQ answers. Every figure here is a field of a cited claim; nothing is
// computed into a new dose.
type DoseStep = { week: number; amount: number };
type DoseTimeline = { source_id: string; end_week: number; week_basis?: 'treatment'; steps: DoseStep[] };
type DoseSource = { id: string; kind?: string };

export type PClaim = {
  value: string;
  evidence_label: string;
  source_ids?: string[];
  fields?: Record<string, string>;
  pending_source?: boolean;
  dose_timeline?: DoseTimeline;
};

const HUMAN = ['human-clinical-trial', 'observational-human'];
const phaseNum = (c: PClaim) => Number(c.fields?.phase) || 0;

export function splitProtocol(claims: PClaim[]) {
  return {
    label: claims.filter((c) => c.evidence_label === 'approved-label'),
    studied: claims.filter((c) => HUMAN.includes(c.evidence_label)),
    practical: claims.filter((c) => c.evidence_label === 'editorial' && c.fields?.phase !== 'note').sort((a, b) => phaseNum(a) - phaseNum(b)),
    notes: claims.filter((c) => c.evidence_label === 'editorial' && c.fields?.phase === 'note'),
  };
}

/** "1–4" reads as "Weeks 1–4"; "by week 24" as "By week 24". */
export const whenLabel = (w?: string) => !w ? '' : /^\d/.test(w) ? `Weeks ${w}` : `${w[0].toUpperCase()}${w.slice(1)}`;

type PlottedDose = { value: number; text: string; unit: string };
type DoseGroup = { claim: PClaim; sourceId: string; doses: PlottedDose[]; claims: PClaim[] };

// Accept exact amounts and same-unit lists. Keep ranges, combinations and
// qualified values in the table, where the source's wording stays intact.
export function plottedDoses(dose: string): PlottedDose[] {
  const parts = dose.trim().split(/,\s+(?:(?:or|and)\s+)?|\s+(?:or|and)\s+/i);
  const matches = parts.map((part) => part.match(/^(\d+(?:\.\d+)?)\s*(mg|g|mcg|µg|μg|microg|IU|units?|%)?(\/kg|\/mL|\/cm²|\/day)?$/i));
  const last = matches.at(-1);
  if (!last?.[2]) return [];

  const unit = `${last[2]}${last[3] ?? ''}`;
  const values: PlottedDose[] = [];
  for (const match of matches) {
    if (!match || (match[2] && `${match[2]}${match[3] ?? ''}` !== unit) || (!match[2] && match[3])) return [];
    const value = Number(match[1]);
    if (!Number.isFinite(value) || value <= 0) return [];
    values.push({ value, text: `${match[1]}${unit === '%' ? '' : ' '}${unit}`, unit });
  }
  return values;
}

// The CJC guide compares separate single-dose arms of one study. Its table,
// bar chart and CMS editor must all select the same rows.
export const teichmanArms = <T extends PClaim>(claims: T[]) => claims.filter(arm =>
  arm.fields?.phase === 'single' && arm.source_ids?.includes('pmid-16352683'));

export function doseFigureGroup(claims: PClaim[], sources: DoseSource[], slug?: string): DoseGroup | undefined {
  if (slug === 'cjc-1295') {
    const arms = teichmanArms(claims);
    if (!arms.length || !sources.some(source => source.id === 'pmid-16352683')) return;
    return { claim: arms[0], claims: arms, sourceId: 'pmid-16352683',
      doses: arms.flatMap(arm => plottedDoses(arm.fields?.dose ?? '')) };
  }
  const sourcesById = new Map(sources.map((source) => [source.id, source]));
  const { label, studied } = splitProtocol(claims);
  const groups = new Map<string, DoseGroup>();
  let firstCited: DoseGroup | undefined;

  for (const claim of [...label, ...studied]) {
    if (claim.pending_source) continue;
    const sourceId = claim.source_ids?.find((id) => {
      const source = sourcesById.get(id);
      return source && (claim.evidence_label !== 'approved-label' || source.kind === 'regulatory');
    });
    if (!sourceId) continue;

    firstCited ??= { claim, sourceId, doses: [], claims: [claim] };
    const { dose, phase, frequency, route, duration, population } = claim.fields ?? {};
    const doses = typeof dose === 'string' ? plottedDoses(dose) : [];
    if (doses.length === 0) continue;

    // Merge separate target rows only if the source and trial context match.
    // Other rows may represent successive steps or different schedules.
    const context = [frequency, route, duration, population];
    const sameContext = phase === 'maintenance' && context.every((field) => field && !/^not stated/i.test(field));
    const key = sameContext
      ? JSON.stringify([claim.evidence_label, claim.source_ids, phase, claim.fields?.weeks, ...context, doses[0].unit])
      : `row-${groups.size}`;
    const group = groups.get(key) ?? { claim, sourceId, doses: [], claims: [] };
    group.claims.push(claim);
    for (const entry of doses) {
      if (!group.doses.some((existing) => existing.value === entry.value)) group.doses.push(entry);
    }
    groups.set(key, group);
  }

  const candidates = [...groups.values()];
  // A documented trial timeline drives the graph, lookup and SVG together.
  // A separate product label may supply exact doses for the same compound.
  return candidates.find((group) => doseFigureTimeline(group, sources))
    ?? candidates.find((group) => group.claim.evidence_label === 'approved-label')
    ?? candidates.find((group) => group.claim.fields?.phase === 'maintenance' && group.doses.length > 1)
    ?? candidates.find((group) => group.doses.length > 1)
    ?? candidates[0] ?? firstCited;
}

export function doseFigureTimeline(group: DoseGroup | undefined, sources: DoseSource[]) {
  if (!group || group.claim.evidence_label !== 'human-clinical-trial') return;
  const first = group.claim.dose_timeline;
  if (!first || !sources.some((source) => source.id === first.source_id &&
    (source.kind === 'clinical-registry' || source.kind === 'peer-reviewed'))) return;

  const arms = [];
  for (const claim of group.claims) {
    const timeline = claim.dose_timeline;
    const dose = claim.fields?.dose;
    const targets = typeof dose === 'string' ? plottedDoses(dose) : [];
    if (!timeline || timeline.source_id !== first.source_id || timeline.end_week !== first.end_week ||
      timeline.week_basis !== first.week_basis ||
      !claim.source_ids?.includes(timeline.source_id) || targets.length !== 1) return;
    const [target] = targets;
    const { steps, end_week: endWeek } = timeline;
    if (steps[0]?.week !== 0 || steps.at(-1)?.amount !== target.value ||
      !Number.isSafeInteger(endWeek) || endWeek < 1 ||
      steps.some(({ week, amount }, index) => !Number.isSafeInteger(week) || week >= endWeek ||
        !Number.isFinite(amount) || amount <= 0 || (index > 0 && week <= steps[index - 1].week))) return;
    arms.push({ target, steps });
  }
  if (!arms.some((arm) => arm.steps.length > 1)) return;
  const frequency = group.claim.fields?.frequency;
  return {
    arms,
    endWeek: first.end_week,
    treatmentWeeks: first.week_basis === 'treatment',
    sourceId: first.source_id,
    unit: group.doses[0].unit,
    frequency: frequency && !/^not stated/i.test(frequency) ? frequency : undefined,
  };
}

export type TrialDoseTimeline = NonNullable<ReturnType<typeof doseFigureTimeline>>;

export function trialDoseLookup({ arms, endWeek, treatmentWeeks }: TrialDoseTimeline) {
  const weeks = [...new Set(arms.flatMap(({ steps }) => steps.map(({ week }) => week)))].sort((a, b) => a - b);
  const columns = weeks.map((week, index) => {
    // Some registries number the first treatment week 1. The plotted change
    // after four elapsed weeks then applies to treatment weeks 5 through 8.
    if (treatmentWeeks) {
      const start = week + 1;
      const end = weeks[index + 1] ?? endWeek;
      return { week, label: start === end ? `Week ${start}` : `Weeks ${start}–${end}` };
    }
    return { week, label: index === weeks.length - 1 ? `Weeks ${week}–${endWeek}` : `Week ${week}` };
  });
  const rows = arms.map(({ target, steps }) => ({
    target,
    cells: weeks.map((week) => {
      const step = steps.findLast((step) => step.week <= week)!;
      const prior = steps.findLast((step) => step.week < week);
      return { amount: step.amount, increased: Boolean(prior && prior.amount < step.amount) };
    }),
  }));
  return { columns, rows };
}

const uniq = (xs: (string | undefined)[]) => [...new Set(xs.filter((x): x is string => Boolean(x && !/not stated/i.test(x))))];
const sentence = (s: string) => s.replace(/\s+$/, '').replace(/([^.])$/, '$1.');

export type Fact = { k: string; v: string; s?: string };

/** The quick-start box: what a reader scanning for "starting dose" wants first. */
export function quickStart(claims: PClaim[]): Fact[] {
  const { label, studied, practical } = splitProtocol(claims);
  const sources = uniq([...label, ...studied].flatMap((c) => c.source_ids ?? []));
  const out: Fact[] = [];
  if (practical.length) {
    const first = practical[0];
    out.push({ k: 'Starting dose', v: first.fields?.action ?? first.value, s: whenLabel(first.fields?.weeks) });
    const path = uniq(practical.map((c) => c.fields?.dose));
    if (path.length > 1) out.push({ k: 'Titration', v: path.join(' → '), s: `${practical.length} steps` });
    const last = practical[practical.length - 1];
    out.push({ k: 'Then', v: last.fields?.action ?? last.value, s: whenLabel(last.fields?.weeks) });
  } else {
    const maintenanceOnly = studied.length > 0 && studied.every((c) => c.fields?.phase === 'maintenance');
    out.push({ k: maintenanceOnly ? 'Trial target doses' : 'Doses studied in humans', v: uniq(studied.map((c) => c.fields?.dose)).slice(0, 4).join('; ') || 'not stated', s: `${studied.length} regimen${studied.length === 1 ? '' : 's'}` });
  }
  const freq = uniq([...practical, ...label, ...studied].map((c) => c.fields?.frequency));
  if (freq.length) out.push({ k: 'Frequency', v: freq[0], s: freq.length > 1 ? `also studied: ${freq.slice(1, 3).join('; ')}` : undefined });
  const route = uniq([...practical, ...label, ...studied].map((c) => c.fields?.route));
  if (route.length) out.push({ k: 'Route', v: route[0], s: route.length > 1 ? `also studied: ${route.slice(1, 3).join('; ')}` : undefined });
  out.push({ k: 'Evidence', v: `${label.length ? 'Approved label and ' : ''}${studied.length} human regimen${studied.length === 1 ? '' : 's'}`, s: `${sources.length} cited source${sources.length === 1 ? '' : 's'}` });
  return out;
}

/** FAQ items in the form dosing searches are phrased, answered from the same claims. */
export function protocolFaq(name: string, claims: PClaim[], cite: (ids: string[]) => string): { question: string; answer: string }[] {
  const { label, studied, practical } = splitProtocol(claims);
  const out: { question: string; answer: string }[] = [];
  if (practical.length) {
    const first = practical[0];
    out.push({ question: `What is the starting dose of ${name}?`,
      answer: `${sentence(first.fields?.action ?? '')} ${sentence(first.value)} ${cite(first.source_ids ?? [])}` });
  }
  if (practical.length > 1) {
    out.push({ question: `What is the ${name} dosing schedule?`,
      answer: practical.map((c) => `<strong>${whenLabel(c.fields?.weeks)}:</strong> ${sentence(c.fields?.action ?? '')}`).join(' ') + ` ${cite(uniq(practical.flatMap((c) => c.source_ids ?? [])))}` });
  }
  if (label.length) {
    const l = label[0].fields ?? {};
    out.push({ question: `What is the approved dose of ${name}?`,
      answer: `${sentence([l.dose, l.frequency, l.route].filter(Boolean).join(', '))} ${l.population ? `For ${l.population.replace(/^./, (m) => m.toLowerCase())}.` : ''} ${label[0].pending_source ? 'The label document is cited as pending.' : cite(label[0].source_ids ?? [])}` });
  }
  if (studied.length) {
    const rows = studied.slice(0, 5).map((c) => {
      const f = c.fields ?? {};
      const bits = [f.dose, f.frequency, f.route].filter((x) => x && !/not stated/i.test(x)).join(', ');
      const dur = f.duration && !/not stated/i.test(f.duration) ? `; ${f.duration}` : '';
      return `${bits}${dur}${f.population ? ` (${f.population.replace(/^./, (m) => m.toLowerCase())})` : ''} ${cite(c.source_ids ?? [])}`;
    });
    out.push({ question: `What doses of ${name} have been studied in humans?`,
      answer: `${rows.map((r) => sentence(r.trim())).join(' ')}${studied.length > 5 ? ` The full table on this page lists all ${studied.length}.` : ''}` });
  }
  return out;
}
