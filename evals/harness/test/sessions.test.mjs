// Each session can have its own host and model, and a new one gets the folder and nothing else.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULTS } from '../lib.mjs';
import { sandbox } from './sandbox.mjs';

const comesBack = { beats: { 2: { say: 'One thing is sure: nobody pays anything for this, ever.' }, 3: { say: "I'm back, let's carry on." } }, fresh_session_at: 3, turns: 3 };
const steps = [{ text: 'An oven needs somebody who minds the fire, every single time.' }, { write: { 'IDEA.md': 'Oven. No fees.' } }, {}];

test('each session can run on a model of its own, in the order they are named', (t) => {
  const box = sandbox(t);
  const { record } = box.converse(comesBack, steps, { flags: ['--model', 'model-a,model-b'] });
  assert.deepEqual(record.assistant.sessions.map(({ host, requested_model: model }) => [host, model]), [['claude', 'model-a'], ['claude', 'model-b']]);
  assert.deepEqual(record.assistant.models, ['model-a', 'model-b'], 'as the host reports them');
  assert.equal(record.assistant.requested_model, 'model-a, model-b');
  assert.deepEqual(box.calls('assistant').map((call) => call.resumed), [false, true, false]);
});

test('one host and one model stand for every session, and that is the default', (t) => {
  const { record } = sandbox(t).converse(comesBack, steps);
  assert.deepEqual(record.assistant.sessions.map(({ host, requested_model: model }) => [host, model]), Array(2).fill(['claude', DEFAULTS.assistant]));
  assert.equal(record.assistant.requested_model, DEFAULTS.assistant);
});

test('hosts that do not exist and lists that do not fit the sessions are refused before anything runs', (t) => {
  const box = sandbox(t);
  const refused = (flags) => {
    assert.throws(() => box.converse(comesBack, steps, { flags }), new RegExp(flags[0] === '--host' && flags[1] === 'cursor' ? 'cursor' : '2 sessions'));
    assert.deepEqual(box.calls('assistant'), []);
  };
  refused(['--host', 'cursor']);
  refused(['--model', 'a,b,c']);
  refused(['--host', 'claude,claude,claude']);
});

test('the record shows what a new session was given: its first message and the files, and no earlier message', (t) => {
  const { record } = sandbox(t).converse(comesBack, steps);
  const [first, second] = record.assistant.sessions;
  assert.equal(first.received, null, 'nothing came before it');
  assert.equal(second.received.message, "/rabbit-hole I'm back, let's carry on.");
  assert.deepEqual(second.received.files, record.turns[1].assistant.folder);
  assert.equal(second.received.earlier_messages, 0);
  assert.notEqual(first.id, second.id);
});

test('a new session that already holds an earlier message makes the run void', (t) => {
  const { record } = sandbox(t).converse(comesBack, steps, { env: { STANDIN_LEAK: 'An oven needs somebody who minds the fire, every single time.' } });
  assert.equal(record.status, 'void');
  assert.match(record.reason, /message 3 .*earlier/);
});
