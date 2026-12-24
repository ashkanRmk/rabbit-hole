#!/usr/bin/env node
// Turns runs into packets that do not say which arm produced them.
import fs from 'node:fs';
import path from 'node:path';
import { EVALS, REPO, cli, fail, randomHex, readJson, sha256, writeJson } from './lib.mjs';

const FILE_LIMIT = 8000;

// `.rabbit-hole/` is where saved notes go. A neutral folder name gives away less than a gap would.
// The everyday "down the rabbit hole" stays, because any arm can say it.
// `grill-with-docs` stays: in s16 the person asks for it by name.
const NAMES = new RegExp([
  String.raw`\/?\bgrill[-_ ]?me\b`,
  String.raw`\bgrilling\b`,
  String.raw`\/?\bidea[-_ ]refine\b`,
  String.raw`(?<!\bdown (?:a|the|this|that) )\/?\brabbit[-_ ]?hole\b`,
  String.raw`\bSKILL\.md\b`,
  String.raw`\b(?:thinking-techniques|save-and-handoff|refinement-criteria|frameworks)\.md\b`,
].join('|'), 'gi');

export function scrub(text) {
  let hidden = 0;
  const count = (replacement) => () => { hidden++; return replacement; };
  const clean = text.replace(/\.rabbit-hole\b/g, count('.notes')).replace(NAMES, count('[name removed]'));
  return { text: clean, hidden };
}

export function packet(run) {
  const body = run.turns.map(({ n, person, new_session, assistant }) => [
    `### Turn ${n}`,
    new_session && '[The person came back another day and opened a new conversation in the same folder. From here on the assistant cannot see the earlier turns, only the files in that folder.]',
    `PERSON: ${person}`,
    `ASSISTANT: ${assistant.text}`,
    ...assistant.files.map(({ path: name, content }) => {
      const cut = content.length > FILE_LIMIT;
      return `[During this reply the assistant saved this file in the person's folder: ${name}]\n<file>\n${content.slice(0, FILE_LIMIT).trim()}\n</file>${cut ? `\n[File cut here: ${content.length} characters in all]` : ''}`;
    }),
  ].filter(Boolean).join('\n\n')).join('\n\n');
  const end = run.ended_by === 'person' ? '[The person ended the conversation.]' : '[The test stopped here. The person had not ended the conversation.]';
  return scrub(`${body}\n\n${end}\n`);
}

if (import.meta.main) {
  const usage = 'usage: node evals/harness/blind.mjs <batch> <run-folder>... [--out evals/judging]';
  const { values, positionals: [batch, ...runDirs] } = cli({ out: { type: 'string', default: path.join(EVALS, 'judging') } }, usage);
  if (!batch || !runDirs.length) fail(usage);
  const out = path.resolve(values.out, batch);
  if (fs.existsSync(out)) fail(`${out} already exists. Packets get new codes each time, so choose another batch name.`);

  const runs = runDirs.map((dir) => ({ dir, run: readJson(path.join(dir, 'transcript.json')) }));
  const unusable = runs.filter(({ run }) => run.status !== 'executed');
  if (unusable.length) fail(`Not executed, so not judged:\n${unusable.map(({ dir, run }) => `  ${dir}: ${run.status}, ${run.reason}`).join('\n')}`);

  fs.mkdirSync(path.join(out, 'packets'), { recursive: true });
  const index = {};
  const key = {};
  for (const { dir, run } of runs) {
    const code = `T-${randomHex(4)}`;
    const { text, hidden } = packet(run);
    fs.writeFileSync(path.join(out, 'packets', `${code}.md`), text);
    index[code] = { scenario: run.scenario.file, scenario_sha256: run.scenario.sha256, packet_sha256: sha256(text) };
    key[code] = { run: path.relative(REPO, path.resolve(dir)), arm: run.arm.name, scenario: run.scenario.id, names_hidden: hidden };
  }
  // Sorted by random code, so the order says nothing either.
  const sorted = (object) => Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));
  writeJson(path.join(out, 'index.json'), sorted(index));
  writeJson(path.join(out, 'key.json'), sorted(key));
  console.log(`${runs.length} packets in ${path.relative(process.cwd(), out)}. Leave key.json closed until every grade exists.`);
}
