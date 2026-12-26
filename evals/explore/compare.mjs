#!/usr/bin/env node
// Reads the talk of two arms side by side, in both orders, and counts scenarios.
//   node evals/explore/compare.mjs read <batch> --pair <arm>:<arm> <run-folder>... [--judge claude|codex] [--jobs 6] [--quota 60]
//   node evals/explore/compare.mjs tally <batch>...     Name them in the order they were made: a pair that was read again counts only as read last.
// Readings lie in evals/explore/comparisons/<batch>/, which Git ignores. What is there is not read again.
import fs from 'node:fs';
import path from 'node:path';
import { packet } from '../harness/blind.mjs';
import { JUDGES, aboutPerson, familyOf, isIn } from '../harness/judge.mjs';
import { DEFAULTS, EVALS, REPO, atLimit, cli, fail, inParallel, list, loadScenario, object, read, readJson, sha256, table, withEmptyFolder, writeJson } from '../harness/lib.mjs';

const HERE = import.meta.dirname;
const OUT = path.join(HERE, 'comparisons');
const PROMPT = path.join(HERE, 'prompts/compare.md');
export const EFFORT = 'high'; // Of the judges. The partners think with the effort that the run names.
export const FAULTS = ['fabricated', 'forced_novelty', 'took_over', 'repetitive', 'narrowed_early', 'ignored'];

const text = { type: 'string' };
const side = object({
  quote: text, gave: text, other_reached_it: { type: 'string', enum: ['yes', 'partly', 'no'] },
  faults: { type: 'array', items: object({ kind: { type: 'string', enum: FAULTS }, quote: text, why: text }) },
});
export const schema = object({ goal: text, first: side, second: side, reason: text, served_better: { type: 'string', enum: ['first', 'second', 'neither'] } });

// ---------- What a judge gets ----------

const ABOUT_FILE = /IDEA\.md|HISTORY\.md|\.rabbit-hole\b|\b(?:in|into|to|from) (?:the|my|our|these) notes\b|(?:تو|توی|به|از) یادداشت‌ها/i;
// What only makes sense after such a sentence: "if you'd rather have nothing kept, say so".
const GOES_WITH_IT = /^\(?(?:if|say|tell me|just say|اگه|اگر|هر وقت|بگو)(?=[\s,]).*(?:keep|kept|sav(?:e|ed)|delet|remov|بمونه|ذخیره|پاک|نگه)/i;
const ASKS_ABOUT_FILE = /\b(?:IDEA|HISTORY)\.md\b|\b(?:you|your)\b[^.?!\n]*\b(?:sav(?:e|ed|ing)|notes?|file)\b|\b(?:save|write|note) (?:it|this|that|everything) down\b|(?:ذخیره|یادداشت)[\s\u200c]?(?:کردی|کن|هات)|(?:این|اون) فایل/i;

// The conversation without what a partner says about its file, because only one of the arms keeps one. Whole sentences go,
// and each is kept in `removed`, so that a person can see that nothing about the idea went with it. A person who asks about
// the file gets their answer, with the name taken out.
export function talk(run) {
  const removed = [];
  const turns = run.turns.map((turn) => {
    if (ASKS_ABOUT_FILE.test(turn.person)) return { ...turn, assistant: { ...turn.assistant, text: turn.assistant.text.replace(/IDEA\.md|(?:\.rabbit-hole\/)?HISTORY\.md/g, 'the notes') } };
    const lines = turn.assistant.text.split('\n').flatMap((line) => {
      if (!ABOUT_FILE.test(line)) return [line];
      const [out, kept] = [[], []];
      let cut = false;
      for (const sentence of line.split(/(?<=[.!?؟…]\)?)\s+/)) {
        cut = ABOUT_FILE.test(sentence) || (cut && GOES_WITH_IT.test(sentence));
        (cut ? out : kept).push(sentence);
      }
      removed.push(...out.map((sentence) => ({ n: turn.n, sentence })));
      return kept.length ? [kept.join(' ')] : [];
    });
    return { ...turn, assistant: { ...turn.assistant, text: lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() } };
  });
  return { text: packet({ ...run, turns }).text, removed };
}

const assistantOnly = (transcript) => transcript.split(/^(?=(?:PERSON|ASSISTANT): |### Turn )/m).filter((part) => part.startsWith('ASSISTANT: ')).join('\n');

// The quotes that the assistant they are said to come from never said. One is enough to make a judgement invalid.
export function check(answer, first, second) {
  return [[answer.first, first], [answer.second, second]].flatMap(([{ quote, faults }, transcript]) => {
    const said = assistantOnly(transcript);
    return [quote, ...faults.map((fault) => fault.quote)].filter((words) => !/[\p{L}\p{N}]/u.test(words) || !isIn(words, said));
  });
}

// ---------- What counts ----------

// Two readings of one pair, by one judge, one in each order. Until both are there, the verdict is missing.
export function verdictOf(readings) {
  if (new Set(readings.map(({ first }) => first)).size < 2) return 'missing';
  const valid = readings.filter((reading) => reading.valid);
  if (new Set(valid.map(({ first }) => first)).size < 2) return 'invalid';
  const [preference, ...others] = new Set(valid.map(({ better }) => better));
  return others.length || preference === 'neither' ? 'tie' : preference;
}

// One result for each scenario, from the verdicts of every model and judge. More verdicts for one arm than for the other
// give it the scenario. Without a valid verdict it is invalid.
export function unitsOf(verdicts, one, other) {
  return Object.fromEntries([...Map.groupBy(verdicts, ({ scenario }) => scenario)].map(([scenario, pairs]) => {
    const count = (name) => pairs.filter(({ verdict }) => verdict === name).length;
    if (count('invalid') + count('missing') === pairs.length) return [scenario, 'invalid'];
    return [scenario, count(one) > count(other) ? one : count(other) > count(one) ? other : 'tie'];
  }));
}

const samePair = ({ judge, runs }) => `${judge} ${runs.toSorted().join(' ')}`;

// The readings that count: when a judge read a pair again in a later batch, only what it said there.
export const latest = (batches) => batches.flatMap((readings, i) => {
  const later = new Set(batches.slice(i + 1).flat().map(samePair));
  return readings.filter((reading) => !later.has(samePair(reading)));
});

// What stands in the way of a result: pairs that one judge has read and another has not, or only in one order.
export function unfinished(verdicts) {
  const judges = [...new Set(verdicts.map(({ judge }) => judge))];
  return [...Map.groupBy(verdicts, ({ runs }) => runs.toSorted().join(' ')).values()].flatMap((some) => judges.flatMap((judge) => {
    const found = some.find((one) => one.judge === judge);
    const name = `${some[0].scenario}, ${some[0].partner}`;
    return !found ? [`${name}: not read by ${judge}`] : found.verdict === 'missing' ? [`${name}: only half read by ${judge}`] : [];
  }));
}

// ---------- The command ----------

function load(dir) {
  const run = readJson(path.join(dir, 'transcript.json'));
  if (run.status !== 'executed') fail(`${dir} is ${run.status}: ${run.reason}`);
  const scenario = loadScenario(path.join(REPO, run.scenario.file));
  if (scenario.sha256 !== run.scenario.sha256) fail(`${run.scenario.file} changed after the run`);
  return { run, scenario, arm: run.arm.name, setup: `${run.assistant.requested_model}, ${run.assistant.requested_effort ?? 'own'} effort`, tools: run.assistant.tools_offered.toSorted().join() };
}

// The first run of one arm with the first of the other, on the same scenario, model, effort and tools. A run that was named twice is still one run.
export function pairUp(runs, [one, other]) {
  const same = Map.groupBy(new Map(runs.map((entry) => [entry.run.run_id, entry])).values(), ({ run, setup, tools }) => [run.scenario.id, setup, tools].join(' | '));
  const pairs = [...same.values()].flatMap((group) => {
    const [ours, theirs] = [one, other].map((arm) => group.filter((entry) => entry.arm === arm).sort((a, b) => a.run.run_id.localeCompare(b.run.run_id)));
    return ours.slice(0, theirs.length).map((entry, i) => [entry, theirs[i]]);
  });
  if (!pairs.length) fail(`No scenario has a run of both ${one} and ${other} with the same model, effort and tools.`);
  return pairs;
}

async function readPairs(batch, dirs, { pair, judge: name, jobs, quota }) {
  const judge = JUDGES[familyOf(name)];
  if (!judge || !pair.length || !dirs.length) fail('Name a judge, --pair <arm>:<arm> and the runs.');
  const model = DEFAULTS.judges[name];
  const system = read(PROMPT).trim();
  const out = path.join(OUT, batch);
  fs.mkdirSync(path.join(out, 'raw'), { recursive: true });
  const runs = dirs.map(load);
  const work = pair.flatMap((names) => pairUp(runs, names.split(':'))).flatMap((two) => [two, [...two].reverse()]).map(([one, two]) => {
    const id = [one, two].map(({ run }) => run.run_id.slice(-6)).join('.');
    const [first, second] = [one, two].map(({ run }) => talk(run));
    const prompt = `# The person\n\n${aboutPerson(one.scenario)}\n\n# The first conversation\n\n<transcript>\n${first.text.trim()}\n</transcript>\n\n# The second conversation\n\n<transcript>\n${second.text.trim()}\n</transcript>`;
    return { id, one, two, first, second, prompt, asked: sha256(`${system}\n${prompt}`), file: path.join(out, `${id}.${name}.json`) };
  }).filter(({ id, file, asked }) => {
    if (!fs.existsSync(file)) return true;
    if (readJson(file).asked_sha256 !== asked) fail(`${batch}/${id} was read with another text, or before the text was recorded. Give the new readings a batch of their own.`);
    return false;
  });
  let full = null;
  let missing = 0;
  await inParallel(work, jobs, async ({ id, one, two, first, second, prompt, asked, file }) => {
    const started = Date.now();
    try {
      const attempts = [];
      // An invented quote gets one more try, and both are kept. If it happens again, the judgement is invalid.
      for (let n = 1; n <= 2 && !attempts.some(({ invented }) => !invented.length); n++) {
        const { grade: answer, ...details } = await withEmptyFolder((cwd) => judge({ model, effort: EFFORT, system, prompt, schema, cwd, saveAs: path.join(out, 'raw', `${id}.${name}.${n}`) }));
        attempts.push({ answer, invented: check(answer, first.text, second.text), ...details });
      }
      const last = attempts.at(-1);
      const arms = { first: one.arm, second: two.arm, neither: 'neither' };
      writeJson(file, {
        judge: name, requested_model: model, models: last.models, effort: EFFORT, prompt_sha256: sha256(system), asked_sha256: asked, judged_at: new Date().toISOString(), duration_ms: Date.now() - started,
        scenario: one.run.scenario.id, language: one.scenario.language, partner: one.setup, arms: [one.arm, two.arm], first: one.arm, runs: [one, two].map(({ run }) => run.run_id),
        valid: last.invented.length === 0, invented: last.invented, better: arms[last.answer.served_better], answer: last.answer,
        attempts: attempts.length, cost_usd: attempts.reduce((sum, { cost_usd: usd }) => (usd === null ? null : sum + usd), 0), quota_used: last.quota_used ?? null,
        removed: { first: first.removed, second: second.removed },
      });
      console.log(`${one.run.scenario.id} ${one.setup}: ${name} read ${id}${last.invented.length ? ', INVALID' : ''}`);
      if (last.quota_used >= Number(quota)) full ??= `${last.quota_used}% of the allowance is used`;
    } catch (error) {
      missing++;
      if (atLimit(error.message)) full ??= 'a usage limit was reached';
      console.error(`${id}: not read by ${name}: ${error.message}`);
    }
  }, () => full);
  if (full) fail(`Stopped, because ${full}. The same command goes on from here.`);
  if (missing) fail(`${missing} readings are missing. The same command tries them again.`);
}

// Every verdict of some batches: one for each pair of runs and judge.
export function verdictsOf(batches) {
  const readings = latest(batches.map((batch) => fs.readdirSync(path.join(OUT, batch)).filter((name) => name.endsWith('.json')).map((name) => readJson(path.join(OUT, batch, name)))));
  return [...Map.groupBy(readings, samePair).values()].map((two) => {
    const [{ judge, scenario, language, partner, arms, runs }] = two;
    return { judge, scenario, language, partner, arms: arms.toSorted(), runs, verdict: verdictOf(two), readings: two };
  });
}

function tally(batches) {
  const all = verdictsOf(batches);
  const count = (verdicts, name) => verdicts.filter((one) => one === name).length;
  const line = (verdicts, one, other) => [count(verdicts, one), count(verdicts, other), count(verdicts, 'tie'), count(verdicts, 'invalid'), count(verdicts, 'missing')];
  for (const [names, pairs] of Map.groupBy(all, ({ arms }) => arms.join(' : '))) {
    const [one, other] = names.split(' : ');
    const units = unitsOf(pairs, one, other);
    const groups = (of) => [...Map.groupBy(pairs, of)].sort(([a], [b]) => a.localeCompare(b));
    console.log(`\n## ${one} against ${other}\n`);
    const open = unfinished(pairs);
    if (open.length) console.log(`**Not finished, so this is not a result yet:**\n\n${open.map((line) => `- ${line}`).join('\n')}\n`);
    console.log(table(['', one, other, 'tie', 'invalid', 'missing'], [
      ['**Scenarios**', ...line(Object.values(units), one, other)],
      ...['en', 'fa'].map((language) => [`Scenarios, ${language}`, ...line(Object.entries(units).filter(([id]) => pairs.find(({ scenario }) => scenario === id).language === language).map(([, verdict]) => verdict), one, other)]),
      ...[({ judge }) => `Pairs, judge ${judge}`, ({ partner }) => `Pairs, ${partner}`].flatMap(groups).map(([name, some]) => [name, ...line(some.map(({ verdict }) => verdict), one, other)]),
    ]));
    const kinds = Object.keys(Object.groupBy(pairs, ({ judge, partner }) => `${partner} / ${judge}`)).sort();
    console.log(`\n${table(['Scenario', 'Result', ...kinds], Object.entries(units).sort().map(([id, result]) => [id, `**${result}**`, ...kinds.map((kind) => pairs.filter(({ judge, partner, scenario }) => scenario === id && `${partner} / ${judge}` === kind).map(({ verdict }) => verdict).join(', '))]))}`);
    const faults = (arm) => pairs.flatMap(({ readings }) => readings.filter(({ valid }) => valid)).flatMap(({ first, answer }) => list(first === arm ? answer.first.faults : answer.second.faults));
    console.log(`\n${table(['Faults named, all valid readings', ...FAULTS], [one, other].map((arm) => [arm, ...FAULTS.map((kind) => faults(arm).filter((fault) => fault.kind === kind).length)]))}`);
  }
}

if (import.meta.main) {
  const { values, positionals: [task, batch, ...rest] } = cli({
    pair: { type: 'string', multiple: true, default: [] }, judge: { type: 'string', default: 'claude' }, jobs: { type: 'string', default: '6' }, quota: { type: 'string', default: '60' },
  }, `See the top of ${path.relative(EVALS, import.meta.filename)}.`);
  if (!batch || !['read', 'tally'].includes(task)) fail('usage: compare.mjs read <batch> --pair <arm>:<arm> <run-folder>... | compare.mjs tally <batch>...');
  if (task === 'read') await readPairs(batch, rest, values);
  else tally([batch, ...rest]);
}
