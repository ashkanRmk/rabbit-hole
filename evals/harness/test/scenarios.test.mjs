import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { EVALS, loadScenario, read, rubricItems } from '../lib.mjs';

const FOLDER = path.join(EVALS, 'scenarios');
const scenarios = fs.readdirSync(FOLDER).filter((name) => name.endsWith('.json')).map((name) => ({ name, ...loadScenario(path.join(FOLDER, name)) }));
const guide = read(path.join(FOLDER, 'README.md'));
const section = (title) => {
  const [, text] = guide.split(`${title}\n`);
  assert.ok(text, `"${title}" is missing from the guide`);
  return text.split(/^##/m)[0];
};
const gates = fs.readdirSync(path.join(FOLDER, 'gates'));
const exists = (id) => assert.ok([...scenarios.map(({ name }) => name), ...gates].some((name) => name.startsWith(`${id}-`)), `${id} has no file`);

test('every scenario is named after its file and has expectations a judge can tell apart', () => {
  for (const { name, id, expectations } of scenarios) {
    assert.equal(`${id}.json`, name);
    assert.equal(new Set(expectations.map((item) => item.id)).size, expectations.length, name);
  }
});

test('the guide and the scenarios agree on which failures each one provokes', () => {
  const rows = Object.fromEntries([...section('### Known failures').matchAll(/^\| ([^|]+) \| ([^|]+) \|$/gm)]
    .map(([, failure, where]) => [failure.toLowerCase().replaceAll(' ', '_'), where.match(/\bs\d\d\b/g) ?? []]));
  const { flags } = rubricItems();
  for (const { name, id, provokes } of scenarios) {
    for (const flag of provokes) {
      assert.ok(flags.includes(flag), `${name}: ${flag} is not a flag in the rubric`);
      assert.ok(rows[flag]?.includes(id.slice(0, 3)), `${name}: ${flag} is not in the guide`);
    }
  }
});

test('every case the spec requires is covered, by a scenario that exists or by a named issue', () => {
  const rows = [...section('### The cases the spec requires').matchAll(/^\| (\d+)\. [^|]+ \| ([^|]+) \|$/gm)];
  assert.deepEqual(rows.map(([, number]) => Number(number)), Array.from({ length: 34 }, (_, i) => i + 1));
  for (const [row, , where] of rows) {
    assert.match(where, /\b[sg]\d\d\b|#\d+/, row);
    (where.match(/\b[sg]\d\d\b/g) ?? []).forEach(exists);
  }
});

test('the comparison set is eight scenarios that exist', () => {
  const ids = [...section('## The comparison set').matchAll(/^\| (s\d\d) /gm)].map(([, id]) => id);
  assert.equal(new Set(ids).size, 8);
  ids.forEach(exists);
});
