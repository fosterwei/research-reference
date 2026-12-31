# Semaglutide audit, December 26, 2026

[Draft PR #176](https://github.com/fosterwei/research-reference/pull/176) · [Intent map](../intents/semaglutide.json) · [Record](../../data/compounds/semaglutide.json)

| Stage | Preview and recoverable revision |
| --- | --- |
| First draft | [2026-12-26.1](https://research-reference-bcj3dzxap-samyings-8318.vercel.app/compounds/semaglutide) · [commit d694d1f](https://github.com/fosterwei/research-reference/commit/d694d1fe669c93646e6f552778247b2af4047e90) |
| Corrected for the editor | [2026-12-26.2](https://research-reference-m9oe9wiyw-samyings-8318.vercel.app/compounds/semaglutide) · [commit 5aa7a7c](https://github.com/fosterwei/research-reference/commit/5aa7a7cefd15bd4144b5a015a46ed30b6bae9c60) |

The deployments require Vercel sign-in. The review used the normal Astro build of each listed commit at the compound route. The URL on the automated report identifies the deployment. No production change was made.

The December 22 Drugs@FDA file lists current [semaglutide](https://api.fda.gov/drug/drugsfda.json?search=products.active_ingredients.name:semaglutide&limit=100), [tesamorelin](https://api.fda.gov/drug/drugsfda.json?search=products.active_ingredients.name:tesamorelin&limit=100) and [tirzepatide](https://api.fda.gov/drug/drugsfda.json?search=products.active_ingredients.name:tirzepatide&limit=100) products. The Cagrilintide correction was already independently audited in [#175](https://github.com/fosterwei/research-reference/pull/175) and still needs editorial review. Semaglutide was next in the approved group. The September queue deferred it without assigning a head-term volume. The intent map keeps the measured comparison terms separate from the unmeasured product questions.

Research checked the December U.S. labels for [Wegovy](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s051lbl.pdf), [Ozempic injection](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/209637s047lbl.pdf), [Ozempic tablets](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/213051s032s035lbl.pdf) and [Glemway](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/220573Orig1s000lbl.pdf). Supplement 047 supersedes the older Ozempic injection PDF linked in the API. Glemway has two ingredients. Its approval does not cover standalone cagrilintide. The page keeps the conflicting FlexTouch temperature ranges visible with their sources.

## Part 1: audit

Built from `dist/compounds/semaglutide/index.html`; live URL `https://research-reference-bcj3dzxap-samyings-8318.vercel.app/compounds/semaglutide` (body not fetched: preview deployments redirect unauthenticated requests).

### Content quality score: 49/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 17 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 27 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 17 internal links |
| Trustworthiness | 16/30 | canonical `https://www.dashnaiv.com/compounds/semaglutide`; datePublished 2026-09-09; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.accessdata.fda.gov': 7, 'clinicaltrials.gov': 5, 'pubmed.ncbi.nlm.nih.gov': 3, 'www.fda.gov': 3, 'www.poison.org': 1, 'www.reddit.com': 2, 'www.wada-ama.org': 1, 'api.fda.gov': 2, 'www.law.cornell.edu': 1, 'europepmc.org': 27, 'www.ema.europa.eu': 1}).

### Page facts

| | |
|---|---|
| Title (48) | Semaglutide Dosage Chart, Side Effects & Storage |
| Description (158) | Compare Wegovy and Ozempic doses by week or day. Check side effects, missed doses, tablet timing, storage by device and what to do if a vial changes strength. |
| Robots | noindex, follow |
| Canonical | https://www.dashnaiv.com/compounds/semaglutide |
| H1 / H2 / H3 | ['Semaglutide Dosage Chart, Side Effects & Storage'] / 15 / 30 |
| Words (total / own prose / quoted) | 5400 / 3566 / 0 |
| Readability Flesch, grade, avg sentence: all | 26, 12.5, 11.7 |
| … own prose only | 20, 13.2, 10.9 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `retatrutide vs semaglutide` | 0× (0.00%); title False, H1 False, first 100 words False |
| Links | 17 internal (3.1/1k words); 53 external {'www.accessdata.fda.gov': 7, 'clinicaltrials.gov': 5, 'pubmed.ncbi.nlm.nih.gov': 3, 'www.fda.gov': 3, 'www.poison.org': 1, 'www.reddit.com': 2, 'www.wada-ama.org': 1, 'api.fda.gov': 2, 'www.law.cornell.edu': 1, 'europepmc.org': 27, 'www.ema.europa.eu': 1}; new-tab 53/53 |
| Formatting | {'tables': 17, 'captions': 17, 'quotes_with_cite': 0, 'abbr': 1, 'time': 55, 'details': 2, 'images': 1, 'bold_own': 12} |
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
2. Own prose reads at Flesch 20 (avg sentence 10.9 words). Quotations are verbatim by policy; this measures only the text we wrote.

## Part 2 · Triage and verification

| Finding | Disposition | Action or reason | Layer | Owner |
| --- | --- | --- | --- | --- |
| The draft has no named editor. | defer-reviewer | Wait for confirmation of the exact corrected revision, review date and verified credentials. Recheck the LinkedIn link and Article.editor at release. | Attribution | Human editor and release lead |
| The readability heuristic flags technical vocabulary and source titles. | accept-record | Shorten the route to the main answers and the community reports. Retain product names, exact warnings and source titles. | Quick Answer and Dosage | Writer |
| The audit tool picks a comparison phrase as the primary term because its historical volume is known. | reject-policy | The intent map sends that query to its comparison page. Keep this H1 focused on semaglutide. | Search intent | Lead |
| The gastroparesis warning must cover the combination too. | accept-record | Include Glemway and cite section 5.2 of its prescribing information. Clarify the gap in evidence for cardiovascular benefit. | Eligibility and clinical evidence | Writer |
| The adverse experience omitted explicit co-use. | accept-record | Identify the unnamed anti-nausea medicine, missing syringe scale and change in concentration. Keep the two dated reports in a separate warning block. | Dosage | Writer |
| Adjacent week ranges touched in the original SVG. | accept-template | Shorten the week headings in the image and measure the gaps in Chrome. Leave the original registry intervals in the accessible table. | Dose chart | Lead |
| The strict workflow gate accepted a comparison audit for this slug. | accept-script | Match only the exact slug followed by the audit date. Before adding this handoff the corrected gate flagged only semaglutide. | Workflow | Lead |

### Verification on the corrected preview

The research agent checked current labeling, study protocols and original community accounts. The writer prepared the page and intent map. A separate audit agent checked the first build and rechecked the corrected version against the originals. Both the auditor and the lead matched the corrected HTML and SVG digests. No material findings remained for the writer.

| Check | Result |
| --- | --- |
| Product evidence | U.S. prescribing information sections 1, 2, 5, 6, 14 and 16 where applicable. Weight change comparisons keep the same study, population and analysis together. No cross-trial ranking of the higher strength against tirzepatide. |
| Dose figure | [STEP 1, Arms and Interventions](https://clinicaltrials.gov/study/NCT03548935#study-plan) matched all five planned amounts. The plot starts at zero elapsed weeks. The table and image show treatment weeks 1–4, 5–8, 9–12, 13–16 and 17–68. Chrome measured a minimum gap of 16.06 SVG units between headers after correction. The three other trial images match main byte for byte. |
| Storage and product identification | All 11 storage rows have a citation. The exact device, state and clock matter. The two room-temperature ranges in the Wegovy FlexTouch instructions remain explicit. Recheck the current leaflet at release. |
| Community material | Opened the [February 2025 injection report](https://www.reddit.com/r/SemaglutideCompound/comments/1io2vjv/pay_attention_to_the_concentration_of_the/) and [November 2024 drops report](https://www.reddit.com/r/Semaglutide/comments/1gqixjh/positive_sublingual_story/). Both are separate from the label and clinical tables, chart, calculator defaults and structured data. The intent map records the searches for unverified routes. |
| Mobile and navigation | Checked 320, 360, 390 and 1366 px with JavaScript, plus 375 px without. One H1, 15 ordered H2s and two matching contents lists. No page overflow, duplicate IDs or unresolved internal targets. Checked focus in both directions, source expansion and scroll progress. The community table at 360 px fell from 962 to 574 px high. |
| Calculator | The embedded form starts and resets blank. The fictional example produced 4 mg/mL, 0.05 mL, 5 units on U-100 and 2 on U-40. Checked mg/mcg, capacity, validation and example links. At 360 px the standalone general tool matched the worked example and reset to its own sample values. The unsigned record has no separate compound calculator route. |
| Measurement | 26/26 mapped queries reached an answer, including five FAQs and four links to deeper comparisons. Unknown volumes remain unknown. All 17 tables have captions and headers. Measured uniqueness was 94.4%. |
| Content and build | 80 records validated, 44 drafter tests, two timeline tests, 307 calculator assertions and 112 generated pages. CMS round-trip checks for text, images and trial chart data passed. The existing uniqueness warnings relate to Tesamorelin and Tirzepatide. |
| References | 3,637 internal links checked sitewide. The command-line link check could not directly verify 27 inherited Europe PMC pages. The Europe PMC API matched every ID and title. The FDA guidance, both Reddit originals and the WADA monitoring list were checked via the web after automated requests were blocked or challenged. |
| Metadata and visibility | Canonical matches /compounds/semaglutide. Parsed Article, BreadcrumbList and FAQPage and matched all five visible answers. No current byline or Article.editor. Editorial attribution passed across 34 compound pages. Draft remains noindex, follow and outside the 107-URL sitemap. The homepage and About counts changed, so only those manifest fingerprints advanced. |
| Strict gate | With the exact slug-and-date match, the missing audit test failed for Semaglutide alone. After this dated handoff all 71 written pages passed. |

Corrected HTML SHA-256 is `44143c864c4e34e34708b1427e9e256793cff93bd13aa2ef31a80e52e08993a1`. The [standalone image](https://research-reference-m9oe9wiyw-samyings-8318.vercel.app/compounds/semaglutide/dosage-chart.svg) SHA-256 is `86b6e377a06fe5a31bd2038b92ae278627a179f9ed39a0a5505e19f17b63fa03`.

## Part 3 · Exit audit

Built from `dist/compounds/semaglutide/index.html`; live URL `https://research-reference-m9oe9wiyw-samyings-8318.vercel.app/compounds/semaglutide` (body not fetched: preview deployments redirect unauthenticated requests).

### Content quality score: 49/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 17 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 27 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 17 internal links |
| Trustworthiness | 16/30 | canonical `https://www.dashnaiv.com/compounds/semaglutide`; datePublished 2026-09-09; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, source list present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'www.accessdata.fda.gov': 7, 'clinicaltrials.gov': 5, 'pubmed.ncbi.nlm.nih.gov': 3, 'www.fda.gov': 3, 'www.poison.org': 1, 'www.reddit.com': 2, 'www.wada-ama.org': 1, 'api.fda.gov': 2, 'www.law.cornell.edu': 1, 'europepmc.org': 27, 'www.ema.europa.eu': 1}).

### Page facts

| | |
|---|---|
| Title (48) | Semaglutide Dosage Chart, Side Effects & Storage |
| Description (158) | Compare Wegovy and Ozempic doses by week or day. Check side effects, missed doses, tablet timing, storage by device and what to do if a vial changes strength. |
| Robots | noindex, follow |
| Canonical | https://www.dashnaiv.com/compounds/semaglutide |
| H1 / H2 / H3 | ['Semaglutide Dosage Chart, Side Effects & Storage'] / 15 / 30 |
| Words (total / own prose / quoted) | 5397 / 3585 / 0 |
| Readability Flesch, grade, avg sentence: all | 27, 12.5, 11.8 |
| … own prose only | 20, 13.1, 10.9 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `retatrutide vs semaglutide` | 0× (0.00%); title False, H1 False, first 100 words False |
| Links | 17 internal (3.1/1k words); 53 external {'www.accessdata.fda.gov': 7, 'clinicaltrials.gov': 5, 'pubmed.ncbi.nlm.nih.gov': 3, 'www.fda.gov': 3, 'www.poison.org': 1, 'www.reddit.com': 2, 'www.wada-ama.org': 1, 'api.fda.gov': 2, 'www.law.cornell.edu': 1, 'europepmc.org': 27, 'www.ema.europa.eu': 1}; new-tab 53/53 |
| Formatting | {'tables': 17, 'captions': 17, 'quotes_with_cite': 0, 'abbr': 1, 'time': 57, 'details': 2, 'images': 1, 'bold_own': 12} |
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
2. Own prose reads at Flesch 20 (avg sentence 10.9 words). Quotations are verbatim by policy; this measures only the text we wrote.

### Comparison and release state

- The automated content score stayed at 49/100 and citation readiness at 60/100. The tool rewards verbatim quotations and checks a legacy reviewer field. The current contract uses plain summaries and Article.editor after confirmation.
- The Flesch estimate remained 20. The revised opening puts three direct links in the first mobile view, and both the mobile table and chart were checked visually. The heuristic does not measure those improvements.
- The independent recheck cleared the corrected warnings, co-use details, navigation and chart. The preview is ready for the editor. Human editorial confirmation, separate protocol or clinical sign-off, release authorization, merge and live verification are all outstanding.

At release, refresh against main and verify the exact revision, reviewer’s name, credential, LinkedIn URL and confirmed date. Recheck signed metadata, newly eligible routes, the sitemap, live canonical, chart and calculator. Do not carry over a signature from another page.

## December 31, 2026 · Editorial confirmation and release

On December 31, 2026 the owner confirmed [Adam Mirando](https://www.linkedin.com/in/adam-mirando-41772ba9/), PharmD, reviewed Semaglutide revision 2026-12-26.2 in December 2026 and authorized publication. The record uses the confirmation date internally and displays December 2026. Clinical and protocol sign-off remain separate.

The audit above records the preview before sign-off. The approved content is preserved at [the reviewed commit](https://github.com/fosterwei/research-reference/commit/96fab583b1a323e96642be8fb565fbb71ac3e41c). The approval covers this guide only. The [pull request](https://github.com/fosterwei/research-reference/pull/176) tracks merge and deployment separately.

The publication check found an uncited legacy ChEMBL placeholder in the internal regulatory status field. It now uses the reviewed summary and its existing FDA references for Wegovy, both Ozempic forms and Glemway. The guide text is unchanged.
