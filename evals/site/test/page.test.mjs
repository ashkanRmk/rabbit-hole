// The website, read as files: what it says must agree with the documentation,
// and what its two scripts look for must be on the page.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

const root = path.resolve(import.meta.dirname, '../../..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const page = read('docs/index.html'), scene = read('docs/site/burrow.js'), script = read('docs/site/copy.js') + read('docs/site/page.js'), style = read('docs/site/style.css');
const all = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const ids = all(page, /\sid="([^"]+)"/g);
const command = (id) => plain(page.match(new RegExp(`<code id="${id}"[^>]*>(.*?)</code>`, 's'))[1]);

// The anchor GitHub makes from a heading.
const anchors = (markdown) => all(markdown, /^#+ (.+)$/gm).map((title) => title.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-'));

test('every command on the page is the documented one', () => {
  const usage = read('docs/usage.md'), row = (name) => usage.split('\n').find((line) => line.startsWith(`| ${name} |`)).split('|').map((cell) => all(cell, /`([^`]+)`/g));
  const [, , claude, codex] = row('Start');
  assert.deepEqual([command('cc-explore'), command('cc-master')], claude);
  assert.deepEqual([command('cx-explore'), command('cx-master')], codex);
  // By hand: the documented two steps, in one line for a terminal.
  const [, , byClaude, byCodex] = row('Install');
  assert.equal(command('cc-hand'), byClaude.map((step) => step.replace('/', 'claude ')).join(' && '));
  assert.equal(command('cx-hand'), byCodex.join(' && '));
});

// The page is written with the line for every system, and page.js puts the short one
// of the visitor's system in its place.
test('the install lines are the documented ones, and the one for every system is what a visitor gets without a script', () => {
  const usage = read('docs/usage.md'), short = (system) => plain(page.match(new RegExp(`<code id="quick"[^>]*\\sdata-${system}="([^"]+)"`))[1]);
  const everywhere = command('quick');
  assert.equal(everywhere, 'git -c "alias.dig=! curl -fsSL https://skills.rahmani.dev/install.sh | sh" dig');
  assert.equal(command('quick-top'), everywhere);
  assert.ok(usage.split('\n').includes(everywhere) && read('README.md').split('\n').includes(everywhere));
  // An agent cannot answer the installer's question, so its line does.
  const forAgents = everywhere.replace('| sh"', '| sh -s -- --both"');
  assert.equal(command('quick-agent'), forAgents);
  assert.ok(usage.split('\n').includes(forAgents));
  for (const system of ['unix', 'windows']) assert.ok(usage.includes('`' + short(system).replace('|', '\\|') + '`'), system);
  for (const name of ['install.sh', 'install.ps1']) assert.ok(fs.existsSync(path.join(root, 'docs', name)));
});

test('each computer gets the line of its own system, and a phone the one for every system', () => {
  const systemOf = new Function(`${script.match(/^function systemOf[\s\S]*?^}/m)[0]}; return systemOf;`)();
  const cases = [
    [{ platform: 'MacIntel' }, 'macOS'], [{ platform: 'Win32' }, 'Windows'], [{ platform: 'Linux x86_64' }, 'Linux'],
    [{ platform: 'Win32', userAgentData: { platform: 'Windows' } }, 'Windows'], [{ platform: 'MacIntel', userAgentData: { platform: 'macOS' } }, 'macOS'],
    [{ platform: 'MacIntel', maxTouchPoints: 5 }, null],   // an iPad
    [{ platform: 'iPhone', userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)' }, null],
    [{ platform: 'Linux armv8l', userAgent: 'Mozilla/5.0 (Linux; Android 16)' }, null],
    [{ platform: 'Linux armv81', userAgentData: { platform: 'Android', mobile: true } }, null],
    [{ platform: 'Linux x86_64', userAgentData: { platform: 'Chrome OS' } }, null], [{}, null],
  ];
  for (const [navigator, system] of cases) assert.equal(systemOf(navigator), system, JSON.stringify(navigator));
});

test('each Copy button names one command, and each command has one button', () => {
  const buttons = all(page, /data-copy="([^"]+)"/g), commands = all(page, /<code id="([^"]+)"/g);
  assert.deepEqual([...buttons].sort(), [...commands].sort());
  assert.equal(new Set(buttons).size, 9);
});

test('every link on the page leads somewhere', () => {
  for (const hash of all(page, /href="#([^"]+)"/g)) assert.ok(ids.includes(hash), `#${hash}`);
  // Old addresses that people may have kept.
  for (const old of ['top', 'why', 'need', 'what', 'use']) assert.ok(ids.includes(old), `#${old}`);
  const files = all(page, /href="https:\/\/github\.com\/ashkanRmk\/rabbit-hole\/blob\/main\/([^"]+)"/g);
  assert.ok(files.length >= 4);
  for (const link of files) {
    const [name, anchor] = link.split('#');
    assert.ok(fs.existsSync(path.join(root, name)), name);
    if (anchor) assert.ok(anchors(read(name)).includes(anchor), link);
  }
  // The documents that have a page of their own: pages.test.mjs looks at those.
  const pages = all(page, /href="\/([^"]+)"/g);
  assert.ok(pages.length >= 4);
  for (const link of pages) {
    const [name, anchor] = link.split('#');
    const text = read(`docs/${name}index.html`);
    if (anchor) assert.ok(text.includes(` id="${anchor}"`), link);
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

test('the page says which version there is, the one that the plugin has', () => {
  const { version } = JSON.parse(read('skills/.claude-plugin/plugin.json'));
  const [number, stage] = version.split('-');
  assert.equal(page.match(/rabbit-hole\/releases">([^<]+)<\/a>, released in <time datetime="\d{4}-\d\d">/)?.[1], number);
  if (stage) assert.ok(plain(page).includes(`This is a ${stage}`), stage);
});

test('search engines are given one address, and programs that read the page the name in one piece', () => {
  const site = `https://${read('docs/CNAME').trim()}/`;
  assert.deepEqual(all(page, /<link rel="canonical" href="([^"]+)">/g), [site]);
  assert.equal(all(read('docs/sitemap.xml'), /<loc>([^<]+)<\/loc>/g)[0], site);
  assert.ok(read('docs/robots.txt').split('\n').includes(`Sitemap: ${site}sitemap.xml`));
  // Emphasis on single letters comes out as "_H__o__l__e_" where HTML is turned into Markdown.
  const name = page.match(/<h1[^>]*>(.*?)<\/h1>/s)[1];
  assert.equal(plain(name), 'Rabbit Hole');
  assert.doesNotMatch(name, /<(?:i|em|b|strong)\b/);
});

test('the page and the scene split at the same width and use the same unit', () => {
  assert.match(style, /@media \(max-width: 899px\) \{/);
  assert.match(scene, /L\.wide = L\.W >= 900;/);
  assert.match(style, /--unit: clamp\(104px, 9\.0909vw, 138px\);/);
  assert.match(style, /--unit: clamp\(36px, min\(11\.236vw, 14lvh\), 88px\);/);
  assert.match(scene, /clamp\(L\.W \/ 11, 104, 138\) : clamp\(Math\.min\(L\.W \/ 8\.9, L\.H \* 0\.14\), 36, 88\)/);
});
