import type { APIRoute } from 'astro';
import { records } from '../../lib/collections';
import { doseFigureGroup, doseFigureTimeline, type PClaim } from '../../lib/protocol';
import { isFinding } from '../../lib/cite';
import home from '../../copy/home.json';
import about from '../../copy/about.json';

const labelFor = (name: string) => {
  const words = name.replace(/([A-Z])/g, ' $1').replaceAll('-', ' ').toLowerCase();
  return words[0].toUpperCase() + words.slice(1);
};
const field = (name: string, widget = 'string', label = labelFor(name)) => ({ name, widget, label });
// The built-in HTML importer rejects captions, wrappers and definition lists.
const richText = (name: string, label: string) => field(name, 'article-html', label);
const optional = (name: string, label: string, widget = 'string') => ({ ...field(name, widget, label), required: false });
const chartFields = (timeline: boolean) => ({
  ...optional('dose_chart', 'Generated chart settings', 'object'),
  hint: 'Leave a field empty to use its automatic text or size. The cited study stays attached.',
  fields: [
    { ...optional('title', 'Chart title'), maxlength: 60 },
    optional('caption', 'Chart caption', 'text'),
    optional('alt', 'Chart alt text'),
    { ...optional('width', 'Display width in pixels', 'number'), min: 1, value_type: 'int' },
    { ...optional('image', 'Replacement image', 'image'), choose_url: false,
      accept: 'image/jpeg,image/png,image/webp,image/avif,image/gif',
      hint: timeline ? 'Replace the downloadable chart. The timeline and table still use the study data. Clear to restore automatic generation.'
        : 'Upload an image to replace the graph. Clear the image to restore automatic generation.' },
    optional('hidden', 'Hide the dose chart on the page', 'boolean'),
  ],
});
const evidenceChart = {
  ...optional('evidence_chart', 'Study dot chart settings', 'object'),
  hint: 'Each dot represents a study in the evidence table. The counts update with that table.',
  fields: [
    optional('caption', 'Study chart caption'),
    { ...optional('order', 'Group order', 'select'), options: [
      { label: 'People first', value: 'default' }, { label: 'Most studies first', value: 'count' },
      { label: 'Alphabetical', value: 'alphabetical' },
    ] },
    optional('hidden', 'Hide the study chart', 'boolean'),
  ],
};
const seo = {
  ...field('seo', 'object', 'Search preview'),
  fields: [
    { ...field('title'), maxlength: 60 },
    { ...field('description', 'text'), maxlength: 160 },
  ],
};
const faq = {
  ...field('faq', 'list', 'Frequently asked questions'), required: false,
  summary: '{{fields.question}}', fields: [field('question'), field('answer', 'text')],
};
const changelog = {
  ...field('changelog', 'list', 'Revision history'), summary: '{{fields.date}} · {{fields.change}}',
  hint: 'Append a dated entry describing the change before submitting it for review.',
  fields: [
    { ...field('date', 'datetime'), type: 'date', format: 'YYYY-MM-DD' },
    field('change', 'text', 'What changed'),
  ],
};
const sources = {
  ...field('sources', 'list'), summary: '{{fields.title}}', allow_reorder: false, allow_remove: false,
  hint: 'Append new references at the end. Existing IDs and positions are used in citations.',
  fields: [field('id', 'string', 'Source ID'), field('title'), field('url', 'string', 'Source URL'),
    field('published', 'string', 'Publication date'), {
      ...field('kind', 'select', 'Source type'), required: false,
      options: ['peer-reviewed', 'regulatory', 'preprint', 'clinical-registry', 'manufacturer', 'community', 'other'],
    }],
};
const sections = (compound: boolean) => ({
  ...field(compound ? 'guide' : 'sections', 'list', 'Article sections'),
  allow_reorder: !compound, allow_add: !compound, allow_remove: !compound,
  summary: '{{fields.heading}}',
  hint: compound ? 'Cite a source using {{cite:source-id}}.' : 'Cite sources by their position, e.g. [[1]].',
  fields: [
    { ...field('id', 'string', 'Section anchor'), readonly: compound, hint: 'Existing links use this anchor.' },
    field('heading'), { ...field('lede', 'text', 'Introduction'), required: false },
    { ...richText('html', 'Section text'), required: !compound },
  ],
});

function pageFields(copy: typeof home | typeof about) {
  return Object.entries(copy).map(([key, value]) => {
    if (key === 'seo') return seo;
    if (key === 'faq') return faq;
    if (Array.isArray(value)) {
      return { ...field(key, 'list'), field: field('text', 'text', 'Item') };
    }
    if (typeof value === 'object') {
      return { ...field(key, 'object'), fields: Object.keys(value).map(name => field(name, 'text')) };
    }
    return field(key, key.toLowerCase().endsWith('heading') ? 'string' : 'text');
  });
}

export const GET: APIRoute = async () => {
  const guides = (await records('compounds')).sort((a, b) => a.data.slug.localeCompare(b.data.slug, 'en'));
  const files = guides.flatMap(({ data }) => {
    const { slug } = data;
    const guide = data.guide_version === 2 && slug !== 'cagrilintide';
    const group = doseFigureGroup((data.attributes.protocol ?? []) as PClaim[], data.sources, slug);
    const dots = !guide && slug !== 'cagrilintide' && data.attributes.evidence_table?.some(isFinding);
    if (!guide && !group && !dots) return [];
    const fields = [
      ...(group ? [chartFields(!!doseFigureTimeline(group, data.sources))] : []),
      ...(group?.doses.length ? [{ ...field('attributes', 'object', 'Chart data'),
        fields: [field('protocol', 'study-chart', 'Study groups')] }] : []),
      ...(dots ? [evidenceChart] : []),
      ...(guide ? [seo, sections(true), faq, sources] : []),
      changelog,
    ];
    return [{ name: slug, label: data.preferred_name + (guide ? '' : ' (charts only)'),
      file: `data/compounds/${slug}.json`, preview_path: `compounds/${slug}`, fields }];
  });
  const config = {
    backend: { name: 'github', repo: 'fosterwei/research-reference', branch: 'main', auth_methods: ['token'] },
    publish_mode: 'editorial_workflow',
    output: { omit_empty_optional_fields: true },
    site_url: 'https://www.dashnaiv.com',
    media_folder: 'public/images/editorial', public_folder: '/images/editorial',
    collections: [
      {
        name: 'posts', label: 'Blog articles', folder: 'data/posts', format: 'json', extension: 'json',
        create: false, delete: false, publish: false,
        preview_path: 'blog/{{filename}}',
        fields: [field('title'), seo, field('excerpt', 'text'), richText('body', 'Introduction'),
          sections(false), faq, sources, changelog],
      },
      {
        name: 'pages', label: 'Site pages', publish: false,
        files: [
          { name: 'home', label: 'Homepage', file: 'src/copy/home.json', preview_path: '/', fields: pageFields(home) },
          { name: 'about', label: 'About', file: 'src/copy/about.json', preview_path: 'about', fields: pageFields(about) },
        ],
      },
      {
        name: 'compounds', label: 'Compound guides', publish: false,
        files,
      },
    ],
  };
  // JSON is also valid YAML. Serve the same configuration in dev and in the static build.
  return new Response(JSON.stringify(config), { headers: { 'Content-Type': 'application/yaml' } });
};
