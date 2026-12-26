// A notebook from before: read as it is, never rewritten, and safe when an old copy of the skill meets a new notebook.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { at, box, day, did } from './box.mjs';

const OLD = path.join(import.meta.dirname, '../history/notebook-0.2.0-beta.py');
// The same folder, with the helper as it was in 0.2.0.
function before(b) {
  const old = (work) => { const was = process.env.DRIVE_HELPER; process.env.DRIVE_HELPER = OLD; try { return work(); } finally { if (was === undefined) delete process.env.DRIVE_HELPER; else process.env.DRIVE_HELPER = was; } };
  return { start: (...args) => old(() => b.start(...args)), save: (...args) => old(() => b.save(...args)), open: (...args) => old(() => b.open(...args)), skill: (...args) => old(() => b.skill(...args)) };
}

function oldNotebook(t) {
  const b = box(t);
  const old = before(b);
  old.start({ goal: { text: 'Add up a list', done_when: 'the sum is right' }, now: { task: 'The first sum', done_when: 'it prints 45' }, labels: { met: 'REACHED', solid: 'SETTLED' } }, day('2026-01-01'));
  b.write('Notes/loops.md', '# Loops\n\n[Home](../Overview.md)\n\nMy own words.\n');
  old.save(1, did('loops', 'alone', { note: 'Notes/loops.md', ask: 'Write a loop' }), day('2026-01-01'));
  old.save(2, did('loops', 'later'), day('2026-01-05'));
  old.save(3, did('sums', 'alone'), day('2026-01-05', '23:59:00+03:30'));
  old.save(4, did('sums', 'later'), day('2026-01-06', '00:01:00+03:30'));
  old.save(5, { retract: [{ evidence: old.skill('sums').evidence[0].id, why: 'shown' }], mistakes: [{ id: 'm', believed: 'a', really: 'b' }] }, day('2026-01-07'));
  return { b, old };
}

test('an old notebook opens with its log, its ids, its dates and their own lines as they were', (t) => {
  const { b, old } = oldNotebook(t);
  b.write('Overview.md', `${b.read('Overview.md')}\n## Mine\n\nCall Sara.\n`);
  const log = b.read('.master/events.jsonl');
  const ids = ['loops', 'sums'].map((name) => old.skill(name).evidence.map(({ id, on, retracted }) => [id, on, retracted]));
  const { out } = b.open(day('2026-01-10'));
  assert.deepEqual([out.rev, out.problems, out.fix], [6, undefined, undefined]);
  assert.equal(b.read('.master/events.jsonl'), log, 'not a byte of the record');
  assert.deepEqual(['loops', 'sums'].map((name) => b.skill(name).evidence.map(({ id, on, retracted }) => [id, on, retracted])), ids);
  assert.match(b.read('Overview.md'), /Call Sara\./);
  assert.match(b.read('Notes/loops.md'), /My own words\./);
});

test('old judgements are worked out anew, and only what holds is still said', (t) => {
  const { b, old } = oldNotebook(t);
  assert.equal(old.skill('loops').level, 'solid');
  b.open(day('2026-01-10'));
  assert.equal(b.skill('loops').level, 'later', 'days later, and never in a new kind of case');
  assert.equal(b.skill('sums').level, 'alone', 'two minutes over midnight');
  assert.ok(!b.read('Progress.md').includes('SETTLED'));
});

test('old and new lines go on together, and the old ones are never touched', (t) => {
  const { b } = oldNotebook(t);
  const log = b.read('.master/events.jsonl');
  assert.equal(b.save(6, { ...did('loops', 'elsewhere', { task: 'a file' }), finished: { outcome: 'achieved', text: 'Done.', proof: ['.1'] } }, day('2026-02-01')).status, 0);
  assert.ok(b.read('.master/events.jsonl').startsWith(log));
  assert.equal(b.skill('loops').level, 'solid');
  assert.match(b.read('Overview.md'), /REACHED/);
  const [first, second] = b.skill('loops').evidence;
  const back = (rev, { id }) => b.save(rev, { retract: [{ evidence: id, why: 'an old one, taken back by a new line' }] }, day('2026-02-02')).status;
  assert.deepEqual([back(7, first), b.skill('loops').level], [0, 'solid'], 'two that are weeks apart are left');
  assert.deepEqual([back(8, second), b.skill('loops').level], [0, 'alone'], 'one success, and nothing before it that it could be new to');
});

test('an old ending is told as it was told, and is not turned into proof', (t) => {
  const { b, old } = oldNotebook(t);
  old.save(6, { finished: 'You add up any list alone.' }, day('2026-01-08'));
  assert.match(b.read('Overview.md'), /REACHED/, 'as the old helper wrote it');
  b.open(day('2026-01-10'));
  assert.doesNotMatch(b.read('Overview.md'), /REACHED/);
  assert.match(b.read('Overview.md'), /You add up any list alone\./);
  b.save(7, { goal: { text: 'Write a web server' } }, day('2026-01-11'));
  assert.doesNotMatch(b.read('Progress.md'), /REACHED/);
  assert.match(b.read('Progress.md'), /Add up a list.*2026-01-08.*You add up any list alone\./);
});

test('in an old line a changed goal is what it was then: the same goal in new words', (t) => {
  const { b, old } = oldNotebook(t);
  old.save(6, { goal: { text: 'Add up the columns of my own files' } }, day('2026-01-08'));
  const { goal, now, earlier_goals: earlier } = b.open(day('2026-01-10')).out;
  assert.deepEqual([goal, now.task, earlier], [{ text: 'Add up the columns of my own files', done_when: 'the sum is right' }, 'The first sum', undefined]);
});

test('a line that was allowed then and would be refused now costs nothing', (t) => {
  const { b, old } = oldNotebook(t);
  assert.equal(old.save(6, { ...did('lists', 'alone'), skills: { loops: { due: '2026-02-31' } } }, day('2026-01-08')).status, 0);
  const { out } = b.open(day('2026-01-10'));
  assert.deepEqual([out.rev, out.problems], [7, undefined]);
  assert.equal(b.skill('lists').level, 'alone', 'the rest of the line counts');
  assert.match(b.skill('loops').due, /^2026-01-/, 'and the day that never was is left out');
});

test('an old copy of the skill saves nothing into a new notebook, says why, and leaves the record alone', (t) => {
  const { b, old } = oldNotebook(t);
  b.save(6, did('loops', 'elsewhere', { task: 'a file' }), day('2026-02-01'));
  const log = b.read('.master/events.jsonl');
  const moved = at(path.join(path.dirname(b.dir), 'copy'));
  fs.cpSync(b.dir, moved.dir, { recursive: true });
  const there = before(moved);
  assert.match(there.open(day('2026-02-02')).out.problems[0], /newer version/);
  const { status, out } = there.save(6, did('loops', 'helped'), day('2026-02-02'));
  assert.deepEqual([status, out.saved], [1, false]);
  assert.match(out.error, /newer version/);
  assert.equal(moved.read('.master/events.jsonl'), log);
  assert.equal(moved.open(day('2026-02-02')).out.rev, 7, 'and the new copy finds all of it again');
  assert.equal(moved.skill('loops').level, 'solid');
  assert.equal(old.open(day('2026-02-02')).status, 0);
});

test('this copy does the same with a notebook that is newer than itself, and leaves the pages too', (t) => {
  const { b } = oldNotebook(t);
  b.open(day('2026-01-10'));
  b.write('.master/events.jsonl', `${b.read('.master/events.jsonl')}${JSON.stringify({ v: 99, id: 'z', at: '2027-01-01T00:00:00+00:00', data: { now: { task: 'from the future' } } })}\n`);
  const page = b.read('Overview.md');
  const { status, out } = b.open(day('2027-01-02'));
  assert.equal(status, 0);
  assert.match(out.problems[0], /newer version/);
  assert.equal(b.read('Overview.md'), page, 'pages made from half a record would be wrong');
  assert.equal(b.save(6, did('loops', 'helped')).status, 1);
});

test('one bad line among old and new ones costs itself, and proof that stood in it is missed', (t) => {
  const { b } = oldNotebook(t);
  b.save(6, did('loops', 'elsewhere', { task: 'a file' }), day('2026-02-01'));
  const [{ id }] = b.skill('loops').evidence.slice(-1);
  b.save(7, { finished: { outcome: 'achieved', text: 'Done.', proof: [id] } }, day('2026-02-02'));
  assert.match(b.read('Overview.md'), /REACHED/);
  const lines = b.read('.master/events.jsonl').split('\n');
  lines[6] = lines[6].slice(0, 50);
  b.write('.master/events.jsonl', lines.join('\n'));
  const { out } = b.open(day('2026-02-03'));
  assert.equal(out.problems.length, 1);
  assert.doesNotMatch(b.read('Overview.md'), /REACHED/);
});
