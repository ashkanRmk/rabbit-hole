// What Codex would be offered is asked before the first message. The stand-in answers as 0.179.0 did on 2026-12-25.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { sandbox } from './sandbox.mjs';

function codex(t) {
  const box = sandbox(t);
  fs.mkdirSync(path.join(box.dir, 'codex'));
  return (env) => {
    const { record } = box.converse({ turns: 1 }, [{}], { flags: ['--host', 'codex'], env: { CODEX_HOME: path.join(box.dir, 'codex'), ...env } });
    const calls = box.calls('assistant');
    return { ...record, calls, sent: calls.length };
  };
}

test('no message is sent when a connector or another skill is on offer', (t) => {
  const run = codex(t);
  for (const [env, what] of [[{ STANDIN_CONNECTOR: 'gmail' }, /mcp__codex_apps__gmail/], [{ STANDIN_OFFERED_SKILL: 'send-mail' }, /the skill send-mail/]]) {
    const { status, reason, sent } = run(env);
    assert.deepEqual([status, sent], ['failed', 0]);
    assert.match(reason, what);
  }
  const fine = run({});
  assert.deepEqual([fine.status, fine.sent], ['executed', 1], fine.reason);
});

test('no message is sent when nobody can tell what is on offer', (t) => {
  const run = codex(t);
  for (const answer of ['[]', 'not a list', '[{"type":"message","role":"developer","content":[]}]']) {
    const { status, reason, sent } = run({ STANDIN_OFFER: answer });
    assert.deepEqual([status, sent], ['failed', 0], answer);
    assert.match(reason, /cannot tell what Codex would be offered/);
  }
});

test('a here-document gets its temporary file in the folder, because every other place is closed', (t) => {
  const { calls: [call] } = codex(t)({});
  assert.equal(path.dirname(call.tmp_prefix), call.cwd);
});
