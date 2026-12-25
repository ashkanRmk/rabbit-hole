// Nothing new is started once the account has reached a limit, or the share of it that may be used.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { atLimit, readJson } from '../lib.mjs';
import { sandbox } from './sandbox.mjs';

const stops = [[{ STANDIN_LIMIT: '1' }, [], /a usage limit was reached/], [{ STANDIN_QUOTA: '60' }, ['--quota', '60'], /60% of the five-hour allowance is used/]];

test('a limit is known by the words of either host', () => {
  for (const said of ["You've hit your usage limit. Try again at 3 pm.", "You've hit your session limit · resets 3pm", 'Claude AI usage limit reached|1766650000']) assert.ok(atLimit(said), said);
  for (const said of [null, 'no quote from one of the conversations', 'the message limit is 6']) assert.ok(!atLimit(said), said);
});

test('a judge stops, and the same command goes on from there', (t) => {
  const box = sandbox(t);
  const runs = ['rabbit-hole', 'no-skill'].map((arm) => box.converse({ turns: 1 }, [{}], { arm }).run);
  const out = ['--out', path.join(box.dir, 'judging')];
  assert.equal(box.script('blind.mjs', ['b1', ...runs, ...out]).status, 0);
  const judge = (env, flags = []) => box.script('judge.mjs', ['b1', '--judge', 'codex', '--jobs', '1', ...flags, ...out], env);
  const grades = () => fs.readdirSync(path.join(box.dir, 'judging/b1/grades')).length;
  for (const [i, [env, flags, why]] of stops.entries()) {
    const { status, stderr } = judge(env, flags);
    assert.equal(status, 1);
    assert.match(stderr, why);
    assert.deepEqual([grades(), stderr.match(/judged by codex/g).length], [i, 1], 'one was tried and no second');
  }
  assert.equal(judge({ STANDIN_QUOTA: '59' }, ['--quota', '60']).status, 0);
  assert.equal(grades(), 2);
});

test('an activation test stops and keeps what it has', (t) => {
  const box = sandbox(t);
  const [steps, out] = ['steps.json', 'out.json'].map((name) => path.join(box.dir, name));
  fs.writeFileSync(steps, '[]');
  const start = (env, flags) => box.script('activation.mjs', ['--host', 'codex', '--cases', 'q01,q02', '--runs', '2', '--jobs', '1', '--out', out, ...flags], { STANDIN_STEPS: steps, ...env });
  for (const [env, flags, why] of stops) {
    const { status, stderr } = start(env, flags);
    assert.equal(status, 1);
    assert.match(stderr, why);
    assert.match(stderr, /3 sessions were not started/);
    assert.equal(readJson(out).runs.length, 1);
  }
  assert.equal(start({}, []).status, 0);
  assert.equal(readJson(out).runs.length, 4);
});
