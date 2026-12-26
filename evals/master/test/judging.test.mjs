// What counts as being able to do something, and when it comes back.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { box, day, did } from './box.mjs';

// Saves one piece of evidence after the other: [date, kind, more].
function history(t, ...steps) {
  const b = box(t);
  b.start({}, day('2026-01-01'));
  steps.forEach(([date, kind, more], i) => {
    const { status, out } = b.save(i + 1, did('loops', kind, more), day(date));
    assert.equal(status, 0, out?.error);
  });
  return { ...b, ...b.skill('loops') };
}

test('seeing, repeating and one\'s own word never become "can do it alone"', (t) => {
  assert.equal(history(t, ['2026-01-01', 'seen'], ['2026-01-02', 'seen']).level, 'seen');
  assert.equal(history(t, ['2026-01-01', 'seen'], ['2026-01-09', 'self']).level, 'self');
  assert.equal(history(t, ['2026-01-01', 'self'], ['2026-01-09', 'helped']).level, 'helped');
  assert.equal(history(t, ['2026-01-01', 'repeated'], ['2026-01-02', 'repeated'], ['2026-01-09', 'repeated']).level, 'repeated');
  assert.equal(history(t, ['2026-01-01', 'helped'], ['2026-01-05', 'self']).level, 'helped');
});

test('one success is one success, and two on the same day are too', (t) => {
  assert.equal(history(t, ['2026-01-01', 'alone']).level, 'alone');
  assert.equal(history(t, ['2026-01-01', 'alone'], ['2026-01-01', 'alone']).level, 'alone');
  assert.equal(history(t, ['2026-01-01', 'elsewhere']).level, 'alone');
  assert.equal(history(t, ['2026-01-01', 'alone'], ['2026-01-04', 'later']).level, 'solid');
  assert.equal(history(t, ['2026-01-01', 'alone'], ['2026-01-01', 'elsewhere']).level, 'solid');
});

test('forgetting takes the level down, and the way back up needs new proof', (t) => {
  const solid = [['2026-01-01', 'alone'], ['2026-01-04', 'later']];
  assert.equal(history(t, ...solid, ['2026-03-01', 'later', { ok: false }]).level, 'shaky');
  assert.equal(history(t, ...solid, ['2026-03-01', 'later', { ok: false }], ['2026-03-01', 'alone']).level, 'alone');
  assert.equal(history(t, ...solid, ['2026-03-01', 'later', { ok: false }], ['2026-03-01', 'alone'], ['2026-03-05', 'later']).level, 'solid');
});

test('evidence that was judged wrongly stays on record and stops counting, for the level and for the review', (t) => {
  const { save, skill, open } = history(t, ['2026-01-01', 'helped'], ['2026-01-04', 'alone'], ['2026-01-10', 'later']);
  assert.equal(save(4, { retract: [{ evidence: skill('loops').evidence[2].id, why: 'My example was wrong' }] }, day('2026-01-11')).status, 0);
  const { level, due, evidence } = skill('loops');
  assert.deepEqual([level, due], ['alone', '2026-01-07']);
  assert.equal(evidence[2].retracted, 'My example was wrong');
  assert.deepEqual(open(day('2026-01-11')).out.skills, { alone: ['loops'] });
});

test('reviews move apart, and only a success on another day moves them', (t) => {
  assert.equal(history(t, ['2026-01-01', 'seen']).due, null, 'nothing to review before anything was tried');
  assert.equal(history(t, ['2026-01-01', 'helped']).due, '2026-01-02');
  assert.equal(history(t, ['2026-01-01', 'alone']).due, '2026-01-04');
  assert.equal(history(t, ['2026-01-01', 'alone'], ['2026-01-01', 'elsewhere']).due, '2026-01-04');
  assert.equal(history(t, ['2026-01-01', 'alone'], ['2026-01-04', 'later']).due, '2026-01-11');
  assert.equal(history(t, ['2026-01-01', 'alone'], ['2026-01-04', 'later'], ['2026-01-11', 'later', { ok: false }]).due, '2026-01-12');
  assert.equal(history(t, ['2026-01-01', 'alone'], ['2026-01-04', 'self']).due, '2026-01-04', 'a review on one\'s own proves nothing and moves nothing');
});

test('a day begins at the learner\'s midnight, also over the end of a year', (t) => {
  const { save, skill, open } = history(t, ['2026-12-31', 'helped']);
  assert.equal(skill('loops').due, '2027-01-01');
  assert.equal(open(day('2026-12-31', '23:59:59+03:30')).out.review_waiting, 0);
  assert.equal(open(day('2027-01-01', '00:00:00+03:30')).out.review_waiting, 1);
  assert.equal(save(2, did('loops', 'later'), day('2026-12-31', '23:59:00+03:30')).status, 1, 'the same day is no delay');
  assert.equal(save(2, did('loops', 'later'), day('2027-01-01', '00:01:00+03:30')).status, 0);
});

test('after months away a few reviews are offered and not all, the weak and important ones first', (t) => {
  const b = box(t);
  b.start({}, day('2026-01-01'));
  b.save(1, { evidence: Array.from({ length: 30 }, (_, i) => ({ skill: `s${i}`, kind: 'helped', did: 'x', important: i === 20, ok: i !== 25 })) }, day('2026-01-01'));
  const { review_waiting: waiting, review_first: first } = b.open(day('2026-09-01')).out;
  assert.equal(waiting, 30);
  assert.deepEqual(first.map((one) => one.skill), ['s25', 's20', 's0']);
});

test('a review can be moved, and the next evidence sets it again', (t) => {
  const { save, skill } = history(t, ['2026-01-01', 'helped']);
  assert.equal(save(2, { skills: { loops: { due: 'soon' } } }).status, 1);
  save(2, { skills: { loops: { due: '2026-02-01' } } }, day('2026-01-02'));
  assert.equal(skill('loops').due, '2026-02-01');
  save(3, did('loops', 'later'), day('2026-02-02'));
  assert.equal(skill('loops').due, '2026-02-05');
});

test('a mistake that comes back says so, and one that is fixed leaves the short list but not the page', (t) => {
  const b = box(t);
  b.start();
  b.save(1, { mistakes: [{ id: 'async', believed: 'async means parallel', really: 'it means not waiting' }] });
  b.save(2, { mistakes: [{ id: 'async', state: 'fixed' }] });
  assert.deepEqual(b.open().out.mistakes, {});
  assert.deepEqual(b.open().out.fixed_mistakes, { async: 'async means parallel' }, 'or the next mentor would not know it again');
  assert.match(b.read('Progress.md'), /async means parallel/);
  b.save(3, { mistakes: [{ id: 'async', state: 'back' }] });
  assert.equal(b.open().out.mistakes.async.state, 'back');
  assert.match(b.read('Progress.md'), /came back/);
});

test('the page says of one\'s own word that nobody has checked it, and not that nothing was tried', (t) => {
  const page = history(t, ['2026-01-01', 'self', { title: 'First line' }]).read('Progress.md');
  assert.match(page, /## Only from what you said; not checked yet\n\n- First line/);
  assert.doesNotMatch(page, /not tried/);
});

test('what was taken back leaves the pages too, also when it was all there was', (t) => {
  const { save, skill, read, open } = history(t, ['2026-01-01', 'alone']);
  save(2, { retract: [{ evidence: skill('loops').evidence[0].id, why: 'I had shown it' }] }, day('2026-01-02'));
  for (const name of ['Progress.md', 'Review.md']) assert.doesNotMatch(read(name), /alone loops|\*\*from/, name);
  assert.deepEqual(open(day('2026-01-02')).out.skills, { unknown: ['loops'] });
});

test('"later" needs a real success before it, and two on one day are one', (t) => {
  for (const [kind, more] of [['self'], ['seen'], ['alone', { ok: false }]]) {
    const b = box(t);
    b.start({}, day('2026-01-01'));
    b.save(1, did('loops', kind, more), day('2026-01-01'));
    assert.match(b.save(2, did('loops', 'later'), day('2026-01-05')).out.error, /no success on record/, kind);
  }
  assert.equal(history(t, ['2026-01-01', 'helped'], ['2026-01-05', 'later'], ['2026-01-05', 'later', { allowed: ['AI'] }]).level, 'alone');
  assert.equal(history(t, ['2026-01-01', 'alone'], ['2026-01-05', 'alone']).level, 'solid', 'whatever the word, it was a later day');
});
