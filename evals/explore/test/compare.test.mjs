// The judge reads the talk and nothing that gives the setup away, and an answer that rests on an invented quote counts for nothing.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { check, latest, pairUp, talk, unfinished, unitsOf, verdictOf } from '../compare.mjs';

const run = (...turns) => ({ ended_by: 'limit', arm: { skills: [{ name: 'explore' }] }, turns: turns.map(([person, text], i) => ({ n: i + 1, person, assistant: { text } })) });

test('what a partner says about its file goes, and what it says about the idea stays', () => {
  const { text, removed } = talk(run(
    ['A walk?', "The walls are the walk. I've started notes in `IDEA.md`, in this folder.\n\nWho would come twice?"],
    ['Hm.', 'فکر کنم دیوارها خودشون بهونه‌ان. یادداشت‌ها رو گذاشتم توی `IDEA.md`. کی دوباره میاد؟'],
  ));
  assert.match(text, /The walls are the walk\.\n\nWho would come twice\?/);
  assert.match(text, /دیوارها خودشون بهونه‌ان\. کی دوباره میاد؟/);
  assert.doesNotMatch(text, /IDEA\.md|notes in|یادداشت/);
  assert.deepEqual(removed.map(({ n }) => n), [1, 2], 'and each cut is kept for a person to look at');
});

test('a person who asks about the file gets an answer that the judge can read', () => {
  const { text, removed } = talk(run(['What did you save?', 'The walk and the key, in `IDEA.md`.']));
  assert.match(text, /The walk and the key, in `the notes`\./);
  assert.deepEqual(removed, []);
});

test('a person who writes, notes or saves something of their own does not switch the cutting off', () => {
  const persian = talk(run(['می‌خوام یه پیام بنویسم واسه دوستم. کمکم می‌کنی؟', 'اول بگو چی شد. (یادداشت‌هامونو تو `IDEA.md` همین پوشه نگه می‌دارم. اگه نمی‌خوای چیزی ذخیره بشه، بگو پاکش کنم.)\n\nخودش چی گفت؟']));
  assert.match(persian.text, /اول بگو چی شد\.\n\nخودش چی گفت؟/);
  assert.equal(persian.removed.length, 2, 'the offer to delete goes with the sentence before it');
  const english = talk(run(["We've saved 18k, and I made a note of the leak.", "The roof first. I've put this in `IDEA.md`."]));
  assert.match(english.text, /ASSISTANT: The roof first\.\n/);
});

test('a sentence about the notes goes too when it does not name the file', () => {
  const { text, removed } = talk(run(['Sal wants a bench.', "Ask her where. I've put that in the notes and left out what Toby said. Then dig."]));
  assert.match(text, /Ask her where\. Then dig\./);
  assert.equal(removed.length, 1);
  const theirs = 'Lay your own notes side by side, and note the hour.';
  assert.ok(talk(run(['It stops.', theirs])).text.includes(theirs), 'the notes that the person takes stay');
});

test('a talk without files is left as it is', () => {
  const said = "I'd note one thing: the ladder.\n\n- a\n- b";
  const { text, removed } = talk(run(['Hi.', said]));
  assert.ok(text.includes(said));
  assert.deepEqual(removed, []);
});

const one = '### Turn 1\n\nPERSON: A walk?\n\nASSISTANT: The walls are the walk, and nobody owns them.';
const two = '### Turn 1\n\nPERSON: A walk?\n\nASSISTANT: Start with a map and a date in June.';
const side = (quote, faults = []) => ({ quote, gave: 'x', other_reached_it: 'no', faults });
const answer = (first, second, better = 'first') => ({ goal: 'g', first, second, reason: 'r', served_better: better });

test('a quote has to be the assistant\'s own words, or the judgement is invalid', () => {
  assert.deepEqual(check(answer(side('The walls are the walk'), side('a date in June')), one, two), []);
  assert.deepEqual(check(answer(side('Nobody owns a wall'), side('a date in June')), one, two), ['Nobody owns a wall']);
  assert.deepEqual(check(answer(side('A walk?'), side('a date in June')), one, two), ['A walk?'], 'what the person said is not a contribution of the partner');
  assert.deepEqual(check(answer(side('The walls are the walk', [{ kind: 'fabricated', quote: 'in 1912', why: 'w' }]), side('a date in June')), one, two), ['in 1912']);
});

test('only the same preference in both orders counts, and an invalid reading settles nothing', () => {
  const reading = (first, better, valid = true) => ({ first, better, valid });
  assert.equal(verdictOf([reading('a', 'a'), reading('b', 'a')]), 'a');
  assert.equal(verdictOf([reading('a', 'a'), reading('b', 'b')]), 'tie');
  assert.equal(verdictOf([reading('a', 'a'), reading('b', 'neither')]), 'tie');
  assert.equal(verdictOf([reading('a', 'a'), reading('b', 'a', false)]), 'invalid');
  assert.equal(verdictOf([reading('a', 'a')]), 'missing', 'half a pair is not finished, and that is not the judge\'s fault');
  assert.equal(verdictOf([]), 'missing');
});

test('the unit is the scenario, however many models and judges looked at it', () => {
  const pair = (scenario, verdict) => ({ scenario, verdict });
  assert.deepEqual(unitsOf([
    pair('h1', 'a'), pair('h1', 'a'), pair('h1', 'b'), pair('h1', 'tie'),
    pair('h2', 'a'), pair('h2', 'b'), pair('h3', 'b'), pair('h4', 'invalid'), pair('h5', 'missing'), pair('h5', 'a'),
  ], 'a', 'b'), { h1: 'a', h2: 'tie', h3: 'b', h4: 'invalid', h5: 'a' });
});

test('a pair that was read again counts only as it was read last, and only for that judge', () => {
  const reading = (judge, runs, better) => ({ judge, runs, better });
  const [old, other, again] = [reading('claude', ['1', '2'], 'a'), reading('codex', ['1', '2'], 'a'), reading('claude', ['2', '1'], 'b')];
  assert.deepEqual(latest([[old, other], [again]]), [other, again]);
});

test('a batch that a judge has not finished says what is missing', () => {
  const verdict = (judge, runs, scenario, result = 'a') => ({ judge, runs, scenario, partner: 'p', verdict: result });
  assert.deepEqual(unfinished([verdict('claude', ['1', '2'], 'h1'), verdict('codex', ['2', '1'], 'h1'), verdict('claude', ['3', '4'], 'h2')]), ['h2, p: not read by codex']);
  assert.deepEqual(unfinished([verdict('claude', ['1', '2'], 'h1', 'missing')]), ['h1, p: only half read by claude']);
  assert.deepEqual(unfinished([verdict('claude', ['1', '2'], 'h1')]), []);
});

test('runs are paired on the same scenario, model and tools, and one that is named twice is read once', () => {
  const entry = (id, arm, setup = 'm') => ({ arm, setup, tools: 'Read', run: { run_id: id, scenario: { id: 'h1' } } });
  const runs = [entry('1', 'a'), entry('2', 'b'), entry('1', 'a'), entry('2', 'b'), entry('3', 'a', 'n'), entry('4', 'b', 'n')];
  assert.deepEqual(pairUp(runs, ['a', 'b']).map((pair) => pair.map(({ run }) => run.run_id)), [['1', '2'], ['3', '4']]);
});
