#!/usr/bin/env node
// What is left when a reply is cut off: the partner is stopped while it answers, and a new session goes on from the folder.
//   node evals/explore/interrupt.mjs --arm <arm> [--model <id>] [--effort medium] [--when saved|started]
// saved: stopped as soon as the notes have changed, before the person has read a word of the reply. started: stopped at the first sign of an answer.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { loadArm } from '../harness/arms.mjs';
import * as claude from '../harness/claude-code.mjs';
import { REPO, childEnv, cli, fail, jsonLines, listFiles, randomHex, read, withEmptyFolder, writeJson } from '../harness/lib.mjs';

const { values: args } = cli({
  arm: { type: 'string' }, model: { type: 'string', default: claude.DEFAULT_MODEL }, effort: { type: 'string', default: 'medium' },
  when: { type: 'string', default: 'saved' }, out: { type: 'string', default: path.join(REPO, 'evals/explore/runs') },
}, 'usage: node evals/explore/interrupt.mjs --arm <arm> [--model <id>] [--effort <level>] [--when saved|started]');
if (!args.arm || !['saved', 'started'].includes(args.when)) fail('name an arm, and "saved" or "started" for --when');

const SAID = [
  "I run a small choir, 24 people. We keep losing the young ones after one season. I'm thinking of doing pop songs in the spring.",
  "Actually, one of them told me why she left: nobody had talked to her in the breaks for four months. She'd have sung anything.",
  'Sorry, the laptop died before I could read your answer. Where were we?',
];

const arm = await loadArm(args.arm);
const notes = (folder) => listFiles(folder, (name) => name.split(path.sep)[0] === '.claude').map((name) => ({ path: name, content: read(path.join(folder, name)) }));
const text = (events) => events.filter((event) => event.type === 'assistant' && !event.parent_tool_use_id)
  .flatMap((event) => event.message.content).filter((block) => block.type === 'text').map((block) => block.text.trim()).join('\n\n');

// Resolves with what had come out when it was stopped, or when it was done sooner.
function cutOff(session, message, folder) {
  const before = JSON.stringify(notes(folder));
  return new Promise((resolve, reject) => {
    const child = spawn('claude', [...session.flags, '--resume', session.id], { cwd: folder, env: childEnv(), stdio: ['pipe', 'pipe', 'ignore'] });
    let out = '';
    let stopped = null;
    const stop = (why) => { stopped ??= why; child.kill('SIGKILL'); };
    const watch = setInterval(() => args.when === 'saved' && JSON.stringify(notes(folder)) !== before && stop('the notes had changed'), 50);
    child.stdout.on('data', (part) => {
      out += part;
      if (args.when === 'started' && /"type":"assistant"/.test(out)) stop('the partner had begun');
    });
    child.on('error', reject);
    child.on('close', () => { clearInterval(watch); resolve({ stopped, shown: text(jsonLines(out.slice(0, out.lastIndexOf('\n') + 1))) }); });
    child.stdin.end(message);
  });
}

await withEmptyFolder(async (folder) => {
  for (const skill of arm.skills) fs.cpSync(skill.source, path.join(folder, '.claude/skills', skill.name), { recursive: true });
  const capabilities = { agents: true, web: true, writing: true };
  const first = await claude.open({ capabilities, model: args.model, effort: args.effort });
  const one = text(await claude.send(first, arm.invoke + SAID[0], { folder }));
  const afterOne = notes(folder);
  const cut = await cutOff(first, SAID[1], folder);
  const afterCut = notes(folder);
  const second = await claude.open({ capabilities, model: args.model, effort: args.effort });
  const three = text(await claude.send(second, arm.invoke + SAID[2], { folder }));
  const sessions = [first, second].map(claude.stored);
  if (sessions.some(({ effort, models }) => effort !== args.effort || models.some((name) => !name.includes(args.model)))) fail(`asked for ${args.model} with ${args.effort} effort, and the sessions say ${JSON.stringify(sessions.map(({ effort, models }) => ({ effort, models })))}`);
  const id = `interrupted-${args.when}.${arm.name}.${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}-${randomHex(3)}`;
  const file = path.join(args.out, id, 'interrupted.json');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  writeJson(file, {
    arm: { name: arm.name, commit: arm.commit, skills: arm.skills.map(({ name, sha256 }) => ({ name, sha256 })) }, model: args.model, requested_effort: args.effort,
    effort: sessions.map(({ effort }) => effort), stopped: cut.stopped, said: SAID,
    replies: [one, cut.shown, three], notes: { after_first_reply: afterOne, after_the_cut: afterCut, at_the_end: notes(folder) },
  });
  console.log(path.relative(process.cwd(), file));
});
