// Goals: made clearer, exchanged, taken up again, and ended in more than one way. What is called reached rests on something.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { box, day, did } from './box.mjs';

const LABELS = { met: 'REACHED', partly: 'PARTLY', paused: 'ON-HOLD', stopped: 'SET-ASIDE', told: 'THEY-SAY', noted: 'CLOSED', doubtful: 'DOUBTFUL', solid: 'SETTLED' };
const PAGES = ['Overview.md', 'Progress.md'];

function learning(t, more = {}) {
  const b = box(t);
  b.start({ labels: LABELS, goal: { text: 'Write loops', done_when: 'a loop of mine adds up a list', by: '2026-02-01', project: 'Projects/sums' }, now: { task: 'Add up five numbers', done_when: 'it prints 45' }, ...more }, day('2026-01-01'));
  return b;
}
const said = (b) => PAGES.map((name) => (b.list().includes(name) ? b.read(name) : '')).join('\n');

test('6. from loops to the piano in the middle: nothing of the old goal is left to do, and nothing of it is lost', (t) => {
  const b = learning(t);
  b.save(1, { ...did('loops', 'alone', { important: true, ask: 'Write a loop', check: 'it runs' }), mistakes: [{ id: 'm', skill: 'loops', believed: 'x', really: 'y' }], decisions: ['Python first'] }, day('2026-01-02'));
  const { out } = b.save(2, { goal: { text: 'Play a song on the piano' } }, day('2026-01-03'));
  assert.match(JSON.stringify(out), /Write loops/, 'whoever saved is told what was set aside');
  const open = b.open(day('2026-01-20')).out;
  assert.deepEqual(open.goal, { text: 'Play a song on the piano' });
  assert.equal(open.now, null);
  assert.deepEqual([open.review_waiting, open.review_first, open.mistakes, open.decisions], [0, [], {}, []], 'the old reviews, mistakes and decisions do not come first');
  const page = b.read('Overview.md');
  for (const old of ['adds up a list', 'it prints 45', 'Add up five numbers', '2026-02-01', 'Write a loop']) assert.ok(!page.includes(old), old);
  assert.ok(page.includes('Play a song on the piano'));
  assert.ok(b.read('Progress.md').includes('Write loops'), 'the old goal is still told of');
  assert.ok(b.read('Progress.md').includes('alone loops'), 'and what was learned');
  assert.equal(b.skill('loops').evidence.length, 1);
  assert.ok(!said(b).includes('REACHED'), 'and it was not reached');
});

test('6. a new goal after the end, and one that is ended and exchanged in one save', (t) => {
  const b = learning(t);
  b.save(1, { ...did('loops', 'alone'), finished: { outcome: 'achieved', text: 'You add up lists.', proof: ['.1'] } }, day('2026-01-05'));
  b.save(2, { goal: { text: 'Read files', done_when: 'a file is read' }, now: { task: 'Open a file', done_when: 'it prints' } }, day('2026-01-06'));
  assert.deepEqual(b.open().out.goal, { text: 'Read files', done_when: 'a file is read' });
  assert.equal(b.open().out.finished, null);
  assert.ok(!b.read('Overview.md').includes('REACHED'));
  assert.match(b.read('Progress.md'), /Write loops.*REACHED/);
  b.save(3, { finished: { outcome: 'stopped', text: 'The course is off.' }, goal: { text: 'Read medical studies' } }, day('2026-01-07'));
  assert.deepEqual(b.open().out.goal, { text: 'Read medical studies' });
  assert.equal(b.open().out.finished, null, 'the ending was the one of the goal before');
  assert.match(b.read('Progress.md'), /Read files.*SET-ASIDE.*The course is off/);
});

test('the same goal in better words keeps what belongs to it, and only what is sent changes', (t) => {
  const b = learning(t);
  b.save(1, did('loops', 'helped', { ask: 'Write a loop' }), day('2026-01-02'));
  b.save(2, { goal: { text: 'Write loops for my own lists', same: true } }, day('2026-01-02'));
  let { goal, now, review_waiting: waiting, earlier_goals: earlier } = b.open(day('2026-01-10')).out;
  assert.deepEqual(goal, { text: 'Write loops for my own lists', done_when: 'a loop of mine adds up a list', by: '2026-02-01', project: 'Projects/sums' });
  assert.deepEqual([now.task, waiting, earlier], ['Add up five numbers', 1, undefined]);
  b.save(3, { goal: { by: null, done_when: 'two loops of mine run' } }, day('2026-01-10'));
  ({ goal } = b.open(day('2026-01-10')).out);
  assert.deepEqual([goal.by, goal.done_when, goal.project], [undefined, 'two loops of mine run', 'Projects/sums']);
});

test('a goal that is taken up again has its criteria, its task and its reviews back', (t) => {
  const b = learning(t);
  b.save(1, did('loops', 'helped', { ask: 'Write a loop' }), day('2026-01-02'));
  b.save(2, { goal: { text: 'Play a song' }, now: { task: 'Find middle C', done_when: 'it sounds like the tuner' } }, day('2026-01-03'));
  b.save(3, { goal: { text: 'Write loops' } }, day('2026-01-04'));
  const { goal, now, review_waiting: waiting } = b.open(day('2026-01-10')).out;
  assert.deepEqual([goal.done_when, now.task, waiting], ['a loop of mine adds up a list', 'Add up five numbers', 1]);
  assert.match(b.read('Progress.md'), /Play a song/);
});

test('what they know from before can serve a new goal', (t) => {
  const b = learning(t);
  b.save(1, did('loops', 'helped', { ask: 'Write a loop' }), day('2026-01-02'));
  b.save(2, { goal: { text: 'Draw with code' }, skills: { loops: { important: true }, shapes: { needs: ['loops'] } } }, day('2026-01-03'));
  const { review_first: first, gaps } = b.open(day('2026-01-10')).out;
  assert.deepEqual(first.map(({ skill }) => skill), ['loops']);
  assert.ok(gaps.some(({ skill }) => skill === 'shapes'));
});

test('7. words alone reach nothing, and nobody has to prove anything to stop', (t) => {
  const b = learning(t);
  const { out } = b.save(1, { finished: 'You can write loops on your own now.' }, day('2026-01-05'));
  assert.equal(out.saved, true);
  assert.ok(!said(b).includes('REACHED'));
  assert.match(b.read('Overview.md'), /CLOSED/);
  assert.notEqual(b.open().out.finished.outcome, 'achieved');
  for (const outcome of ['partly', 'paused', 'stopped', 'told']) {
    const other = learning(t);
    assert.equal(other.save(1, { finished: { outcome } }, day('2026-01-05')).out.saved, true, outcome);
    assert.ok(other.read('Overview.md').includes(LABELS[outcome]), outcome);
    assert.ok(!said(other).includes('REACHED'), outcome);
  }
});

test('7. "achieved" needs something they did alone, under this goal, and a word on what done means', (t) => {
  const b = learning(t);
  b.save(1, { evidence: [{ skill: 'loops', kind: 'helped', did: 'with a hint' }, { skill: 'loops', kind: 'self', did: 'they said so' }, { skill: 'lists', kind: 'alone', ok: false, did: 'it failed' }] }, day('2026-01-02'));
  const [helped, claimed] = b.skill('loops').evidence;
  const [failed] = b.skill('lists').evidence;
  const refused = (data, why) => {
    const before = b.read('.master/events.jsonl');
    const { status, out } = b.save(2, data, day('2026-01-05'));
    assert.equal(status, 1, JSON.stringify(data));
    assert.match(out.error, why);
    assert.equal(b.read('.master/events.jsonl'), before);
  };
  const achieved = (...proof) => ({ outcome: 'achieved', text: 'Done.', proof });
  refused({ finished: { outcome: 'achieved', text: 'Done.' } }, /proof/);
  for (const id of [helped.id, claimed.id, failed.id, 'nonsense', '.1']) refused({ finished: achieved(id) }, /proof/);
  refused({ ...did('loops', 'helped'), finished: achieved('.1') }, /proof/);
  refused({ finished: { outcome: 'mastered', text: 'x' } }, /outcome/);
  refused({ finished: { text: 'x' } }, /outcome/);
  refused({ goal: { done_when: null }, ...did('loops', 'alone'), finished: achieved('.1') }, /done_when/);
  assert.equal(b.save(2, { ...did('loops', 'alone'), finished: achieved('.1') }, day('2026-01-05')).out.saved, true, 'evidence and end in one save');
  assert.match(b.read('Overview.md'), /REACHED[\s\S]*Done\.[\s\S]*alone loops/);
});

test('7. proof belongs to the goal that it is given for', (t) => {
  const b = learning(t);
  b.save(1, did('loops', 'alone'), day('2026-01-02'));
  b.save(2, { goal: { text: 'Play a song', done_when: 'it is played through' } }, day('2026-01-03'));
  const [{ id }] = b.skill('loops').evidence;
  assert.match(b.save(3, { finished: { outcome: 'achieved', text: 'x', proof: [id] } }, day('2026-01-04')).out.error, /another goal/);
});

test('8. when the only proof is taken back, no page calls the goal reached, also after a new one has begun', (t) => {
  for (const moved of [false, true]) {
    const b = learning(t);
    b.save(1, { ...did('loops', 'alone'), finished: { outcome: 'achieved', text: 'You add up any list by yourself.', proof: ['.1'] } }, day('2026-01-05'));
    assert.match(said(b), /REACHED/);
    let rev = 2;
    if (moved) b.save(rev++, { goal: { text: 'Play a song' } }, day('2026-01-06'));
    const taken = b.save(rev, { retract: [{ evidence: b.skill('loops').evidence[0].id, why: 'I had shown it' }] }, day('2026-01-07'));
    assert.match(JSON.stringify(taken.out), /Write loops.*Tell the learner/, 'and whoever takes it back hears of it');
    assert.ok(!said(b).includes('REACHED'), `moved: ${moved}`);
    assert.ok(!said(b).includes('You add up any list by yourself.'), 'the sentence that claims it goes too');
    assert.ok(b.read(moved ? 'Progress.md' : 'Overview.md').includes('DOUBTFUL'));
    const { out } = b.open(day('2026-01-08'));
    assert.equal(out.now, null, 'and no new work is set by itself');
    assert.doesNotMatch(JSON.stringify([out.finished, out.earlier_goals]), /achieved/);
    assert.ok(b.lines().join('').includes('You add up any list by yourself.'), 'the record keeps what was said');
  }
});

test('8. forgetting something later does not undo that it was reached', (t) => {
  const b = learning(t);
  b.save(1, { ...did('loops', 'alone'), finished: { outcome: 'achieved', text: 'Done.', proof: ['.1'] } }, day('2026-01-05'));
  b.save(2, did('loops', 'alone', { ok: false, task: 'z' }), day('2026-06-05'));
  assert.ok(b.read('Overview.md').includes('REACHED'));
  assert.equal(b.skill('loops').level, 'shaky');
});

test('a small goal is reached by its own measure and does not wait for more', (t) => {
  const b = learning(t, { goal: { text: 'Print my name once', done_when: 'my name appears' } });
  b.save(1, { ...did('print', 'alone'), finished: { outcome: 'achieved', text: 'There it is.', proof: ['.1'] } }, day('2026-01-01'));
  assert.equal(b.skill('print').level, 'alone');
  assert.ok(b.read('Overview.md').includes('REACHED'));
  assert.ok(!said(b).includes('SETTLED'), 'and is not called more than it was');
});

test('what is on hold keeps its open task and goes on when they come back', (t) => {
  const b = learning(t);
  b.save(1, { finished: { outcome: 'paused', text: 'Until the exams are over.' } }, day('2026-01-05'));
  assert.equal(b.open().out.now.task, 'Add up five numbers');
  assert.match(b.read('Overview.md'), /ON-HOLD[\s\S]*Until the exams[\s\S]*Add up five numbers/);
  b.save(2, { ...did('loops', 'helped'), now: { task: 'Add up ten', done_when: 'it prints 55' } }, day('2026-03-05'));
  assert.equal(b.open().out.finished, null);
  assert.ok(!said(b).includes('ON-HOLD'));
});

test('an ending that is taken back is gone, and saving it twice is saving it once', (t) => {
  const b = learning(t);
  const end = { ...did('loops', 'alone'), finished: { outcome: 'achieved', text: 'Done.', proof: ['.1'] } };
  assert.equal(b.save(1, end, day('2026-01-05')).out.rev, 2);
  assert.deepEqual([b.save(1, end, day('2026-01-05')).out.already, b.skill('loops').evidence.length], [true, 1]);
  b.save(2, { finished: null, now: { task: 'One more', done_when: 'it runs' } }, day('2026-01-06'));
  assert.equal(b.open().out.finished, null);
  assert.ok(!said(b).includes('REACHED'));
});
