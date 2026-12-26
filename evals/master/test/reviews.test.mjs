// What comes next: one order for the agent and the learner, dates that are dates, and a map that points somewhere.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { box, day, did } from './box.mjs';

const FROM = { from: 'FROM {}', first: 'FIRST', more: 'MORE', upcoming: 'UPCOMING', from_before: 'BEFORE', check: 'CHECK' };
const starting = (t, more = {}, on = '2026-01-01') => { const b = box(t); b.start({ labels: FROM, ...more }, day(on)); return b; };
// The reviews in the order of the page: [date, line].
const listed = (b) => [...b.read('Review.md').matchAll(/FROM ([\d-]{10}):\*\* (.*)/g)].map(([, date, text]) => [date, text]);

test('4. put off, and then failed on the same day: the failure decides', (t) => {
  const b = starting(t);
  b.save(1, did('loops', 'helped', { ask: 'Write a loop' }), day('2026-01-01'));
  b.save(2, { skills: { loops: { due: '2026-03-01' } } }, day('2026-01-02', '10:00:00+03:30'));
  assert.equal(b.skill('loops').due, '2026-03-01');
  b.save(3, did('loops', 'alone', { ok: false }), day('2026-01-02', '11:00:00+03:30'));
  assert.equal(b.skill('loops').due, '2026-01-03');
  assert.equal(b.open(day('2026-01-03')).out.review_first[0].skill, 'loops');
});

test('4. failed, and then put off on the same day: their last word decides, also in one save', (t) => {
  const b = starting(t);
  b.save(1, did('loops', 'alone', { ok: false }), day('2026-01-02', '10:00:00+03:30'));
  b.save(2, { skills: { loops: { due: '2026-03-01' } } }, day('2026-01-02', '11:00:00+03:30'));
  assert.equal(b.skill('loops').due, '2026-03-01');
  b.save(3, { ...did('sums', 'alone', { ok: false }), skills: { sums: { due: '2026-04-01' } } }, day('2026-01-02'));
  assert.equal(b.skill('sums').due, '2026-04-01');
});

test('4. when the later attempt is taken back, the choice before it holds again', (t) => {
  const b = starting(t);
  b.save(1, did('loops', 'helped'), day('2026-01-01'));
  b.save(2, { skills: { loops: { due: '2026-03-01' } } }, day('2026-01-02'));
  b.save(3, did('loops', 'alone', { ok: false }), day('2026-01-02'));
  b.save(4, { retract: [{ evidence: b.skill('loops').evidence[1].id, why: 'my question was wrong' }] }, day('2026-01-02'));
  assert.equal(b.skill('loops').due, '2026-03-01');
  assert.equal(b.skill('loops').level, 'helped');
});

test('5. a day that does not exist is refused, and the 29th of February exists when it does', (t) => {
  const b = starting(t);
  for (const due of ['2026-02-31', '2026-02-29', '2027-02-29', '2026-04-31', '2026-13-01', '2026-1-5', 'soon', '20260301']) {
    assert.match(b.save(1, { skills: { loops: { due } } }).out.error, /date/, due);
    assert.match(b.save(1, { goal: { by: due } }).out.error, /date/, due);
  }
  assert.equal(b.save(1, { skills: { loops: { due: '2028-02-29' } }, goal: { by: '2028-02-29' } }).status, 0);
  assert.equal(b.skill('loops').due, '2028-02-29');
});

test('9. agent, first page and list name the same review first, whatever dates and weights are mixed', (t) => {
  const b = starting(t);
  const skill = (name, more) => did(name, 'helped', { ask: `ask ${name}`, ...more }).evidence[0];
  b.save(1, { evidence: [skill('oldest'), skill('key', { important: true })] }, day('2026-01-01'));
  b.save(2, { evidence: [skill('weak', { kind: 'alone', ok: false }), skill('weak-key', { kind: 'alone', ok: false, important: true })] }, day('2026-01-05'));
  b.save(3, { evidence: [skill('ahead', { important: true })], skills: { ahead: { due: '2026-02-20' } } }, day('2026-01-06'));
  const { review_first: first, review_waiting: waiting } = b.open(day('2026-01-10')).out;
  assert.deepEqual(first.map((one) => one.skill), ['weak-key', 'weak', 'key']);
  assert.equal(waiting, 4);
  assert.deepEqual(listed(b).map(([, text]) => text.match(/ask ([\w-]+)/)[1]), ['weak-key', 'weak', 'key', 'oldest', 'ahead']);
  assert.match(b.read('Overview.md'), /Review\.md\).*ask weak-key/);
  const page = b.read('Review.md');
  assert.ok(page.indexOf('ask oldest') < page.indexOf('UPCOMING') && page.indexOf('UPCOMING') < page.indexOf('ask ahead'), 'what is not due yet stands apart');
});

test('9. a long list asks for one or two, and says that the rest can stay', (t) => {
  const b = starting(t);
  b.save(1, { evidence: Array.from({ length: 30 }, (_, i) => did(`s${i}`, 'helped', { ask: `ask s${i}.` }).evidence[0]) }, day('2026-01-01'));
  b.open(day('2026-02-01'));
  const [first, more] = b.read('Review.md').split('MORE');
  assert.equal(first.match(/ask s/g).length, 2);
  assert.equal(more.match(/ask s/g).length, 28);
  assert.equal(b.read('Overview.md').match(/ask s/g).length, 1);
});

test('10. every review on the page says what to do and how to check it, also an old one that has neither', (t) => {
  for (const lang of ['en', 'fa']) {
    const b = starting(t, { lang });
    b.write('Notes/a.md', '# A\n\n[Home](../Overview.md)\n');
    b.save(1, { evidence: [did('bare', 'helped', { title: 'Loops' }).evidence[0], did('asked', 'helped', { ask: 'Add 1 to 10' }).evidence[0], did('noted', 'helped', { title: 'Sums', note: 'Notes/a.md' }).evidence[0], did('whole', 'helped', { ask: 'Print a name', check: 'the name appears' }).evidence[0]] }, day('2026-01-01'));
    const { out } = b.open(day('2026-01-05'));
    const lines = listed(b).map(([, text]) => text);
    assert.equal(lines.length, 4);
    for (const line of lines) {
      const [task, check] = line.split('CHECK');
      assert.ok(task.trim().length > 'Loops'.length + 12 || /Add 1|Print a/.test(task), `${lang}: ${line}`);
      assert.ok(check?.trim().length > 8, `${lang}: ${line}`);
    }
    assert.ok(lines.some((line) => /Loops/.test(line)) && lines.some((line) => /\(Notes\/a\.md\)/.test(line)) && lines.some((line) => /the name appears/.test(line)));
    assert.deepEqual(out.pages_lack.filter((line) => /ask/.test(line)).map((line) => line.match(/^[\w-]+/)[0]).sort(), ['bare', 'noted'], 'and the mentor is told which to mend');
  }
});

test('before an exam what matters is looked at once more, and not again and again', (t) => {
  const b = starting(t, { goal: { text: 'Pass', by: '2026-01-14' } });
  b.save(1, { evidence: [did('key', 'alone', { important: true, task: 'a' }).evidence[0], did('side', 'alone', { task: 'b' }).evidence[0]] }, day('2026-01-01'));
  b.save(2, { evidence: [did('key', 'later', { task: 'c' }).evidence[0], did('side', 'later', { task: 'd' }).evidence[0]] }, day('2026-01-08'));
  assert.equal(b.skill('key', day('2026-01-08')).due, '2026-01-13', 'a week would be the 15th, after the exam');
  assert.equal(b.skill('side', day('2026-01-08')).due, '2026-01-15');
  b.save(3, did('key', 'later', { task: 'e' }), day('2026-01-13'));
  assert.ok(b.skill('key', day('2026-01-13')).due > '2026-01-14', 'done the day before, it does not come back the same day');
  assert.equal(b.open(day('2026-01-13')).out.review_waiting, 0);
});

test('an exam that is tomorrow, today or over does not pull anything', (t) => {
  const b = starting(t, { goal: { text: 'Pass', by: '2026-01-14' } });
  b.save(1, did('key', 'alone', { important: true, task: 'a' }), day('2026-01-08'));
  b.save(2, did('key', 'later', { important: true, task: 'b' }), day('2026-01-12'));
  assert.equal(b.skill('key', day('2026-01-12')).due, '2026-01-13');
  assert.equal(b.skill('key', day('2026-01-15')).due, '2026-01-19', 'over: the plain distance again, and nothing overdue');
  assert.equal(b.open(day('2026-01-15')).out.review_waiting, 0);
  b.save(3, did('key', 'alone', { ok: false, task: 'c' }), day('2026-01-14'));
  assert.equal(b.skill('key', day('2026-01-14')).due, '2026-01-15');
});

test('a review they put off until after the exam stays where they put it', (t) => {
  const b = starting(t, { goal: { text: 'Pass', by: '2026-01-14' } });
  b.save(1, { ...did('key', 'helped', { important: true }), skills: { key: { due: '2026-02-01' } } }, day('2026-01-02'));
  assert.equal(b.skill('key', day('2026-01-02')).due, '2026-02-01');
});

test('reviews of an earlier goal are there for who wants them, and never first', (t) => {
  const b = starting(t, { goal: { text: 'Write loops' } });
  b.save(1, did('loops', 'alone', { ok: false, important: true, ask: 'ask loops' }), day('2026-01-01'));
  b.save(2, { goal: { text: 'Play a song' }, ...did('scale', 'helped', { ask: 'ask scale' }) }, day('2026-01-02'));
  const { review_first: first } = b.open(day('2026-01-10')).out;
  assert.deepEqual(first.map(({ skill }) => skill), ['scale']);
  const page = b.read('Review.md');
  assert.ok(page.indexOf('ask scale') < page.indexOf('BEFORE') && page.indexOf('BEFORE') < page.indexOf('ask loops'));
});

test('the map holds what a skill builds on, and refuses circles and names that lead nowhere', (t) => {
  const b = starting(t);
  assert.match(b.save(1, { skills: { joins: { needs: ['keys'] } } }).out.error, /keys/);
  assert.match(b.save(1, { skills: { joins: { needs: ['joins'] } } }).out.error, /itself|circle/);
  assert.equal(b.save(1, { skills: { keys: { title: 'Keys' }, joins: { needs: ['keys'], important: true }, reports: { needs: ['joins'] } } }).status, 0);
  const { status, out } = b.save(2, { skills: { keys: { needs: ['reports'] } } });
  assert.equal(status, 1);
  assert.match(out.error, /circle/);
  assert.equal(b.save(2, { skills: { keys: { needs: [] } } }).status, 0);
});

test('the next gaps come with what is missing underneath them, few at a time', (t) => {
  const b = starting(t);
  b.save(1, { skills: { keys: { title: 'Keys' }, joins: { needs: ['keys'], important: true }, ...Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`x${i}`, {}])) } });
  b.save(2, did('keys', 'alone', { ok: false }));
  const { gaps } = b.open().out;
  assert.ok(gaps.length <= 5);
  assert.equal(gaps[0].skill, 'keys', 'the one that holds up something important comes first');
  assert.deepEqual(gaps.find(({ skill }) => skill === 'joins').needs, { keys: 'shaky' });
  b.save(3, did('keys', 'alone', { task: 'k' }));
  assert.deepEqual([b.open().out.gaps[0].skill, b.open().out.gaps[0].needs], ['joins', undefined], 'once it is there, nothing is in the way');
});

test('a step that was only planned can go again without leaving a trace, and one with history stays', (t) => {
  const b = starting(t);
  b.save(1, { skills: { views: { title: 'Views' }, reports: { title: 'Reports', needs: ['views'] } } });
  assert.match(b.read('Progress.md'), /Views/);
  b.save(2, { skills: { views: null } });
  assert.doesNotMatch(b.read('Progress.md'), /Views/);
  assert.deepEqual(b.skill('reports').needs, []);
  b.save(3, did('reports', 'helped'));
  assert.match(b.save(4, { skills: { reports: null } }).out.error, /on record/);
});

test('a log with a circle or a dangling name in it is still read', (t) => {
  const b = starting(t);
  const line = { v: 2, id: 'by-hand', at: '2026-01-02T10:00:00+00:00', data: { skills: { a: { needs: ['b', 'nowhere'] }, b: { needs: ['a'] } } } };
  b.write('.master/events.jsonl', `${b.read('.master/events.jsonl')}${JSON.stringify(line)}\n`);
  const { status, out } = b.open(day('2026-01-03'));
  assert.deepEqual([status, out.rev, out.problems], [0, 2, undefined]);
  assert.equal(b.save(2, did('a', 'helped'), day('2026-01-03')).status, 0, 'and a save that has nothing to do with it goes through');
});
