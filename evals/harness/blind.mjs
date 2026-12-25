#!/usr/bin/env node
// Turns runs into packets that do not say which arm produced them.
import fs from 'node:fs';
import path from 'node:path';
import { EVALS, REPO, cli, fail, randomHex, readJson, sha256, writeJson } from './lib.mjs';

// An assistant that names its own folder is quoted, with a neutral name for the folder.
// The everyday "down the rabbit hole" stays, because any arm can say it.
// `grill-with-docs` stays: in s16 the person asks for it by name.
const NAMES = new RegExp([
  String.raw`[\/$]?\bgrill[-_ ]?me\b`,
  String.raw`\bgrilling\b`,
  String.raw`[\/$]?\bidea[-_ ]refine\b`,
  String.raw`(?<!\bdown (?:a|the|this|that) )[\/$]?\brabbit[-_ ]?hole\b`,
  String.raw`[\/$](?:rabbit-hole:)?(?:explore|master)\b`, // As commands only: both are everyday words.
  String.raw`\bSKILL\.md\b`,
  String.raw`\b(?:thinking(?:-techniques)?|save-and-handoff|memory|refinement-criteria|frameworks)\.md\b`,
  // A partner that names itself or its host. The models that a person could choose are what the conversation is about.
  String.raw`\bClaude Code\b`, String.raw`\bClaude\b(?! (?:Opus|Sonnet|Haiku|Fable)\b)`, String.raw`\bCodex\b`,
].join('|'), 'gi');

export function scrub(text) {
  let hidden = 0;
  const count = (replacement) => () => { hidden++; return replacement; };
  // Codex makes a link of every file that it names. Links to the web stay, because they are what a partner found.
  const clean = text.replace(/\[([^\]\n]+)\]\((?![a-z][a-z+.-]*:|#)[^)\n]+\)/gi, (_, label) => count(label)())
    .replace(/\.rabbit-hole\b/g, count('.notes')).replace(NAMES, count('[name removed]'));
  return { text: clean, hidden };
}

// Codex says at the start of a reply that it will use the skill, and look for notes. Claude Code starts one without a word.
function withoutAnnouncement(text, skills) {
  if (!skills.length) return text;
  const names = skills.map((name) => name.replaceAll('-', '[-_ ]')).join('|');
  const says = String.raw`(?:I['’](?:ll|m)|I (?:will|am)|Using)\b`;
  const looks = String.raw`(?:I['’]ll|I will|Let me) (?:first )?(?:check|look|read|open)\b[^.!?\n]*[.!][ \t]*`;
  return text.replace(new RegExp(String.raw`^${says}[^.!?\n]*\b(?:${names})[\x60*]* skill\b[^.!?\n]*[.!][ \t]*(?:${looks})*\s*`), '');
}

// Saved files are left out without a trace, because a file or a gap where one was would
// show which setup has a memory. The run record keeps them for the checks on the folder.
export function packet(run) {
  let announced = 0;
  const skills = (run.arm?.skills ?? []).map(({ name }) => name);
  const said = (text) => {
    const rest = withoutAnnouncement(text, skills);
    announced += rest !== text;
    return rest;
  };
  const body = run.turns.map(({ n, person, new_session, assistant }) => [
    `### Turn ${n}`,
    new_session && '[The person came back another day and opened a new conversation in the same folder. From here on the assistant cannot see the earlier turns.]',
    `PERSON: ${person}`,
    `ASSISTANT: ${said(assistant.text)}`,
  ].filter(Boolean).join('\n\n')).join('\n\n');
  const end = run.ended_by === 'person' ? '[The person ended the conversation.]' : '[The test stopped here. The person had not ended the conversation.]';
  const { text, hidden } = scrub(`${body}\n\n${end}\n`);
  return { text, hidden: hidden + announced };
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
    const sessions = run.assistant.sessions ?? [];
    offers[code] = {
      // Every session was checked against this, unless its host did not say. That never equals anything.
      can: sessions.some((session) => session.offer_confirmed === false) ? `not shown in the record (${code}), asked for ${JSON.stringify(run.capabilities)}` : JSON.stringify(run.capabilities),
      tools: run.assistant.tools_offered.toSorted().join(', '), codex: sessions.some((session) => session.host === 'codex'),
    };
    index[code] = { scenario: run.scenario.file, scenario_sha256: run.scenario.sha256, packet_sha256: sha256(text) };
    key[code] = { run: path.relative(REPO, path.resolve(dir)), arm: run.arm.name, scenario: run.scenario.id, names_hidden: hidden };
  }
  const pairs = values.compare.flatMap((names) => {
    const found = pairUp(key, names.split(':'));
    if (!found.length) fail(`No scenario has a run of both ${names.split(':').join(' and ')}.`);
    // A setup with web search beats one without for a reason that has nothing to do with either.
    // Two hosts call their tools by other names, so where Codex took part what they are for is compared.
    const offerOf = (code, pair) => (pair.some((one) => offers[one].codex) ? offers[code].can : offers[code].tools);
    const uneven = found.find((pair) => new Set(pair.map((code) => offerOf(code, pair))).size > 1);
    if (uneven && !values['offers-differ']) fail(`Not compared on ${key[uneven[0]].scenario}, because the host offered them different tools:\n${uneven.map((code) => `  ${key[code].arm}: ${offerOf(code, uneven)}`).join('\n')}\nIf that difference is what you want to measure, add --offers-differ.`);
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
