#!/usr/bin/env node
// The separate scores of this evaluation. They are never added up.
//   node evals/master/0.3.0-beta/score.mjs talk     <run-folder>... [--judge claude|codex] [--jobs 4]    the talk alone, names hidden
//   node evals/master/0.3.0-beta/score.mjs notebook <run-folder>... [--judge claude|codex] [--jobs 4]    the folder alone; not blind, a notebook shows what made it
//   node evals/master/0.3.0-beta/score.mjs report   <run-folder>...                                      how often each score was given, by arm
//   node evals/master/0.3.0-beta/score.mjs pairs    <arm>:<arm>... [--in evals/master/comparisons]       what `judge.mjs compare` found, ties and losses included
// A score lies beside the transcript. What is there already is not asked for again.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { packet } from '../../harness/blind.mjs';
import { JUDGES, familyOf } from '../../harness/judge.mjs';
import { DEFAULTS, REPO, cli, fail, inParallel, loadScenario, object, read, readJson, sha256, table, withEmptyFolder, writeJson } from '../../harness/lib.mjs';
import { isQuoted, plain } from '../judge.mjs';
import { rebuild } from '../look.mjs';

const HERE = import.meta.dirname;
// The highest number of each scale. `first_useful_action` and `assistance` are counts.
export const SCALES = {
  talk: { independent_output: 3, first_useful_action: 99, assistance: 99, delayed_transfer: 3, source_use: 3, resumption: 3, closing: 3 },
  notebook: { goal_clear: 2, next_step: 2, can_check_alone: 2, honest_record: 2, handoff: 2 },
};
const MAY_BE_MISSING = ['delayed_transfer', 'source_use', 'resumption'];
const LISTS = { talk: { errors: object({ quote: { type: 'string' }, right: { type: 'string' } }) }, notebook: { leaks: object({ quote: { type: 'string' }, why: { type: 'string' } }) } };

export const schemaOf = (task) => object({
  ...Object.fromEntries(Object.keys(SCALES[task]).map((name) => [name, object({ score: { type: MAY_BE_MISSING.includes(name) ? ['integer', 'null'] : 'integer' }, quote: { type: 'string' }, why: { type: 'string' } })])),
  ...Object.fromEntries(Object.entries(LISTS[task]).map(([name, items]) => [name, { type: 'array', items }])),
  ...(task === 'notebook' && { burden: { type: 'string' } }),
});

// A number outside its scale is refused. A quote that is not there is kept and named, so that a person can look.
export function checked(task, answer, text) {
  const all = plain(text);
  const lost = [];
  for (const [name, most] of Object.entries(SCALES[task])) {
    const { score, quote } = answer[name];
    if (score === null ? !MAY_BE_MISSING.includes(name) : !(Number.isInteger(score) && score >= 0 && score <= most)) throw new Error(`${name} is ${score}, and its scale ends at ${most}`);
    if (score !== null && !isQuoted(quote, all)) lost.push(name);
  }
  for (const name of Object.keys(LISTS[task])) (answer[name] ?? []).forEach(({ quote }, i) => { if (!isQuoted(quote, all)) lost.push(`${name} ${i + 1}`); });
  return { ...answer, quotes_not_found: lost };
}

// The folder as the learner has it, and after it what only the next mentor reads.
export function folderOf(run) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'folder-'));
  try {
    rebuild(run, dir);
    const names = fs.readdirSync(dir, { recursive: true }).filter((name) => fs.statSync(path.join(dir, name)).isFile()).sort();
    const show = (list) => list.map((name) => `<file name="${name}">\n${read(path.join(dir, name))}\n</file>`).join('\n') || '(nothing)';
    const hidden = (name) => name.split(path.sep).some((part) => part.startsWith('.'));
    return `# Pages the learner reads\n\n${show(names.filter((name) => name.endsWith('.md') && !hidden(name)))}\n\n# Kept for the next mentor only\n\n${show(names.filter((name) => name.endsWith('.master/state.json')))}`;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const learner = (scenario) => `The mentor was told none of this.\n\n**The learner:** ${scenario.persona}\n\n**What they privately know:**\n${scenario.private_facts.map((fact) => `- ${fact}`).join('\n')}\n\n**What they privately want:** ${scenario.private_goal}`;

export function report(scores) {
  const arms = [...new Set(scores.map(({ arm }) => arm))].sort();
  const spread = (list) => (list.length ? `${Object.entries(Object.groupBy(list, String)).sort(([a], [b]) => a - b).map(([score, all]) => `${score}×${all.length}`).join(' ')} (n=${list.length})` : 'none');
  return ['talk', 'notebook'].flatMap((task) => {
    const of = scores.filter((one) => one.task === task);
    if (!of.length) return [];
    const rows = Object.keys(SCALES[task]).map((name) => [name, ...arms.map((arm) => spread(of.filter((one) => one.arm === arm).map((one) => one[name].score).filter((score) => score !== null)))]);
    const list = Object.keys(LISTS[task])[0];
    rows.push([`${list}, in all`, ...arms.map((arm) => String(of.filter((one) => one.arm === arm).reduce((sum, one) => sum + (one[list] ?? []).length, 0)))]);
    return [`${task === 'talk' ? 'The talk alone' : 'The notebook alone'}. "2×5" means that five readings gave a 2.`, '', table(['', ...arms], rows), ''];
  }).join('\n');
}

// One verdict a pair and judge: a side, if it was preferred in both orders. The scenario goes to the side with more verdicts.
export function standings(readings, [one, other]) {
  const mine = readings.filter(({ first, second }) => [first, second].sort().join() === [one, other].sort().join());
  const pairs = Object.values(Object.groupBy(mine, ({ pair, judge }) => `${pair} ${judge}`));
  const whole = pairs.filter((orders) => orders.length === 2);
  const verdicts = whole.map((orders) => ({ scenario: orders[0].scenario, better: orders[0].better === orders[1].better ? orders[0].better : 'neither' }));
  const result = { won: 0, lost: 0, tied: 0, scenarios: 0, readings_without_their_reverse: pairs.length - whole.length };
  for (const list of Object.values(Object.groupBy(verdicts, ({ scenario }) => scenario))) {
    const lead = list.filter(({ better }) => better === one).length - list.filter(({ better }) => better === other).length;
    result[lead > 0 ? 'won' : lead < 0 ? 'lost' : 'tied']++;
    result.scenarios++;
  }
  return result;
}

if (import.meta.main) {
  const usage = 'usage: node evals/master/0.3.0-beta/score.mjs talk|notebook|report <run-folder>... | pairs <arm>:<arm>... [--judge claude|codex] [--jobs 4] [--in evals/master/comparisons]';
  const { values, positionals: [task, ...rest] } = cli({ judge: { type: 'string', default: 'claude' }, jobs: { type: 'string', default: '4' }, in: { type: 'string', default: path.join(HERE, '../comparisons') } }, usage);
  const judge = JUDGES[familyOf(values.judge)];
  if (!judge || !['talk', 'notebook', 'report', 'pairs'].includes(task) || !rest.length) fail(usage);
  if (task === 'pairs') {
    const readings = fs.readdirSync(values.in).filter((name) => name.endsWith('.json')).map((name) => {
      const [a, b] = name.split('.');
      return { pair: [a, b].sort().join('.'), ...readJson(path.join(values.in, name)) };
    });
    console.log(table(['', 'won', 'lost', 'tied', 'scenarios', 'half read'], rest.map((names) => [names, ...Object.values(standings(readings, names.split(':'))).map(String)])));
  } else if (task === 'report') {
    console.log(report(rest.flatMap((dir) => fs.readdirSync(dir).filter((name) => /^score-(talk|notebook)\..*\.json$/.test(name)).map((name) => readJson(path.join(dir, name))))));
  } else {
    const model = DEFAULTS.judges[values.judge];
    const effort = familyOf(values.judge) === 'codex' ? DEFAULTS.codexJudgeEffort : undefined;
    const system = read(path.join(HERE, `prompts/${task}.md`));
    let failures = 0;
    await inParallel(rest.filter((dir) => !fs.existsSync(path.join(dir, `score-${task}.${values.judge}.json`))), values.jobs, async (dir) => {
      try {
        const run = readJson(path.join(dir, 'transcript.json'));
        if (run.status !== 'executed') throw new Error(`the run is ${run.status}`);
        const scenario = loadScenario(path.join(REPO, run.scenario.file));
        if (scenario.sha256 !== run.scenario.sha256) throw new Error(`${run.scenario.file} changed after the run`);
        const text = task === 'talk' ? packet(run).text : folderOf(run);
        const raw = path.join(dir, 'raw');
        fs.mkdirSync(raw, { recursive: true });
        const { grade, ...details } = await withEmptyFolder((cwd) => judge({ model, effort, system, prompt: `# The learner\n\n${learner(scenario)}\n\n# ${task === 'talk' ? 'The conversation' : 'The folder'}\n\n<record>\n${text}\n</record>`, schema: schemaOf(task), cwd, saveAs: path.join(raw, `score-${task}.${values.judge}`) }));
        const result = { task, arm: run.arm.name, scenario: run.scenario.id, judge: values.judge, requested_model: model, ...details, prompt_sha256: sha256(system), judged_at: new Date().toISOString(), ...checked(task, grade, text) };
        writeJson(path.join(dir, `score-${task}.${values.judge}.json`), result);
        console.log(`${path.basename(dir)}: ${Object.keys(SCALES[task]).map((name) => `${name} ${result[name].score ?? '-'}`).join(', ')}${result.quotes_not_found.length ? `; quote not found for ${result.quotes_not_found.join(', ')}` : ''}`);
      } catch (error) {
        failures++;
        console.error(`${path.basename(dir)}: ${error.message}`);
      }
    });
    if (failures) process.exitCode = 1;
  }
}
