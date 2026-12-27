// The documents as pages of the website: each is what its Markdown says now, and its links lead somewhere.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { documents, files, site, slug } from '../pages.mjs';

const root = path.resolve(import.meta.dirname, '../../..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const all = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const withoutCode = (markdown) => markdown.replace(/^```[\s\S]*?^```$/gm, '');
const anchors = (markdown) => all(withoutCode(markdown), /^#+ (.+)$/gm).map(slug);
const pages = documents.map(({ name }) => ({ name, page: read(`docs/${name}/index.html`), markdown: read(`docs/${name}.md`) }));

test('every page is made from its document as it is now', () => {
  for (const [name, text] of files()) assert.ok(read(`docs/${name}`) === text, `docs/${name} is old: run node evals/site/pages.mjs`);
});

test('nothing of a document is lost on the way', () => {
  for (const { name, page, markdown } of pages) {
    const prose = withoutCode(markdown), count = (text, pattern) => text.match(pattern)?.length ?? 0;
    assert.deepEqual(all(page, /<h[1-3] id="([^"]+)"/g), anchors(markdown), name);
    assert.equal(count(page, /<pre /g), count(markdown, /^```\w+$/gm), `${name}: blocks of code`);
    assert.equal(count(page, /<li>/g) - count(page.match(/<nav class="toc"[\s\S]*?<\/nav>/)[0], /<li>/g), count(prose, /^(?:-|\d+\.) /gm), `${name}: items`);
    // Every row but the one of dashes, and a head without words.
    assert.equal(count(page, /<tr>/g), count(prose, /^\|.*\|$/gm) - count(prose, /^\|(?: -+ \|)+$/gm) - count(prose, /^\|(?: \|)+$/gm), `${name}: rows`);
    assert.doesNotMatch(page.replace(/<pre[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, ''), /\*\*|\]\(|\\\|/, `${name}: Markdown is left`);
  }
});

test('every link on these pages leads somewhere', () => {
  for (const { name, page } of pages) {
    for (const link of all(page, /(?:href|src)="([^"]+)"/g)) {
      const [address, anchor] = link.split('#'), inside = address.match(/^https:\/\/github\.com\/ashkanRmk\/rabbit-hole\/blob\/main\/(.+)$/)?.[1];
      if (inside) {
        assert.ok(fs.existsSync(path.join(root, inside)), `${name}: ${link}`);
        if (anchor) assert.ok(anchors(read(inside)).includes(anchor), `${name}: ${link}`);
      } else if (address === '' || address.startsWith('/')) {
        const file = address === '' ? `docs/${name}/index.html` : `docs${address}${address.endsWith('/') ? 'index.html' : ''}`;
        assert.ok(fs.existsSync(path.join(root, file)), `${name}: ${link}`);
        if (anchor) assert.ok(read(file).includes(` id="${anchor}"`), `${name}: ${link}`);
      } else assert.match(link, /^https:\/\//, `${name}: ${link}`);
    }
  }
});

test('each page has an address, a title and a description of its own, and the sitemap names them all', () => {
  assert.deepEqual(all(read('docs/sitemap.xml'), /<loc>([^<]+)<\/loc>/g), [`${site}/`, ...documents.map(({ name }) => `${site}/${name}/`)]);
  for (const pattern of [/<title>([^<]+)</, /name="description" content="([^"]+)"/, /rel="canonical" href="([^"]+)"/]) {
    const found = [read('docs/index.html'), ...pages.map(({ page }) => page)].map((page) => page.match(pattern)[1]);
    assert.equal(new Set(found).size, found.length, String(pattern));
  }
  for (const { name, page } of pages) assert.ok(page.includes(`<link rel="canonical" href="${site}/${name}/">`), name);
});

test('one title, no id twice, and what the scripts look for is there', () => {
  const scripts = read('docs/site/copy.js') + read('docs/site/docs.js');
  for (const { name, page } of pages) {
    const ids = all(page, /\sid="([^"]+)"/g);
    assert.equal(new Set(ids).size, ids.length, name);
    assert.equal(page.match(/<h1[\s>]/g).length, 1, name);
    for (const id of all(scripts, /getElementById\('([^']+)'\)/g)) assert.ok(ids.includes(id), `${name}: #${id}`);
    for (const id of all(page, /data-copy="([^"]+)"/g)) assert.ok(ids.includes(id), `${name}: #${id}`);
    // A button that only a script can make work is hidden until there is one.
    for (const button of page.match(/<button[^>]*>/g) ?? []) assert.match(button, /\shidden/);
    const levels = all(page, /<h([1-6])[\s>]/g).map(Number);
    levels.forEach((level, i) => assert.ok(!i || level <= levels[i - 1] + 1, `${name}: h${level} after h${levels[i - 1]}`));
  }
});
