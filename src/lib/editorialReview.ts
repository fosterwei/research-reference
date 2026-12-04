import { fmtDate } from './format';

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

export function reviewMonth(review: ReviewRecord) {
  if (review.review_date_precision !== 'month' || !review.reviewed_at) return;
  return { iso: review.reviewed_at.slice(0, 7), label: monthYear.format(new Date(review.reviewed_at)) };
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
