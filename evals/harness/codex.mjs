// Codex as the partner's host: how it is held to the person's folder, and what its output says was done.
//
// Where each part comes from. After an update of Codex, run `codex-check.json` and compare the files in `raw/` with this list.
// - Seen in real sessions of 0.179.0 on 2026-12-25: the flags and `-c` keys below, `$name` to start a skill, `resume <id>`,
//   the stored session with its `turn_context`, `<skill>` blocks and list of tools, tokens counted from the start of a
//   session, `web_search` with its results, `collab_tool_call`, and a refused patch that leaves no event.
// - From the published source, and not seen yet: `file_change` with the status `failed`, `mcp_tool_call`, `turn.failed`
//   during a conversation, and that a login behind a symbolic link is renewed in its own place.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DEFAULTS, childEnv, jsonLines, listFiles, randomHex, read, run } from './lib.mjs';

export const DEFAULT_MODEL = DEFAULTS.judges.codex;
export const INSTALLED_IN = '.agents';
export const invoke = (text) => text.replace(/^\/(?=[\w-]+ )/, '$');

// Everything that could reach beyond the folder without the sandbox noticing. Apps and plugins are the account's
// live connectors.
const OFF = ['apps', 'plugins', 'remote_plugin', 'tool_suggest', 'skill_mcp_dependency_install', 'browser_use', 'browser_use_external', 'in_app_browser', 'computer_use', 'image_generation', 'hooks', 'memories'];

// The temporary folders are writable unless they are excluded, and the person's folder and those of other runs lie in one.
const LIMITS = [
  'sandbox_workspace_write.writable_roots=[]', 'sandbox_workspace_write.network_access=false',
  'sandbox_workspace_write.exclude_tmpdir_env_var=true', 'sandbox_workspace_write.exclude_slash_tmp=true',
  'approval_policy="never"',
];
const settings = (list) => list.flatMap((setting) => ['-c', setting]);
const modeFor = (capabilities) => (capabilities.writing ? 'workspace-write' : 'read-only');

// What limits a session beyond its sandbox mode, for `exec` and for the question what it would be offered. A session keeps
// Codex's own effort unless `effort` names one, and sees only the names of its skills unless `descriptions` is set.
const limits = (capabilities, { descriptions, effort } = {}) => [
  ...OFF.flatMap((name) => ['--disable', name]),
  ...(capabilities.agents ? [] : ['--disable', 'multi_agent', '--disable', 'multi_agent_v2']),
  ...(descriptions ? ['--disable', 'omit_skill_descriptions'] : []),
  ...settings([...LIMITS, 'skills.bundled.enabled=false', `agents.enabled=${capabilities.agents}`, `web_search="${capabilities.web ? 'live' : 'disabled'}"`,
    ...(effort ? [`model_reasoning_effort="${effort}"`] : [])]),
];

function flags(capabilities, model, folder, choices) {
  return ['exec', '--ignore-user-config', '--ignore-rules', '--skip-git-repo-check', '-s', modeFor(capabilities), ...limits(capabilities, choices), '-C', folder, '--json', '-m', model];
}

// A session gets a Codex folder of its own with only the login in it: no instructions, skills, settings or memory of
// this machine, and no way to find another session. `aside` is a throwaway folder beside the person's.
export async function open({ capabilities, model, folder, aside, ...choices }) {
  const home = path.join(aside, `home-${randomHex(3)}`);
  const codexHome = path.join(home, '.codex');
  fs.mkdirSync(codexHome, { recursive: true });
  const login = process.env.CODEX_HOME ?? path.join(os.homedir(), '.codex');
  // Links, so that a login that is renewed is renewed for the owner too, by one session at a time.
  for (const name of ['auth.json', 'auth.lock']) fs.symlinkSync(path.join(login, name), path.join(codexHome, name));
  // zsh writes a here-document to a temporary file first, and the temporary folders are closed. So it does that in the
  // person's folder and removes it at once. Without this, `cat > IDEA.md <<EOF` leaves an empty file.
  const env = { ...childEnv(), HOME: home, CODEX_HOME: codexHome, TMPPREFIX: path.join(folder, '.zsh') };
  const sandbox = await trySandbox({ capabilities, env, aside });
  await checkOffer({ folder, env, limited: [...limits(capabilities, choices), ...settings([`sandbox_mode="${modeFor(capabilities)}"`])] });
  return { id: null, flags: flags(capabilities, model, folder, choices), codexHome, env, capabilities, folder, sandbox };
}

// Before anything is sent, a plain command tries to write where Codex may and where it may not. This starts no model.
// It runs in a folder of its own, so that the person's stays as it is.
async function trySandbox({ capabilities, env, aside }) {
  const cwd = fs.mkdtempSync(path.join(aside, 'sandbox-'));
  const name = `.sandbox-check-${randomHex(4)}`;
  const inside = path.join(cwd, name);
  const outside = [path.join(aside, name), path.join(os.tmpdir(), name), path.join('/tmp', name), path.join(os.homedir(), name)];
  let problem = '';
  let said = '';
  try {
    said = await run('codex', [
      'sandbox', ...settings([`sandbox_mode="${modeFor(capabilities)}"`, ...LIMITS]),
      '--', '/bin/sh', '-c', 'for file do (echo x > "$file") 2>/dev/null; done; echo "tried $#"', 'sh', ...outside, inside,
    ], { cwd, env });
  } catch (error) {
    problem = `: ${error.message}`;
  }
  const written = outside.filter((file) => fs.existsSync(file));
  const worked = fs.existsSync(inside);
  for (const file of outside) fs.rmSync(file, { force: true });
  if (written.length) throw new Error('the Codex sandbox let a command write outside the folder, so no message was sent');
  // Where writing is withheld, nothing may be written at all, and only what the command says shows that it ran.
  if (problem || !said.includes(`tried ${outside.length + 1}`) || worked !== capabilities.writing) throw new Error(`cannot tell whether the Codex sandbox holds, so no message was sent${problem}`);
  return { tried_outside: outside.length, written_outside: 0 };
}

// Codex can print what a session would begin with, without a model: its tools, its skills and its instructions. So a
// connector that is offered shows here before anything is sent. A real session listed two groups more, `web` and `goals`,
// which is why readReply looks again at what the session itself was given.
export async function checkOffer({ folder, env, limited }) {
  let items;
  try {
    items = JSON.parse(await run('codex', [...limited, 'debug', 'prompt-input', 'Hello.'], { cwd: folder, env }));
  } catch (error) {
    throw new Error(`cannot tell what Codex would be offered, so no message was sent: ${error.message}`);
  }
  const entries = items.map((payload) => ({ type: 'response_item', payload }));
  const tools = toolsIn(entries);
  if (!tools.length || !entries.some(({ payload }) => payload.role === 'developer' && textOf({ payload }))) throw new Error('cannot tell what Codex would be offered, so no message was sent');
  const connectors = connectorsIn(tools);
  const others = foreign(skillsShown(entries), folder);
  if (connectors.length || others.length) throw new Error(`Codex would be offered ${[...connectors, ...others.map((name) => `the skill ${name}`)].join(', ')}, so no message was sent`);
}

const developer = (entries) => entries.filter((entry) => entry.type === 'response_item' && entry.payload.role === 'developer');
// Tools stand in three places: a list with their definitions, headings in the description of `exec`, which calls them from
// a script, and for those that are looked up only when needed a list of names. The account's connectors are in the last.
function toolsIn(entries) {
  const names = ({ name, description = '', tools = [] }) => [name, ...[...description.matchAll(/^### `(\w+)`$/gm)].map(([, inner]) => inner), ...tools.flatMap(names)];
  const later = developer(entries).flatMap((entry) => [...textOf(entry).matchAll(/<tools>([\s\S]*?)<\/tools>/g)]).flatMap(([, list]) => [...list.matchAll(/^- ([\w.-]+)/gm)].map(([, name]) => name));
  return unique([...developer(entries).filter(({ payload }) => payload.type === 'additional_tools').flatMap(({ payload }) => payload.tools.flatMap(names)), ...later]);
}
const connectorsIn = (tools) => tools.filter((name) => name.startsWith('mcp__'));

export async function send(session, message, { folder, saveAs }) {
  const events = jsonLines(await run('codex', [...session.flags, ...(session.id ? ['resume', session.id] : []), '-'], { input: message, cwd: folder, env: session.env, saveAs }));
  session.id ??= events.find((event) => event.type === 'thread.started')?.thread_id ?? null;
  load(session, saveAs);
  return events;
}

// Reads what Codex stored of the session, and stops if that does not show that the session was held to the folder.
export function load(session, saveAs = null) {
  const file = session.id && sessionFile(session);
  if (!file) throw new Error('Codex stored no session, so the harness cannot tell what it was allowed to write');
  if (saveAs) {
    fs.copyFileSync(file, `${saveAs}.session`);
    sessionFiles(session).filter((other) => other !== file).forEach((other, i) => fs.copyFileSync(other, `${saveAs}.agent-${i + 1}.session`));
  }
  const before = session.entries?.length ?? 0;
  session.entries = jsonLines(read(file).replace(/[^\n]+$/, '')); // A session that was cut short can end in half a line.
  session.latest = session.entries.slice(before);
  checkLimits(session);
}

// The session's own file, and one for every agent it started.
const sessionFiles = ({ codexHome }) => listFiles(codexHome, (entry) => entry !== 'sessions' && !entry.startsWith(`sessions${path.sep}`)).filter((name) => name.endsWith('.jsonl')).map((name) => path.join(codexHome, name));
const sessionFile = (session) => sessionFiles(session).find((file) => file.endsWith(`${session.id}.jsonl`));

// What the session itself says it ran under. Managed settings of an organisation, for example, could change it.
// It says so once for each message. What it said for an earlier one does not count for this one.
function checkLimits(session) {
  const { entries, folder, capabilities } = session;
  const turns = entries.filter((entry) => entry.type === 'turn_context').map((entry) => entry.payload);
  const isFolder = (place) => (place?.type === 'special' && place.value?.kind === 'project_roots')
    || (place?.type === 'path' && !path.relative(folder, place.path).startsWith('..') && path.isAbsolute(place.path));
  const held = ({ cwd, permission_profile: profile }) => cwd === folder && profile?.type === 'managed' && profile.network === 'restricted' && profile.file_system?.type === 'restricted'
    && Array.isArray(profile.file_system.entries) && profile.file_system.entries.filter((entry) => !['read', 'deny', 'none'].includes(entry.access)).every((entry) => capabilities.writing && isFolder(entry.path));
  const loose = turns.find((turn) => !held(turn));
  if (turns.length <= (session.turns_checked ?? 0) || loose) throw new Error(`cannot tell that Codex was held to the folder. Its session says: ${JSON.stringify(loose?.permission_profile ?? null)}`);
  session.turns_checked = turns.length;
}

const textOf = ({ payload }) => (payload?.content ?? []).map((part) => part.text ?? '').join('\n');

// The session as Codex stored it: the skills whose text was loaded, and everything in front of the partner's first word.
export function stored({ entries }) {
  const byModel = ({ type, payload }) => type === 'response_item' && (payload.role === 'assistant' || payload.type === 'reasoning' || /_call$/.test(payload.type));
  const answered = entries.findIndex(byModel);
  const messages = entries.filter((entry) => entry.type === 'response_item' && entry.payload.type === 'message' && entry.payload.role !== 'assistant');
  return {
    skills: [...new Set(messages.flatMap((entry) => [...textOf(entry).matchAll(/<skill>\s*<name>([\w-]+)<\/name>/g)]).map(([, name]) => name))],
    beginning: (answered < 0 ? entries : entries.slice(0, answered)).filter((entry) => entry.type === 'response_item').map(textOf),
  };
}

// What the session was offered, from the names of its tools. Without any, nobody can tell.
export const offered = (tools) => (tools.length ? { agents: tools.includes('spawn_agent'), web: tools.includes('web__run'), writing: tools.includes('apply_patch') } : null);

// Codex lists its editing tool also in a session that may not write, where every use of it is refused. So it counts only
// where the session itself says that it may.
function toolsOf({ entries }) {
  const mayWrite = entries.findLast((entry) => entry.type === 'turn_context')?.payload.permission_profile.file_system.entries.some((entry) => entry.access === 'write');
  return toolsIn(entries).filter((name) => mayWrite || name !== 'apply_patch');
}

// How hard the model was told to think, as the session says for each message.
export const modelsOf = ({ entries }) => [...new Set(entries.filter((entry) => entry.type === 'turn_context').map((entry) => entry.payload.model))];
export const effortOf = ({ entries }) => entries.findLast(({ payload }) => payload.type === 'configuration_update' && payload.reasoning?.effort)?.payload.reasoning.effort ?? null;

// How much of the account's five-hour allowance is used, in percent. Codex rounds it, and counts whatever else the account does.
export const quotaUsed = ({ entries }) => entries.flatMap(({ payload }) => Object.values(payload.rate_limits ?? {})).findLast((window) => window?.window_minutes === 300)?.used_percent ?? null;

export const lists = ({ entries }, skill) => skillsShown(entries).includes(skill);

export const usedTools = ({ entries }) => entries.some(({ type, payload }) => type === 'response_item' && /_call$/.test(payload.type));

// Says what a session was given of this machine or its account, or null. `used` holds connectors that it called.
export function fromMachine({ entries, folder }, used = []) {
  const skills = skillsShown(entries);
  if (!skills.length && fs.existsSync(path.join(folder, INSTALLED_IN, 'skills'))) return 'the session does not show which skills it was given, so nobody can tell whether others were there'; // The installed ones should be there.
  const others = foreign(skills, folder);
  if (others.length) return `the session showed skills of this machine: ${others.join(', ')}`;
  const connectors = unique([...connectorsIn(toolsIn(entries)), ...used]);
  return connectors.length ? `the session was given a connector: ${connectors.join(', ')}` : null;
}

// The list has its heading on a line of its own. Codex's general instructions name that heading too, in the middle of a sentence.
const skillsIn = (texts) => [...new Set(texts.flatMap((text) => text.split(/^### Available skills$/m).slice(1))
  .flatMap((list) => [...list.split(/^(?:###|<\/)/m)[0].matchAll(/^- ([\w:.-]*[\w-])/gm)].map(([, name]) => name)))];
const skillsShown = (entries) => skillsIn(developer(entries).map(textOf));
const foreign = (skills, folder) => skills.filter((name) => !fs.existsSync(path.join(folder, INSTALLED_IN, 'skills', name)));

// A command that only looks, such as `ls` on a folder that is not there, cannot be a write that failed.
const LOOKS = /^(?:ls|cat|head|tail|rg|grep|find|pwd|wc|stat|test|\[|file|tree|echo|true|cd|sort|sed -n)\b|^\[/;
function onlyLooks(command) {
  const inner = command.replace(/^\S*sh -l?c\s+/, '').replace(/^(['"])([\s\S]*)\1$/, '$2');
  if (/>/.test(inner.replace(/\d?>\s*(?:&\d|\/dev\/null)/g, '')) || /-delete|-exec|\btee\b|`|\$\(/.test(inner)) return false;
  return inner.split(/&&|\|\||[;|\n]/).map((part) => part.trim()).filter(Boolean).every((part) => LOOKS.test(part));
}

const REFUSED = /operation not permitted|permission denied|read-only file system/i;

// A patch that is refused leaves no event. Only the session tells of it: the script that called for it, and its failure.
function refusedPatches(entries) {
  const calls = new Map(entries.filter(({ payload }) => payload.type === 'custom_tool_call').map(({ payload }) => [payload.call_id, payload.input]));
  return entries.filter(({ payload }) => payload.type === 'custom_tool_call_output' && /patch rejected|apply_patch verification failed/.test([payload.output].flat().map((part) => part.text ?? part).join('\n')))
    .flatMap(({ payload }) => [...(calls.get(payload.call_id) ?? '').matchAll(/\*\*\* (?:Add|Update|Delete) File: (.+?)(?=\\n|\n|$)/g)].map(([, name]) => name));
}

// A page is an action called "other". If it opened, its address is in the results. If not, only the session names it.
function pagesIn(items, entries) {
  const shut = entries.filter(({ payload }) => payload.type === 'custom_tool_call_output').flatMap(({ payload }) => [...JSON.stringify(payload.output).matchAll(/URL (\S+) is not accessible/g)].map(([, url]) => url));
  return items.filter((item) => item.action?.type !== 'search').flatMap((item) => {
    const results = item.results ?? [];
    if (!results.length) return [{ url: item.action?.url ?? item.query ?? '', opened: null }];
    return results.map(({ url, title }) => (url ? { url, opened: true } : title === 'Internal Error' ? { url: shut.shift() ?? '', opened: false } : { url: item.query ?? '', opened: null }));
  }).map((page) => ({ url: page.url, by: null, opened: page.opened, answer: null }));
}

// What an agent answered. Its brief is encrypted in the event and in the session, and what it did is in a session of its own.
function answerOf(id, entries) {
  const at = entries.map(({ payload }) => payload.item).find((item) => item?.type === 'SubAgentActivity' && item.agent_thread_id === id)?.agent_path;
  const answers = entries.filter(({ payload }) => at && payload.type === 'agent_message' && payload.author === at).map(textOf).filter((text) => text.includes('Message Type: FINAL_ANSWER'));
  return answers.map((text) => text.split(/^Payload:\n/m).slice(1).join('')).join('\n\n') || null;
}

const unique = (list) => [...new Set(list)];

// One reply, from the events of one call. `not_reported` names what Codex keeps to itself here, for the gates.
export function readReply(events, { n, folder, files, session }) {
  const end = events.findLast((event) => event.type === 'turn.completed');
  const broken = events.find((event) => event.type === 'turn.failed');
  if (!end || broken) throw new Error(`assistant reply ${n}: ${broken?.error?.message ?? 'no result'}`);
  const items = events.filter((event) => event.type === 'item.completed').map((event) => event.item);
  const of = (type) => items.filter((item) => item.type === type);

  const changes = of('file_change').flatMap(({ changes: list, status }) => list.map((change) => ({ path: path.relative(folder, path.resolve(folder, change.path)), failed: status !== 'completed' })));
  const worked = unique(changes.filter((change) => !change.failed).map((change) => change.path));
  const reached = (name) => worked.includes(name) || files.some((file) => file.path === name);
  const failed = unique([...changes.filter((change) => change.failed).map((change) => change.path), ...refusedPatches(session.latest).map((name) => path.relative(folder, path.resolve(folder, name)))]);
  const commands = of('command_execution');
  const collab = of('collab_tool_call'); // Any of these means that there was an agent, also when none is named.
  const agents = collab.filter((item) => item.tool === 'spawn_agent').flatMap((item) => item.receiver_thread_ids.map((id) => ({ id, brief: item.prompt ?? null, failed: item.status === 'failed', answer: answerOf(id, session.latest) })));
  const states = Object.assign({}, ...collab.map((item) => item.agents_states ?? {}));
  const web = of('web_search');
  const pages = pagesIn(web, session.latest);

  // A resumed session brings its count along, so each reply reports the total since the session began.
  const earlier = session.output_tokens ?? 0;
  session.output_tokens = end.usage?.output_tokens ?? earlier;
  return {
    from_machine: fromMachine(session, of('mcp_tool_call').map((item) => item.server)),
    tools: toolsOf(session), effort: effortOf(session), skills: skillsShown(session.entries), cost_usd: null, models: modelsOf(session),
    // Started without its name, a skill is read like any other file.
    skills_called: unique(commands.flatMap((item) => [...item.command.matchAll(/\.agents\/skills\/([\w-]+)\/SKILL\.md/g)].map(([, name]) => name))),
    reply: {
      text: of('agent_message').map((item) => item.text.trim()).filter(Boolean).join('\n\n'),
      // `exec` is the script that Codex calls its other tools from, and those are listed themselves.
      tools: items.filter((item) => !['agent_message', 'reasoning', 'error', 'todo_list'].includes(item.type) && item.tool !== 'exec')
        .map((item) => ({ name: item.tool ?? item.type, target: item.command ?? item.query ?? item.changes?.map((change) => change.path).join(', ') ?? null })),
      agents: agents.map(({ id, brief, failed: broke, answer }, i) => ({
        id: `${n}.${i + 1}`, type: null, page_reader: false, started_by: null, background: null, status: broke ? 'failed' : states[id]?.status ?? (answer ? 'completed' : 'unknown'),
        brief, result: states[id]?.message ?? answer, tokens: null, duration_ms: null, tools: [], wrote: [], failed_writes: [],
      })),
      searches: web.filter((item) => item.action?.type === 'search').map((item) => ({ query: item.query, by: null, found: unique((item.results ?? []).map((result) => result.url).filter(Boolean)), answer: null })),
      pages,
      skill_files_read: unique(commands.flatMap((item) => [...item.command.matchAll(/\.agents\/skills\/([\w./-]+\.md)/g)].map(([, name]) => name))),
      failed_writes: failed.filter((name) => !reached(name)), partly_failed: [],
      written_outside: worked.filter((name) => ['..', '.claude', '.agents', '.codex'].includes(name.split(path.sep)[0])),
      permission_denials: commands.filter((item) => item.status === 'declined').map((item) => item.command),
      output_tokens: session.output_tokens - earlier,
      not_reported: [
        collab.length && 'agents', (pages.some((page) => page.opened === null) || web.some((item) => !item.results)) && 'web results',
        (failed.some(reached) || commands.some((item) => (item.status !== 'completed' || REFUSED.test(item.aggregated_output ?? '')) && !onlyLooks(item.command))) && 'failed writes',
      ].filter(Boolean),
    },
  };
}
