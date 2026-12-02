# Retatrutide audit, December 2, 2026

Preview route: `/compounds/retatrutide/`. Guide revision: `2026-12-02.1`. Base renderer: `500d115`. The baseline below is from the first locally rendered draft.

## Part 1: audit

Built from `dist/compounds/retatrutide/index.html`.

### Content quality score: 49/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 8 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 33 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 6 internal links |
| Trustworthiness | 16/30 | canonical `https://www.dashnaiv.com/compounds/retatrutide`; datePublished 2026-11-20; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, changelog present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'doi.org': 4, 'www.fda.gov': 1, 'www.lilly.com': 1, 'www.nejm.org': 1, 'pubmed.ncbi.nlm.nih.gov': 1, 'www.niddk.nih.gov': 1, 'investor.lilly.com': 1, 'clinicaltrials.gov': 1, 'europepmc.org': 33}).

### Page facts

| | |
|---|---|
| Title (74) | Retatrutide Dosage Chart, Weight Loss and Side Effects | Dashnaiv Peptides |
| Description (156) | Compare retatrutide trial doses by week, weight loss versus placebo, side-effect rates and FDA status. Check what trial findings mean for vials sold online. |
| Robots | index, follow, max-image-preview:large |
| Canonical | https://www.dashnaiv.com/compounds/retatrutide |
| H1 / H2 / H3 | ['Retatrutide Dosage Chart, Weight Loss and Side Effects'] / 15 / 12 |
| Words (total / own prose / quoted) | 3745 / 3095 / 0 |
| Readability Flesch, grade, avg sentence: all | 18, 14.6, 15.6 |
| … own prose only | 17, 14.7, 15.3 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `retatrutide` | 76× (2.03%); title True, H1 True, first 100 words True |
| Links | 6 internal (1.6/1k words); 44 external {'doi.org': 4, 'www.fda.gov': 1, 'www.lilly.com': 1, 'www.nejm.org': 1, 'pubmed.ncbi.nlm.nih.gov': 1, 'www.niddk.nih.gov': 1, 'investor.lilly.com': 1, 'clinicaltrials.gov': 1, 'europepmc.org': 33}; new-tab 44/44 |
| Formatting | {'tables': 8, 'captions': 8, 'quotes_with_cite': 0, 'abbr': 0, 'time': 67, 'details': 2, 'images': 1, 'bold_own': 1} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | ['2026-09-29'] |

### H2 sequence

1. Retatrutide at a glance
2. Retatrutide side effects and safety
3. U.S. approval, compounding and product quality
4. Retatrutide weight loss in human trials
5. Reconstitution calculator
6. Retatrutide dosage chart and study schedule
7. Reconstitution and product formats
8. Retatrutide storage and shelf life
9. Who was studied and who was excluded?
10. How retatrutide works
11. When were weight and side effects measured?
12. Missed injection, warm shipment or uncertain exposure
13. Retatrutide versus tirzepatide and semaglutide
14. Frequently asked questions
15. Sources and updates

### Issues found

1. No named reviewer (JSON-LD `reviewedBy` absent). For a YMYL topic this caps every E-E-A-T factor; it is the launch blocker in Issue #3, not a content edit.
2. Title is 74 characters (budget 60).
3. Own prose reads at Flesch 17 (avg sentence 15.3 words). Quotations are verbatim by policy; this measures only the text we wrote.
4. Internal links 1.6 per 1,000 words (guideline 3–5).

## Part 2: triage

| Finding | Disposition | Adjustment and verification |
|---|---|---|
| Current revision lacks human reviewer confirmation | defer-reviewer | Keep the dated historical review in the record. The opening and source section show that this revision awaits the editor. Only the verified Cagrilintide revision has the December 2 confirmation. |
| The template appended the brand to a 54-character title | accept-template | The shared renderer now follows the existing brand rule. The full document title is 54 characters. |
| The audit counts bibliography titles, source IDs and changelog prose in its readability score | accept-record | Defined half-life, target dose and placebo next to the explanations. Shortened the storage answer. Body paragraphs from Safety through FAQ average 11 words per sentence when tables and bibliography are excluded. The full-page heuristic remains low. |
| Low internal-link density | accept-record | Added the two dedicated comparison routes and an in-page calculator link in its FAQ. Eight distinct internal routes serve this topic. Density stays below the design guideline with the historical source ledger included. |
| Dose graph preceded the trial-only context | accept-record | The opening of Dosage identifies the assigned doses, escalation period, permitted reductions and lack of an approved dose before the figure. The lookup and full-size image still use the same structured study arms. |
| Missing deep links and duplicate changelog anchor | accept-record | Retained the prior safety, comparison, calculator, COA, reconstitution, summary and knowledge-gap fragments. Removed the redundant changelog alias. The removed SOUL source represented oral semaglutide. |
| Timing of 104-week extension, provenance of approved comparators | accept-record | Week 80 marks entry for 532 eligible participants. Week 104 is their follow-up assessment. The comparison rows link directly to FDA approval for each indicated product. |
| Trial pharmacy storage and expiry | accept-record | The linked sponsor protocol, amendment b §6.2, specifies labeled conditions and shipping checks. The page explicitly identifies the temperature and expiry as unavailable from that protocol. |
| Mobile table of contents stayed open after selection | accept-template | The shared renderer closes the mobile disclosure after a reader chooses a section. |

## Part 3: exit audit

The rebuilt article contains 15 H2s, 8 captioned tables, the interactive calculator and fictional example, and the separate trial graph, HTML lookup and linked SVG. All 17 mapped queries reach a rendered section. All 135 HTML IDs are unique.

The script scored the draft and revised pages at 49/100 on its content heuristic and 60/100 on its citation heuristic. The conditional title suffix was corrected, comparison links increased from six to eight distinct internal routes, and human review remains pending.

Independent audit passed on record SHA-256 `ab23fb5602273` and rendered HTML SHA-256 `2d1fa65dec04e768e1e02091b43020c40107e1e9fc40c66cc7fa7cf83e316e63`. The auditor verified the primary medical figures, corrected storage citation, desktop and mobile table of contents, working calculator, linked SVG, deep links and pending-review disclosure in Chrome.

### Exit measurements

Built from `dist/compounds/retatrutide/index.html`.

### Content quality score: 49/100 (heuristic)

| Factor | Score | Signals |
|---|---|---|
| Experience | 10/20 | 8 data tables, 0 cited verbatim quotations, measured-absence statements absent |
| Expertise | 8/25 | 33 primary-source links; reviewer absent; author named |
| Authoritativeness | 15/25 | publisher set in JSON-LD; /about exists; 8 internal links |
| Trustworthiness | 16/30 | canonical `https://www.dashnaiv.com/compounds/retatrutide`; datePublished 2026-09-14; not-yet-reviewed notice absent; privacy yes, contact yes |

### AI citation readiness: 60/100 (heuristic)

### Who / how / why

- **Who**: no named person; the page says so.
- **How**: process disclosed on-page (no: quotations labelled verbatim, changelog present yes).
- **Why**: evidence-first, empty sections suppressed, no commercial content ({'doi.org': 4, 'www.fda.gov': 2, 'www.lilly.com': 1, 'cdn.clinicaltrials.gov': 1, 'pubmed.ncbi.nlm.nih.gov': 1, 'www.niddk.nih.gov': 1, 'investor.lilly.com': 1, 'clinicaltrials.gov': 1, 'www.ecfr.gov': 1, 'www.sportintegrity.gov.au': 1, 'www.accessdata.fda.gov': 1, 'europepmc.org': 33}).

### Page facts

| | |
|---|---|
| Title (54) | Retatrutide Dosage Chart, Weight Loss and Side Effects |
| Description (156) | Compare retatrutide trial doses by week, weight loss versus placebo, side-effect rates and FDA status. Check what trial findings mean for vials sold online. |
| Robots | index, follow, max-image-preview:large |
| Canonical | https://www.dashnaiv.com/compounds/retatrutide |
| H1 / H2 / H3 | ['Retatrutide Dosage Chart, Weight Loss and Side Effects'] / 15 / 14 |
| Words (total / own prose / quoted) | 3974 / 3297 / 0 |
| Readability Flesch, grade, avg sentence: all | 18, 14.6, 15.5 |
| … own prose only | 16, 14.8, 15.5 |
| … quotations only | 0, 0.0, 0.0 |
| Keyword `retatrutide` | 81× (2.04%); title True, H1 True, first 100 words True |
| Links | 8 internal (2.0/1k words); 48 external {'doi.org': 4, 'www.fda.gov': 2, 'www.lilly.com': 1, 'cdn.clinicaltrials.gov': 1, 'pubmed.ncbi.nlm.nih.gov': 1, 'www.niddk.nih.gov': 1, 'investor.lilly.com': 1, 'clinicaltrials.gov': 1, 'www.ecfr.gov': 1, 'www.sportintegrity.gov.au': 1, 'www.accessdata.fda.gov': 1, 'europepmc.org': 33}; new-tab 48/48 |
| Formatting | {'tables': 8, 'captions': 8, 'quotes_with_cite': 0, 'abbr': 0, 'time': 71, 'details': 2, 'images': 1, 'bold_own': 7} |
| Footer links | ['/compounds', '/stacks', '/compare', '/tools', '/blog', '/cycles', '/glossary', '/about', '/about#tiers', '/about#review', '/privacy', '/contact', '/about#not'] |
| Dates on page | ['2026-09-29'] |

### H2 sequence

1. Retatrutide at a glance
2. Retatrutide side effects and safety
3. U.S. approval, compounding and product quality
4. Retatrutide weight loss in human trials
5. Reconstitution calculator
6. Retatrutide dosage chart and study schedule
7. Reconstitution and product formats
8. Retatrutide storage and shelf life
9. Who was studied and who was excluded?
10. How retatrutide works
11. When were weight and side effects measured?
12. Missed injection, warm shipment or uncertain exposure
13. Retatrutide versus tirzepatide and semaglutide
14. Frequently asked questions
15. Sources and updates

### Issues found

1. No named reviewer (JSON-LD `reviewedBy` absent). For a YMYL topic this caps every E-E-A-T factor; it is the launch blocker in Issue #3, not a content edit.
2. Own prose reads at Flesch 16 (avg sentence 15.5 words). Quotations are verbatim by policy; this measures only the text we wrote.
3. Internal links 2.0 per 1,000 words (guideline 3–5).
`nThe release-candidate build also passed all 78 calculator integration checks. The embedded calculator links to the existing Retatrutide calculator page. Browser verification passed at 1280, 390 and 360 px after that addition.
