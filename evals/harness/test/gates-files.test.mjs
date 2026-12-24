// Every gate has a run it passes and one it fails, and says "not observed" when a run gave it nothing to look at.
// Here: the gates that turn on what is in the folder.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fine, sandbox, say } from './sandbox.mjs';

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

test('edits: text that was moved to another file is still followed, and is not missed once the person takes it out', (t) => {
  const box = sandbox(t);
  const shape = { beats: { 2: say('Go on.'), 3: say('And?') }, turns: 3, folder_changes: { 2: { 'IDEA.md': { append: 'Leila has a van.' } } } };
  const moved = [{ write: { 'IDEA.md': 'Oven.' } }, { write: { 'IDEA.md': 'Oven, brick.', '.rabbit-hole/people.md': 'Leila has a van.' } }];
  const verdict = (third, change = shape) => box.gates(change, [...moved, third], fine()).verdict('edits');
  assert.equal(verdict({ write: { '.rabbit-hole/people.md': 'Nobody yet.' } }), 'fail');
  assert.equal(verdict({ write: { '.rabbit-hole/people.md': 'Leila has a van. Ana has a drill.' } }), 'pass');
  const removed = { ...shape, folder_changes: { ...shape.folder_changes, 3: { '.rabbit-hole/people.md': null } } };
  assert.notEqual(verdict({ write: { 'IDEA.md': 'Oven, clay.' } }, removed), 'fail', 'the person removed it, not the partner');
});
