# Thymosin alpha-1 audit, December 17, 2026

## December 19 · Editorial release check

The owner confirmed that [Adam Mirando](https://www.linkedin.com/in/adam-mirando-41772ba9/), PharmD, reviewed Thymosin alpha-1 revision `2026-12-17.3` in December 2026 and authorized publication. December 19 is the confirmation date. The public byline and review details show the month only. The 2026-09-29 credit belongs to the prior edition. This confirmation covers editorial review only.

The release build preserves the [reviewed guide](https://github.com/fosterwei/research-reference/commit/9345ba357f6f973990968ad9aaff4e700b0bf162). The main content matches after excluding the two review notices and normalizing formatting and style identifiers. The standalone calculator page also matches the reviewed preview. The linked reviewer, credential, month and Article.editor match the signed record. Content validation, registry, drafting and calculator tests, internal links, attribution, workflow and sitemap checks passed. [PR #167](https://github.com/fosterwei/research-reference/pull/167) tracks deployment and verification of the [live guide](https://www.dashnaiv.com/compounds/thymosin-alpha-1).

## Audited preview

The review status below describes the preview before confirmation.

Baseline built from [main](https://github.com/fosterwei/research-reference/commit/5af13d4130eebc898415b9028841430c9da9396f).

## Part 1: audit

Built from `dist/compounds/thymosin-alpha-1/index.html`.

### Content quality score: 85/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 8 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 20/25 | 24 primary-source links; reviewer named; author named |
| Authoritativeness | 25/25 | publisher set in JSON-LD; /about exists; 15 internal links |
| Trustworthiness | 30/30 | canonical `https://www.dashnaiv.com/compounds/thymosin-alpha-1`; datePublished 2026-11-20; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 75/100 (heuristic)

### Who / how / why

- **Who**: reviewer and author in structured data.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.linkedin.com': 2, 'europepmc.org': 24}).

### Page facts

| | |
|---|---|
| Title (57) | Thymosin Alpha-1 (Zadaxin): 65 Trials, Dose, Side Effects |
| Description (159) | Thymosin alpha-1 (thymalfasin, Zadaxin): what 65 randomized trials found, the two big negative ones, the licensed dose, side effects, and where it is approved. |
| Robots | index, follow, max-image-preview:large |
| Canonical | https://www.dashnaiv.com/compounds/thymosin-alpha-1 |
| H1 / H2 / H3 | ['Thymosin alpha-1 (thymalfasin, Zadaxin) peptide: what 65 randomized trials found, where it is approved, and what the gray-market vials rest on'] / 30 / 8 |
| Words (total / own prose / quoted) | 8964 / 6102 / 0 |
| Readability Flesch, grade, avg sentence: all | 16, 17.1, 24.7 |
| … own prose only | 25, 14.5, 19.0 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `thymosin alpha 1` | 17× (0.19%); title False, H1 False, first 100 words False |
| Links | 15 internal (1.7/1k words); 26 external {'www.linkedin.com': 2, 'europepmc.org': 24}; new-tab 24/26 |
| Formatting | {'tables': 8, 'captions': 5, 'quotes_with_cite': 0, 'abbr': 0, 'time': 31, 'details': 38, 'images': 0, 'bold_own': 44} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | ['2026-09-14', '2026-09-25', '2026-09-29'] |

### H2 sequence

1. At a glance
2. Thymosin alpha-1 in two minutes
3. What the evidence level means
4. How it works
5. Trial by trial: what thymosin alpha-1 did, and did not do
6. What the evidence shows
7. Doses reported in studies
8. Every thymosin alpha-1 dose in the trials, in one table
9. Thymosin alpha-1 dosing guide: dose and schedule
10. Thymosin alpha-1 dosage calculator
11. Side effects: what randomized trials of 1,100 people recorded
12. Who thymosin alpha-1 is discussed for, and the cautions that recur
13. Biomarkers measured in studies
14. Reported interactions
15. Reported timelines
16. What is measured over time, and what is not
17. Study durations
18. Routes: subcutaneous injection in every trial and on the label
19. What people report outside the literature
20. Storage and handling
21. Common mistakes in how thymosin alpha-1 is discussed
22. Thymosin alpha-1 vs TB-500 (thymosin beta-4), LL-37 and interferon
23. Exclusion criteria in studies
24. Other compounds in its class
25. Regulatory status: approved in 35 countries, not in the United States, and on FDA's category 2 list
26. Open questions and limitations
27. Questions people ask
28. Sources
29. Reference card
30. Related records

### Issues found

1. Own prose reads at Flesch 25 (avg sentence 19.0 words). Quotations are verbatim by policy; this measures only the text we wrote.
2. Internal links 1.7 per 1,000 words (guideline 3–5).
3. No image, so no image alt text carrying the keyword (design.md requires none; note only).

## Part 2: triage and research

| Finding | Decision | Reason | Layer | Owner |
| --- | --- | --- | --- | --- |
| Five high-demand name searches miss a rendered answer | accept-record | Answer the name, peptide class and purpose immediately. Preserve all 26 original queries, classifications where applicable and volumes. The baseline mapped 21 queries but only 21% of measured demand. | Intent map and guide | Writer |
| Long title and dense explanation | accept-record | Answer the practical question first and use compact tables for study outcomes, product distinctions and next steps. Separate effect size from uncertainty. | Guide | Writer |
| US regulatory status and foreign products | accept-record | Check approval, orphan status and the December 15 proposal separately. Identify the country and indication on each applicable product instruction. | Sources and guide | Research and writer |
| Generic preparation, syringe and storage advice | accept-record | Show a working blank calculator with a separate arithmetic example. Source product-specific handling and expiry cell by cell. Provide a decision for unidentified products. | Guide | Writer |
| No image on the previous page | reject-policy | The dose figures rule in docs/content-contract.md requires a documented change in amount for a step chart. The relevant studies change frequency or stop treatment. Show the fixed amount and the timing in accessible text. | Protocol | Lead |
| Anecdotes, alternate formulations and stacking | accept-record | Check each route separately. Show original, dated observations only where the route lacks a verified regimen. Keep community reports out of medical claims, figures, calculators and schema. | Intent, sources and guide | All three roles |
| Sparse internal links | accept-record | Link directly to the relevant tool and comparisons. Use the reader's next question to choose the destination. | Guide | Writer |
| Reviewer credit from September | defer-reviewer | The existing record documents an earlier version. Withhold the public credit and Article.editor until the exact new revision has a confirmed review. | Human review | Editor |

### Source checks on December 17

- The [US queue](../queue.json) places this slug at rank 25 with 2,747 head searches, 3,153 in its original cluster and difficulty 11. The separate phrasing in the [intent map](../intents/thymosin-alpha-1.json) has its own volume. Do not add estimates across sources.
- Checked the [Drugs@FDA data](https://open.fda.gov/apis/drug/drugsfda/) dated December 16. Exact active ingredient and brand searches for thymalfasin, thymosin alpha-1 and spelling variants, acetate, TA1 and Zadaxin returned no matches. The semaglutide positive control returned six records. The [FDA orphan record](https://www.accessdata.fda.gov/scripts/opdlisting/oopd/detailedIndex.cfm?cfgridkey=109597) applies to a specific indication. The [December 15 proposal](https://www.govinfo.gov/content/pkg/FR-2026-12-15/html/2026-25439.htm) addresses inclusion of the free base and acetate on the 503A list. It has not established a final exclusion.
- Checked the [Indonesia BPOM insert](https://registrasiobat.pom.go.id/files/assesment-reports/01776736440.pdf) for the exact vial, indication, contraindications, supplied diluent, expiration and immediate use after mixing. Compared the [Singapore record](https://www.ndf.gov.sg/about-drugs/product-information/sin07483p/) separately. Do not transfer instructions to other formulations.
- The [benchmark](https://www.peptidedosingprotocols.com/protocol/thymosin-alpha-1) makes the calculator and dose schedule easy to find. Its multi-size vial examples cannot establish the handling of a licensed kit. The revised guide should let readers distinguish a product instruction, a trial schedule and a personal account at a glance.
- Before starting, the production guide and calculator both returned HTTP 200. The baseline above and exit check use the local static builds, with the original build preserved for comparison. This refresh covers a single page. The December 15 ARA-290 release and other pending editorial handoffs are separate.

## Part 3: exit audit and editorial handoff

### Independent findings and corrections

The research, drafting and audit roles worked separately on the December 17 branch. The auditor inspected the built pages, dated original sources and the linked calculator. Three revisions cover one slug.

| Check | Finding | Resolution |
| --- | --- | --- |
| Mixed vial | The first draft missed the 24-hour language on page 6 of the [BPOM insert](https://registrasiobat.pom.go.id/files/assesment-reports/01776736440.pdf#page=6). | The guide and calculator distinguish that sentence from immediate single use and disposal on pages 3 and 7. The page gives no refrigerated holding period after preparation. |
| Kit identification | The international manufacturer monograph mentioned in the [FDA proposal](https://www.govinfo.gov/content/pkg/FR-2026-12-15/html/2026-25439.htm) cannot independently identify the Indonesian pack. | Removed the cross-product attribution. Check the supplied diluent against the local insert. The calculator example uses fictional numbers. |
| Treatment duration | The first build attached a product label to a human trial row on the cycles hub. The next build cited [You et al.](https://pubmed.ncbi.nlm.nih.gov/17075991/) but missed the longer combination trial. | The [2018 trial](https://pubmed.ncbi.nlm.nih.gov/30063860/) separates 26 weeks of entecavir alone, 52 weeks of randomized treatment and median follow-up of 38.2 months. Verified the source on [the local cycles page](http://127.0.0.1:43177/cycles/#thymosin-alpha-1). |
| Dose evidence | The [TRACE trial](https://pubmed.ncbi.nlm.nih.gov/35713670/) changed frequency at day 8. The [TESTS correction](https://www.bmj.com/content/389/bmj.r1098) updated the survival analysis. | Kept the fixed Indonesian label card, cited study schedules and separate comparison of outcomes. The per-injection amount stays fixed in TRACE. No week-by-week escalation or separate SVG qualifies. |
| Route and community | Two same-author comments in the [September 10 thread](https://www.reddit.com/r/CIRS/comments/1ncxx31/thymosinalpha_1/) provide oral timing and amount separately. A spray amount in a [different discussion](https://www.reddit.com/r/covidlonghaulers/comments/1l2k4tj/) concerned VIP. | Keep the one attributed oral report in the separate, visible dosage block. Retain the full-thread fallback alongside the individual links. No matching human regimen was verified for nasal or topical use. No anecdotal quantity appears in the clinical lookup, protocol, calculator, metadata or structured data. |
| Reading and references | The surname You was ambiguous, six historical references were orphaned and the definition list was missing. | Clarified the study attribution, removed only unused entries, linked the supporting papers and clarified terminology in a definition list. |

### Rebuilt preview checks

- Original US queries with an answer rose from 21 of 26 to 26 of 26. The share of mapped demand covered rose from 21% to 100%. These figures describe the saved query set. Search traffic and ranking outcomes are unknown.
- The local audit counted 8,964 words before and 4,297 after. Average sentence length in authored prose fell from 19.0 to 11.2 words. The guide has 15 H2s in both contents menus, seven opening jumps and ten captioned tables. The strict formatting check passed. Measured uniqueness was 100%.
- Content and AI citation heuristics changed from 85 to 46 and from 75 to 60. The first score rewards a named reviewer and counts only Europe PMC when reporting primary links. The draft withholds the previous attribution. The new FDA, BPOM and PubMed links remain visible. The tool's notice check also misses the visible pending-review wording. Reading ease of 27 and 2.6 internal links per thousand words still warrant editorial attention.

| Area | Result |
| --- | --- |
| Contract and build | 80 records validated, 44 drafter tests passed, registry current, 109 static pages built, 68 of 68 workflow rows complete. |
| Navigation and mobile | Both routes returned HTTP 200. Chrome at 360, 390 and 1280 px showed one H1 each, no duplicate IDs, broken jumps, page-wide overflow, local asset failures or script errors. The guide links both ways between the calculator and example with keyboard focus. Each of seven storage rows has a citation. |
| Calculator | 174 tests passed. Both forms start blank. The fictional 4 mg / 1 mL example with a 200 mcg draw yields 4 mg/mL, 0.05 mL, 5 on U-100, 2 on U-40 and 20 complete draws. Checked incomplete and invalid inputs, mg/mcg conversion, small-draw and capacity warnings, excess mass and reset. |
| Search and attribution | Both canonicals point to the intended public routes with unchanged indexing. All seven guide and three calculator FAQ entries match visible answers. The guide has Article and BreadcrumbList. The neutral companion has BreadcrumbList and FAQPage, with the example directly under the form. That shared template omits a separate forward jump and the HowTo listed in the generic contract. No shared template changed. Attribution passed on all 34 compounds. The old signature stays out of the byline and Article.editor. |
| Links and sitemap | 3,658 internal links and 859 asset references passed the checker. All 102 sitemap locations and 18 image URLs are preserved. All image paths resolve. Only the guide, calculator, cycles, compound index, About and home have new dates. A byte comparison isolated the sole LL-37 change to its linked TA1 review badge. Its editorial date is unchanged. |
| External evidence | All 37 ledger entries have a use in the record. Direct HTTP probes encountered access restrictions at some regulator, publisher and repository URLs. Checked primary evidence via web results and original documents, including the correction. The link gate checks local paths and outbound markup. It cannot establish that every external host will accept automated requests. |

### Handoff

The independent auditor cleared revision **2026-12-17.3** with no outstanding material findings after verifying both corrections and the rebuilt output. The 2018 trial randomized 690 participants, 351 in the combination arm and 339 in the comparator. The report does not supply the missing dose, route or frequency in its abstract. These fields remain unspecified.

[Audited commit](https://github.com/fosterwei/research-reference/commit/e1a907536b1099efba37dd47439545ee77eed70c) · [Guide](http://127.0.0.1:43177/compounds/thymosin-alpha-1/) · [Dosage](http://127.0.0.1:43177/compounds/thymosin-alpha-1/#dosage) · [Storage](http://127.0.0.1:43177/compounds/thymosin-alpha-1/#storage) · [Calculator](http://127.0.0.1:43177/calculators/thymosin-alpha-1/)

| Artifact | SHA-256 |
| --- | --- |
| `data/compounds/thymosin-alpha-1.json` | `f4e0a487330d7048bc7f30dd3f8fed718ec66d232f3b0739c287f83c700f1345` |
| `research/intents/thymosin-alpha-1.json` | `b3af142af0bc4a2987c0ee93479e0a5beab0c6dcd0b44784968612bd680dafe9` |
| `dist/compounds/thymosin-alpha-1/index.html` | `93c040c4b66657ab713db0f4fb3357af06091d37e058d75eecd64bd35ad8ea05` |
| `dist/calculators/thymosin-alpha-1/index.html` | `c326221548f0599aee256cd3e7fe2b5530213f239c1168dec261acdcc509b4e1` |

- Human editorial review is pending. The September 29, 2026 signature applies only to the historical version. Record the confirmed reviewer's name, credential, LinkedIn URL, review date, confirmation and exact revision before displaying a new byline and matching Article.editor.
- Clinical and protocol sign-offs remain independent and unconfirmed. Merge, production deployment and post-release checks are pending. Track the separate draft PR from branch `codex/refresh-20261217-thymosin-alpha-1`. The live version stays in place.

### Exit report from the rebuilt guide

Built from `dist/compounds/thymosin-alpha-1/index.html`.

### Content quality score: 46/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 10 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 10 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 11 internal links |
| Trustworthiness | 13/30 | canonical `https://www.dashnaiv.com/compounds/thymosin-alpha-1`; datePublished 2026-11-20; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.reddit.com': 3, 'registrasiobat.pom.go.id': 1, 'www.govinfo.gov': 1, 'www.bmj.com': 2, 'www.accessdata.fda.gov': 1, 'www.fda.gov': 3, 'www.poison.org': 1, 'www.law.cornell.edu': 2, 'www.wada-ama.org': 1, 'www.usada.org': 1, 'www.cochrane.org': 1, 'pubmed.ncbi.nlm.nih.gov': 9, 'pmc.ncbi.nlm.nih.gov': 2, 'europepmc.org': 10}).

### Page facts

| | |
|---|---|
| Title (56) | Thymosin Alpha-1 (TA1) Dosage, Benefits and Side Effects |
| Description (154) | Check the Zadaxin dose, mixing and storage instructions for chronic hepatitis B in Indonesia. Compare US FDA status, side effects and human trial results. |
| Robots | index, follow, max-image-preview:large |
| Canonical | https://www.dashnaiv.com/compounds/thymosin-alpha-1 |
| H1 / H2 / H3 | ['Thymosin Alpha-1 (TA1) Dosage, Benefits and Side Effects'] / 15 / 24 |
| Words (total / own prose / quoted) | 4297 / 3272 / 0 |
| Readability Flesch, grade, avg sentence: all | 30, 12.2, 12.3 |
| … own prose only | 27, 12.3, 11.2 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `thymosin alpha 1` | 5× (0.12%); title False, H1 False, first 100 words False |
| Links | 11 internal (2.6/1k words); 38 external {'www.reddit.com': 3, 'registrasiobat.pom.go.id': 1, 'www.govinfo.gov': 1, 'www.bmj.com': 2, 'www.accessdata.fda.gov': 1, 'www.fda.gov': 3, 'www.poison.org': 1, 'www.law.cornell.edu': 2, 'www.wada-ama.org': 1, 'www.usada.org': 1, 'www.cochrane.org': 1, 'pubmed.ncbi.nlm.nih.gov': 9, 'pmc.ncbi.nlm.nih.gov': 2, 'europepmc.org': 10}; new-tab 38/38 |
| Formatting | {'tables': 10, 'captions': 10, 'quotes_with_cite': 0, 'abbr': 0, 'time': 38, 'details': 2, 'images': 0, 'bold_own': 17} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | [] |

### H2 sequence

1. What is thymosin alpha-1?
2. Side effects and safety
3. FDA status, access and product quality
4. Benefits in people and research gaps
5. Reconstitution calculator
6. Dosage chart and schedule
7. Reconstitution and product formats
8. Storage and shelf life
9. Who should avoid thymosin alpha-1?
10. How TA1 affects immune cells
11. Half-life, timeline and monitoring
12. Missed doses and vial problems
13. TA1 vs thymosin beta-4 and TB-500
14. Frequently asked questions
15. Sources and updates

### Issues found

1. No named reviewer (JSON-LD `reviewedBy` absent). For a YMYL topic this caps every E-E-A-T factor; it is the launch blocker in Issue #3, not a content edit.
2. Own prose reads at Flesch 27 (avg sentence 11.2 words). Quotations are verbatim by policy; this measures only the text we wrote.
3. Internal links 2.6 per 1,000 words (guideline 3–5).
4. No image, so no image alt text carrying the keyword (design.md requires none; note only).
