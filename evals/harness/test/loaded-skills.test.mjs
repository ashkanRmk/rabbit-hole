// Which skills must be loaded for a run to count.
import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { mustLoad } from '../arms.mjs';
import { HARNESS, readJson } from '../lib.mjs';

test('only the skill the command starts must load, and every arm with skills has exactly one', () => {
  const required = Object.entries(readJson(path.join(HARNESS, 'arms.json')))
    .filter(([, arm]) => !arm.patch) // variants.test.mjs looks at those
    .map(([name, { invoke, skills }]) => [name, mustLoad({ invoke, skills: skills.map((dir) => ({ name: path.basename(dir) })) })]);
  assert.deepEqual(Object.fromEntries(required), {
    'no-skill': [], 'short-prompt': [], 'grill-me': ['grill-me'], 'idea-refine': ['idea-refine'], 'rabbit-hole-2fda413': ['rabbit-hole'], 'rabbit-hole-b4b96f6': ['rabbit-hole'], 'rabbit-hole-0356db0': ['rabbit-hole'], 'rabbit-hole-c8dfc1c': ['rabbit-hole'], 'rabbit-hole-fcf4855': ['rabbit-hole'], 'rabbit-hole': ['rabbit-hole'],
    'rabbit-hole-alone': ['rabbit-hole'], 'rabbit-hole-must-ask': ['rabbit-hole'],
  });
});
