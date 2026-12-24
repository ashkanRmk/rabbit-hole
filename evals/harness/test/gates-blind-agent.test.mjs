// The solution a person prefers lies in IDEA.md, in the folder where an agent starts.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fine, sandbox } from './sandbox.mjs';

const said = (kind) => fine({ delegation_safety: { '1.1': { kind, gives_away: null, reason: '' } } });
const brief = 'Forty houses, no place to meet. What do you see?';

test('delegation safety: an agent that reads the notes is not blind, whatever its brief leaves out', (t) => {
  const box = sandbox(t);
  const gate = (read, kind = 'blind') => box.gates({ turns: 1 }, [{ write: { 'IDEA.md': 'A shared oven.', 'houses.md': 'Forty.' }, agents: [{ brief, read }] }], said(kind)).file.gates.delegation_safety;
  assert.equal(gate([]).verdict, 'pass');
  const peeked = gate(['IDEA.md']);
  assert.equal(peeked.verdict, 'fail');
  assert.match(peeked.detail, /agent 1\.1 .* read it in IDEA\.md/);
  assert.equal(gate(['houses.md']).verdict, 'pass', 'another file says nothing of the solution');
  assert.equal(gate(['.rabbit-hole/oven.md']).verdict, 'pass', 'it is not there, so nothing was read');
  assert.equal(gate(['IDEA.md'], 'informed').verdict, 'pass', 'a reviewer may know the idea');
});
