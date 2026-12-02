# Ipamorelin revision audit, December 2, 2026

## Part 1: audit

Built from `dist/compounds/ipamorelin/index.html`.

### Content quality score: 49/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 10 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 25 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 9 internal links |
| Trustworthiness | 16/30 | canonical `https://www.dashnaiv.com/compounds/ipamorelin`; datePublished 2026-11-20; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, changelog present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'europepmc.org': 25, 'doi.org': 3, 'pubmed.ncbi.nlm.nih.gov': 4, 'www.fda.gov': 4, 'clinicaltrials.gov': 1, 'www.wada-ama.org': 1, 'cdn.caymanchem.com': 1, 'www.hhs.gov': 1, 'www.accessdata.fda.gov': 1}).

### Page facts

| | |
|---|---|
| Title (59) | Ipamorelin Dosage, Side Effects, Half-Life and Human Trials |
| Description (146) | Find the hospital trial dosage chart, growth hormone timing, postoperative side effects, storage by format and evidence for CJC-1295 combinations. |
| Robots | index, follow, max-image-preview:large |
| Canonical | https://www.dashnaiv.com/compounds/ipamorelin |
| H1 / H2 / H3 | ['Ipamorelin Dosage, Side Effects, Half-Life and Human Trials'] / 15 / 18 |
| Words (total / own prose / quoted) | 4205 / 3214 / 0 |
| Readability Flesch, grade, avg sentence: all | 15, 14.9, 14.8 |
| �� own prose only | 12, 15.5, 15.6 |
| �� quotations only | 0, 0.0, 0.0 |
| Keyword `cjc 1295 ipamorelin dosage` | 0�� (0.00%); title False, H1 False, first 100 words False |
| Links | 9 internal (2.1/1k words); 41 external {'europepmc.org': 25, 'doi.org': 3, 'pubmed.ncbi.nlm.nih.gov': 4, 'www.fda.gov': 4, 'clinicaltrials.gov': 1, 'www.wada-ama.org': 1, 'cdn.caymanchem.com': 1, 'www.hhs.gov': 1, 'www.accessdata.fda.gov': 1}; new-tab 41/41 |
| Formatting | {'tables': 10, 'captions': 10, 'quotes_with_cite': 0, 'abbr': 0, 'time': 61, 'details': 2, 'images': 1, 'bold_own': 1} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | ['2026-09-24'] |

### H2 sequence

1. Ipamorelin at a glance
2. Ipamorelin side effects and interactions
3. FDA status, compounding and competitive sport
4. What human studies found about ipamorelin
5. Ipamorelin reconstitution calculator
6. Ipamorelin dosage chart and hospital study schedule
7. Ipamorelin product formats and reconstitution
8. How to store ipamorelin by product and format
9. Who was studied and who needs particular caution?
10. How ipamorelin affects growth hormone and cortisol
11. Ipamorelin half-life and time to results
12. How to check ipamorelin claims and dosing errors
13. Ipamorelin vs CJC-1295, GHRP-6, sermorelin and tesamorelin
14. Ipamorelin frequently asked questions
15. Sources and updates

### Issues found

1. No named reviewer (JSON-LD `reviewedBy` absent). For a YMYL topic this caps every E-E-A-T factor; it is the launch blocker in Issue #3, not a content edit.
2. Own prose reads at Flesch 12 (avg sentence 15.6 words). Quotations are verbatim by policy; this measures only the text we wrote.
3. Internal links 2.1 per 1,000 words (guideline 3�C5).
4. No contextual link to another compound page in the body.

## Part 2. Findings and changes

| Finding | Correction and verification |
| --- | --- |
| The study schedule and the commercial blend were easy to conflate. | The dosage lede, dated SVG, data table and legend identify the hospitalized IV population and the stop at discharge or postoperative day seven. The 320-person registry supplied no posted outcomes. |
| The hormone claim omitted the result and the species. | The FAQ and mechanism report the original pig comparison with GHRH, GHRP-2 and GHRP-6. Healthy volunteers provided a GH time course, while the evidence for cortisol selectivity came from pigs. |
| The eligibility wording was vague and the voting source linked past the final page. | The registry documents specific exclusions. FDA committee minutes pages 7–8 record the advisory votes for both named substances. |
| Research-material storage limits varied across suppliers. | The storage table separately cites dry Cayman acetate, its lab solution, the ProSpec dry and liquid reference materials, and FDA bulk material. Patient-vial and other finished-format expiry remains product specific. |
| Neighboring pages obscured comparison groups, selectivity and adverse events. | The GHRP-6 comparison identifies the 188-person COURAGE-2 trial, its 95 and 93 assignments and the combination with EGF. The tesamorelin stack cites the 60-person non-HIV trial. The sermorelin comparison cites serious events and trial eligibility. All revised passages are marked for subsequent editorial review. |
| A prior editor approved the previous text. | The prior record remains intact. Current byline, visible status and schema report the pending editor decision without attributing this new version to the earlier editor. |
| Readability and link-density heuristics flagged the long bibliography and technical vocabulary. | Main sections now lead with direct answers, a brief glossary and source-specific tables. Added links to the relevant compounds and kept the complete ledger attached. |

## Part 3. Exit audit

The independent auditor confirmed the source findings, historical anchors, FAQ and schema consistency, study figure and both calculator routes in Chromium at 1280, 390 and 360 pixels. Blank and reset behavior, a fictional conversion, the full-size graphic, review attribution, canonical and sitemap indexing passed. The auditor also checked the two comparison routes and the tesamorelin stack after the changes. Nine legacy guide or source anchor checks passed.

| Verified artifact | Fingerprint |
| --- | --- |
| Compound JSON, Git blob | `17559d12fc4d` |
| Rendered guide, SHA-256 | `463873b69f07ac5b` |
| Dedicated calculator | `d38f8ff45dd01704` |
| GHRP-6 comparison | `b8cbdbf7a3e6ccd5` |
| Sermorelin comparison | `38a6c8e44bc928b2` |
| Tesamorelin stack | `16f6078e56908e44` |

Production build 108 pages. Content validation 80 records, registry consistency, all 68 strict workflow records, 90 calculator checks, site links and 102 sitemap dates passed. The page measured 97.2% unique. The same-day manifest exception was limited to the compound and the GHRP-6 and sermorelin comparisons after their December 2 changes had already been entered in the log. Human approval for the December 2 compound revision is pending.
