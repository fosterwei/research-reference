# Content contract

This file defines page types, URLs, record states, evidence labels, and the editorial requirements for compound pages. `scripts/validate_content.py` and the Research Database plugin mirror the record rules. The compound-page outline and acceptance checks also apply to the rendered draft and are reviewed in preview.

## Programmatic pages

| Type | Folder | URL | Required unique value |
|---|---|---|---|
| Compound | `data/compounds/` | `/compounds/{slug}` | facts, evidence boundaries, references, related entities |
| Stack | `data/stacks/` | `/stacks/{slug}` | component evidence, rationale, limitations |
| Comparison | `data/comparisons/` | `/compare/{slug}` | decision matrix and audience-specific conclusion |
| Cycle | `data/cycles/` | `/cycles/{slug}` | source-backed duration context and uncertainty |
| Tool | `data/tools/` | `/tools/{slug}` | transparent formula, inputs, outputs, examples |

Compound pages were planned at `/protocols/{slug}` and renamed before indexing. Compound and stack pages may carry a **protocol layer** under the rules below. The existing `#protocol` section lives on the record URL and shares its record review. Preserve that fragment when presenting the protocol under the compound-page outline below.

### Search intent by page type

| URL | Primary answer |
|---|---|
| `/compounds/{slug}` | Give the compound-specific verdict, summarize dosage evidence in H2 06, timing in H2 11 and practical differences in the H2 13 comparison table. |
| `/compare/{slug}` | Own the detailed head-to-head comparison. Explain the decision across multiple criteria and the quality of evidence behind each difference. |
| `/cycles` | Own the cross-compound lookup for studied durations, follow-up and documented outcomes after treatment ended. This hub is the current Astro route. The cycle detail pattern above describes individual records if that route is added. |
| `/blog/{slug}` | Own a deeper single-question guide when it adds evidence or study-by-study detail, as in `/blog/cagrilintide-dosage`. |
| `/stacks/{slug}` | Own the rationale, compatibility, evidence and uncertainty for the named combination. |
| `/tools/{slug}` and `/calculators/{slug}` | Own the standalone calculation. A compound-specific calculator needs distinct, verified product or study context. |

Answer the compound question in place. Link from H2 06, 11 or 13 with descriptive text when an existing destination gives a deeper answer. Use the same division of intent in titles, descriptions and internal links.

### Structured data

The table records the JSON-LD emitted by the Astro templates. Use it to check rendered pages and review template changes.

| Page type | Current JSON-LD |
|---|---|
| Compound detail | `Article`, `BreadcrumbList`, and `FAQPage` when there are visible FAQ entries |
| Stack and comparison detail | `Article` and `BreadcrumbList` |
| Editorial guide or series page | `Article` for guides and `CollectionPage` for a series index, plus `BreadcrumbList` |
| Cycle hub (`/cycles`) | `BreadcrumbList` and `FAQPage` |
| Tool detail | `BreadcrumbList`, plus `HowTo` on the standalone reconstitution tool |
| Compound calculator detail | `BreadcrumbList`, `FAQPage` and `HowTo` |

Match breadcrumbs to the displayed trail and FAQ answers, steps, product details and editorial credits to what readers can see. Keep approval, study context and evidence labels explicit wherever the markup repeats a claim. Google has removed FAQ and HowTo rich results. Keep the visible answers and steps for the reader. [Google Search documentation updates](https://developers.google.com/search/updates) · [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

For future template changes, a medical reference page may add `MedicalWebPage` for the page and a sourced `Drug` entity when the page describes a specific drug. Include approval, formulation or dosing properties only where the exact claim is visible and supported. `CollectionPage` can describe a collection hub and `WebApplication` a working interactive tool. These are optional semantic types. [MedicalWebPage](https://schema.org/MedicalWebPage) · [Drug](https://schema.org/Drug) · [CollectionPage](https://schema.org/CollectionPage) · [WebApplication](https://schema.org/WebApplication)

## Compound page authoring

Use this for every new or substantially revised `/compounds/{slug}` page. A reader arriving for a dosage, safety, results, preparation or storage question should get an answer or reach it in one tap from the opening. Each section opens with the answer in plain English, immediately followed by the table, steps or comparison needed to use it. Put full study methods and secondary findings after the core answer.

### Editorial review and the compound byline

After the editor or an authorized site owner confirms that a named person reviewed the exact revision, display **Editorially reviewed by [name], credential · review date** under the title. Link the name directly to the reviewer's verified public LinkedIn profile. Use a semantic `time` with its ISO date. When the editor confirms a batch within one month and the individual completion day is unknown, record the batch confirmation date internally and set `review.review_date_precision` to `month`. Display **Reviewed by [name], credential · Month YYYY** and use `datetime="YYYY-MM"` wherever the page displays that review date. Omit the precision field or use `day` for a confirmed individual date. Sources & Updates lists the evidence and its verification dates. Keep dated revision notes in the compound record for editorial review, structured dates and the sitemap. Omit the change history and links to it from the rendered compound page. Cagrilintide is the reference implementation.

The human handoff records the compound, preview commit or revision, actual name, credential, LinkedIn profile and date the review was completed. Enter `review.reviewer`, `review.reviewer_credential`, `review.reviewer_url`, `review.reviewed_at` and `review.editorial_review_confirmed_at`. Set `review.editorial_review_revision` to the current `guide_revision`. Advance `guide_revision` for each material change, including a second edit on the same day. Preserve prior signed details in the dated history. A previous signature, a passing automated audit and a confirmed review of another compound do not establish who reviewed this revision.

The shared compound renderer shows the current byline only when the two revision identifiers match, both review dates match, the confirmation covers the latest change, and all four public fields are present. Emit the same person as `Article.editor`, with the credential in `honorificSuffix` and the LinkedIn URL in `sameAs`. An unsigned revision can enter the editor's preview queue. Keep historical reviews dated and keep protocol or clinical sign-off separate. Indexing continues to use the existing record-state and sitemap rules.

### Research before drafting

1. In `research/intents/<slug>.json`, capture the main entity intent and the material questions found in Google suggestions, related questions or search results. Record what people are trying to do, the best observed answer format and which H2, FAQ or related URL will answer it. Check safety and efficacy first, then access and goal fit, dosage and preparation, compatibility, cost, and storage. Include verified demand where available. Treat suggestions as evidence of a question and record unknown volumes as unknown.
2. Review the live compound page, the benchmark below and other relevant search results for missing questions and useful presentation patterns. Keep benchmark links in the research notes. For each major question, plan one concrete improvement, such as placebo rates next to side-effect frequencies, a comparison of arms from the same trial at the same time point using the same analysis, or separate actions for a warm pen and a mixed vial. Check related guides and tools for an answer they can own in more depth. Give the compound page a short answer and one descriptive link to that next step.
3. Research the answer outside the database even when the ledger is populated. Check current regulator records, the exact approved label and device instructions, full human studies and supplements, trial registries, and applicable stability data. Keep approved products, trial-supplied materials, and products sold for research distinct. Save each new source used in `sources[]` and verify numbers and instructions against the relevant figure, table, label section or protocol. Date and scope approval, compounding and sports status to the relevant jurisdiction or authority.
4. For every compound page, check current authoritative sources online for storage by format using the rules below, even when the local record already contains storage claims. Record which products, formats and sources were checked and the date of the check in the research notes.
5. For every compound with a dosage question, check the exact product label or the full human trial paper, supplement, protocol or registry for dose amounts and when they changed. Record the source, the published study weeks and whether the doses were planned or received. Choose the appropriate [dose figure](#dose-figures-and-chart-images). If those sources leave a reader’s route or formulation unanswered, research [community-reported doses and suggestions](#community-reported-doses-and-suggestions) before closing the question.
6. Hand off the intent map, sourced page draft with metadata and anchors, and the rendered preview for the checks below. Record what remains uncertain in the relevant answer and name what the reader can verify next. Target one clear metadata promise, and make sure the visible page delivers it. Treat the populated record as an evidence input and deliver a reader-facing synthesis with the formats in the outline.

### Benchmark and H2–H4 outline

The benchmark Cagrilintide page has 21 H2s. Its first seven surface the quick start, schedule, dosage lookup and preparation. The later sections provide side-effect rates, when to expect measurable results, storage, common problems and direct FAQ answers. The numbers below refer to the benchmark's H2 order as checked on November 30, 2026. Keep each user task covered even when two benchmark sections answer the same question. [Peptide Dosing Protocols benchmark](https://www.peptidedosingprotocols.com/protocol/cagrilintide)

The H2s and their order are fixed for applicable modules. Use the H3s below as examples of real reader questions and use H4s for subordinate formats, study arms or products only when the H3 needs them. The mobile and desktop tables of contents list visible H2s in body order. For new headings use the suggested anchors and preserve existing inbound fragments when adopting the outline on a live page. Keep a concise answer when there is material search intent and the evidence is limited, such as for a popular dose with no human data or a shelf life with no verified product data. Use a short subsection for closely related secondary questions. When a module is irrelevant to the compound or format and there is no material search intent, omit it and its navigation entry, and record why in the intent map. Keep the surviving modules in order.

| Order | H2 and anchor | H3 / H4 examples | Required answer and format | Benchmark decision |
| --- | --- | --- | --- | --- |
| 01 | Quick Answer `#quick-answer` | A separate reader situation only if it changes the answer. | State what the compound is, the main use people search for and its approval or research status. Follow with three to five short answers covering the strongest human result, a key safety fact and the most useful next step. Include dosing context when it changes the answer. Put one-tap links to Safety, Approval & Product Quality and Human Evidence alongside direct links to the applicable Calculator, Dosage, Reconstitution and Storage modules. | **Merge 1–2** facts and quick start into one opening. |
| 02 | Side Effects & Safety `#safety` | H3 Common side effects. H3 Serious symptoms or possible exposure. H3 Interactions & Stacking `#interactions-stacking`. H4 A named interaction or formulation when useful. | Lead with a sourced safety answer. When reported, use **event · compound group · comparator**, with formulation, study period and population beside the table. Explain serious events and discontinuation when they change the interpretation. Give a short **situation · what to do · who to contact** list for applicable warnings or exposure. Under Interactions & Stacking, check common drugs, hormones, peptide combinations or skincare actives for the relevant route. Name tested combinations and cover known interactions, warnings and evidence gaps. | **Keep 10.** Move safety up, add comparator rates and name common interaction questions. |
| 03 | Approval & Product Quality `#approval` | H3 Can it be prescribed or compounded? H3 Purity, Gray-Market Products & COAs `#purity-coa`. H3 Is it permitted in tested sport? H4 A relevant jurisdiction or governing body. | State product, jurisdiction, status and date checked. Distinguish approval, filing, trial access and compounding rules. When purity and sourcing are material, explain how a batch-specific certificate of analysis (COA) differs from a generic report. Separate identity, amount and purity results from sterility and endotoxin results. Limit each conclusion to the samples and methods shown. Name what official records can verify and what third-party test results leave unresolved. | **Keep 15.** Move it up and add the practical COA check. |
| 04 | Clinical Evidence & Research Gaps `#clinical-evidence` | H3 Does it work in people? H3 What we don’t know yet `#research-gaps`. H4 A primary study, population or route when needed. | Lead with the strongest applicable human result and comparator. Use **population · product or arm · time point · outcome versus comparator** for multiple results. Show a short, visible list of the gaps that change the answer, such as animal-only data, uncertain long-term safety or no results for a marketed route. Put secondary studies and methods after the answer. | **Keep 12.** Add a comparable result and visible research gaps. |
| 05 | Reconstitution Calculator `#calculator` | H3 Calculate concentration, volume and syringe units. | Embed the working Dashnaiv calculator after safety, approval and human evidence when readers search for vial, dilution or syringe conversions. State whether the tool is a general conversion or uses verified values for a named formulation. Link the section from the opening, the TOC and relevant FAQ. Link the form to the worked example and the example back to the first input. | **Keep 3.** Retain direct access from the opening. |
| 06 | Dosage Chart & Schedule `#dosage` | H3 Starting dose and schedule or Doses studied in humans. H3 Community-reported doses and suggestions, when sourced. H4 Individual approved products or distinct study arms where needed. | Lead with the applicable answer. Follow [Dose figures and chart images](#dose-figures-and-chart-images) on every compound page. For a qualifying trial timeline, show the step graph, visible HTML lookup, then exactly one standalone dosage chart image with a full-size link. For studies, explain when a target was assigned and when the study reported what participants actually received. Place sourced community accounts in a distinct block below the official and study material, with a citation for each account. Put times to measured outcomes under Timeline & Monitoring. | **Merge 4, 7.** Keep the schedule and dose lookup together. |
| 07 | Reconstitution & Product Formats `#reconstitution` | H3 Which product do I have? H3 Can I use bacteriostatic water, and how much? H3 Reconstitution calculator worked example `#calculator-example` when the tool is embedded. For other routes, use an H3 such as Oral formulations and use, Nasal device and first use, or Topical formulations and application. H4 A device or formulation with materially different instructions. | Say whether mixing is needed and for which product. Put **what you have · what to do now** in a short lookup table. For a verified preparation, show the exact product, required supplies, diluent, amount and resulting concentration where specified. Follow with a numbered sequence from the label or device instructions. Where verified instructions are unavailable, answer the common diluent and volume question directly, then give the action for an unopened vial, a mixed vial or a possible exposure where relevant. Follow the product guidance with the calculator module’s worked-example table when the tool is embedded. Use the route guidance below for non-injectables. Link to the storage answer where it serves a distinct task. | **Merge 5–6.** Keep the preparation lookup and applicable supplies. Drop shopping links. |
| 08 | Storage & Handling `#storage` | H3 Storage before and after opening, by format. H4 A product or handling problem when it changes the answer. | Use **product and state · temperature and shelf life · next step**, with a citation in every row. Give exact verified values for the named product and state what starts each time limit. Cover shipping or other temperature excursions when relevant. Follow the source and evidence-gap rules below. | **Keep 13** and move it next to preparation. |
| 09 | Indications & Who Should Avoid It `#eligibility` | H3 Who was studied? H3 Who should avoid it? H4 Pregnancy or a named population when supported. | Show approved indications and contraindications by product. For investigational compounds, describe the studied population and consequential trial exclusions. Put trial enrollment criteria and approved contraindications under distinct labels. Use a short applicability table or bullets when readers need to compare groups. | **Keep 9.** Show whose evidence it is and what changes the answer. |
| 10 | What It Is & How It Works `#mechanism` | H3 How is it different from a related class? | Give a plain-English definition and make the mechanism useful, such as explaining a class difference, route question or goal. Add a small mechanism comparison when it resolves a question. Keep observed outcomes under Clinical Evidence. | **Keep 8.** Put the relevant explanation before technical detail. |
| 11 | Timeline & Monitoring `#timeline` | H3 When were results measured? H3 What was monitored? H4 Blood tests or follow-up intervals where a source supports them. | Use **time point · what was measured · what the result can tell you**. Describe trial endpoints in their original context. Clinical monitoring and test timing require an applicable label or guideline. When people search for a cycle, answer with the documented duration and explain what it represents. | **Merge 11, 18.** Preserve bloodwork as a subsection when useful. |
| 12 | Troubleshooting `#troubleshooting` | H3 Missed dose. H3 A device, storage, or preparation problem. | Use **what happened · next action · what to have ready**. Cover applicable high-friction situations such as a missed dose, uncertain product or wrong amount. Use label instructions for the exact approved product, the study team for trial materials and appropriate care or poison advice for potential exposure. Link back to the source section if the details already appear there. | **Keep 14.** Turn common mistakes into next steps. |
| 13 | Comparisons & Related Reading `#comparisons` | H3 `{Compound} vs. {named alternatives}`. H3 What did a direct comparison find? H4 A specific alternative when needed. | Lead with the practical difference. Use a compact table when readers need to compare multiple options on the same attributes. Put matched human outcomes in a study-specific table. Cover cost and alternatives when supported. Link compatibility questions to Interactions & Stacking and fuller comparisons to the relevant compound, product or comparison URL. | **Merge 16–17, 21.** Remove duplicate related lists and affiliate destinations. |
| 14 | Frequently Asked Questions `#faq` | H3 Each question in a reader's own terms. | Answer in the first sentence and add a link or citation if it helps resolve the question. Prefer unanswered specifics or direct search variants such as a starting dose, a reconcilable number, a missed dose, or after-mixing storage. Reuse the underlying facts and source from the section that owns the answer. | **Keep 19.** Cover actual gaps and use question headings. |
| 15 | Sources & Updates `#sources` | H3 Sources. | Keep a numbered ledger with identifiable source and date, and link key facts to the originating document. Show when the evidence was checked and who reviewed the revision. | **Keep 20.** Add per-claim citations and review details. |

#### Oral, nasal and topical formats

Under H2 07, identify the exact formulation and use its own instructions when available. Under H2 08, state what changes after opening or first use and when any use-by clock starts.

| Route | H2 07 product and use questions | H2 08 storage questions |
|---|---|---|
| Oral | Which tablet, capsule or liquid is this? What do the applicable instructions say about taking it, food and handling? | Does the exact product need its original container or moisture protection? Does an opened liquid have a verified use-by time? |
| Nasal | Which spray or device is this? What do its instructions say about first use, priming or cleaning? | How should this device be stored before and after first use? Is there a documented discard point? |
| Topical or cosmetic | Which vehicle, concentration and application site do the product directions cover? Link compatibility questions to Interactions & Stacking. | What does the product say about temperature, light or use after opening? |

For formats with no material reconstitution or syringe-conversion question, omit the calculator, worked example and associated jumps and TOC entry under the existing module rule.

#### Storage evidence by format

1. **Check each relevant format.** Start with the current regulator-approved label or official product information for the relevant market and the exact package or device instructions. For investigational products, check public study protocols or trial handling documents. Where labeling or trial instructions give no public answer, look for primary stability data on the exact finished formulation and package. Cover injectable, oral, nasal, topical and other routes when a product exists, has been studied or is a material search question. Identify the product, formulation, package or device, and strength where it changes the answer.
2. **Report the exact verified conditions.** Use one row per product and storage state when the answer changes. Give the exact temperature or range with units, shelf life or discard limit, and any relevant restrictions on light, moisture or freezing. Distinguish unopened expiry from time out of refrigeration and the limit after first opening, puncture, first use or mixing. State the event that starts each clock. If the source gives only an expiry printed on the package, direct readers to that date. Preserve the source's scope and any conditions on temperature excursions or return to refrigeration.
3. **Cite each row at the point of use.** Link to the exact label section, device instruction, trial document or stability study that supports the row's values and conditions. If only some details are verified, publish those and identify the specific gap. For a format with no verified public conditions, state which values were unavailable in the sources checked, cite what the relevant regulator record or trial document establishes, and explain what would verify the missing value. Regulator stability guidance can explain which tests are needed for that format. Product-specific values require evidence for that exact formulation, package and state, so a value for another route, brand or package cannot fill the gap. Where useful, give the reader a next step such as checking the package label or contacting the pharmacist or study team.

### Calculator module

The competitor embeds PepPal just after Quick Start and links to it from the preparation guide and FAQ. The form groups vial mass, liquid volume and target mass, then updates a prominent syringe reading with volume and concentration alongside it. Use the same quick feedback and jump links with Dashnaiv's calculator. In body order, place it after Safety, Approval & Product Quality, and Clinical Evidence & Research Gaps. [Competitor calculator section](https://www.peptidedosingprotocols.com/protocol/cagrilintide#peppal-reconstitution-calculator)

Embed `src/components/Calculators.astro` with `slug="reconstitution-calculator"` and `headingLevel={3}`. Its calculation uses `src/lib/reconstitution.ts`. Show labelled inputs for vial mass, diluent already added, mass per draw with a mg/mcg switch, syringe scale and capacity. Make volume and syringe units the prominent result, with concentration and whole draws below. Offer Reset and link to `/tools/reconstitution-calculator` as the standalone version. Keep the form and formula near the top of the section and keep results available without an account or email.

Use one visible HTML table under `#calculator-example`. Put it below the vial lookup and diluent answer in Reconstitution & Product Formats. If that section is omitted, put the table below the form. Link from beside the form to the table and from the example to the calculator’s first input. Give the table a caption and row and column headers.

List the inputs in form order with their units and selections **vial size (mass in vial) · diluent volume · mass per draw and its mg or mcg setting · syringe scale · syringe capacity**. Group the result rows below the inputs and show the arithmetic for **concentration · volume to draw · syringe units on the selected scale**. Explain that the same volume gives a different unit reading on a different scale. Tell readers which rows to enter and which results to compare.

| Page situation | What to show |
| --- | --- |
| The exact product and intended calculation are verified | Name the product and formulation. Cite the label and identify the source of each product-specific value, such as the labelled final concentration after preparation or the device instructions. Keep prescription inputs blank. Use product-specific settings only when supported by the exact label and device. |
| Conversion is a material search question and product-specific instructions are unavailable or the product is ready to use | Embed the same working tool as a general conversion with `startWithExample={false}`. The vial mass, diluent volume and target mass start blank. Label the table as a fictional practice example and keep it visibly separate from product instructions. Give one source-backed sentence about the product next to the form and link to preparation or troubleshooting as appropriate. Keep trial targets in the dosage chart. |
| Calculation has no material search intent for the compound or format | Omit the Calculator H2, worked example and their links, and record why in the intent map. |

The worked example must reproduce the displayed result and units. Check blank and invalid values, mg/mcg switching, scale and capacity changes, and clearing or recalculating when inputs change. Show the existing capacity and small-draw messages in the output panel and expose changes to assistive technology. A separate compound-calculator URL must add verified product-specific value and have a distinct search purpose.

Follow the link to `/calculators/{slug}` during the audit. When the companion has no applicable mass for its syringe chart, its form also starts blank and resets to blank. Use a fictional material for the arithmetic example. State the product's actual route beside its study references. Check the visible introduction, title, FAQ and structured data for any wording that presents the example as preparation instructions for that product.

### Comparison tables

Put one sentence answering the reader's main decision above the first table. Use an H3 with the actual names readers compare. Put one compound, formulation or product per row and choose two or three columns that could change the reader's decision, such as approved use and jurisdiction, route, mechanism or strength of evidence. Link the row to the relevant page and cite regulatory claims to the label or regulator. A single distinction can be answered in a sentence.

When a direct study supplies outcome numbers, give the study its own compact table. Name the study, population, time point, outcome and analysis in the caption, headers or attached note. Include the relevant comparator and cite the exact figure or table. Use the same analysis for all rows. If studies differ, explain what each measured and keep its result with its own study context. Avoid ranking independent trials by their headline percentages. Identify when a trial used a combination so readers can distinguish it from evidence about a single ingredient.

Render both formats as visible HTML tables with captions and column and row headers. Check readability at 360–390 px without page-wide horizontal scrolling. Put a descriptive link to the dedicated comparison near the outcome it expands.

### Format and acceptance checks

Use the following checks on the rendered preview. Mark each pass or revise, and identify the failing section when revisions are needed.

| Area | Pass condition |
| --- | --- |
| Intent and order | Each priority query in the intent map has an answer at its assigned destination. A reader can reach the decision sections and calculator from the opening. Safety, approval and evidence precede the calculator in the body and both TOCs. Navigation targets resolve, and the page has one compound H1 with H3–H4 in hierarchy. |
| SEO | The title and H1 name the compound and the main questions the page resolves. The description tells readers what they can verify. Keep the main query close to the compound name and check the rendered title and description against the metadata guidance and the visible page. Internal links make the role of the compound page, any deeper guide and any applicable tool clear. Check the intended canonical and indexing status separately from the draft preview. |
| GEO and source verification | A key passage or table copied on its own still identifies the compound, product or arm, and population, time point, comparator and analysis where relevant. Give the reader the primary citation at the answer, table caption or row and keep the essential text in readable HTML. Check important numbers against the exact source location. Keep numeric comparisons within one analysis and label cross-trial context. |
| Format and reading experience | The answer comes before background in each H2. Use a table for comparisons, short numbered steps for a verified sequence, and scenario rows for problems. Tables have descriptive captions, meaningful headers, and units beside the data. At 360–390 px and on desktop, a reader can find a number and its comparator, find the matching storage scenario and follow a citation without page-wide horizontal scrolling. Keep the first answer visible without opening a disclosure. |
| Product scope and review | Approved instructions name the exact formulation, route, indication and label. Trial summaries identify the study and arm and describe what happened. A product-specific calculator requires verified inputs for its intended use. Where retail-vial instructions cannot be established, the page answers that specific question and gives the relevant next contact or verification route. Any review credit covers the current revision. |
| Storage by format | The dated research notes show which authoritative sources were checked for each relevant format. Every rendered row carries a citation. Check the exact product, package, storage state, temperature, shelf life and start of each clock against the cited source. Rows with partial or unavailable data identify the specific gap and cite what their source establishes. |
| Dose provenance | When a priority dosage question lacks an applicable label or human regimen, check the intent notes for the community search and its outcome. Open each cited original. Verify who used or proposed the amount, its route, units and timing. Each community row identifies itself when excerpted. Check the study and label lookups, dose images, Quick Answer, calculator and JSON-LD for misplaced community values. |
| Dose figure and chart image | Check that the evidence supports the chosen display. When a trial timeline qualifies, verify the order **step graph → HTML lookup → standalone image** and compare all study weeks, group labels, amounts, units and increase markers with the cited source. Confirm that the semantic table and image load without JavaScript, the SVG opens at full size, the caption citation works, and the `img` has descriptive alt text and intrinsic dimensions. Check readability on desktop and at 360–390 px without page-wide scrolling. For other cases, verify the applicable fallback and check that there is no broken image or full-size link. |
| Structured data | Parse the JSON-LD and check it against the page-type inventory. Verify that titles, breadcrumbs, FAQ answers, steps and claims match the applicable visible content. |
| Product quality, combinations and gaps | When applicable, the COA answer distinguishes a matching batch and each test's scope, the stacking answer distinguishes studied combinations from unverified pairings, and readers can see the main research gaps without opening a disclosure. |
| Calculator | The opening, both TOCs and relevant FAQ link to the same Calculator H2. Check both links between the form and the worked example, including keyboard focus. Enter the table inputs and confirm that the live concentration, draw volume and syringe units match the table. Check that the table fits on mobile without page-wide horizontal scrolling. Check recalculation, incomplete and invalid inputs, unit switching, scale, capacity and Reset. For a general conversion the amount fields start empty and the product-specific note remains visible beside the form. |
| Comparisons | Readers can identify each option and its practical differences at a glance on desktop and mobile. Numbers presented as a direct comparison share one study, population, time point and analysis. The citation opens the supporting figure, table or label, and the caption and headers still explain the comparison when read on their own. |
| Page-specific value | The draft gives a concrete reason to use this page beyond the shared outline, such as a better matched comparison, a clearer product decision or a practically significant explanation of a commonly misquoted number. The reader can point to where the improvement appears. |

Google's generative search guidance places crawlability, index eligibility and helpful, distinctive content under the same search fundamentals. The GEO check above evaluates whether the answer can stand on its own and be traced back to a source. [Google Search Central on generative search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Google Search Central on helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

### Worked example for Cagrilintide

- **Standalone preview title** `Cagrilintide Dosage, Reconstitution & Safety`. The full site suffix would exceed the template’s 60-character threshold.
- **H1** `Cagrilintide Dosage, Reconstitution & Safety`
- **Description** `See cagrilintide doses studied in humans, weight loss versus placebo, and side effects. Check U.S. approval, whether study pens need mixing, and what to do with a research vial.`
- **Opening jumps** Side effects · Approval & vial quality · Does it work? · Calculator · Dosage chart · Vial mixing · Storage

**H2 Quick Answer**

Cagrilintide is an investigational weight-loss drug. Standalone cagrilintide has no FDA-approved starting dose. [FDA cagrilintide status](https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss)

- **Does it work in people?** In REDEFINE 1, adults with obesity or overweight and a related complication, without diabetes, lost an estimated 11.5% of body weight with cagrilintide alone at 68 weeks versus 3.0% with placebo. [REDEFINE 1, Figure 1](https://mediacenteratypon.nejmgroup-production.org/NEJMoa2502081.pdf#page=9)
- **What side effects were common?** REDEFINE 1 recorded digestive adverse events in 54.0% of the cagrilintide-only group versus 39.9% of the placebo group during treatment. [REDEFINE 1, Table 3](https://mediacenteratypon.nejmgroup-production.org/NEJMoa2502081.pdf#page=11)
- **Already have a vial?** Leave research powder unmixed and use the reconstitution lookup for your product or situation.

**H2 Side Effects & Safety → H3 Interactions & Stacking**

Place the cagrilintide and placebo rates side by side. Explain that REDEFINE 1 tested CagriSema as one trial product, and state what remains unknown about adding separately obtained cagrilintide to semaglutide or tirzepatide. [REDEFINE 1, Methods and Table 3](https://www.nejm.org/doi/full/10.1056/NEJMoa2502081)

**H2 Approval & Product Quality → H3 Purity, Gray-Market Products & COAs**

Give the U.S. status first. Use a short table to show what a matching batch number, an identity or purity result, and separate sterility and endotoxin results can each establish. [FDA cagrilintide status](https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss) · [FDA Q6A guidance, sections 3.2 and 3.3.2](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q6a-specifications-test-procedures-and-acceptance-criteria-new-drug-substances-and-new-drug-products)

**H2 Clinical Evidence & Research Gaps**

**H3 What we don’t know yet.** Give a visible answer on safety beyond trial follow-up and whether the findings apply to vials sold online. [REDEFINE 1, Methods](https://www.nejm.org/doi/full/10.1056/NEJMoa2502081) · [FDA cagrilintide status](https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss)

**H3 Why do some sources say 11.8%? → H4 How the two analyses differ.** In REDEFINE 1, the analysis that accounts for participants stopping treatment estimated 11.5% average weight loss with cagrilintide alone and 20.4% with the combination. The analysis that assumes assigned treatment continued estimated 11.8% and 22.7%, respectively. Use one pair consistently when comparing treatments. [REDEFINE 1, Figure 1](https://www.nejm.org/doi/full/10.1056/NEJMoa2502081)

**H2 Reconstitution Calculator**

Use the form for general conversions from known values. REDEFINE 1 used a prefilled cagrilintide pen, and the reviewed sources give no verified mixing instructions for powder sold online. [EU REDEFINE 1 product record, section D.3.4](https://www.clinicaltrialsregister.eu/ctr-search/trial/2020-005435-75/ES) · [FDA cagrilintide status](https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss)

**H3 Calculate concentration, volume and syringe units**

Embed the working Dashnaiv calculator with blank amount fields. Link to `#calculator-example` from beside the form and put the standalone calculator link after the form.

**H2 Dosage Chart & Schedule**

**Figure.** Show the five planned dose paths in the 26-week phase 2 trial. The schedule kept two groups at their starting doses and assigned the other three groups to reach their targets at study weeks 2, 4 and 6. Place the original step chart above the HTML lookup, then embed the standalone dosage chart image with an arrow at each planned increase. Keep the outcome table below the schedule, with its own citation. [EU Clinical Trials Register](https://www.clinicaltrialsregister.eu/ctr-search/trial/2018-001945-14/results) · [Lau et al., 2021](https://doi.org/10.1016/S0140-6736(21)01751-7)

**H3 What does the dose shown in studies mean?** REDEFINE 1 assigned a weekly target to the standalone cagrilintide group and allowed dose flexibility. [REDEFINE 1, Methods](https://www.nejm.org/doi/full/10.1056/NEJMoa2502081)

| Study group | Target and route | When outcomes were measured |
| --- | --- | --- |
| Cagrilintide alone in REDEFINE 1, adults without diabetes | 2.4 mg once weekly by subcutaneous injection | Week 68 |
| Placebo in the same trial | Matched placebo injection once weekly | Week 68 |

**H2 Reconstitution & Product Formats**

Lead with the answer. Leave research powder bought online unmixed. The REDEFINE 1 study pen came filled with liquid. Give each situation one next action. [EU REDEFINE 1 product record, section D.3.4](https://www.clinicaltrialsregister.eu/ctr-search/trial/2020-005435-75/ES) · [FDA guidance on unapproved products](https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss)

| What you have | What to do now |
| --- | --- |
| Unmixed powder bought online | Keep it sealed and unused. Have the label and packaging available if you ask a pharmacist about identification or disposal. |
| Vial already mixed | Set it aside. Record what was added and when. Link to Storage and Troubleshooting. |
| Already injected a vial bought online | Link directly to possible exposure guidance under Safety. |
| Prefilled study pen | Follow the trial team’s instructions. Contact the team if the label or device is unfamiliar. |

**H3 Can I use bacteriostatic water, and how much?** The reviewed sources give no verified diluent or volume for powder sold online. The bacteriostatic water label points to the drug manufacturer’s directions. [DailyMed, Bacteriostatic Water for Injection, Precautions](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=87d6e9dc-fe3b-4593-ac9a-d7493d1959c7)

**H3 Reconstitution calculator worked example** `#calculator-example`

Practice with a fictional vial. Enter the first five rows in the calculator, then compare its results with the last three rows. Link to the first calculator input `#r-mass`. In the rendered preview, use **Example inputs and expected results** as the table caption.

| Calculator field or result | Worked example |
| --- | --- |
| Vial size (mass in vial) | 4 mg |
| Diluent added (volume) | 1 mL |
| Mass per draw | 200 mcg (0.2 mg) |
| Syringe scale | U-100 (100 units/mL) |
| Syringe capacity | 1 mL |
| Concentration | 4 mg ÷ 1 mL = **4 mg/mL** |
| Volume to draw | 0.2 mg ÷ 4 mg/mL = **0.05 mL** |
| Syringe units | 0.05 mL × 100 units/mL = **5 units on U-100** |

Syringe units describe the volume on the selected scale. The same 0.05 mL reads 2 units on U-40. [FDA example of a U-100 syringe reading](https://www.fda.gov/drugs/human-drug-compounding/fda-alerts-health-care-providers-compounders-and-patients-dosing-errors-associated-compounded)

**H2 Storage & Handling**

**H3 Storage before and after opening, by format**. The REDEFINE 1 registry identifies the prefilled study pen. The December 1, 2026 review found no public product label or stability data establishing storage temperatures or shelf life for oral, nasal or topical cagrilintide. [EU REDEFINE 1 product record](https://www.clinicaltrialsregister.eu/ctr-search/trial/2020-005435-75/ES) · [Drugs@FDA](https://www.accessdata.fda.gov/scripts/cder/daf/)

| Product and state | Verified temperature and shelf life | Next step or evidence needed |
| --- | --- | --- |
| REDEFINE 1 study pen arrived warm or froze | The public trial record identifies the pen. It gives no temperature excursion limit. | Ask the study team about that pen. Have the label, delivery time and temperature history ready. [EU REDEFINE 1 product record](https://www.clinicaltrialsregister.eu/ctr-search/trial/2020-005435-75/ES) |
| Unopened research powder | No verified storage temperature or expiry for human use in the sources reviewed. | Keep the vial sealed and unused. A seller's ship date gives no information about how long the finished product stays stable. [FDA warning letter on cagrilintide sold for research](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/summit-research-peptides-695607-12102024) |
| Research vial bought online and already mixed | No verified use-by time for the finished mixture in the sources reviewed. | Set it aside. Keep the vial label and record what was added and when. Link to Safety if someone already used it. [FDA guidance on unapproved products](https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss) · [EMA in-use stability guidance](https://www.ema.europa.eu/en/scientific-guidelines/use-stability-testing-human-medicinal-products) |
| Oral tablet, capsule or drops | No verified temperature or shelf life for these cagrilintide formats. | Any after-opening claim needs evidence applicable to the finished product and its packaging. [EMA guidance on bottled tablets and capsules](https://www.ema.europa.eu/en/human-regulatory-overview/research-development/scientific-guidelines/quality-medicines-questions-answers-introduction/quality-medicines-questions-answers-part-2) · [EMA in-use stability guidance](https://www.ema.europa.eu/en/scientific-guidelines/use-stability-testing-human-medicinal-products) |
| Nasal spray | No verified temperature or after-opening discard date for cagrilintide spray. | Look for stability data that cover the finished spray, bottle and pump. [FDA nasal spray guidance, section III.H](https://www.fda.gov/media/70857/download#page=32) |
| Topical cream or gel | No verified temperature or after-opening discard date for cagrilintide cream or gel. | Look for data on the finished formulation in its own package, including after opening when applicable. [EMA topical medicines guidance, section 4.4](https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-quality-equivalence-locally-applied-locally-acting-cutaneous-products_en.pdf#page=13) |

**H2 Comparisons & Related Reading**

**H3 Cagrilintide vs. semaglutide, tirzepatide, and retatrutide**

Lead with the approved weight-management options in the U.S. Show the mechanism and approval status for cagrilintide, semaglutide, tirzepatide, retatrutide and CagriSema in the first table. Cite the specific approved products Wegovy and Zepbound. [Wegovy prescribing information](https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b) · [Zepbound prescribing information](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b)

**H3 How much weight did people lose in the same trial?**

Use the four arms from REDEFINE 1 and the estimates from Figure 1A. The result caption names week 68 and adults with overweight or obesity and without diabetes. Link to `/compare/cagrilintide-vs-semaglutide` for the fuller comparison. Cover REDEFINE 4 in a short answer about CagriSema versus tirzepatide and name the combination explicitly. [REDEFINE 1, Figure 1A](https://mediacenteratypon.nejmgroup-production.org/NEJMoa2502081.pdf#page=9) · [Sponsor-reported REDEFINE 4 results](https://www.novonordisk.com/content/nncorp/global/en/news-and-media/news-and-ir-materials/news-details.html?id=916501)

## Editorial posts

Posts live in `data/posts/` and publish at `/blog/{slug}`. They must add interpretation beyond the programmatic pages they link to.

Categories: Research, Evidence, Safety & Regulation, Methodology, Industry News, Reviews.

### Guide series: index → pillar → sub

A post can belong to a guide series, which arranges posts as a three-level tree for readers and
search engines. Rendered by `src/layouts/GuideV2.astro`; rules in `src/lib/guides.ts`; checked by
`scripts/validate_content.py`.

| Field | Meaning |
|---|---|
| `series` | Series key shared by every page in it (`cagrilintide`) |
| `role` | `index` (exactly one per series), `pillar` (one per topic) or `sub` |
| `parent` | Path of the page above. A pillar's parent is the series index; a sub's parent is a topic pillar. A pillar may be an existing record page (e.g. `/stacks/cagrisema`) |
| `topics` | Index only: ordered `[{label, pillar, blurb?}]`; every topic pillar must exist |
| `order` | Reading order among siblings |
| `topic`, `short_title` | Topic label shown on the page; short name used in breadcrumbs |
| `about` | Record paths the post is about; those records list it under "Related records" |
| `sections` | `[{id, heading, lede?, html}]`, the written body, one H2 each |
| `faq` | `[{question, answer}]` |
| `seo` | `{title, description}`. The validator warns above the editorial length targets. |

Citations in `body`, `excerpt`, `sections` and `faq` are written `[[n]]`, where n is the 1-based
position of the source in `sources[]`; the page renders a superscript `[n]` linking straight to
that source. Every marker needs a source and every source needs a marker. External links in prose
appear only through markers, so the nofollow policy holds. Each page renders visible breadcrumbs
and `BreadcrumbList` JSON-LD, links up to its parent, and lists its children (pillar) or siblings
(sub). Guide posts with `sections[]` go through the same content loop as record pages
(`research/intents/<slug>.json`, an audit with triage and exit run; `scripts/loop_status.py`).

## Record states

`discovered` → `researched` → `draft` → `reviewed` → `published` → `stale` → `retired`

- `draft`, `reviewed` and `published` records are eligible for indexing. The shared page and sitemap gate in `src/lib/site.ts` also requires a written guide and named reviewer for compounds, stacks and comparisons, or written sections and a named reviewer for posts. Tools use the status gate alone.
- `reviewed` marks formal review status. A record can meet the indexing gate while its status is `draft`.
- Every non-editorial claim cites at least one source; editorial claims are labelled as such on the page.

## Evidence labels

Use these exact values in `evidence_tier` and in every claim's `evidence_label`:

| Label | Meaning |
|---|---|
| `approved-label` | Statement from an approved product label or regulator |
| `human-clinical-trial` | Interventional human trial |
| `observational-human` | Cohort, case series, registry, or survey in humans |
| `animal-preclinical` | Animal study |
| `mechanistic-in-vitro` | Cell, tissue, or mechanistic work |
| `community-reported` | Anecdotal or community protocol; never presented as clinical fact |
| `editorial` | Written from general knowledge, not from a ledger source: mechanism, history, class context, regulatory status, what is commonly reported. Marked on the page as editorial synthesis; may carry `pending_source: true` when a known document is still to be added |

## Protocol layer

Use `attributes.protocol` as the source of truth for structured dosage rows, schedules and
practical notes rendered for a compound or stack. The Dosage H2 defines the user question and
opening answer. Use the same underlying claims for the table and related FAQ answers.
A preview may stage newly sourced rows. Reconcile those rows with `attributes.protocol`
before the revision goes live. Each protocol row is a claim whose `fields` describe a regimen:

| Field | Meaning |
|---|---|
| `phase` | Where in the regimen this row sits: `start`, `step`, `maintenance`, `cycle`, or `single` |
| `dose` | As the source states it, with unit |
| `frequency` | As the source states it |
| `route` | As the source states it |
| `duration` | How long this phase ran or runs |
| `population` | Who the source gave it to |

Three provenances are allowed, rendered as three distinct blocks, never merged:

1. **Approved label** (`approved-label`): dosing from a current product label, cited to
   a `kind: "regulatory"` ledger source for the exact product, formulation, route and indication.
   Add the row when that source is available.
2. **As studied** (`human-clinical-trial`, `observational-human`): regimens trials actually
   administered, one row per arm or phase, cited to the paper. Animal regimens may appear
   only under their own label and never in a human table.
3. **Practical protocol** (`editorial`): a walkthrough of an approved product's current
   label. Every step and practical note cites at least one regulatory source ID shared
   with an approved-label protocol row in the same record. Cite studies separately
   when they explain the context. The section states that it summarizes the label, carries
   the site-wide notice, and is signed by the reviewer separately through
   `review.protocol_reviewed_at`. Until that date is set the block renders with an
   "awaiting pharmacist review" tag. The page's indexing eligibility follows Record states.

**How a practical protocol is written** (added 2026-11-07). When a new or revised page presents
instructions for use, each step must match the approved product's label, formulation, route,
and indication. Report investigational regimens under **As studied** and identify the trial
and arm in the table. Each practical step carries `fields.weeks` for timing and
`fields.action` for the action stated in the label, with its dose, frequency and route.
Use `value` to explain the step and name the source. The page renders the steps
as a week-by-week table of `weeks` and `action` and as a numbered list in the
current protocol renderer. For the compound editorial draft, use the timing
table for quick lookup and reserve an additional list for distinct preparation
steps or actions. Operational points the sources state, such as when to delay a step, how to apply a topical,
or what side effect to expect when, are editorial claims with `fields.phase:
"note"` and their own `action` and basis; they render as "Practical notes".
Use the current label for timing and escalation in the practical protocol. For an
**As studied** row, check the full paper or posted protocol when the abstract leaves
out the timing. State when the applicable source does not specify a transition.
The validator checks regulatory source linkage, rejects pending or uncited approved-label
rows, and requires `action` on every practical row and `weeks` on each step. Reviewers
check every step and note against the applicable label for the exact formulation, route
and indication.

**How the protocol is presented** (added 2026-11-08). For approved products,
the quick-start box can summarize the label's starting dose, titration,
frequency, and route. The schedule table shows timing, action, and the label
source. For investigational products, use a studied-dose lookup with the trial,
population, target, frequency, route, and duration where reported. Give
troubleshooting its own heading when readers have common questions to resolve.
Use the same sourced claims for the protocol and the visible FAQ. Any structured
data must agree with the visible page. Keep the protocol presentation a lookup
of sourced facts. Omit vendor reviews and affiliate links.

### Dose figures and chart images

Apply this rule to every `/compounds/{slug}` page and its preview. Build the
inline dose figure, HTML lookup and standalone chart image from the same cited
`attributes.protocol` rows. In or beside the figure caption, identify the compound,
provenance, population and frequency where reported and link to the source.
Keep approved-label data scoped to the exact product and indication. Use cited
human evidence for the trial figure and keep pending and community-reported claims
outside it.

| Evidence in the selected dosage group | Required display in H2 06 |
| --- | --- |
| A human trial paper or registry reports a complete schedule with at least one dose change, and the plotted groups share a comparable schedule period | Original step graph, visible HTML lookup and one standalone dosage chart image, in that order. |
| Multiple exact, comparable doses are documented without a qualifying trial timeline | Cite and display the doses as bars with the HTML dosage lookup. Use the applicable label or trial table for documented schedule details. |
| One exact dose is documented without a qualifying trial timeline | Use a cited single-value card and explain the schedule context where known. |
| Values are unsuitable for plotting or no applicable human regimen is documented | Answer the dosage question directly and link to the evidence. Use the applicable source wording and identify the missing amount or timing. |

**Structured trial schedule.** Put `dose_timeline` on each plotted human trial
claim. Use the same paper or registry `source_id` across the plotted groups and
include it in each claim's `source_ids`. Record the final reported treatment week
as `end_week`. Start `steps` at study week 0 and record each confirmed
`{week, amount}` before `end_week` in ascending week order. Use the unit from
`fields.dose`. The last step must match the group's stated target. Keep different
study populations, routes, formulations and units in separate lookups. Missing
transition dates, target-only reports and outcome measurement dates belong in
the evidence explanation. Chart a dose at a later week only when the source
documents that the assigned dose carried forward.

**Step graph and HTML lookup.** Use a proportional study-week axis, a zero-based
dose axis and one line per comparable group. Note when lines overlap. Use one row
per assigned group and columns at the source's starting week and each reported
change week in the HTML lookup. Distinguish the planned schedule from what
participants actually received and place outcome tables below it with their own
citations.

**Standalone dosage chart image.** Generate the original SVG from the same
lookup rows as the HTML table. Show the compound, planned dose context, study
duration, dose unit, dosing frequency when reported, assigned groups and reported
study weeks. Mark increases with an arrow and a color change. Put the study
reference in the graphic and link the source beside the image in the caption.
Place the image immediately after the step graph and its HTML lookup. Embed it
as an `img` with descriptive alt text, intrinsic dimensions and a responsive
width. Provide an “Open full-size dosage chart” link to
`/compounds/{slug}/dosage-chart.svg`. The site generates this asset for qualifying
trial timelines. Refresh the local SVG from the site build when updating a
standalone HTML preview and keep the visible HTML lookup available in both versions.

Exclude body-weight inputs that return a dose, purchase links and supplier recommendations.
Reserve protocol rows for verified label instructions and documented human regimens, subject to the protocol rules above.

### Community-reported doses and suggestions

When a label or human study leaves a material dosage question unanswered for the **specific route or formulation**, look for original public community posts outside the database. Record the route, the official sources checked, the community sources considered and the outcome in the dated intent notes. An oral study can answer the oral question while leaving a nasal question open.

Open the original post or comment and check what the author actually said. Save a qualifying permalink, post date and descriptive title in `sources[]` with `kind: "community"`. A firsthand account can establish what one person reported. An original proposal can establish what its author suggested. A repost, vendor dosing chart or search snippet alone establishes neither. If the search turns up no traceable account for that route, say what information is missing in H2 06 and cite the closest applicable evidence. Omit the empty table.

Under **Dosage Chart & Schedule**, put the community material in a visually distinct, visible H3 block after any label and study material. Title it **Community-reported doses and suggestions** or use the more precise **Community-reported doses** if it contains only accounts of use. State that these accounts are unverified and do not establish a safe or effective dose. Use one short cited entry for a single account or a captioned table for several:

| Report type and route | Amount and timing in the original | Context and source |
| --- | --- | --- |
| Community self-report or community suggestion, plus formulation/route | Preserve units and distinguish per use, per day, package size and planned course total. Include frequency and duration when stated. | Identify co-use or missing details that change the interpretation. Cite the original beside the entry. |

Keep differing accounts on separate rows. Attribute proposed schedules to the person who suggested them. Where a post describes multiple substances, give a compound-specific amount only if the author assigns it. Use reported speech throughout. Keep anecdotal numbers out of `attributes.protocol`, the clinical tables and images, Quick Answer, calculator inputs, metadata and JSON-LD.

The site's standing notice changes from "nothing here is dosing advice" to "general
information from published studies and labels, not individual medical advice." Every
template that printed the old sentence prints the new one; `scripts/check_links.py`
fails the build if the old sentence survives on a page that renders a protocol.

## Plain language and citation marks

For each extractive claim outside the protocol table, retain the copied passage in
`source_excerpt` and the contextualized extract in `value`. Write the public
paraphrase in `plain`. The page uses the claim's `source_ids` to add a numbered
citation linking to the Sources list. The legacy exceptions for missing
`plain` are listed with reasons in `research/plain-pending.json`.

Lead each section with a short answer and cite the evidence there. In `plain`,
state the study type, population, key result, units, time point, applicable comparator
and the limitation that changes how to read the result. Keep the year, sample size and
author in the caption, adjacent study details or source entry when that keeps the
sentence clearer. Aim for about 45 words. Allow up to 60 for a complex comparison that
needs the extra context. Identify animal species, lab-only work or lack of a control
group where applicable. Use everyday terms first. Define necessary jargon once where
it first matters and use a descriptive link to that definition if readers need it later.

`check_plain` in `scripts/validate_content.py` requires `plain` for extractive
claims outside the protocol table, subject to the tracked exceptions in
`research/plain-pending.json`. It checks for inline citation marks and PubMed IDs
in that text. In a record's `guide` sections, it checks that inline source markers
resolve and flags quotation markup subject to the tracked exceptions.

During editorial review, verify quantitative claims, evidence wording and length
against the source. The validator leaves numeric equivalence and derived values to
this review. Keep the original numbers and units in `source_excerpt` and show the
operands in the public sentence, table or note for a derived result.

- **Exact unit conversions** can make the result easier to read. For example,
  2.4 mg can be written as 2,400 mcg. Preserve the quantity and source precision.
- **Simple derived differences** are allowed when both values use the same endpoint,
  population, time point and analysis in the same study or dataset. Label the result
  as calculated and cite both values. For example, 11.5% versus 3.0% yields a
  calculated difference of 8.5 percentage points.

## Fixed sections

Compound editorial drafts use the order in the H2–H4 matrix above. Blood tests
belong under Timeline & Monitoring and reported human use belongs under Dosage
Chart & Schedule or Clinical Evidence, according to what the finding answers.
Under eligibility, show actual contraindications and cautions from the approved
label, or clearly labelled exclusions from the trial. Put enrollment and study
design where they help readers understand applicability. When the available
sources contain no applicable exclusions, state the limits of the evidence and
link to the known facts. For Storage & Handling, apply the storage evidence by
format rules above. For other page types, follow the rendering spec for their
fixed sections.

## Claim fields

Every entry in `attributes.<field>` is a claim object. Required: `value`, `evidence_label`, `source_ids`. Optional, and expected on anything the agent drafted:

| Field | Meaning |
|---|---|
| `source_excerpt` | The exact passage from the source, retained for verification. The validator requires it when `drafting` is `extractive`. |
| `calculator_doses` | Optional on `attributes.study_doses` claims. Entries use `mcg` for a fixed mass and `arm` for the study arm or administration context. Verify each mass for this compound and an injection route against the linked source before adding it. Keep weight-normalised doses, concentrations and comparator masses out of this field. |
| `drafting` | How the claim was produced. For `extractive`, `value` contains the copied passage prefixed with study context. |
| `plain` | The public paraphrase of the claim. The renderer attaches citation marks from `source_ids`. See Plain language and citation marks for requirements and legacy exceptions. |
| `fields` | Structured columns used by `attributes.evidence_table` and `attributes.protocol`. Follow the table or protocol field definitions for the respective section. |

`attributes.evidence_table` holds one claim per primary study in the ledger and renders as the "What the evidence shows" table. Reviews never appear in it.

## Source ledger

Each source has `id`, `title`, `url` (http or https), `published` (YYYY-MM-DD), and optional `kind` (`peer-reviewed`, `regulatory`, `preprint`, `clinical-registry`, `manufacturer`, `community`, `other`). Claims reference sources by `id`, so a claim can never point at a source that is not in the ledger.

The ledger records the sources used. During research, check the official record for publication
or version date, and trace exact numbers to the applicable population and formulation.
Identify a registry without posted results as a study plan and a sponsor release as a sponsor
report. Prefer a durable DOI or official landing page with the supporting figure, table, or
section named in the citation. Verify example URLs and locators when drafting or revising a page.
Cite competitor pages for observed content or layout only.

## Slugs

Lowercase words joined by single hyphens. Slugs must be unique within a URL prefix. Examples under `data/examples/` are excluded from uniqueness and are never imported.

## Metadata limits

| Element | Guidance | Enforcement |
|---|---|---|
| `seo.title` | Aim for about 60 characters in the stored title. Put the entity and main question first. | Required on reviewed and published records. Length above the target produces a warning. |
| `seo.description` | Aim for about 160 characters in the stored description. Use a clear summary of what the reader will find. | Required on reviewed and published records. Length above the target produces a warning. |
| H1 | Exactly one per page | Check the rendered template. |
| Slug | lowercase, hyphenated, at most 100 characters | Enforced by the validator |

For Astro records, `src/lib/site.ts` reads the stored SEO fields first and supplies
fallbacks. Author `seo.title` as the page title without a brand suffix. The compound,
stack, comparison and guide layouts opt into the suffix only if the base title plus
` | Dashnaiv Peptides` (20 characters) fits within 60 characters. `Base.astro` also
skips the suffix if the title already contains the site name. It renders the full base
title when the suffix is skipped. Tool and calculator detail pages and the cycle hub
use page-defined metadata and disable the suffix.

The validator measures the stored fields, before any template suffix. A longer title
or description can be used when it makes the result clearer. Google can display a
shorter or different title link or snippet depending on the query and available
width. [Google title links](https://developers.google.com/search/docs/appearance/title-link) · [Google snippets](https://developers.google.com/search/docs/appearance/snippet)

## Sitemap rules

Records in `draft`, `reviewed` or `published` that pass the gates enter the sitemap. Entries must be
final 200-status URLs; a redirecting or placeholder URL in the sitemap is a
defect. `lastmod` carries the record's own revision timestamp from `changelog`,
never the build time.

## Section structure

`docs/page-template-spec.md` specifies the sections each page type renders, which
sections vary per record and which are shared template text. Shared text counts
against measured uniqueness, so the spec caps it. For new and revised compound pages,
use the compound authoring outline in this contract as the editorial target. Check
the rendered page against it and record any renderer gaps separately from copy revisions.
