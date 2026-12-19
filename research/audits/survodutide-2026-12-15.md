# Survodutide audit, December 15, 2026

## December 19 · Editorial release check

The owner confirmed that [Adam Mirando](https://www.linkedin.com/in/adam-mirando-41772ba9/), PharmD, reviewed Survodutide revision `2026-12-15.4` in December 2026 and authorized publication. December 19 is the confirmation date. The public byline and review details show the month only. The 2026-09-25 credit belongs to the prior edition. This confirmation covers editorial review only.

The release build preserves the [reviewed guide](https://github.com/fosterwei/research-reference/commit/6875fdf4ae16f0a6acefbd75e3701ec3ed98f4ce). The main content matches after excluding the two review notices and normalizing formatting and style identifiers. The standalone calculator page also matches the reviewed preview. The linked reviewer, credential, month and Article.editor match the signed record. Content validation, registry, drafting and calculator tests, internal links, attribution, workflow and sitemap checks passed. [PR #164](https://github.com/fosterwei/research-reference/pull/164) tracks deployment and verification of the [live guide](https://www.dashnaiv.com/compounds/survodutide).

## Audited preview

The review status below describes the preview before confirmation.

Baseline from [main at 85808f3](https://github.com/fosterwei/research-reference/commit/85808f307db4b2d3118424d6e93d5e5c62296dd5). The automated reports are snapshots of the rendered pages. Their scores measure template signals and do not attest to medical review.

## Part 1: audit

Built from `dist/compounds/survodutide/index.html`.

### Content quality score: 85/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 15 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 20/25 | 24 primary-source links; reviewer named; author named |
| Authoritativeness | 25/25 | publisher set in JSON-LD; /about exists; 17 internal links |
| Trustworthiness | 30/30 | canonical `https://www.dashnaiv.com/compounds/survodutide`; datePublished 2026-11-20; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 75/100 (heuristic)

### Who / how / why

- **Who**: reviewer and author in structured data.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.linkedin.com': 2, 'doi.org': 3, 'europepmc.org': 24}).

### Page facts

| | |
|---|---|
| Title (55) | Survodutide: Phase 3 Trials, Dose, Side Effects, Status |
| Description (159) | Survodutide (BI 456906): the June 2026 phase 3 results with dose and duration, indirect comparisons with tirzepatide and retatrutide, side effects, and status. |
| Robots | index, follow, max-image-preview:large |
| Canonical | https://www.dashnaiv.com/compounds/survodutide |
| H1 / H2 / H3 | ["Survodutide (BI 456906): what the phase 3 trials found, how it compares with tirzepatide and retatrutide, and what 'survodutide peptide' vials are"] / 32 / 8 |
| Words (total / own prose / quoted) | 9602 / 6080 / 0 |
| Readability Flesch, grade, avg sentence: all | 16, 16.8, 23.0 |
| … own prose only | 24, 14.3, 17.5 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `survodutide` | 149× (1.55%); title True, H1 True, first 100 words True |
| Links | 17 internal (1.8/1k words); 29 external {'www.linkedin.com': 2, 'doi.org': 3, 'europepmc.org': 24}; new-tab 27/29 |
| Formatting | {'tables': 15, 'captions': 9, 'quotes_with_cite': 0, 'abbr': 2, 'time': 36, 'details': 41, 'images': 0, 'bold_own': 43} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | ['2026-09-14', '2026-09-24', '2026-09-25', '2026-12-02'] |

### H2 sequence

1. At a glance
2. Survodutide in two minutes
3. What the evidence level means
4. How survodutide works: glucagon plus GLP-1 in one molecule
5. What happened in the human studies?
6. Trial by trial: what survodutide did in people
7. What the evidence shows
8. Doses reported in studies
9. Every survodutide dose in the trials, in one table
10. Survodutide dosing guide: dose and schedule
11. Survodutide dosage calculator
12. Side effects: what the trials recorded, and what is still being measured
13. Who survodutide is discussed for, and the cautions that recur
14. Biomarkers measured in studies
15. Reported interactions
16. Reported timelines
17. What is measured over time, and what is not
18. Escalation schedules used in studies
19. Study durations
20. Routes: once-weekly subcutaneous injection in every trial
21. What people report outside the literature
22. Storage and handling
23. Common mistakes in how survodutide is discussed
24. Survodutide vs tirzepatide, semaglutide, retatrutide and mazdutide
25. Exclusion criteria in studies
26. Other compounds in its class
27. Regulatory status: phase 3 complete in obesity, not yet approved
28. Open questions and limitations
29. Questions people ask
30. Sources
31. Reference card
32. Related records

### Issues found

1. Own prose reads at Flesch 24 (avg sentence 17.5 words). Quotations are verbatim by policy; this measures only the text we wrote.
2. Internal links 1.8 per 1,000 words (guideline 3–5).
3. No image, so no image alt text carrying the keyword (design.md requires none; note only).

## Part 2 · Triage and evidence checks

The [existing page](https://www.dashnaiv.com/compounds/survodutide) has a dated editorial credit. Its evidence and dosing answers fall under multiple headings. The [benchmark guide](https://www.peptidedosingprotocols.com/protocol/survodutide) groups the calculator and schedule early. It leads with phase 2 escalation and April topline results. The biggest opportunity here is to let readers compare the later results with placebo, identify which analysis a headline uses and see which formulation the researchers actually used.

| Finding or suggestion | Decision | Reason | Layer | Owner |
| --- | --- | --- | --- | --- |
| Reduce the long H1 and 32 headings, simplify the prose | accept-record | A reader needs one destination per question and an answer before the methods | Guide and intent map | Drafting |
| Map the high-demand head term and comparison queries to real answers | accept-record | The baseline script resolves 25 of 29, representing only 20% of the measured demand. Check the new links and the text behind them | Intent map | Drafting |
| Correct the claims about weekly dosing and semaglutide | accept-record | The [diabetes trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC10844353/) includes twice-weekly groups and an open-label comparator. Its population and duration matter | Record and comparisons | Drafting |
| Separate trial populations and reconcile efficacy numbers | accept-record | The two 76-week trials have different eligibility. Keep placebo and the analysis together. The [CV outcomes trial](https://pubmed.ncbi.nlm.nih.gov/43003106/) addresses a separate safety question | Results and safety | Drafting |
| Add an image and clarify timing | accept-record | Graph a documented plan with a readable HTML alternative. Identify the trial every time the chart appears | Protocol | Drafting |
| Distinguish packaged study syringes, the diabetes trial vials and online powder | accept-record | A unit converter cannot identify a liquid or give an expiry date. Check each format against its own source | Calculator, dosage, storage | Drafting |
| Improve internal navigation | accept-record | Connect the comparison, standalone calculator, worked example and sources where readers need them | Guide | Drafting |
| Include suppliers or a retail vial regimen | reject-policy | The [SOP](../../docs/content-sop.md) excludes purchasing intent. The [contract](../../docs/content-contract.md) requires matched sources for product instructions | Scope | Lead |
| Credit the previous reviewer on this revision | defer-reviewer | The earlier confirmation covers different content. Collect confirmation specific to this revision before credit or release | Editorial | Human editor |

### Research log

- The [September queue](../queue.json) recorded 4,833 US head clicks in the clickstream metric, 5,697 for the cluster and head KD 17. Those are historical inputs. The source queue stays unchanged.
- On December 15 the [FDA application dataset](https://open.fda.gov/apis/drug/drugsfda/) updated December 14 returned no matching active ingredient or brand for survodutide, survodutide acetate, BI 456906, BI456906 or BI-456906. The semaglutide control returned six applications. The [FDA warning](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/nuscience-peptides-llc-733652-08242026) specifically covers products sold under a research label. This US check does not establish authorization elsewhere.
- The lead verified the current live routes, resolved the original questions and checked the [clinical protocol on study packaging](https://cdn.clinicaltrials.gov/large-docs/77/NCT04667377/Prot_000.pdf#page=40). The research handoff covers the [first obesity trial](https://pubmed.ncbi.nlm.nih.gov/42253238/), [obesity with diabetes](https://pubmed.ncbi.nlm.nih.gov/42820639/), [liver fat](https://www.nature.com/articles/s41591-026-04479-3) and [biopsy findings](https://pubmed.ncbi.nlm.nih.gov/38847460/). The [intent map](../intents/survodutide.json) carries the source and route checks.

## Part 3 · Exit audit and editorial handoff

**Ready for human review.** Survodutide revision `2026-12-15.4` is saved in [13d7414](https://github.com/fosterwei/research-reference/commit/13d7414b7db9ab147f886b1dd585112733967aa0) on `codex/refresh-20261215-survodutide`. Review the [local guide](http://127.0.0.1:43175/compounds/survodutide/), [study figure](http://127.0.0.1:43175/compounds/survodutide/#dosage) and [calculator](http://127.0.0.1:43175/calculators/survodutide/). The PR deployment tracks this branch. The local links require the preview server.

- The same 29 historical queries moved from 25 to 28 mapped answers, covering 20% to 99% of measured demand. The remaining purchase query is out of scope. Eight supplemental questions without measurements are tracked separately. These figures describe the map, not current traffic.
- The rendered guide went from 32 to 15 H2s and 9,602 to 4,266 words by the audit script. Internal links per thousand words rose from 1.8 to 3.5. Own-prose Flesch rose from 24 to 25 and remains below 40. The editor should check the clinical terms and study names for readability.
- The automated quality estimate fell from 85 to 40 and citation readiness from 75 to 60. The heuristic rewards a named reviewer and counts only Europe PMC links for its primary-source metric. The draft has four such links and 38 cited sources overall. The rendered notice reads “This revision is awaiting editorial review.” The script searches for older wording and a different reviewer field. Both reports are preserved for comparison.

### Independent checks and corrections

The research, drafting and audit agents worked in sequence. The writer corrected the injection count for the [biopsy study](https://cdn.clinicaltrials.gov/large-docs/77/NCT04667377/Prot_000.pdf#page=40) and restored the 76-week course used by the cycles index. The audit led to a clearer count of treated participants, a single safety citation, exact source dates and a clearer US approval answer. The chart now identifies one group, gives every week a full accessible label and fits narrow screens. The auditor rechecked the rebuilt revision and cleared it for editorial review.

| Check | Confirmed result |
| --- | --- |
| Clinical context | The two 76-week obesity trials distinguish participants with and without diabetes. The [design paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC11664303/) limits the optional 2–4 week adjustment to the period after reaching 3.6 mg through week 32. Details remain in the protocol record. The separate 16-week diabetes trial includes twice-weekly groups and a semaglutide comparator. |
| Chart and storage | The [MASLD paper](https://www.nature.com/articles/s41591-026-04479-3) distinguishes 218 randomized, 216 treated and 146 receiving active treatment. The study figure, visible week table and linked SVG agree. The supplement and protocol distinguish packaged study supplies from research powder. All eight storage rows have citations. |
| Community | The auditor read the [original account and correction](https://www.reddit.com/r/survodutide/comments/1fk3hrm/comment/njibnfq/?force-legacy-sct=1). [Timestamp metadata](https://arctic-shift.photon-reddit.com/api/comments/ids?ids=njibnfq,nksirs0) confirms October 14 and 22, 2025 UTC. The single warning block stays under dosage. The example, clinical tables, figures and structured data exclude anecdotal values. No qualifying oral, nasal or topical dose was established. |
| Source access | Some direct requests to publisher and Reddit pages encountered browser checks. The audit used original PDFs, supplements, PMC and indexed original text. All 38 reference targets resolve. This is not a claim that every host accepts automated requests. |
| Navigation and display | One H1, both contents menus, 15 H2s, heading order, 11 captioned tables, four visible FAQ answers matching JSON-LD and no duplicate IDs or broken internal jumps. The chart passed at 320 px without JavaScript. The lead checked light and dark layouts at 360, 390 and 1440 px. |
| Calculators | Guide and companion passed at 360, 390 and desktop widths. The blank state, fictional worked example, keyboard return, unit and scale switching, invalid data, capacity, over-vial and reset checks passed. The generic example replaces the old study-to-syringe grid on the companion page. There are no internal links to its retired chart fragment. |
| Build and content | 109 pages built, 80 records validated, registry and drafting tests passed, 174 calculator tests passed, 108 HTML pages link-checked, attribution verified on 34 compound pages. Uniqueness measured 100%. Strict workflow coverage passed for 68 of 68 after separating the eight unmeasured questions. |
| Indexing | Both self-canonicals and robots directives verified. The same 102 sitemap URLs remain. Only the calculator index and two Survodutide routes changed sitemap dates. Cycles, Cagrilintide and Retatrutide HTML and both peer chart images match the baseline byte for byte. |

### Revision identity

SHA-256 values for the saved Git blobs and local build after the last sitemap write

| File | SHA-256 |
| --- | --- |
| `data/compounds/survodutide.json` | `7c82a6f0cadfb0eec41e940e5f853e8d5ec049c8ec1a7f804954cb46f2991aaa` |
| `research/intents/survodutide.json` | `59fe3eafbca11e6ed75cda01f9704ca1b05b41df1bdf0e352ca938452e364c1f` |
| `dist/compounds/survodutide/index.html` | `df5301f3f2bf67d6039efaf1efeb9a3a6533c281d653ffc01c96672b078d8671` |
| `dist/calculators/survodutide/index.html` | `0559a6206a01cb215250813ea1be779252cd882ec69fce22e0f325a2aa4bfd46` |
| `dist/compounds/survodutide/dosage-chart.svg` | `9980248cf4e024ea3e0592165414b020d5837c7dcbe4aa77f7562377d87b076c` |

### Release state

- **Editorial review pending.** The September 25 review belongs to an older revision. The guide has no visible reviewer and no Article editor. No protocol sign-off has been supplied.
- **Merge and release pending.** Obtain confirmation for the exact revision before applying reviewer identity, credential, LinkedIn and date. Recheck HTML and Article metadata together after attribution.
- **Live verification pending.** After authorized release check the canonical, byline, sitemap, calculator and chart on production. The existing public guide stays in place.

## Part 4 · Exit report

Built from `dist/compounds/survodutide/index.html`.

### Content quality score: 40/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 11 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 5/25 | 4 primary-source links; reviewer absent; author named |
| Authoritativeness | 12/25 | publisher set in JSON-LD; /about exists; 16 internal links |
| Trustworthiness | 13/30 | canonical `https://www.dashnaiv.com/compounds/survodutide`; datePublished 2026-11-20; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'pmc.ncbi.nlm.nih.gov': 3, 'www.accessdata.fda.gov': 1, 'www.nejm.org': 1, 'www.fda.gov': 6, 'pmc-oa-opendata.s3.amazonaws.com': 2, 'pubmed.ncbi.nlm.nih.gov': 7, 'www.poison.org': 1, 'clinicaltrials.gov': 2, 'www.law.cornell.edu': 3, 'www.wada-ama.org': 1, 'www.nature.com': 1, 'www.reddit.com': 1, 'cdn.clinicaltrials.gov': 2, 'www.ema.europa.eu': 2, 'dom-pubs.onlinelibrary.wiley.com': 1, 'europepmc.org': 4}).

### Page facts

| | |
|---|---|
| Title (54) | Survodutide Dosage, Weight Loss Results & Side Effects |
| Description (153) | Compare survodutide weight loss and side effects with placebo in two 76-week trials. See the dose chart, liver results, US status and vial safety checks. |
| Robots | index, follow, max-image-preview:large |
| Canonical | https://www.dashnaiv.com/compounds/survodutide |
| H1 / H2 / H3 | ['Survodutide Dosage, Weight Loss Results & Side Effects'] / 15 / 25 |
| Words (total / own prose / quoted) | 4266 / 3173 / 0 |
| Readability Flesch, grade, avg sentence: all | 26, 12.8, 13.1 |
| … own prose only | 25, 13.0, 12.8 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `survodutide` | 59× (1.38%); title True, H1 True, first 100 words True |
| Links | 16 internal (3.8/1k words); 38 external {'pmc.ncbi.nlm.nih.gov': 3, 'www.accessdata.fda.gov': 1, 'www.nejm.org': 1, 'www.fda.gov': 6, 'pmc-oa-opendata.s3.amazonaws.com': 2, 'pubmed.ncbi.nlm.nih.gov': 7, 'www.poison.org': 1, 'clinicaltrials.gov': 2, 'www.law.cornell.edu': 3, 'www.wada-ama.org': 1, 'www.nature.com': 1, 'www.reddit.com': 1, 'cdn.clinicaltrials.gov': 2, 'www.ema.europa.eu': 2, 'dom-pubs.onlinelibrary.wiley.com': 1, 'europepmc.org': 4}; new-tab 38/38 |
| Formatting | {'tables': 11, 'captions': 11, 'quotes_with_cite': 0, 'abbr': 0, 'time': 38, 'details': 2, 'images': 1, 'bold_own': 26} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | [] |

### H2 sequence

1. Quick answer
2. Side effects & safety
3. Approval & product quality
4. Clinical evidence & research gaps
5. Reconstitution calculator
6. Dosage chart & schedule
7. Reconstitution & product formats
8. Storage & handling
9. Who was studied and who was excluded?
10. What survodutide is and how it works
11. Timeline & monitoring
12. Troubleshooting
13. Survodutide vs. tirzepatide, semaglutide and retatrutide
14. Frequently asked questions
15. Sources & updates

### Issues found

1. No named reviewer (JSON-LD `reviewedBy` absent). For a YMYL topic this caps every E-E-A-T factor; it is the launch blocker in Issue #3, not a content edit.
2. Own prose reads at Flesch 25 (avg sentence 12.8 words). Quotations are verbatim by policy; this measures only the text we wrote.
