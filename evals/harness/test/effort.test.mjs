// A comparison at one effort needs a record of the effort that was used, not of the one that was asked for.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sandbox } from './sandbox.mjs';

const one = { turns: 1 };

test('a run at a named effort says so, and keeps what the session itself states', (t) => {
  const { record } = sandbox(t).converse(one, [{}], { flags: ['--effort', 'medium'] });
  const [session] = record.assistant.sessions;
  assert.equal(record.status, 'executed');
  assert.deepEqual(session.flags.slice(session.flags.indexOf('--effort'), session.flags.indexOf('--effort') + 2), ['--effort', 'medium']);
  assert.deepEqual([record.assistant.requested_effort, session.effort], ['medium', 'medium']);
});

test('a session that thought with another effort makes the run void', (t) => {
  const { record } = sandbox(t).converse(one, [{}], { flags: ['--effort', 'medium'], env: { STANDIN_EFFORT: 'high' } });
  assert.equal(record.status, 'void');
  assert.match(record.reason, /asked for medium effort, and the session says high/);
});

test('without a named effort nothing is asked for, and what the session states is kept all the same', (t) => {
  const { record } = sandbox(t).converse(one, [{}], { env: { STANDIN_EFFORT: 'high' } });
  assert.ok(!record.assistant.flags.includes('--effort'));
  assert.deepEqual([record.assistant.requested_effort, record.assistant.sessions[0].effort], [null, 'high']);
});

test('Codex as the partner is held to a named effort too', (t) => {
  const box = sandbox(t);
  const codex = ['--host', 'codex', '--effort', 'medium'];
  assert.equal(box.converse(one, [{}], { flags: codex }).record.assistant.sessions[0].effort, 'medium');
  assert.match(box.converse(one, [{}], { flags: codex, env: { STANDIN_EFFORT: 'low' } }).record.reason, /asked for medium effort, and the session says low/);
});

test('a reply from another model than the one asked for makes the run void, whichever host fell back', (t) => {
  const box = sandbox(t);
  assert.match(box.converse(one, [{}], { env: { STANDIN_MODEL: 'some-smaller-model' } }).record.reason, /asked for claude-\S+, and the session says some-smaller-model/);
  assert.equal(box.converse(one, [{}], { flags: ['--host', 'codex'], env: { STANDIN_MODEL: 'some-smaller-model' } }).record.status, 'void');
});
