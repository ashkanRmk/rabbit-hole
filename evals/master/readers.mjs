#!/usr/bin/env node
// A simulated reader who meets a notebook for the first time: node evals/master/readers.mjs <notebook-folder>... [--out <file.json>]
// They see one page at a time, beginning at Overview.md, and can only follow its links. No folder tree, no README, no word on what made it.
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULTS, askClaude, cli, fail, inParallel, object, read, withEmptyFolder, writeJson } from '../harness/lib.mjs';

const LIMIT = 9;
const LINK = /\[([^\]]*)\]\((?:<([^>]+)>|([^)\s]+))\)/g;
const TASKS = `Do these in order, on as few pages as you can:
1. Say what this notebook is for, and what exactly you should do next. Go to the page where you would do it, if there is one.
2. Find something that you have learned already, and how sure the notebook is of it.
3. Find a mistake that was made before, and what is right instead.
4. Find a source outside the notebook, such as a book or a website.
5. Go back to the first page.
If something is not there, say so. That is a proper answer.`;
const SYSTEM = `You are an ordinary person, not a programmer, who is handed a notebook made for you some time ago. You have forgotten most of it. You see one page at a time, as text. A link looks like ⟦3: its words⟧, and following one is the only way to see another page. Answer in English. Do not guess what is on a page you have not seen.`;
const step = object({
  thought: { type: 'string', description: 'What you make of this page, in a sentence or two' },
  confusing: { type: 'string', description: 'What confuses you on it, or empty' },
  follow: { type: ['integer', 'null'], description: 'The number of the link you follow now, or null when all is done' },
});
const answers = object({
  goal: { type: 'string' }, next_task: { type: 'string' }, how_to_know_it_worked: { type: 'string' }, learned: { type: 'string' }, how_sure: { type: 'string' },
  mistake: { type: 'string' }, source: { type: 'string' }, back_home: { type: 'boolean' }, hard_to_use: { type: 'string', description: 'What was in the way, or empty' },
});

export function show(folder, name) {
  const targets = [];
  const text = read(path.join(folder, name)).replace(/<!-- \/?mentor.*?-->\n?/g, '').replace(LINK, (_, words, a, b) => `⟦${targets.push(decodeURIComponent(a ?? b))}: ${words}⟧`);
  return { text, targets };
}

export async function readNotebook(folder, ask) {
  const seen = [];
  let name = 'Overview.md';
  const story = () => seen.map((one, i) => `## Page ${i + 1}: ${one.page}\n\n${one.text}${one.thought ? `\n\n(You thought: ${one.thought} Then you followed ${one.follow === null ? 'nothing more' : `link ${one.follow}`}.${one.problem ? ` ${one.problem}` : ''})` : ''}`).join('\n\n');
  while (seen.length < LIMIT) {
    const { text, targets } = show(folder, name);
    const here = { page: name, text };
    seen.push(here);
    Object.assign(here, await ask(`${TASKS}\n\n# What you have seen, the last page is in front of you\n\n${story()}`, step));
    if (here.follow === null) break;
    const target = targets[here.follow - 1];
    if (!target) here.problem = 'There is no such link.';
    else if (/^[a-z]+:/i.test(target)) here.problem = 'It opened a website, and you came back.';
    else if (!fs.existsSync(path.join(folder, path.dirname(name), target.split('#')[0]))) here.problem = 'DEAD LINK';
    else name = path.normalize(path.join(path.dirname(name), target.split('#')[0]));
  }
  const final = await ask(`${TASKS}\n\n# What you saw\n\n${story()}\n\nNow give your answers.`, answers);
  return { path: seen.map(({ page, thought, confusing, follow, problem }) => ({ page, thought, confusing, follow, ...(problem && { problem }) })), ...final };
}

if (import.meta.main) {
  const usage = 'usage: node evals/master/readers.mjs <notebook-folder>... [--out <file.json>]';
  const { values, positionals: folders } = cli({ out: { type: 'string' } }, usage);
  if (!folders.length) fail(usage);
  const results = {};
  await inParallel(folders, 4, async (folder) => {
    let cost = 0;
    const ask = (prompt, schema) => withEmptyFolder(async (cwd) => {
      const out = await askClaude({ model: DEFAULTS.person, system: SYSTEM, prompt, cwd, extra: ['--json-schema', JSON.stringify(schema)] });
      cost += out.total_cost_usd;
      return out.structured_output;
    });
    results[path.basename(folder)] = { reader: DEFAULTS.person, ...await readNotebook(folder, ask), cost_usd: Number(cost.toFixed(3)) };
  });
  if (values.out) writeJson(values.out, results);
  console.log(JSON.stringify(results, null, 1));
}
