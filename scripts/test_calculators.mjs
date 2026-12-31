// Runs the calculator scripts exactly as the built pages ship them.
//
//     npm run build && node scripts/test_calculators.mjs
//
// The unit converter and the vial planner shipped for weeks as a heading and a
// paragraph with no calculator at all, and nothing in the build noticed,
// because a page with no form still builds, still validates and still passes a
// link check. This extracts the inline module from each built page, runs it
// against a stub DOM and asserts on what it writes into the output element.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(import.meta.dirname, '..', 'dist');
const read = (slug) => {
  const file = path.join(DIST, 'tools', slug, 'index.html');
  if (!fs.existsSync(file)) throw new Error(`${slug}: page not built`);
  const html = fs.readFileSync(file, 'utf8');
  if (!/<form\b/i.test(html)) throw new Error(`${slug}: built page has no <form>`);
  if (!/<output\b/i.test(html)) throw new Error(`${slug}: built page has no <output>`);
  const m = html.match(/<script type="module">([\s\S]*?)<\/script>/i);
  if (!m) throw new Error(`${slug}: built page has no inline module script`);
  return m[1];
};

function mount(script, values, emptyStart = false, egrifta = false) {
  const fields = {
    'r-reset': {},
    'r-unit-mcg': { checked: true },
    'r-unit-mg': { checked: false },
    'r-capacity': { value: '1' },
  };
  for (const [id, value] of Object.entries(values)) fields[id] = { ...fields[id], value: String(value) };
  const els = Object.fromEntries(Object.entries(fields).map(([id, field]) => [
    id, { ...field, validity: { badInput: false }, addEventListener(event, run) { this[event] = run; } },
  ]));
  for (const id of ['out', 'current-unit', 'message', 'summary', 'volume', 'reading', 'fill',
    'gauge-max', 'concentration', 'count', 'small-draw']) {
    els[`r-${id}`] = { textContent: '', style: {} };
  }
  els['r-out'].hasAttribute = (attribute) => (emptyStart && attribute === 'data-empty-start')
    || (egrifta && attribute === 'data-egrifta');
  els['r-reset'].form = { reset() {
    for (const [id, value] of Object.entries(values)) els[id].value = String(value);
  } };
  els['c-out'] = { textContent: '' };
  els['v-out'] = { textContent: '' };
  globalThis.document = { getElementById: (id) => els[id] ?? null };
  new Function(script)();
  return els;
}

function resultText(els, outId) {
  if (outId !== 'r-out') return els[outId].textContent;
  if (els['r-summary'].hidden) return els['r-message'].textContent;
  return [
    `${els['r-volume'].textContent} = ${els['r-reading'].textContent}`,
    els['r-concentration'].textContent,
    `Whole draws per vial: ${els['r-count'].textContent}`,
    els['r-small-draw'].hidden ? '' : 'Below 1 syringe unit',
  ].join(' · ');
}

function render(slug, values, outId) {
  return resultText(mount(read(slug), values), outId);
}

let pass = 0;
const fails = [];
function check(label, got, want) {
  if (got.includes(want)) { pass++; return; }
  fails.push(`${label}\n     expected to contain: ${want}\n     got:                 ${got}`);
}
function checkBlankCalculator(slug, html) {
  const fields = ['r-mass', 'r-vol', 'r-want'];
  for (const id of fields) {
    const tag = html.match(new RegExp('<input\\b[^>]*\\bid="' + id + '"[^>]*>'))?.[0];
    if (!tag || /\bvalue=/.test(tag)) fails.push(slug + ': expected blank initial ' + id);
    else pass++;
  }
  check(slug + ': worked example is explicitly fictional', html, 'Practice with a fictional vial');
  check(slug + ': calculator resets to the empty state', html, 'data-empty-start');
  return fields;
}

function checkAbsent(label, got, unwanted) {
  if (!got.includes(unwanted)) { pass++; return; }
  fails.push(`${label}\n     unexpected: ${unwanted}\n     got:        ${got}`);
}

const R = 'reconstitution-calculator', C = 'unit-converter', V = 'vial-planner';

// Both Tesamorelin routes should keep kit instructions separate from practice math.
for (const section of ['compounds', 'calculators']) {
  const html = fs.readFileSync(path.join(DIST, section, 'tesamorelin', 'index.html'), 'utf8');
  const script = html.match(/<script type="module">([\s\S]*?)<\/script>/i)?.[1];
  if (!script) { fails.push(section + '/tesamorelin: missing calculator script'); continue; }
  const guarded = /<output\b[^>]*\bdata-egrifta\b/.test(html);
  const els = mount(script, { 'r-mass': '', 'r-vol': '', 'r-want': '', 'r-scale': 100 }, true, guarded);
  els['r-want'].value = '200';
  for (const [mass, liquid] of [[11.6, 1.3], [2, 0.5]]) {
    els['r-mass'].value = String(mass);
    els['r-vol'].value = String(liquid);
    els['r-vol'].input();
    check(section + ': kit redirects to product instructions', resultText(els, 'r-out'), 'For Egrifta');
    checkAbsent(section + ': kit suppresses syringe readings', resultText(els, 'r-out'), 'units on');
    els['r-mass'].value = '4';
    els['r-vol'].value = '1';
    els['r-vol'].input();
    check(section + ': fictional values still calculate', resultText(els, 'r-out'), '0.05 mL = 5 units');
  }
  els['r-reset'].click();
  check(section + ': reset clears result', resultText(els, 'r-out'), 'The conversion will appear here.');
}

// 5 mg in 2 mL is 2500 mcg/mL, so 250 mcg is 0.1 mL.
check('recon: concentration',
  render(R, { 'r-mass': 5, 'r-vol': 2, 'r-want': 250, 'r-scale': 100 }, 'r-out'), '2,500 mcg/mL');
check('recon: U-100 units',
  render(R, { 'r-mass': 5, 'r-vol': 2, 'r-want': 250, 'r-scale': 100 }, 'r-out'), '10 units on a U-100');
// The same volume on a 40-unit scale is 4 units, not 10. Getting this backwards
// is a two-and-a-half-fold error and the page's worked example once said 20.
check('recon: U-40 units',
  render(R, { 'r-mass': 5, 'r-vol': 2, 'r-want': 250, 'r-scale': 40 }, 'r-out'), '4 units on a U-40');
check('recon: whole draws',
  render(R, { 'r-mass': 5, 'r-vol': 2, 'r-want': 250, 'r-scale': 100 }, 'r-out'), 'Whole draws per vial: 20');
check('recon: draw over 1 mL warns',
  render(R, { 'r-mass': 1, 'r-vol': 10, 'r-want': 900, 'r-scale': 100 }, 'r-out'), 'Calculated draw: 9 mL. This exceeds the selected 1 mL syringe capacity.');
const overVial = render(R, { 'r-mass': 1, 'r-vol': 2, 'r-want': 1001, 'r-scale': 100 }, 'r-out');
check('recon: exceeding both limits reports vial mass first', overVial, 'exceeds the total mass in the vial');
checkAbsent('recon: over-vial result has no units', overVial, 'units on');
const overSyringe = render(R, { 'r-mass': 1, 'r-vol': 2, 'r-want': 600, 'r-scale': 40 }, 'r-out');
check('recon: U-40 uses the same mL capacity as U-100', overSyringe, 'Calculated draw: 1.2 mL. This exceeds the selected 1 mL syringe capacity.');
checkAbsent('recon: over-capacity result has no units', overSyringe, 'units on');
check('recon: exactly the whole vial and syringe capacity is allowed',
  render(R, { 'r-mass': 1, 'r-vol': 1, 'r-want': 1000, 'r-scale': 40 }, 'r-out'), '1 mL = 40 units on a U-40');
// 10 mg in 1 mL is 10,000 mcg/mL, so 5 mcg is 0.0005 mL: five hundredths of a
// unit, which no syringe barrel is marked for.
check('recon: sub-graduation warns',
  render(R, { 'r-mass': 10, 'r-vol': 1, 'r-want': 5, 'r-scale': 100 }, 'r-out'), '<0.001 mL = 0.05 units');
check('recon: sub-unit warning',
  render(R, { 'r-mass': 10, 'r-vol': 1, 'r-want': 5, 'r-scale': 100 }, 'r-out'), 'Below 1 syringe unit');
check('recon: empty input guarded',
  render(R, { 'r-mass': '', 'r-vol': 2, 'r-want': 250, 'r-scale': 100 }, 'r-out'), 'Enter a positive');
check('recon: exact 0.3 mL fit survives floating-point arithmetic',
  render(R, { 'r-mass': 1, 'r-vol': 3, 'r-want': 100, 'r-scale': 40, 'r-capacity': 0.3 }, 'r-out'), '0.3 mL = 12 units');
check('recon: above an exact 0.3 mL fit is blocked before rounding',
  render(R, { 'r-mass': 1, 'r-vol': 3, 'r-want': 100.001, 'r-scale': 40, 'r-capacity': 0.3 }, 'r-out'), 'Calculated draw: 0.300003 mL. This exceeds the selected 0.3 mL syringe capacity.');
check('recon: rounded results are marked without marking exact conversions',
  render(R, { 'r-mass': 5, 'r-vol': 2, 'r-want': 333, 'r-scale': 100 }, 'r-out'), '≈ 0.133 mL = 13.32 units');
check('recon: near-capacity display retains volume precision',
  render(R, { 'r-mass': 5, 'r-vol': 2, 'r-want': 749.9, 'r-scale': 40, 'r-capacity': 0.3 }, 'r-out'), '0.29996 mL = ≈ 12 units');

const recon = mount(read(R), { 'r-mass': 5, 'r-vol': 2, 'r-want': 250, 'r-scale': 100 });
recon['r-unit-mg'].checked = true;
recon['r-unit-mg'].input();
recon['r-unit-mg'].change();
check('recon: switching to mg converts the input once', recon['r-want'].value, '0.25');
check('recon: switching units preserves the draw', recon['r-volume'].textContent, '0.1 mL');
recon['r-want'].value = '0.75';
recon['r-want'].input();
check('recon: editing in mg changes the draw', recon['r-volume'].textContent, '0.3 mL');
recon['r-capacity'].value = '0.5';
recon['r-capacity'].change();
check('recon: scale graphic reflects selected capacity', recon['r-fill'].style.width, '60%');
recon['r-unit-mg'].checked = false;
recon['r-unit-mcg'].input();
check('recon: switching back to mcg converts the edited input', recon['r-want'].value, '750');
recon['r-capacity'].value = '0.3';
recon['r-capacity'].change();
check('recon: volume at the capacity fills the graphic', recon['r-fill'].style.width, '100%');
recon['r-want'].value = '751';
recon['r-want'].input();
check('recon: over-capacity updates the warning', resultText(recon, 'r-out'), 'exceeds the selected 0.3 mL syringe capacity');
checkAbsent('recon: over-capacity hides the previous result and scale', resultText(recon, 'r-out'), 'units on');

check('convert: mcg to mg',
  render(C, { 'c-amount': 250, 'c-from': 'mcg', 'c-scale': 100 }, 'c-out'), '0.25 mg');
check('convert: mcg to ng',
  render(C, { 'c-amount': 250, 'c-from': 'mcg', 'c-scale': 100 }, 'c-out'), '250,000 ng');
check('convert: mg to mcg',
  render(C, { 'c-amount': 2.5, 'c-from': 'mg', 'c-scale': 100 }, 'c-out'), '2,500 mcg');
check('convert: mL to U-100 units',
  render(C, { 'c-amount': 0.5, 'c-from': 'ml', 'c-scale': 100 }, 'c-out'), '50 units on a U-100');
check('convert: mL to U-40 units',
  render(C, { 'c-amount': 0.5, 'c-from': 'ml', 'c-scale': 40 }, 'c-out'), '20 units on a U-40');

// 10 mg at 300 mcg is 33.33 draws, which is 33 whole draws and 100 mcg stranded.
check('vial: whole draws rounds down',
  render(V, { 'v-mass': 10, 'v-vol': 2, 'v-want': 300, 'v-freq': 3 }, 'v-out'), 'Whole draws per vial: 33');
check('vial: remainder reported',
  render(V, { 'v-mass': 10, 'v-vol': 2, 'v-want': 300, 'v-freq': 3 }, 'v-out'), 'Left in the vial: 100 mcg');
check('vial: duration',
  render(V, { 'v-mass': 10, 'v-vol': 2, 'v-want': 300, 'v-freq': 3 }, 'v-out'), '11 weeks');
check('vial: works without a volume',
  render(V, { 'v-mass': 5, 'v-vol': 0, 'v-want': 250, 'v-freq': 0 }, 'v-out'), 'Whole draws per vial: 20');
check('vial: empty input guarded',
  render(V, { 'v-mass': '', 'v-vol': 2, 'v-want': 250, 'v-freq': 7 }, 'v-out'), 'Enter a positive');
const impossiblePlan = render(V, { 'v-mass': 1, 'v-vol': 2, 'v-want': 1001, 'v-freq': 7 }, 'v-out');
check('vial: too much mass gives zero whole draws', impossiblePlan, 'Whole draws per vial: 0');
checkAbsent('vial: too much mass has no draw volume', impossiblePlan, 'Each draw:');

// Every per-compound calculator runs the same script, so one broken render or a
// template change that drops the form would take all of them out at once and
// nothing else in the build would notice: a page with no <form> still builds,
// still validates and still enters the sitemap. That is exactly how the unit
// converter and vial planner shipped empty.
const CALC_DIR = path.join(DIST, 'calculators');
if (fs.existsSync(CALC_DIR)) {
  const slugs = fs.readdirSync(CALC_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  if (slugs.length === 0) fails.push('dist/calculators exists but contains no compound pages');
  for (const slug of slugs) {
    const file = path.join(CALC_DIR, slug, 'index.html');
    if (!fs.existsSync(file)) { fails.push(`calculators/${slug}: not built`); continue; }
    const html = fs.readFileSync(file, 'utf8');
    if (!/<form\b/i.test(html)) { fails.push(`calculators/${slug}: no <form>`); continue; }
    if (!/<output\b/i.test(html)) { fails.push(`calculators/${slug}: no <output>`); continue; }
    // The dose table is the only reason this page exists rather than a link to
    // the generic tool, so an empty one means the page should not have shipped.
    const tableRows = (html.match(/<tbody>[\s\S]*?<\/tbody>/i) || [''])[0].match(/<tr>/gi) || [];
    if (tableRows.length === 0) fails.push(`calculators/${slug}: dose table is empty`);
    // Either the page charts absolute doses, or it explains why it cannot.
    // A page with neither has a hole where its main reason to exist should be.
    const hasChart = /reconstitution chart/i.test(html);
    const hasExplainer = /Why there is no units chart/i.test(html);
    if (!hasChart && !hasExplainer) {
      fails.push(`calculators/${slug}: no units chart and no explanation for its absence`);
    }
    if (hasChart && hasExplainer) {
      fails.push(`calculators/${slug}: shows a chart and also says it has none`);
    }
    // A charted page must actually contain computed unit figures, not an empty grid.
    if (hasChart && !/mL diluent/.test(html)) {
      fails.push(`calculators/${slug}: chart has no diluent columns`);
    }
    // The FAQ and the refusal are the blocks that answer the query and keep the
    // page inside the site's scope rule; neither is optional.
    if (!/Questions people ask/i.test(html)) fails.push(`calculators/${slug}: no FAQ`);
    if (!/will not take a body weight/i.test(html)) fails.push(`calculators/${slug}: no refusal statement`);
    const m = html.match(/<script type="module">([\s\S]*?)<\/script>/i);
    if (!m) { fails.push(`calculators/${slug}: no inline module script`); continue; }
    const record = JSON.parse(fs.readFileSync(path.resolve(DIST, '..', 'data', 'compounds', slug + '.json'), 'utf8'));
    const attributed = (record.attributes.study_doses ?? []).some((claim) => claim.calculator_doses?.length);
    if (record.calculator_context || (record.guide_version === 2 && !attributed)) {
      const fields = checkBlankCalculator(slug, html);
      checkAbsent(slug + ': reset cannot reintroduce example values', html, 'Reset example');
      checkAbsent(slug + ': no drug-specific preparation schema', html, '"HowTo"');
        if (slug === 'tesamorelin') {
          const limits = html.split('id="nochart"')[1]?.split('id="studied"')[0] ?? '';
          check(slug + ': WR has a labeled concentration', limits, '8 mg/mL');
          check(slug + ': SV is single use', limits, 'one injection');
          check(slug + ': product-specific instructions', limits, '/compounds/tesamorelin#reconstitution');
          for (const id of ['wr', 'sv']) {
            check(slug + ': direct label for ' + id, limits, record.sources.find(s => s.id === id).url);
          }
          checkAbsent(slug + ': no irrelevant study type', html, 'the rest are animal');
        }
      // The SS-31 table includes fixed amounts and one weight-based case.
      if (slug === 'ss-31') {
        const studyText = html.split('id="studied"')[1]?.split('id="howlong"')[0].replace(/\s+/g, ' ') ?? '';
        check(slug + ': explain weight-based amounts', studyText, 'per kilogram');
        checkAbsent(slug + ': no reference to an absent chart', studyText, 'chart above');
        checkAbsent(slug + ': human evidence only', studyText, 'the rest are animal');
        const cases = studyText.split(record.attributes.weight_normalized_doses[0].plain).length - 1;
        if (cases === 1) pass++;
        else fails.push(slug + ': expected one copy of the weight-based case, found ' + cases);
      }
      checkAbsent(slug + ': no schedule translated to syringe units', html, 'id="schedule"');
      checkAbsent(slug + ': no study-dose units chart', html, 'id="chart"');
      const blank = mount(m[1], { 'r-mass': '', 'r-vol': '', 'r-want': '', 'r-scale': 100 }, true);
      check(slug + ': blank state shows no result', resultText(blank, 'r-out'), 'The conversion will appear here.');
      for (const [i, id] of fields.entries()) blank[id].value = ['4', '1', '200'][i];
      blank['r-want'].input();
      check(slug + ': neutral table reproduces displayed result', resultText(blank, 'r-out'), '0.05 mL = 5 units on a U-100');
      blank['r-reset'].click();
      check(slug + ': reset clears computed result', resultText(blank, 'r-out'), 'The conversion will appear here.');
    }
    const els = mount(m[1], { 'r-mass': 5, 'r-vol': 2, 'r-want': 250, 'r-scale': 100 });
    const result = resultText(els, 'r-out');
    if (!result.startsWith('0.1 mL = 10 units on a U-100')) {
      fails.push(`calculators/${slug}: calculator did not compute (got ${JSON.stringify(result)})`);
    } else { pass++; }
  }
}

// Every companion must be reachable from its compound. Test the guide's stated
// format decision as well as the live widget wherever the guide includes one.
if (fs.existsSync(CALC_DIR)) {
  for (const slug of fs.readdirSync(CALC_DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
    const file = path.join(DIST, 'compounds', slug, 'index.html');
    if (!fs.existsSync(file)) { fails.push(`compounds/${slug}: no compound page for calculator page`); continue; }
    const html = fs.readFileSync(file, 'utf8');
    if (!html.includes(`href="/calculators/${slug}"`)) fails.push(`compounds/${slug}: no link to /calculators/${slug}`);
    const record = JSON.parse(fs.readFileSync(path.resolve(DIST, '..', 'data', 'compounds', slug + '.json'), 'utf8'));
    if (record.guide_version === 2 && !record.guide.some((section) => section.id === 'calculator')) {
      const intent = JSON.parse(fs.readFileSync(path.resolve(DIST, '..', 'research', 'intents', slug + '.json'), 'utf8'));
      if (!intent.suppress?.includes('calculator')) fails.push(slug + ': calculator omission needs a documented format decision');
      if (record.attributes.study_doses?.some((claim) => claim.calculator_doses?.length)) fails.push(slug + ': omitted calculator has attributed injectable masses');
      // A bookmark from the old guide may still point into the product formats section.
      if (/<section\b[^>]*\bid="calculator"/.test(html)) fails.push(slug + ': omitted calculator still has a guide section');
      for (const fragment of ['href="#calculator"', 'id="calculator-example"', 'href="#calculator-example"', 'id="r-out"']) {
        checkAbsent(slug + ': guide omits inapplicable calculator markup', html, fragment);
      }
      continue;
    }
    if (!/<section\b[^>]*\bid="calculator"[^>]*>/.test(html)) { fails.push(`compounds/${slug}: no calculator section`); continue; }
    if (!/id="r-out"/.test(html)) { fails.push(`compounds/${slug}: calculator section has no output element`); continue; }
    const m = html.match(/<script type="module">([\s\S]*?)<\/script>/i);
    if (!m) { fails.push(`compounds/${slug}: calculator present but no module script`); continue; }
    if (record.calculator_context) checkBlankCalculator('compounds/' + slug, html);
    const els = mount(m[1], { 'r-mass': 5, 'r-vol': 2, 'r-want': 250, 'r-scale': 100 });
    if (!resultText(els, 'r-out').startsWith('0.1 mL = 10 units on a U-100')) fails.push(`compounds/${slug}: embedded calculator did not compute`);
    else pass++;
  }
}

const cagrilintide = fs.readFileSync(path.join(CALC_DIR, 'cagrilintide', 'index.html'), 'utf8');
check('cagrilintide: preset product identified', cagrilintide, 'Glemway');
check('cagrilintide: label linked', cagrilintide, '220573');
check('cagrilintide: original liver trial retained in study table', cagrilintide.split('id="studied"')[1] ?? '', 'pmid-42456707');
check('cagrilintide: links to the separate label schedule', cagrilintide, 'href="/compounds/cagrilintide#dosage"');
check('cagrilintide: links to formulation guidance', cagrilintide, 'href="/compounds/cagrilintide#reconstitution"');

// Continue testing chart attribution and both capacity limits on a charted record.
const charted = fs.readFileSync(path.join(CALC_DIR, 'retatrutide', 'index.html'), 'utf8');
const chart = charted.split('id="chart"')[1]?.split('<h2')[0] ?? '';
const twoMgVial = chart.split('</table>')[0];
const chartMasses = [...twoMgVial.matchAll(/<th scope="row">([^<]+)/g)].map(([, mass]) => mass);
const expectedMasses = ['500 mcg', '1 mg', '2 mg', '4 mg', '8 mg', '9 mg', '12 mg'];
if (JSON.stringify(chartMasses) !== JSON.stringify(expectedMasses)) {
  fails.push(`retatrutide: unexpected attributed masses ${JSON.stringify(chartMasses)}`);
} else { pass++; }
check('retatrutide: obesity trial linked', twoMgVial, 'pmid-42135195');
const cells = [...twoMgVial.matchAll(/<td class="num">([^<]*)<\/td>/g)].map(([, value]) => value);
const expectedCells = [
  '25', '50', '75', '50', '100', 'Exceeds 1 mL syringe', '100', 'Exceeds 1 mL syringe', 'Exceeds 1 mL syringe',
  ...Array(12).fill('Exceeds vial mass'),
];
if (JSON.stringify(cells) !== JSON.stringify(expectedCells)) {
  fails.push(`retatrutide: incorrect results for the 2 mg vial, got ${JSON.stringify(cells)}`);
} else { pass++; }

if (fails.length) {
  console.error(`calculator tests: ${pass} passed, ${fails.length} FAILED\n`);
  for (const f of fails) console.error(`  ${f}\n`);
  process.exit(1);
}
console.log(`calculator tests: ${pass} passed`);
