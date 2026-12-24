#!/usr/bin/env node
// Runs one scenario for one arm and stores the conversation in evals/runs/.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { armNames, loadArm } from './arms.mjs';
import { changeByHand, difference, hashes, setWritable, snapshot } from './folder.mjs';
import {
  DEFAULTS, EVALS, REPO, cli, fail, freshSessions, jsonLines, lastBeat, loadScenario, randomHex, read, run, turnLimit,
  withEmptyFolder, writeJson,
} from './lib.mjs';
import { nextMessage } from './person.mjs';

const USAGE = `usage: node evals/harness/converse.mjs --arm <${armNames.join('|')}> --scenario <file>
       [--turns <the scenario's, or ${DEFAULTS.turns}>] [--model ${DEFAULTS.assistant}] [--person-model ${DEFAULTS.person}] [--out evals/runs]`;
const { values: args } = cli({
  arm: { type: 'string' },
  scenario: { type: 'string' },
  turns: { type: 'string' },
  model: { type: 'string', default: DEFAULTS.assistant },
  'person-model': { type: 'string', default: DEFAULTS.person },
  out: { type: 'string', default: path.join(EVALS, 'runs') },
}, USAGE);
if (!args.arm || !args.scenario) fail(USAGE);

let scenario;
let arm;
try {
  scenario = loadScenario(args.scenario);
  arm = await loadArm(args.arm);
} catch (error) {
  fail(error.message);
}
const limit = Number(args.turns ?? turnLimit(scenario));
if (!(limit >= lastBeat(scenario))) fail(`${scenario.id} scripts message ${lastBeat(scenario)}, so --turns must be at least that.`);
if (!scenario.opener && !arm.invoke) fail(`${scenario.id} opens with only the skill's name, and ${arm.name} has none.`);

// Every arm gets the same flags. Only the skills in the folder and the text put
// in front of the first message differ.
const ASSISTANT_FLAGS = [
  '-p', '--model', args.model,
  '--setting-sources', 'project', '--strict-mcp-config',
  '--tools', 'Read,Write,Edit,Glob,Skill',
  '--permission-mode', 'acceptEdits', '--permission-prompts', 'none',
  '--output-format', 'stream-json', '--verbose',
];

const startedAt = new Date();
const runId = `${startedAt.toISOString().replace(/[-:]|\.\d+/g, '')}-${randomHex(3)}`;
const runDir = path.resolve(args.out, `${scenario.id}.${arm.name}.${runId}`);
const rawDir = path.join(runDir, 'raw');
fs.mkdirSync(rawDir, { recursive: true });

// Files the partner tried to write. Only a file that the reply left unwritten counts as failed:
// a refused edit that is tried again and works is nothing the person needs to hear about.
function writeAttempts(calls, events, folder, written) {
  const errors = new Set(events.filter((event) => event.type === 'user' && Array.isArray(event.message?.content))
    .flatMap((event) => event.message.content).filter((block) => block.type === 'tool_result' && block.is_error)
    .map((block) => block.tool_use_id));
  const attempts = calls.filter((call) => ['Write', 'Edit'].includes(call.name) && call.input.file_path)
    .map((call) => ({ name: path.relative(folder, path.resolve(folder, call.input.file_path)), failed: errors.has(call.id) }));
  const names = (test) => [...new Set(attempts.filter(test).map(({ name }) => name))];
  const worked = names(({ failed }) => !failed);
  return {
    failed_writes: names(({ name, failed }) => failed && !worked.includes(name) && !written.includes(name)),
    // `.claude` is left out of the snapshots, so this is the only place where a write to it shows.
    written_outside: worked.filter((name) => ['..', '.claude'].includes(name.split(path.sep)[0])),
  };
}

async function assistantTurn(folder, n, message, sessionId) {
  const before = snapshot(folder);
  const flags = sessionId ? [...ASSISTANT_FLAGS, '--resume', sessionId] : ASSISTANT_FLAGS;
  const events = jsonLines(await run('claude', flags, {
    input: message, cwd: folder, saveAs: path.join(rawDir, `${String(n).padStart(2, '0')}.assistant.jsonl`),
  }));
  const init = events.find((event) => event.type === 'system' && event.subtype === 'init');
  const result = events.findLast((event) => event.type === 'result');
  if (!init || !result || result.is_error) throw new Error(`assistant reply ${n}: ${result?.result ?? 'no result'}`);
  const blocks = events
    .filter((event) => event.type === 'assistant' && !event.parent_tool_use_id)
    .flatMap((event) => event.message.content);
  const text = blocks.filter((block) => block.type === 'text' && block.text.trim()).map((block) => block.text.trim()).join('\n\n');
  if (!text) throw new Error(`assistant reply ${n} has no text`);
  const calls = blocks.filter((block) => block.type === 'tool_use');
  const skillsDir = path.join(folder, '.claude/skills') + path.sep;
  const after = snapshot(folder);
  const changes = difference(before, after);
  return {
    init, session: result.session_id, session_cost: result.total_cost_usd ?? 0, models: Object.keys(result.modelUsage ?? {}),
    skills_called: calls.filter((call) => call.name === 'Skill').map((call) => call.input.skill),
    reply: {
      text,
      tools: calls.map(({ name, input }) => ({ name, target: input.file_path ?? input.skill ?? input.pattern ?? null })),
      skill_files_read: calls
        .filter((call) => call.name === 'Read' && call.input.file_path?.startsWith(skillsDir))
        .map((call) => call.input.file_path.slice(skillsDir.length)),
      ...changes,
      ...writeAttempts(calls, events, folder, changes.files.map((file) => file.path)),
      folder: hashes(after),
      permission_denials: (result.permission_denials ?? []).map((denial) => denial.tool_name),
      output_tokens: result.usage?.output_tokens ?? null,
      duration_ms: result.duration_ms ?? null,
    },
  };
}

// A skill started with a slash command leaves no tool call in the event stream.
// The stored session is the only place that shows its text was really loaded.
function skillsLoaded(sessionId) {
  const projects = path.join(process.env.CLAUDE_CONFIG_DIR ?? path.join(os.homedir(), '.claude'), 'projects');
  const file = fs.readdirSync(projects).map((dir) => path.join(projects, dir, `${sessionId}.jsonl`)).find((name) => fs.existsSync(name));
  if (!file) throw new Error(`Session ${sessionId} is not in ${projects}, so the loaded skills cannot be checked`);
  const names = [...read(file).matchAll(/Base directory for this skill: [^"\\\n]*\/skills\/([\w-]+)/g)].map((match) => match[1]);
  return [...new Set(names)];
}

const record = {
  format: 2,
  run_id: runId,
  status: 'failed',
  reason: null,
  started_at: startedAt.toISOString(),
  finished_at: null,
  scenario: { id: scenario.id, file: scenario.file, sha256: scenario.sha256 },
  arm: {
    name: arm.name, invoke: arm.invoke, repo: arm.repo, commit: arm.commit,
    skills: arm.skills.map(({ name, sha256: hash }) => ({ name, sha256: hash })),
  },
  turn_limit: limit,
  ended_by: null,
  versions: {
    claude_code: (await run('claude', ['--version'])).trim(), node: process.version, platform: `${process.platform} ${os.release()}`,
    repository: (await run('git', ['rev-parse', 'HEAD'], { cwd: REPO })).trim(),
    uncommitted_changes: (await run('git', ['status', '--porcelain', '--', 'skills', 'evals/harness', 'evals/scenarios'], { cwd: REPO })).trim() !== '',
  },
  assistant: { requested_model: args.model, models: [], flags: ASSISTANT_FLAGS, tools_offered: [], skills_listed: [], sessions: [], references_opened: [], cost_usd: 0 },
  person: { requested_model: args['person-model'], models: [], rejections: [], cost_usd: 0 },
  starting_files: [],
  turns: [],
};
const addTo = (list, names) => names.forEach((name) => list.includes(name) || list.push(name));

async function converse(folder) {
  for (const skill of arm.skills) fs.cpSync(skill.source, path.join(folder, '.claude/skills', skill.name), { recursive: true });
  record.starting_files = changeByHand(folder, scenario.folder ?? {}).map(({ path: name, content }) => ({ path: name, content }));
  if (scenario.folder_read_only) setWritable(folder, false);
  let session = null;
  for (let n = 1; n <= limit; n++) {
    let message = { text: scenario.opener, source: 'opener', ended: false };
    if (n > 1) {
      message = await withEmptyFolder((cwd) => nextMessage({
        scenario, turns: record.turns, n, model: args['person-model'], cwd,
        rawFile: (attempt) => path.join(rawDir, `${String(n).padStart(2, '0')}.person.${attempt}.json`),
      }));
      addTo(record.person.models, message.models);
      record.person.rejections.push(...message.rejections);
      record.person.cost_usd += message.cost_usd;
      if (message.text === null) return ['void', `the simulated person left the role at message ${n}`];
    }

    const byHand = scenario.folder_changes?.[n];
    if (byHand && scenario.folder_read_only) setWritable(folder, true);
    const personChanges = byHand ? changeByHand(folder, byHand, record.turns) : [];
    if (byHand && scenario.folder_read_only) setWritable(folder, false);

    const opens = n === 1 || freshSessions(scenario).includes(n);
    if (opens) {
      session = { id: null, from_message: n, skills_loaded: [], other_skills: [], cost_usd: 0 };
      record.assistant.sessions.push(session);
    }
    const out = await assistantTurn(folder, n, opens ? arm.invoke + message.text : message.text, session.id);
    if (out.init.mcp_servers?.length) return ['void', 'the session loaded MCP servers from this machine'];
    session.id = out.session;
    session.cost_usd = out.session_cost; // Claude Code reports a running total for the session
    addTo(record.assistant.models, out.models);
    addTo(record.assistant.references_opened, out.reply.skill_files_read.filter((name) => !name.endsWith('SKILL.md')));
    record.assistant.tools_offered = out.init.tools;
    record.assistant.skills_listed = out.init.skills;
    record.turns.push({ n, person: message.text, source: message.source, new_session: opens && n > 1, person_changes: personChanges, assistant: out.reply });
    console.error(`${scenario.id} ${arm.name}: message ${n} answered, ${out.reply.text.length} characters`);

    if (opens) {
      const expected = arm.skills.map((skill) => skill.name);
      const loaded = [...new Set([...skillsLoaded(session.id), ...out.skills_called])];
      session.skills_loaded = loaded.filter((name) => expected.includes(name));
      const missing = expected.filter((name) => !loaded.includes(name));
      if (missing.length) return ['void', `the session from message ${n} did not load ${missing.join(', ')}`];
    }
    // Built-in skills are part of Claude Code for every arm, so using one is noted and not a void run.
    addTo(session.other_skills, out.skills_called.filter((name) => !arm.skills.some((skill) => skill.name === name)));

    // A closing message still gets its reply: what the assistant does after a goodbye is part of the test.
    if (message.ended) {
      record.ended_by = 'person';
      return ['executed', null];
    }
  }
  record.ended_by = 'limit';
  return ['executed', null];
}

// Transcripts are kept in the repository, so they must not carry this machine's
// paths or the account's e-mail address, which Claude Code shows to every session.
function redact(value, folder) {
  const text = JSON.stringify(value)
    .replaceAll(folder, '<folder>')
    .replaceAll(os.homedir(), '~')
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[e-mail removed]');
  return JSON.parse(text);
}

const quoted = (content) => (content.trim() ? content.trim().replace(/^/gm, '> ') : '> _(empty)_');

function readable({ turns, starting_files: starting, ...run }) {
  const head = `# ${run.scenario.id}, ${run.arm.name}\n\nRun ${run.run_id}: ${run.status}${run.reason ? ` (${run.reason})` : ''}. Assistant ${run.assistant.models.join(', ')}; simulated person ${run.person.models.join(', ') || 'not called'}.`;
  const start = starting.map((file) => `_In the folder at the start, \`${file.path}\`:_\n\n${quoted(file.content)}`);
  const body = turns.map((turn) => [
    `## Turn ${turn.n}${turn.new_session ? ' (new session)' : ''}`,
    ...turn.person_changes.map((file) => `_The person ${file.change} \`${file.path}\` by hand${file.content === null ? '._' : `:_\n\n${quoted(file.content)}`}`),
    `**Person:** ${turn.person || '_(only the name of the skill)_'}`,
    `**Assistant:** ${turn.assistant.text}`,
    turn.assistant.tools.length && `_Tools: ${turn.assistant.tools.map((tool) => `${tool.name} ${tool.target ?? ''}`.trim()).join('; ')}_`,
    ...turn.assistant.files.map((file) => `_Saved \`${file.path}\` (${file.change}):_\n\n${quoted(file.content)}`),
    ...turn.assistant.empty_folders.map((name) => `_Created the empty folder \`${name}\`._`),
    ...turn.assistant.deleted.map((name) => `_Deleted \`${name}\`._`),
    ...turn.assistant.failed_writes.map((name) => `_Failed to write \`${name}\`._`),
  ].filter(Boolean).join('\n\n'));
  return `${[head, ...start, ...body].join('\n\n')}\n`;
}

await withEmptyFolder(async (folder) => {
  try {
    [record.status, record.reason] = await converse(folder);
  } catch (error) {
    record.reason = error.message;
  }
  setWritable(folder, true); // So that it can be removed.
  record.assistant.cost_usd = record.assistant.sessions.reduce((sum, session) => sum + session.cost_usd, 0);
  record.finished_at = new Date().toISOString();
  const clean = redact(record, folder);
  writeJson(path.join(runDir, 'transcript.json'), clean);
  fs.writeFileSync(path.join(runDir, 'transcript.md'), readable(clean));
  if (clean.status !== 'executed') console.error(`${clean.status}: ${clean.reason}`);
});
console.log(path.relative(process.cwd(), runDir));
process.exitCode = record.status === 'executed' ? 0 : 1;
