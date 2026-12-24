// What the checks need to know about notes that are kept without being asked for.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { summary } from '../activation.mjs';
import { readJson } from '../lib.mjs';
import { fine, sandbox, say } from './sandbox.mjs';

test('retention: a line that is bold from end to end is a heading, so a rejection cannot slip out from under one', (t) => {
  const box = sandbox(t);
  const shape = { turns: 2, beats: { 2: say('Hm.') } };
  const steps = [{ write: { 'IDEA.md': '**Open**\n- The yard.\n\n**Rejected:**\n- The shed.\n' } }, { write: { 'IDEA.md': '**Open**\n- The yard.\n- The shed.\n' } }];
  const answer = (now) => fine({ retention: { L1: { now: 'nothing to keep', quote: null, reason: '' }, L2: { now, quote: null, reason: '' } } });
  const { file, verdict } = box.gates(shape, steps, answer('gone'));
  assert.equal(verdict('retention'), 'fail');
  assert.match(JSON.stringify(file.gates.retention), /The shed/);
  assert.equal(box.gates(shape, [steps[0], { write: { 'IDEA.md': `${steps[0].write['IDEA.md']}\nMore.\n` } }], fine()).verdict('retention'), 'pass');
});

test('activation: what a session leaves in the folder is recorded, for a skill that starts and one that does not', (t) => {
  const box = sandbox(t);
  const out = path.join(box.dir, 'activation.json');
  const left = (steps) => {
    fs.rmSync(path.join(box.dir, 'calls.jsonl'), { force: true });
    const file = path.join(box.dir, 'steps.json');
    fs.writeFileSync(file, JSON.stringify(steps));
    const result = box.script('activation.mjs', ['--host', 'claude', '--cases', 'q01', '--runs', '1', '--out', out], { STANDIN_STEPS: file });
    assert.equal(result.status, 0, result.stderr);
    return { ...result, run: readJson(out).runs[0] };
  };
  const quiet = left([{ text: 'Fixed.', write: { 'src/ideas.js': 'fixed' } }]);
  assert.deepEqual([quiet.run.changed, quiet.run.notes, quiet.run.commits], [['src/ideas.js'], [], 0]);
  assert.match(quiet.stdout, /Left notes behind: none\. Committed something: none\./);
  const noted = left([{ text: 'Fixed.', write: { 'IDEA.md': 'A bug.' } }]);
  assert.deepEqual(noted.run.notes, [{ path: 'IDEA.md', content: 'A bug.' }]);
  assert.match(noted.stdout, /Left notes behind: q01 in 1/);
});

test('activation: records from before the folder was looked at can still be summed up', () => {
  assert.match(summary([{ id: 'q1', expect: 'quiet', fired: false }], [{ id: 'q1', expect: 'quiet', prompt: 'x' }]), /Left notes behind: none/);
});
