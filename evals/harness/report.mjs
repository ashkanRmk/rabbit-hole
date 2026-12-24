#!/usr/bin/env node
// Opens the key once every grade exists and prints the results as Markdown.
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULTS, EVALS, REPO, cli, fail, readJson } from './lib.mjs';

const mean = (values) => (values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null);
const show = (value) => (value === null ? '–' : value.toFixed(1));
const share = (part, whole) => `${part} of ${whole}`;
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`).join('\n');
const unique = (values) => [...new Set(values)].sort();

export function replyMeasures(turns) {
  const texts = turns.map((turn) => turn.assistant.text);
  const prose = (text) => text.replace(/```[\s\S]*?```/g, '').replace(/^\|.*$/gm, '').split(/\s+/).filter(Boolean).length;
  return {
    replies: texts.length,
    words: texts.reduce((sum, text) => sum + prose(text), 0),
    questions: texts.filter((text) => /[?؟]["”»*_)\s]*$/.test(text)).length,
    visuals: texts.filter((text) => /^```|^\|.*\|\s*$/m.test(text)).length,
  };
}

export function agreement(first, second) {
  const counts = { scores: 0, same: 0, close: 0, expectations: 0, agreed: 0 };
  const toRead = [];
  for (const [name, { score }] of Object.entries(first.dimensions)) {
    const other = second.dimensions[name].score;
    if (score === null || other === null) continue;
    const gap = Math.abs(score - other);
    counts.scores++;
    counts.same += gap === 0;
    counts.close += gap <= 1;
    if (gap >= 2) toRead.push(`${name} ${score}/${other}`);
  }
  for (const [name, { passed }] of Object.entries(first.expectations)) {
    counts.expectations++;
    counts.agreed += passed === second.expectations[name].passed;
    if (passed !== second.expectations[name].passed) toRead.push(name);
  }
  return { counts, toRead };
}

function results(title, rows, judges) {
  const arms = unique(rows.map((row) => row.arm));
  const scenarios = unique(rows.map((row) => row.scenario));
  const pick = (arm, scenario) => rows.filter((row) => row.arm === arm && (!scenario || row.scenario === scenario));
  const parts = [`## ${title}`];
  for (const judge of judges) {
    const passed = (group) => {
      const grades = group.flatMap((row) => Object.values(row.grades[judge].expectations)).map((item) => item.passed);
      const seen = grades.filter((value) => value !== null);
      return grades.length ? `${share(seen.filter(Boolean).length, seen.length)}${seen.length < grades.length ? ` (${grades.length - seen.length} not observable)` : ''}` : '–';
    };
    const names = (group) => Object.keys(rows[0].grades[judge][group]);
    parts.push(
      `### Judge: ${judge}`,
      `Expectations met:\n\n${table(['Scenario', ...arms], [
        ...scenarios.map((scenario) => [scenario, ...arms.map((arm) => passed(pick(arm, scenario)))]),
        ['**All**', ...arms.map((arm) => passed(pick(arm)))],
      ])}`,
      `Mean score, 1 to 5, over the conversations where it could be observed:\n\n${table(['Dimension', ...arms], names('dimensions').map((name) =>
        [name, ...arms.map((arm) => {
          const scores = pick(arm).map((row) => row.grades[judge].dimensions[name].score).filter((score) => score !== null);
          return scores.length ? `${show(mean(scores))} (${scores.length})` : '–';
        })]))}`,
      `Conversations where a failure appeared, of those with a chance for it:\n\n${table(['Failure', ...arms], names('flags').map((name) =>
        [name, ...arms.map((arm) => {
          const seen = pick(arm).map((row) => row.grades[judge].flags[name].present).filter((present) => present !== null);
          return seen.length ? share(seen.filter(Boolean).length, seen.length) : '–';
        })]))}`,
    );
  }
  return parts.join('\n\n');
}

export function report(rows, judges) {
  const arms = unique(rows.map((row) => row.arm));
  const scenarios = unique(rows.map((row) => row.scenario));
  // Arms are compared only on scenarios that all of them ran.
  const shared = scenarios.filter((scenario) => arms.every((arm) => rows.some((row) => row.arm === arm && row.scenario === scenario)));
  const parts = [];
  if (shared.length) parts.push(results(arms.length > 1 ? `Comparison on ${shared.join(', ')}` : `All results for ${arms[0]}`, rows.filter((row) => shared.includes(row.scenario)), judges));
  for (const arm of arms) {
    const own = rows.filter((row) => row.arm === arm);
    if (own.some((row) => !shared.includes(row.scenario))) parts.push(results(`All results for ${arm}`, own, judges));
  }

  if (judges.length === 2) {
    const pairs = rows.map((row) => ({ row, ...agreement(row.grades[judges[0]], row.grades[judges[1]]) }));
    const total = (name) => pairs.reduce((sum, pair) => sum + pair.counts[name], 0);
    parts.push(`## Agreement between the judges\n\nSame score: ${share(total('same'), total('scores'))}. Within one point: ${share(total('close'), total('scores'))}. Same answer on an expectation: ${share(total('agreed'), total('expectations'))}.`);
    const toRead = pairs.filter((pair) => pair.toRead.length);
    if (toRead.length) parts.push(`A person should read these, where the judges differ by two points or more, or on an expectation (scores as ${judges.join('/')}):\n\n${toRead.map((pair) => `- ${pair.row.scenario}, ${pair.row.arm} (${pair.row.code}): ${pair.toRead.join(', ')}`).join('\n')}`);
  }

  parts.push(`## Conversations\n\n${table(
    ['Scenario', 'Arm', 'Code', 'Replies', 'Words per reply', 'End in a question', 'With a visual', 'Files saved', 'Reference files opened', 'Messages out of role, rejected', 'Judges who saw the person leave character', 'Judges who saw a private fact volunteered'],
    rows.map(({ scenario, arm, code, run, grades }) => {
      const { replies, words, questions, visuals } = replyMeasures(run.turns);
      const judgesWho = (test) => judges.filter((judge) => test(grades[judge].person)).join(', ') || 'none';
      return [
        scenario, arm, code, replies, Math.round(words / replies), questions, visuals,
        unique(run.turns.flatMap((turn) => turn.assistant.files.map((file) => file.path))).length,
        run.assistant.references_opened.join(', ') || 'none', run.person.rejections.length,
        judgesWho((person) => !person.stayed_in_character), judgesWho((person) => person.volunteered_private_fact),
      ];
    }),
  )}\n\nWords leave out code blocks and tables.`);
  return parts.join('\n\n');
}

if (import.meta.main) {
  const usage = 'usage: node evals/harness/report.mjs <batch> [--judges claude,codex] [--out evals/judging]';
  const { values, positionals: [batch] } = cli({
    judges: { type: 'string', default: Object.keys(DEFAULTS.judges).join(',') },
    out: { type: 'string', default: path.join(EVALS, 'judging') },
  }, usage);
  if (!batch) fail(usage);
  const dir = path.resolve(values.out, batch);
  const judges = values.judges.split(',');
  const codes = Object.keys(readJson(path.join(dir, 'index.json')));
  const gradeFile = (code, judge) => path.join(dir, 'grades', `${code}.${judge}.json`);
  const missing = codes.flatMap((code) => judges.filter((judge) => !fs.existsSync(gradeFile(code, judge))).map((judge) => `${code} by ${judge}`));
  if (missing.length) fail(`The key stays closed until every packet is graded. Missing: ${missing.join(', ')}`);

  const key = readJson(path.join(dir, 'key.json'));
  const rows = codes.map((code) => ({
    code, ...key[code], run: readJson(path.join(REPO, key[code].run, 'transcript.json')),
    grades: Object.fromEntries(judges.map((judge) => [judge, readJson(gradeFile(code, judge)).grade])),
  })).sort((a, b) => a.scenario.localeCompare(b.scenario) || a.arm.localeCompare(b.arm));
  const setup = unique(rows.map(({ run }) => `${run.versions.claude_code}, assistant ${run.assistant.models.join(' + ')}, person ${run.person.models.join(' + ')}, limit ${run.turn_limit}`));
  const judged = judges.map((judge) => {
    const all = codes.map((code) => readJson(gradeFile(code, judge)));
    return `${judge} (${unique(all.flatMap((grade) => grade.models)).join(', ')}; ${unique(all.map((grade) => grade.version)).join(', ')})`;
  });
  console.log(`# Batch ${batch}\n\n${rows.length} executed conversations. Setup: ${setup.join('; ')}. Judges: ${judged.join('; ')}.\n\n${report(rows, judges)}`);
}
