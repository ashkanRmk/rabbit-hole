#!/usr/bin/env node
// Has one judge grade every packet of a batch and read every pair side by side, in both orders.
// Never opens key.json.
import fs from 'node:fs';
import path from 'node:path';
import { tokensOf } from './cost.mjs';
import {
  DEFAULTS, EVALS, HARNESS, REPO, RUBRIC, askClaude, cli, fail, jsonLines, loadScenario, read, readJson, rubricItems, run, sha256,
  withEmptyFolder, writeJson,
} from './lib.mjs';

const object = (properties) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties), properties });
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
// A judge may shorten a quote with an ellipsis or close it with a full stop of its own.
const isIn = (quote, transcript) => quote.split(/\[?(?:…|\.{3})\]?/).map((part) => plain(part).replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
  .every((part) => plain(transcript).includes(part));

// A quote that is not in the transcript is kept and reported, so a person can see what the judge made up.
export function checkComparison(answer, first, second) {
  // An ellipsis alone quotes nothing, and would otherwise pass as found.
  if (![answer.from_first, answer.from_second].every((quote) => /[\p{L}\p{N}]/u.test(quote ?? ''))) throw new Error('no quote from one of the conversations');
  if (!PREFERENCES.includes(answer.served_better)) throw new Error('served_better is missing or out of range');
  const quotes = [[answer.from_first, first], [answer.from_second, second]];
  return { ...answer, quotes_not_found: quotes.filter(([quote, transcript]) => !isIn(quote, transcript)).map(([quote]) => quote) };
}

const aboutPerson = (scenario) => {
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

const JUDGES = {
  async claude({ model, system, prompt, schema, cwd, saveAs }) {
    const out = await askClaude({ model, system, prompt, cwd, saveAs, extra: ['--json-schema', JSON.stringify(schema)] });
    if (!out.structured_output) throw new Error('no structured output');
    return { grade: out.structured_output, models: out.models, cost_usd: out.total_cost_usd, tokens: tokensOf(out.usage) };
  },
  async codex({ model, system, prompt, schema, cwd, saveAs }) {
    const schemaFile = `${saveAs}.schema.json`;
    const answer = `${saveAs}.answer.json`;
    writeJson(schemaFile, schema);
    const events = jsonLines(await run('codex', [
      'exec', '--ignore-user-config', '--ephemeral', '--skip-git-repo-check', '-s', 'read-only',
      '-C', cwd, '--output-schema', schemaFile, '-o', answer, '--json', '-m', model, '-',
    ], { input: `${system}\n\nDo not run commands or read files. Everything you need is below.\n\n${prompt}`, cwd, saveAs }));
    // This judge has a read-only shell, so a grade counts only if it never used it.
    const commands = events.filter((event) => event.item?.type === 'command_execution').length;
    if (commands) throw new Error('the judge ran shell commands, so blinding is not certain');
    return { grade: readJson(answer), models: [model], cost_usd: null, tokens: tokensOf(events.findLast((event) => event.type === 'turn.completed').usage) };
  },
};

// A judge is named after its family, with a suffix when one family has several: claude, claude-sonnet.
export const familyOf = (judge) => judge.split('-')[0];

if (import.meta.main) {
  const usage = `usage: node evals/harness/judge.mjs <batch> --judge <${Object.keys(DEFAULTS.judges).join('|')}> [--model <id>] [--jobs 4] [--pairs-only] [--out evals/judging]`;
  const { values, positionals: [batch] } = cli({
    judge: { type: 'string' }, model: { type: 'string' }, jobs: { type: 'string', default: '4' }, 'pairs-only': { type: 'boolean' }, out: { type: 'string', default: path.join(EVALS, 'judging') },
  }, usage);
  const family = familyOf(values.judge ?? '');
  const judge = JUDGES[family];
  if (!batch || !judge) fail(usage);
  const model = values.model ?? DEFAULTS.judges[values.judge];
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
  const other = jobs.filter((job) => !waiting.includes(job)).map((job) => readJson(file(job)).requested_model).find((used) => used !== model);
  if (other) fail(`${values.judge} already judged here with ${other}. Give ${model} a name of its own, such as --judge ${family}-2.`);
  let failures = 0;
  const judgeNext = async () => {
    const job = waiting.shift();
    if (!job) return;
    try {
      const { prompt, schema, result } = job.prepare();
      const started = Date.now();
      const { grade: answer, ...details } = await withEmptyFolder((cwd) => judge({
        model, system: job.system, cwd, prompt, schema, saveAs: path.join(raw, `${job.name}.${values.judge}`),
      }));
      writeJson(file(job), { judge: values.judge, requested_model: model, ...details, duration_ms: Date.now() - started, version, judged_at: new Date().toISOString(), ...result(answer) });
      console.error(`${job.name}: judged by ${values.judge}`);
    } catch (error) {
      failures++;
      console.error(`${job.name}: not judged by ${values.judge}: ${error.message}`);
    }
    await judgeNext();
  };
  await Promise.all(Array.from({ length: Math.max(1, Number(values.jobs) || 1) }, judgeNext));
  if (failures) fail(`${failures} judgements are missing. Run the same command again to retry them.`);
}
