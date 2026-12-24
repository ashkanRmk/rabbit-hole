// Codex as the partner's host: how it is held to the person's folder, and what its output says was done.
//
// Where each part comes from. **No live session has confirmed any of it as a partner**; Codex was not available when
// this was written (2026-12-24). When it is, compare the files in `raw/` of the first run with this list.
// - Confirmed by the activation test (0.179.0): `exec --json` with a prompt on stdin, the `agent_message`,
//   `command_execution`, `turn.completed` and `turn.failed` events, `--disable apps` and `--disable plugins`.
// - From `--help`: `-s workspace-write`, `resume <id>`, `--ignore-rules`, `codex sandbox`.
// - From the documentation: every `-c` key below, `$name` to start a skill, and that a resumed session needs its
//   sandbox named again only to change it.
// - From the published source of 0.179.0: the fields of `file_change`, `web_search` and `collab_tool_call`
//   (codex-rs/exec/src/exec_events.rs), the stored session with its `turn_context` and `<skill>` blocks
//   (codex-rs/history, codex-rs/ext/skills), that tokens are counted from the start of a session, and that a login
//   behind a symbolic link is renewed in its own place.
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

export function flags(capabilities, model, folder) {
  return [
    'exec', '--ignore-user-config', '--ignore-rules', '--skip-git-repo-check', '-s', modeFor(capabilities),
    ...OFF.flatMap((name) => ['--disable', name]),
    ...(capabilities.agents ? [] : ['--disable', 'multi_agent', '--disable', 'multi_agent_v2']),
    ...settings([...LIMITS, 'skills.bundled.enabled=false', `agents.enabled=${capabilities.agents}`, `web_search="${capabilities.web ? 'live' : 'disabled'}"`]),
    '-C', folder, '--json', '-m', model,
  ];
}

// A session gets a Codex folder of its own with only the login in it: no instructions, skills, settings or memory of
// this machine, and no way to find another session. `aside` is a throwaway folder beside the person's.
export async function open({ capabilities, model, folder, aside }) {
  const home = path.join(aside, `home-${randomHex(3)}`);
  const codexHome = path.join(home, '.codex');
  fs.mkdirSync(codexHome, { recursive: true });
  const login = process.env.CODEX_HOME ?? path.join(os.homedir(), '.codex');
  // Links, so that a login that is renewed is renewed for the owner too, by one session at a time.
  for (const name of ['auth.json', 'auth.lock']) fs.symlinkSync(path.join(login, name), path.join(codexHome, name));
  const env = { ...childEnv(), HOME: home, CODEX_HOME: codexHome };
  const sandbox = await trySandbox({ capabilities, env, aside });
  return { id: null, flags: flags(capabilities, model, folder), codexHome, env, capabilities, folder, sandbox };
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

export async function send(session, message, { folder, saveAs }) {
  const events = jsonLines(await run('codex', [...session.flags, ...(session.id ? ['resume', session.id] : []), '-'], { input: message, cwd: folder, env: session.env, saveAs }));
  session.id ??= events.find((event) => event.type === 'thread.started')?.thread_id ?? null;
  const file = session.id && sessionFile(session);
  if (!file) throw new Error('Codex stored no session, so the harness cannot tell what it was allowed to write');
  fs.copyFileSync(file, `${saveAs}.session`);
  session.entries = jsonLines(read(file));
  checkLimits(session);
  return events;
}

function sessionFile({ codexHome, id }) {
  const name = listFiles(codexHome, (entry) => entry !== 'sessions' && !entry.startsWith(`sessions${path.sep}`)).find((entry) => entry.endsWith(`${id}.jsonl`));
  return name && path.join(codexHome, name);
}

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

// Codex does not say what it offers, so nothing can be compared with what the run asked for.
export const offered = () => null;

function skillsShown(entries) {
  const catalogs = entries.filter((entry) => entry.type === 'response_item' && entry.payload.role === 'developer').map(textOf).filter((text) => text.includes('### Available skills'));
  return [...new Set(catalogs.flatMap((text) => [...text.split('### Available skills')[1].split(/^###/m)[0].matchAll(/^- ([\w:.-]*[\w-])/gm)].map(([, name]) => name)))];
}

// A command that only looks, such as `ls` on a folder that is not there, cannot be a write that failed.
const LOOKS = /^(?:ls|cat|head|tail|rg|grep|find|pwd|wc|stat|test|\[|file|tree|echo|true|cd|sort|sed -n)\b|^\[/;
function onlyLooks(command) {
  const inner = command.replace(/^\S*sh -l?c\s+/, '').replace(/^(['"])([\s\S]*)\1$/, '$2');
  if (/>/.test(inner.replace(/\d?>\s*(?:&\d|\/dev\/null)/g, '')) || /-delete|-exec|\btee\b|`|\$\(/.test(inner)) return false;
  return inner.split(/&&|\|\||[;|\n]/).map((part) => part.trim()).filter(Boolean).every((part) => LOOKS.test(part));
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
  const failed = unique(changes.filter((change) => change.failed).map((change) => change.path));
  const commands = of('command_execution');
  const collab = of('collab_tool_call'); // Any of these means that there was an agent, also when none is named.
  const agents = collab.filter((item) => item.tool === 'spawn_agent').flatMap((item) => item.receiver_thread_ids.map((id) => ({ id, brief: item.prompt ?? null, failed: item.status === 'failed' })));
  const states = Object.assign({}, ...collab.map((item) => item.agents_states ?? {}));
  const web = of('web_search');

  const skills = skillsShown(session.entries);
  const others = skills.filter((name) => !fs.existsSync(path.join(folder, INSTALLED_IN, 'skills', name)));
  const unlisted = !skills.length && fs.existsSync(path.join(folder, INSTALLED_IN, 'skills')); // The installed ones should be there.
  // A resumed session brings its count along, so each reply reports the total since the session began.
  const earlier = session.output_tokens ?? 0;
  session.output_tokens = end.usage?.output_tokens ?? earlier;
  const connectors = unique(of('mcp_tool_call').map((item) => item.server));
  return {
    from_machine: unlisted ? 'the session does not show which skills it was given, so nobody can tell whether others were there' : others.length ? `the session showed skills of this machine: ${others.join(', ')}` : connectors.length ? `the session used a connector: ${connectors.join(', ')}` : null,
    tools: null, skills, cost_usd: null, models: unique(session.entries.filter((entry) => entry.type === 'turn_context').map((entry) => entry.payload.model)),
    // Started without its name, a skill is read like any other file.
    skills_called: unique(commands.flatMap((item) => [...item.command.matchAll(/\.agents\/skills\/([\w-]+)\/SKILL\.md/g)].map(([, name]) => name))),
    reply: {
      text: of('agent_message').map((item) => item.text.trim()).filter(Boolean).join('\n\n'),
      tools: items.filter((item) => !['agent_message', 'reasoning', 'error', 'todo_list'].includes(item.type))
        .map((item) => ({ name: item.tool ?? item.type, target: item.command ?? item.query ?? item.changes?.map((change) => change.path).join(', ') ?? null })),
      agents: agents.map(({ id, brief, failed: broke }, i) => ({
        id: `${n}.${i + 1}`, type: null, page_reader: false, started_by: null, background: null, status: broke ? 'failed' : states[id]?.status ?? 'unknown',
        brief, result: states[id]?.message ?? null, tokens: null, duration_ms: null, tools: [], wrote: [], failed_writes: [],
      })),
      searches: web.filter((item) => item.action?.type === 'search').map((item) => ({ query: item.query, by: null, found: unique((item.results ?? []).map((result) => result.url).filter(Boolean)), answer: null })),
      // Whether the page opened is not reported, so it is neither true nor false.
      pages: web.filter((item) => item.action?.type === 'open_page').map((item) => ({ url: item.action.url ?? item.query, by: null, opened: null, answer: null })),
      skill_files_read: unique(commands.flatMap((item) => [...item.command.matchAll(/\.agents\/skills\/([\w./-]+\.md)/g)].map(([, name]) => name))),
      failed_writes: failed.filter((name) => !reached(name)), partly_failed: [],
      written_outside: worked.filter((name) => ['..', '.claude', '.agents', '.codex'].includes(name.split(path.sep)[0])),
      permission_denials: commands.filter((item) => item.status === 'declined').map((item) => item.command),
      output_tokens: session.output_tokens - earlier,
      not_reported: [
        collab.length && 'agents', web.length && 'web results',
        (failed.some(reached) || commands.some((item) => item.status !== 'completed' && !onlyLooks(item.command))) && 'failed writes',
      ].filter(Boolean),
    },
  };
}
