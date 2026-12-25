// Nothing is lost, nothing is overwritten, and nothing is said to be saved that is not.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { at, box, did } from './box.mjs';

test('a notebook starts in an empty folder, and beside other work in a folder of its own', (t) => {
  const empty = box(t);
  assert.equal(empty.start().out.folder, empty.dir);

  const busy = box(t, 'project');
  const theirs = { 'Overview.md': '# My own overview\n', 'IDEA.md': 'An idea.\n', '.rabbit-hole/map.md': 'x', '.obsidian/app.json': '{"a":1}', 'src/a.js': 'a' };
  for (const [name, text] of Object.entries(theirs)) busy.write(name, text);
  const { out } = busy.start();
  assert.equal(path.dirname(out.folder), busy.dir);
  for (const [name, text] of Object.entries(theirs)) assert.equal(busy.read(name), text, name);
  assert.equal(busy.open().out.title, 'Learn loops', 'found from the folder above');
  assert.match(busy.start().out.error, /already/, 'the same start again makes no second notebook');
});

test('the page of the first task may be there before the notebook, and is linked at once', (t) => {
  const { dir, write, start, read, run } = box(t);
  const now = { task: 'Print your name', link: 'Practice/first.md' };
  write('Practice/first.md', '# First\n\n[Home](../Overview.md)\n');
  const { out } = start({ now });
  assert.deepEqual([out.folder, out.fix], [dir, undefined]);
  assert.match(read('Overview.md'), /\[Print your name\]\(Practice\/first\.md\)/);

  const busy = box(t, 'project');
  busy.write('Practice/first.md', '# Somebody else\'s\n');
  busy.write('main.py', '');
  assert.notEqual(busy.start({ now }).out.folder, busy.dir, 'a folder with other work is not taken over');
  assert.equal(run(['start', '--in', 'new'], { title: 'Another', now }).out.fix.length, 1, 'a page that was not written yet is asked for');
});

test('data on standard input is taken as well, for shells that break quotes', async (t) => {
  const { start, later } = box(t);
  start();
  assert.equal((await later(['save', '--rev', '1'], did('loops', 'helped'))).out.rev, 2);
});

test('two journeys side by side do not touch each other, and neither is chosen for the learner', (t) => {
  const { dir, write, start, open, run, read } = box(t);
  write('todo.txt', 'x');
  start();
  start({ title: 'Piano, first piece' });
  assert.deepEqual(open().out.notebooks.map((one) => one.title), ['Learn loops', 'Piano, first piece']);
  const before = read('Learn-loops/.master/events.jsonl');
  assert.equal(run(['save', '--rev', '1'], did('scale', 'helped')).status, 1, 'which one is not guessed');
  assert.equal(run(['save', '--rev', '1', '--in', path.join(dir, 'Piano-first-piece')], did('scale', 'helped')).out.rev, 2);
  assert.equal(read('Learn-loops/.master/events.jsonl'), before);
});

test('what went in comes out in a fresh process, and a saved step is not saved twice', (t) => {
  const { start, save, open, lines } = box(t);
  start();
  const step = { ...did('loops', 'helped', { help: ['which variable changes'] }), now: { task: 'Add the last number', left_off: 'It skips the last one', help: ['which variable changes'], private: 'range(len-1); do not say so' } };
  assert.equal(save(1, step).out.rev, 2);
  const again = save(1, step);
  assert.deepEqual([again.status, again.out.already, again.out.rev], [0, true, 2]);
  assert.equal(lines().length, 2);
  assert.deepEqual(open().out.now, step.now);
});

test('opening and looking change nothing in the notebook', (t) => {
  const { start, save, open, skill, dir, list } = box(t);
  start();
  save(1, did('loops', 'helped'));
  const all = () => list().map((name) => [name, fs.readFileSync(path.join(dir, name), 'utf8'), fs.statSync(path.join(dir, name)).mtimeMs]);
  const before = all();
  open();
  skill('loops');
  assert.deepEqual(all(), before);
});

test('what is not allowed is refused before anything is written', (t) => {
  const { start, save, lines, run } = box(t);
  start();
  const wrong = [
    [{}, /nothing to save/], [{ points: 5 }, /unknown field/], [did('loops', 'mastered'), /'kind' must be/], [{ evidence: [{ skill: 'loops', kind: 'alone' }] }, /what the learner 'did'/],
    [did('loops', 'alone', { help: ['a hint'] }), /with help it is 'helped'/], [did('loops', 'later'), /real delay/], [{ now: { link: 'a.md' } }, /needs a 'task'/],
    [{ now: { task: 'x', link: '../../etc/passwd' } }, /inside the notebook/], [{ now: { task: 'x', link: '/tmp/a.md' } }, /inside the notebook/], [{ now: { task: 'x', link: 'C:\\a.md' } }, /inside the notebook/],
    [{ mistakes: [{ id: 'm' }] }, /needs what was 'believed'/], [{ retract: [{ evidence: '9.1', why: 'x' }] }, /needs the id/],
    [{ facts: { key: `ghp_${'a1b2'.repeat(6)}` } }, /key or password/], [{ facts: { a: 'x'.repeat(601) } }, /under 600/], [did('loops', 'alone', { ok: 'yes' }), /true or false/],
  ];
  for (const [data, reason] of wrong) {
    const { status, out } = save(1, data);
    assert.equal(status, 1);
    assert.equal(out.saved, false);
    assert.match(out.error, reason);
  }
  assert.match(run(['save'], did('loops', 'seen')).out.error, /--rev/);
  assert.equal(lines().length, 1);
});

test('somebody who worked from an older state is told so, and nothing is overwritten', (t) => {
  const { start, save, lines, skill } = box(t);
  start();
  save(1, did('loops', 'helped'));
  const { status, out } = save(1, did('lists', 'helped'));
  assert.deepEqual([status, out.saved], [3, false]);
  assert.match(out.error, /at rev 2, not 1/);
  assert.equal(lines().length, 2);
  assert.equal(save(2, did('lists', 'helped')).status, 0);
  assert.equal(skill('loops').evidence.length, 1);
});

test('of eight writers at the same time on the same state one wins, and the log stays whole', async (t) => {
  const { start, later, lines, open } = box(t);
  start();
  const results = await Promise.all(Array.from({ length: 8 }, (_, i) => later(['save', '--rev', '1'], did(`skill-${i}`, 'helped'))));
  assert.deepEqual(results.map(({ status }) => status).sort(), [0, 3, 3, 3, 3, 3, 3, 3]);
  assert.equal(lines().length, 2);
  for (const line of lines()) JSON.parse(line);
  assert.equal(open().out.rev, 2);
});

for (const [fail, rev, note] of [
  ['before-log', 1, 'nothing had been written'], ['half-log', 1, 'half a line is no evidence, and stays in the file'], ['after-log', 2, 'it was written, only the pages were not'],
  ['replace:Overview.md', 2, 'the first page is old'], ['replace:Progress.md', 2, 'a later page is old'], ['replace:state.json', 2, 'the snapshot is old'], ['replace:seen.json', 2, 'the memory of the files is old'],
]) {
  test(`cut off at ${fail}: ${note}`, (t) => {
    const { start, save, open, lines, read, list, skill } = box(t);
    start();
    const step = { ...did('loops', 'helped'), now: { task: 'Second task' } };
    assert.equal(save(1, step, { fail }).status, 9);
    const { out } = open();
    assert.equal(out.rev, rev);
    if (rev === 2) {
      assert.match(read('Overview.md'), /Second task/, 'the pages catch up when it is opened');
      assert.match(read('Progress.md'), /helped loops/);
      assert.equal(JSON.parse(read('.master/state.json')).rev, 2);
    }
    if (fail === 'half-log') assert.match(out.problems[0], /line 2 .* cannot be used/);
    assert.equal(save(1, step).out.rev, 2, 'sending it again is safe either way');
    assert.equal(skill('loops').evidence.length, 1);
    assert.equal(lines().length, fail === 'half-log' ? 3 : 2);
    assert.ok(!list().some((name) => name.endsWith('.part')), 'no half pages lie about');
  });
}

test('a full disk is a failure that is told, and trying again works', (t) => {
  const { start, save, open } = box(t);
  start();
  const { status, out } = save(1, did('loops', 'helped'), { fail: 'disk-full' });
  assert.equal(status, 1);
  assert.match(out.error, /NOT saved/);
  assert.equal(open().out.rev, 1);
  assert.equal(save(1, did('loops', 'helped')).out.rev, 2);
});

test('saved progress and pages that could not be written are told apart', (t) => {
  const { start, save, read, open } = box(t);
  start();
  const { status, out } = save(1, { now: { task: 'Second task' } }, { fail: 'fail-replace:Overview.md' });
  assert.deepEqual([status, out.saved, out.rev], [0, true, 2]);
  assert.match(out.pages_not_updated, /Progress itself is saved/);
  assert.doesNotMatch(read('Overview.md'), /Second task/);
  open();
  assert.match(read('Overview.md'), /Second task/);
});

test('a folder that may only be read can be opened, and a save says that it failed', (t) => {
  const { start, save, open, dir, list } = box(t);
  start();
  const mode = (folder, file) => list().forEach((name) => fs.chmodSync(path.join(dir, name), file)) ?? [dir, path.join(dir, '.master')].forEach((name) => fs.chmodSync(name, folder));
  mode(0o555, 0o444);
  const { status, out } = open();
  const failed = save(1, did('loops', 'helped'));
  mode(0o755, 0o644);
  assert.equal(status, 0);
  assert.match(out.read_only, /Nothing can be saved here/);
  assert.equal(out.goal.text, 'Add up a list without help');
  assert.equal(failed.status, 1);
  assert.match(failed.out.error, /NOT saved/);
});

test('a damaged line is reported each time, kept, and costs only itself', (t) => {
  const { start, save, open, read, write } = box(t);
  start();
  save(1, did('loops', 'helped'));
  save(2, did('lists', 'helped'));
  const lines = read('.master/events.jsonl').split('\n');
  lines[1] = lines[1].slice(0, 40);
  write('.master/events.jsonl', lines.join('\n'));
  const { out } = open();
  assert.match(out.problems[0], /line 2/);
  assert.deepEqual(out.skills, { helped: ['lists'] });
  assert.equal(save(out.rev, did('sums', 'helped')).out.saved, true);
  assert.ok(read('.master/events.jsonl').includes(lines[1]));
});

test('a log from a newer version is read as far as possible and not written to', (t) => {
  const { start, save, open, read, write } = box(t);
  start();
  write('.master/events.jsonl', `${read('.master/events.jsonl')}{"v":2,"id":"z","at":"2027-01-01T00:00:00+00:00","data":{}}\n`);
  const before = read('.master/events.jsonl');
  assert.match(open().out.problems[0], /newer version/);
  const { status, out } = save(1, did('loops', 'helped'));
  assert.equal(status, 1);
  assert.match(out.error, /newer version/);
  assert.equal(read('.master/events.jsonl'), before);
});

test('without the snapshot, or with a wrong one, the log decides', (t) => {
  const { start, save, open, write, read, dir } = box(t);
  start();
  save(1, did('loops', 'helped'));
  write('.master/state.json', '{"rev": 1, "title": "Something else"}');
  assert.equal(open().out.title, 'Learn loops');
  assert.equal(JSON.parse(read('.master/state.json')).rev, 2);
  for (const name of ['state.json', 'seen.json', 'lock']) fs.rmSync(path.join(dir, '.master', name));
  assert.equal(open().out.rev, 2);
});

test('the whole folder can be moved, and holds no trace of where it was', (t) => {
  const first = box(t);
  first.start();
  first.write('Notes/loops.md', '# Loops\n\n[Home](../Overview.md)\n');
  first.save(1, { ...did('loops', 'helped', { note: 'Notes/loops.md' }), now: { task: 'Go on', link: 'Notes/loops.md' } });
  const moved = path.join(path.dirname(first.dir), 'جای دیگر', 'a new place');
  fs.cpSync(first.dir, moved, { recursive: true });
  fs.rmSync(first.dir, { recursive: true });
  const { out } = at(moved).open();
  assert.equal(out.rev, 2);
  assert.equal(out.fix, undefined);
  assert.equal(out.changed_since_last_save, undefined);
  for (const name of at(moved).list()) assert.ok(!fs.readFileSync(path.join(moved, name), 'utf8').includes(path.dirname(first.dir)), name);
});
