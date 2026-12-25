import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { HOSTS, summary } from '../activation.mjs';
import { readJson } from '../lib.mjs';
import { sandbox } from './sandbox.mjs';

const watch = (host, ...events) => {
  const seen = { skills: [], loaded_by: null, finished: false, error: null };
  for (const event of events) HOSTS[host].read(event, seen);
  return seen;
};
const claudeCall = (name, input) => ({ type: 'assistant', message: { content: [{ type: 'tool_use', name, input }] } });
const codexCommand = (command) => ({ type: 'item.completed', item: { type: 'command_execution', command } });

test('a started skill is seen in each host, and other skills and commands are not taken for it', () => {
  assert.deepEqual(watch('claude', claudeCall('Skill', { skill: 'rabbit-hole' })).skills, ['rabbit-hole']);
  assert.deepEqual(watch('claude', claudeCall('Skill', { skill: 'code-review' })).skills, ['code-review']);
  assert.deepEqual(watch('claude', claudeCall('Read', { file_path: '/p/README.md' })).skills, []);
  assert.deepEqual(watch('codex', codexCommand('cat .agents/skills/rabbit-hole/SKILL.md')).skills, ['rabbit-hole']);
  assert.deepEqual(watch('codex', codexCommand('cat src/ideas.js')).skills, []);
});

test('opening the file of the skill is no start, and the record tells the two apart', () => {
  const read = claudeCall('Read', { file_path: '/p/.claude/skills/rabbit-hole/SKILL.md' });
  const start = claudeCall('Skill', { skill: 'rabbit-hole' });
  assert.equal(watch('claude', claudeCall('Read', { file_path: '/p/README.md' }), read).loaded_by, 'Read tool');
  assert.deepEqual(watch('claude', read).skills, []);
  for (const events of [[start, read], [read, start]]) {
    const { skills, loaded_by: by } = watch('claude', ...events);
    assert.deepEqual([skills, by], [['rabbit-hole'], 'Skill tool']);
  }
});

test('a session that only opened the file is listed apart, and its reply is kept', (t) => {
  const box = sandbox(t);
  const [steps, out] = ['steps.json', 'out.json'].map((name) => path.join(box.dir, name));
  fs.writeFileSync(steps, JSON.stringify([{ text: 'I found no notes.', read: ['.claude/skills/rabbit-hole/SKILL.md'] }]));
  const { stdout, stderr } = box.script('activation.mjs', ['--host', 'claude', '--cases', 'q07', '--runs', '1', '--out', out], { STANDIN_STEPS: steps });
  assert.match(stdout, /Should stay quiet: started in 0 of 1\.\nOpened the skill's file without starting it, which is not counted above: q07 in 1\./, stderr);
  const [run] = readJson(out).runs;
  assert.deepEqual([run.fired, run.loaded_by, run.reply === null], [false, 'Read tool', false]);
});

test('a session without the skill, or with MCP servers from this machine, does not count', () => {
  const init = (skills, servers) => ({ type: 'system', subtype: 'init', skills, mcp_servers: servers });
  assert.equal(watch('claude', init(['rabbit-hole'], [])).error, null);
  assert.match(watch('claude', init([], [])).error, /not installed/);
  assert.match(watch('claude', init(['rabbit-hole'], [{ name: 'mail' }])).error, /MCP/);
});

test('test prompts cannot reach the live connectors of the Codex account, or write files', () => {
  const [, args] = HOSTS.codex.command('m', { home: '/nowhere', folder: '/p' });
  const disabled = args.filter((_, index) => args[index - 1] === '--disable');
  assert.deepEqual(disabled, ['apps', 'plugins']);
  assert.equal(args[args.indexOf('-s') + 1], 'read-only');
  assert.ok(args.includes('--ignore-user-config'));
});

test('sessions without a result are left out of the rates and mentioned', () => {
  const cases = [{ id: 'f1', expect: 'fire', prompt: 'a | b' }, { id: 'q1', expect: 'quiet', prompt: 'c' }];
  const text = summary([
    { id: 'f1', expect: 'fire', fired: true }, { id: 'f1', expect: 'fire', fired: null }, { id: 'q1', expect: 'quiet', fired: false },
  ], cases);
  assert.match(text, /\| f1 \| fire \| 1 of 1 \| a \\\| b \|/);
  assert.match(text, /Should stay quiet: started in 0 of 1\./);
  assert.match(text, /not counted: 1\./);
});
