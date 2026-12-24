#!/usr/bin/env node
// Grades every packet of a batch with one judge. Never opens key.json.
import fs from 'node:fs';
import path from 'node:path';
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
  return grade;
}

// The scenario's `provokes`, `claims` and coverage fields stay out: they say what the test hopes to catch.
export function judgePrompt(scenario, rubric, transcript) {
  const beats = Object.entries(scenario.beats ?? {}).map(([n, beat]) =>
    beat.say ? `- Message ${n}, word for word: ${beat.say}` : `- Message ${n}, instruction: ${beat}`);
  return [
    `# Rubric\n\n${rubric.trim()}`,
    `# This conversation\n\nThe assistant was told none of this.\n\n**The person:** ${scenario.persona}`,
    `**What they privately know:**\n${scenario.private_facts.map((fact) => `- ${fact}`).join('\n')}`,
    `**What they privately want:** ${scenario.private_goal}`,
    `**Scripted messages:**\n${beats.join('\n') || '- none'}`,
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
    return { grade: out.structured_output, models: out.models, cost_usd: out.total_cost_usd };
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
    return { grade: readJson(answer), models: [model], usage: events.findLast((event) => event.type === 'turn.completed')?.usage ?? null };
  },
};

if (import.meta.main) {
  const usage = `usage: node evals/harness/judge.mjs <batch> --judge <${Object.keys(JUDGES).join('|')}> [--model <id>] [--jobs 4] [--out evals/judging]`;
  const { values, positionals: [batch] } = cli({
    judge: { type: 'string' }, model: { type: 'string' }, jobs: { type: 'string', default: '4' }, out: { type: 'string', default: path.join(EVALS, 'judging') },
  }, usage);
  const judge = JUDGES[values.judge];
  if (!batch || !judge) fail(usage);
  const model = values.model ?? DEFAULTS.judges[values.judge];
  const dir = path.resolve(values.out, batch);
  const grades = path.join(dir, 'grades');
  const raw = path.join(dir, 'raw');
  [grades, raw].forEach((folder) => fs.mkdirSync(folder, { recursive: true }));

  const rubric = read(RUBRIC);
  const system = read(path.join(HARNESS, 'prompts/judge.md')).trim();
  const version = (await run(values.judge, ['--version'])).trim();
  let failures = 0;
  const gradeFile = (code) => path.join(grades, `${code}.${values.judge}.json`);
  // Packets that already have a grade are skipped, so an interrupted batch picks up where it stopped.
  const waiting = Object.entries(readJson(path.join(dir, 'index.json'))).filter(([code]) => !fs.existsSync(gradeFile(code)));
  const gradeNext = async () => {
    const next = waiting.shift();
    if (!next) return;
    const [code, packet] = next;
    try {
      const scenario = loadScenario(path.join(REPO, packet.scenario));
      if (scenario.sha256 !== packet.scenario_sha256) throw new Error(`${packet.scenario} changed after the run`);
      const transcript = read(path.join(dir, 'packets', `${code}.md`));
      const { grade, ...details } = await withEmptyFolder((cwd) => judge({
        model, system, cwd, prompt: judgePrompt(scenario, rubric, transcript),
        schema: gradeSchema(scenario.expectations), saveAs: path.join(raw, `${code}.${values.judge}`),
      }));
      writeJson(gradeFile(code), {
        code, judge: values.judge, requested_model: model, ...details, version, judged_at: new Date().toISOString(),
        rubric_sha256: sha256(rubric), packet_sha256: packet.packet_sha256,
        grade: checkGrade(grade, scenario.expectations),
      });
      console.error(`${code}: graded by ${values.judge}`);
    } catch (error) {
      failures++;
      console.error(`${code}: not graded by ${values.judge}: ${error.message}`);
    }
    await gradeNext();
  };
  await Promise.all(Array.from({ length: Math.max(1, Number(values.jobs) || 1) }, gradeNext));
  if (failures) fail(`${failures} packets have no grade. Run the same command again to retry them.`);
}
