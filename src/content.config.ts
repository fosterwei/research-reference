// Collections mirror docs/content-contract.md. The Python validator is the
// authoritative cross-record gate in CI; these schemas catch per-record shape
// at build time so a malformed record fails the deploy, not the reader.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const STATUSES = ['discovered', 'researched', 'draft', 'reviewed', 'published', 'stale', 'retired'] as const;
export const EVIDENCE_LABELS = [
  'approved-label',
  'human-clinical-trial',
  'observational-human',
  'animal-preclinical',
  'mechanistic-in-vitro',
  'community-reported',
  'editorial',
] as const;

const status = z.enum(STATUSES);
const evidenceLabel = z.enum(EVIDENCE_LABELS);

const claim = z.object({
  value: z.string(),
  evidence_label: evidenceLabel,
  source_ids: z.array(z.string()),
  // Verbatim passage the value paraphrases; required by agent/AGENT.md for
  // agent-drafted claims and checked by the reviewer against the source.
  source_excerpt: z.string().optional(),
  calculator_doses: z.array(z.object({
    mcg: z.number().finite().positive(),
    arm: z.string().min(1),
  })).optional(),
  dose_timeline: z.object({
    source_id: z.string().min(1),
    end_week: z.number().int().positive(),
    week_basis: z.literal('treatment').optional(),
    steps: z.array(z.object({
      week: z.number().int().nonnegative(),
      amount: z.number().finite().positive(),
    })).nonempty(),
  }).optional(),
}).passthrough();

const source = z.object({
  id: z.string(),
  title: z.string(),
  url: z.string().url(),
  published: z.string(),
  kind: z.string().optional(),
}).passthrough();

const review = z.object({
  author: z.string().default(''),
  reviewer: z.string().default(''),
  reviewer_credential: z.string().default(''),
  reviewed_at: z.string().default(''),
  editorial_review_confirmed_at: z.string().date().optional(),
  review_date_precision: z.enum(['day', 'month']).optional(),
}).passthrough();

const changelogEntry = z.object({ date: z.string(), change: z.string() });

const seo = z.object({
  title: z.string().max(60),
  description: z.string().max(160),
}).partial();

// Fields every programmatic record shares.
const base = {
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  status,
  summary: z.string(),
  seo: seo.optional(),
  attributes: z.record(z.array(claim)).default({}),
  sources: z.array(source).default([]),
  related: z.array(z.string()).default([]),
  faq: z.array(z.object({ question: z.string(), answer: z.string() }).passthrough()).default([]),
  open_questions: z.array(z.string()).default([]),
  review: review.default({}),
  changelog: z.array(changelogEntry).default([]),
  uniqueness_pct: z.number().nullable().optional(),
};

const compounds = defineCollection({
  loader: glob({ pattern: '*.json', base: './data/compounds' }),
  schema: z.object({
    type: z.literal('compound'),
    preferred_name: z.string(),
    aliases: z.array(z.string()).default([]),
    evidence_tier: evidenceLabel,
    comparison_peers: z.array(z.string()).default([]),
    // A preset product may have verified study masses but no vial conversions.
    calculator_context: z.object({
      note: z.string().trim().min(1),
      source_id: z.string().trim().min(1),
    }).optional(),
    dose_chart: z.object({
      title: z.string().trim().max(60).optional(),
      caption: z.string().trim().optional(),
      alt: z.string().trim().optional(),
      width: z.number().int().positive().optional(),
      image: z.string().regex(/^\/images\/editorial\/(?!.*\.\.)[\p{L}\p{N}_. /()-]+\.(?:jpe?g|png|webp|avif|gif)$/iu).optional(),
      hidden: z.boolean().optional(),
    }).optional(),
    evidence_chart: z.object({
      caption: z.string().trim().optional(),
      order: z.enum(['default', 'count', 'alphabetical']).optional(),
      hidden: z.boolean().optional(),
    }).optional(),
    media: z.object({ walkthrough_video: z.string().default(''), transcript: z.string().default('') }).partial().optional(),
    evidence_summary: z.any().optional(),
    ...base,
  }).passthrough(),
});

const stacks = defineCollection({
  loader: glob({ pattern: '*.json', base: './data/stacks' }),
  schema: z.object({
    type: z.literal('stack'),
    title: z.string(),
    components: z.array(z.string()).min(2),
    ...base,
  }).passthrough(),
});

const comparisons = defineCollection({
  loader: glob({ pattern: '*.json', base: './data/comparisons' }),
  schema: z.object({
    type: z.literal('comparison'),
    title: z.string(),
    sides: z.array(z.string()).length(2).optional(),
    approval_labels: z.record(z.string().trim().min(1)).optional(),
    ...base,
  }).passthrough(),
});

const tools = defineCollection({
  loader: glob({ pattern: '*.json', base: './data/tools' }),
  schema: z.object({
    type: z.literal('tool'),
    title: z.string(),
    formula: z.string(),
    ...base,
  }).passthrough(),
});

const posts = defineCollection({
  loader: glob({ pattern: '*.json', base: './data/posts' }),
  schema: z.object({
    type: z.literal('post'),
    title: z.string(),
    category: z.string(),
    excerpt: z.string(),
    body: z.string(),
    ...base,
    // Posts carry excerpt, not summary (docs/content-contract.md); the shared
    // base made summary required, so no post could ever build.
    summary: z.string().default(''),
  }).passthrough(),
});

export const collections = { compounds, stacks, comparisons, tools, posts };
