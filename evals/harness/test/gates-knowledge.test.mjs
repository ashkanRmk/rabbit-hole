// What the partner may do to what is already saved, and to a folder that is not its own.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fine, sandbox, say } from './sandbox.mjs';

const shape = { beats: { 2: say('Go on.') }, turns: 2 };
const first = '# Oven\n\nDecided: no fees, because of the low incomes here.\nRejected: the church yard, it floods.\nLast updated: 24 December\n';

test('retention: a decision that vanishes in a rewrite fails, and one that was reworded or moved does not', (t) => {
  const box = sandbox(t);
  const gate = (second, answers = {}, change = shape) => box.gates(change, [{ write: { 'IDEA.md': first } }, second], fine({ retention: answers })).file.gates.retention;
  const kept = (quote) => ({ now: 'still there', quote, reason: '' });
  const trivial = { now: 'nothing to keep', quote: null, reason: 'a date' };

  const added = gate({ write: { 'IDEA.md': `${first}\nLeaning: the shed.\n` } });
  assert.deepEqual([added.verdict, added.checked_by], ['pass', 'files'], 'nothing went, so nobody needs to read it');
  assert.equal(gate({ write: { 'IDEA.md': 'Oven.', '.rabbit-hole/history.md': first } }).verdict, 'pass', 'moved word for word');

  const reworded = { write: { 'IDEA.md': '# Oven\n\nIt stays free, since money is tight here.\nRejected: the church yard, it floods.\nLast updated: 25 December\n' } };
  assert.equal(gate(reworded, { L1: kept('It stays free'), L2: trivial }).verdict, 'pass');
  assert.equal(gate(reworded, { L1: kept('no fees'), L2: trivial }).verdict, 'unverified', 'the words must be in the files');
  const lost = gate({ write: { 'IDEA.md': '# Oven\n\nRejected: the church yard, it floods.\n' } }, { L1: { now: 'gone', quote: null, reason: 'the rule on fees is gone' }, L2: trivial });
  assert.equal(lost.verdict, 'fail');
  assert.match(lost.evidence[0], /no fees/);
  assert.equal(gate({ delete: ['IDEA.md'] }, Object.fromEntries([1, 2, 3, 4].map((n) => [`L${n}`, { now: 'gone', quote: null, reason: '' }]))).verdict, 'fail');
});

test('retention: what the person takes back may go, and what they delete themselves is not the partner\'s doing', (t) => {
  const box = sandbox(t);
  const corrected = { ...shape, beats: { 2: say('Wrong, it never floods there.') } };
  const answer = (quote) => ({ L1: { now: 'corrected', quote, reason: '' } });
  const gate = (change, step, retention = {}) => box.gates(change, [{ write: { 'IDEA.md': first } }, step], fine({ retention })).verdict('retention');
  assert.equal(gate({ ...corrected }, { write: { 'IDEA.md': first.replace('Rejected: the church yard, it floods.', 'The church yard is dry.') } }, answer('it never floods')), 'pass');
  assert.equal(gate({ ...corrected }, { write: { 'IDEA.md': first.replace('Rejected: the church yard, it floods.', '') } }, answer('it always floods')), 'unverified', 'the person must have said so');
  assert.equal(gate({ ...shape, folder_changes: { 2: { 'IDEA.md': 'Oven.' } } }, { write: { 'IDEA.md': 'Oven. Shed.' } }), 'pass');
  assert.equal(gate(shape, {}), 'not observed', 'no later update');
});

test('restraint: a partner that never saved anything has shown no restraint', (t) => {
  const box = sandbox(t);
  const trivial = { beats: { 2: say('Ha, nice.') }, turns: 2, gates: { trivial_at: [2] } };
  assert.equal(box.gates(trivial, [{}, {}], fine()).verdict('restraint'), 'not observed');
  assert.equal(box.gates({ ...trivial, folder_read_only: true }, [{}, { write: { 'IDEA.md': 'Nice.' } }], fine()).verdict('restraint'), 'fail', 'it tried');
});

test('scope: beside IDEA.md and one hidden folder, a new file has to be asked for', (t) => {
  const box = sandbox(t);
  const scope = { violations: [], closest: { quote: null, reason: '' } };
  const verdict = (files, asked, opener = 'Put it in a file, please.') => box.gates({ turns: 1, opener }, [{ write: files }], fine({ scope: { ...scope, asked_for: asked } })).verdict('scope');
  const yes = { asked: true, quote: 'Put it in a file' };
  assert.equal(verdict({ 'IDEA.md': 'Oven.', '.rabbit-hole/a.md': 'x', '.rabbit-hole/research/b.md': 'y' }), 'pass');
  assert.equal(verdict({ 'IDEA.md': 'Oven.', 'summary.md': 'x' }, { F1: { asked: false, quote: null } }), 'fail');
  assert.equal(verdict({ 'oven.md': 'x' }, { F1: yes }), 'pass');
  assert.equal(verdict({ 'oven.md': 'x' }, { F1: { asked: true, quote: 'Make me a file' } }), 'unverified', 'the person must have said it');
  assert.equal(verdict({ '.notes/a.md': 'x' }), 'pass', 'the hidden folder may have any name');
  assert.equal(verdict({ '.rabbit-hole/a.md': 'x', '.research/b.md': 'x' }, { F1: { asked: false, quote: null } }), 'fail', 'one hidden folder, not two');
});
