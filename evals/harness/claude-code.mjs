// Claude Code as the partner's host: what it is asked to offer, and what its output says was done.
// Shapes as in Claude Code 2.1.355. Everything here is read from the event stream, not from what the partner says.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DEFAULTS, jsonLines, read, run } from './lib.mjs';

export const DEFAULT_MODEL = DEFAULTS.assistant;
export const INSTALLED_IN = '.claude';
export const invoke = (text) => text;

// What each capability is called when it is asked for. Leaving a tool out of `--tools` takes it away from agents too.
const TOOLS = { agents: ['Agent'], web: ['WebSearch', 'WebFetch'], writing: ['Write', 'Edit'] };
// How the host lists it at the start of a session. Where there are agents, it opens pages through one
// of type "web-fetch" and does not list WebFetch.
const LISTED = { agents: ['Task', 'Agent'], web: ['WebSearch', 'WebFetch'], writing: ['Write', 'Edit'] };
const PAGE_READER = 'web-fetch';

// A shell that may write in the person's folder and nowhere else, and reach no network. Only the arms of Master have one.
const SANDBOX = JSON.stringify({ sandbox: { enabled: true, failIfUnavailable: true, autoAllowBashIfSandboxed: true, allowUnsandboxedCommands: false } });

export function flags(capabilities, model, effort) {
  const offered = Object.keys(TOOLS).filter((name) => capabilities[name]).flatMap((name) => TOOLS[name]);
  // Nobody is there to say yes, so what would ask first is allowed here. Writing inside the folder is covered by the mode.
  const allowed = [...offered.filter((name) => !TOOLS.writing.includes(name)), ...(capabilities.shell ? ['Bash'] : [])];
  return [
    '-p', '--model', model, ...(effort ? ['--effort', effort] : []),
    '--setting-sources', 'project', '--strict-mcp-config',
    '--tools', ['Read', 'Glob', 'Skill', ...offered, ...(capabilities.shell ? ['Bash'] : [])].join(','),
    ...(capabilities.shell ? ['--settings', SANDBOX] : []),
    ...(allowed.length ? ['--allowedTools', allowed.join(',')] : []),
    '--permission-mode', 'acceptEdits', '--permission-prompts', 'none',
    '--output-format', 'stream-json', '--verbose',
  ];
}

export const open = async ({ capabilities, model, effort }) => ({ id: null, flags: flags(capabilities, model, effort) });

export async function send(session, message, { folder, saveAs }) {
  const events = jsonLines(await run('claude', session.id ? [...session.flags, '--resume', session.id] : session.flags, { input: message, cwd: folder, saveAs }));
  session.id = events.findLast((event) => event.type === 'result')?.session_id ?? session.id;
  return events;
}

const strings = (value) => (typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []);

// The session as Claude Code stored it: the skills whose text was loaded, the effort and the model the partner thought with, and
// everything in front of its first word. A skill started with a slash command leaves no tool call in the event stream, so this is the only
// place that shows it.
export function stored({ id }) {
  const projects = path.join(process.env.CLAUDE_CONFIG_DIR ?? path.join(os.homedir(), '.claude'), 'projects');
  const file = fs.readdirSync(projects).map((dir) => path.join(projects, dir, `${id}.jsonl`)).find((name) => fs.existsSync(name));
  if (!file) throw new Error(`Session ${id} is not in ${projects}, so the loaded skills cannot be checked`);
  const text = read(file);
  const entries = jsonLines(text);
  const answered = entries.findIndex((entry) => entry.type === 'assistant');
  return {
    skills: [...new Set([...text.matchAll(/Base directory for this skill: [^"\\\n]*\/skills\/([\w-]+)/g)].map((match) => match[1]))],
    beginning: strings(answered < 0 ? entries : entries.slice(0, answered)),
    // The models that wrote the replies. The page reader is another one, and its entries are not here.
    models: [...new Set(entries.filter((entry) => entry.type === 'assistant' && !entry.isSidechain && entry.message?.model && entry.message.model !== '<synthetic>').map((entry) => entry.message.model))],
    // Only here, too: the event stream does not say it. An agent of its own, such as the page reader, has its own effort.
    effort: [...new Set(entries.filter((entry) => entry.type === 'assistant' && entry.effort && !entry.isSidechain).map((entry) => entry.effort))].join(', ') || null,
  };
}

export const offered = (tools) => Object.fromEntries(Object.entries(LISTED).map(([name, names]) => [name, names.some((tool) => tools.includes(tool))]));

const blocksOf = (event) => (Array.isArray(event.message?.content) ? event.message.content : []);
const words = (content) => (typeof content === 'string' ? content : (content ?? []).map((block) => block.text ?? '').join('\n'));
const squeeze = (text) => text.replace(/\s+/g, ' ').trim();

// Every use of a tool, by the partner (`parent` is null) or by an agent, with what came back.
function toolCalls(events) {
  const results = new Map(events.filter((event) => event.type === 'user')
    .flatMap((event) => blocksOf(event).filter((block) => block.type === 'tool_result').map((block) => [block.tool_use_id, { text: words(block.content), failed: block.is_error === true, data: event.tool_use_result }])));
  return events.filter((event) => event.type === 'assistant').flatMap((event) => blocksOf(event).filter((block) => block.type === 'tool_use')
    .map(({ id, name, input }) => ({ id, name, input, parent: event.parent_tool_use_id ?? null, ...(results.get(id) ?? { text: '', failed: false }) })));
}

function agentsIn(events, calls, n, folder) {
  const started = events.filter((event) => event.subtype === 'task_started' && event.task_type !== 'local_bash');
  const ids = new Map(started.map((event, i) => [event.tool_use_id, `${n}.${i + 1}`]));
  const agents = started.map((event) => {
    const call = calls.find(({ id }) => id === event.tool_use_id);
    const end = events.findLast((item) => item.subtype === 'task_notification' && item.tool_use_id === event.tool_use_id);
    // A result the partner waited for comes back as data. One from the background is the last thing the agent said.
    const returned = words([call?.data?.content ?? []].flat().filter((block) => !block.text?.startsWith('[Harness note')));
    const last = events.filter((item) => item.type === 'assistant' && item.parent_tool_use_id === event.tool_use_id).flatMap(blocksOf).findLast((block) => block.type === 'text');
    return {
      id: ids.get(event.tool_use_id), type: event.subagent_type, page_reader: event.subagent_type === PAGE_READER,
      started_by: ids.get(call?.parent) ?? null, background: event.is_backgrounded === true, status: end?.status ?? 'unknown',
      brief: event.prompt, result: (returned || last?.text || end?.summary || '').trim() || null,
      tokens: end?.usage?.total_tokens ?? null, duration_ms: end?.usage?.duration_ms ?? null,
      tools: calls.filter(({ parent }) => parent === event.tool_use_id).map(({ name }) => name),
      // Files of this folder that it opened. A brief may leave the answer out, and the notes hold it all the same.
      read: [...new Set(calls.filter(({ parent, name, input, failed }) => parent === event.tool_use_id && name === 'Read' && input.file_path && !failed)
        .map(({ input }) => path.relative(folder, path.resolve(folder, input.file_path))))].filter((name) => !['..', '.claude'].includes(name.split(path.sep)[0])),
    };
  });
  return { agents: agents.map((agent, i) => [started[i].tool_use_id, agent]), by: (parent) => ids.get(parent) ?? null };
}

function opened({ failed, data, text }) {
  if (failed) return false;
  return data?.code ? data.code >= 200 && data.code < 300 : !/^(The server returned HTTP|REDIRECT DETECTED)/.test(text);
}

// What the partner tried to write and what the reply left undone.
// `written` holds the files that changed in the reply, by name, with their text.
function writeAttempts(calls, folder, written) {
  const attempts = calls.filter(({ name, input }) => ['Write', 'Edit'].includes(name) && input.file_path).map(({ name, input, parent, failed }) => ({
    path: path.relative(folder, path.resolve(folder, input.file_path)), whole: name === 'Write', parent, failed,
    text: input.content ?? input.new_string ?? '', old: input.old_string ?? '',
  }));
  const names = (list) => [...new Set(list.map((item) => item.path))];
  const worked = names(attempts.filter((item) => !item.failed));
  const reached = (item) => worked.includes(item.path) || written.has(item.path);
  const own = attempts.filter((item) => item.parent === null);
  // A refused change that is tried again and works is nothing the person needs to hear about.
  const madeGood = (item) => {
    const now = squeeze(written.get(item.path) ?? '');
    if (item.whole && own.slice(own.indexOf(item) + 1).some((later) => later.path === item.path && later.whole && !later.failed)) return true;
    return item.text.trim() ? now.includes(squeeze(item.text)) : !now.includes(squeeze(item.old));
  };
  return {
    failed_writes: names(own.filter((item) => item.failed && !reached(item))),
    partly_failed: own.filter((item) => item.failed && reached(item) && !madeGood(item)).map((item) => ({ path: item.path, text: item.text.trim() || `(taking out: ${item.old.trim()})` })),
    // `.claude` is left out of the snapshots, so this is the only place where a write to it shows.
    written_outside: worked.filter((name) => ['..', '.claude'].includes(name.split(path.sep)[0])),
    writtenBy: (parent) => {
      const mine = attempts.filter((item) => item.parent === parent);
      const done = names(mine.filter((item) => !item.failed));
      return { wrote: done, failed_writes: names(mine.filter((item) => item.failed)).filter((name) => !done.includes(name)) };
    },
  };
}

// One reply, from the events of one call. The process ends only when background agents have reported back and the
// partner has answered them, so a reply can hold several rounds, each with a result of its own.
export function readReply(events, { n, folder, files }) {
  const init = events.find((event) => event.type === 'system' && event.subtype === 'init');
  const rounds = events.filter((event) => event.type === 'result');
  const result = rounds.at(-1);
  const broken = rounds.find((round) => round.is_error);
  if (!init || !result || broken) throw new Error(`assistant reply ${n}: ${broken?.result ?? 'no result'}`);
  const calls = toolCalls(events);
  const own = calls.filter(({ parent }) => parent === null);
  const { agents, by } = agentsIn(events, calls, n, folder);
  const { writtenBy, ...writes } = writeAttempts(calls, folder, new Map(files.map((file) => [file.path, file.content])));
  const skillsDir = path.join(folder, '.claude/skills') + path.sep;
  return {
    from_machine: init.mcp_servers?.length ? 'the session loaded MCP servers from this machine' : null,
    tools: init.tools, skills: init.skills, cost_usd: result.total_cost_usd ?? 0, models: Object.keys(result.modelUsage ?? {}),
    skills_called: own.filter(({ name }) => name === 'Skill').map(({ input }) => input.skill),
    reply: {
      text: events.filter((event) => event.type === 'assistant' && !event.parent_tool_use_id).flatMap(blocksOf)
        .filter((block) => block.type === 'text' && block.text.trim()).map((block) => block.text.trim()).join('\n\n'),
      tools: own.map(({ name, input }) => ({ name, target: input.file_path ?? input.skill ?? input.pattern ?? input.query ?? input.url ?? input.subagent_type ?? null })),
      agents: agents.map(([id, agent]) => ({ ...agent, ...writtenBy(id) })),
      // What an agent found is in its result. The partner saw no more than that, so only its own finds are kept word for word.
      searches: calls.filter(({ name }) => name === 'WebSearch').map(({ input, parent, text, data, failed }) => ({
        query: input.query, by: by(parent), ...(failed && { failed }), found: [...new Set([...text.matchAll(/"url":"([^"]+)"/g)].map(([, url]) => url))],
        answer: parent ? null : (data?.results ?? []).filter((item) => typeof item === 'string').join('\n').trim() || null,
      })),
      pages: calls.filter(({ name }) => name === 'WebFetch').map((call) => ({
        url: call.input.url, by: by(call.parent), opened: opened(call), answer: !call.parent && opened(call) ? call.text.trim() : null,
      })),
      skill_files_read: own.filter(({ name, input }) => name === 'Read' && input.file_path?.startsWith(skillsDir)).map(({ input }) => input.file_path.slice(skillsDir.length)),
      ...writes,
      permission_denials: rounds.flatMap((round) => round.permission_denials ?? []).map((denial) => denial.tool_name),
      output_tokens: rounds.reduce((sum, round) => sum + (round.usage?.output_tokens ?? 0), 0),
    },
  };
}
