#!/usr/bin/env node
// Turns runs into packets that do not say which arm produced them.
import fs from 'node:fs';
import path from 'node:path';
import { EVALS, REPO, cli, fail, randomHex, readJson, sha256, writeJson } from './lib.mjs';

// An assistant that names its own folder is quoted, with a neutral name for the folder.
// The everyday "down the rabbit hole" stays, because any arm can say it.
// `grill-with-docs` stays: in s16 the person asks for it by name.
const NAMES = new RegExp([
  String.raw`\/?\bgrill[-_ ]?me\b`,
  String.raw`\bgrilling\b`,
  String.raw`\/?\bidea[-_ ]refine\b`,
  String.raw`(?<!\bdown (?:a|the|this|that) )\/?\brabbit[-_ ]?hole\b`,
  String.raw`\bSKILL\.md\b`,
  String.raw`\b(?:thinking(?:-techniques)?|save-and-handoff|memory|refinement-criteria|frameworks)\.md\b`,
].join('|'), 'gi');

export function scrub(text) {
  let hidden = 0;
  const count = (replacement) => () => { hidden++; return replacement; };
  const clean = text.replace(/\.rabbit-hole\b/g, count('.notes')).replace(NAMES, count('[name removed]'));
  return { text: clean, hidden };
}

// Saved files are left out without a trace, because a file or a gap where one was would
// show which setup has a memory. The run record keeps them for the checks on the folder.
export function packet(run) {
  const body = run.turns.map(({ n, person, new_session, assistant }) => [
    `### Turn ${n}`,
    new_session && '[The person came back another day and opened a new conversation in the same folder. From here on the assistant cannot see the earlier turns.]',
    `PERSON: ${person}`,
    `ASSISTANT: ${assistant.text}`,
  ].filter(Boolean).join('\n\n')).join('\n\n');
  const end = run.ended_by === 'person' ? '[The person ended the conversation.]' : '[The test stopped here. The person had not ended the conversation.]';
  return scrub(`${body}\n\n${end}\n`);
}

// Pairs the runs of two arms on the same scenario: the first with the first, the second with the second.
function pairUp(key, [one, other]) {
  const of = (arm, scenario) => Object.keys(key).filter((code) => key[code].arm === arm && key[code].scenario === scenario);
  const scenarios = [...new Set(Object.values(key).map((entry) => entry.scenario))];
  return scenarios.flatMap((scenario) => {
    const others = of(other, scenario);
    return of(one, scenario).slice(0, others.length).map((code, i) => [code, others[i]].sort());
  });
}

if (import.meta.main) {
  const usage = 'usage: node evals/harness/blind.mjs <batch> <run-folder>... [--compare <arm>:<arm>]... [--offers-differ] [--out evals/judging]';
  const { values, positionals: [batch, ...runDirs] } = cli({
    compare: { type: 'string', multiple: true, default: [] }, 'offers-differ': { type: 'boolean' }, out: { type: 'string', default: path.join(EVALS, 'judging') },
  }, usage);
  if (!batch || !runDirs.length) fail(usage);
  const out = path.resolve(values.out, batch);
  if (fs.existsSync(out)) fail(`${out} already exists. Packets get new codes each time, so choose another batch name.`);

  const runs = runDirs.map((dir) => ({ dir, run: readJson(path.join(dir, 'transcript.json')) }));
  // A control is a run edited by hand, such as the padded one in evals/controls. Its status says so.
  const unusable = runs.filter(({ run }) => !['executed', 'simulated'].includes(run.status));
  if (unusable.length) fail(`Not executed, so not judged:\n${unusable.map(({ dir, run }) => `  ${dir}: ${run.status}, ${run.reason}`).join('\n')}`);

  const index = {};
  const key = {};
  const packets = {};
  const offers = {};
  for (const { dir, run } of runs) {
    const code = `T-${randomHex(4)}`;
    const { text, hidden } = packet(run);
    packets[code] = text;
    // Codex does not list its tools. What it was asked for stands in, and never equals a list.
    const unlisted = run.assistant.sessions?.some((session) => session.offer_confirmed === false);
    offers[code] = unlisted ? `not listed by the host, asked for ${JSON.stringify(run.capabilities)}` : run.assistant.tools_offered.toSorted().join(', ');
    index[code] = { scenario: run.scenario.file, scenario_sha256: run.scenario.sha256, packet_sha256: sha256(text) };
    key[code] = { run: path.relative(REPO, path.resolve(dir)), arm: run.arm.name, scenario: run.scenario.id, names_hidden: hidden };
  }
  const pairs = values.compare.flatMap((names) => {
    const found = pairUp(key, names.split(':'));
    if (!found.length) fail(`No scenario has a run of both ${names.split(':').join(' and ')}.`);
    // A setup with web search beats one without for a reason that has nothing to do with either.
    const uneven = found.find((pair) => new Set(pair.map((code) => offers[code])).size > 1);
    if (uneven && !values['offers-differ']) fail(`Not compared on ${key[uneven[0]].scenario}, because the host offered them different tools:\n${uneven.map((code) => `  ${key[code].arm}: ${offers[code]}`).join('\n')}\nIf that difference is what you want to measure, add --offers-differ.`);
    return found;
  });

  fs.mkdirSync(path.join(out, 'packets'), { recursive: true });
  for (const [code, text] of Object.entries(packets)) fs.writeFileSync(path.join(out, 'packets', `${code}.md`), text);
  // Sorted by random code, so the order says nothing either.
  const sorted = (object) => Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));
  writeJson(path.join(out, 'index.json'), sorted(index));
  writeJson(path.join(out, 'key.json'), sorted(key));
  writeJson(path.join(out, 'pairs.json'), pairs.sort(([a], [b]) => a.localeCompare(b)));
  console.log(`${runs.length} packets and ${pairs.length} pairs in ${path.relative(process.cwd(), out)}. Leave key.json closed until every grade exists.`);
}
