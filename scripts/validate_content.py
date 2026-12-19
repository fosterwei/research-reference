#!/usr/bin/env python3
"""Dependency-free content gate for JSON records under data/.

Usage:
    python3 scripts/validate_content.py            # validate data/ recursively
    python3 scripts/validate_content.py path ...   # validate specific files or folders

Exit status is 1 when any error is found. Errors are also emitted as GitHub
Actions annotations so they appear inline on pull requests.
"""
from __future__ import annotations

import json
import os
import pathlib
import re
import sys
from datetime import date

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
EXAMPLES_DIR = "examples"

# ---- Canonical vocabularies (mirrored in docs/content-contract.md) ---------

STATUSES = (
    "discovered",
    "researched",
    "draft",
    "reviewed",
    "published",
    "stale",
    "retired",
)
GATED_STATUSES = ("reviewed", "published")

EVIDENCE_LABELS = (
    "approved-label",
    "human-clinical-trial",
    "observational-human",
    "animal-preclinical",
    "mechanistic-in-vitro",
    "community-reported",
    "editorial",
)

SOURCE_KINDS = (
    "peer-reviewed",
    "regulatory",
    "preprint",
    "clinical-registry",
    "manufacturer",
    "community",
    "other",
)

# type -> (folder, url prefix, required fields)
TYPES = {
    "compound": ("compounds", "/compounds/", ("preferred_name", "slug", "status", "evidence_tier", "summary", "review")),
    "stack": ("stacks", "/stacks/", ("title", "slug", "status", "components", "summary", "review")),
    "comparison": ("comparisons", "/compare/", ("title", "slug", "status", "summary", "review")),
    "cycle": ("cycles", "/cycles/", ("title", "slug", "status", "summary", "review")),
    "tool": ("tools", "/tools/", ("title", "slug", "status", "formula", "summary", "review")),
    "post": ("posts", "/blog/", ("title", "slug", "status", "category", "excerpt", "body", "review")),
}
FOLDER_TO_TYPE = {folder: t for t, (folder, _, _) in TYPES.items()}

SLUG_RE = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
URL_RE = re.compile(r"https?://[^\s]+")

# ---- Limits from docs/page-template-spec.md --------------------------------

TITLE_TARGET = 60
DESCRIPTION_TARGET = 160
SLUG_MAX = 100

# Uniqueness thresholds. The floor is the policy gate; the target is what the
# measured competitor baseline in docs/competitive-baseline.md actually achieves.
UNIQUENESS_HARD_STOP = 30.0
UNIQUENESS_FLOOR = 40.0
UNIQUENESS_TARGET = 85.0


def display(path: pathlib.Path) -> str:
    """Repo-relative path when possible, otherwise the path as given."""
    try:
        return str(path.relative_to(ROOT))
    except ValueError:
        return str(path)


class Report:
    def __init__(self) -> None:
        self.errors: list[tuple[str, str]] = []
        self.warnings: list[tuple[str, str]] = []

    def error(self, path: pathlib.Path, message: str) -> None:
        self.errors.append((display(path), message))

    def warn(self, path: pathlib.Path, message: str) -> None:
        """Non-blocking: reported, but does not fail the build."""
        self.warnings.append((display(path), message))

    def emit(self) -> None:
        in_actions = os.environ.get("GITHUB_ACTIONS") == "true"
        for file, message in self.errors:
            if in_actions:
                print(f"::error file={file}::{message}")
            print(f"- {file}: {message}")

    def emit_warnings(self) -> None:
        if not self.warnings:
            return
        in_actions = os.environ.get("GITHUB_ACTIONS") == "true"
        print("WARNINGS")
        for file, message in self.warnings:
            if in_actions:
                print(f"::warning file={file}::{message}")
            print(f"- {file}: {message}")
        print()


def load_json(path: pathlib.Path, report: Report) -> dict | None:
    try:
        record = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001 - any parse failure is a content error
        report.error(path, f"invalid JSON ({exc})")
        return None
    if not isinstance(record, dict):
        report.error(path, "top-level value must be an object")
        return None
    return record


def is_iso_date(value: object) -> bool:
    if not isinstance(value, str):
        return False
    try:
        date.fromisoformat(value)
    except ValueError:
        return False
    return True


def check_sources(record: dict, path: pathlib.Path, report: Report, gated: bool) -> set[str]:
    """Validate the source ledger and return the set of declared source ids."""
    sources = record.get("sources")
    ids: set[str] = set()
    if sources is None:
        report.error(path, "missing sources (use [] while drafting)")
        return ids
    if not isinstance(sources, list):
        report.error(path, "sources must be a list")
        return ids
    if gated and not sources:
        report.error(path, "reviewed/published record needs at least one source")
    for index, source in enumerate(sources):
        label = f"sources[{index}]"
        if not isinstance(source, dict):
            report.error(path, f"{label} must be an object")
            continue
        sid = source.get("id")
        if not sid or not isinstance(sid, str):
            report.error(path, f"{label} missing id")
        elif sid in ids:
            report.error(path, f"{label} duplicate source id {sid!r}")
        else:
            ids.add(sid)
        url = source.get("url")
        if not isinstance(url, str) or not URL_RE.fullmatch(url):
            report.error(path, f"{label} needs an http(s) url")
        if not is_iso_date(source.get("published")):
            report.error(path, f"{label} needs published as YYYY-MM-DD")
        if not source.get("title"):
            report.error(path, f"{label} missing title")
        kind = source.get("kind")
        if kind is not None and kind not in SOURCE_KINDS:
            report.error(path, f"{label} kind {kind!r} not in {list(SOURCE_KINDS)}")
    return ids


def check_claims(record: dict, path: pathlib.Path, report: Report, source_ids: set[str], gated: bool) -> None:
    """Every attribute claim must carry an evidence label and cite declared sources."""
    attributes = record.get("attributes")
    if attributes is None:
        return
    if not isinstance(attributes, dict):
        report.error(path, "attributes must be an object of field -> list of claims")
        return
    for field, claims in attributes.items():
        if not isinstance(claims, list):
            report.error(path, f"attributes.{field} must be a list of claim objects")
            continue
        for index, claim in enumerate(claims):
            label = f"attributes.{field}[{index}]"
            if not isinstance(claim, dict):
                report.error(path, f"{label} must be an object with value, evidence_label, source_ids")
                continue
            if claim.get("value") in (None, ""):
                report.error(path, f"{label} missing value")
            if claim.get("evidence_label") not in EVIDENCE_LABELS:
                report.error(path, f"{label} evidence_label must be one of {list(EVIDENCE_LABELS)}")
            refs = claim.get("source_ids")
            if not isinstance(refs, list):
                report.error(path, f"{label} source_ids must be a list")
                continue
            unknown = [r for r in refs if r not in source_ids]
            if unknown:
                report.error(path, f"{label} cites unknown source ids {unknown}")
            if gated and not refs and claim.get("evidence_label") != "editorial":
                report.error(path, f"{label} must cite at least one source (editorial claims are exempt)")
            # agent/AGENT.md: a drafted claim carries the passage it paraphrases, verbatim.
            if claim.get("drafting") == "extractive" and not (claim.get("source_excerpt") or "").strip():
                report.error(path, f"{label} is marked extractive but has no source_excerpt")
            if claim.get("source_excerpt") and not refs:
                report.error(path, f"{label} has a source_excerpt but cites no source id")


PROTOCOL_PHASES = ("start", "step", "maintenance", "cycle", "single", "1", "2", "3", "4", "5", "6", "note")
PROTOCOL_STUDIED = ("human-clinical-trial", "observational-human")


PLAIN_PENDING = ROOT / "research" / "plain-pending.json"


def check_plain(record: dict, path: pathlib.Path, report: Report) -> None:
    """Pages show a plain-English statement with a citation mark, never the
    abstract's own sentence (owner's decision, 2026-11-08). Every extractive
    claim outside the protocol table therefore needs `plain`. A record that
    cannot have them yet is listed, with the reason, in research/plain-pending.json."""
    pending = json.loads(PLAIN_PENDING.read_text()) if PLAIN_PENDING.exists() else {}
    key = f"{path.parent.name}/{path.stem}"
    missing = []
    for field, claims in (record.get("attributes") or {}).items():
        if field == "protocol" or not isinstance(claims, list):
            continue
        for index, claim in enumerate(claims):
            if isinstance(claim, dict) and claim.get("drafting") == "extractive":
                plain = claim.get("plain")
                if not isinstance(plain, str) or not plain.strip():
                    missing.append(f"{field}[{index}]")
                elif "pmid-" in plain or re.search(r"\[\d+\]", plain):
                    report.error(path, f"attributes.{field}[{index}].plain carries a citation mark or id; the page adds those")
    ledger = {s.get("id") for s in record.get("sources") or []}
    passages = [(section.get("id"), section.get(field) or "")
                for section in record.get("guide") or [] for field in ("lede", "html")]
    if record.get("guide_version") == 2:
        passages.extend(("FAQ", item["answer"]) for item in record.get("faq", [])
                        if isinstance(item, dict) and isinstance(item.get("answer"), str))
    for location, passage in passages:
        for token in re.findall(r"\{\{cite:([\w.-]+)\}\}", passage):
            if token not in ledger:
                report.error(path, f"guide '{location}' cites {token}, which is not in this record's sources")
    if key not in pending:
        for section in record.get("guide") or []:
            if re.search(r"<q\b|<blockquote\b", section.get("html", "")):
                report.error(path, f"guide '{section.get('id')}' quotes a source verbatim; paraphrase it and mark the source with {{{{cite:<id>}}}}")
    if missing and key not in pending:
        report.error(path, f"{len(missing)} extractive claims have no plain-English version (first: {missing[0]}); write them or list the record in research/plain-pending.json with a reason")


def check_unclipped(record: dict, path: pathlib.Path, report: Report) -> None:
    """An extractive claim quotes its source in full. The drafter once clipped
    values and table outcomes at a fixed length, leaving 271 visible "…" on
    pages whose full sentence was already in source_excerpt."""
    for field, claims in (record.get("attributes") or {}).items():
        if not isinstance(claims, list):
            continue
        for index, claim in enumerate(claims):
            if not isinstance(claim, dict) or claim.get("drafting") != "extractive":
                continue
            if str(claim.get("value", "")).rstrip().endswith("…"):
                report.error(path, f"attributes.{field}[{index}] value is clipped with an ellipsis; quote source_excerpt in full")
            outcome = (claim.get("fields") or {}).get("outcome")
            if isinstance(outcome, str) and outcome.rstrip().endswith("…"):
                report.error(path, f"attributes.{field}[{index}] fields.outcome is clipped with an ellipsis")


def check_protocol(record: dict, path: pathlib.Path, report: Report) -> None:
    """Check the provenance of label instructions, studied regimens and practical steps."""
    attributes = record.get("attributes")
    if not isinstance(attributes, dict) or not isinstance(attributes.get("protocol"), list):
        return
    claims = attributes["protocol"]
    sources = record.get("sources")
    source_kinds = {
        source["id"]: source.get("kind") for source in (sources if isinstance(sources, list) else [])
        if isinstance(source, dict)
        and isinstance(source.get("id"), str) and source["id"]
    }
    regulatory_ids = {sid for sid, kind in source_kinds.items() if kind == "regulatory"}
    community_ids = {sid for sid, kind in source_kinds.items() if kind == "community"}
    approved_label_ids = set()
    for claim in claims:
        if (isinstance(claim, dict) and claim.get("evidence_label") == "approved-label"
                and not claim.get("pending_source") and isinstance(claim.get("source_ids"), list)):
            approved_label_ids.update(ref for ref in claim["source_ids"]
                                      if isinstance(ref, str) and ref in regulatory_ids)

    for index, claim in enumerate(claims):
        if not isinstance(claim, dict):
            continue
        label = f"attributes.protocol[{index}]"
        fields = claim.get("fields") or {}
        if not isinstance(fields, dict) or not fields:
            report.error(path, f"{label} needs fields describing the regimen (phase, dose, frequency, route, duration, population)")
            continue
        if str(fields.get("phase", "")) not in PROTOCOL_PHASES:
            report.error(path, f"{label} fields.phase must be one of {PROTOCOL_PHASES}")
        ev = claim.get("evidence_label")
        refs = claim.get("source_ids")
        refs = {ref for ref in refs if isinstance(ref, str)} if isinstance(refs, list) else set()
        if refs & community_ids:
            report.error(path, f"{label} cites a community source; move that account to the community-reported dosage subsection")
        if ev == "editorial":
            if not refs & approved_label_ids:
                report.error(path, f"{label} practical step or note must cite a regulatory source shared with an approved-label protocol row")
            # Steps lead with the action and say when; the value is the reason.
            if not str(fields.get("action", "")).strip():
                report.error(path, f"{label} needs fields.action: the step or note stated as one thing to do")
            if fields.get("phase") != "note" and not str(fields.get("weeks", "")).strip():
                report.error(path, f"{label} needs fields.weeks: when in the regimen this step applies")
        elif fields.get("phase") == "note":
            report.error(path, f"{label} phase 'note' is for practical notes, which are editorial")
        elif ev == "approved-label":
            if claim.get("pending_source") or not refs & regulatory_ids:
                report.error(path, f"{label} approved-label regimen must cite a regulatory label source in the same record and cannot be pending")
        elif ev in PROTOCOL_STUDIED:
            if not claim.get("source_ids") and not claim.get("pending_source"):
                report.error(path, f"{label} is a {ev} regimen with no source and no pending_source flag")
        else:
            report.error(path, f"{label} evidence_label {ev!r} is not a protocol provenance; animal and in-vitro regimens do not belong in this section")
    signed = (record.get("review") or {}).get("protocol_reviewed_at")
    if signed and not is_iso_date(signed):
        report.error(path, "review.protocol_reviewed_at must be an ISO date")


def check_review(record: dict, path: pathlib.Path, report: Report, gated: bool) -> None:
    review = record.get("review")
    if not isinstance(review, dict):
        report.error(path, "review must be an object with author, reviewer, reviewed_at")
        return
    for key in ("author", "reviewer", "reviewed_at"):
        if key not in review:
            report.error(path, f"review.{key} missing")
    # A reviewer is optional. When one is named, the fields must be coherent so
    # the page never shows a half-filled attribution.
    if review.get("reviewer"):
        if not is_iso_date(review.get("reviewed_at")):
            report.error(path, "a named review.reviewer needs review.reviewed_at as YYYY-MM-DD")
        if not review.get("reviewer_credential"):
            report.error(path, "a named review.reviewer needs review.reviewer_credential")
        if review.get("author") and review.get("author") == review.get("reviewer"):
            report.error(path, "review.reviewer must differ from review.author")
    if record.get("type") == "compound" and ("editorial_review_confirmed_at" in review or "editorial_review_revision" in review):
        confirmed = review.get("editorial_review_confirmed_at")
        if not is_iso_date(confirmed) or confirmed != review.get("reviewed_at"):
            report.error(path, "editorial confirmation needs matching ISO reviewed_at and editorial_review_confirmed_at")
        if not all(str(review.get(key) or "").strip() for key in ("reviewer", "reviewer_credential", "editorial_review_revision")) or not record.get("guide_revision"):
            report.error(path, "editorial confirmation needs a name, credential, signed revision and current guide revision")
        if not re.fullmatch(r"https://(?:www\.)?linkedin\.com/in/[\w%-]+/?", str(review.get("reviewer_url") or ""), re.ASCII):
            report.error(path, "editorial confirmation needs the reviewer's HTTPS LinkedIn profile URL")


def check_seo(record: dict, path: pathlib.Path, report: Report, gated: bool) -> None:
    """Require metadata for reviewed records and flag lengths for editorial review."""
    seo = record.get("seo")
    if seo is None:
        if gated:
            report.error(path, "reviewed/published record needs an seo object")
        return
    if not isinstance(seo, dict):
        report.error(path, "seo must be an object with title and description")
        return
    title = seo.get("title") or ""
    description = seo.get("description") or ""
    if gated and not title:
        report.error(path, "reviewed/published record needs seo.title")
    if gated and not description:
        report.error(path, "reviewed/published record needs seo.description")
    if isinstance(title, str) and len(title) > TITLE_TARGET:
        report.warn(path, f"seo.title is {len(title)} characters, editorial target {TITLE_TARGET}")
    if isinstance(description, str) and len(description) > DESCRIPTION_TARGET:
        report.warn(
            path, f"seo.description is {len(description)} characters, editorial target {DESCRIPTION_TARGET}"
        )


def check_uniqueness(record: dict, path: pathlib.Path, report: Report, gated: bool) -> None:
    """Measured body uniqueness against the policy gate and competitive target."""
    value = record.get("uniqueness_pct")
    if value is None:
        if gated:
            report.error(path, "reviewed/published record needs a measured uniqueness_pct")
        return
    if not isinstance(value, (int, float)) or isinstance(value, bool):
        report.error(path, "uniqueness_pct must be a number")
        return
    if value < UNIQUENESS_HARD_STOP:
        report.error(path, f"uniqueness {value}% is below the {UNIQUENESS_HARD_STOP}% hard stop")
    elif value < UNIQUENESS_FLOOR:
        report.error(path, f"uniqueness {value}% is below the {UNIQUENESS_FLOOR}% release gate")
    elif value < UNIQUENESS_TARGET:
        report.warn(
            path,
            f"uniqueness {value}% clears the gate but is under the "
            f"{UNIQUENESS_TARGET}% competitive target",
        )


def check_changelog(record: dict, path: pathlib.Path, report: Report) -> None:
    """Revision history drives lastmod, so its dates must be real dates."""
    entries = record.get("changelog")
    if entries is None:
        return
    if not isinstance(entries, list):
        report.error(path, "changelog must be a list of {date, change} objects")
        return
    for index, entry in enumerate(entries):
        label = f"changelog[{index}]"
        if not isinstance(entry, dict):
            report.error(path, f"{label} must be an object with date and change")
            continue
        date_value = entry.get("date")
        if date_value and not is_iso_date(date_value):
            report.error(path, f"{label}.date must be YYYY-MM-DD (got {date_value!r})")
        if not entry.get("change"):
            report.error(path, f"{label} missing change description")


# --- Guides: editorial posts arranged index -> pillar -> sub (src/lib/guides.ts) ---
GUIDE_ROLES = ("index", "pillar", "sub")
GUIDE_POSTS: list[tuple[pathlib.Path, dict]] = []
MARKER_RE = re.compile(r"\[\[(\d+)\]\]")
HREF_RE = re.compile(r'<a\s[^>]*href="(https?://[^"]+)"[^>]*>', re.I)


def check_guide(record: dict, path: pathlib.Path, report: Report) -> None:
    """Per-record guide rules. Cross-record rules run in check_guide_tree()."""
    series, role = record.get("series"), record.get("role")
    if series is None and role is None:
        return
    if not isinstance(series, str) or not SLUG_RE.fullmatch(series or ""):
        report.error(path, "guide 'series' must be a slug")
    if role not in GUIDE_ROLES:
        report.error(path, f"guide 'role' must be one of {list(GUIDE_ROLES)}")
    if role in ("pillar", "sub") and not isinstance(record.get("parent"), str):
        report.error(path, f"a {role} needs 'parent', the path of the page above it")
    if role == "index":
        topics = record.get("topics")
        if not isinstance(topics, list) or not topics:
            report.error(path, "a guide index needs 'topics': [{label, pillar}]")
        else:
            for t in topics:
                if not isinstance(t, dict) or not t.get("label") or not str(t.get("pillar", "")).startswith("/"):
                    report.error(path, f"topic entry {t!r} needs 'label' and a 'pillar' path")
    sections = record.get("sections", [])
    if not isinstance(sections, list):
        report.error(path, "'sections' must be a list"); sections = []
    texts = [record.get("body", ""), record.get("excerpt", "")]
    ids = set()
    for sec in sections:
        if not isinstance(sec, dict) or not sec.get("id") or not sec.get("heading") or not isinstance(sec.get("html"), str):
            report.error(path, "every section needs id, heading and html"); continue
        if sec["id"] in ids:
            report.error(path, f"duplicate section id {sec['id']!r}")
        ids.add(sec["id"])
        texts += [sec["html"], sec.get("lede", "")]
    for f in record.get("faq", []) or []:
        texts.append(f.get("answer", "") if isinstance(f, dict) else "")
    n_src = len(record.get("sources", []) or [])
    cited: set[int] = set()
    for t in texts:
        for m in MARKER_RE.finditer(t or ""):
            n = int(m.group(1))
            cited.add(n)
            if not 1 <= n <= n_src:
                report.error(path, f"citation marker [[{n}]] has no source {n} (record has {n_src})")
        for m in HREF_RE.finditer(t or ""):
            tag = m.group(0)
            if "nofollow" not in tag:
                report.error(path, f"outbound link without rel=nofollow: {m.group(1)}")
    uncited = sorted(set(range(1, n_src + 1)) - cited)
    if uncited and role:
        report.error(path, f"sources never cited with a [[n]] marker: {uncited}")
    GUIDE_POSTS.append((path, record))


def check_guide_tree(report: Report, seen: dict) -> None:
    """Every parent and pillar resolves to a page; one index per series."""
    pages = {f"{prefix}{slug}" for prefix, slug in seen}
    by_series: dict[str, list[dict]] = {}
    for path, rec in GUIDE_POSTS:
        by_series.setdefault(rec.get("series"), []).append(rec)
        for key in ("parent",):
            target = rec.get(key)
            if target and target not in pages:
                report.error(path, f"{key} {target!r} is not a page on this site")
        for a in rec.get("about", []) or []:
            if a not in pages:
                report.error(path, f"about {a!r} is not a page on this site")
        for t in rec.get("topics", []) or []:
            if isinstance(t, dict) and t.get("pillar") not in pages:
                report.error(path, f"topic pillar {t.get('pillar')!r} is not a page on this site")
    for series, recs in by_series.items():
        idx = [r for r in recs if r.get("role") == "index"]
        if len(idx) != 1:
            report.error(DATA / "posts", f"series {series!r} has {len(idx)} index pages; it needs exactly one")
            continue
        idx_path = f"/blog/{idx[0].get('slug')}"
        topic_pillars = {t.get("pillar") for t in idx[0].get("topics", []) if isinstance(t, dict)}
        for r in recs:
            if r.get("role") == "pillar":
                if r.get("parent") != idx_path:
                    report.error(DATA / "posts" / f"{r.get('slug')}.json", f"pillar's parent must be the series index {idx_path}")
                if f"/blog/{r.get('slug')}" not in topic_pillars:
                    report.error(DATA / "posts" / f"{r.get('slug')}.json", "pillar is not listed in the index's topics")
            if r.get("role") == "sub" and r.get("parent") not in topic_pillars:
                report.error(DATA / "posts" / f"{r.get('slug')}.json", f"sub's parent {r.get('parent')!r} is not a topic pillar of the index")


def validate_record(path: pathlib.Path, report: Report) -> tuple[str, str] | None:
    """Validate one file. Return (url_prefix, slug) for slug-uniqueness tracking."""
    record = load_json(path, report)
    if record is None:
        return None

    rtype = record.get("type")
    if rtype not in TYPES:
        report.error(path, f"type must be one of {list(TYPES)} (got {rtype!r})")
        return None
    folder, url_prefix, required = TYPES[rtype]

    parent = path.parent.name
    if parent in FOLDER_TO_TYPE and FOLDER_TO_TYPE[parent] != rtype:
        report.error(path, f"type {rtype!r} does not belong in data/{parent}/ (expected data/{folder}/)")

    for key in required:
        if record.get(key) in (None, "", [], {}):
            report.error(path, f"missing {key}")

    status = record.get("status")
    if status not in STATUSES:
        report.error(path, f"status must be one of {list(STATUSES)} (got {status!r})")
    gated = status in GATED_STATUSES

    slug = record.get("slug")
    if isinstance(slug, str) and slug:
        if not SLUG_RE.fullmatch(slug):
            report.error(path, f"invalid slug {slug!r} (lowercase words joined by single hyphens)")
        if len(slug) > SLUG_MAX:
            report.error(path, f"slug is {len(slug)} characters, limit {SLUG_MAX}")

    if rtype == "compound" and record.get("evidence_tier") not in EVIDENCE_LABELS:
        report.error(path, f"evidence_tier must be one of {list(EVIDENCE_LABELS)}")

    source_ids = check_sources(record, path, report, gated)
    check_claims(record, path, report, source_ids, gated)
    check_protocol(record, path, report)
    check_unclipped(record, path, report)
    check_plain(record, path, report)
    check_review(record, path, report, gated)
    check_seo(record, path, report, gated)
    check_changelog(record, path, report)
    if rtype != "post":
        check_uniqueness(record, path, report, gated)
    elif parent != EXAMPLES_DIR:
        check_guide(record, path, report)

    if parent == EXAMPLES_DIR and status != "draft":
        report.error(path, "example records must stay in status 'draft'")

    return (url_prefix, slug) if isinstance(slug, str) and slug else None


def collect(paths: list[str]) -> list[pathlib.Path]:
    if not paths:
        return sorted(DATA.rglob("*.json"))
    files: list[pathlib.Path] = []
    for raw in paths:
        p = pathlib.Path(raw).resolve()
        files.extend(sorted(p.rglob("*.json")) if p.is_dir() else [p])
    return files


def main(argv: list[str]) -> int:
    report = Report()
    files = collect(argv)
    seen: dict[tuple[str, str], pathlib.Path] = {}
    scanned = 0
    for path in files:
        scanned += 1
        key = validate_record(path, report)
        if key is None or path.parent.name == EXAMPLES_DIR:
            continue
        if key in seen:
            report.error(path, f"duplicate slug {key[0]}{key[1]} also used by {display(seen[key])}")
        else:
            seen[key] = path

    check_guide_tree(report, seen)
    report.emit_warnings()

    if report.errors:
        print("CONTENT VALIDATION FAILED")
        report.emit()
        return 1
    print(f"Content validation passed ({scanned} records scanned).")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
