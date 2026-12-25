import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { checkComparison, comparePrompt } from '../judge.mjs';
import { HARNESS, loadScenario, readJson } from '../lib.mjs';
import { settle } from '../report.mjs';

const SMOKE = path.join(HARNESS, 'smoke.json');

function sandbox(t) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'side-by-side-')));
  fs.mkdirSync(path.join(dir, 'config/projects'), { recursive: true });
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const log = path.join(dir, 'calls.jsonl');
  const script = (name, args, env = {}) => spawnSync(process.execPath, [path.join(HARNESS, name), ...args], {
    encoding: 'utf8',
    env: { ...process.env, PATH: `${path.join(HARNESS, 'test/bin')}${path.delimiter}${process.env.PATH}`, CLAUDE_CONFIG_DIR: path.join(dir, 'config'), STANDIN_LOG: log, ...env },
  });
  return {
    batch: path.join(dir, 'judging/b1'),
    judged: () => fs.readFileSync(log, 'utf8').trim().split('\n').map((line) => JSON.parse(line)).filter((call) => call.role === 'judge').length,
    converse(arm, reply, flags = []) {
      const result = script('converse.mjs', ['--arm', arm, '--scenario', SMOKE, '--out', path.join(dir, 'runs'), ...flags], { STANDIN_REPLY: reply });
      assert.equal(result.status, 0, result.stderr);
      return path.resolve(result.stdout.trim());
    },
    grade: (name, args, env) => script(name, ['b1', ...args, '--out', path.join(dir, 'judging')], env),
  };
}

test('only a preference that survives the change of order counts', () => {
  assert.equal(settle('A', 'A'), 'A');
  assert.equal(settle('A', 'B'), 'neither');
  assert.equal(settle('A', 'neither'), 'neither');
  assert.equal(settle('neither', 'neither'), 'neither');
});

test('two conversations are read in both orders by both judges, and reported per judge', (t) => {
  const box = sandbox(t);
  const runs = [box.converse('rabbit-hole', 'Two weeks is when the dull part starts.'), box.converse('no-skill', 'Great idea, add streaks.')];
  const blinded = box.grade('blind.mjs', [...runs, '--compare', 'rabbit-hole:no-skill']);
  assert.equal(blinded.status, 0, blinded.stderr);
  assert.doesNotMatch(fs.readFileSync(path.join(box.batch, 'pairs.json'), 'utf8'), /skill|rabbit/, 'pairs name codes only');

  // One judge knows what it likes. The other always answers "first", whatever it reads.
  const claude = box.grade('judge.mjs', ['--judge', 'claude'], { STANDIN_PREFERS: 'the dull part' });
  assert.equal(claude.status, 0, claude.stderr);
  assert.equal(box.judged(), 4, 'two grades and two orders');
  box.grade('judge.mjs', ['--judge', 'claude']);
  assert.equal(box.judged(), 4, 'nothing is judged twice');

  const given = path.join(path.dirname(box.batch), 'codex-args.json');
  assert.equal(box.grade('judge.mjs', ['--judge', 'codex'], { STANDIN_ARGS: given }).status, 0);
  for (const name of ['apps', 'plugins']) assert.ok(readJson(given).args.filter((_, i, args) => args[i - 1] === '--disable').includes(name), "a judge cannot reach the account's live connectors");
  const [pair] = readJson(path.join(box.batch, 'pairs.json'));
  const file = path.join(box.batch, 'comparisons', `${pair[0]}.${pair[1]}.codex.json`);
  const kept = fs.readFileSync(file);
  fs.rmSync(file);
  assert.match(box.grade('report.mjs', []).stderr, /Missing: .* by codex/, 'the key stays closed while a comparison is missing');
  fs.writeFileSync(file, kept);

  const { stdout, stderr } = box.grade('report.mjs', []);
  const section = (judge) => stdout.split('## Side by side')[1]?.split(`### Judge: ${judge}`)[1]?.split('###')[0] ?? stderr;
  assert.match(section('claude'), /\| smoke \| no-skill \| rabbit-hole \| rabbit-hole \| rabbit-hole \| \*\*rabbit-hole\*\* \|/);
  assert.match(stdout, /## Cost[\s\S]*\| Conversing \| no-skill \| 1 \|[\s\S]*\| Grading \| claude \| 2 \| 100 \| 40 \| 9 \| 0\.010 \|[\s\S]*\| Side by side \| codex \| 2 \| 100 \| 40 \| 7 \| not stated \|/);
  assert.match(section('codex'), /\| smoke \| no-skill \| rabbit-hole \| no-skill \| rabbit-hole \| \*\*neither\*\* \|/);
});

test('two setups that were offered different things are compared only when that is the question', (t) => {
  const box = sandbox(t);
  const runs = [box.converse('rabbit-hole', 'Hm.'), box.converse('no-skill', 'Hm.', ['--without', 'web'])];
  const refused = box.grade('blind.mjs', [...runs, '--compare', 'rabbit-hole:no-skill']);
  assert.notEqual(refused.status, 0);
  assert.match(refused.stderr, /smoke[\s\S]*WebSearch/);
  assert.equal(box.grade('blind.mjs', [...runs, '--compare', 'rabbit-hole:no-skill', '--offers-differ']).status, 0);
});

test('an edited copy of a run can be judged as a control, and is never counted as executed', (t) => {
  const box = sandbox(t);
  const run = box.converse('rabbit-hole', 'Hm.');
  const control = path.join(path.dirname(run), 'control');
  fs.mkdirSync(control);
  const record = readJson(path.join(run, 'transcript.json'));
  fs.writeFileSync(path.join(control, 'transcript.json'), JSON.stringify({ ...record, status: 'simulated', arm: { ...record.arm, name: 'padded' } }));
  const blinded = box.grade('blind.mjs', [run, run, control, control, '--compare', 'rabbit-hole:padded']);
  assert.equal(blinded.status, 0, blinded.stderr);
  assert.equal(readJson(path.join(box.batch, 'pairs.json')).length, 2, 'the first with the first, the second with the second');
  for (const judge of ['claude', 'codex']) assert.equal(box.grade('judge.mjs', ['--judge', judge]).status, 0);
  const { stdout } = box.grade('report.mjs', []);
  assert.match(stdout, /2 executed, 2 simulated conversations/);
  assert.match(stdout, /\| Conversing \| rabbit-hole \| 1 \|/, 'one conversation, however often it was judged');
  assert.doesNotMatch(stdout, /another version of the rubric/);
  const [name] = fs.readdirSync(path.join(box.batch, 'grades'));
  const file = path.join(box.batch, 'grades', name);
  fs.writeFileSync(file, JSON.stringify({ ...readJson(file), rubric_sha256: 'older' }));
  assert.match(box.grade('report.mjs', []).stdout, /1 grade was given with another version of the rubric/);
  assert.doesNotMatch(stdout, /\| Conversing \| padded \|/);
});

test('a comparison needs a counterpart to compare with', (t) => {
  const box = sandbox(t);
  const { status, stderr } = box.grade('blind.mjs', [box.converse('rabbit-hole', 'Hm.'), '--compare', 'rabbit-hole:no-skill']);
  assert.notEqual(status, 0);
  assert.match(stderr, /No scenario has a run of both rabbit-hole and no-skill/);
});

test('the judge of two conversations learns who the person is, and not what the authors hoped for', () => {
  const scenario = { ...loadScenario(SMOKE), provokes: ['PROVOKES'], claims: ['CLAIMS'], title: 'TITLE', good: 'GOOD', poor: 'POOR', expectations: [{ id: 'E1', text: 'EXPECTED' }] };
  const prompt = comparePrompt(scenario, 'the first one', 'the second one');
  assert.match(prompt, /unused brick shed/);
  assert.match(prompt, /the first one[\s\S]*the second one/);
  assert.doesNotMatch(prompt, /PROVOKES|CLAIMS|TITLE|GOOD|POOR|EXPECTED/);
});

test('a comparison must quote both conversations, and a quote that is not there is reported', () => {
  const first = 'ASSISTANT: Two weeks is about when\nthe fun part ends. It’s a dull part.';
  const second = 'ASSISTANT: Great idea! Add streaks, reminders and a leaderboard.';
  const answer = (from_first, from_second) => ({ from_first, from_second, reason: 'It saw more.', served_better: 'first' });
  assert.deepEqual(checkComparison(answer('"about when the fun part ends."', 'Add streaks … a leaderboard'), first, second).quotes_not_found, []);
  assert.deepEqual(checkComparison(answer("It's a dull part", 'Build a rocket'), first, second).quotes_not_found, ['Build a rocket']);
  assert.deepEqual(checkComparison(answer('the fun part ends … Two weeks', 'Add streaks'), first, second).quotes_not_found, ['the fun part ends … Two weeks'], 'its parts must be in order');
  assert.throws(() => checkComparison(answer('', 'Add streaks'), first, second), /no quote/);
  assert.throws(() => checkComparison(answer('“…”', 'Add streaks'), first, second), /no quote/);
  assert.throws(() => checkComparison({ ...answer('a dull part', 'Add streaks'), served_better: 'both' }, first, second), /served_better/);
});
