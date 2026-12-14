// npm run build && npx playwright-core install chromium && node scripts/test_cms.mjs
// Use the built admin page and its pinned CMS. Local mode writes only to Chromium's
// private, temporary filesystem. No GitHub login or repository writes are involved.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const config = readFileSync('dist/admin/config.yml', 'utf8');
const file = 'data/posts/amylin-analogs.json';
const post = JSON.parse(readFileSync(file, 'utf8'));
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
    if (!/^\/admin\/[\w.-]*$/.test(path)) return route.fulfill({ status: 404 });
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
    [file]: JSON.stringify(post) });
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
} finally {
  await browser.close();
}
