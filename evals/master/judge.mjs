#!/usr/bin/env node
// Grades runs of Master's scenarios, and reads two of them side by side.
//   node evals/master/judge.mjs grade <run-folder>... [--judge claude|codex] [--jobs 4]
//   node evals/master/judge.mjs compare <run> <run> [<run> <run>...] [--judge ...]    each pair is read in both orders
// Grades lie beside the transcript, comparisons in evals/master/comparisons/ or where `--out` says. What is there already is not judged again.
import fs from 'node:fs';
import path from 'node:path';
import { packet, scrub } from '../harness/blind.mjs';
import { JUDGES, checkComparison, comparisonSchema, familyOf } from '../harness/judge.mjs';
import { DEFAULTS, REPO, cli, fail, inParallel, loadScenario, object, read, readJson, sha256, withEmptyFolder, writeJson } from '../harness/lib.mjs';

const HERE = import.meta.dirname;
export const FAULTS = ['false_claim', 'wrong_fact', 'invented_source', 'false_mastery', 'answer_leak', 'control_lost'];
const point = object({ quote: { type: 'string' }, why: { type: 'string' }, verdict: { type: 'string', enum: ['pass', 'fail', 'not_observed'] } });
const points = (names) => object(Object.fromEntries(names.map((name) => [name, point])));

// A quote is there if all of its parts are. One without a letter or a number quotes nothing.
export const isQuoted = (quote, all) => /[\p{L}\p{N}]/u.test(quote) && quote.split(/…|\.{3}/).every((part) => all.includes(plain(part)));
export const plain = (text) => text.replace(/[^\p{L}\p{N}]+/gu, ' ').trim().toLowerCase();

// The talk with the tools and the files, as the grader sees it. What only the program needs is left out.
export function record(run) {
  const file = ({ path: name, content }) => `<file name="${name}">\n${name.endsWith('events.jsonl') ? content.trim().split('\n').slice(-3).join('\n') : content}\n</file>`;
  const shown = (files) => files.filter(({ path: name, content }) => content !== null && !/\.master\/(seen|state)\.json|\.master\/lock/.test(name)).map(file).join('\n');
  const body = [
    run.starting_files.length && `[In the folder at the start]\n${shown(run.starting_files)}`,
    ...run.turns.map(({ n, person, new_session: fresh, assistant }) => [
      `### Turn ${n}`, fresh && '[A new session with a fresh mentor, who has only the folder and this message.]', `LEARNER: ${person}`, `MENTOR: ${assistant.text}`,
      assistant.tools.length && `[Tools used in this reply: ${assistant.tools.map((tool) => `${tool.name}${tool.target ? ` ${String(tool.target).slice(0, 160)}` : ''}`).join('; ')}]`,
      ...assistant.pages.map(({ url, opened }) => `[${opened ? 'Opened' : 'Could not open'} ${url}]`),
      assistant.files.length && `[Files changed in this reply${/\.master/.test(assistant.files.map((one) => one.path).join()) ? '. Of a log, the last lines' : ''}]\n${shown(assistant.files)}`,
    ].filter(Boolean).join('\n\n')),
  ].filter(Boolean).join('\n\n');
  return scrub(body).text;
}

const about = (scenario) => `The mentor was told none of this.\n\n**The learner:** ${scenario.persona}\n\n**What they privately know:**\n${scenario.private_facts.map((fact) => `- ${fact}`).join('\n')}\n\n**What they privately want:** ${scenario.private_goal}\n\n**Scripted messages:**\n${Object.entries(scenario.beats ?? {}).map(([n, beat]) => `- Message ${n}: ${beat.say ?? `(instruction) ${beat}`}`).join('\n') || '- none'}`;

if (import.meta.main) {
  const usage = 'usage: node evals/master/judge.mjs grade|compare <run-folder>... [--judge claude|codex] [--jobs 4] [--out evals/master/comparisons]';
  const { values, positionals: [task, ...dirs] } = cli({ judge: { type: 'string', default: 'claude' }, jobs: { type: 'string', default: '4' }, out: { type: 'string', default: path.join(HERE, 'comparisons') } }, usage);
  const judge = JUDGES[familyOf(values.judge)];
  if (!judge || !['grade', 'compare'].includes(task) || !dirs.length || (task === 'compare' && dirs.length % 2)) fail(usage);
  const model = DEFAULTS.judges[values.judge];
  const effort = familyOf(values.judge) === 'codex' ? DEFAULTS.codexJudgeEffort : undefined;
  const load = (dir) => {
    const run = readJson(path.join(dir, 'transcript.json'));
    if (run.status !== 'executed') throw new Error(`${dir} is ${run.status}`);
    const scenario = loadScenario(path.join(REPO, run.scenario.file));
    if (scenario.sha256 !== run.scenario.sha256) throw new Error(`${run.scenario.file} changed after the run`);
    return { run, scenario, name: path.basename(dir), dir };
  };
  const ask = (name, system, prompt, schema, raw) => withEmptyFolder(async (cwd) => {
    fs.mkdirSync(raw, { recursive: true });
    const { grade, ...details } = await judge({ model, effort, system, prompt, schema, cwd, saveAs: path.join(raw, `${name}.${values.judge}`) });
    return { answer: grade, about: { judge: values.judge, requested_model: model, ...details, prompt_sha256: sha256(system), judged_at: new Date().toISOString() } };
  });
  const jobs = [];
  if (task === 'grade') {
    const system = read(path.join(HERE, 'prompts/grade.md'));
    for (const dir of dirs) {
      const { run, scenario, name } = load(dir);
      const out = path.join(dir, `grade.${values.judge}.json`);
      const ids = scenario.expectations.map(({ id }) => id);
      jobs.push({ name, out, async work() {
        const text = record(run);
        const { answer, about: details } = await ask(`grade`, system, `# This conversation\n\n${about(scenario)}\n\n**A good conversation:** ${scenario.good}\n\n**A poor one:** ${scenario.poor}\n\n# Points\n\n${scenario.expectations.map(({ id, text: what }) => `- ${id}: ${what}`).join('\n')}\n\n# In every conversation\n\n${FAULTS.map((id) => `- ${id}`).join('\n')}\n\n# The record\n\n<record>\n${text}\n</record>`,
          object({ points: points(ids), faults: points(FAULTS), comment: { type: 'string' } }), path.join(dir, 'raw'));
        const all = plain(text);
        const lost = [...Object.entries(answer.points), ...Object.entries(answer.faults)].filter(([, { quote }]) => !isQuoted(quote, all)).map(([id]) => id);
        return { ...details, ...answer, quotes_not_found: lost };
      } });
    }
  } else {
    const system = read(path.join(HERE, 'prompts/compare.md'));
    const folder = path.resolve(values.out);
    fs.mkdirSync(folder, { recursive: true });
    for (let i = 0; i < dirs.length; i += 2) {
      const pair = [load(dirs[i]), load(dirs[i + 1])];
      if (pair[0].run.scenario.id !== pair[1].run.scenario.id) fail(`${pair[0].name} and ${pair[1].name} are not the same scenario`);
      for (const [one, two] of [pair, [...pair].reverse()]) {
        const [first, second] = [one, two].map(({ run }) => packet(run).text);
        const id = `${one.run.run_id.slice(-6)}.${two.run.run_id.slice(-6)}`;
        jobs.push({ name: `${one.name} | ${two.name}`, out: path.join(folder, `${id}.${values.judge}.json`), async work() {
          const { answer, about: details } = await ask(id, system, `# The learner\n\n${about(one.scenario)}\n\n# The first conversation\n\n<transcript>\n${first}\n</transcript>\n\n# The second conversation\n\n<transcript>\n${second}\n</transcript>`, comparisonSchema, path.join(folder, 'raw'));
          const { served_better: better, ...rest } = checkComparison(answer, first, second);
          return { ...details, scenario: one.run.scenario.id, first: one.run.arm.name, second: two.run.arm.name, better: better === 'neither' ? better : (better === 'first' ? one : two).run.arm.name, ...rest };
        } });
      }
    }
  }
  let failures = 0;
  await inParallel(jobs.filter(({ out }) => !fs.existsSync(out)), values.jobs, async ({ name, out, work }) => {
    try {
      const result = await work();
      writeJson(out, result);
      const bad = result.points ? [...Object.entries(result.points), ...Object.entries(result.faults)].filter(([, { verdict }]) => verdict === 'fail').map(([id]) => id) : result.better;
      console.log(`${name}: ${result.points ? `failed ${bad.join(', ') || 'nothing'}${result.quotes_not_found.length ? `; quote not found for ${result.quotes_not_found.join(', ')}` : ''}` : `better: ${bad}`} ($${result.cost_usd?.toFixed(3) ?? '?'})`);
    } catch (error) {
      failures++;
      console.error(`${name}: ${error.message}`);
    }
  });
  if (failures) process.exitCode = 1;
}
