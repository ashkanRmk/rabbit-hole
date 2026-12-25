// A variant of the ablation is a commit and a patch.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { loadArm } from '../arms.mjs';
import { HARNESS, REPO, read, readJson } from '../lib.mjs';

const variants = Object.entries(readJson(path.join(HARNESS, 'arms.json'))).filter(([, arm]) => arm.patch);

test('every variant is the text of its commit with its own patch, and starts like the skill', async () => {
  const seen = new Set();
  for (const [name, arm] of variants) {
    const { invoke, skills: [skill] } = await loadArm(name);
    assert.equal(invoke, '/rabbit-hole ', name);
    assert.equal(skill.name, 'rabbit-hole', name);
    const text = read(path.join(skill.source, 'SKILL.md'));
    const added = read(path.join(REPO, arm.patch)).split('\n').filter((line) => /^\+(?!\+\+)/.test(line)).map((line) => line.slice(1));
    for (const line of added) assert.ok(text.includes(line), `${name}: ${line}`);
    assert.ok(!seen.has(skill.sha256), `${name} is the same as another variant`);
    seen.add(skill.sha256);
  }
});

test('every patch belongs to a variant', () => {
  const files = fs.readdirSync(path.join(REPO, 'evals/ablation')).map((name) => `evals/ablation/${name}`);
  assert.deepEqual(files.sort(), variants.map(([, arm]) => arm.patch).sort());
});
