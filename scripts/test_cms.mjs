// npm run build && npx playwright-core install chromium && node scripts/test_cms.mjs
// Use the built admin page and its pinned CMS. Local mode writes only to Chromium's
// private, temporary filesystem. No GitHub login or repository writes are involved.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const config = readFileSync('dist/admin/config.yml', 'utf8');
const file = 'data/posts/amylin-analogs.json';
const post = JSON.parse(readFileSync(file, 'utf8'));
const compoundFile = 'data/compounds/retatrutide.json';
const compound = JSON.parse(readFileSync(compoundFile, 'utf8'));
// Put a captioned table in the first visible rich field to avoid scrolling through
// the CMS's virtualized section list. A bare table doesn't trigger the import error.
post.body = '<div class="tblwrap"><table class="tbl"><caption>Title</caption>' +
  '<thead><tr><th scope="col">Heading</th></tr></thead><tbody>{{teichman-single-dose-rows}}' +
  '<tr><td>Cell [[1]]</td></tr></tbody></table></div>' +
  '<p><a href="https://example.org/" target="_blank" rel="nofollow noopener">Source</a></p>';

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage({ locale: 'en-US' });
  await page.route('http://localhost/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (!/^\/(?:admin|_astro)\/[\w.-]*$/.test(path)) return route.fulfill({ status: 404 });
    return route.fulfill({ path: 'dist' + (path === '/admin/' ? '/admin/index.html' : path) });
  });
  await page.addInitScript(() => {
    window.showDirectoryPicker = async () => (await navigator.storage.getDirectory())
      .getDirectoryHandle('research-reference', { create: true });
  });
  await page.goto('http://localhost/admin/');
  await page.evaluate(async files => {
    const root = await window.showDirectoryPicker();
    for (const [name, value] of Object.entries(files)) {
      let folder = root;
      const parts = name.split('/');
      for (const part of parts.slice(0, -1)) {
        folder = await folder.getDirectoryHandle(part, { create: true });
      }
      const handle = await folder.getFileHandle(parts.at(-1), { create: true });
      const writer = await handle.createWritable();
      await writer.write(value);
      await writer.close();
    }
  }, { '.git/config': '[core]\nrepositoryformatversion = 0\n', 'public/admin/config.yml': config,
    [file]: JSON.stringify(post), [compoundFile]: JSON.stringify(compound) });
  await page.getByRole('button', { name: /Local Repository/i }).click();
  await page.getByText(post.title, { exact: true }).first().click();
  const error = page.getByText(/Unable to enable rich text mode/);
  const caption = page.locator('[contenteditable=true] caption').first();
  await caption.or(error).first().waitFor();
  assert.equal(await error.isVisible(), false, 'Unable to enable rich text mode');
  const editor = page.locator('.article-editor').first();
  await editor.getByRole('button', { name: 'HTML' }).click();
  assert.equal(await editor.locator('textarea').inputValue(), post.body);
  await editor.getByRole('button', { name: 'Rich text' }).click();
  await page.locator('[contenteditable=true] a').first().click();
  await caption.click();
  await page.keyboard.press('End');
  await page.keyboard.type(' edited');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const expected = post.body.replace('Title', 'Title edited');
  await page.waitForFunction(async ({ file, expected }) => {
    let folder = await window.showDirectoryPicker();
    const parts = file.split('/');
    for (const part of parts.slice(0, -1)) folder = await folder.getDirectoryHandle(part);
    const handle = await folder.getFileHandle(parts.at(-1));
    return JSON.parse(await (await handle.getFile()).text()).body === expected;
  }, { file, expected }, { timeout: 10000 });
  console.log('CMS saved the edited caption with table markup, link and citation intact.');

  await page.waitForURL(url => !url.hash.includes('/entries/'));
  await page.getByText(post.title, { exact: true }).first().click();
  const button = name => editor.getByRole('button', { name, exact: true });
  const upload = editor.locator('input[type=file]');
  await caption.click();
  await button('Add image').click();
  await upload.setInputFiles('public/icon-192.png');
  await button('Insert image').click();
  await editor.getByRole('alert').waitFor();
  await editor.getByLabel('Alt text').fill('First image');
  await editor.getByLabel('Caption (optional)').fill('Illustration [[1]]');
  await button('Insert image').click();
  // A caret in a table places the figure after its wrapper, before the next paragraph.
  await editor.locator('.tblwrap + figure img').click();
  await upload.setInputFiles('public/icon-512.png');
  await page.waitForFunction(() => document.querySelector('.image-details img')?.naturalWidth === 512);
  await editor.getByLabel('Alt text').fill('Replacement image');
  await editor.getByLabel('Caption (optional)').fill('Updated illustration');
  await editor.getByLabel(/Display width/).fill('120');
  await button('Apply changes').click();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.waitForURL(url => !url.hash.includes('/entries/'));
  const saved = await page.evaluate(async file => {
    const root = await window.showDirectoryPicker();
    const posts = await (await root.getDirectoryHandle('data')).getDirectoryHandle('posts');
    const handle = await posts.getFileHandle(file.split('/').at(-1));
    const images = await (await root.getDirectoryHandle('public')).getDirectoryHandle('images');
    const library = await images.getDirectoryHandle('editorial');
    const names = [];
    for await (const name of library.keys()) names.push(name);
    return { body: JSON.parse(await (await handle.getFile()).text()).body, names };
  }, file);
  assert.deepEqual(saved.names, ['icon-512.png']);
  assert.equal(saved.body.replace(/<figure.*?<\/figure>/, ''), expected);
  assert.ok(saved.body.includes('src="/images/editorial/icon-512.png"'));
  assert.match(saved.body, /width="512" height="512"/);
  assert.match(saved.body, /width:120px/);
  assert.match(saved.body, /alt="Replacement image"/);
  assert.ok(saved.body.includes('<figcaption>Updated illustration [[1]]</figcaption>'));
  assert.doesNotMatch(saved.body, /blob:|srcset=/);
  console.log('CMS saved the replacement file, alt text, width and caption with its citation.');

  await page.goto('http://localhost/admin/#/collections/compounds/entries/retatrutide');
  const chart = page.locator('.study-chart:has(button)').first();
  const chartButton = name => chart.getByRole('button', { name, exact: true });
  if (!compound.dose_chart) await page.getByText(/Add .*Generated chart/i).first().click();
  await page.getByLabel('Chart title', { exact: true }).first().fill('Trial groups & timeline');
  await page.getByLabel('Display width in pixels', { exact: true }).first().fill('560');
  await chartButton('Edit chart data').click();
  const amount = chart.getByLabel('Amount (mg)').first();
  await amount.fill('0');
  assert.ok(await chartButton('Apply chart data').isDisabled());
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const warning = page.getByRole('alertdialog');
  await warning.getByText(/Apply or cancel the chart edits/).waitFor();
  await warning.getByRole('button', { name: 'OK' }).click();
  const first = compound.attributes.protocol.find(row => row.dose_timeline);
  const edited = first.dose_timeline.steps[0].amount + 0.125;
  await amount.fill(String(edited));
  await chartButton('Apply chart data').click();
  const svg = decodeURIComponent(await chart.locator('img').getAttribute('src'));
  assert.ok(svg.includes('Trial groups &amp; timeline') && svg.includes('>' + edited + '</text>'));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.waitForURL(url => !url.hash.includes('/entries/'));
  const entry = await page.evaluate(async () => {
    const root = await window.showDirectoryPicker();
    const folder = await (await root.getDirectoryHandle('data')).getDirectoryHandle('compounds');
    const handle = await folder.getFileHandle('retatrutide.json');
    return JSON.parse(await (await handle.getFile()).text());
  });
  first.dose_timeline.steps[0].amount = edited;
  assert.deepEqual(entry.attributes, compound.attributes);
  assert.deepEqual(entry.sources, compound.sources);
  assert.equal(entry.dose_chart.title, 'Trial groups & timeline');
  assert.equal(entry.dose_chart.width, 560);
  assert.notEqual(entry.guide_revision, compound.guide_revision);
  console.log('CMS validated, previewed and saved the timeline with its cited records intact.');
} finally {
  await browser.close();
}
