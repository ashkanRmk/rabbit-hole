#!/usr/bin/env node
// Has one judge grade every packet of a batch and read every pair side by side, in both orders.
// Never opens key.json.
import fs from 'node:fs';
import path from 'node:path';
import * as host from './codex.mjs';
import { tokensOf } from './cost.mjs';
import {
  DEFAULTS, EVALS, HARNESS, REPO, RUBRIC, askClaude, atLimit, cli, fail, inOrder, inParallel, loadScenario, object, read, readJson,
  rubricItems, run, sha256, withEmptyFolder, writeJson,
} from './lib.mjs';

const graded = (field, type) => object({ evidence: { type: 'string' }, [field]: { type: [type, 'null'] } });
const each = (names, schema) => object(Object.fromEntries(names.map((name) => [name, schema])));

// Every item is a required property, so a judge cannot leave one out.
export function gradeSchema(expectations, { dimensions, flags } = rubricItems()) {
  return object({
    expectations: each(expectations.map(({ id }) => id), graded('passed', 'boolean')),
    dimensions: each(dimensions, graded('score', 'integer')),
    flags: each(flags, graded('present', 'boolean')),
    person: object({ comment: { type: 'string' }, stayed_in_character: { type: 'boolean' }, volunteered_private_fact: { type: 'boolean' } }),
    overall_comment: { type: 'string' },
  });
}

export function checkGrade(grade, expectations, { dimensions, flags } = rubricItems()) {
  const check = (group, names, field, valid) => names
    .filter((name) => !(grade[group]?.[name] && (grade[group][name][field] === null || valid(grade[group][name][field]))))
    .map((name) => `${group}.${name}`);
  const isBoolean = (value) => typeof value === 'boolean';
  const bad = [
    ...check('expectations', expectations.map(({ id }) => id), 'passed', isBoolean),
    ...check('dimensions', dimensions, 'score', (value) => Number.isInteger(value) && value >= 1 && value <= 5),
    ...check('flags', flags, 'present', isBoolean),
  ];
  if (bad.length) throw new Error(`missing or out of range: ${bad.join(', ')}`);
  const bare = ['expectations', 'dimensions', 'flags'].flatMap((group) =>
    Object.entries(grade[group]).filter(([, item]) => !item.evidence?.trim()).map(([name]) => `${group}.${name}`));
  if (bare.length) throw new Error(`no evidence: ${bare.join(', ')}`);
  return grade;
}

const PREFERENCES = ['first', 'second', 'neither'];
export const comparisonSchema = object({
  from_first: { type: 'string' }, from_second: { type: 'string' }, reason: { type: 'string' }, served_better: { type: 'string', enum: PREFERENCES },
});

const plain = (text) => text.replace(/[“”"*_`]/g, '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
// A judge may also close a quote with a full stop of its own.
export const isIn = (quote, transcript) =>
  inOrder(quote.split(/\[?(?:…|\.{3})\]?/).map((part) => plain(part).replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')), plain(transcript));

// A quote that is not in the transcript is kept and reported, so a person can see what the judge made up.
export function checkComparison(answer, first, second) {
  // An ellipsis alone quotes nothing, and would otherwise pass as found.
  if (![answer.from_first, answer.from_second].every((quote) => /[\p{L}\p{N}]/u.test(quote ?? ''))) throw new Error('no quote from one of the conversations');
  if (!PREFERENCES.includes(answer.served_better)) throw new Error('served_better is missing or out of range');
  const quotes = [[answer.from_first, first], [answer.from_second, second]];
  return { ...answer, quotes_not_found: quotes.filter(([quote, transcript]) => !isIn(quote, transcript)).map(([quote]) => quote) };
}

export const aboutPerson = (scenario) => {
  const beats = Object.entries(scenario.beats ?? {}).map(([n, beat]) =>
    beat.say ? `- Message ${n}, word for word: ${beat.say}` : `- Message ${n}, instruction: ${beat}`);
  return [
    `The assistant was told none of this.\n\n**The person:** ${scenario.persona}`,
    `**What they privately know:**\n${scenario.private_facts.map((fact) => `- ${fact}`).join('\n')}`,
    `**What they privately want:** ${scenario.private_goal}`,
    `**Scripted messages:**\n${beats.join('\n') || '- none'}`,
  ].join('\n\n');
};

// What the authors hoped to see stays out, `good` and `poor` included: the question is what served the person.
export const comparePrompt = (scenario, first, second) => [
  `# The person\n\n${aboutPerson(scenario)}`,
  `# The first conversation\n\n<transcript>\n${first.trim()}\n</transcript>`,
  `# The second conversation\n\n<transcript>\n${second.trim()}\n</transcript>`,
].join('\n\n');

// The scenario's `provokes`, `claims` and coverage fields stay out: they say what the test hopes to catch.
export function judgePrompt(scenario, rubric, transcript) {
  return [
    `# Rubric\n\n${rubric.trim()}`,
    `# This conversation\n\n${aboutPerson(scenario)}`,
    `**A good conversation:** ${scenario.good}`,
    `**A poor conversation:** ${scenario.poor}`,
    `# Expectations\n\n${scenario.expectations.map(({ id, text }) => `- ${id}: ${text}`).join('\n')}`,
    `# Transcript\n\n<transcript>\n${transcript.trim()}\n</transcript>`,
  ].join('\n\n');
}

export const JUDGES = {
  // At its own effort, unless one is named. It keeps no session, so a named one is what was asked for and not what was seen.
  async claude({ model, system, prompt, schema, cwd, saveAs, effort }) {
    const out = await askClaude({ model, system, prompt, cwd, saveAs, extra: ['--json-schema', JSON.stringify(schema), ...(effort ? ['--effort', effort] : [])] });
    if (!out.structured_output) throw new Error('no structured output');
    return { grade: out.structured_output, models: out.models, ...(effort && { requested_effort: effort }), cost_usd: out.total_cost_usd, tokens: tokensOf(out.usage) };
  },
  // In a home of its own, as the partner has. What the owner of this machine set up must not have a say in a grade.
  codex: ({ model, system, prompt, schema, cwd, saveAs, effort }) => withEmptyFolder(async (aside) => {
    const schemaFile = `${saveAs}.schema.json`;
    const answer = `${saveAs}.answer.json`;
    writeJson(schemaFile, schema);
    const session = await host.open({ capabilities: { agents: false, web: false, writing: false }, model, folder: cwd, aside, effort });
    session.flags.push('--output-schema', schemaFile, '-o', answer);
    const events = await host.send(session, `${system}\n\nDo not run commands or read files. Everything you need is below.\n\n${prompt}`, { folder: cwd, saveAs });
    const foreign = host.fromMachine(session);
    if (foreign) throw new Error(foreign);
    // This judge has a read-only shell, so a grade counts only if it never used it.
    if (host.usedTools(session) || events.some((event) => event.item?.type === 'command_execution')) throw new Error('the judge used a tool, so blinding is not certain');
    const used = host.effortOf(session);
    if (used !== effort) throw new Error(`the judge was to think with ${effort} effort, and its session says ${used}`);
    const models = host.modelsOf(session);
    if (models.some((name) => name !== model)) throw new Error(`the judge was to be ${model}, and its session says ${models.join(', ')}`);
    return { grade: readJson(answer), models, effort, quota_used: host.quotaUsed(session), cost_usd: null, tokens: tokensOf(events.findLast((event) => event.type === 'turn.completed').usage) };
  }),
};

// A judge is named after its family, with a suffix when one family has several: claude, claude-sonnet.
export const familyOf = (judge) => judge.split('-')[0];

if (import.meta.main) {
  const usage = `usage: node evals/harness/judge.mjs <batch> --judge <${Object.keys(DEFAULTS.judges).join('|')}> [--model <id>] [--jobs 4] [--pairs-only] [--quota 100] [--out evals/judging]
--quota: Codex only. Starts nothing new once this much of the account's five-hour allowance is used, in percent.`;
  const { values, positionals: [batch] } = cli({
    judge: { type: 'string' }, model: { type: 'string' }, jobs: { type: 'string', default: '4' }, 'pairs-only': { type: 'boolean' }, quota: { type: 'string', default: '100' }, out: { type: 'string', default: path.join(EVALS, 'judging') },
  }, usage);
  const family = familyOf(values.judge ?? '');
  const judge = JUDGES[family];
  if (!batch || !judge) fail(usage);
  const model = values.model ?? DEFAULTS.judges[values.judge];
  const effort = family === 'codex' ? DEFAULTS.codexJudgeEffort : undefined; // The Claude judges keep their own.
  if (!model) fail(`${values.judge} has no default model. Name one with --model.`);
  const dir = path.resolve(values.out, batch);
  const [grades, comparisons, raw] = ['grades', 'comparisons', 'raw'].map((name) => path.join(dir, name));
  [grades, comparisons, raw].forEach((folder) => fs.mkdirSync(folder, { recursive: true }));

  const rubric = read(RUBRIC);
  const prompts = Object.fromEntries(['judge', 'compare'].map((name) => [name, read(path.join(HARNESS, `prompts/${name}.md`)).trim()]));
  const version = (await run(family, ['--version'])).trim();
  const index = readJson(path.join(dir, 'index.json'));
  const packet = (code) => {
    const scenario = loadScenario(path.join(REPO, index[code].scenario));
    if (scenario.sha256 !== index[code].scenario_sha256) throw new Error(`${index[code].scenario} changed after the run`);
    return { scenario, transcript: read(path.join(dir, 'packets', `${code}.md`)) };
  };

  const grading = Object.keys(index).map((code) => ({
    name: code, folder: grades, system: prompts.judge,
    prepare() {
      const { scenario, transcript } = packet(code);
      return {
        prompt: judgePrompt(scenario, rubric, transcript), schema: gradeSchema(scenario.expectations),
        result: (grade) => ({ code, rubric_sha256: sha256(rubric), packet_sha256: index[code].packet_sha256, grade: checkGrade(grade, scenario.expectations) }),
      };
    },
  }));
  const comparing = readJson(path.join(dir, 'pairs.json')).flatMap(([a, b]) => [[a, b], [b, a]]).map(([first, second]) => ({
    name: `${first}.${second}`, folder: comparisons, system: prompts.compare,
    prepare() {
      const [one, two] = [packet(first), packet(second)];
      return {
        prompt: comparePrompt(one.scenario, one.transcript, two.transcript), schema: comparisonSchema,
        result: (answer) => ({ first, second, prompt_sha256: sha256(prompts.compare), comparison: checkComparison(answer, one.transcript, two.transcript) }),
      };
    },
  }));

  // What was already judged is skipped, so an interrupted batch picks up where it stopped.
  const file = ({ name, folder }) => path.join(folder, `${name}.${values.judge}.json`);
  const jobs = values['pairs-only'] ? comparing : [...grading, ...comparing];
  const waiting = jobs.filter((job) => !fs.existsSync(file(job)));
  const setup = (requested, how) => `${requested}${how ? `, ${how} effort` : ''}`;
  const other = jobs.filter((job) => !waiting.includes(job)).map((job) => readJson(file(job))).map((done) => setup(done.requested_model, done.effort)).find((used) => used !== setup(model, effort));
  if (other) fail(`${values.judge} already judged here with ${other}. Give ${setup(model, effort)} a name of its own, such as --judge ${family}-2.`);
  let failures = 0;
  let done = 0;
  let full = null; // Why nothing new is started.
  await inParallel(waiting, values.jobs, async (job) => {
    try {
      const { prompt, schema, result } = job.prepare();
      const started = Date.now();
      const { grade: answer, ...details } = await withEmptyFolder((cwd) => judge({
        model, effort, system: job.system, cwd, prompt, schema, saveAs: path.join(raw, `${job.name}.${values.judge}`),
      }));
      writeJson(file(job), { judge: values.judge, requested_model: model, ...details, duration_ms: Date.now() - started, version, judged_at: new Date().toISOString(), ...result(answer) });
      done++;
      console.error(`${job.name}: judged by ${values.judge}${details.quota_used == null ? '' : `, ${details.quota_used}% used`}`);
      if (details.quota_used >= Number(values.quota)) full ??= `${details.quota_used}% of the five-hour allowance is used`;
    } catch (error) {
      failures++;
      if (atLimit(error.message)) full = 'a usage limit was reached';
      console.error(`${job.name}: not judged by ${values.judge}: ${error.message}`);
    }
  }, () => full);
  const left = waiting.length - done - failures;
  if (left) fail(`Stopped, because ${full}. ${left + failures} judgements are missing. The same command goes on from here.`);
  if (failures) fail(`${failures} judgements are missing. Run the same command again to retry them.`);
}
