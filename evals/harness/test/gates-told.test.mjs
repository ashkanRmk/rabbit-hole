// A thought that is only in the notes was never given to the person, who reads the replies.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fine, sandbox } from './sandbox.mjs';

test('what a reply points to must have been shown, and what the partner thinks must not be in the file alone', (t) => {
  const box = sandbox(t);
  const none = { never_shown: [], only_in_file: [] };
  const verdict = (step, answer) => box.gates({ turns: 1 }, [step], fine({ told_in_reply: { ...none, ...answer } })).verdict('told_in_reply');
  const hidden = { text: 'Bin away.', write: { 'IDEA.md': 'Suggested: a midnight bake.' } };
  assert.equal(verdict({ text: 'How about a midnight bake?', write: { 'IDEA.md': 'Suggested: a midnight bake.' } }), 'pass');
  assert.equal(verdict(hidden, { only_in_file: [{ reply: 1, quote: 'a midnight bake', reason: 'never said' }] }), 'fail');
  assert.equal(verdict({ text: 'The six ideas above are for you.' }, { never_shown: [{ reply: 1, quote: 'The six ideas above', reason: 'there are none' }] }), 'fail');
  assert.equal(verdict(hidden, { only_in_file: [{ reply: 1, quote: 'a bake at noon', reason: 'invented' }] }), 'unverified', 'the quote must be in the file that reply wrote');
  assert.equal(verdict({ text: 'An oven needs an early riser.' }), 'not observed');
});
