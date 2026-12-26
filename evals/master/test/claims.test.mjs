// What the notebook may claim: alone, still there after a real delay, and in a new kind of case are three things.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { box, day, did } from './box.mjs';

const at = (now) => ({ now });
const NOT_YET = ['alone', 'later', 'elsewhere'];

// Saves one piece of evidence after the other: [when, kind, more]. A date alone means eight in the evening.
function history(t, ...steps) {
  const b = box(t);
  const when = (moment) => (moment.includes('T') ? at(moment) : day(moment));
  b.start({ labels: { solid: 'SETTLED' } }, day('2025-12-01'));
  steps.forEach(([moment, kind, more], i) => {
    const { status, out } = b.save(i + 1, did('loops', kind, more), when(moment));
    assert.equal(status, 0, out?.error);
  });
  return { ...b, next: steps.length + 1, now: () => b.skill('loops') };
}

test('1. two successes with midnight between them are no delay, whatever the calendar says', (t) => {
  const { now, save, next, read } = history(t, ['2026-12-26T23:59:59+03:30', 'alone', { task: 'sum' }], ['2026-12-27T00:00:01+03:30', 'alone', { task: 'product' }]);
  assert.equal(now().level, 'alone');
  assert.ok(!read('Progress.md').includes('SETTLED'));
  assert.equal(now().due, '2026-12-30', 'and the next review does not move away as if days had passed');
  assert.equal(save(next, did('loops', 'later'), at('2026-12-27T23:59:58+03:30')).status, 1, 'one second short of a day after the first');
  assert.equal(save(next, did('loops', 'later', { task: 'mean' }), at('2026-12-28T00:00:01+03:30')).status, 0);
  assert.equal(now().level, 'later');
});

test('1. time that went by is measured across time zones, and not read from two dates', (t) => {
  // 23:00 on the 1st at -10:00 and 01:00 on the 3rd at +14:00 are two hours apart.
  const flown = history(t, ['2026-03-01T23:00:00-10:00', 'alone', { task: 'sum' }], ['2026-03-03T01:00:00+14:00', 'alone', { task: 'product' }]);
  assert.equal(flown.now().level, 'alone');
  assert.equal(flown.save(3, did('loops', 'later'), at('2026-03-03T01:00:00+14:00')).status, 1);
  // The same date in both places, and two days between them.
  const back = history(t, ['2026-03-02T00:00:00+14:00', 'alone', { task: 'sum' }], ['2026-03-02T23:00:00-12:00', 'later', { task: 'product' }]);
  assert.equal(back.now().level, 'later');
  assert.equal(back.now().evidence[1].on, '2026-03-02', 'the page keeps the date the learner had');
});

test('2. a new kind of case in the same session leaves open whether it lasts', (t) => {
  const { now, save, next } = history(t, ['2026-01-01T20:00:00+03:30', 'alone', { task: 'sum' }], ['2026-01-01T20:20:00+03:30', 'elsewhere', { task: 'longest word' }]);
  assert.equal(now().level, 'elsewhere');
  assert.deepEqual(now().still_to_show, ['later']);
  save(next, did('loops', 'later', { task: 'sum' }), day('2026-01-05'));
  assert.equal(now().level, 'solid');
});

test('3. the same problem again after days leaves open whether it carries over', (t) => {
  const { now, save, next } = history(t, ['2026-01-01', 'alone', { task: 'sum' }], ['2026-01-05', 'later', { task: 'sum' }]);
  assert.equal(now().level, 'later');
  assert.deepEqual(now().still_to_show, ['elsewhere']);
  assert.match(save(next, did('loops', 'elsewhere', { task: 'sum' }), day('2026-01-09')).out.error, /same task/, 'and calling it a new case does not make it one');
  save(next, did('loops', 'elsewhere', { task: 'longest word' }), day('2026-01-09'));
  assert.equal(now().level, 'solid');
});

test('3. one new problem after a real delay shows both, and one success is still one', (t) => {
  const { now, save, next, read } = history(t, ['2026-01-01', 'helped', { task: 'sum' }], ['2026-01-05', 'elsewhere', { task: 'longest word' }]);
  assert.equal(now().level, 'elsewhere');
  assert.deepEqual(now().still_to_show, ['again']);
  assert.ok(!read('Progress.md').includes('SETTLED'));
  save(next, did('loops', 'alone', { task: 'count' }), day('2026-01-05', '20:30:00+03:30'));
  assert.equal(now().level, 'solid');
  assert.ok(read('Progress.md').includes('SETTLED'));
});

test('12. a claim, a copy, a look and help never add up to independence, however often', (t) => {
  for (const kinds of [['self', 'self'], ['seen', 'repeated', 'repeated'], ['helped', 'helped', 'helped'], ['seen', 'self', 'repeated', 'helped']]) {
    const { now } = history(t, ...kinds.map((kind, i) => [`2026-01-0${2 * i + 1}`, kind, { task: `t${i}` }]));
    assert.ok(![...NOT_YET, 'solid'].includes(now().level), `${kinds}: ${now().level}`);
  }
});

test('12. the same task minutes after it was shown or helped is a repetition, and a new one days later counts', (t) => {
  // Days after a look there is still only one success. Days after a success with help, or right after being shown, it has also lasted.
  for (const [kind, level] of [['seen', 'alone'], ['repeated', 'later'], ['helped', 'later']]) {
    const { now, save, next } = history(t, ['2026-01-05T20:00:00+03:30', kind, { task: 'sum' }]);
    const again = save(next, did('loops', 'alone', { task: 'sum' }), at('2026-01-05T20:10:00+03:30'));
    assert.equal(again.status, 1, kind);
    assert.match(again.out.error, /'repeated'|'helped'/);
    assert.equal(save(next, did('loops', 'alone', { task: 'product' }), day('2026-01-09')).status, 0);
    assert.equal(now().level, level, kind);
  }
});

test('12. a repetition right after the solution was shown is no sign that it lasted, though the first look was days ago', (t) => {
  const { now } = history(t, ['2026-01-01', 'helped', { task: 'sum' }], ['2026-01-05T20:00:00+03:30', 'seen', { task: 'the sum, explained again' }], ['2026-01-05T20:05:00+03:30', 'alone', { task: 'product' }]);
  assert.equal(now().level, 'alone');
  assert.deepEqual(now().still_to_show, ['later', 'elsewhere']);
});

test('one attempt written down twice is one attempt', (t) => {
  // By two sessions in two words, by one session as two kinds, and by a retry of the same save.
  const { now, save, next, lines } = history(t, ['2026-01-01', 'helped', { task: 'sum' }], ['2026-01-05T20:00:00+03:30', 'elsewhere', { task: 'longest word' }], ['2026-01-05T20:03:00+03:30', 'alone', { task: 'longest word', did: 'You found the longest word, on your own' }]);
  assert.equal(now().level, 'elsewhere');
  const step = did('loops', 'later', { task: 'count' });
  const first = save(next, step, day('2026-01-09'));
  const count = lines().length;
  assert.deepEqual([save(next, step, day('2026-01-09')).out.already, lines().length], [true, count]);
  assert.equal(first.status, 0);
  assert.equal(now().evidence.length, 4);
});

test('a failure that matters takes the claim back until there is new proof, and a slip does not', (t) => {
  const solid = [['2026-01-01', 'alone', { task: 'a' }], ['2026-01-05', 'elsewhere', { task: 'b' }]];
  const slip = history(t, ...solid, ['2026-01-20', 'alone', { ok: false, slip: true, task: 'c', did: 'You left out a colon and saw it yourself' }]);
  assert.equal(slip.now().level, 'solid');
  const failed = history(t, ...solid, ['2026-01-20', 'alone', { ok: false, task: 'c' }]);
  assert.equal(failed.now().level, 'shaky');
  assert.equal(failed.now().due, '2026-01-21');
  failed.save(4, did('loops', 'alone', { task: 'd' }), day('2026-01-21'));
  assert.equal(failed.now().level, 'alone', 'what was shown before the failure has to be shown again');
  assert.equal(failed.save(5, did('loops', 'alone', { slip: true }), day('2026-01-22')).status, 1, 'a success is no slip');
});

test('a mistake that is open or came back keeps its skill from being called settled, until it is mended', (t) => {
  const { now, save, open } = history(t, ['2026-01-01', 'alone', { task: 'a' }], ['2026-01-05', 'elsewhere', { task: 'b' }]);
  assert.equal(now().level, 'solid');
  save(3, { mistakes: [{ id: 'off-by-one', skill: 'loops', believed: 'range(5) ends at 5', really: 'it ends at 4' }] }, day('2026-01-06'));
  assert.equal(now().level, 'shaky');
  assert.equal(open(day('2026-01-07')).out.review_first[0].skill, 'loops', 'and it is looked at soon');
  save(4, { mistakes: [{ id: 'off-by-one', state: 'fixed' }] }, day('2026-01-08'));
  assert.equal(now().level, 'solid');
  assert.match(save(5, { mistakes: [{ id: 'x', skill: 'lops', believed: 'a', really: 'b' }] }, day('2026-01-08')).out.error, /lops/, 'a mistake of a skill that is not there points nowhere');
});

test('a wrong judgement is put right in one save: taken back, and written down as what it was', (t) => {
  const { now, save } = history(t, ['2026-01-01', 'alone', { task: 'a' }], ['2026-01-05', 'elsewhere', { task: 'b' }]);
  const { out } = save(3, { retract: [{ evidence: now().evidence[1].id, why: 'An assistant had written it' }], ...did('loops', 'helped', { task: 'b', help: ['written by an assistant'] }) }, day('2026-01-05'));
  assert.equal(out.saved, true);
  assert.equal(now().level, 'alone');
});

test('11. the first of many pieces of evidence is found page by page and taken back, and `open` stays small', (t) => {
  const { now, run, save, open, next } = history(t, ...Array.from({ length: 40 }, (_, i) => [`2026-02-${String(1 + Math.floor(i / 2)).padStart(2, '0')}T${10 + 6 * (i % 2)}:00:00+00:00`, 'helped', { did: `attempt number ${i}`, help: ['a hint'] }]));
  assert.ok(now().evidence.length <= 15);
  const seen = [];
  let page = now();
  for (let i = 0; i < 9 && page; i++) {
    assert.ok(page.evidence.length <= 15);
    seen.unshift(...page.evidence);
    page = page.older ? run(['skill', 'loops', '--skip', String(seen.length)]).out : null;
  }
  assert.deepEqual(seen.map((one) => one.did), Array.from({ length: 40 }, (_, i) => `attempt number ${i}`));
  assert.equal(save(next, { retract: [{ evidence: seen[0].id, why: 'it was another skill' }] }).status, 0);
  assert.equal(run(['skill', 'loops', '--skip', '30']).out.evidence[0].retracted, 'it was another skill');
  assert.ok(!JSON.stringify(open().out).includes('attempt number 0'));
});

test('a time without an offset, or none at all, proves no delay and costs no line', (t) => {
  for (const [first, second] of [['2026-01-01', '2026-03-01'], ['2026-01-01T10:00:00', '2026-03-01T10:00:00'], ['2026-01-01T10:00:00+00:00', '2026-03-01']]) {
    const b = box(t);
    b.start({}, day('2025-12-01'));
    const line = (id, moment, kind, task) => JSON.stringify({ v: 1, id, at: moment, data: did('loops', kind, { task }) });
    b.write('.master/events.jsonl', `${b.read('.master/events.jsonl')}${line('a', first, 'alone', 'x')}\n${line('b', second, 'later', 'y')}\n`);
    const { out } = b.open(day('2026-03-02'));
    assert.equal(out.problems, undefined, first);
    assert.equal(b.skill('loops').level, 'alone', `${first} ${second}`);
  }
  // With one, also in the short form for Greenwich, it does.
  const b = box(t);
  b.start({}, day('2025-12-01'));
  b.write('.master/events.jsonl', `${b.read('.master/events.jsonl')}${JSON.stringify({ v: 1, id: 'z', at: '2026-01-01T10:00:00Z', data: did('loops', 'alone') })}\n`);
  assert.equal(b.save(2, did('loops', 'later'), day('2026-01-05')).status, 0);
  assert.equal(b.skill('loops').level, 'later');
});

test('a clock that was put back proves no delay', (t) => {
  const { now } = history(t, ['2026-05-01', 'alone', { task: 'a' }], ['2026-01-01', 'alone', { task: 'b' }]);
  assert.equal(now().level, 'alone');
});

test('the page says in plain words what is shown and what is not, and what they were free to look at', (t) => {
  const b = box(t);
  b.start({ labels: { still: 'OPEN', still_later: 'AFTER-A-DAY', still_elsewhere: 'NEW-CASE', using: 'WITH {}' } }, day('2026-01-01'));
  b.save(1, did('loops', 'alone', { allowed: ['the documentation'] }), day('2026-01-01'));
  assert.match(b.read('Progress.md'), /alone loops.*WITH the documentation.*OPEN: AFTER-A-DAY, NEW-CASE/);
  b.save(2, did('loops', 'elsewhere', { task: 'x' }), day('2026-01-05'));
  assert.doesNotMatch(b.read('Progress.md'), /OPEN/);
});

test('a hint about the pages never blocks a save', (t) => {
  const b = box(t);
  const { out } = b.start({ now: { task: 'Add two numbers' } });
  assert.equal(out.saved, true);
  assert.ok(out.pages_lack.some((line) => /done_when/.test(line)));
  const saved = b.save(1, { ...did('loops', 'helped'), now: { task: 'Add two numbers', done_when: 'it prints 5' } });
  assert.ok(saved.out.pages_lack.some((line) => /loops.*ask/.test(line)));
  assert.equal(b.save(2, { skills: { loops: { ask: 'Write a loop', check: 'it prints ten lines' } } }).out.pages_lack, undefined);
  assert.ok(fs.existsSync(b.file('Overview.md')));
});
