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
    [did('loops', 'alone', { result: 'failed' }), /no 'result'/], [did('loops', 'seen', { note: '../x.md' }), /inside the notebook/], [did('loops', 'seen', { ref: '/Users/me/a.py' }), /seen from the notebook/],
    [{ now: { task: 'What does it print?\n```\nfor i in x:\n    print(i)\n```' } }, /belongs on a page/], [{ finished: 'x'.repeat(1201) }, /under 1200/],
    [did('loops', 'seen', { note: 'A sentence. '.repeat(40) }), /inside the notebook/], [{ now: { task: 'x', help: [{ hint: 'y' }] } }, /list of texts/], [{ now: 'x' }, /now must be an object or null/], [{ labels: { updated: null } }, /labels are texts/],
    [{ finished: { can: 'x' } }, /finished has no 'can'/], [{ finished: 5 }, /finished must be text or an object or null/], [{ skills: { loops: { due: '2026-13-01' } } }, /loops\.due must be a date/], [{ facts: Object.fromEntries(Array.from({ length: 21 }, (_, i) => [`f${i}`, 'x'])) }, /Forget one/],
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
  const results = await Promise.all(Array.from({ length: 8 }, (_, i) => later(['save', '--rev', '1'], did(`skill-${i}`, 'helped'), { fail: 'slow' })));  // Slow, or they might miss each other by luck.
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
  write('.master/events.jsonl', `${read('.master/events.jsonl')}{"v":3,"id":"z","at":"2027-01-01T00:00:00+00:00","data":{}}\n`);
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

test('a damaged line takes nothing from the lines after it', (t) => {
  const { start, save, open, skill, read, write } = box(t);
  start();
  save(1, { ...did('s1', 'alone'), mistakes: [{ id: 'm', believed: 'a', really: 'b' }] });
  save(2, did('s2', 'alone'));
  save(3, did('s3', 'alone'));
  save(4, { ...did('s4', 'helped'), mistakes: [{ id: 'm', state: 'back' }], retract: [{ evidence: skill('s2').evidence[0].id, why: 'wrong example' }] });
  const lines = read('.master/events.jsonl').split('\n');
  lines[1] = lines[1].slice(0, 40);
  write('.master/events.jsonl', lines.join('\n'));
  const { out } = open();
  assert.equal(out.problems.length, 1);
  assert.deepEqual(out.skills, { helped: ['s4'], alone: ['s3'], unknown: ['s2'] }, 'and s2 is still the one that was taken back');
  assert.equal(out.pages_not_updated, undefined);
});

test('a line that stands there twice, or was written by hand with a date in words, does no harm', (t) => {
  const { start, save, open, read, write } = box(t);
  start();
  save(1, did('loops', 'helped'));
  const [first, second] = read('.master/events.jsonl').split('\n');
  write('.master/events.jsonl', `${first}\n${second}\n${second}\n${JSON.stringify({ v: 1, id: 'hand', at: '26 December 2026', data: { title: 'x' } })}\n${JSON.stringify({ v: 1, id: 'hand2', at: '2026-12-26', data: did('sums', 'alone', { place: 'unknown to us' }) })}\n`);
  const { status, out } = open();
  assert.deepEqual([status, out.rev, out.title, out.problems.length], [0, 3, 'Learn loops', 1]);
  assert.deepEqual(out.skills, { helped: ['loops'], alone: ['sums'] });
});

test('odd files in the folder keep nobody from saving and opening', (t) => {
  const { start, save, open, dir, write, file, read } = box(t);
  start();
  fs.symlinkSync('me@host.123', path.join(dir, '.#Overview.md'));
  fs.symlinkSync('nowhere', path.join(dir, 'gone.md'));
  write('locked.md', 'x');
  fs.chmodSync(file('locked.md'), 0);
  fs.writeFileSync(file('latin.md'), Buffer.from([0x23, 0x20, 0xe9, 0x0a]));
  const { status, out } = save(1, { ...did('loops', 'helped'), decisions: ['half a \ud83d sign'] });
  assert.deepEqual([status, out.saved, out.pages_not_updated], [0, true, undefined]);
  assert.equal(open().out.rev, 2);
  assert.match(read('Progress.md'), /helped loops/);
});

test('a page in another encoding, or one that is a link to elsewhere, is left alone, and the rest goes on', (t) => {
  const { start, save, open, dir, file, read } = box(t);
  start();
  const page = Buffer.concat([fs.readFileSync(file('Overview.md')), Buffer.from([0xe9, 0x0a])]);
  fs.writeFileSync(file('Overview.md'), page);
  const { out } = save(1, did('loops', 'helped'));
  assert.equal(out.saved, true);
  assert.match(out.pages_not_updated, /Overview\.md is not UTF-8.*Progress itself is saved/);
  assert.ok(fs.readFileSync(file('Overview.md')).equals(page));
  assert.match(read('Progress.md'), /helped loops/);
  assert.equal(open().status, 0);

  const elsewhere = path.join(path.dirname(dir), 'elsewhere.txt');
  fs.writeFileSync(elsewhere, 'mine');
  fs.rmSync(file('Overview.md'));
  fs.symlinkSync(elsewhere, file('Overview.md'));
  assert.match(save(2, did('loops', 'helped')).out.pages_not_updated, /link to another place/);
  assert.equal(fs.readFileSync(elsewhere, 'utf8'), 'mine');
});

test('a second notebook inside the first is not mixed up with it', (t) => {
  const { dir, start, save, open, run, read } = box(t);
  start();
  run(['start', '--in', 'Piano'], { title: 'Piano' });
  assert.match(save(1, did('scale', 'helped')).out.error, /name one with --in: \., Piano/);
  assert.deepEqual(open().out.notebooks.map((one) => one.title), ['Learn loops', 'Piano']);
  assert.equal(run(['save', '--rev', '1', '--in', '.'], did('loops', 'helped')).out.folder, dir);
  assert.equal(run(['save', '--rev', '1', '--in', 'Piano'], did('scale', 'helped')).out.folder, path.join(dir, 'Piano'));
  assert.doesNotMatch(read('Progress.md'), /scale/);
  assert.equal(at(path.join(dir, 'Notes')).open().out.title, 'Learn loops', 'found from a folder inside it');
});

test('a folder nobody may look into does not hide the notebook beside it', (t) => {
  const { dir, write, start, open, file } = box(t);
  write('todo.txt', 'x');
  start();
  fs.mkdirSync(path.join(dir, 'private'));
  fs.chmodSync(file('private'), 0);
  const { status, out } = open();
  fs.chmodSync(file('private'), 0o755);
  assert.deepEqual([status, out.title], [0, 'Learn loops']);
});

test('opening while another saves does not put old pages back', async (t) => {
  const { start, later, save, read } = box(t);
  start();
  const looking = later(['open'], undefined, { fail: 'slow-look' });
  await new Promise((done) => { setTimeout(done, 300); });
  assert.equal(save(1, { now: { task: 'The new task' } }).status, 0);
  await looking;
  assert.match(read('Overview.md'), /The new task/);
  assert.equal(JSON.parse(read('.master/state.json')).rev, 2);
});

test('a fact can be forgotten, and whoever is done has nothing open', (t) => {
  const { start, save, open } = box(t);
  start({ facts: { time: 'evenings', place: 'home' }, now: { task: 'The old exercise' } });
  save(1, { facts: { place: null } });
  assert.deepEqual(open().out.facts, { time: 'evenings' });
  save(2, { finished: 'You can do it.' });
  assert.equal(open().out.now, null);
});

test('from a folder deep in one notebook, a new one is neither lost nor mixed up with it', (t) => {
  const { dir, start, write, open } = box(t);
  start();
  write('Projects/app/main.py', '');
  const inner = at(path.join(dir, 'Projects/app'));
  assert.equal(path.basename(inner.start({ title: 'Learn SQL' }).out.folder), 'Learn-SQL');
  assert.match(inner.save(1, did('select', 'helped')).out.error, /name one with --in/);
  assert.deepEqual(inner.open().out.notebooks.map((one) => one.title), ['Learn loops', 'Learn SQL']);
  assert.match(inner.run(['save', '--rev', '1', '--in', 'Learn-SLQ'], did('select', 'helped')).out.error, /there is no folder/);
  assert.equal(inner.run(['save', '--rev', '1', '--in', 'Learn-SQL'], did('select', 'helped')).out.rev, 2);
  assert.equal(open().out.rev, 1);
});

test('two different lines with one id, as somebody might write them by hand, both count', (t) => {
  const { start, open, read, write, skill } = box(t);
  start();
  const line = (name) => JSON.stringify({ v: 1, id: '2026-12-02-1', at: '2026-12-02T10:00:00+00:00', data: did(name, 'alone', { did: `did ${name} \ud83d` }) });
  write('.master/events.jsonl', `${read('.master/events.jsonl')}${line('a')}\n${line('b')}\n${line('b')}\n`);
  assert.deepEqual(open().out.skills, { alone: ['a', 'b'] });
  assert.notEqual(skill('a').evidence[0].id, skill('b').evidence[0].id);
});

test('a broken memory of the files, or one notebook that cannot be read, stops nothing', (t) => {
  const { dir, start, save, open, run, write, file } = box(t);
  write('todo.txt', 'x');
  start();
  start({ title: 'Piano' });
  for (const [i, broken] of ['[]', 'null', '{"files": []}'].entries()) {
    write('Piano/.master/seen.json', broken);
    assert.equal(run(['save', '--rev', String(i + 1), '--in', 'Piano'], did('scale', 'helped')).out.saved, true, broken);
  }
  fs.chmodSync(file('Learn-loops/.master/events.jsonl'), 0);
  const { status, out } = open();
  assert.equal(status, 0);
  assert.match(out.notebooks[0].cannot_be_read, /Permission/);
  assert.equal(out.notebooks[1].title, 'Piano');
});

test('a new goal after the end begins anew, and what was reached stays', (t) => {
  const { start, save, open, read } = box(t);
  start({ goal: { text: 'Add up a list', done_when: 'the sum is right' } });
  save(1, { ...did('sums', 'alone'), finished: { outcome: 'achieved', text: 'You can add up a list, seen twice. '.repeat(20), proof: ['.1'] } });
  save(2, { title: 'Web servers', goal: { text: 'Write a web server' }, now: { task: 'Say hello from a server' } });
  const { out } = open();
  assert.deepEqual([out.finished, out.goal, out.earlier_goals], [null, { text: 'Write a web server' }, [{ goal: 'Add up a list', outcome: 'achieved', on: '2026-12-26' }]]);
  assert.match(read('Overview.md'), /^# Web servers\n[\s\S]*working towards:\*\* Write a web server/);
  assert.doesNotMatch(read('Overview.md'), /You got there/);
  assert.match(read('Progress.md'), /## Goals before this one\n\n- \*\*Add up a list\*\*: You got there \(2026-12-26\)\. You can add up a list/);
});

test('every open mistake can be named by the next mentor', (t) => {
  const { start, save, open } = box(t);
  start();
  save(1, { mistakes: Array.from({ length: 9 }, (_, i) => ({ id: `m${i}`, believed: 'a', really: 'b' })) });
  const { mistakes, more_mistakes: more } = open().out;
  assert.equal(new Set([...Object.keys(mistakes), ...more]).size, 9);
});
