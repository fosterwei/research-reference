# Content automation: the loop one page goes through

`docs/content-sop.md` describes the research that produces a page's intent map.
This document is the operating loop around it: brief, generate, audit, triage,
adjust, gate. It is written so that a person can run it by hand today and so
that it can be wrapped as a single command once it has run cleanly on a few
pages. Judgment lives in one step, triage, and that is the step to watch before
anything runs unattended.

## The loop

| Step | Tool | Input | Output | Exit gate |
|---|---|---|---|---|
| 0 | `scripts/fetch_evidence.py` | slug | record at `researched` | ledger non-empty, or a measured zero |
| 1 | `/seo-content-brief <slug or url>` | record, SERP, DataForSEO | `research/intents/<slug>.json` | every query has a `policy`; volumes measured or explicitly null |
| 2 | `scripts/draft_claims.py`, `npm run build`, PR | record + intent map | built page on a Vercel preview URL | validator passes |
| 3 | `/seo-content <preview url>` | the built page | `research/audits/<slug>-<date>.md`, part 1 | report saved, score recorded |
| 4 | triage (a person) | the audit | `research/audits/<slug>-<date>.md`, part 2 | every suggestion labelled |
| 5 | adjust at the right layer | the triage | commits | accepted items applied; rejected items have a written reason |
| 6 | gate | build | `measure_pages.py` reports; second `/seo-content` run | minimums met; exit audit compared to the first, not looped |
| 7 | human editorial review | the exact preview revision | dated confirmation and changelog entry | on compounds, verify the reviewer’s linked name, credential and review date in the byline and the matching editor in structured data |

Steps 1 and 3 are skills that already exist. Steps 0, 2 and 6 are scripts that
already exist. Steps 4 and 7 are people. Step 5 is whoever the triage assigns.

## Sequencing rule

Every page goes through every step, in order, and each step leaves its
artifact before the next begins. This is the requirement the site owner set
on 2026-09-24 after thirteen pages were written with stages 2 and 4 and the
audit skipped, and it is not negotiable for a page of any size.

- **Order is the point.** Stage 2 (competitors) and stage 4 (information gain)
  decide what a page must say. Done after the writing, they describe the page
  instead of shaping it; on the day they were backfilled they found three
  factual errors on live pages that doing them first would have prevented.
- **One page per pull request**, and the PR contains the page and its audit
  file with triage and exit run. A PR with a written page and no audit is
  incomplete by definition. Batching pages into one PR is where the loop was
  compressed before.
- **Artifacts, not memory.** Demand in the map; competitors in the map, scored
  or marked unfetched; information gain in the map; the guide in the record;
  the audit in `research/audits/`. `scripts/loop_status.py --strict` runs in
  CI and fails the PR when any is missing. It cannot check order, so the first
  two rules are held by whoever runs the loop.

## Step 1: the brief is the intent map

`/seo-content-brief` produces a brief in the conversation. Nothing downstream
can act on a conversation, so the brief is written to
`research/intents/<slug>.json` before anything else happens. Every part of the
brief has a field there: queries with volumes and policies, scored competitors,
the information-gain paragraph, the outline, and `open_actions` for anything
the research exposed in the record. The renderer reads that file at build time
(`src/lib/intents.ts`), so the brief is not advice about the page; it is part of
the page.

Rules for the map are in `docs/content-sop.md` stage 3. The short version:
three policies (`evidence-only`, `evidence-with-boundary`, `redirect`), every
query carries one, and `boundary` is reader-facing copy that opens the section's
lede, not an instruction to a writer.

## Step 2: generate

```bash
python3 scripts/draft_claims.py <slug> --force
npm run build
python3 scripts/validate_content.py
```

Then open a PR. Vercel posts a preview URL on it within a minute; that URL is
what step 3 audits. The page is audited before it merges, not after.

## Step 3: audit

Run `/seo-content <preview url>/compounds/<slug>` and save the full report as
part 1 of `research/audits/<slug>-<date>.md`.

**Vercel preview protection.** Preview deployments redirect unauthenticated
requests (302 to a Vercel login, `x-robots-tag: noindex`), so neither the skill
nor a crawler can read them. Either turn Deployment Protection off for preview
environments in the Vercel project settings, or set a protection-bypass secret
and pass it as `?x-vercel-protection-bypass=<secret>`. Until one of those is
done, audit the local build of the same commit instead:

```bash
npm run build
python3 scripts/audit_page.py <slug> --url <preview url>/compounds/<slug>
```

`scripts/audit_page.py` computes the same checks deterministically (meta,
structured data, who/how/why, E-E-A-T sub-scores, readability of our own prose
separately from quotations, links, formatting) and prints part 1 as Markdown.
The HTML is byte-identical to what Vercel serves for that commit; only response
headers differ. Record the headline score, the
E-E-A-T breakdown and every issue verbatim. Do not edit the report; the triage
in part 2 is where judgment goes.

## Step 4: triage, the step that carries judgment

`/seo-content` scores against general web standards. Some of what it recommends
contradicts this site's rules, some cannot be fixed by editing content, and
some is exactly right. Each suggestion gets one of five labels, written into
part 2 of the audit file as a table.

| Label | Meaning | Who acts | Example from the semaglutide audit |
|---|---|---|---|
| `accept-template` | fix in `src/`; applies to every page | engineer | invalid canonical; missing `datePublished` |
| `accept-record` | fix in one record's data | writer | FDA and WADA documents missing from a ledger |
| `accept-script` | fix in a script, then re-run for all records | engineer | the interactions regex matching statistical interaction |
| `reject-policy` | conflicts with `agent/AGENT.md` or `docs/design.md`; the reason is written down | nobody, but the reason is kept | shorten the quoted abstract sentences; add a dosing section |
| `defer-reviewer` | only the credentialed reviewer can resolve | reviewer | author byline; whether a suspect evidence row stays |

Two rules make triage honest. A `reject-policy` always names the rule it
conflicts with, so the next page's triage can see the precedent. And a
suggestion is never labelled `reject` because it is inconvenient; if the only
reason to reject is effort, it is `accept` with a later date.

## Step 5: adjust at the right layer

Pages are rendered from records, templates, the drafting script and the intent
map. There is no page to edit. The rule from `docs/design.md` applies: fix at
the layer that fixes every page.

| Problem in the audit | Layer |
|---|---|
| wording in our own prose (dek, ledes, FAQ answers) | template, or the intent map's `boundary` / `answer` |
| a source missing, a claim wrong, a suspect table row | record |
| a whole class of claims misdrafted | `scripts/draft_claims.py`, then re-draft all |
| sections in the wrong order, headings not in the searcher's words | intent map |
| readability of quoted sentences | none; quotations are verbatim by policy |

## Step 6: gate and exit

```bash
npm run build
python3 scripts/validate_content.py
python3 scripts/measure_pages.py --formatting <slug>
python3 scripts/measure_pages.py --intent <slug>
python3 scripts/measure_pages.py --write
python3 scripts/check_lastmod.py --write
```

`check_lastmod.py` fingerprints every page in the sitemap and compares it with
`research/lastmod.json`. A record page whose content changed needs a dated
changelog entry. Its date supplies lastmod. Compound pages keep the detailed
entry in the editorial record. A cosmetic change can be accepted with `--trivial "reason"`, which keeps the
date and logs why. Pages that print no date of their own, the hubs, trust
pages and calculators, are stamped with today's date by `--write`. CI runs it
without `--write` and fails when a page changed and its date did not.

Then `python3 scripts/loop_status.py`. It prints, for every page with written
sections, which stages have left an artifact: measured volumes, scored
competitors, an information-gain statement, an outline, uniqueness written to
the record, formatting minimums met, an audit with a triage table, and an exit
run. A page is not finished until its row is all yes. CI runs it with `--strict` after the build, so a page with written
sections and a missing stage fails the pull request. This exists because the
loop was compressed on thirteen pages in one day once it felt routine, and the
gap was found by asking, not by a check.

Then run `/seo-content` (or `scripts/audit_page.py`) once more on the updated build and add it to the
audit file as part 3, beside the first run. Compare; do not loop. Some
deductions cannot move until step 7: a page with no named reviewer scores low
on trust whatever its content does, and running the audit again will not change
that. The exit check exists to confirm the accepted items landed, and nothing
else. Confirm each one in the built HTML before its triage row says "done":
the first ipamorelin run wrote "done" for two items a mid-script abort had
skipped, and the merge carried the gap to `main`.

## Step 7: human review

The reviewer reads the identified preview, checks material claims against their sources and resolves the items assigned to them. For compound pages, follow the four-field byline and revision rules in [the content contract](content-contract.md#editorial-review-and-the-compound-byline). Record the actual confirmation in the handoff. Verify the linked name, credential and date on the rebuilt page and the same person in its Article metadata. A pharmacist's protocol review has its own sign-off. Existing indexing behavior is defined in `src/lib/site.ts`.

## Scheduled compound refresh

The active Codex workflow reads the [refresh queue](../research/plans/compound-refresh-2026-12-02.md) and the current contract from the repository. The lead assigns one compound at a time to `compound-research`, then `compound-drafting`, then `compound-audit`. Send corrections to drafting and have audit verify them on the rebuilt revision. Keep one branch and a dated audit per page. Resume an interrupted page before selecting another and check existing branches and PRs to avoid duplicate work.

If the official sources leave a route-specific dosage question open, research checks original community posts and hands over the dated permalinks and findings. Drafting records the search outcome and attributes each usable report under Dosage Chart & Schedule. Audit opens the originals and verifies each entry against the [community dose rules](content-contract.md#community-reported-doses-and-suggestions).

An audited preview with no unresolved material findings is ready for the human editor. Record its exact revision and link before starting the next page. Track editor confirmation, release and live verification separately. Use the established PR release path after authorization. Verify the deployed canonical, sitemap eligibility, byline and linked assets before recording a page as live.

When several approved page PRs are ready, merge them one at a time. Update each branch from the latest `main` and rebuild before release. If the generated `research/lastmod.json` conflicts, start with the current main manifest and retain the record changelogs and any documented same-day changes. Run `python scripts/check_lastmod.py --write`, rebuild and check the sitemap again. Verify that previously merged updates are still present. Compare the resulting guide, calculator example, chart and linked comparison with the preview the editor signed. If a material passage or figure changed, send that revision to the editor for confirmation.

## Audit file layout

```
research/audits/<slug>-<YYYY-MM-DD>.md
  # <Compound> audit, <date>
  Preview: <url>   Commit: <sha>
  ## Part 1: audit          (verbatim /seo-content output)
  ## Part 2: triage         (table: suggestion | label | reason | layer | owner)
  ## Part 3: exit audit     (second run, with a three-line comparison)
```

## What is out of scope

Commercial and transactional intent, per `docs/content-sop.md`. The audit may
notice that competitors cover purchasing; that observation is labelled
`reject-policy` with the scope rule as its reason.

## Running it as one command, later

Once the loop has run cleanly on three pages, steps 1 to 3 and 6 can be chained
into a single `/page <slug>` command that stops at step 4 and waits for a
person. Not before. The first three runs are where the triage precedents are
written, and an automated loop that starts before they exist will either
accept everything or reject everything.

## Changelog

- 2026-09-23 — Written. First run: ipamorelin, recorded in
  `research/audits/ipamorelin-2026-09-23.md`.
- 2026-09-24 — Drafter and fetcher fixes from the day's triage tables, with
  regression tests in `scripts/test_drafter.py` run by CI: sample sizes read
  through space and comma thousands separators (a 24,214-person meta-analysis
  was a trial of 214 on two pages); syntheses and commentaries classified from
  their titles rather than as trials; pharmacokinetic, usability, imaging and
  secondary-analysis designs labelled; compound names matched as whole tokens
  in a plausible case, so 113Cd-MT-II and SeMax no longer count; human rows
  where the compound was measured rather than administered carry a
  "(measured, not given)" suffix and an `administered: false` field, and the
  templates exclude them from human-study counts; comparison and stack
  records take only sentences naming every side as claims, admit
  meta-analyses labelled as such, and carry each side's largest human trials
  into their ledgers; registry `exclude_terms` reject alias homonyms; and
  the drafter never regenerates a record that has guide sections.
- 2026-09-24 — Automatic entity linking, the accept-template item every audit
  since ipamorelin had left open. `src/lib/entities.ts` links the first mention
  of each other record in a page's guide prose: never inside an existing link,
  a quotation, a heading or code; never the page's own subject; longest name
  first; one added link per target and at most ten per page. It adds 50 links
  across 28 pages, most of them comparison-table rows that were plain text.
  Measured by building with and without it.

  The audits' framing of the finding was wrong, and this is the correction.
  Every triage row called low internal-link density a template defect. It is
  not: across the 45 written pages, other records are named 132 times in guide
  prose and 110 of those were already linked by hand. Density stays near one
  link per thousand words because these are long single-subject pages that
  rarely mention siblings, and no template can invent a cross-reference that
  the writing does not contain. Future audits should record the density and
  stop proposing this fix.
- 2026-09-29 — Outbound links carry `rel="nofollow"`, on all 1,197 of them: the
  source ledgers, the ChEMBL identifier, the reviewer's profile and the handful
  of links on the about, contact and privacy pages. The site cites over a
  thousand papers and none of those citations passes ranking signal.
  `scripts/check_links.py` enforces it in CI alongside two checks that had no
  home before: every internal href resolves to a page in `dist/`, and every
  same-page anchor matches an id that page renders. Verified by injecting one
  fault of each kind into a built page and confirming the check fails.
- 2026-10-13 — Every sitemap lastmod now tracks its page's content. Before
  this, 35 of 55 records had drifted in two weeks, because a date only moved
  when someone remembered a changelog entry: nineteen compounds gained a
  calculator section and nineteen calculator pages were created on 12
  October, and all thirty-eight still claimed 29 September, so the calculator
  pages claimed a date before they existed. The nine hub and trust pages had
  no lastmod at all. Dates were backfilled from git history and changelogs,
  not from the build date, and `scripts/check_lastmod.py` now fails CI when a
  page's rendered content changes without its date moving. The 2026-09-30
  relabelling of the compare-table column was judged cosmetic and moved no
  dates; that decision is logged in `research/lastmod.json`.
- 2026-11-07 — The content contract was widened by the owner to cover dosing and
  protocol intent, which the site had declined since its first page. The
  mechanism is a protocol layer (`docs/content-contract.md`, "Protocol layer"):
  `attributes.protocol` on a record, rendered as three blocks that never merge,
  label dosing, regimens as studied, and a practical protocol synthesised from
  them in which every step names the rows it derives from. The section renders
  only where a record has a human regimen or a label, never from animal data,
  and the practical block is signed by the reviewer separately through
  `review.protocol_reviewed_at`; until then it carries an "awaiting pharmacist
  review" tag. `scripts/validate_content.py` enforces the basis rule and the
  provenance rule; `scripts/check_links.py` fails a build where any page still
  prints the old "nothing here is dosing advice" sentence or renders a protocol
  without the "not individual medical advice" notice. Every template and page
  that printed the old sentence now prints the new one. Piloted on retatrutide
  (five trial regimens, four practical steps) and tesamorelin (label dose with
  the document pending, two trial rows, two steps). What stays out of scope: a
  body-weight input that returns a dose, purchase links, supplier
  recommendations.
- 2026-11-07 — Structured data widened to match the page types. Compound, stack,
  comparison, calculator and tool pages now carry `BreadcrumbList`; compound and
  calculator pages carry `FAQPage` built from the same items the visible FAQ
  renders; the per-compound calculators and the generic reconstitution tool
  carry `HowTo` for the four-step reconstitution arithmetic, which is also
  printed on the page as a worked example so the schema mirrors visible text.
  Google stopped showing HowTo rich results in 2023 and limits FAQ rich results
  to authoritative sites, so these are eligibility and machine-readability
  changes, not a promised SERP feature.
- 2026-11-07 — Practical protocols rewritten from "research conclusion" to
  "actionable step". Every step now has `weeks` and `action`; the page shows a
  week-by-week table, action-first steps, and "Practical notes". Escalation
  timing and operational rules were pulled from open-access full texts:
  retatrutide's 4-week interval (pmid-38858523), survodutide's 24-week
  escalation and step-down allowance (pmid-42252333, pmid-39495965), LL-37's
  13-week schedule, amount per cm² and spacing (pmid-34687253), and the
  Tesomet diet pairing and heart-rate finding (pmid-35294397). Cagrilintide,
  AOD-9604 and tesamorelin had nothing further in open access; their steps
  were restructured only, and cagrilintide still states that its escalation
  is not in the sources. No source stated a missed-dose rule.
- 2026-11-07 — Protocol layer on four more compounds: ara-290 (5 regimens, 2
  steps, 1 note), ss-31 (8 regimens, 2 steps, 2 notes, injection-site detail
  from the MMPOWER-3 full text), thymosin-alpha-1 (7 regimens, 2 steps, 2
  notes, reconstitution from the TESTS full text) and cjc-1295 (4 regimens, no
  steps: every human dose is per kilogram in a pharmacokinetic study). The
  agents for ghrp-6, kisspeptin, dsip and melanotan-ii were stopped by model
  safeguards under two different models; those four are left for the owner.
- 2026-11-07 — Clipped quotations. The drafter cut claim values at 340
  characters and evidence-table outcomes at 220, leaving 271 visible "…" on
  live pages while the full sentence sat in `source_excerpt`. 264 values and
  197 outcomes restored from their own excerpts; `draft_claims.py` no longer
  clips; `validate_content.py` (`check_unclipped`) fails any extractive claim
  that ends in an ellipsis. Two "…" remain site-wide, both deliberate, on the
  contact page.
- 2026-11-07 — Species mislabels. `fetch_evidence.classify_from_text` read
  "Adult Honeybees" as a human study (the word "adults") and a cell-culture
  paper as human (donor "patients"). It now knows insects, fish, poultry,
  cattle and horses, and lets an in-vitro title outrank human words; three
  regression tests cover it. Relabelled: pmid-34571768 on BPC-157 (honeybees),
  pmid-38409346 on TB-500 (cultured cells), pmid-37874230 on FOXO4-DRI (rats,
  autopsy lungs alongside). A sweep of every evidence table for a human tier
  with a non-human design or species now returns nothing.
- 2026-11-07 — DSIP and kisspeptin excerpt choices. Human-trial rows that
  quoted a background or cell-line sentence now quote the human finding
  (pmid-7777652, pmid-33196464). The kisspeptin PCOS paper (pmid-31820802)
  had two rows quoting its rat models under a human label; they now quote its
  12-woman cohort, with n corrected from 20. A fezolinetant QT-modelling study
  (pmid-41109977) was removed from kisspeptin's evidence table: different
  drug. The guide's own fezolinetant comparison is unchanged.
- 2026-11-07 — ImageObject. Article markup on compound, stack, comparison and
  guide pages now carries `image` (og.jpg as an ImageObject, 1200×630) and
  `publisher.logo` (icon-512.png, 512×512); the homepage Organization logo is
  an ImageObject too. Helper: `imageObjects()` in `src/lib/site.ts`.
- 2026-11-08 — Protocol presented in dosing-guide style at the owner's request
  ("参照竞品内容样式，数据还是依据权威网站"). Quick-start box, schedule table
  with dose and basis, troubleshooting heading, and four dosing FAQ questions
  generated from the protocol claims (`src/lib/protocol.ts`), deduplicated
  against intent-map and record FAQs. Protocol H2s renamed to "X dosing guide:
  starting dose, titration and schedule" (retatrutide, the only multi-dose
  ladder), "X dosing guide: dose and schedule" (fixed-dose regimens) or "X
  dosing: what the human studies gave" (no practical steps). Competitor supply
  and vendor modules deliberately not copied.
- 2026-11-08 — Phase 3 regimens from abstracts: retatrutide TRIUMPH-OSA
  (pmid-42904878, NEJM 2026: 4, 9 or 12 mg weekly for 80 weeks) and
  survodutide SYNCHRONIZE-CN (pmid-42599381: 3.6 or 4.8 mg weekly for 76
  weeks). Added as regimens-as-studied rows with ledger entries; the signed
  practical protocols were not changed. The SYNCHRONIZE-CN full text returned
  HTTP 500 from Europe PMC three times, so its escalation scheme is still
  unread.
- 2026-11-08 — Calculator pages for compounds with a practical protocol show
  the reviewed schedule week by week with each single-figure dose converted
  to U-100 units at 2 mL in 2, 5 and 10 mg vials. A dose larger than the vial
  reads "more than the vial"; a range or concentration is not converted.
- 2026-11-08 — "Dosing at a glance" under the page's At a glance section: the
  first three quick-start facts and a jump link to the dosing guide, on the 14
  compounds with a protocol. A reader searching for the dose sees it without
  scrolling past the evidence sections. SYNCHRONIZE-CN full text still HTTP
  500 from Europe PMC.
- 2026-11-08 — Plain language replaces verbatim quotation (owner: "不要原文引用，
  原文引用不利于seo"). 1,423 extractive claims on 42 records gained `plain`,
  written to E-E-A-T rules modelled on how dosing-guide sites write evidence
  (study, population and size first; result with its own numbers; species or
  lab setting named; limit stated; no advice), each checked by
  `check_plain.py` before merge (numbers must come from the source; animal and
  cell claims must say so; banned advice words; 45-word cap). Pages show
  `plain` with numbered citation marks (`src/lib/cite.ts`) that link to the
  numbered Sources list; `source_excerpt` stays in the record, unrendered. 46
  quotations inside written prose were paraphrased with `{{cite:id}}` tokens.
  208 claims whose source turned out to say nothing about the compound
  ("Background:") are hidden from evidence displays and listed for the
  reviewer. ghrp-6, kisspeptin, dsip, melanotan-ii and cjc-1295 still show
  quotations: their rewrites were stopped by model safeguards; they are in
  `research/plain-pending.json`. Template wording moved from "quoted" to
  "cited", including the homepage H1 and the about page's method.
- 2026-11-08 — Posts signed: the owner confirmed all 21 posts were reviewed;
  each carries Adam Mirando, PharmD, 2026-11-08, and post reviewedBy markup
  now includes jobTitle and sameAs. `isIndexable` now requires a reviewer for
  posts too (written and signed), so an unsigned post will not be indexed.
- 2026-11-08 — Citation marks in written prose: 954 `{{cite:id}}` tokens
  added across 42 records by insertion only (text unchanged, verified by
  script); sections with marks went from 17 to 243 of 373. Unmarked by design:
  the page's own reasoning, general background, regulatory status, and
  statements whose study is not in the ledger (listed for the reviewer).
  `validate_content.py` now fails a token whose id is not in the record's
  sources. The pass surfaced and fixed five content errors: tesamorelin
  ("every human study enrolled people with HIV"), selank (Medvedev 2015 was
  an add-on to phenazepam, not antidepressants), IGF-1 LR3 (two findings from
  a sheep IGF-1 study), SLU-PP-332 (2026 row said oral), BPC-157 + TB-500
  ("nothing in people" despite a 17-patient chart review), and a wrong
  "without a placebo group" summary of the 2020 Selank/Semax imaging study.
- 2026-11-08 — Evidence labels corrected after verification: 22 claims across
  12 records (cell work, computational screening and enzyme assays labelled
  human or animal; phase 1 trials and trial protocols labelled in vitro; mouse
  and rat studies labelled human). A GHK-Cu review shown as evidence is now
  background only.
- 2026-11-08 — Headings and tables, after a side-by-side with the competitor
  (their H2s are "<compound> <search topic>" on every page; ours repeated 20+
  generic strings word for word across pages). `src/lib/headings.ts` rewrites
  generic headings on compound, stack and comparison pages into "<name> +
  topic" form ("Study durations" -> "<name> cycle length: how long studies
  gave it"; "Biomarkers measured in studies" -> "<name> blood tests and
  markers measured in studies"). Headings an intent map sets on purpose are
  untouched unless they are one of the generic strings. No H2 now repeats on
  three or more pages except Sources, Reference card, Related records and the
  changelog. Claim sections with three or more studies render through
  `ClaimTable.astro` (study, who, what it found with its mark, evidence tier),
  taking compound pages from 6-7 tables to 11-13.
- 2026-11-09 — Fixed sections and thin sections. Every "who should avoid"
  line on the site turned out to describe enrolment or design ("eligible
  participants were randomly assigned ..."), because the drafter's exclusion
  pattern matched the bare word "eligible". The pattern now needs exclusion or
  eligibility-criteria language (tests in `scripts/test_drafter.py`), the
  misfiled lines were removed (each source is still cited elsewhere on its
  page), and 22 real exclusions were written for 9 compounds from the trials'
  open-access full text (Europe PMC), each excerpt checked verbatim against the
  paper. Semaglutide and tirzepatide gained the EU label (EMA product
  information for Wegovy and Mounjaro) as a source: contraindication,
  pregnancy and breast-feeding or pancreatitis advice, and storage and shelf
  life. ClinicalTrials.gov, DailyMed and openFDA are unreachable from the
  build sandbox (TLS failure), so US labels and registry criteria still need
  fetching elsewhere. The five safeguard-stopped records were not touched.
  Compound pages with two or more one-finding minor sections (titration,
  cycle length, routes, dose per kg, interactions, timeline) now gather them
  into one "More <name> study details" section with H3s that keep the keyword
  headings and the anchors; side effects, who should avoid, blood tests,
  storage, regulatory status and reported use always keep their own H2.
- 2026-11-09 — Cycle-length hub and glossary, the last two structural gaps
  from the competitor comparison. `/cycles` (`src/lib/cycles.ts`) lists, per
  compound, the longest human course among its regimen rows and up to three
  plain-English study-duration findings, human first, each with a mark into
  the page's own Sources list. Single-dose sampling windows are not courses,
  and findings whose own wording says they give no treatment length are left
  out. Durations parsed from claim values are never shown (the parse picks up
  ages). `/glossary` (`src/lib/glossary.ts`) defines 47 terms in plain
  English as the site's own explanatory text, with DefinedTermSet markup and
  links to the records each term applies to. The footer no longer says claims
  are "quoted verbatim"; it has said the wrong thing since PR #105.
- 2026-11-09 — "Who should avoid" on every compound page, and glossary links.
  The 22 compound pages with no exclusion on record now carry the section as
  an honest absence: it says no trial or label on record defines who should
  avoid the compound, then lists what the record does hold (one regulatory
  line, cited, or the record's editorial line marked as such; the count of
  side-effect findings with a link; the populations its human regimens
  enrolled). Building it surfaced label debt: SLU-PP-332's only "human"
  evidence was a cell study on donor myoblasts (relabelled in vitro, tier now
  animal / preclinical), and nine findings in six records had correct labels
  but study lines still reading "human study" (corrected by hand). Written
  prose on compound, stack and comparison pages links the first mention of up
  to four glossary terms to /glossary (`glossaryLinker`, built on the record
  linker in `src/lib/entities.ts`).
- 2026-11-10 — Thin comparisons. BPC-157 vs TB-500, ipamorelin vs sermorelin
  and ipamorelin vs tesamorelin had three written sections each; each gained
  sections on side effects, doses in studies, cycle length and who should
  avoid, every statement about a study cited to a paper already on the
  compound pages. These three already had their SOP stage artifacts. On these
  reviewed pages the new sections carry `added_after_review` and render
  "Added on <date>, after this page's last review, and not yet reviewed", so
  the page's "Reviewed by" line never covers text the reviewer has not seen.
  Semaglutide vs tirzepatide gained the two head-to-head trials it was missing
  (SURMOUNT-5, SURPASS-2) as cited findings. Eight written sections drafted
  for it are parked in `research/drafts/semaglutide-vs-tirzepatide.guide.json`:
  the page has no intent map or audit, and stage 1 needs measured volumes,
  which could not be taken without DataForSEO. `loop_status --strict` caught
  this before merge. TB-500 label fixes found on the way: the 2025
  heart-attack trial is a randomized trial, not observational; its 7-day
  experiment is in mice; two lab-dish studies were labelled animal.
