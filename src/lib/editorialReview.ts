interface ReviewRecord {
  reviewer?: string;
  reviewer_credential?: string;
  reviewer_url?: unknown;
  reviewed_at?: string;
  editorial_review_confirmed_at?: string;
  editorial_review_revision?: unknown;
}

export function confirmedEditorialReview(review: ReviewRecord, revision: unknown, modified?: string) {
  const date = review.editorial_review_confirmed_at;
  const name = review.reviewer?.trim();
  const credential = review.reviewer_credential?.trim();
  const link = review.reviewer_url;
  if (!name || !credential || typeof link !== 'string' || !/^https:\/\/(?:www\.)?linkedin\.com\/in\/[\w%-]+\/?$/.test(link)) return;
  if (!date || date !== review.reviewed_at || !modified || date < modified) return;
  if (!revision || review.editorial_review_revision !== revision) return;
  return { date, person: { '@type': 'Person', name, honorificSuffix: credential, sameAs: link } };
}
