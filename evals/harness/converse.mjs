#!/usr/bin/env node
// Runs one scenario for one arm and stores the conversation in evals/runs/.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { armNames, loadArm, mustLoad } from './arms.mjs';
import * as claude from './claude-code.mjs';
import * as codex from './codex.mjs';
import { changeByHand, difference, hashes, setWritable, snapshot } from './folder.mjs';
import {
  CAPABILITIES, DEFAULTS, EVALS, REPO, cli, fail, freshSessions, lastBeat, loadScenario, randomHex, redact, run, turnLimit,
  withEmptyFolder, writeJson,
} from './lib.mjs';
import { nextMessage } from './person.mjs';

// Who can play the partner. Each module knows how its host is started, limited and read.
const HOSTS = { claude, codex };

const USAGE = `usage: node evals/harness/converse.mjs --arm <${armNames.join('|')}> --scenario <file>
       [--host <${Object.keys(HOSTS).join('|')}>] [--model <id>] [--effort <low|medium|high|xhigh|max>] [--without <${CAPABILITIES.join(',')}>] [--turns <the scenario's, or ${DEFAULTS.turns}>] [--person-model ${DEFAULTS.person}] [--out evals/runs]
--host and --model take one value for every session, or one for each, in order: --host claude,codex
Without --effort the host uses its own. What the session states is kept either way, and a run at another effort than the named one is void.`;
const { values: args } = cli({
  arm: { type: 'string' },
  scenario: { type: 'string' },
  without: { type: 'string', default: '' },
  turns: { type: 'string' },
  host: { type: 'string', default: 'claude' },
  model: { type: 'string' },
  effort: { type: 'string' },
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
const CAPABLE = { ...Object.fromEntries(CAPABILITIES.map((name) => [name, !withheld.includes(name)])), ...(arm.shell && { shell: true }) };

const SESSIONS = 1 + freshSessions(scenario).length;
function perSession(option, value) {
  const named = value.split(',');
  if (![1, SESSIONS].includes(named.length)) fail(`${scenario.id} has ${SESSIONS} ${SESSIONS === 1 ? 'session' : 'sessions'}, and --${option} names ${named.length}.`);
  return Array.from({ length: SESSIONS }, (_, i) => named[i] ?? named[0]);
}
const hosts = perSession('host', args.host);
const unknownHost = hosts.find((name) => !HOSTS[name]);
if (unknownHost) fail(`"${unknownHost}" is not a host the harness can drive.\n${USAGE}`);
const INSTALLED = [...new Set(hosts)].map((name) => HOSTS[name].INSTALLED_IN);
const models = args.model ? perSession('model', args.model) : hosts.map((name) => HOSTS[name].DEFAULT_MODEL);

const startedAt = new Date();
const runId = `${startedAt.toISOString().replace(/[-:]|\.\d+/g, '')}-${randomHex(3)}`;
const runDir = path.resolve(args.out, `${scenario.id}.${arm.name}.${runId}`);
const rawDir = path.join(runDir, 'raw');
fs.mkdirSync(rawDir, { recursive: true });

// A Codex command can change a skill without a word about it, also the one that the next host will load.
const skillFiles = (folder) => (hosts.includes('codex') ? hashes(snapshot(folder, [])) : {});
const changedSkills = (before, after) => [...new Set([...Object.keys(before), ...Object.keys(after)])].filter((name) => INSTALLED.includes(name.split(path.sep)[0]) && before[name] !== after[name]);

async function assistantTurn(folder, n, message, session) {
  const before = snapshot(folder, INSTALLED);
  const skillsBefore = skillFiles(folder);
  const started = Date.now();
  const events = await session.host.send(session, message, { folder, saveAs: path.join(rawDir, `${String(n).padStart(2, '0')}.assistant.jsonl`) });
  const duration = Date.now() - started; // What the person waits, agents included.
  const after = snapshot(folder, INSTALLED);
  const changes = difference(before, after);
  const { reply, ...out } = session.host.readReply(events, { n, folder, files: changes.files, session });
  if (!reply.text) throw new Error(`assistant reply ${n} has no text`);
  addTo(reply.written_outside, changedSkills(skillsBefore, skillFiles(folder)));
  return { ...out, reply: { ...reply, ...changes, folder: hashes(after), duration_ms: duration } };
}

// What the session of the last turn was given, and whether anything said before is in what the host stored of its beginning.
// Short messages are left out, because "OK." proves nothing.
function received(message, files, beginning) {
  const said = record.turns.slice(0, -1).flatMap((turn) => [turn.person, turn.assistant.text]).filter((text) => text.length >= 20);
  return { message, files, earlier_messages: said.filter((text) => beginning.some((part) => part.includes(text))).length };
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
    claude_code: (await run('claude', ['--version'])).trim(), ...(hosts.includes('codex') && { codex: (await run('codex', ['--version'])).trim() }), node: process.version, platform: `${process.platform} ${os.release()}`,
    repository: (await run('git', ['rev-parse', 'HEAD'], { cwd: REPO })).trim(),
    uncommitted_changes: (await run('git', ['status', '--porcelain', '--', 'skills', 'evals/harness', 'evals/scenarios'], { cwd: REPO })).trim() !== '',
  },
  assistant: { requested_model: [...new Set(models)].join(', '), requested_effort: args.effort ?? null, models: [], flags: [], tools_offered: [], skills_listed: [], sessions: [], references_opened: [], cost_usd: 0 },
  person: { requested_model: args['person-model'], models: [], rejections: [], cost_usd: 0 },
  starting_files: [],
  turns: [],
};
const addTo = (list, names) => names.forEach((name) => list.includes(name) || list.push(name));

async function converse(folder, aside) {
  for (const place of INSTALLED) for (const skill of arm.skills) fs.cpSync(skill.source, path.join(folder, place, 'skills', skill.name), { recursive: true });
  record.starting_files = changeByHand(folder, scenario.folder ?? {}, [], INSTALLED).map(({ path: name, content }) => ({ path: name, content }));
  if (scenario.folder_read_only) setWritable(folder, false);
  let session = null; // The session as the host module keeps it, and `noted` as the record does.
  let noted = null;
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
    const personChanges = byHand ? changeByHand(folder, byHand, record.turns, INSTALLED) : [];
    if (byHand && scenario.folder_read_only) setWritable(folder, false);

    const opens = n === 1 || freshSessions(scenario).includes(n);
    if (opens) {
      const i = record.assistant.sessions.length;
      noted = { id: null, host: hosts[i], requested_model: models[i], from_message: n, received: null, skills_loaded: [], other_skills: [], cost_usd: 0 };
      record.assistant.sessions.push(noted);
      session = { host: HOSTS[hosts[i]], ...await HOSTS[hosts[i]].open({ capabilities: CAPABLE, model: models[i], effort: args.effort, folder, aside }) };
      if (i === 0) record.assistant.flags = session.flags;
      noted.flags = session.flags;
      if (session.sandbox) noted.sandbox = session.sandbox;
    }
    const sent = opens ? session.host.invoke(arm.invoke) + message.text : message.text;
    const given = hashes(snapshot(folder, INSTALLED));
    const out = await assistantTurn(folder, n, sent, session);
    if (out.from_machine) return ['void', out.from_machine];
    const offered = session.host.offered(out.tools);
    noted.offer_confirmed = offered !== null;
    const seen = 'effort' in out ? out : session.host.stored(session);
    noted.effort = seen.effort;
    if (args.effort && noted.effort !== args.effort) return ['void', `this run asked for ${args.effort} effort, and the session says ${noted.effort}`];
    // A name such as "opus" stands for the full one. A host that falls back to another model does not say so in its reply.
    const fallback = seen.models.find((name) => !name.includes(noted.requested_model));
    if (fallback) return ['void', `this run asked for ${noted.requested_model}, and the session says ${fallback}`];
    const wrong = offered && CAPABILITIES.find((name) => offered[name] !== CAPABLE[name]);
    if (wrong) return ['void', `the host ${offered[wrong] ? 'offers' : 'does not offer'} ${wrong}, against what this run asked for`];
    noted.id = session.id;
    noted.cost_usd = out.cost_usd; // Claude Code reports a running total for the session
    addTo(record.assistant.models, out.models);
    addTo(record.assistant.references_opened, out.reply.skill_files_read.filter((name) => !name.endsWith('SKILL.md')));
    record.assistant.tools_offered = out.tools;
    record.assistant.skills_listed = out.skills;
    record.turns.push({ n, person: message.text, source: message.source, new_session: opens && n > 1, person_changes: personChanges, assistant: out.reply });
    console.error(`${scenario.id} ${arm.name}: message ${n} answered, ${out.reply.text.length} characters`);

    if (opens) {
      const expected = arm.skills.map((skill) => skill.name);
      const stored = session.host.stored(session);
      if (n > 1) noted.received = received(sent, given, stored.beginning);
      if (noted.received?.earlier_messages) return ['void', `the session from message ${n} already held an earlier message`];
      const loaded = [...new Set([...stored.skills, ...out.skills_called])];
      noted.skills_loaded = loaded.filter((name) => expected.includes(name));
      const missing = mustLoad(arm).filter((name) => !loaded.includes(name));
      if (missing.length) return ['void', `the session from message ${n} did not load ${missing.join(', ')}`];
    }
    // Built-in skills are part of Claude Code for every arm, so using one is noted and not a void run.
    addTo(noted.other_skills, out.skills_called.filter((name) => !arm.skills.some((skill) => skill.name === name)));

    // A closing message still gets its reply: what the assistant does after a goodbye is part of the test.
    if (message.ended) {
      record.ended_by = 'person';
      return ['executed', null];
    }
  }
  record.ended_by = 'limit';
  return ['executed', null];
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
    ...turn.assistant.pages.map(({ url, by, opened }) => `_${opened === null ? 'Asked for a page, and the host does not say whether it opened' : opened ? 'Opened' : 'Could not open'}${by ? ` (agent ${by})` : ''}: ${url}_`),
    ...turn.assistant.agents.map((agent) => `_Agent ${agent.id} (${agent.type ?? 'type not reported'}${agent.started_by ? `, started by ${agent.started_by}` : ''}), ${agent.tokens ?? 'unreported'} tokens, ${((agent.duration_ms ?? 0) / 1000).toFixed(0)} seconds. It was told:_\n\n${quoted(agent.brief ?? '(not reported by the host)')}\n\n_It returned:_\n\n${quoted(agent.result ?? '')}`),
    ...turn.assistant.files.map((file) => `_Saved \`${file.path}\` (${file.change}):_\n\n${quoted(file.content)}`),
    ...turn.assistant.empty_folders.map((name) => `_Created the empty folder \`${name}\`._`),
    ...turn.assistant.deleted.map((name) => `_Deleted \`${name}\`._`),
    ...turn.assistant.failed_writes.map((name) => `_Failed to write \`${name}\`._`),
    ...turn.assistant.partly_failed.map(({ path: name, text }) => `_One change to \`${name}\` failed:_\n\n${quoted(text)}`),
    turn.assistant.not_reported?.length && `_The host does not report: ${turn.assistant.not_reported.join(', ')}._`,
  ].filter(Boolean).join('\n\n'));
  return `${[head, ...start, ...body].join('\n\n')}\n`;
}

// `aside` holds what a host needs for itself and the partner should not find.
await withEmptyFolder((aside) => withEmptyFolder(async (folder) => {
  try {
    [record.status, record.reason] = await converse(folder, aside);
  } catch (error) {
    record.reason = error.message;
  }
  setWritable(folder, true); // So that it can be removed.
  record.assistant.cost_usd = record.assistant.sessions.some((session) => session.cost_usd === null) ? null
    : record.assistant.sessions.reduce((sum, session) => sum + session.cost_usd, 0);
  record.finished_at = new Date().toISOString();
  // The scenario is named by whoever started the run, and the gates and judges look for it there.
  const clean = { ...redact(record, [[folder, '<folder>'], [aside, '<beside the folder>']]), scenario: record.scenario };
  writeJson(path.join(runDir, 'transcript.json'), clean);
  fs.writeFileSync(path.join(runDir, 'transcript.md'), readable(clean));
  if (clean.status !== 'executed') console.error(`${clean.status}: ${clean.reason}`);
}));
console.log(path.relative(process.cwd(), runDir));
process.exitCode = record.status === 'executed' ? 0 : 1;
