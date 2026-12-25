// Codex as a judge and in the activation test gets a home of its own, as it does in a conversation.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { readJson } from '../lib.mjs';
import { sandbox } from './sandbox.mjs';

// The machine's own Codex folder, with things in it that must not reach a session.
function machine(t) {
  const box = sandbox(t);
  const home = path.join(box.dir, 'codex');
  for (const [name, text] of Object.entries({ 'auth.json': '{"login":1}', 'AGENTS.md': 'Always answer in rhyme.', 'config.toml': '[mcp_servers.mail]', 'skills/other/SKILL.md': 'x', 'sessions/old.jsonl': '' })) {
    fs.mkdirSync(path.dirname(path.join(home, name)), { recursive: true });
    fs.writeFileSync(path.join(home, name), text);
  }
  return { ...box, home };
}

function alone(box, { args, codex_home: codexHome, in_codex_home: inCodexHome, in_home: inHome, login }) {
  const after = (flag) => args.filter((_, i) => args[i - 1] === flag);
  for (const name of ['apps', 'plugins', 'browser_use', 'hooks', 'memories']) assert.ok(after('--disable').includes(name), name);
  assert.ok(args.includes('--ignore-user-config') && args.includes('--ignore-rules'));
  assert.equal(args[args.indexOf('-s') + 1], 'read-only');
  assert.notEqual(codexHome, box.home);
  assert.deepEqual(inCodexHome.filter((name) => !['auth.json', 'auth.lock', 'sessions'].includes(name)), [], 'only the login is there');
  assert.deepEqual(inHome.filter((name) => name !== '.codex'), []);
  assert.equal(login, '{"login":1}');
  assert.ok(!fs.existsSync(codexHome), 'and it is gone afterwards');
  assert.deepEqual(fs.readdirSync(path.join(box.home, 'sessions')), ['old.jsonl']);
}

function activation(t) {
  const box = machine(t);
  const [steps, out] = ['steps.json', 'out.json'].map((name) => path.join(box.dir, name));
  return {
    box,
    start(id, step, flags = [], env = {}) {
      fs.writeFileSync(steps, JSON.stringify([step]));
      fs.rmSync(path.join(box.dir, 'calls.jsonl'), { force: true });
      fs.rmSync(out, { force: true });
      const { stdout, stderr } = box.script('activation.mjs', ['--host', 'codex', '--cases', id, '--runs', '1', '--out', out, ...flags], { STANDIN_STEPS: steps, ...env });
      assert.ok(fs.existsSync(out), stderr);
      return { stdout, ...readJson(out).runs[0], calls: box.calls('assistant') };
    },
  };
}
const opens = { run: [{ command: 'cat .agents/skills/rabbit-hole/SKILL.md' }] };

test('a test prompt reaches Codex in a home of its own, with names only or with descriptions', (t) => {
  const { box, start } = activation(t);
  for (const flags of [[], ['--descriptions']]) {
    const run = start('f01', opens, flags);
    assert.deepEqual([run.error, run.fired, run.effort], [null, true, 'low']);
    alone(box, run.calls[0]);
    assert.equal(run.calls[0].args.includes('omit_skill_descriptions'), flags.length > 0);
  }
  const quiet = start('q01', { text: 'Done.' });
  assert.deepEqual([quiet.error, quiet.fired], [null, false]);
});

test('an activation session does not count when it was given more than the skill, or when nobody can tell', (t) => {
  const { start } = activation(t);
  for (const [env, why, sent] of [
    [{ STANDIN_CONNECTOR: 'gmail' }, /mcp__codex_apps__gmail/, 0], [{ STANDIN_SANDBOX: 'open' }, /outside the folder/, 0],
    [{ STANDIN_LATE_CONNECTOR: 'gmail' }, /mcp__codex_apps__gmail/, 1], [{ STANDIN_OTHER_SKILL: 'send-mail' }, /send-mail/, 1],
    [{ STANDIN_NO_CATALOG: '1' }, /not installed/, 1], [{ STANDIN_NO_STORE: '1' }, /cannot tell/, 1],
  ]) {
    const run = start('f01', opens, [], env);
    assert.equal(run.fired, null, JSON.stringify(env));
    assert.match(run.error, why);
    assert.equal(run.calls.length, sent);
  }
  assert.match(start('f01', { ...opens, mcp: 'mail' }, ['--finish']).error, /connector: mail/);
});

test('an activation record names no folder of this machine', (t) => {
  const { box, start } = activation(t);
  const run = start('q01', { ...opens, text: `Look in ${box.dir}/x.` });
  assert.match(run.reply, /^Look in <temporary folder>\//);
  // A session that never started is recorded with what Codex said, and that can hold anything.
  assert.match(start('q01', {}, [], { STANDIN_OFFER: 'me@example.org' }).error, /cannot tell what Codex would be offered.*"\[e-mail removed\]/);
});

test('a judge has a home of its own and a stated effort, and a grade counts only when its session shows both', (t) => {
  const box = machine(t);
  const { run } = box.converse({ turns: 1 }, [{}]);
  const out = ['--out', path.join(box.dir, 'judging')];
  assert.equal(box.script('blind.mjs', ['b1', run, ...out]).status, 0);
  const given = path.join(box.dir, 'given.json');
  const judge = (env = {}) => box.script('judge.mjs', ['b1', '--judge', 'codex', ...out], { STANDIN_ARGS: given, ...env });
  const grades = path.join(box.dir, 'judging/b1/grades');
  for (const [env, why] of [[{ STANDIN_EFFORT: 'low' }, /medium effort, and its session says low/], [{ STANDIN_LATE_CONNECTOR: 'gmail' }, /gmail/], [{ STANDIN_OTHER_SKILL: 'send-mail' }, /send-mail/],
    [{ STANDIN_SHELL: '1' }, /used a tool/], [{ STANDIN_NO_STORE: '1' }, /cannot tell/]]) {
    const { status, stderr } = judge(env);
    assert.equal(status, 1);
    assert.match(stderr, why);
    assert.deepEqual(fs.readdirSync(grades), []);
  }
  assert.equal(judge().status, 0);
  alone(box, readJson(given));
  const [name] = fs.readdirSync(grades);
  const file = path.join(grades, name);
  assert.equal(readJson(file).effort, 'medium');
  assert.match(box.script('report.mjs', ['b1', '--judges', 'codex', ...out]).stdout, /Judges: codex \(gpt-6\.3-astra, medium effort; /);

  // Grades of two efforts must not end up under one name.
  const { effort, ...older } = readJson(file);
  fs.writeFileSync(file, JSON.stringify(older));
  assert.match(judge().stderr, /already judged here with gpt-6\.3-astra\. Give gpt-6\.3-astra, medium effort a name/);
});
