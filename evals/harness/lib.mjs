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
  codexJudgeEffort: 'medium', // As the partner, Codex keeps its own default, which is what a person without settings gets.
};

// What a setup is offered beyond reading files, and what can be withheld.
export const CAPABILITIES = ['agents', 'web', 'writing'];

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

// Does `work` for every item, with its place in the list, at most `jobs` at a time. A number that makes no sense means
// one at a time: most of this work costs money. Once `full` says so, nothing new is started.
export async function inParallel(items, jobs, work, full = () => false) {
  const waiting = [...items.entries()];
  const worker = async () => {
    while (waiting.length && !full()) {
      const [i, item] = waiting.shift();
      await work(item, i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(items.length, Math.max(1, Number(jobs) || 1)) }, worker));
}

// Whether a call failed because the account may not make more of them for now, in the words of either host.
export const atLimit = (message) => /usage limit|hit your [\w -]*limit|limit reached/i.test(message ?? '');

export const list = (value) => [value ?? []].flat();

// A Markdown table.
export const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`).join('\n');

// ---------- Judges ----------

// The schema of an object that must have every one of these properties and no other.
export const object = (properties) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties), properties });

// A judge may shorten a quote with an ellipsis. Every part must still be there, and in order.
export function inOrder(parts, text) {
  let from = 0;
  return parts.every((part) => {
    const at = text.indexOf(part, from);
    from = at + part.length;
    return at >= 0;
  });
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

export async function run(command, args, { input = '', cwd, saveAs, env = childEnv() } = {}) {
  // A reply that surveys what exists can take longer than a quarter of an hour: HARNESS_TIMEOUT_MINUTES raises the limit for one run.
  const child = spawn(command, args, { cwd, env, timeout: Number(process.env.HARNESS_TIMEOUT_MINUTES ?? 15) * 60_000 });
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
  if (status !== 0) throw new Error(`${command} exited with ${status}: ${`${output.stderr}\n${output.stdout}`.trim().slice(-600)}`);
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

// What is kept in the repository must not carry this machine's paths or the account's e-mail address, which Claude Code shows
// to every session. It also names folders after paths, with hyphens for slashes. `places` are folders and their new names.
export function redact(value, places) {
  const hyphens = (name) => name.replace(/[^a-zA-Z0-9]/g, '-');
  const both = (text, dir, name) => text.replaceAll(dir, name).replaceAll(dir.replace(/^\/private(?=\/)/, ''), name).replaceAll(hyphens(dir), name);
  let text = JSON.stringify(value);
  for (const [dir, name] of places) text = both(text, dir, name);
  text = text.replace(/(?:\/private)?\/tmp\/claude-[^\s"'`)\\]*/g, '<temporary file>');
  // macOS gives every account temporary folders of its own, side by side in one whose name says which account it is. The
  // shared /tmp says nothing about anybody, and replacing it would change what somebody wrote about it.
  const temporary = fs.realpathSync(os.tmpdir());
  for (const dir of [temporary, ...(temporary.includes('/var/folders/') ? [path.dirname(temporary)] : [])]) if (!/^(?:\/private)?\/tmp$/.test(dir)) text = both(text, dir, '<temporary folder>');
  return JSON.parse(text.replaceAll(os.homedir(), '~').replaceAll(hyphens(os.homedir()), '~')
    // An escape such as \n is stepped over whole. Its letter would otherwise pass for the start of an address, as in "\n@app.post".
    .replace(/\\(?:u[\da-f]{4}|.)|[\w.+-]+(?:@|%40)[\w-]+(?:\.[\w-]+)+/g, (match) => (match.startsWith('\\') ? match : '[e-mail removed]')));
}

// ---------- Scenarios ----------

const REQUIRED = ['id', 'title', 'language', 'opener', 'persona', 'private_facts', 'private_goal', 'good', 'poor', 'expectations'];

const GATE_FIELDS = ['first_idea_at', 'trivial_at', 'stated', 'goodbye_at', 'unrelated_files'];

export const freshSessions = (scenario) => list(scenario.fresh_session_at);
export const lastBeat = (scenario) => Math.max(1, ...Object.keys(scenario.beats ?? {}).map(Number));
export const turnLimit = (scenario) => scenario.turns ?? DEFAULTS.turns;

function scenarioProblems(scenario) {
  const { beats = {}, folder = {}, folder_changes: changes = {}, gates = {}, withheld = [] } = scenario;
  const problems = REQUIRED.filter((field) => !(field in scenario)).map((field) => `"${field}" is missing`);
  const wrong = (condition, text) => condition && problems.push(text);
  const fresh = freshSessions(scenario);
  wrong(fresh.some((n, i) => !beats[n]?.say || n <= (fresh[i - 1] ?? 1)), '"fresh_session_at" must point at { "say": ... } beats, in order');
  wrong('forthcoming' in scenario && typeof scenario.forthcoming !== 'boolean', '"forthcoming" must be true or false');
  wrong('turns' in scenario && !(scenario.turns >= lastBeat(scenario)), `"turns" must reach the last beat, ${lastBeat(scenario)}`);
  wrong(Object.keys(changes).some((n) => !(n > 1 && n <= turnLimit(scenario))), '"folder_changes" must be keyed by a message after the first');
  wrong(withheld.some((name) => !CAPABILITIES.includes(name)), `"withheld" may hold ${CAPABILITIES.join(', ')}`);
  for (const name of [folder, ...Object.values(changes)].flatMap(Object.keys)) {
    const parts = path.normalize(name).split(path.sep);
    wrong(path.isAbsolute(name) || parts[0] === '..' || ['.claude', '.agents'].includes(parts[0]), `"${name}" is not a file in the person's folder`);
  }

  for (const field of Object.keys(gates)) wrong(!GATE_FIELDS.includes(field), `"gates.${field}" is not known`);
  const scripted = (n) => n === 1 || n in beats;
  wrong(!scenario.opener && !(gates.first_idea_at > 1), 'an empty "opener" needs "gates.first_idea_at", the message that brings the idea');
  // Only fixed words are certain to be trivial.
  wrong(list(gates.trivial_at).some((n) => !beats[n]?.say), '"gates.trivial_at" must point at { "say": ... } beats');
  wrong(list(gates.goodbye_at).some((n) => !scripted(n)), '"gates.goodbye_at" must point at beats');
  wrong(list(gates.stated).some(({ at, what }) => !what || !scripted(at)), '"gates.stated" needs "what" and an "at" that points at a beat');
  wrong(list(gates.unrelated_files).some((name) => !(name in folder)), '"gates.unrelated_files" must be in "folder"');
  return problems;
}

export function loadScenario(file) {
  const text = read(file);
  const scenario = JSON.parse(text);
  const problems = scenarioProblems(scenario);
  if (problems.length) throw new Error(`${file}: ${problems.join('; ')}`);
  return { ...scenario, file: path.relative(REPO, path.resolve(file)), sha256: sha256(text) };
}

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
