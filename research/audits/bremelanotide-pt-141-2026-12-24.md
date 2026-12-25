# Bremelanotide (PT-141) audit, December 24, 2026

**Editorial review confirmed for `2026-12-24.2`** · [PR #174](https://github.com/fosterwei/research-reference/pull/174)

On December 25 the owner confirmed that [Adam Mirando](https://www.linkedin.com/in/adam-mirando-41772ba9/), PharmD, reviewed this revision in December 2026 and authorized publication. The public credit shows the review month only. The six pen steps still await separate pharmacist sign-off.

The release build preserved the audited guide text. The guide and standalone calculator both start with blank inputs and pass the example and reset checks on mobile and desktop. Validation, internal links, sitemap dates, 34 attribution checks, 44 unit tests and 291 calculator checks passed. See PR #174 for deployment and live verification. The preview notes below describe the earlier review stages.

[Local guide](http://127.0.0.1:4334/compounds/bremelanotide-pt-141/) · [Safety](http://127.0.0.1:4334/compounds/bremelanotide-pt-141/#safety) · [FDA and quality](http://127.0.0.1:4334/compounds/bremelanotide-pt-141/#approval) · [Human studies](http://127.0.0.1:4334/compounds/bremelanotide-pt-141/#clinical-evidence) · [Calculator example](http://127.0.0.1:4334/compounds/bremelanotide-pt-141/#calculator-example) · [Dosage chart](http://127.0.0.1:4334/compounds/bremelanotide-pt-141/#dosage) · [Community reports](http://127.0.0.1:4334/compounds/bremelanotide-pt-141/#community-reported-dosage) · [Storage](http://127.0.0.1:4334/compounds/bremelanotide-pt-141/#storage) · [Comparisons](http://127.0.0.1:4334/compounds/bremelanotide-pt-141/#comparisons)

| Stage | Guide revision | Commit | Vercel |
|---|---|---|---|
| First audit | `2026-12-24.1` | [`472db545f3`](https://github.com/fosterwei/research-reference/commit/472db545f3411e20361db4d4888e9fca49aad4b6) | [Open preview](https://research-reference-7u3z4wtq2-samyings-8318.vercel.app/compounds/bremelanotide-pt-141) |
| Corrected draft | `2026-12-24.2` | [`6537daa96d`](https://github.com/fosterwei/research-reference/commit/6537daa96d601a1a49a2a51da3d4a177187cca85) | [Open preview](https://research-reference-thbs0zgsd-samyings-8318.vercel.app/compounds/bremelanotide-pt-141) |

Use the corrected draft for review. Vercel preview protection requires sign-in. The audit used the ordinary Astro production build with `SITE_URL=https://www.dashnaiv.com` on the dedicated branch `codex/refresh-20261224-bremelanotide-pt-141` from `00c110e742ba0735a670ecf47e1d3fe20fd07c03`. The handoff adds only documentation.

| SHA-256 | First audit | Corrected draft |
|---|---|---|
| `data/compounds/bremelanotide-pt-141.json` | `e9497b91c263ecc2e9fdb8654a6d340f1cb993d9367dbf68fc26283ec66d352e` | `60ce02ee2830ce6e37913becc4ee0d3eb8579a706e3a2f60f689c245271b6ff4` |
| `research/intents/bremelanotide-pt-141.json` | `443c619cdd9ebb0ebd50ba96044d44d5591300f49de7ccdb790f0a54d87eb565` | `b1b0f26a550ce2070e0fe7738382ea7fdad36295943a8a5322642f19270ee8cc` |
| `dist/compounds/bremelanotide-pt-141/index.html` | `ae8b764e70317905ae694cde364b9a99ebba90f6558da01904b9da8aeb17f404` | `cd709ad8f458dc24676f380efdbd4f3e4fa5bd18b5f2fc989ee705523c7a6ef6` |
| `dist/sitemap.xml` | `03f982259932fc9387da590ea545974a29216fccb224e55c87072fdc81492534` | `03f982259932fc9387da590ea545974a29216fccb224e55c87072fdc81492534` |
| `research/lastmod.json` | `cf6ac56e695090a57b42f0828ae39a0e0f47271f775edef08238f5402b5abbfa` | `c096765eff746cd0a60bb0e5bb24e57619e1929b49826bf62309eedb288a2acd` |

### Selection and reader questions

The [original U.S. queue](../queue.json) deferred bremelanotide because the prescription medicine already had strong coverage. It reports no keyword volumes for this entry. The unapproved-use batch through FOXO4-DRI has shipped. [Sermorelin #172](https://github.com/fosterwei/research-reference/pull/172) and [SS-31 #173](https://github.com/fosterwei/research-reference/pull/173) were awaiting human review when this run began. Their handoffs stay on their own branches.

The December 24 check of [Drugs@FDA](https://api.fda.gov/drug/drugsfda.json?search=products.active_ingredients.name:bremelanotide) returned one product in the December 22 dataset. NDA 210557 product 001 is prescription Vyleesi, a subcutaneous solution in an autoinjector. The [October prescribing information](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210557s005lbl.pdf) defines the indication, dose limits and trial outcomes. The [device instructions](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1d0c1b5-2f39-4bad-a6a4-0066e3ad5dcf) apply to that pen. The product search also returned prescription products for the remaining semaglutide, tesamorelin and tirzepatide guides. Check the precise product again when choosing each page.

The [live November page](https://www.dashnaiv.com/compounds/bremelanotide-pt-141) organizes 27 references by research topic. The [protocol benchmark](https://www.peptidedosingprotocols.com/protocol/bremelanotide-pt-141) puts a calculator near the top. [MedlinePlus](https://medlineplus.gov/druginfo/meds/a619054.html) addresses everyday questions about precautions, injection and storage. The new [intent map](../intents/bremelanotide-pt-141.json) separates questions about the prescription pen, early studies and PT-141 powder. A reader can check eligibility, blood pressure risks and which outcomes changed before reaching any arithmetic.

## Part 1: audit

Built from `dist/compounds/bremelanotide-pt-141/index.html`; live URL `https://research-reference-7u3z4wtq2-samyings-8318.vercel.app/compounds/bremelanotide-pt-141` (body not fetched: preview deployments redirect unauthenticated requests).

### Content quality score: 46/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 13 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 19 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 10 internal links |
| Trustworthiness | 13/30 | canonical `https://www.dashnaiv.com/compounds/bremelanotide-pt-141`; datePublished 2026-09-14; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.accessdata.fda.gov': 2, 'dailymed.nlm.nih.gov': 3, 'pmc.ncbi.nlm.nih.gov': 3, 'www.poison.org': 1, 'www.fda.gov': 5, 'pubmed.ncbi.nlm.nih.gov': 6, 'www.reddit.com': 2, 'clinicaltrials.gov': 2, 'europepmc.org': 19}).

### Page facts

| | |
|---|---|
| Title (52) | PT-141 (Bremelanotide) Dosage, Timing & Side Effects |
| Description (144) | Check Vyleesi dosing limits, PT-141 side effects and trial results versus placebo. See what the pen label says about timing, mixing and storage. |
| Robots | noindex, follow |
| Canonical | https://www.dashnaiv.com/compounds/bremelanotide-pt-141 |
| H1 / H2 / H3 | ['PT-141 (Bremelanotide) Dosage, Timing & Side Effects'] / 15 / 24 |
| Words (total / own prose / quoted) | 5068 / 3531 / 0 |
| Readability Flesch, grade, avg sentence: all | 29, 12.1, 11.6 |
| … own prose only | 26, 12.4, 11.1 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `bremelanotide pt 141` | 0× (0.00%); title False, H1 False, first 100 words False |
| Links | 10 internal (2.0/1k words); 43 external {'www.accessdata.fda.gov': 2, 'dailymed.nlm.nih.gov': 3, 'pmc.ncbi.nlm.nih.gov': 3, 'www.poison.org': 1, 'www.fda.gov': 5, 'pubmed.ncbi.nlm.nih.gov': 6, 'www.reddit.com': 2, 'clinicaltrials.gov': 2, 'europepmc.org': 19}; new-tab 43/43 |
| Formatting | {'tables': 13, 'captions': 13, 'quotes_with_cite': 0, 'abbr': 1, 'time': 45, 'details': 2, 'images': 0, 'bold_own': 21} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | [] |

### H2 sequence

1. Quick Answer
2. Side Effects & Safety
3. Approval & Product Quality
4. Clinical Evidence & Research Gaps
5. Reconstitution Calculator
6. Dosage Chart & Schedule
7. Reconstitution & Product Formats
8. Storage & Handling
9. Indications & Who Should Avoid It
10. What It Is & How It Works
11. Timeline & Monitoring
12. Troubleshooting
13. Comparisons & Related Reading
14. Frequently Asked Questions
15. Sources & Updates

### Issues found

1. No named reviewer (JSON-LD `reviewedBy` absent). For a YMYL topic this caps every E-E-A-T factor; it is the launch blocker in Issue #3, not a content edit.
2. Own prose reads at Flesch 26 (avg sentence 11.1 words). Quotations are verbatim by policy; this measures only the text we wrote.
3. Internal links 2.0 per 1,000 words (guideline 3–5).
4. No image, so no image alt text carrying the keyword (design.md requires none; note only).

## Part 2: triage

The research, writing and audit roles worked separately. The first commit passed record validation, registry, links, sitemap dates, calculator and attribution checks. The workflow gate correctly flagged the missing audit and exit for this new guide. Vercel reported a successful preview. Its unauthenticated response redirected to sign-in with a noindex header. The comparisons below use the exact local builds.

| Finding | Decision | Action and evidence |
|---|---|---|
| 1. No named reviewer | `defer-reviewer` | A human editor must verify this exact revision. The guide states review is pending. The scoring script checks for `reviewedBy` and older notice wording. The contract uses a confirmed `Article.editor` and linked byline. Both are absent as required. Pharmacist review is separate. |
| 2. Dense language | `accept-record` | Shorten explanations and identify what the trial scores mean. Preserve the exact eligibility terms, units and named medicines. |
| 3. Internal links | `accept-record` | Link to related guides and evidence definitions where they answer a follow-up question. Avoid unrelated links to meet a density target. |
| 4. No standalone image | `reject-policy` | The [dose figure rule](../../docs/content-contract.md#dose-figures-and-chart-images) specifies a cited single-value card for one labeled dose. The phase 2 groups were separate arms. A step graph would imply a dose change. |
| Narrow-screen heading | `accept-record` | The first title forced the page 61 px beyond a 320 px window, 21 px beyond 360 and 6 px beyond 375. Use the shorter PT-141 title and keep bremelanotide and Vyleesi in the opening answer and metadata. |
| Approved regimen and autoinjector steps | `accept-record` | Match the device steps to structured regulatory sources, add the separate pending pharmacist marker and distinguish the prescribing information from patient instructions and trial limits. |
| Denominators | `accept-record` | Show the exact arm sizes for desire, distress and satisfying events from FDA Tables 2–4. Keep the randomized, safety and efficacy totals distinct. |
| Anecdote precision | `accept-record` | Identify the vial figure as the author’s calculation. The original post cannot verify the delivered dose. |
| Phase 2b schedule | `accept-record` | Clarify the two supervised doses before the 12 weeks at home in the [study design](https://pmc.ncbi.nlm.nih.gov/articles/PMC5384512/). Keep each group separate. |
| Eligibility and study limits | `accept-record` | Explain why decreased arousal symptoms could coexist with HSDD in [RECONNECT](https://pmc.ncbi.nlm.nih.gov/articles/PMC6819021/). Attribute the four-week trial limit to the paper and the monthly summary to the FDA. |

### Rebuilt preview checks

| Area | Result |
|---|---|
| Reader path | One H1, 15 H2s, 13 captioned tables and matching desktop and mobile contents. The first seven jumps go to safety, approval, human evidence, calculator, dosage, formats and storage. |
| Rendering | Chrome at 360, 390 and 1366 px, plus 375 px with scripting disabled. Layout also checked at 320, 412 and 768 px. No page overflow, broken fragments or missing local assets. Keyboard navigation and reading progress worked. The labeled dose card, lookup, comparison and example remain visible without scripts. |
| Claims | 148 inline citation links match their numbered entries. Every storage row has a citation. Two dated community accounts appear separately after the label and research. No community sources entered the clinical figure, calculator, Quick Answer or structured data. |
| Calculator | The embedded calculator starts and resets blank. Verified the fictional example against the interactive result, unit switching, both syringe scales and capacity handling. No separate compound calculator route is linked on this unsigned preview. |
| Sources | The team checked both prescribing information PDFs, the device instructions, trial reports and community posts. Some automated requests returned site challenges, including FDA and PubMed. Verified affected primary claims through the original PDFs, web views and full texts. The older uncited evidence ledger did not receive a full external link audit. |
| Quality | `bremelanotide-pt-141: 28/28 queries addressed ({'covered': 26, 'faq': 2})` · 94.4% measured uniqueness. 110 pages · 3611 internal links · 3499 outbound links · 875 asset refs |
| Attribution | Pending message visible. No current human byline or Article editor. The canonical points to the production path. The page retains `noindex, follow` and is absent from the sitemap. Recheck calculator eligibility, sitemap dates and reviewer attribution after sign-off. |
| Release | The production build produced 111 pages. Record validation passed for 80 records, the registry matched, 44 unit tests and 277 calculator tests passed, 34 compound attributions were checked and 104 sitemap dates matched. Only the home and About pages needed new manifest dates for site totals. With the handoff in place, the strict workflow check passed for all 69 pages. No reviewer confirmation, clinical approval, merge or production change. |

## Part 3: exit audit

Built from `dist/compounds/bremelanotide-pt-141/index.html`; live URL `https://research-reference-thbs0zgsd-samyings-8318.vercel.app/compounds/bremelanotide-pt-141` (body not fetched: preview deployments redirect unauthenticated requests).

### Content quality score: 46/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 13 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 19 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 14 internal links |
| Trustworthiness | 13/30 | canonical `https://www.dashnaiv.com/compounds/bremelanotide-pt-141`; datePublished 2026-09-14; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.accessdata.fda.gov': 2, 'dailymed.nlm.nih.gov': 3, 'pmc.ncbi.nlm.nih.gov': 3, 'www.poison.org': 1, 'www.fda.gov': 5, 'pubmed.ncbi.nlm.nih.gov': 6, 'www.reddit.com': 2, 'clinicaltrials.gov': 2, 'europepmc.org': 19}).

### Page facts

| | |
|---|---|
| Title (56) | PT-141 Dosage, Timing & Side Effects | Dashnaiv Peptides |
| Description (145) | Check PT-141 (bremelanotide) dosing limits, Vyleesi pen timing and side effects. Compare trial results with placebo and see how to store the pen. |
| Robots | noindex, follow |
| Canonical | https://www.dashnaiv.com/compounds/bremelanotide-pt-141 |
| H1 / H2 / H3 | ['PT-141 Dosage, Timing & Side Effects'] / 15 / 24 |
| Words (total / own prose / quoted) | 5385 / 3732 / 0 |
| Readability Flesch, grade, avg sentence: all | 33, 11.6, 11.6 |
| … own prose only | 29, 11.9, 11.0 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `bremelanotide pt 141` | 0× (0.00%); title False, H1 False, first 100 words False |
| Links | 14 internal (2.6/1k words); 43 external {'www.accessdata.fda.gov': 2, 'dailymed.nlm.nih.gov': 3, 'pmc.ncbi.nlm.nih.gov': 3, 'www.poison.org': 1, 'www.fda.gov': 5, 'pubmed.ncbi.nlm.nih.gov': 6, 'www.reddit.com': 2, 'clinicaltrials.gov': 2, 'europepmc.org': 19}; new-tab 43/43 |
| Formatting | {'tables': 13, 'captions': 13, 'quotes_with_cite': 0, 'abbr': 1, 'time': 45, 'details': 2, 'images': 0, 'bold_own': 22} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | [] |

### H2 sequence

1. Quick Answer
2. Side Effects & Safety
3. Approval & Product Quality
4. Clinical Evidence & Research Gaps
5. Reconstitution Calculator
6. Dosage Chart & Schedule
7. Reconstitution & Product Formats
8. Storage & Handling
9. Indications & Who Should Avoid It
10. What It Is & How It Works
11. Timeline & Monitoring
12. Troubleshooting
13. Comparisons & Related Reading
14. Frequently Asked Questions
15. Sources & Updates

### Issues found

1. No named reviewer (JSON-LD `reviewedBy` absent). For a YMYL topic this caps every E-E-A-T factor; it is the launch blocker in Issue #3, not a content edit.
2. Own prose reads at Flesch 29 (avg sentence 11.0 words). Quotations are verbatim by policy; this measures only the text we wrote.
3. Internal links 2.6 per 1,000 words (guideline 3–5).
4. No image, so no image alt text carrying the keyword (design.md requires none; note only).

### Comparison

The independent auditor rechecked the amended guide at `6537daa`. The heading fits a 320 px screen. Each of the six device steps now has a practical record and a visible citation. The outcome table gives the sample sizes behind each value. The page keeps the prescription instructions, earlier study schedules and personal accounts separate.

The script still gives 46/100 for content quality and 60/100 for AI citation readiness. It does not score most of the fixes above. Flesch reading ease for our prose rose from 26 to 29. The text remains technical. Internal destinations rose from 10 to 14 in the audit, from 2.0 to 2.6 per 1,000 words. The formatting script excludes fragments and reports 1.5. Both fall short of the 3–5 guideline. Further links should answer a real follow-up question. All 28 mapped questions are covered. No measured search volumes were available for this deferred entry, so the tool’s weighted percentage cannot estimate actual demand.

The editor should check the clinical comparisons, different trial populations, medication interactions and the distinction between a sealed pen and unverified materials. The device walkthrough also awaits separate pharmacist confirmation. No live changes have been made.
