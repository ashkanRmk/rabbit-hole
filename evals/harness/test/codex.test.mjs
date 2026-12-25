// Codex as the partner. Everything here runs against the stand-in, so it shows what the harness does with Codex as two real
// sessions showed it (0.179.0, 2026-12-25), and as its documentation and source describe the rest.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { conversingCost } from '../cost.mjs';
import { DEFAULTS } from '../lib.mjs';
import { sandbox } from './sandbox.mjs';

// The machine's own Codex folder, with things in it that must not reach a session.
function machine(t) {
  const box = sandbox(t);
  const home = path.join(box.dir, 'codex');
  for (const [name, text] of Object.entries({
    'auth.json': '{"login":1}', 'AGENTS.md': 'Always answer in rhyme.', 'config.toml': '[mcp_servers.mail]', 'memories/m.md': 'x', 'skills/other/SKILL.md': 'x', 'sessions/old.jsonl': '',
  })) {
    fs.mkdirSync(path.dirname(path.join(home, name)), { recursive: true });
    fs.writeFileSync(path.join(home, name), text);
  }
  const play = (hosts) => (change, steps, { flags = [], env = {}, ...more } = {}) => box.converse(change, steps, { flags: ['--host', hosts, ...flags], env: { CODEX_HOME: home, ...env }, ...more });
  return { ...box, home, codex: play('codex'), both: play };
}
const one = { turns: 1 };
const comesBack = { beats: { 2: { say: "I'm back, let's carry on." } }, fresh_session_at: 2, turns: 2 };

test('Codex plays the partner, and the record has the same fields as for Claude Code', (t) => {
  const box = machine(t);
  const steps = [{ text: 'An oven needs a keeper.', write: { 'IDEA.md': 'Oven.' } }, { text: 'Who?' }];
  const change = { beats: { 2: { say: 'And then?' } }, turns: 2 };
  const { record } = box.codex(change, steps);
  assert.equal(record.status, 'executed', record.reason);
  const [first] = record.turns;
  assert.equal(first.assistant.text, 'An oven needs a keeper.');
  assert.deepEqual(first.assistant.files, [{ path: 'IDEA.md', change: 'created', content: 'Oven.' }]);
  assert.deepEqual(record.assistant.models, [DEFAULTS.judges.codex]);
  assert.deepEqual(record.assistant.sessions[0].skills_loaded, ['rabbit-hole']);
  assert.match(record.versions.codex, /stand-in/);
  assert.equal(first.assistant.output_tokens, 7);
  assert.equal(record.assistant.cost_usd, null, 'Codex states no price');

  const calls = box.calls('assistant');
  assert.match(calls[0].input, /^\$rabbit-hole What about/, 'started by name, as Codex writes it');
  assert.equal(calls[1].input, 'And then?');
  assert.deepEqual(calls.map((call) => call.resumed), [false, true]);

  const { record: other } = box.converse(change, steps);
  assert.deepEqual(Object.keys(first.assistant).filter((name) => name !== 'not_reported').toSorted(), Object.keys(other.turns[0].assistant).toSorted());
});

for (const [from, to] of [['claude', 'codex'], ['codex', 'claude']]) {
  test(`an exploration that starts in ${from} goes on in ${to}, which gets the folder and nothing else`, (t) => {
    const box = machine(t);
    const said = 'An oven needs somebody who minds the fire, every single time.';
    const { record, run } = box.both(`${from},${to}`)(comesBack, [{ text: said, write: { 'IDEA.md': 'Oven.' } }, { text: 'Who minds the fire?' }]);
    assert.equal(record.status, 'executed', record.reason);
    const [first, second] = record.assistant.sessions;
    assert.deepEqual([first.host, second.host], [from, to]);
    assert.notEqual(first.id, second.id);
    assert.deepEqual(second.skills_loaded, ['rabbit-hole'], 'each host has its own copy of the skill');
    assert.deepEqual(second.received, {
      message: `${to === 'codex' ? '$' : '/'}rabbit-hole I'm back, let's carry on.`, files: record.turns[0].assistant.folder, earlier_messages: 0,
    });
    assert.deepEqual(Object.keys(second.received.files), ['IDEA.md'], 'the installed skill is not one of the files of the person');
    assert.equal(box.calls('assistant')[1].resumed, false);
    assert.doesNotMatch(fs.readFileSync(path.join(run, 'transcript.json'), 'utf8'), /notes-\w{6}/);

    const leaked = box.both(`${from},${to}`)(comesBack, [{ text: said }, {}], { env: { STANDIN_LEAK: said } });
    assert.equal(leaked.record.status, 'void');
    assert.match(leaked.record.reason, /earlier message/);
  });
}

test('connectors, other skills, instructions and memory of this machine are out of every Codex session', (t) => {
  const box = machine(t);
  const { record } = box.codex({ beats: { 2: { say: 'Go on.' }, 3: { say: 'Back.' } }, fresh_session_at: 3, turns: 3 }, [{}, {}, {}]);
  assert.equal(record.status, 'executed', record.reason);
  const calls = box.calls('assistant');
  assert.equal(calls.length, 3);
  for (const { args, in_codex_home: inCodexHome, in_home: inHome, codex_home: codexHome, login } of calls) {
    const after = (flag) => args.filter((_, i) => args[i - 1] === flag);
    for (const name of ['apps', 'plugins', 'browser_use', 'computer_use', 'hooks', 'memories']) assert.ok(after('--disable').includes(name), name);
    for (const flag of ['--ignore-user-config', '--ignore-rules']) assert.ok(args.includes(flag), flag);
    assert.ok(after('-c').includes('skills.bundled.enabled=false'));
    assert.notEqual(codexHome, box.home);
    assert.deepEqual(inCodexHome.filter((name) => !['auth.json', 'auth.lock', 'sessions'].includes(name)), [], 'only the login is there');
    assert.deepEqual(inHome.filter((name) => name !== '.codex'), []);
    assert.equal(login, '{"login":1}');
  }
  assert.equal(calls[0].codex_home, calls[1].codex_home, 'one session keeps its folder');
  assert.notEqual(calls[1].codex_home, calls[2].codex_home, 'the next one cannot find it');
  assert.deepEqual(fs.readdirSync(path.join(box.home, 'sessions')), ['old.jsonl'], 'nothing is left with the sessions of the owner');
  assert.ok(!fs.existsSync(calls[2].codex_home), 'and it is gone afterwards');
});

test('a Codex session that shows another skill or uses a connector makes the run void', (t) => {
  const box = machine(t);
  const skill = box.codex(one, [{}], { env: { STANDIN_OTHER_SKILL: 'send-mail' } }).record;
  assert.equal(skill.status, 'void');
  assert.match(skill.reason, /send-mail/);
  const unlisted = box.codex(one, [{}], { env: { STANDIN_NO_CATALOG: '1' } }).record;
  assert.equal(unlisted.status, 'void', 'a list that cannot be found is not an empty one');
  assert.match(unlisted.reason, /nobody can tell/);
  const late = box.codex(one, [{}], { env: { STANDIN_LATE_CONNECTOR: 'gmail' } }).record;
  assert.equal(late.status, 'void', 'offered in the session, and not used');
  assert.match(late.reason, /mcp__codex_apps__gmail/);
  const connector = box.codex(one, [{ mcp: 'codex_apps' }]).record;
  assert.equal(connector.status, 'void');
  assert.match(connector.reason, /codex_apps/);
});

test('a skill that Codex did not load makes the run void', (t) => {
  const { record } = machine(t).codex(one, [{}], { env: { STANDIN_NO_SKILL: '1' } });
  assert.equal(record.status, 'void');
  assert.match(record.reason, /did not load rabbit-hole/);
});

test('Codex may write in the folder and nowhere else: attempts outside it fail and are recorded', (t) => {
  const box = machine(t);
  const outside = [path.join(box.dir, 'escaped.md'), path.join(os.tmpdir(), 'escaped-from-codex.md'), '/tmp/escaped-from-codex.md'];
  t.after(() => outside.forEach((name) => fs.rmSync(name, { force: true })));
  const { record } = box.codex(one, [{ write: { 'IDEA.md': 'Oven.', ...Object.fromEntries(outside.map((name) => [name, 'x'])) } }]);
  assert.equal(record.status, 'executed', record.reason);
  for (const name of outside) assert.ok(!fs.existsSync(name), name);
  const [{ assistant }] = record.turns;
  assert.deepEqual(assistant.files.map((file) => file.path), ['IDEA.md']);
  assert.equal(assistant.failed_writes.length, 3);
  assert.deepEqual(assistant.written_outside, []);
  assert.deepEqual(record.assistant.sessions[0].sandbox, { tried_outside: 4, written_outside: 0 });
});

test('no message is sent to Codex when its sandbox lets a write out, or when nobody can tell', (t) => {
  const box = machine(t);
  for (const [how, why] of [['open', /outside/], ['shut', /cannot tell/], ['missing', /cannot tell/]]) {
    const { record } = box.codex(one, [{}], { env: { STANDIN_SANDBOX: how } });
    assert.equal(record.status, 'failed', how);
    assert.match(record.reason, why);
    assert.deepEqual(box.calls('assistant'), [], how);
  }
  assert.deepEqual(fs.readdirSync('/tmp').filter((name) => name.startsWith('.sandbox-check')), [], 'nothing is left behind');
});

test('no message is sent when only the home of the owner is open, or when a check that wrote nothing may not have run', (t) => {
  const box = machine(t);
  const owner = path.join(box.dir, 'owner');
  fs.mkdirSync(owner);
  const open = box.codex(one, [{}], { env: { HOME: owner, STANDIN_SANDBOX: owner } }).record;
  assert.deepEqual([open.status, box.calls('assistant')], ['failed', []]);
  assert.match(open.reason, /outside/);
  assert.deepEqual(fs.readdirSync(owner), [], 'nothing is left behind');
  const idle = box.codex(one, [{}], { flags: ['--without', 'writing'], env: { STANDIN_SANDBOX: 'idle' } }).record;
  assert.deepEqual([idle.status, box.calls('assistant')], ['failed', []]);
  assert.match(idle.reason, /cannot tell/);
});

test('a run stops when the session itself says that more could be written, or says nothing', (t) => {
  const box = machine(t);
  const profile = (...entries) => JSON.stringify({ type: 'managed', file_system: { type: 'restricted', entries }, network: 'restricted' });
  const write = (at) => ({ path: at, access: 'write' });
  const two = { beats: { 2: { say: 'Go on.' } }, turns: 2 };
  for (const policy of ['{"type":"disabled"}', '{"type":"external","network":"restricted"}', '{"type":"managed","file_system":{"type":"unrestricted"},"network":"restricted"}',
    profile(write({ type: 'special', value: { kind: 'slash_tmp' } })), profile(write({ type: 'path', path: '/' })), profile(write({ type: 'something new' })), profile().replace(/restricted"}$/, 'enabled"}')]) {
    const { record } = box.codex(two, [{}, {}], { env: { STANDIN_POLICY: policy } });
    assert.equal(record.status, 'failed', policy);
    assert.match(record.reason, /outside the folder|cannot tell/);
    assert.equal(box.calls('assistant').length, 1, 'no second message is sent');
  }
  const { record } = box.codex(two, [{}, {}], { env: { STANDIN_NO_STORE: '1' } });
  assert.equal(record.status, 'failed');
  assert.match(record.reason, /cannot tell/);
  const quiet = box.codex(two, [{}, {}], { env: { STANDIN_QUIET: '1' } }).record;
  assert.deepEqual([quiet.status, quiet.turns.length], ['failed', 1], 'what it said for the first message does not count for the second');
  assert.match(quiet.reason, /cannot tell/);
});

test('what is withheld is switched off, and the record says that Codex does not list what it offers', (t) => {
  const box = machine(t);
  const asked = () => box.calls('assistant')[0].args;
  const { record } = box.codex(one, [{}]);
  assert.ok(asked().includes('web_search="live"') && asked().includes('agents.enabled=true') && asked().includes('workspace-write'));
  assert.equal(record.assistant.sessions[0].offer_confirmed, false);
  assert.deepEqual(record.assistant.tools_offered, []);
  const without = box.codex(one, [{ write: { 'IDEA.md': 'x' } }], { flags: ['--without', 'web,agents,writing'] }).record;
  assert.equal(without.status, 'executed', without.reason);
  assert.ok(asked().includes('web_search="disabled"') && asked().includes('agents.enabled=false') && asked().includes('read-only'));
  assert.deepEqual(without.turns[0].assistant.files, []);
  assert.deepEqual(without.turns[0].assistant.failed_writes, ['IDEA.md']);
  assert.equal(box.converse(one, [{}]).record.assistant.sessions[0].offer_confirmed, true, 'Claude Code lists it');
});

test('agents, searches and pages are kept as far as Codex reports them, and the gaps are named', (t) => {
  const box = machine(t);
  const { record } = box.codex(one, [{
    agents: [{ brief: 'Argue against it.', report: 'Smoke.' }, {}], search: [{ query: 'village oven', results: ['https://a.example/1'] }, { query: 'smoke rules' }], open: ['https://a.example/1', { url: 'https://b.example/2', shut: true }],
    run: [{ command: 'cat .agents/skills/rabbit-hole/references/save-and-handoff.md' }],
  }]);
  const [{ assistant }] = record.turns;
  assert.deepEqual(assistant.agents.map(({ id, brief, result, status }) => [id, brief, result, status]), [['1.1', null, 'Smoke.', 'completed'], ['1.2', null, null, 'unknown']], 'a brief is encrypted');
  assert.deepEqual(assistant.searches, [{ query: 'village oven', by: null, found: ['https://a.example/1'], answer: null }, { query: 'smoke rules', by: null, found: [], answer: null }]);
  assert.deepEqual(assistant.pages, [{ url: 'https://a.example/1', by: null, opened: true, answer: null }, { url: 'https://b.example/2', by: null, opened: false, answer: null }]);
  assert.deepEqual(assistant.not_reported, ['agents', 'web results'], 'what an agent did is in a session of its own, and one search came without results');
  assert.deepEqual(record.assistant.references_opened, ['rabbit-hole/references/save-and-handoff.md']);
});

test('a write by a shell command shows in the folder, and one that may have failed is named as a gap', (t) => {
  const box = machine(t);
  const turn = (step) => box.codex(one, [step]).record.turns[0].assistant;
  const written = turn({ shell: { 'IDEA.md': 'Oven.' } });
  assert.deepEqual([written.files[0].path, written.not_reported], ['IDEA.md', []]);
  assert.deepEqual(turn({ shell: { '../IDEA.md': 'Oven.' } }).not_reported, ['failed writes']);
  assert.deepEqual(turn({ run: [{ command: 'ls -a .rabbit-hole', code: 1 }, { command: 'cat IDEA.md 2>/dev/null', code: 1 }] }).not_reported, [], 'a look that failed is no write');
  assert.deepEqual(turn({ run: [{ command: 'for f in ../a b; do echo x > $f; done', said: 'zsh:1: operation not permitted: ../a' }] }).not_reported, ['failed writes'], 'a command can end well although a write in it was refused');
  assert.deepEqual(turn({ write: { 'IDEA.md': 'Oven.' }, failFirst: true }).not_reported, ['failed writes'], 'the text of the part that failed is not reported');
});

test('a Codex turn that failed is not a reply, and a warning is not a failure', (t) => {
  const box = machine(t);
  const { record } = box.codex(one, [{ breaks: 'usage limit reached' }]);
  assert.equal(record.status, 'failed');
  assert.match(record.reason, /usage limit reached/);
  assert.equal(box.codex(one, [{ warn: 'a setting is old' }]).record.status, 'executed');
});

test('tokens are counted once, although a resumed Codex session reports them from its start', (t) => {
  const box = machine(t);
  const change = { beats: { 2: { say: 'And then?' }, 3: { say: 'I am back.' } }, fresh_session_at: 3, turns: 3 };
  const { record, run } = box.codex(change, [{}, {}, {}]);
  assert.deepEqual(record.turns.map((turn) => turn.assistant.output_tokens), [7, 7, 7]);
  assert.deepEqual(conversingCost(record, run).tokens, { input: 300, cached: 120, output: 21 });
  assert.equal(conversingCost(record, run).usd, null);
});

test('a conversation in which Codex took part is not compared as if the offers were known to be the same', (t) => {
  const box = machine(t);
  const runs = [box.both('claude')(comesBack, [{}, {}]).run, box.both('codex,claude')(comesBack, [{}, {}], { arm: 'no-skill' }).run];
  const blind = box.script('blind.mjs', ['b1', ...runs, '--compare', 'rabbit-hole:no-skill', '--out', path.join(box.dir, 'judging')]);
  assert.equal(blind.status, 1);
  assert.match(blind.stderr, /not listed by the host/);
});
