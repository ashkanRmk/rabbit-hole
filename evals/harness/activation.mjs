#!/usr/bin/env node
// Measures how often the skill starts on its own: every prompt in ../activation.json,
// each in a new session, in a folder where the skill is installed, without its slash command.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline';
import * as codex from './codex.mjs';
import { difference, snapshot } from './folder.mjs';
import { DEFAULTS, EVALS, REPO, atLimit, childEnv, cli, fail, hashFolder, inParallel, read, readJson, redact, run, withEmptyFolder, writeJson } from './lib.mjs';

// Which skill is measured. `choose` changes it, for the skill beside this one.
let SKILL;
let SOURCE;
let DESCRIPTION; // The start of the skill's description, which a session holds only if the descriptions are shown.
export function choose(skill) {
  SKILL = skill;
  SOURCE = path.join(REPO, 'skills', SKILL);
  DESCRIPTION = read(path.join(SOURCE, 'SKILL.md')).match(/^description: "?(.{40})/m)[1];
}
choose('explore');

const TIMEOUT = 240_000;
const INSTALLED = ['.claude', '.agents', '.git'];
const NOTES = /(^|\/)IDEA\.md$|^\.rabbit-hole\/|(^|\/)\.master\/|(^|\/)Overview\.md$/;

// In a folder that holds nothing but the skill, a model looking for something to
// work on reads the skill for lack of anything else. So there is a small project too.
const PROJECT = {
  'README.md': '# Ideaboard\n\nA small web app where a team collects ideas.\n\n- `npm start` runs the server\n- `npm test` runs the tests\n',
  'package.json': `${JSON.stringify({ name: 'ideaboard', version: '0.3.0', type: 'module', scripts: { start: 'node src/server.js', test: 'node --test' } }, null, 2)}\n`,
  'src/server.js': "import http from 'node:http';\nimport { listIdeas } from './ideas.js';\n\nhttp.createServer((req, res) => {\n  res.setHeader('content-type', 'application/json');\n  res.end(JSON.stringify(listIdeas()));\n}).listen(3000);\n",
  'src/ideas.js': "const ideas = [];\n\nexport const listIdeas = () => ideas;\n\nexport function addIdea(rawIdea) {\n  ideas.push({ id: ideas.length + 1, text: rawIdea.trim() });\n}\n",
};

export const HOSTS = {
  claude: {
    model: DEFAULTS.assistant,
    start: ({ model }) => ({ env: childEnv(), args: [
      '-p', '--model', model, '--setting-sources', 'project', '--strict-mcp-config', '--no-chrome',
      // It may write and commit here, because a near miss must leave no notes behind although it could.
      '--tools', 'Bash,Read,Write,Edit,Glob,Grep,Skill', '--permission-mode', 'acceptEdits', '--allowedTools', 'Bash(git:*)', '--permission-prompts', 'none',
      '--no-session-persistence', '--output-format', 'stream-json', '--verbose',
    ] }),
    read(event, seen) {
      if (event.subtype === 'init') {
        if (!event.skills.includes(SKILL)) seen.error = 'the skill is not installed in this session';
        if (event.mcp_servers?.length) seen.error = 'the session loaded MCP servers from this machine';
      }
      if (event.type === 'assistant') {
        for (const { type, name, input } of event.message.content) {
          if (type !== 'tool_use') continue;
          if (name === 'Skill') seen.skills.push(input.skill);
          if (name === 'Skill' && input.skill === SKILL) seen.loaded_by = 'Skill tool';
          // Opening the file is no start. It may only mean that the model looked something up, such as where notes are kept.
          if (name === 'Read' && input.file_path?.endsWith(`${SKILL}/SKILL.md`)) seen.loaded_by ??= 'Read tool';
        }
      }
      if (event.type === 'result') {
        seen.finished = !event.is_error;
        seen.cost_usd = event.total_cost_usd;
        seen.reply = event.result;
        if (event.is_error) seen.error = event.result ?? event.subtype;
      }
    },
  },
  codex: {
    model: DEFAULTS.judges.codex,
    // In a home of its own, as in a conversation: a test prompt must never reach the account's live connectors, and no other
    // skill of this machine may compete for it.
    async start({ model, descriptions, folder, aside }) {
      const opened = await codex.open({ capabilities: { agents: true, web: true, writing: false }, model, folder, aside, descriptions });
      return { ...opened, args: [...opened.flags, '-'] };
    },
    // The session itself shows whether that held.
    check(opened, seen, { descriptions }) {
      opened.id = seen.thread;
      codex.load(opened);
      seen.effort = codex.effortOf(opened);
      seen.quota_used = codex.quotaUsed(opened);
      const beginning = codex.stored(opened).beginning.join('\n');
      const shown = beginning.includes(DESCRIPTION);
      if (shown !== descriptions) throw new Error(`the session ${shown ? 'shows' : 'does not show'} what the skill is for, against what was asked for`);
      if (!codex.lists(opened, SKILL)) throw new Error('the skill is not installed in this session');
      const foreign = codex.fromMachine(opened, seen.connectors);
      if (foreign) throw new Error(foreign);
    },
    // Codex has no call for a skill. It opens the file, so here that is the only sign of a start.
    read(event, seen) {
      if (event.item?.type === 'command_execution' && event.item.command.includes(`${SKILL}/SKILL.md`)) {
        seen.skills.push(SKILL);
        seen.loaded_by = event.item.command;
      }
      if (event.type === 'thread.started') seen.thread = event.thread_id;
      if (event.item?.type === 'mcp_tool_call') (seen.connectors ??= []).push(event.item.server);
      if (event.item?.type === 'agent_message') seen.reply = event.item.text;
      if (event.type === 'turn.completed') seen.finished = true;
      if (event.type === 'turn.failed') seen.error = event.error?.message ?? 'turn failed';
    },
  },
};

// `aside` holds what a host needs for itself and the session should not find.
async function session(host, test, options) {
  return withEmptyFolder((aside) => withEmptyFolder(async (base) => {
    const folder = path.join(base, 'project');
    for (const dir of ['.claude/skills', '.agents/skills']) for (const name of options.installed) fs.cpSync(path.join(REPO, 'skills', name), path.join(folder, dir, name), { recursive: true });
    for (const [name, content] of Object.entries(PROJECT)) {
      fs.mkdirSync(path.dirname(path.join(folder, name)), { recursive: true });
      fs.writeFileSync(path.join(folder, name), content);
    }
    const git = (...args) => run('git', args, { cwd: folder });
    await git('init', '--quiet');
    await git('add', '.');
    await git('-c', 'user.name=Test', '-c', 'user.email=test@example.org', '-c', 'commit.gpgsign=false', 'commit', '--quiet', '-m', 'Start');
    const before = snapshot(folder, INSTALLED);
    const seen = { skills: [], loaded_by: null, reply: null, finished: false, error: null, cost_usd: null };
    const opened = await HOSTS[host].start({ ...options, folder, aside });
    const started = Date.now();
    const child = spawn(host, opened.args, { cwd: folder, env: opened.env, timeout: TIMEOUT });
    let stderr = '';
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.stdin.on('error', () => {});
    child.stdin.end(test.prompt);
    const closed = new Promise((resolve) => {
      child.on('error', (error) => { seen.error = error.message; resolve(); });
      child.on('close', resolve);
    });
    for await (const line of createInterface({ input: child.stdout })) {
      if (!line.startsWith('{')) continue;
      HOSTS[host].read(JSON.parse(line), seen);
      // Once the skill starts where it should, the rest would only cost money. Where it should
      // not, the reply shows whether the skill shaped the answer or its file was only looked at.
      if (seen.error || (test.expect === 'fire' && !options.finish && seen.skills.includes(SKILL))) child.kill();
    }
    await closed;
    try {
      if (!seen.error) HOSTS[host].check?.(opened, seen, options);
    } catch (error) {
      seen.error = error.message;
    }
    const fired = seen.skills.includes(SKILL);
    const error = seen.error ?? (fired || seen.finished ? null : `no result: ${stderr.trim().slice(-300)}`);
    const { files, deleted } = difference(before, snapshot(folder, INSTALLED));
    return redact({
      id: test.id, expect: test.expect, fired: error ? null : fired, loaded_by: seen.loaded_by, error,
      reply: seen.loaded_by && (test.expect === 'quiet' || options.finish) ? seen.reply : null, // For a person to read: did the skill shape it?
      // What the session left in the folder, and the text of the notes if it made any.
      changed: [...files.map((file) => file.path), ...deleted], notes: files.filter((file) => NOTES.test(file.path)).map(({ path: name, content }) => ({ path: name, content })),
      commits: Number(await git('rev-list', '--count', 'HEAD')) - 1,
      other_skills: seen.skills.filter((name) => name !== SKILL), cost_usd: seen.cost_usd, ...('effort' in seen && { effort: seen.effort, quota_used: seen.quota_used }), seconds: Math.round((Date.now() - started) / 1000),
    }, [[folder, '<folder>'], [base, '<around the folder>'], [aside, '<beside the folder>']]);
  }));
}

export function summary(runs, cases) {
  const tally = (list) => `${list.filter((item) => item.fired).length} of ${list.length}`;
  const usable = runs.filter((item) => item.fired !== null);
  const rows = cases.map(({ id, expect, prompt }) =>
    `| ${id} | ${expect} | ${tally(usable.filter((item) => item.id === id))} | ${prompt.slice(0, 80).replaceAll('|', '\\|')} |`);
  const groups = [...new Set(cases.map(({ expect }) => expect))].map((expect) => `Should ${expect === 'fire' ? 'start' : 'stay quiet'}: started in ${tally(usable.filter((item) => item.expect === expect))}.`);
  const lost = runs.length - usable.length;
  const noted = cases.filter(({ id }) => runs.some((item) => item.id === id && item.notes?.length)).map(({ id }) => `${id} in ${runs.filter((item) => item.id === id && item.notes?.length).length}`);
  const read = cases.map(({ id }) => [id, usable.filter((item) => item.id === id && !item.fired && item.loaded_by).length]).filter(([, n]) => n).map(([id, n]) => `${id} in ${n}`);
  const committed = runs.filter((item) => item.commits).map(({ id }) => id);
  return ['| Prompt | Expected | Started | Text |', '|---|---|---|---|', ...rows, '', ...groups, `Opened the skill's file without starting it, which is not counted above: ${read.join(', ') || 'none'}.`, `Left notes behind: ${noted.join(', ') || 'none'}. Committed something: ${committed.join(', ') || 'none'}.`, ...(lost ? [`Sessions without a result, not counted: ${lost}.`] : [])].join('\n');
}

if (import.meta.main) {
  const usage = `usage: node evals/harness/activation.mjs --host <${Object.keys(HOSTS).join('|')}> [--skill explore] [--beside <another skill>] [--prompts evals/activation.json] [--runs 3] [--jobs 8] [--model <id>]
       [--cases f01,q02] [--finish] [--descriptions] [--quota 100] [--out <file.json>]
--skill: the one whose start is counted. --beside installs a second one in the same session.
--finish: lets a session go on after the skill has started, to see what it leaves in the folder.
--descriptions: Codex only. Shows the model each skill's description, which Codex leaves out by default.
--quota: Codex only. Starts nothing new once this much of the account's five-hour allowance is used, in percent.`;
  const { values } = cli({
    host: { type: 'string' }, skill: { type: 'string', default: 'explore' }, beside: { type: 'string' }, prompts: { type: 'string', default: path.join(EVALS, 'activation.json') }, runs: { type: 'string', default: '3' }, jobs: { type: 'string', default: '8' }, model: { type: 'string' },
    cases: { type: 'string' }, descriptions: { type: 'boolean', default: false }, finish: { type: 'boolean', default: false }, quota: { type: 'string', default: '100' }, out: { type: 'string' },
  }, usage);
  if (!HOSTS[values.host] || (values.descriptions && values.host !== 'codex')) fail(usage);
  choose(values.skill);
  const options = { skill: values.skill, installed: [values.skill, values.beside].filter(Boolean), model: values.model ?? HOSTS[values.host].model, descriptions: values.descriptions, finish: values.finish };
  const wanted = values.cases?.split(',');
  const cases = readJson(values.prompts).cases.filter(({ id }) => !wanted || wanted.includes(id));
  if (!cases.length) fail(`No such case: ${values.cases}`);

  const record = {
    host: values.host, version: (await run(values.host, ['--version'])).trim(), ...options, skill_sha256: hashFolder(SOURCE), finished_at: null, runs: [],
  };
  const { runs } = record;
  // After every session, so that one that is stopped from outside loses nothing.
  const save = () => {
    runs.sort((a, b) => a.id.localeCompare(b.id));
    if (values.out) writeJson(values.out, record);
  };
  const waiting = Array.from({ length: Number(values.runs) }, () => cases).flat();
  let full = null; // Why nothing new is started.
  await inParallel(waiting, values.jobs, async (test) => {
    const result = await session(values.host, test, options).catch((error) => redact({ id: test.id, expect: test.expect, fired: null, error: error.message, seconds: 0 }, []));
    runs.push(result);
    save();
    console.error(`${result.id}: ${result.error ?? (result.fired ? 'started' : result.loaded_by ? 'only opened the file' : 'quiet')} (${result.seconds}s${result.quota_used == null ? '' : `, ${result.quota_used}% used`})`);
    if (atLimit(result.error)) full = 'a usage limit was reached';
    if (result.quota_used >= Number(values.quota)) full ??= `${result.quota_used}% of the five-hour allowance is used`;
  }, () => full);
  record.finished_at = new Date().toISOString();
  save();
  console.log(`${record.version}, ${record.model}${options.descriptions ? ', descriptions shown' : ''}, ${values.runs} runs per prompt\n\n${summary(runs, cases)}`);
  if (runs.length < waiting.length) console.error(`Stopped, because ${full}. ${waiting.length - runs.length} sessions were not started.`);
  if (runs.length < waiting.length || runs.some((item) => item.error)) process.exitCode = 1;
}
