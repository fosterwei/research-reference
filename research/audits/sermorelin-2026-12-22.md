# Sermorelin audit, December 22, 2026

**Editorial review confirmed for `2026-12-22.2`** · [PR #172](https://github.com/fosterwei/research-reference/pull/172)

On December 25 the owner confirmed that [Adam Mirando](https://www.linkedin.com/in/adam-mirando-41772ba9/), PharmD, reviewed Sermorelin revision `2026-12-22.2` in December 2026 and authorized publication. The public byline shows the review month only. The reviewed guide text is unchanged. The publication check flagged a legacy ChEMBL placeholder with no citation in the regulatory metadata. The field now uses the reviewed approval section’s withdrawal wording and the [FDA notice](https://www.govinfo.gov/content/pkg/FR-2013-03-04/html/2013-04827.htm) already cited there. See PR #172 for the deployment and live checks. The preview notes below describe the earlier review stages.

[Local guide](http://127.0.0.1:4332/compounds/sermorelin/) · [Safety](http://127.0.0.1:4332/compounds/sermorelin/#safety) · [FDA and quality](http://127.0.0.1:4332/compounds/sermorelin/#approval) · [Human studies](http://127.0.0.1:4332/compounds/sermorelin/#clinical-evidence) · [Calculator example](http://127.0.0.1:4332/compounds/sermorelin/#calculator-example) · [Study doses](http://127.0.0.1:4332/compounds/sermorelin/#dosage) · [Community account](http://127.0.0.1:4332/compounds/sermorelin/#community-reported-doses) · [Storage](http://127.0.0.1:4332/compounds/sermorelin/#storage) · [Comparisons](http://127.0.0.1:4332/compounds/sermorelin/#comparisons)

| Stage | Guide revision | Commit | Vercel |
|---|---|---|---|
| First audit | `2026-12-22.1` | [`abfcadec40`](https://github.com/fosterwei/research-reference/commit/abfcadec40cb3bbba1e446a835c000c6e0f6b485) | [Open preview](https://research-reference-gwff6nmv6-samyings-8318.vercel.app/compounds/sermorelin) |
| Corrected draft | `2026-12-22.2` | [`b34932cd89`](https://github.com/fosterwei/research-reference/commit/b34932cd89bb88932841aa2cc9cd30608660cfcf) | [Open preview](https://research-reference-8yy3xku2r-samyings-8318.vercel.app/compounds/sermorelin) |

Use the corrected draft for review. Vercel preview protection requires sign-in. The audit used the ordinary Astro production build with `SITE_URL=https://www.dashnaiv.com` on the dedicated branch `codex/refresh-20261222-sermorelin` from `00c110e742ba0735a670ecf47e1d3fe20fd07c03`. The handoff adds only documentation.

| SHA-256 | First audit | Corrected draft |
|---|---|---|
| `data/compounds/sermorelin.json` | `76d9a9fb28cba52520ba764fdf094bc64b17bd7567fe94cb34298eebe5889d5f` | `56010e25b92aba903ddc50228abe398d4f2c568e17395cef861bd4b42c82c31a` |
| `research/intents/sermorelin.json` | `010b1198de330f4459797d369c518d4443fdfccc8f41823de2ee90a9c66ada2e` | `87d96979ffdb9ae8e6502914a5b746c102918d72b3364b37d0fa4d72cceb96d3` |
| `dist/compounds/sermorelin/index.html` | `8fc528f4d25d420ac9bd0e43ad855aa0ad20aeca74de9b132b3437033e447e53` | `7a55ad7672e515df00d7379f7b228aeb8eb9d3d85c521d665d66e4811cae48f8` |
| `dist/sitemap.xml` | `8873425a100d4fca19a516f66d2b54a52e292a9039c10b41ac327e333201f83f` | `8873425a100d4fca19a516f66d2b54a52e292a9039c10b41ac327e333201f83f` |
| `research/lastmod.json` | `9b70997ce6cdffaaa13d43c69124160e8af039ed496d5d7e30bc41cb6c781686` | `9b70997ce6cdffaaa13d43c69124160e8af039ed496d5d7e30bc41cb6c781686` |

### Why this guide was next

The December 2 plan groups historical U.S. approvals with actively marketed products. The [FDA decision](https://www.govinfo.gov/content/pkg/FR-2013-03-04/html/2013-04827.htm) records the withdrawal of both Geref approvals effective June 18, 2009. FDA later found that safety and effectiveness were not the reasons for withdrawal. Neither indication covered adult wellness.

The lead checked the [Drugs@FDA data files](https://www.fda.gov/drugs/drug-approvals-and-databases/drugsfda-data-files) posted December 21. The join of Products and MarketingStatus on application and product number returned three sermorelin presentations among 52,184 products. All three had status 3, discontinued. The archive SHA-256 was `74650efed70c2a7a99d2cd0e7fb8f5e0efa0cd66dc4d49a077ec56751850da28`.

| Application | Product numbers | Historical U.S. use |
|---|---|---|
| 019863 | 001 | Geref diagnostic test of pituitary growth hormone release |
| 020443 | 001 and 002 | Geref for children with growth failure due to idiopathic growth hormone deficiency |

The five other candidates have U.S. prescription entries for specific products. Examples are Forzinity (215244), Vyleesi (210557), Wegovy (215256), Egrifta (022505) and Zepbound (217806). Their approvals are indication-specific.

The original [search queue](../queue.json) deferred this compound. The [Sermorelin and tesamorelin intent research](../intents/sermorelin-vs-tesamorelin.json) records U.S. clickstream estimates of 2,238 for benefits, 2,187 for dosage, 966 for side effects, 101 for FDA approval and 50 for half-life. These are archived measurements. The [new intent record](../intents/sermorelin.json) separates standalone questions from comparison searches.

### Evidence checks

- The lead read the [1991 FDA supplement](https://www.accessdata.fda.gov/drugsatfda_docs/nda/pre96/019863_S001_GEREF.pdf#page=4) on pages 4 and 6 and the [Irish Geref 50 product information](https://assets.hpra.ie/products/Human/16600/LicenseSPC_PA0285-006-001_13072006155719.pdf) in sections 6.3–6.6. Both concern historical diagnostic powder. Neither establishes a shelf life for a current pharmacy's mixed vial.
- The [older adult trial](https://faculty.washington.edu/vitiello/Recent%20Publications/GHRH%20and%20Cognition%20in%20Aging.pdf#page=2) describes an adjustment conditional on a blood test after two weeks. The endpoint was six months, with no exact final study week. The group of six on the higher amount includes matched placebo adjustments. The [crossover trial](https://pubmed.ncbi.nlm.nih.gov/1379256/) used two separate periods in randomized order. A rising week-by-week graphic would misrepresent both studies.
- The lead and researcher checked the [troche comment](https://www.reddit.com/r/PeptideDiscussion/comments/1op4zny/comment/nnba0iu/) against the November 5, 2025 entry on the [indexed thread](https://www.reddit.com/r/PeptideDiscussion/comments/1op4zny). The unit refers to a reported product amount. The commenter did not specify daily frequency, co-use or measured absorption. The original poster's other prescription cannot be assigned to the commenter.

## Part 1: audit

Built from `dist/compounds/sermorelin/index.html`; live URL `https://research-reference-gwff6nmv6-samyings-8318.vercel.app/compounds/sermorelin` (body not fetched: preview deployments redirect unauthenticated requests).

### Content quality score: 46/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 11 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 29 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 18 internal links |
| Trustworthiness | 13/30 | canonical `https://www.dashnaiv.com/compounds/sermorelin`; datePublished 2026-09-14; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.govinfo.gov': 1, 'www.fda.gov': 5, 'faculty.washington.edu': 1, 'pubmed.ncbi.nlm.nih.gov': 6, 'assets.hpra.ie': 1, 'www.lakehillsrx.com': 1, 'pmc.ncbi.nlm.nih.gov': 2, 'www.accessdata.fda.gov': 2, 'mintmed.com': 1, 'ivim.zendesk.com': 1, 'www.reddit.com': 1, 'clinicaltrials.gov': 2, 'www.poison.org': 1, 'www.law.cornell.edu': 3, 'www.wada-ama.org': 1, 'dailymed.nlm.nih.gov': 1, 'doi.org': 1, 'europepmc.org': 29}).

### Page facts

| | |
|---|---|
| Title (50) | Sermorelin Benefits, Dosage Studies & Side Effects |
| Description (142) | See what sermorelin trials found about weight, sleep and growth hormone. Compare study doses, side effects, FDA status and storage by product. |
| Robots | noindex, follow |
| Canonical | https://www.dashnaiv.com/compounds/sermorelin |
| H1 / H2 / H3 | ['Sermorelin Benefits, Dosage Studies & Side Effects'] / 15 / 27 |
| Words (total / own prose / quoted) | 5142 / 4002 / 0 |
| Readability Flesch, grade, avg sentence: all | 29, 12.5, 13.2 |
| … own prose only | 23, 13.4, 13.5 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `sermorelin side effects` | 0× (0.00%); title False, H1 False, first 100 words False |
| Links | 18 internal (3.5/1k words); 60 external {'www.govinfo.gov': 1, 'www.fda.gov': 5, 'faculty.washington.edu': 1, 'pubmed.ncbi.nlm.nih.gov': 6, 'assets.hpra.ie': 1, 'www.lakehillsrx.com': 1, 'pmc.ncbi.nlm.nih.gov': 2, 'www.accessdata.fda.gov': 2, 'mintmed.com': 1, 'ivim.zendesk.com': 1, 'www.reddit.com': 1, 'clinicaltrials.gov': 2, 'www.poison.org': 1, 'www.law.cornell.edu': 3, 'www.wada-ama.org': 1, 'dailymed.nlm.nih.gov': 1, 'doi.org': 1, 'europepmc.org': 29}; new-tab 60/60 |
| Formatting | {'tables': 11, 'captions': 11, 'quotes_with_cite': 0, 'abbr': 0, 'time': 60, 'details': 2, 'images': 0, 'bold_own': 1} |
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
2. Own prose reads at Flesch 23 (avg sentence 13.5 words). Quotations are verbatim by policy; this measures only the text we wrote.
3. No image, so no image alt text carrying the keyword (design.md requires none; note only).

## Part 2: triage

| Finding | Label | Decision and verification | Owner |
|---|---|---|---|
| 1. No reviewer | defer-reviewer | No editor has confirmed this revision. Keep the visible pending notice and omit the byline and Article.editor. The heuristic checks for reviewedBy and an older form of the notice. The [current rule](../../docs/content-contract.md#editorial-review-and-the-compound-byline) and the rendered attribution test control the actual credit. | Editor and owner |
| 2. Dense prose and mobile title | accept-record | Shorten the title, use direct language for reactions and withdrawals, and define the COA checks separately. Review the resulting three-line phone title and both evidence tables. Long chemical names and source titles still affect readability. | Writer |
| 3. No standalone image | reject-policy | The [dose figure rule](../../docs/content-contract.md#dose-figures-and-chart-images) calls for cited bars with an HTML lookup for comparable amounts without a qualifying trial timeline. The two bars use the same unit and frequency and remain visible without scripts. The HTML figure has an accessible label. No missing asset or full-size link. | Lead |
| Adult reactions and withdrawals | accept-record | The auditor found that §3 gives no reaction rates by treatment. The correction removes the assumption about pooling. Section 2.1 considers two exits likely related to the study protocol. | Writer |
| Sleep outcome | accept-record | The auditor requested clarity on rounding and clinical meaning. The sleep paragraph flags rounding, the lack of a comparison of changes between groups and the uncertain meaning for patients. | Writer |
| Product check and nasal evidence | accept-record | December 21 identifies the FDA file. December 22 identifies our access date. The [eight-child pilot](https://pubmed.ncbi.nlm.nih.gov/8329828/) shows three antibody-positive results at six weeks and no increase in average height velocity over six months. Separate these from the injection trial and current metered sprays. | Writer |
| Formatting and workflow | accept-record | The first workflow run failed the Sermorelin row. The new definition list explains product testing. The writer added descriptive links and emphasis in the guide. The final audit includes this page's own triage and exit, independent of filename matches on older comparison audits. | Writer and lead |

### Independent audit

The read-only reviewer opened the initial build, checked the studies, FDA history, contraindications, interactions, product-specific storage, cited original comment, dosing figure, FAQ, calculator, keyboard navigation and responsive layout. The auditor found two minor wording issues, both covered above. Some publisher pages challenged automated reads. Indexed versions of original abstracts and the FDA scan supplied the relevant text. The lead also checked the original scan and the pediatric nasal study through Europe PMC.

The auditor reopened `b34932cd` and verified the exact HTML hash over HTTP and on disk. Both earlier findings were resolved. The auditor also rechecked the FDA dates, nasal pilot, COA definitions, 39 local destinations and fragments, the calculator and structured data at 360, 390 and 1440 px. No material issue remained. Both Vercel previews returned HTTP 302 with noindex and a sign-in redirect. The local checks used the corresponding commit for each revision.

### Rebuilt preview checks

| Area | Verification |
|---|---|
| Navigation | One H1 and 15 H2s. Both menus follow the body order. Safety, approval and human results come before the calculator. The keyboard dosage jump and reading progress bar worked in Chrome. |
| Layout | The lead checked 360, 390 and 1366 px with scripting, plus 375 px without it. The page had no horizontal overflow. All 11 tables had captions. The HTML dosage lookup, comparison and practice example persisted with scripts off. |
| Evidence | 137 inline citation marks. Storage rows identify the package, the source and the limits of any temperature or expiry figure. The sublingual report stays outside the clinical figure, lookup, calculator, FAQ and structured data. |
| Calculator | Blank start and reset. The fictional example produced 4 mg/mL, 0.05 mL and 5 units on U-100 or 2 units on U-40. Entering the same mass in mg agreed. The selected capacity blocked an oversized result. |
| Search and formatting | 32 queries covered, with 25 in the guide, 6 comparison destinations and 1 FAQ. All measured demand has a destination · 94.3% unique by the local six-word measure. The formatting check counted 15 bold terms in measured prose, 1 definition list, 3.2 unique internal destinations per 1,000 words and 11.7 words per sentence. |
| Build | 111 pages. Validation covered 80 records. Registry, 44 unit tests, 277 calculator checks and 34 rendered attribution checks passed. Existing uniqueness warnings apply to four other compounds. |
| Links | The checker counted 3,618 internal links, 3,510 outbound links and 875 asset references on 110 pages. No broken local links or same-page anchors. The outbound count measures markup. It does not test each external website's availability. |
| Indexing | Self-canonical at `https://www.dashnaiv.com/compounds/sermorelin`, `noindex, follow`, absent from the 104-URL sitemap. No companion calculator page or chart asset is published. Changes to the home and About fingerprints reflect site-wide source and claim totals. The unsigned draft has no public reviewer or Article.editor. |
| Editorial handoff | The lead owns release checks after the editor or owner confirms the exact revision, identity, credential, public profile and date. Verify the byline, matching Article.editor, sitemap, canonical and live assets after a separately authorized release. No editorial or clinical sign-off, merge, indexing change or production deployment occurred in this run. |

## Part 3: exit audit

Built from `dist/compounds/sermorelin/index.html`; live URL `https://research-reference-8yy3xku2r-samyings-8318.vercel.app/compounds/sermorelin` (body not fetched: preview deployments redirect unauthenticated requests).

### Content quality score: 46/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 11 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 29 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 29 internal links |
| Trustworthiness | 13/30 | canonical `https://www.dashnaiv.com/compounds/sermorelin`; datePublished 2026-09-14; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.govinfo.gov': 1, 'www.fda.gov': 5, 'faculty.washington.edu': 1, 'pubmed.ncbi.nlm.nih.gov': 6, 'assets.hpra.ie': 1, 'www.lakehillsrx.com': 1, 'pmc.ncbi.nlm.nih.gov': 2, 'www.accessdata.fda.gov': 2, 'mintmed.com': 1, 'ivim.zendesk.com': 1, 'www.reddit.com': 1, 'clinicaltrials.gov': 2, 'www.poison.org': 1, 'www.law.cornell.edu': 3, 'www.wada-ama.org': 1, 'dailymed.nlm.nih.gov': 1, 'doi.org': 1, 'europepmc.org': 29}).

### Page facts

| | |
|---|---|
| Title (60) | Sermorelin Benefits, Risks & Study Doses | Dashnaiv Peptides |
| Description (142) | See what sermorelin trials found about weight, sleep and growth hormone. Compare study doses, side effects, FDA status and storage by product. |
| Robots | noindex, follow |
| Canonical | https://www.dashnaiv.com/compounds/sermorelin |
| H1 / H2 / H3 | ['Sermorelin Benefits, Risks & Study Doses'] / 15 / 27 |
| Words (total / own prose / quoted) | 5282 / 4152 / 0 |
| Readability Flesch, grade, avg sentence: all | 28, 12.5, 13.0 |
| … own prose only | 23, 13.3, 13.4 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `sermorelin side effects` | 0× (0.00%); title False, H1 False, first 100 words False |
| Links | 29 internal (5.5/1k words); 60 external {'www.govinfo.gov': 1, 'www.fda.gov': 5, 'faculty.washington.edu': 1, 'pubmed.ncbi.nlm.nih.gov': 6, 'assets.hpra.ie': 1, 'www.lakehillsrx.com': 1, 'pmc.ncbi.nlm.nih.gov': 2, 'www.accessdata.fda.gov': 2, 'mintmed.com': 1, 'ivim.zendesk.com': 1, 'www.reddit.com': 1, 'clinicaltrials.gov': 2, 'www.poison.org': 1, 'www.law.cornell.edu': 3, 'www.wada-ama.org': 1, 'dailymed.nlm.nih.gov': 1, 'doi.org': 1, 'europepmc.org': 29}; new-tab 60/60 |
| Formatting | {'tables': 11, 'captions': 11, 'quotes_with_cite': 0, 'abbr': 5, 'time': 68, 'details': 2, 'images': 0, 'bold_own': 24} |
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
2. Own prose reads at Flesch 23 (avg sentence 13.4 words). Quotations are verbatim by policy; this measures only the text we wrote.
3. No image, so no image alt text carrying the keyword (design.md requires none; note only).

### Comparison

1. The local quality score stayed at 46/100 and the AI citation score at 60/100. These are repository heuristics. A named reviewer is still pending. The tool's exact-match query is “sermorelin side effects.” The title prioritizes the broader benefits query, and the visible safety heading and description include “side effects.”
2. The mobile H1 went from five lines to three at 360 px. Average sentence length in the audit went from 13.5 to 13.4 words. Flesch stayed at 23. The formatting test now counts 15 emphasized terms and a definition list. Its distinct link count increased from 2.1 to 3.2 per 1,000 words. The audit counts repeated anchors separately.
3. All 32 mapped questions have destinations. Six comparison searches now point to the deeper comparison guides. The exit verification matched all 137 citation marks to their source numbers and confirmed at least one citation in each of eight storage rows. The trial figure and unsigned indexing state stayed intact.
