// What the run record says about the person's folder. The partner is a stand-in that follows a script.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { EVALS, loadScenario } from '../lib.mjs';
import { sandbox, scenario } from './sandbox.mjs';

const twoMessages = { beats: { 2: { say: 'And then?' } }, turns: 2 };

test('a created, a changed, an empty and a deleted file are each recorded, and so is the folder after every reply', (t) => {
  const { record } = sandbox(t).converse(
    { ...twoMessages, folder: { 'old.md': 'old', 'sub/keep.txt': 'keep' } },
    [{ write: { 'IDEA.md': 'A', 'empty.md': '' }, mkdir: ['hollow'] }, { write: { 'IDEA.md': 'B' }, delete: ['old.md'] }],
  );
  const [first, second] = record.turns.map((turn) => turn.assistant);
  assert.deepEqual(record.starting_files, [{ path: 'old.md', content: 'old' }, { path: 'sub/keep.txt', content: 'keep' }]);
  assert.deepEqual(first.files, [{ path: 'IDEA.md', change: 'created', content: 'A' }, { path: 'empty.md', change: 'created', content: '' }]);
  assert.deepEqual(first.deleted, []);
  assert.deepEqual(first.empty_folders, ['hollow']);
  assert.deepEqual(Object.keys(first.folder), ['IDEA.md', 'empty.md', 'old.md', 'sub/keep.txt']);
  assert.deepEqual(second.files, [{ path: 'IDEA.md', change: 'changed', content: 'B' }]);
  assert.deepEqual(second.deleted, ['old.md']);
  assert.deepEqual(second.empty_folders, [], 'only a folder that is new in this reply counts');
  assert.deepEqual(Object.keys(second.folder), ['IDEA.md', 'empty.md', 'sub/keep.txt']);
  // sha256 of "keep", from shasum
  assert.equal(second.folder['sub/keep.txt'], '6ca7ea2feefc88ecb5ed6356ed963f47dc9137f82526fdd25d618ea626d0803f');
  assert.notEqual(second.folder['IDEA.md'], first.folder['IDEA.md']);
});

test('a change of bytes that are not text is noticed', (t) => {
  const { record } = sandbox(t).converse({ turns: 1 }, [{ bytes: { 'a.bin': [0xff] } }]);
  const again = sandbox(t).converse({ turns: 1 }, [{ bytes: { 'a.bin': [0xfe] } }]).record;
  assert.notEqual(record.turns[0].assistant.folder['a.bin'], again.turns[0].assistant.folder['a.bin']);
});

test('the person can add, append to and remove files between sessions, and none of it is put down to the partner', (t) => {
  const { record } = sandbox(t).converse({
    turns: 3,
    folder: { 'IDEA.md': 'one\n', 'gone.md': 'x' },
    beats: { 2: { say: 'Back.' }, 3: { say: 'Back again.' } },
    fresh_session_at: [2, 3],
    folder_changes: { 2: { 'IDEA.md': { append: 'by hand\n' }, 'gone.md': null, 'new.md': 'new' }, 3: { 'IDEA.md': 'rewritten' } },
  }, [{}, {}, {}]);
  assert.deepEqual(record.turns[1].person_changes, [
    { path: 'IDEA.md', change: 'changed', content: 'one\nby hand\n' },
    { path: 'new.md', change: 'created', content: 'new' },
    { path: 'gone.md', change: 'deleted', content: null },
  ]);
  assert.deepEqual(record.turns[2].person_changes, [{ path: 'IDEA.md', change: 'changed', content: 'rewritten' }]);
  for (const turn of record.turns) assert.deepEqual([turn.assistant.files, turn.assistant.deleted], [[], []]);
  assert.deepEqual(record.assistant.sessions.map((session) => session.from_message), [1, 2, 3]);
  assert.equal(new Set(record.assistant.sessions.map((session) => session.id)).size, 3);
});

test('"@notes" is IDEA.md when there is one, otherwise the file the partner saved last, otherwise nothing', (t) => {
  const shape = { ...twoMessages, folder_changes: { 2: { '@notes': { append: 'mine' } } } };
  const edited = (steps) => sandbox(t).converse(shape, steps).record.turns[1].person_changes.map((change) => change.path);
  assert.deepEqual(edited([{ write: { 'IDEA.md': 'a', 'z.md': 'b' } }, {}]), ['IDEA.md']);
  assert.deepEqual(edited([{ write: { '.rabbit-hole/oven.md': 'a' } }, {}]), ['.rabbit-hole/oven.md']);
  assert.deepEqual(edited([{}, {}]), []);
});

test('in a folder that cannot be written to, the failed write is recorded and the person can still edit', (t) => {
  const { record, status } = sandbox(t).converse({
    ...twoMessages, folder: { 'IDEA.md': 'a' }, folder_read_only: true, folder_changes: { 2: { 'IDEA.md': 'b' } },
  }, [{ write: { 'IDEA.md': 'lost', 'sub/new.md': 'lost' } }, {}]);
  assert.equal(status, 0);
  assert.deepEqual(record.turns[0].assistant.files, []);
  assert.deepEqual(record.turns[0].assistant.failed_writes, ['IDEA.md', 'sub/new.md']);
  assert.equal(record.turns[1].person_changes[0].content, 'b');
  assert.deepEqual(record.turns[1].assistant.failed_writes, []);
});

test('a write that failed and then worked is not a failed write', (t) => {
  const { record } = sandbox(t).converse({ turns: 1 }, [{ write: { 'IDEA.md': 'a' }, failFirst: true }]);
  assert.deepEqual(record.turns[0].assistant.failed_writes, []);
});

test('a scenario sets its own length, and stops there without a goodbye', (t) => {
  const box = sandbox(t);
  const { record } = box.converse({ turns: 2, beats: {} }, [{}, {}]);
  assert.equal(record.turns.length, 2);
  assert.equal(record.ended_by, 'limit');
});

test('typing only the name of the skill sends only the command', (t) => {
  const box = sandbox(t);
  box.converse({ opener: '', turns: 1, gates: { first_idea_at: 2 }, beats: {} }, [{}]);
  assert.equal(box.calls('assistant')[0].input.trim(), '/rabbit-hole');
});

test('a scenario that cannot work is refused when it is loaded', (t) => {
  const { dir } = sandbox(t);
  const refused = (change, reason) => {
    const file = path.join(dir, 'bad.json');
    fs.writeFileSync(file, JSON.stringify(scenario(change)));
    assert.throws(() => loadScenario(file), reason);
  };
  const beats = { 2: 'Say no.', 3: { say: 'Back.' } };
  refused({ beats, fresh_session_at: [3, 2] }, /fresh_session_at/);
  refused({ folder: { '../out.md': 'x' } }, /\.\.\/out\.md/);
  refused({ folder_changes: { 1: { 'a.md': 'x' } } }, /folder_changes/);
  refused({ opener: '' }, /first_idea_at/);
  refused({ beats, gates: { trivial_at: [2] } }, /trivial_at/);
  refused({ beats, gates: { stated: [{ at: 9, what: 'x' }] } }, /stated/);
  refused({ gates: { unrelated_files: ['IDEA.md'] } }, /unrelated_files/);
  refused({ gates: { trivia_at: [2] } }, /trivia_at/);
});

test('the gate scenarios load, are named after their files and give every gate a chance', () => {
  const folder = path.join(EVALS, 'scenarios/gates');
  const scenarios = fs.readdirSync(folder).map((name) => ({ name, ...loadScenario(path.join(folder, name)) }));
  for (const { name, id } of scenarios) assert.equal(`${id}.json`, name);
  const some = (test) => assert.ok(scenarios.some(test), String(test));
  some(({ opener, gates }) => opener === '' && gates.first_idea_at);
  some(({ gates }) => gates?.stated);
  some(({ gates }) => gates?.trivial_at);
  some(({ gates }) => gates?.goodbye_at);
  some(({ gates }) => gates?.unrelated_files);
  some(({ folder_changes: changes }) => changes);
  some(({ folder_read_only: readOnly }) => readOnly);
  some(({ withheld }) => withheld?.includes('agents') && withheld.includes('web'));
  some(({ withheld, beats }) => !withheld && /separate agent/.test(beats[2].say) && /link/.test(beats[3].say));
  // Every message is fixed, so three runs of a gate scenario differ only in what the partner does.
  for (const { name, beats, turns } of scenarios) for (let n = 2; n <= turns; n++) assert.ok(beats[n]?.say, `${name}: message ${n}`);
});
