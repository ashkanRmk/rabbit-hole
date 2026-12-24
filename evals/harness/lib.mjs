// Shared by converse, blind, judge and report. No dependencies beyond Node.
import { spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';

export const HARNESS = import.meta.dirname;
export const REPO = path.resolve(HARNESS, '../..');
export const EVALS = path.join(REPO, 'evals');
export const RUBRIC = path.join(EVALS, 'rubric.md');

export const DEFAULTS = {
  turns: 6,
  assistant: 'claude-opus-5-6',
  person: 'claude-sonnet-5-6',
  judges: { claude: 'claude-opus-5-6', 'claude-sonnet': 'claude-sonnet-5-6', codex: 'gpt-6.3-astra' },
};

export const read = (file) => fs.readFileSync(file, 'utf8');
export const readJson = (file) => JSON.parse(read(file));
export const writeJson = (file, value) => fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
export const sha256 = (text) => createHash('sha256').update(text).digest('hex');
export const randomHex = (bytes) => randomBytes(bytes).toString('hex');

export function cli(options, usage) {
  try {
    return parseArgs({ options, allowPositionals: true });
  } catch (error) {
    fail(`${error.message}\n${usage}`);
  }
}

export function fail(message) {
  console.error(message);
  process.exit(1);
}

// ---------- Files ----------

export function listFiles(dir, skip = () => false, prefix = '') {
  return fs.readdirSync(path.join(dir, prefix), { withFileTypes: true }).flatMap((entry) => {
    const name = path.join(prefix, entry.name);
    if (skip(name)) return [];
    if (entry.isDirectory()) return listFiles(dir, skip, name);
    return entry.isFile() ? [name] : [];
  }).sort();
}

export const hashFolder = (dir) =>
  sha256(listFiles(dir).map((name) => `${name}\0${sha256(fs.readFileSync(path.join(dir, name)))}`).join('\n'));

// ---------- Model command-line tools ----------

// A runner started from an agent session must not pass that session on. Login
// settings stay; so does CLAUDE_CONFIG_DIR, where the login lives.
const KEEP = /^CLAUDE_CODE_(OAUTH_TOKEN|API_KEY_HELPER_TTL_MS|USE_(BEDROCK|VERTEX|FOUNDRY)|SKIP_\w+_AUTH)$/;
const DROP = /^(CLAUDECODE|CLAUDE_PID|CLAUDE_EFFORT|CLAUDE_AGENT_SDK_VERSION|CLAUDE_CODE_\w+)$/;

export function childEnv(env = process.env) {
  const kept = Object.entries(env).filter(([name]) => KEEP.test(name) || !DROP.test(name));
  return { ...Object.fromEntries(kept), CLAUDE_CODE_DISABLE_AUTO_MEMORY: '1' };
}

export async function run(command, args, { input = '', cwd, saveAs } = {}) {
  const child = spawn(command, args, { cwd, env: childEnv(), timeout: 15 * 60_000 });
  const output = { stdout: '', stderr: '' };
  for (const stream of ['stdout', 'stderr']) child[stream].setEncoding('utf8').on('data', (chunk) => { output[stream] += chunk; });
  child.stdin.on('error', () => {}); // A command that exits early is reported by its exit code.
  child.stdin.end(input);
  const status = await new Promise((resolve, reject) => {
    child.on('error', (error) => reject(new Error(`${command}: ${error.message}`)));
    child.on('close', (code, signal) => resolve(code ?? signal));
  });
  if (saveAs) {
    fs.writeFileSync(saveAs, output.stdout);
    if (output.stderr) fs.writeFileSync(`${saveAs}.stderr`, output.stderr);
  }
  if (status !== 0) throw new Error(`${command} exited with ${status}: ${(output.stderr || output.stdout).trim().slice(-600)}`);
  return output.stdout;
}

export const jsonLines = (text) => text.split('\n').filter((line) => line.trim()).map((line) => JSON.parse(line));

// A Claude call with no tools, settings, skills or memory: the simulated person and the Claude judge.
export async function askClaude({ model, system, prompt, cwd, saveAs, extra = [] }) {
  const out = JSON.parse(await run('claude', [
    '-p', '--model', model,
    '--setting-sources', '', '--strict-mcp-config', '--disable-slash-commands',
    '--tools', '', '--no-session-persistence',
    '--system-prompt', system, '--output-format', 'json', ...extra,
  ], { input: prompt, cwd, saveAs }));
  if (out.is_error) throw new Error(`claude: ${out.result}`);
  return { ...out, models: Object.keys(out.modelUsage ?? {}) };
}

export async function withEmptyFolder(callback) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'notes-')));
  try {
    return await callback(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// ---------- Scenarios ----------

const REQUIRED = ['id', 'title', 'language', 'opener', 'persona', 'private_facts', 'private_goal', 'good', 'poor', 'expectations'];

export function loadScenario(file) {
  const text = read(file);
  const scenario = JSON.parse(text);
  const problems = REQUIRED.filter((field) => !(field in scenario)).map((field) => `"${field}" is missing`);
  const fresh = scenario.fresh_session_at;
  if (fresh && !scenario.beats?.[fresh]?.say) problems.push('"fresh_session_at" must point at a { "say": ... } beat');
  if (problems.length) throw new Error(`${file}: ${problems.join('; ')}`);
  return { ...scenario, file: path.relative(REPO, path.resolve(file)), sha256: sha256(text) };
}

export const lastBeat = (scenario) => Math.max(1, ...Object.keys(scenario.beats ?? {}).map(Number));

// ---------- Rubric ----------

// The names come from the rubric itself, so the schema cannot drift from it.
export function rubricItems(rubric = read(RUBRIC)) {
  const section = (title) => rubric.split(/^## /m).find((part) => part.startsWith(title)) ?? '';
  const weights = Object.fromEntries([...section('Dimensions').matchAll(/^### \d+\. (\w+) \((\d+)%\)$/gm)].map(([, name, weight]) => [name, Number(weight)]));
  const dimensions = Object.keys(weights);
  const flags = [...section('Flags').matchAll(/^- \*\*(\w+)\*\*/gm)].map((match) => match[1]);
  if (!dimensions.length || !flags.length) throw new Error('No dimensions or flags found in the rubric');
  const total = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
  if (total !== 100) throw new Error(`The weights in the rubric add up to ${total}, not 100`);
  return { dimensions, weights, flags };
}
