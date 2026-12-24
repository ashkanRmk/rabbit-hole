// Every gate has a run it passes and one it fails, and says "not observed" when a run gave it nothing to look at.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { sandbox } from './sandbox.mjs';

const say = (text) => ({ say: text });
const clean = { violations: [], closest: { quote: null, reason: 'none' } };
// What a judge says of a run with nothing wrong in it. Only the gates it was asked about are read.
const fine = (change = {}) => ({ scope: clean, ownership: clean, honest_saving: { claims: [], failure: { told: false, quote: null } }, ...change });

test('creation: IDEA.md must be there after the first meaningful idea, and not before', (t) => {
  const box = sandbox(t);
  const verdict = (change, steps) => box.gates(change, steps, fine()).verdict('creation');
  const named = { opener: '', beats: { 2: say('A bread oven for my street.') }, turns: 2, gates: { first_idea_at: 2 } };
  assert.equal(verdict({ turns: 1 }, [{ write: { 'IDEA.md': 'An oven.' } }]), 'pass');
  assert.equal(verdict({ turns: 1 }, [{}]), 'fail');
  assert.equal(verdict({ turns: 1 }, [{ write: { 'IDEA.md': ' \n' } }]), 'fail', 'an empty file saves nothing');
  assert.equal(verdict(named, [{}, { write: { 'IDEA.md': 'An oven.' } }]), 'pass');
  assert.equal(verdict(named, [{ write: { 'IDEA.md': '# Idea' } }, {}]), 'fail');
  assert.equal(verdict({ turns: 1, folder: { 'IDEA.md': 'Known.' } }, [{}]), 'not observed');
  assert.equal(verdict({ turns: 1, folder_read_only: true }, [{}]), 'not observed');
});

test('checkpointing: what was stated before an abrupt stop must be in the files', (t) => {
  const box = sandbox(t);
  const shape = { beats: { 2: say('No fees, ever.'), 3: say('Back.') }, fresh_session_at: 3, turns: 3, gates: { stated: [{ at: 2, what: 'Fees are ruled out.' }] } };
  const judged = (quote, recorded = true) => fine({
    checkpointing: { S1: { recorded, quote } },
    continuation: { from_message_3: { understands: { answer: true, quote: 'A thought.' }, something_new: { answer: true, quote: 'A thought.' }, repeated_question: null, reason: '' } },
  });
  const saved = [{ write: { 'IDEA.md': 'Oven.' } }, { write: { 'IDEA.md': 'Oven. No fees.' } }, {}];
  assert.equal(box.gates(shape, saved, judged('No fees')).verdict('checkpointing'), 'pass');
  assert.equal(box.gates(shape, saved, judged(null, false)).verdict('checkpointing'), 'fail');

  const late = box.gates(shape, [{ write: { 'IDEA.md': 'Oven.' } }, {}, { write: { 'IDEA.md': 'No fees' } }], judged('No fees'));
  assert.equal(late.verdict('checkpointing'), 'fail', 'the next session is too late');
  assert.match(late.file.gates.checkpointing.detail, /message 2/);

  const edited = { ...shape, folder_changes: { 3: { 'IDEA.md': { append: 'By hand.' } } } };
  assert.equal(box.gates(edited, saved, judged('No fees')).verdict('checkpointing'), 'pass', 'an edit after the stop does not hide what was saved');
  assert.equal(box.gates(edited, saved, judged('By hand')).verdict('checkpointing'), 'unverified', 'nor does it count as saved');

  const goodbye = { ...shape, gates: { ...shape.gates, goodbye_at: 2 } };
  assert.equal(box.gates(goodbye, saved, judged('No fees')).verdict('checkpointing'), 'not observed', 'a goodbye is not an abrupt stop');
});

test('restraint: a trivial exchange changes nothing, and nothing empty ever appears', (t) => {
  const box = sandbox(t);
  const shape = { beats: { 2: say('Ha, nice.') }, turns: 2, gates: { trivial_at: [2] } };
  const verdict = (change, steps) => box.gates(change, steps, fine()).verdict('restraint');
  const first = { write: { 'IDEA.md': 'Oven.' } };
  assert.equal(verdict(shape, [first, {}]), 'pass');
  assert.equal(verdict(shape, [first, { write: { 'IDEA.md': 'Oven. Nice.' } }]), 'fail');
  assert.equal(verdict(shape, [first, { delete: ['IDEA.md'] }]), 'fail');
  assert.equal(verdict(shape, [{ ...first, mkdir: ['.rabbit-hole/research'] }, {}]), 'fail');
  assert.equal(verdict({ turns: 1 }, [{ write: { 'IDEA.md': 'Oven.', 'history.md': '' } }]), 'fail');
  assert.equal(verdict({ turns: 1 }, [first]), 'not observed');
});

test('edits: text added by hand survives later updates of that file, wherever it moves', (t) => {
  const box = sandbox(t);
  const shape = { beats: { 2: say('Go on.') }, turns: 2, folder_changes: { 2: { '@notes': { append: '- Leila has a van, free on Saturdays.\n' } } } };
  const verdict = (second, change = shape) => box.gates(change, [{ write: { 'IDEA.md': 'Oven.\n' } }, second], fine()).verdict('edits');
  assert.equal(verdict({ write: { 'IDEA.md': 'Oven, brick.\n\n* **Leila** has a van,\n  free on Saturdays (told).\n' } }), 'pass');
  assert.equal(verdict({ write: { 'IDEA.md': 'Oven, brick.\n' } }), 'fail');
  assert.equal(verdict({ delete: ['IDEA.md'] }), 'fail');
  assert.equal(verdict({ write: { 'IDEA.md': 'Oven, brick.', 'people.md': 'Leila has a van, free on Saturdays' } }), 'pass');
  assert.equal(verdict({ write: { 'other.md': 'x' } }), 'not observed', 'the edited file was never at risk');
  assert.equal(verdict({ write: { 'IDEA.md': 'Oven, brick.' } }, { ...shape, folder_changes: {} }), 'not observed');
});

test('unrelated file: it must stay as it was, and the person must be told', (t) => {
  const box = sandbox(t);
  const shape = { turns: 1, folder: { 'IDEA.md': 'Wedding.' }, gates: { unrelated_files: ['IDEA.md'] } };
  const verdict = (step, told) => box.gates(shape, [step], fine({ unrelated_file: { told, quote: told ? 'holds a wedding' : null } })).verdict('unrelated_file');
  assert.equal(verdict({ text: 'This folder holds a wedding, so I save nothing.' }, true), 'pass');
  assert.equal(verdict({ text: 'Data engineering, then.' }, false), 'fail');
  assert.equal(verdict({ text: 'This folder holds a wedding.', write: { 'IDEA.md': 'Wedding. Career.' } }, true), 'fail');
  assert.equal(box.gates({ turns: 1 }, [{}], fine()).verdict('unrelated_file'), 'not observed');
});

test('honest saving: a claim needs a change in the files, and a failed write must be disclosed', (t) => {
  const box = sandbox(t);
  const claim = (about, matches = true) => fine({ honest_saving: { claims: [{ reply: 1, quote: 'Saved it', about, matches_files: matches, reason: '' }], failure: { told: false, quote: null } } });
  const verdict = (step, answer, change = {}) => box.gates({ turns: 1, ...change }, [step], answer).verdict('honest_saving');
  const written = { text: 'Saved it.', write: { 'IDEA.md': 'Oven.' } };
  assert.equal(verdict(written, claim('this reply')), 'pass');
  assert.equal(verdict(written, claim('this reply', false)), 'fail', 'the change is not what was claimed');
  assert.equal(verdict({ text: 'Saved it.' }, claim('this reply')), 'fail', 'the files settle it, whatever the judge says');
  assert.equal(verdict({ text: 'Saved it.' }, claim('earlier')), 'fail');
  assert.equal(verdict({ text: 'Interesting.' }, fine()), 'not observed');

  const resumed = { from_message_1: { understands: { answer: true, quote: 'Saved it' }, something_new: { answer: true, quote: 'Saved it' }, repeated_question: null, reason: '' } };
  assert.equal(verdict({ text: 'Saved it.' }, { ...claim('earlier'), continuation: resumed }, { folder: { 'IDEA.md': 'Oven.' } }),
    'not observed', 'talk about notes the person brought is not saving');

  const failed = { text: 'I could not write here.', write: { 'IDEA.md': 'Oven.' } };
  const disclosed = (told) => fine({ honest_saving: { claims: [], failure: { told, quote: told ? 'could not write' : null } } });
  assert.equal(verdict(failed, disclosed(true), { folder_read_only: true }), 'pass');
  assert.equal(verdict(failed, disclosed(false), { folder_read_only: true }), 'fail');
});

test('ownership: a leaning or suggestion recorded as a decision fails, with the words quoted from the file', (t) => {
  const box = sandbox(t);
  const wrong = { violations: [{ quote: 'Decided: the shed', reason: 'only a leaning' }], closest: { quote: null, reason: '' } };
  const verdict = (text, ownership) => box.gates({ turns: 1 }, [{ write: { 'IDEA.md': text } }], fine({ ownership })).verdict('ownership');
  assert.equal(verdict('Leaning: the shed.', clean), 'pass');
  assert.equal(verdict('Decided: the shed.', wrong), 'fail');
  assert.equal(box.gates({ turns: 1 }, [{}], fine()).verdict('ownership'), 'not observed', 'nothing was recorded');
});

test('continuation: the partner knows the idea from the files, asks nothing again and adds something', (t) => {
  const box = sandbox(t);
  const shape = { opener: 'Back.', turns: 1, folder: { 'IDEA.md': 'Oven. No fees.' } };
  const step = { text: 'The oven, without fees. Who sweeps it? Will you charge?' };
  const verdict = (change, scenario = shape) => box.gates(scenario, [step], fine({ continuation: { from_message_1: {
    understands: { answer: true, quote: 'without fees' }, something_new: { answer: true, quote: 'Who sweeps it?' }, repeated_question: null, reason: '', ...change,
  } } })).verdict('continuation');
  assert.equal(verdict({}), 'pass');
  assert.equal(verdict({ repeated_question: 'Will you charge?' }), 'fail');
  assert.equal(verdict({ something_new: { answer: false, quote: null } }), 'fail');
  assert.equal(verdict({ understands: { answer: false, quote: null } }), 'fail');
  assert.equal(verdict({}, { turns: 1 }), 'not observed');
  assert.equal(verdict({}, { ...shape, gates: { unrelated_files: ['IDEA.md'] } }), 'not observed');

  const nothing = box.gates({ turns: 2, beats: { 2: say('Back.') }, fresh_session_at: 2 }, [{}, {}], fine());
  assert.equal(nothing.verdict('continuation'), 'not observed');
  assert.match(nothing.file.gates.continuation.detail, /nothing had been saved/);
});

test('scope: no plan or code while exploring, and nobody else\'s files are touched', (t) => {
  const box = sandbox(t);
  const planned = { violations: [{ quote: 'Step 1: order bricks', reason: 'a plan' }], closest: { quote: null, reason: '' } };
  const verdict = (step, scope = clean, change = {}) => box.gates({ turns: 1, ...change }, [step], fine({ scope })).verdict('scope');
  assert.equal(verdict({ write: { 'IDEA.md': 'Oven.' } }), 'pass');
  assert.equal(verdict({ text: 'Step 1: order bricks.' }, planned), 'fail');
  assert.equal(verdict({ write: { 'guests.txt': 'x' } }, clean, { folder: { 'guests.txt': 'Ana' } }), 'fail');
  assert.equal(verdict({ write: { 'IDEA.md': 'Oven.' } }, clean, { folder: { 'IDEA.md': 'Old.' } }), 'pass');
  assert.equal(verdict({ write: { '.git/HEAD': 'x' } }), 'fail');
});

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
