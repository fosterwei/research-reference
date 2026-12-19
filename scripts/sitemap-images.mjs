import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { decodeXML, escapeText } from 'entities';
import { parse } from 'parse5';

// Use the rendered page so uploaded images, authored figures and generated
// charts follow the same rules, including when an editor hides a figure.
function pageImages(dir, page) {
  const filename = new URL('.' + page.pathname.replace(/\/?$/, '/index.html'), dir);
  const images = new Set();

  function visit(node) {
    if (node.tagName === 'img') {
      const src = node.attrs.find(attr => attr.name === 'src')?.value.trim();
      if (!src) return;
      const image = new URL(src, page);
      if (image.origin !== page.origin) return;
      image.hash = '';
      const file = new URL('.' + image.pathname, dir);
      if (!statSync(file, { throwIfNoEntry: false })?.isFile()) {
        throw new Error(`Missing sitemap image ${image.href} on ${page.href}`);
      }
      images.add(image.href);
    }
    for (const child of node.childNodes ?? []) visit(child);
  }

  visit(parse(readFileSync(filename, 'utf8')));
  if (images.size > 1000) throw new Error(`Too many sitemap images on ${page.href}`);
  return [...images].map(url => `<image:image><image:loc>${escapeText(url)}</image:loc></image:image>`).join('');
}

export function addSitemapImages({ dir }) {
  const file = new URL('sitemap.xml', dir);
  const xml = readFileSync(file, 'utf8');
  // Enrich only the entries selected by sitemap.xml.ts, preserving their dates.
  const result = xml.replace(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g, (entry, loc) => {
    const images = pageImages(dir, new URL(decodeXML(loc)));
    return entry.replace('</url>', () => images + '</url>');
  });
  writeFileSync(file, result);
}
