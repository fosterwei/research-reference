"""Verify compound bylines and Article.editor against the signed record in a built site."""
import json
import re
import sys
from datetime import date as iso_date
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def audit(record, document):
    history_heading = re.search(r"<h[1-6]\b[^>]*>\s*(?:Last reviewed and )?What changed\s*</h[1-6]>", document, re.I)
    if history_heading or 'href="#changelog"' in document:
        return "internal revision history or its navigation is visible on a compound page"
    review = record["review"]
    date = review.get("editorial_review_confirmed_at")
    revision = record.get("guide_revision")
    modified = max((row["date"] for row in record["changelog"]), default="")
    signed = bool(revision and review.get("editorial_review_revision") == revision
                  and date and date == review["reviewed_at"] and date >= modified)
    tags = re.findall(r'<script[^>]* type="application/ld\+json"[^>]*>(.*?)</script>', document, re.S)
    objects = []
    for tag in tags:
        data = json.loads(tag)
        objects.extend(data if isinstance(data, list) else [data])
    article = next(item for item in objects if item.get("@type") == "Article")
    line = re.search(r'<p class="editorial-review"[^>]*>(.*?)</p>', document, re.S)
    if not signed:
        if line or "editor" in article:
            return "unsigned revision shows current editorial credit"
        return
    if not line or line.start() > document.index("<h2"):
        return "current editorial byline missing under the title"
    expected = {"@type": "Person", "name": review["reviewer"],
                "honorificSuffix": review["reviewer_credential"], "sameAs": review["reviewer_url"]}
    markup = unescape(line[1])
    if not re.search(r'<a [^>]*href="' + re.escape(expected["sameAs"]) + r'"[^>]*>'
                     + re.escape(expected["name"]) + r'</a>', markup):
        return "linked reviewer name or profile differs from the record"
    month_only = review.get("review_date_precision") == "month"
    public_date = date[:7] if month_only else date
    if expected["honorificSuffix"] not in markup or f'<time datetime="{public_date}">' not in markup:
        return "visible credential or review date differs from the record"
    if month_only:
        label = iso_date.fromisoformat(date).strftime("%B %Y")
        text = " ".join(re.sub(r"<[^>]+>", "", markup).split())
        if text != f'Reviewed by {expected["name"]}, {expected["honorificSuffix"]} · {label}':
            return "monthly byline wording differs from the signed record"
        details = re.search(r'<p id="review-details"[^>]*>(.*?)</p>', document, re.S)
        if not details or f'Editorial review confirmed in <time datetime="{public_date}">{label}</time>.' not in details[1]:
            return "review details must use the same month as the byline"
    if article.get("editor") != expected:
        return "Article.editor differs from the visible reviewer"


if __name__ == "__main__":
    failures = []
    files = sorted((ROOT / "data/compounds").glob("*.json"))
    for path in files:
        page = ROOT / "dist/compounds" / path.stem / "index.html"
        failure = audit(json.loads(path.read_text(encoding="utf-8")), page.read_text(encoding="utf-8"))
        if failure:
            failures.append(f"{path.stem}: {failure}")
    print("\n".join(failures) if failures else f"Editorial attribution verified on {len(files)} compound pages.")
    sys.exit(bool(failures))
