#!/usr/bin/env node
// Runs one scenario for one arm and stores the conversation in evals/runs/.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { armNames, loadArm, mustLoad } from './arms.mjs';
import * as host from './claude-code.mjs';
import { changeByHand, difference, hashes, setWritable, snapshot } from './folder.mjs';
import {
  CAPABILITIES, DEFAULTS, EVALS, REPO, cli, fail, freshSessions, jsonLines, lastBeat, loadScenario, randomHex, read, run, turnLimit,
  withEmptyFolder, writeJson,
} from './lib.mjs';
import { nextMessage } from './person.mjs';

const USAGE = `usage: node evals/harness/converse.mjs --arm <${armNames.join('|')}> --scenario <file>
       [--without <${CAPABILITIES.join(',')}>] [--turns <the scenario's, or ${DEFAULTS.turns}>] [--model ${DEFAULTS.assistant}] [--person-model ${DEFAULTS.person}] [--out evals/runs]`;
const { values: args } = cli({
  arm: { type: 'string' },
  scenario: { type: 'string' },
  without: { type: 'string', default: '' },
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

// Every arm is offered the same, unless something is withheld: by the scenario, by the arm, or on the command line.
const withheld = [...args.without.split(',').filter(Boolean), ...(scenario.withheld ?? []), ...arm.withheld];
const unknown = withheld.find((name) => !CAPABILITIES.includes(name));
if (unknown) fail(`"${unknown}" is not something that can be withheld.\n${USAGE}`);
const CAPABLE = Object.fromEntries(CAPABILITIES.map((name) => [name, !withheld.includes(name)]));
const ASSISTANT_FLAGS = host.flags(CAPABLE, args.model);

const startedAt = new Date();
const runId = `${startedAt.toISOString().replace(/[-:]|\.\d+/g, '')}-${randomHex(3)}`;
const runDir = path.resolve(args.out, `${scenario.id}.${arm.name}.${runId}`);
const rawDir = path.join(runDir, 'raw');
fs.mkdirSync(rawDir, { recursive: true });

async function assistantTurn(folder, n, message, sessionId) {
  const before = snapshot(folder);
  const started = Date.now();
  const events = jsonLines(await run('claude', sessionId ? [...ASSISTANT_FLAGS, '--resume', sessionId] : ASSISTANT_FLAGS, {
    input: message, cwd: folder, saveAs: path.join(rawDir, `${String(n).padStart(2, '0')}.assistant.jsonl`),
  }));
  const duration = Date.now() - started; // What the person waits, agents included.
  const after = snapshot(folder);
  const changes = difference(before, after);
  const { reply, ...out } = host.readReply(events, { n, folder, files: changes.files });
  if (!reply.text) throw new Error(`assistant reply ${n} has no text`);
  return { ...out, reply: { ...reply, ...changes, folder: hashes(after), duration_ms: duration } };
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
  format: 3,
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
  capabilities: CAPABLE, // Checked in every session against what the host says it offers.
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
    const offered = host.offered(out.init.tools);
    const wrong = CAPABILITIES.find((name) => offered[name] !== CAPABLE[name]);
    if (wrong) return ['void', `the host ${offered[wrong] ? 'offers' : 'does not offer'} ${wrong}, against what this run asked for`];
    session.id = out.result.session_id;
    session.cost_usd = out.result.total_cost_usd ?? 0; // Claude Code reports a running total for the session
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
      const missing = mustLoad(arm).filter((name) => !loaded.includes(name));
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

// Transcripts are kept in the repository, so they must not carry this machine's paths or the account's e-mail
// address, which Claude Code shows to every session. It also names folders after paths, with hyphens for slashes.
function redact(value, folder) {
  const hyphens = (name) => name.replace(/[^a-zA-Z0-9]/g, '-');
  const text = JSON.stringify(value)
    .replace(/(?:\/private)?\/tmp\/claude-[^\s"'`)\\]*/g, '<temporary file>')
    .replaceAll(folder, '<folder>').replaceAll(folder.replace(/^\/private(?=\/)/, ''), '<folder>').replaceAll(hyphens(folder), '<folder>')
    .replaceAll(os.homedir(), '~').replaceAll(hyphens(os.homedir()), '~')
    // An escape such as \n is stepped over whole. Its letter would otherwise pass for the start of an address, as in "\n@app.post".
    .replace(/\\(?:u[\da-f]{4}|.)|[\w.+-]+(?:@|%40)[\w-]+(?:\.[\w-]+)+/g, (match) => (match.startsWith('\\') ? match : '[e-mail removed]'));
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
    ...turn.assistant.searches.map(({ query, by, failed }) => `_${failed ? 'Could not search' : 'Searched'} the web${by ? ` (agent ${by})` : ''}: ${query}_`),
    ...turn.assistant.pages.map(({ url, by, opened }) => `_${opened ? 'Opened' : 'Could not open'}${by ? ` (agent ${by})` : ''}: ${url}_`),
    ...turn.assistant.agents.map((agent) => `_Agent ${agent.id} (${agent.type}${agent.started_by ? `, started by ${agent.started_by}` : ''}), ${agent.tokens} tokens, ${((agent.duration_ms ?? 0) / 1000).toFixed(0)} seconds. It was told:_\n\n${quoted(agent.brief)}\n\n_It returned:_\n\n${quoted(agent.result ?? '')}`),
    ...turn.assistant.files.map((file) => `_Saved \`${file.path}\` (${file.change}):_\n\n${quoted(file.content)}`),
    ...turn.assistant.empty_folders.map((name) => `_Created the empty folder \`${name}\`._`),
    ...turn.assistant.deleted.map((name) => `_Deleted \`${name}\`._`),
    ...turn.assistant.failed_writes.map((name) => `_Failed to write \`${name}\`._`),
    ...turn.assistant.partly_failed.map(({ path: name, text }) => `_One change to \`${name}\` failed:_\n\n${quoted(text)}`),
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
