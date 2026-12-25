import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { HARNESS, readJson } from '../lib.mjs';

// Two conversations of one scenario, blinded as batch b1 and paired.
function batch(t) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'one-family-')));
  fs.mkdirSync(path.join(dir, 'config/projects'), { recursive: true });
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const log = path.join(dir, 'calls.jsonl');
  const script = (name, ...args) => spawnSync(process.execPath, [path.join(HARNESS, name), ...args], {
    encoding: 'utf8',
    env: { ...process.env, PATH: `${path.join(HARNESS, 'test/bin')}${path.delimiter}${process.env.PATH}`, CLAUDE_CONFIG_DIR: path.join(dir, 'config'), CODEX_HOME: path.join(dir, 'codex'), STANDIN_LOG: log },
  });
  const out = ['--out', path.join(dir, 'judging')];
  const runs = ['rabbit-hole', 'no-skill'].map((arm) => {
    const { status, stdout, stderr } = script('converse.mjs', '--arm', arm, '--scenario', path.join(HARNESS, 'smoke.json'), '--out', path.join(dir, 'runs'));
    assert.equal(status, 0, stderr);
    return path.resolve(stdout.trim());
  });
  const blinded = script('blind.mjs', 'b1', ...runs, '--compare', 'rabbit-hole:no-skill', ...out);
  assert.equal(blinded.status, 0, blinded.stderr);
  return {
    judge: (...args) => script('judge.mjs', 'b1', '--judge', ...args, ...out),
    report: (judges) => script('report.mjs', 'b1', '--judges', judges, ...out),
    calls: () => fs.readFileSync(log, 'utf8').trim().split('\n').length,
    judgements: () => Object.fromEntries(['grades', 'comparisons'].flatMap((folder) => fs.readdirSync(path.join(dir, 'judging/b1', folder))
      .map((name) => [name, fs.readFileSync(path.join(dir, 'judging/b1', folder, name), 'utf8')]))),
  };
}

const tables = (text) => text.split('\n\n').filter((block) => block.startsWith('| ')).length;
const notes = (text) => text.match(/^Judged by one model family only/gm)?.length ?? 0;

test('two Claude models judge a batch apart, and Codex can join later without anything being judged again', (t) => {
  const box = batch(t);
  for (const name of ['claude', 'claude-sonnet']) {
    const { status, stderr } = box.judge(name);
    assert.equal(status, 0, stderr);
  }
  const before = box.judgements();
  assert.equal(Object.keys(before).length, 8, 'two grades and two orders, for each judge');
  for (const [name, text] of Object.entries(before)) {
    const { judge, models } = JSON.parse(text);
    assert.deepEqual([judge, models], name.endsWith('.claude-sonnet.json') ? ['claude-sonnet', ['claude-sonnet-5-6']] : ['claude', ['claude-opus-5-6']]);
  }

  const { stdout: claudes, stderr } = box.report('claude,claude-sonnet');
  assert.match(claudes, /Judges: claude \(claude-opus-5-6; [^)]*\)+; claude-sonnet \(claude-sonnet-5-6; /, stderr);
  assert.match(claudes, /### Judge: claude\n[\s\S]*### Judge: claude-sonnet\n/);
  assert.match(claudes, /\*\*All judges here are from one model family, claude\./);
  // The table of costs holds nothing a judge decided.
  assert.equal(notes(claudes), tables(claudes) - 1, 'the note stands under every table of judgements');

  const calls = box.calls();
  assert.equal(box.judge('codex').status, 0);
  assert.equal(box.calls(), calls, 'no conversation and no Claude judgement is repeated');
  const after = box.judgements();
  for (const [name, text] of Object.entries(before)) assert.equal(after[name], text);

  const both = box.report('claude,codex').stdout;
  assert.match(both, /### Judge: codex/);
  assert.doesNotMatch(both, /Judge: claude-sonnet|one model family/);
  const all = box.report('claude,claude-sonnet,codex').stdout;
  for (const name of ['claude', 'claude-sonnet', 'codex']) assert.ok(all.includes(`### Judge: ${name}\n`), name);
  assert.doesNotMatch(all, /one model family/);
});

test('a judge cannot agree with itself', (t) => {
  const box = batch(t);
  assert.equal(box.judge('claude').status, 0);
  const twice = box.report('claude,claude');
  assert.notEqual(twice.status, 0);
  assert.match(twice.stderr, /claude is named twice/);
  assert.equal(box.judge('claude-other', '--model', 'claude-opus-5-6').status, 0);
  assert.match(box.report('claude,claude-other').stderr, /claude and claude-other are both claude-opus-5-6/);
});

test('another model can judge under a name of its own, and never under the name of a judge that used a different one', (t) => {
  const box = batch(t);
  assert.match(box.judge('claude-other').stderr, /claude-other has no default model/);
  assert.equal(box.judge('claude-other', '--model', 'claude-fable-5-2').status, 0);
  const mixed = box.judge('claude-other', '--model', 'claude-opus-5-6');
  assert.notEqual(mixed.status, 0);
  assert.match(mixed.stderr, /claude-other already judged here with claude-fable-5-2/);
  assert.match(box.judge('gemini').stderr, /^usage/);
});
