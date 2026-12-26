// The notebook as the learner meets it: the pages, the links, and their own edits.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { box, day, did } from './box.mjs';

const links = (text) => [...text.matchAll(/\]\((?:<([^>\n]+)>|([^)\s]+))\)/g)].map((match) => decodeURIComponent(match[1] ?? match[2]));
const home = '[Home](../Overview.md)';

function filled(t, more = {}) {
  const b = box(t, 'پایتون with space');
  b.start(more);
  b.write('Notes/حلقه‌ها (for) #1.md', `# حلقه‌ها\n\n${home}\n`);
  b.write('Practice/جمع total.md', `# جمع\n\n${home}\n`);
  b.write('Roadmap.md', '# Road\n\n[Home](Overview.md)\n');
  b.save(1, { ...did('loops', 'helped', { title: 'حلقه‌ها', note: 'Notes/حلقه‌ها (for) #1.md', ask: 'Write a loop from memory' }), now: { task: 'Fix the total', link: 'Practice/جمع total.md', done_when: 'it prints 45', private: 'the bound is wrong' } });
  return b;
}

// Follows links as a reader does, from the first page.
function reach({ dir }, from = 'Overview.md') {
  const steps = new Map([[from, 0]]);
  for (const [name, n] of steps) {
    if (!name.endsWith('.md')) continue;
    for (const target of links(fs.readFileSync(path.join(dir, name), 'utf8'))) {
      const to = path.join(path.dirname(name), target);
      assert.ok(fs.existsSync(path.join(dir, to)), `${name} links to ${target}`);
      if (!steps.has(to)) steps.set(to, n + 1);
    }
  }
  return steps;
}

test('every page is reached from the first in one or two clicks, whatever its name, and leads back', (t) => {
  const b = filled(t);
  const steps = reach(b);
  assert.equal(steps.get('Practice/جمع total.md'), 1);
  for (const name of b.list().filter((one) => one.endsWith('.md'))) {
    assert.ok(steps.get(name) <= 2, `${name}: ${steps.get(name)}`);
    assert.ok(reach(b, name).has('Overview.md'), `${name} leads home`);
  }
});

test('the first page holds the goal and one task before anything else, and never what is private', (t) => {
  const { read } = filled(t);
  const page = read('Overview.md');
  assert.ok(page.indexOf('Add up a list') < page.indexOf('Fix the total') && page.indexOf('Fix the total') < page.indexOf('Find your way'));
  for (const name of ['Overview.md', 'Review.md', 'Progress.md']) assert.doesNotMatch(read(name), /the bound is wrong/);
  assert.match(read('Review.md'), /from 2026-12-27:\*\* Write a loop from memory/);
  assert.doesNotMatch(page, /\btoday\b/i);
});

test('in Persian every line of the made parts begins with Persian, so that it reads from the right', (t) => {
  const { read, save } = filled(t, { lang: 'fa' });
  save(2, { evidence: [{ skill: 'async', title: 'async/await', kind: 'helped', did: 'یه تابع نوشتی', ask: 'await یعنی چی؟' }], now: { task: 'print رو درست کن' }, mistakes: [{ id: 'm', believed: 'x', really: 'y' }], finished: 'Python رو یاد گرفتی' });
  for (const name of ['Overview.md', 'Review.md', 'Progress.md']) {
    for (const line of read(name).split('\n').filter((one) => /\p{L}/u.test(one) && !one.startsWith('<!--') && !one.startsWith('# '))) assert.match(line.replace(/^[^\p{L}\u200f]+/u, ''), /^[\u0600-\u06FF\u200f]/, `${name}: ${line}`);
  }
});

test('a task without a page says so, and one with a page does not', (t) => {
  const { read, save } = filled(t);
  assert.doesNotMatch(read('Overview.md'), /no page of its own/);
  save(2, { now: { task: 'Try it at the piano' } });
  assert.match(read('Overview.md'), /Try it at the piano\n\nThis one has no page of its own/);
});

test('a language without words of its own can bring them', (t) => {
  const { start, read } = box(t);
  start({ lang: 'de', labels: { goal: 'Dein Ziel', next: 'Als Nächstes', updated: 'Stand {}' } });
  assert.match(read('Overview.md'), /\*\*Dein Ziel:\*\*[\s\S]*## Als Nächstes[\s\S]*Stand 2026-12-26/);
});

test('what the learner writes around the made part stays to the byte', (t) => {
  const { read, write, save } = filled(t);
  write('Overview.md', `Before.\n${read('Overview.md')}\n## Mine\n\nI like this.  \n`);
  save(2, { now: { task: 'Another' } });
  const page = read('Overview.md');
  assert.ok(page.startsWith('Before.\n# Learn loops\n'));
  assert.ok(page.endsWith('\n## Mine\n\nI like this.  \n'));
  assert.match(page, /Another/);
});

test('what the learner writes inside the made part is moved below it and reported', (t) => {
  const { read, write, save } = filled(t);
  write('Overview.md', read('Overview.md').replace('it prints 45', 'it prints 45\n\nAsk Sara about this!'));
  const { out } = save(2, { now: { task: 'Another' } });
  assert.deepEqual(out.learner_edits_moved_below_in, ['Overview.md']);
  const page = read('Overview.md');
  assert.ok(page.indexOf('Ask Sara about this!') > page.indexOf('<!-- /mentor -->'));
  assert.equal(page.match(/Ask Sara/g).length, 1);
  assert.equal(page.match(/Fix the total/g), null, 'the old task is not taken for theirs');
  save(3, { now: { task: 'A third' } });
  assert.equal(read('Overview.md').match(/Ask Sara/g).length, 1, 'once');
});

test('without the record of the last text, all of an edited part is kept', (t) => {
  const { read, write, save, dir } = filled(t);
  write('Overview.md', read('Overview.md').replace('it prints 45', 'it prints 46, says the book'));
  fs.rmSync(path.join(dir, '.master/seen.json'));
  save(2, { now: { task: 'Another' } });
  assert.match(read('Overview.md'), /says the book/);
});

test('a first page that was emptied, deleted or stripped of its marks comes back without losing words', (t) => {
  const { read, write, open, dir } = filled(t);
  write('Overview.md', '# Mine now\n\nMy own words.\n');
  open();
  assert.match(read('Overview.md'), /^# Mine now\n\n<!-- mentor[\s\S]*Fix the total[\s\S]*My own words\.\n$/);
  fs.rmSync(path.join(dir, 'Overview.md'));
  open();
  assert.match(read('Overview.md'), /Fix the total/);
});

test('Windows line ends survive', (t) => {
  const { read, write, save } = filled(t);
  write('Overview.md', `${read('Overview.md')}\nMine.\n`.replaceAll('\n', '\r\n'));
  save(2, { now: { task: 'Another' } });
  assert.doesNotMatch(read('Overview.md').replaceAll('\r\n', ''), /\n/);
  assert.match(read('Overview.md'), /Another[\s\S]*Mine\./);
});

test('a session learns what changed in the files since the last save, until it saves', (t) => {
  const { read, write, open, save, dir } = filled(t);
  write('Practice/جمع total.md', `${read('Practice/جمع total.md')}\nMy answer\n`);
  const expected = { changed: ['Practice/جمع total.md'], gone: [] };
  assert.deepEqual(open().out.changed_since_last_save, expected);
  assert.deepEqual(open().out.changed_since_last_save, expected, 'also if the first session ended there');
  assert.deepEqual(save(2, did('loops', 'alone')).out.changed_since_last_save, expected, 'also who saves without having opened');
  assert.equal(open().out.changed_since_last_save, undefined);
  fs.rmSync(path.join(dir, 'Roadmap.md'));
  assert.deepEqual(open().out.changed_since_last_save.gone, ['Roadmap.md']);
});

test('a renamed note is found again in the list, and its old name is reported and not linked', (t) => {
  const b = filled(t);
  fs.renameSync(b.file('Notes/حلقه‌ها (for) #1.md'), b.file('Notes/loops.md'));
  const { out } = b.open();
  assert.match(out.fix[0], /if it was renamed/);
  reach(b);
  assert.match(b.read('Overview.md'), /\(Notes\/loops\.md\)/);
  assert.equal(b.save(2, { skills: { loops: { note: 'Notes/loops.md' } } }).out.fix, undefined);
  assert.match(b.read('Progress.md'), /\(Notes\/loops\.md\)/);
});

test('dead links and pages without a way home are named, and code is not taken for a link', (t) => {
  const { write, open } = filled(t);
  write('Notes/a.md', `# A\n\n${home} [gone](b.md) [web](https://example.org/x) [part](#top)\n\n\`\`\`js\nlist[0](nothing)\n\`\`\`\n`);
  write('Notes/c.md', '# C\n');
  assert.deepEqual(open().out.fix, ['Notes/a.md links to b.md, which is not there', 'Notes/c.md has no link home to Overview.md']);
});

test('settings of Obsidian and files that are no notes stay as they are', (t) => {
  const { write, save, read, list } = filled(t);
  write('.obsidian/workspace.json', '{"x": 1}');
  write('Projects/tracker/total.py', 'print(45)');
  const before = list();
  save(2, did('loops', 'alone'));
  assert.equal(read('.obsidian/workspace.json'), '{"x": 1}');
  assert.equal(read('Projects/tracker/total.py'), 'print(45)');
  assert.deepEqual(list(), before, 'and nothing new appears');
});

// Until 0.2.0 any text made the page say "You got there". Now the page says it when something they did alone stands behind it, and names that.
test('when the goal is reached the first page says so, and by what', (t) => {
  const { save, read } = filled(t);
  save(2, { goal: { done_when: 'it runs from an empty file' }, ...did('loops', 'alone'), finished: { outcome: 'achieved', text: 'You wrote it from an empty file.', proof: ['.1'] } }, day('2027-02-01'));
  assert.match(read('Overview.md'), /You got there:\*\* Add up a list[\s\S]*from an empty file[\s\S]*What showed it:\*\* alone loops \(2027-02-01\)[\s\S]*nothing has to follow/);
  assert.doesNotMatch(read('Overview.md'), /Nothing is waiting/);
});

test('an end in words alone is shown as an end, in their words, and not as something reached', (t) => {
  const { save, read } = filled(t);
  save(2, { finished: 'You wrote it from an empty file.', now: null }, day('2027-02-01'));
  assert.match(read('Overview.md'), /You wrapped this up:\*\* Add up a list[\s\S]*from an empty file[\s\S]*nothing has to follow/);
  assert.doesNotMatch(read('Overview.md'), /You got there|Nothing is waiting/);
});

test('with a long history the first page and what a session reads stay small', (t) => {
  const { start, save, open, write, read, dir } = box(t);
  start();
  const sizes = [];
  let rev = 1;
  for (const [until, date] of [[10, '2026-02-01'], [500, '2026-06-01']]) {
    // The log is filled directly: 500 processes would test the clock and not the size.
    const lines = [];
    for (; rev < until; rev++) lines.push(JSON.stringify({ v: 1, id: `made-${rev}`, at: `${date}T10:00:00+00:00`, data: { ...did(`skill-${rev % 80}`, 'helped', { note: `Notes/n${rev % 80}.md` }), decisions: ['x'.repeat(300)], facts: { [`fact ${rev}`]: 'y'.repeat(100) }, mistakes: [{ id: `m${rev % 40}`, believed: 'b'.repeat(200), really: 'r'.repeat(200) }], now: { task: 'Go on' } } }));
    for (let i = 0; i < Math.min(80, until); i++) write(`Notes/n${i}.md`, `# Note ${i}\n\n${home}\n${'long '.repeat(2000)}`);
    fs.appendFileSync(path.join(dir, '.master/events.jsonl'), `${lines.join('\n')}\n`);
    const { out } = open(day('2026-07-01'));
    assert.equal(out.rev, until);
    sizes.push([JSON.stringify(out).length, read('Overview.md').length]);
  }
  assert.ok(sizes[1][0] < 9000, `a session reads ${sizes[1][0]} characters`);
  assert.ok(sizes[1][1] < 1500, `the first page has ${sizes[1][1]} characters`);
  assert.equal(save(500, did('skill-1', 'alone')).out.rev, 501);
});

test('a comment that is quoted is seen on the page, and kept as it was in the record', (t) => {
  const { save, read, open } = filled(t);
  save(2, { now: { task: 'Hide a line with <!-- and -->' } });
  assert.match(read('Overview.md'), /Hide a line with &lt;!-- and -->/);
  assert.equal(open().out.now.task, 'Hide a line with <!-- and -->');
  save(3, { now: { task: 'Next' } });
  assert.doesNotMatch(read('Overview.md'), /Hide a line/);
});

test('code and tags in a text are shown as they are', (t) => {
  const { save, read, write } = filled(t);
  write('Practice/a.md', `# A\n\n${home}\n`);
  save(2, { now: { task: 'Say what nums[-1] gives', link: 'Practice/a.md#two', done_when: 'a <h1> shows, and `<b>` too, if a < b' } });
  const page = read('Overview.md');
  assert.match(page, /\[Say what nums\\\[-1\\\] gives\]\(Practice\/a\.md#two\)/);
  assert.match(page, /a &lt;h1> shows, and `<b>` too, if a < b/);
});

test('a task may lie on the web', (t) => {
  const { save, read } = filled(t);
  const { out } = save(2, { now: { task: 'Play', link: 'https://example.org/a?b=1#c' } });
  assert.equal(out.fix, undefined);
  assert.match(read('Overview.md'), /\[Play\]\(https:\/\/example\.org\/a\?b=1#c\)/);
});

test('with many exercises each is still reached, the last one first', (t) => {
  const b = filled(t);
  for (let i = 0; i < 9; i++) b.write(`Practice/p${i}.md`, `# P${i}\n\n${home}\n`);
  b.save(2, { now: { task: 'Go on', link: 'Practice/p8.md' } });
  const steps = reach(b);
  for (let i = 0; i < 9; i++) assert.ok(steps.get(`Practice/p${i}.md`) <= 2, `p${i}`);
  assert.match(b.read('Overview.md'), /\*\*Practice:\*\* \[P8\]/);
});

test('news of an edit survives opening, also of a page that is made anew, and code of theirs is news too', (t) => {
  const { read, write, open } = filled(t);
  write('Overview.md', read('Overview.md').replace('it prints 45', 'it prints 45\n\nMy line'));
  write('Practice/loop.py', 'print(1)');
  for (let i = 0; i < 2; i++) assert.deepEqual(open().out.changed_since_last_save.changed.sort(), ['Overview.md', 'Practice/loop.py']);
});

// The sample in the docs is the record of a run. Its pages are what the shipped helper makes of that record, and not what somebody wrote by hand.
test('the sample notebook in the docs is what this helper makes of its record', (t) => {
  const sample = path.join(import.meta.dirname, '../../../docs/sample-notebook');
  const { dir, open, read, list } = box(t, 'sample');
  fs.cpSync(sample, dir, { recursive: true });
  const before = Object.fromEntries(list().map((name) => [name, read(name)]));
  for (const name of ['Overview.md', 'Progress.md', 'Review.md']) fs.rmSync(path.join(dir, name));
  const { out } = open(day('2026-12-26'));
  assert.deepEqual([out.problems, out.fix, out.rev], [undefined, undefined, before['.master/events.jsonl'].trim().split('\n').length]);
  for (const [name, text] of Object.entries(before)) assert.equal(read(name), text, name);
});
