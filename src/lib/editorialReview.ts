import type { CollectionEntry } from 'astro:content';
import { fmtDate } from './format';
import { lastmod } from './site';

interface ReviewRecord {
  review_date_precision?: 'day' | 'month';
  reviewer?: string;
  reviewer_credential?: string;
  reviewer_url?: unknown;
  reviewed_at?: string;
  editorial_review_confirmed_at?: string;
  editorial_review_revision?: unknown;
}

const monthYear = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

function reviewMonth(review: ReviewRecord) {
  if (review.review_date_precision !== 'month' || !review.reviewed_at) return;
  return { iso: review.reviewed_at.slice(0, 7), label: monthYear.format(new Date(review.reviewed_at)) };
}

// A site owner can confirm completion before identifying the editor.
// This supplies a month only. Personal credit and Article.editor still require a signed revision.
export function reviewCompletionMonth(entry: CollectionEntry<'compounds'>) {
  const { status, review, guide_revision } = entry.data;
  const completion = review.completion;
  const modified = lastmod(entry);
  if (status !== 'published' || !completion || !guide_revision || completion.revision !== guide_revision) return;
  if (!modified || completion.confirmed_at < modified) return;
  return { iso: completion.confirmed_at.slice(0, 7), label: monthYear.format(new Date(completion.confirmed_at)) };
}

// A link to a refreshed guide must describe the revision the reader will open.
export function listedReviewDate(entry: CollectionEntry<'compounds'>) {
  const { review, guide_revision } = entry.data;
  if (!guide_revision) return review.reviewer ? review.reviewed_at : undefined;
  const credit = confirmedEditorialReview(review, guide_revision, lastmod(entry));
  if (!credit) return reviewCompletionMonth(entry)?.label;
  return credit.monthOnly ? credit.dateLabel : credit.date;
}

export function confirmedEditorialReview(review: ReviewRecord, revision: unknown, modified?: string) {
  const date = review.editorial_review_confirmed_at;
  const name = review.reviewer?.trim();
  const credential = review.reviewer_credential?.trim();
  const link = review.reviewer_url;
  if (!name || !credential || typeof link !== 'string' || !/^https:\/\/(?:www\.)?linkedin\.com\/in\/[\w%-]+\/?$/.test(link)) return;
  if (!date || date !== review.reviewed_at || !modified || date < modified) return;
  if (!revision || review.editorial_review_revision !== revision) return;
  const month = reviewMonth(review);
  return {
    date: month?.iso ?? date,
    dateLabel: month?.label ?? fmtDate(date),
    monthOnly: Boolean(month),
    person: { '@type': 'Person', name, honorificSuffix: credential, sameAs: link },
  };
}
