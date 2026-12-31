# Tirzepatide audit, December 28, 2026

[Draft PR #178](https://github.com/fosterwei/research-reference/pull/178) · [Intent map](../intents/tirzepatide.json) · [Record](../../data/compounds/tirzepatide.json) · [Full-size dosage chart](https://research-reference-b7dqqaegs-samyings-8318.vercel.app/compounds/tirzepatide/dosage-chart.svg)

| Stage | Preview and content commit |
| --- | --- |
| First draft | [2026-12-28.1](https://research-reference-nmapsjtdb-samyings-8318.vercel.app/compounds/tirzepatide) · [commit 72b35c2](https://github.com/fosterwei/research-reference/commit/72b35c224f0d19d11e25652d5f12716c20faaffc) |
| Corrected for editorial review | [2026-12-28.2](https://research-reference-b7dqqaegs-samyings-8318.vercel.app/compounds/tirzepatide) · [commit 5876684](https://github.com/fosterwei/research-reference/commit/587668456dc02abd9f1e149e5a913ef068ec48dd) |

Both deployments require Vercel sign-in. The writer, independent auditor and release lead used the same Astro route at each listed commit. The SHA-256 digests below identify the locally served files. The remote checks reached the sign-in redirect.

## Research and selection

The published BPC-157 edit is complete. Cagrilintide [#175](https://github.com/fosterwei/research-reference/pull/175), Semaglutide [#176](https://github.com/fosterwei/research-reference/pull/176) and Tesamorelin [#177](https://github.com/fosterwei/research-reference/pull/177) had audits but no confirmed editorial sign-off. Tirzepatide was the remaining routine refresh. The original US queue defers the head term. The 12,770 figure belongs to the semaglutide comparison cluster. The intent map preserves the historical comparisons separately and records the new questions without inventing demand.

The research agent checked [Drugs@FDA](https://api.fda.gov/drug/drugsfda.json?search=products.active_ingredients.name:tirzepatide&limit=100) and the current US labels for [Mounjaro](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215866s065lbl.pdf) and [Zepbound](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/217806s048s066lbl.pdf). December supplements 065 and 048/066 matter for indications, warnings and doses. The writer used two product-specific schedules and a separate trial schedule. The [SURMOUNT-1 registry](https://clinicaltrials.gov/study/NCT04184622) and [protocol, PDF page 40](https://cdn.clinicaltrials.gov/large-docs/22/NCT04184622/Prot_000.pdf#page=40) describe the planned changes. The [head-to-head study](https://pubmed.ncbi.nlm.nih.gov/40353578/) supports a comparison within one analysis. [Glemway](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/220573Orig1s000lbl.pdf) contains two other ingredients.

## Part 1: audit

Built from `dist/compounds/tirzepatide/index.html`; live URL `https://research-reference-nmapsjtdb-samyings-8318.vercel.app/compounds/tirzepatide` (body not fetched: preview deployments redirect unauthenticated requests).

### Content quality score: 49/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 13 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 28 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 10 internal links |
| Trustworthiness | 16/30 | canonical `https://www.dashnaiv.com/compounds/tirzepatide`; datePublished 2026-09-14; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.accessdata.fda.gov': 3, 'api.fda.gov': 1, 'www.fda.gov': 3, 'www.law.cornell.edu': 1, 'www.wada-ama.org': 1, 'clinicaltrials.gov': 2, 'cdn.clinicaltrials.gov': 1, 'pubmed.ncbi.nlm.nih.gov': 1, 'doi.org': 2, 'www.reddit.com': 2, 'www.poison.org': 1, 'europepmc.org': 28, 'www.ema.europa.eu': 1}).

### Page facts

| | |
|---|---|
| Title (57) | Tirzepatide Dosage Chart, Side Effects & Storage by Brand |
| Description (153) | Compare Mounjaro and Zepbound doses for diabetes, weight loss and sleep apnea. Check missed doses, vial and pen storage, and 72-week weight loss results. |
| Robots | noindex, follow |
| Canonical | https://www.dashnaiv.com/compounds/tirzepatide |
| H1 / H2 / H3 | ['Tirzepatide Dosage Chart, Side Effects & Storage by Brand'] / 15 / 21 |
| Words (total / own prose / quoted) | 4490 / 3487 / 0 |
| Readability Flesch, grade, avg sentence: all | 28, 12.1, 11.4 |
| … own prose only | 26, 12.3, 10.5 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `tirzepatide vs retatrutide` | 0× (0.00%); title False, H1 False, first 100 words False |
| Links | 10 internal (2.2/1k words); 47 external {'www.accessdata.fda.gov': 3, 'api.fda.gov': 1, 'www.fda.gov': 3, 'www.law.cornell.edu': 1, 'www.wada-ama.org': 1, 'clinicaltrials.gov': 2, 'cdn.clinicaltrials.gov': 1, 'pubmed.ncbi.nlm.nih.gov': 1, 'doi.org': 2, 'www.reddit.com': 2, 'www.poison.org': 1, 'europepmc.org': 28, 'www.ema.europa.eu': 1}; new-tab 47/47 |
| Formatting | {'tables': 13, 'captions': 13, 'quotes_with_cite': 0, 'abbr': 0, 'time': 51, 'details': 2, 'images': 1, 'bold_own': 13} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | ['2026-11-09'] |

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
2. Own prose reads at Flesch 26 (avg sentence 10.5 words). Quotations are verbatim by policy; this measures only the text we wrote.
3. Internal links 2.2 per 1,000 words (guideline 3–5).

## Part 2 · Triage and verification

| Finding | Disposition | Action or reason | Layer | Owner |
| --- | --- | --- | --- | --- |
| No named editor on this revision. | defer-reviewer | Keep the visible pending notice. Confirm the person, credential, LinkedIn profile, date and exact revision before adding a byline or Article.editor. Clinical sign-off is a separate decision. | Attribution | Editor and release lead |
| The automated score penalizes technical terms. The mobile H1 took five lines. | accept-record | Shorten the title, make the sleep apnea indication precise and include a safety shortcut. Preserve product names and the wording readers need to identify serious symptoms. | First screen | Writer |
| The tool expects a comparison phrase in the title. | reject-policy | Use the dedicated comparison for that question. Preserve the compound page’s focus on both US products. | Search intent | Lead |
| Internal links measured 2.2 per thousand words. | accept-record | Link relevant follow-up questions to existing tools and guides. The revised report counts 15 internal links (3.2 per thousand). The formatting script excludes links with fragments and measured 3.0. | Guide | Writer |
| With a label present, an eligible trial could lose its graph and downloadable chart. | accept-template | Prefer a complete, supported timeline. Keep the label fallback if a trial arm lacks a schedule. Add regression tests for both cases. | Protocol selection | Lead |
| Six week headings competed for space on phones. | accept-template | Shorten the visible headings and keep the week unit in the caption and the full ranges in accessible labels. | Dose timeline | Lead |
| Two trial tables needed context when quoted on their own. | accept-record | Identify the population, treatment, week and adjusted weight change in the table. Keep the randomized count distinct from the effect estimate. | Evidence and comparisons | Writer |
| Digestive symptom names broke across lines at 320–390 px. | accept-record | Reorganize the safety table and verify the words and values at each width. | Safety | Writer |
| The KwikPen instructions needed the self-injection cautions. | accept-record | Include visual impairment for both products and pediatric patients for Mounjaro. Check sections 2.2 and 2.3 of the respective labels. | Product formats | Writer |
| The formulation review DOI was unreliable and the COA reference pointed to older guidance. | accept-record | Verify the DOI against [PubMed](https://pubmed.ncbi.nlm.nih.gov/41689811/) and cite [FDA Q7 section 11.4](https://www.fda.gov/files/drugs/published/Q7-Good-Manufacturing-Practice-Guidance-for-Active-Pharmaceutical-Ingredients-Guidance-for-Industry.pdf#page=35) for batch analysis. | Sources | Writer |

### Independent verification

The auditor compared the label sections and trial results with the first preview and returned findings to the writer. The second pass confirmed all 16 rates for digestive symptoms, four discontinuation rates, the trial follow-up period, the KwikPen advice, both comparison captions and the new source links. The original [December 2, 2025 post](https://www.reddit.com/r/GLP1microdosing/comments/1pcdxcr/4_days_on_sublingualoral_tirzepatide/) and [June 25, 2024 post](https://www.reddit.com/user/yellowladybird311/comments/1do8qtx/sublingual_tirzepatide_week_1/) match the dated community reports. The second post leaves frequency unclear. Neither account supplies clinical instructions, graph points, calculator defaults or structured data. The search notes explain the gaps for other routes and unknown vials.

| Check | Corrected build |
| --- | --- |
| Evidence | The three SURMOUNT-1 arms match the registry and protocol at weeks 0, 4, 8, 12, 16 and 20 through 72. Compared the graph coordinates, all 18 lookup values and nine increases in the standalone SVG. Matched the two SURMOUNT-5 results to the same week and analysis. |
| Product instructions | Verified the single and multiple missed-dose distinctions, pediatric limits, sleep apnea indication, vision warnings and different storage clocks. Each of the seven storage rows has a citation. |
| Navigation and layout | Both contents lists reach the 15 sections. Checked Chrome at 320, 360, 390 and 1366 px and at 375 px without JavaScript. Table headings and cells fit, the progress indicator responds and the image opens at full size. |
| Working calculator | Blank inputs, keyboard navigation, empty and invalid entries, capacity warning, small draws, unit changes and reset. The fictional example returns 4 mg/mL, 0.05 mL, 5 U-100 units or 2 U-40 units, and 20 whole draws. The branded products are already liquid. |
| Record and build | 80 records validated. Registry and Astro build passed. Two timeline tests, 44 drafter tests, 307 calculator checks and the CMS checks passed. Existing Cagrilintide, Retatrutide and Survodutide SVGs were unchanged. |
| Links and discovery | 111 pages · 3638 internal links · 3590 outbound links · 883 asset refs. No broken internal links, missing anchors or missing image dimensions. The dates of all 107 sitemap entries match. The updated manifest reflects changes to the aggregate totals on the homepage and About page. |
| Metadata and credit | Canonical, page title, description, breadcrumb and Article match. Five FAQ answers match the rendered HTML. The attribution check passed across 34 compound pages. The unsigned page shows review pending, no linked byline or Article.editor, no companion calculator URL, and noindex, follow outside the sitemap. |
| Coverage | All 30 queries reach a section, FAQ or more specific guide. Measured uniqueness is 93.4%. The validator warnings concern the existing Semaglutide and Tesamorelin records on main. Each has its own PR. |

The guide retains 47 references. A direct HTTP check could not retrieve 34 links, including 28 legacy Europe PMC records. The Europe PMC API matched all 28 identifiers and titles after decoding HTML entities. The other six were three FDA links, two original Reddit posts and WADA’s monitoring list. All six opened for direct reading through web research. The 18 sources used in the new guide were checked against the originals or verified equivalents. The archived bibliography did not receive a new full-text review.

| Local file | SHA-256 at the corrected commit |
| --- | --- |
| HTML | `93ce065618da8d6ad35d3ec65fa88079f85e539426f833681a1dab9555483d08` |
| Chart | `7db352c2bb5c36c5dff12e8f6736b0810cb0bd2d0d9a781b1950fbb0a7c1571d` |

## Part 3 · Exit audit

Built from `dist/compounds/tirzepatide/index.html`; live URL `https://research-reference-b7dqqaegs-samyings-8318.vercel.app/compounds/tirzepatide` (body not fetched: preview deployments redirect unauthenticated requests).

### Content quality score: 49/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 13 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 28 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 15 internal links |
| Trustworthiness | 16/30 | canonical `https://www.dashnaiv.com/compounds/tirzepatide`; datePublished 2026-09-14; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.accessdata.fda.gov': 3, 'api.fda.gov': 1, 'www.fda.gov': 3, 'www.law.cornell.edu': 1, 'www.wada-ama.org': 1, 'clinicaltrials.gov': 2, 'cdn.clinicaltrials.gov': 1, 'pubmed.ncbi.nlm.nih.gov': 2, 'doi.org': 1, 'www.reddit.com': 2, 'www.poison.org': 1, 'europepmc.org': 28, 'www.ema.europa.eu': 1}).

### Page facts

| | |
|---|---|
| Title (48) | Tirzepatide Dosage Chart, Side Effects & Storage |
| Description (153) | Compare Mounjaro and Zepbound doses for diabetes, weight loss and sleep apnea. Check missed doses, vial and pen storage, and 72-week weight loss results. |
| Robots | noindex, follow |
| Canonical | https://www.dashnaiv.com/compounds/tirzepatide |
| H1 / H2 / H3 | ['Tirzepatide Dosage Chart, Side Effects & Storage'] / 15 / 22 |
| Words (total / own prose / quoted) | 4620 / 3568 / 0 |
| Readability Flesch, grade, avg sentence: all | 28, 12.2, 11.4 |
| … own prose only | 26, 12.2, 10.5 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `tirzepatide vs retatrutide` | 0× (0.00%); title False, H1 False, first 100 words False |
| Links | 15 internal (3.2/1k words); 47 external {'www.accessdata.fda.gov': 3, 'api.fda.gov': 1, 'www.fda.gov': 3, 'www.law.cornell.edu': 1, 'www.wada-ama.org': 1, 'clinicaltrials.gov': 2, 'cdn.clinicaltrials.gov': 1, 'pubmed.ncbi.nlm.nih.gov': 2, 'doi.org': 1, 'www.reddit.com': 2, 'www.poison.org': 1, 'europepmc.org': 28, 'www.ema.europa.eu': 1}; new-tab 47/47 |
| Formatting | {'tables': 13, 'captions': 13, 'quotes_with_cite': 0, 'abbr': 0, 'time': 51, 'details': 2, 'images': 1, 'bold_own': 13} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | ['2026-11-09'] |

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
2. Own prose reads at Flesch 26 (avg sentence 10.5 words). Quotations are verbatim by policy; this measures only the text we wrote.

### What the second pass found

1. The changes put side effects in a mobile-readable table, shorten the heading, and clarify both trial captions and the KwikPen cautions. The report measures 4620 words and 3.2 internal links per thousand.
2. The heuristic scores held at 49/100 for content and 60/100 for AI citation readiness. The final prose score of 26 includes clinical terms and source titles. The automated reviewer detector does not verify the visible pending notice.
3. The initial strict check was missing this audit. With the handoff in place, the strict content check covered 71 of 71 pages. Human review and release authorization remain open.

### Release handoff

The independent auditor cleared [2026-12-28.2](https://research-reference-b7dqqaegs-samyings-8318.vercel.app/compounds/tirzepatide) · [commit 5876684](https://github.com/fosterwei/research-reference/commit/587668456dc02abd9f1e149e5a913ef068ec48dd) for editorial review. All reported issues were resolved. The human review is still pending. No editor, review date or separate clinical approval is recorded. The page has not been merged or released. Confirm the reviewer’s name, credentials, LinkedIn profile and date for this revision and obtain release authorization. Recheck the US labels and current sport rules, reconcile the refresh plan and regenerate the sitemap dates against current main. Verify the public byline and Article.editor, any newly eligible companion page, canonical, metadata, calculator and SVG before and after release.

## December 31, 2026 · Editorial confirmation and release

On December 31, 2026 the owner confirmed [Adam Mirando](https://www.linkedin.com/in/adam-mirando-41772ba9/), PharmD, reviewed Tirzepatide revision 2026-12-28.2 in December 2026 and authorized publication. The record uses the confirmation date internally and displays December 2026. Clinical and protocol sign-off remain separate.

The audit above records the preview before sign-off. The approved content is preserved at [the reviewed commit](https://github.com/fosterwei/research-reference/commit/747d0602d49c2c76818ce8d85f3dd19ae06ae973). The approval covers this guide only. The [pull request](https://github.com/fosterwei/research-reference/pull/178) tracks merge and deployment separately.
