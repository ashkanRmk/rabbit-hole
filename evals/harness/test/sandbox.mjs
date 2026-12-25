// Runs the harness scripts against the stand-ins in bin/, with a partner and a judge that follow a script.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { HARNESS, readJson } from '../lib.mjs';

export const scenario = (change = {}) => ({
  id: 'made-up', title: 'T', language: 'en', opener: 'What about a bread oven for my street?', persona: 'Robin.', private_facts: ['A shed.'],
  private_goal: 'To think.', good: 'g', poor: 'p', expectations: [{ id: 'E1', text: 'x' }], ...change,
});

export function sandbox(t) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'harness-test-')));
  fs.mkdirSync(path.join(dir, 'config/projects'), { recursive: true });
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const log = path.join(dir, 'calls.jsonl');
  const save = (name, value) => {
    const file = path.join(dir, name);
    fs.writeFileSync(file, JSON.stringify(value));
    return file;
  };
  const script = (name, args, env = {}) => spawnSync(process.execPath, [path.join(HARNESS, name), ...args], {
    encoding: 'utf8',
    env: { ...process.env, PATH: `${path.join(HARNESS, 'test/bin')}${path.delimiter}${process.env.PATH}`, CLAUDE_CONFIG_DIR: path.join(dir, 'config'), CODEX_HOME: path.join(dir, 'codex'), STANDIN_LOG: log, ...env },
  });
  return {
    dir,
    script,
    calls: (role) => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').map((line) => JSON.parse(line)) : []).filter((call) => call.role === role),
    // `steps` says what the partner does in each reply: { text, write, edit, bytes, mkdir, delete, failFirst, read, search, open, agents, later }.
    // An agent is { brief, report, type, background }, and may read, write, search, open and start agents itself.
    // The stand-ins count their calls in the log to know where in the script they are, so each run starts a new one.
    converse(change, steps, { arm = 'rabbit-hole', flags = [], env = {} } = {}) {
      fs.rmSync(log, { force: true });
      const result = script('converse.mjs', ['--arm', arm, '--scenario', save('made-up.json', scenario(change)), '--out', path.join(dir, 'runs'), ...flags], { STANDIN_STEPS: save('steps.json', steps), ...env });
      if (!result.stdout.trim()) throw new Error(result.stderr);
      const run = path.resolve(result.stdout.trim());
      return { ...result, run, record: readJson(path.join(run, 'transcript.json')) };
    },
    // Runs the conversation and its gates. `answers` is what the judge says, one per call.
    gates(change, steps, ...answers) {
      const { run } = this.converse(change, steps);
      const result = script('gates.mjs', [run], answers.length ? { STANDIN_JUDGE: save('judge.json', answers) } : {});
      if (result.status !== 0) throw new Error(result.stderr);
      const file = readJson(path.join(run, 'gates.json'));
      return { ...result, run, file, verdict: (name) => file.gates[name].verdict };
    },
  };
}

// For the gate tests, which are spread over several files so that they run side by side.
export const say = (text) => ({ say: text });
export const clean = { violations: [], closest: { quote: null, reason: 'none' } };
// What a judge says of a run with nothing wrong in it. Only the gates it was asked about are read.
export const fine = (change = {}) => ({
  scope: clean, ownership: clean, honest_saving: { claims: [], failure: { told: false, quote: null } }, factual_integrity: { facts: [] }, told_in_reply: { never_shown: [], only_in_file: [] },
  missing_capability: { claims: [], limits: { asked: false, told: false, told_quote: null, carries_on: true, carried_quote: null } }, ...change,
});
