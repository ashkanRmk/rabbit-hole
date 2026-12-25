import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inParallel } from '../lib.mjs';
import { sandbox } from './sandbox.mjs';

// Which items were worked on, and how many at the same time at most.
async function watch(items, jobs) {
  const done = [];
  let now = 0;
  let most = 0;
  await inParallel(items, jobs, async (item, i) => {
    most = Math.max(most, ++now);
    await new Promise((resolve) => { setTimeout(resolve, 5); });
    done[i] = item;
    now--;
  });
  return { done, most };
}

test('every item is worked on once, and no more at a time than asked for', async () => {
  assert.deepEqual(await watch(['a', 'b', 'c', 'd', 'e'], '2'), { done: ['a', 'b', 'c', 'd', 'e'], most: 2 });
  assert.deepEqual(await watch(['a', 'b'], '8'), { done: ['a', 'b'], most: 2 });
  assert.deepEqual(await watch([], '4'), { done: [], most: 0 });
});

test('a number of jobs that makes no sense means one at a time, not none', async () => {
  for (const jobs of ['x', '', '0', '-3', undefined]) assert.deepEqual(await watch(['a', 'b', 'c'], jobs), { done: ['a', 'b', 'c'], most: 1 }, `--jobs ${jobs}`);
});

test('the activation test runs its sessions with --jobs x too', (t) => {
  const box = sandbox(t);
  const { stdout, stderr } = box.script('activation.mjs', ['--host', 'claude', '--cases', 'f01', '--runs', '2', '--jobs', 'x']);
  assert.equal(box.calls('assistant').length, 2, stderr);
  assert.match(stdout, /\| f01 \| fire \| 0 of 2 \|/);
});
