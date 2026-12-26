// The website, read as files: what it says must agree with the documentation,
// and what its two scripts look for must be on the page.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

const root = path.resolve(import.meta.dirname, '../../..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const page = read('docs/index.html'), scene = read('docs/site/burrow.js'), script = read('docs/site/page.js'), style = read('docs/site/style.css');
const all = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const ids = all(page, /\sid="([^"]+)"/g);
const command = (id) => plain(page.match(new RegExp(`<code id="${id}">(.*?)</code>`, 's'))[1]);

// The anchor GitHub makes from a heading.
const anchors = (markdown) => all(markdown, /^#+ (.+)$/gm).map((title) => title.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-'));

test('every command on the page is the documented one', () => {
  const usage = read('docs/usage.md'), row = (name) => usage.split('\n').find((line) => line.startsWith(`| ${name} |`)).split('|').map((cell) => all(cell, /`([^`]+)`/g));
  const [, , claude, codex] = row('Start');
  assert.deepEqual([command('cc-explore'), command('cc-master')], claude);
  assert.deepEqual([command('cx-explore'), command('cx-master')], codex);
  assert.ok(usage.split('\n').includes(command('quick')) && read('README.md').split('\n').includes(command('quick')));
  assert.ok(usage.split('\n').includes(command('quick-windows')) && read('README.md').split('\n').includes(command('quick-windows')));
  // By hand: the documented two steps, in one line for a terminal.
  const [, , byClaude, byCodex] = row('Install');
  assert.equal(command('cc-hand'), byClaude.map((step) => step.replace('/', 'claude ')).join(' && '));
  assert.equal(command('cx-hand'), byCodex.join(' && '));
});

test('each Copy button names one command, and each command has one button', () => {
  const buttons = all(page, /data-copy="([^"]+)"/g), commands = all(page, /<code id="([^"]+)"/g);
  assert.deepEqual([...buttons].sort(), [...commands].sort());
  assert.equal(new Set(buttons).size, 8);
});

test('every link on the page leads somewhere', () => {
  for (const hash of all(page, /href="#([^"]+)"/g)) assert.ok(ids.includes(hash), `#${hash}`);
  // Old addresses that people may have kept.
  for (const old of ['top', 'why', 'need', 'what', 'use']) assert.ok(ids.includes(old), `#${old}`);
  const files = all(page, /href="https:\/\/github\.com\/ashkanRmk\/rabbit-hole\/blob\/main\/([^"]+)"/g);
  assert.ok(files.length >= 5);
  for (const link of files) {
    const [name, anchor] = link.split('#');
    assert.ok(fs.existsSync(path.join(root, name)), name);
    if (anchor) assert.ok(anchors(read(name)).includes(anchor), link);
  }
  for (const file of all(page, /(?:src|href)="(site\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, 'docs', file)), file);
});

test('what the scripts look for is on the page', () => {
  const steps = all(page, /data-step="([^"]+)"/g);
  assert.equal(new Set(steps).size, steps.length);
  const wanted = new Set([...all(scene, /\b(?:step|mid|below)\('([a-z]+)'\)/g)]);
  assert.ok(wanted.size > 10);
  for (const name of wanted) assert.ok(steps.includes(name), `data-step="${name}"`);
  for (const id of [...all(scene + script, /getElementById\('([^']+)'\)/g), ...all(scene, /\bfrom\('([a-z]+)'\)/g)]) assert.ok(ids.includes(id), `#${id}`);
  assert.equal(new Set(ids).size, ids.length, 'an id is used twice');
});

test('one title, no heading level left out, and nothing that only a script can show', () => {
  const levels = all(page, /<h([1-6])[\s>]/g).map(Number);
  assert.equal(levels.filter((level) => level === 1).length, 1);
  levels.forEach((level, i) => assert.ok(!i || level <= levels[i - 1] + 1, `h${level} after h${levels[i - 1]}`));
  // Without a script both agents are readable; the buttons, which need one, are hidden.
  assert.doesNotMatch(page, /class="agent"[^>]*hidden/);
  for (const button of page.match(/<button[^>]*(?:data-copy|id="rabbit")[^>]*>/g)) assert.match(button, /\shidden/);
});

test('the page and the scene split at the same width and use the same unit', () => {
  assert.match(style, /@media \(max-width: 899px\) \{/);
  assert.match(scene, /L\.wide = L\.W >= 900;/);
  assert.match(style, /--unit: clamp\(104px, 9\.0909vw, 138px\);/);
  assert.match(style, /--unit: clamp\(36px, min\(11\.236vw, 14lvh\), 88px\);/);
  assert.match(scene, /clamp\(L\.W \/ 11, 104, 138\) : clamp\(Math\.min\(L\.W \/ 8\.9, L\.H \* 0\.14\), 36, 88\)/);
});
