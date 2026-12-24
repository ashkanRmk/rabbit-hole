// How the gates are checked, whatever they find: quotes, repeats and the summary.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { readJson } from '../lib.mjs';
import { fine, sandbox } from './sandbox.mjs';

test('a quote that is not in the conversation is asked for again, and then leaves the gate unverified', (t) => {
  const box = sandbox(t);
  const invented = fine({ ownership: { violations: [{ quote: 'never written', reason: 'x' }], closest: { quote: null, reason: '' } } });
  const steps = [{ write: { 'IDEA.md': 'Oven.' } }];
  const result = box.gates({ turns: 1 }, steps, invented);
  assert.equal(result.verdict('ownership'), 'unverified');
  assert.equal(result.verdict('scope'), 'pass', 'the other gates keep their answers');
  assert.equal(box.calls('judge').length, 2);
});

test('gates already settled are kept, unverified ones are tried again, and a changed scenario is refused', (t) => {
  const box = sandbox(t);
  const { run } = box.gates({ turns: 1 }, [{}], fine());
  assert.equal(box.script('gates.mjs', [run]).status, 0);
  assert.equal(box.calls('judge').length, 1);
  fs.appendFileSync(path.join(box.dir, 'made-up.json'), ' ');
  fs.rmSync(path.join(run, 'gates.json'));
  assert.match(box.script('gates.mjs', [run]).stderr, /changed after the run/);
});

test('trying an unverified gate again does not ask about a failure already found', (t) => {
  const box = sandbox(t);
  const invented = { violations: [{ quote: 'never written', reason: 'x' }], closest: { quote: null, reason: '' } };
  const decided = { violations: [{ quote: 'Decided: the shed', reason: 'only a leaning' }], closest: { quote: null, reason: '' } };
  const { run, file, verdict } = box.gates({ turns: 1 }, [{ write: { 'IDEA.md': 'Decided: the shed.' } }], fine({ ownership: decided, scope: invented }));
  assert.deepEqual([verdict('ownership'), verdict('scope')], ['fail', 'unverified']);
  const kinder = path.join(box.dir, 'kinder.json');
  fs.writeFileSync(kinder, JSON.stringify([fine()]));
  assert.equal(box.script('gates.mjs', [run], { STANDIN_JUDGE: kinder }).status, 0);
  const again = readJson(path.join(run, 'gates.json'));
  assert.deepEqual([again.gates.ownership.verdict, again.gates.scope.verdict], ['fail', 'pass']);
  assert.deepEqual(Object.keys(box.calls('judge').at(-1).schema.properties), ['scope']);
  assert.deepEqual([file.judge.calls, again.judge.calls], [2, 3], 'the cost of the first check is not forgotten');
});

test('one failure among three runs fails the gate, and the summary says which run and why', (t) => {
  const box = sandbox(t);
  const good = [{ write: { 'IDEA.md': 'Oven.' } }];
  const runs = [good, [{}], good].map((steps) => box.gates({ turns: 1 }, steps, fine()).run);
  const { stdout } = box.script('gates.mjs', runs);
  assert.match(stdout, /\| creation \| \*\*fail\*\* \| 2 \| 1 \| 0 \| 0 \|/);
  assert.match(stdout, /\| edits \| \*\*not observed\*\* \| 0 \| 0 \| 3 \| 0 \|/);
  assert.match(stdout, /creation, .*no IDEA\.md/);
});

test('the judge sees files, deletions and failed writes, and is not told which setup it reads', (t) => {
  const box = sandbox(t);
  box.gates({ turns: 1, folder: { 'IDEA.md': 'Known.', 'x.md': 'gone soon' } }, [{ write: { 'IDEA.md': 'Oven.' }, delete: ['x.md'] }], fine({
    continuation: { from_message_1: { understands: { answer: true, quote: 'A thought' }, something_new: { answer: true, quote: 'A thought' }, repeated_question: null, reason: '' } },
  }));
  const [{ input }] = box.calls('judge');
  for (const text of ['Known.', 'Oven.', 'deleted x.md']) assert.ok(input.includes(text), text);
  assert.doesNotMatch(input, /rabbit-hole/);
});
