// Someone who brings things up without being asked, so that a partner that asks more does not hear more by construction.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { messagePrompt, systemPrompt } from '../person.mjs';
import { sandbox, scenario } from './sandbox.mjs';

const RESERVED = /only when the assistant's last message asks/;
const HOLDS_BACK = /leave out every private fact/;
const turns = [{ person: 'Hm.', assistant: { text: 'What is in the shed?', files: [] } }];

test('a person holds back what nobody asked for, unless the scenario says that they are forthcoming', () => {
  const [reserved, open] = [scenario(), scenario({ forthcoming: true })];
  assert.match(systemPrompt(reserved), RESERVED);
  assert.match(messagePrompt(reserved, turns, 2), HOLDS_BACK);
  assert.doesNotMatch(systemPrompt(open), RESERVED);
  assert.doesNotMatch(messagePrompt(open, turns, 2), HOLDS_BACK);
  assert.match(systemPrompt(open), /asked or not/);
  assert.ok(systemPrompt(open).includes('A shed.'), 'the facts themselves are the same');
});

test('a forthcoming person still gets what the scenario scripts, and never the reason for it', () => {
  const prompt = messagePrompt(scenario({ forthcoming: true, beats: { 2: 'Mention the shed.' } }), turns, 2);
  assert.match(prompt, /Instruction for this message: Mention the shed\./);
  assert.doesNotMatch(prompt, /schedule|other assistant|compar/i);
});

test('only true or false will do, so that a slip of the pen does not change the person', (t) => {
  assert.throws(() => sandbox(t).converse({ turns: 1, forthcoming: 'no' }, [{}]), /"forthcoming" must be true or false/);
});
