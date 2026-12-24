// A batch that asks one question side by side pays for no grades.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { HARNESS } from '../lib.mjs';

test('with --pairs-only a judge reads both orders and grades nothing', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pairs-only-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const out = ['--out', path.join(dir, 'judging')];
  const script = (name, ...args) => {
    const { status, stdout, stderr } = spawnSync(process.execPath, [path.join(HARNESS, name), ...args], {
      encoding: 'utf8',
      env: { ...process.env, PATH: `${path.join(HARNESS, 'test/bin')}${path.delimiter}${process.env.PATH}`, CLAUDE_CONFIG_DIR: path.join(dir, 'config'), STANDIN_LOG: path.join(dir, 'log') },
    });
    assert.equal(status, 0, stderr);
    return stdout.trim();
  };
  const runs = ['rabbit-hole', 'no-skill'].map((arm) =>
    path.resolve(script('converse.mjs', '--arm', arm, '--scenario', path.join(HARNESS, 'smoke.json'), '--out', path.join(dir, 'runs'))));
  script('blind.mjs', 'b1', ...runs, '--compare', 'rabbit-hole:no-skill', ...out);
  script('judge.mjs', 'b1', '--judge', 'claude', '--pairs-only', ...out);
  const made = (folder) => fs.readdirSync(path.join(dir, 'judging/b1', folder)).length;
  assert.deepEqual([made('grades'), made('comparisons')], [0, 2]);
});
