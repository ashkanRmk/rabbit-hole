#!/usr/bin/env node
// Opens the key once every grade exists and prints the results as Markdown.
import fs from 'node:fs';
import path from 'node:path';
import { conversingCost, costTable } from './cost.mjs';
import { familyOf } from './judge.mjs';
import { EVALS, REPO, RUBRIC, cli, fail, read, readJson, rubricItems, sha256, table } from './lib.mjs';

const mean = (values) => (values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null);
const show = (value) => (value === null ? '–' : value.toFixed(1));
const share = (part, whole) => `${part} of ${whole}`;
const unique = (values) => [...new Set(values)].sort();

const oneFamily = (judges) => (new Set(judges.map(familyOf)).size === 1 ? familyOf(judges[0]) : null);
// A table gets quoted without the rest of its report, so each one with judgements carries the note itself.
const judgedTable = (judges) => (head, rows) =>
  `${table(head, rows)}${oneFamily(judges) ? `\n\nJudged by one model family only (${oneFamily(judges)}).` : ''}`;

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

// From 1 to 5. The weight of what a judge could not observe is shared among the rest, in proportion.
export function weightedScore(dimensions, weights) {
  const seen = Object.entries(weights).filter(([name]) => dimensions[name].score !== null);
  const total = seen.reduce((sum, [, weight]) => sum + weight, 0);
  return total ? seen.reduce((sum, [name, weight]) => sum + weight * dimensions[name].score, 0) / total : null;
}

// A judge read the pair in both orders. Only the same preference both times counts.
export const settle = (one, other) => (one === other ? one : 'neither');

// `pairs` holds, per pair, its scenario, its two arms and what each judge preferred when either was read first.
function sideBySide(pairs, judges) {
  const table = judgedTable(judges);
  const parts = ['## Side by side', 'Which conversation served the person better. Each judge read every pair in both orders, and a preference that did not survive the change of order counts as "neither".'];
  const result = ({ preferred }, judge) => settle(...preferred[judge].map(({ arm }) => arm));
  for (const judge of judges) {
    const matchups = unique(pairs.map(({ arms }) => arms.join('|'))).map((key) => key.split('|'));
    parts.push(
      `### Judge: ${judge}`,
      table(['A', 'B', 'Pairs', 'A served better', 'B served better', 'Neither'], matchups.map(([a, b]) => {
        const outcomes = pairs.filter(({ arms }) => arms[0] === a && arms[1] === b).map((pair) => result(pair, judge));
        return [a, b, outcomes.length, ...[a, b, 'neither'].map((name) => outcomes.filter((outcome) => outcome === name).length)];
      })),
      table(['Scenario', 'A', 'B', 'Preferred when A was read first', 'Preferred when B was read first', 'Result'], pairs.map((pair) =>
        [pair.scenario, ...pair.arms, ...pair.preferred[judge].map(({ arm }) => arm), `**${result(pair, judge)}**`])),
      `What the judge gave as evidence:\n\n${pairs.flatMap(({ scenario, arms, preferred }) => preferred[judge].map(({ arm, quotes, reason, quotes_not_found: missing }, i) =>
        `- ${scenario}, ${arms[i]} read first, preferred ${arm}: ${reason} ${arms.map((name) => `${name}: “${quotes[name]}”`).join('; ')}.${missing.length ? ` **Not found word for word in the transcript:** ${missing.map((quote) => `“${quote}”`).join(', ')}.` : ''}`)).join('\n')}`,
    );
  }
  if (judges.length === 2) {
    const same = pairs.filter((pair) => result(pair, judges[0]) === result(pair, judges[1])).length;
    parts.push(`Same result from both judges: ${share(same, pairs.length)}.`);
  }
  return parts.join('\n\n');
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
  const table = judgedTable(judges);
  const arms = unique(rows.map((row) => row.arm));
  const scenarios = unique(rows.map((row) => row.scenario));
  const pick = (arm, scenario) => rows.filter((row) => row.arm === arm && (!scenario || row.scenario === scenario));
  const { weights } = rubricItems();
  const parts = [`## ${title}`];
  for (const judge of judges) {
    const passed = (group) => {
      const grades = group.flatMap((row) => Object.values(row.grades[judge].expectations)).map((item) => item.passed);
      const seen = grades.filter((value) => value !== null);
      return grades.length ? `${share(seen.filter(Boolean).length, seen.length)}${seen.length < grades.length ? ` (${grades.length - seen.length} not observable)` : ''}` : '–';
    };
    const names = (group) => Object.keys(rows[0].grades[judge][group]);
    const weighted = (group) => group.map((row) => weightedScore(row.grades[judge].dimensions, weights)).filter((score) => score !== null);
    const observed = (group) => {
      const seen = Math.round(mean(group.map((row) => names('dimensions').reduce((sum, name) => sum + (row.grades[judge].dimensions[name].score === null ? 0 : weights[name]), 0))));
      return seen < 100 ? ` (${seen}% of the weight)` : '';
    };
    const overall = (group) => (weighted(group).length ? `${mean(weighted(group)).toFixed(2)}${observed(group)}` : '–');
    parts.push(
      `### Judge: ${judge}`,
      `Weighted score, 1 to 5. The weight of a dimension that could not be observed is shared among the others:\n\n${table(['Scenario', ...arms], [
        ...scenarios.map((scenario) => [scenario, ...arms.map((arm) => overall(pick(arm, scenario)))]),
        ['**All**', ...arms.map((arm) => overall(pick(arm)))],
      ])}`,
      `Expectations met:\n\n${table(['Scenario', ...arms], [
        ...scenarios.map((scenario) => [scenario, ...arms.map((arm) => passed(pick(arm, scenario)))]),
        ['**All**', ...arms.map((arm) => passed(pick(arm)))],
      ])}`,
      `Mean score, 1 to 5, over the conversations where it could be observed:\n\n${table(['Dimension', 'Weight', ...arms], names('dimensions').map((name) =>
        [name, `${weights[name]}%`, ...arms.map((arm) => {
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

export function report(rows, judges, pairs = []) {
  const arms = unique(rows.map((row) => row.arm));
  const scenarios = unique(rows.map((row) => row.scenario));
  // Arms are compared only on scenarios that all of them ran.
  const shared = scenarios.filter((scenario) => arms.every((arm) => rows.some((row) => row.arm === arm && row.scenario === scenario)));
  const parts = [];
  if (oneFamily(judges)) parts.push(`**All judges here are from one model family, ${oneFamily(judges)}. They may share a taste, for their own family's style above all, so their agreement is weak evidence. Whether a judge from another family sees the same is unverified.**`);
  if (shared.length) parts.push(results(arms.length > 1 ? `Comparison on ${shared.join(', ')}` : `All results for ${arms[0]}`, rows.filter((row) => shared.includes(row.scenario)), judges));
  for (const arm of arms) {
    const own = rows.filter((row) => row.arm === arm);
    if (own.some((row) => !shared.includes(row.scenario))) parts.push(results(`All results for ${arm}`, own, judges));
  }

  if (pairs.length) parts.push(sideBySide(pairs, judges));

  if (judges.length === 2) {
    const graded = rows.map((row) => ({ row, ...agreement(row.grades[judges[0]], row.grades[judges[1]]) }));
    const total = (name) => graded.reduce((sum, pair) => sum + pair.counts[name], 0);
    parts.push(`## Agreement between the judges\n\nSame score: ${share(total('same'), total('scores'))}. Within one point: ${share(total('close'), total('scores'))}. Same answer on an expectation: ${share(total('agreed'), total('expectations'))}.`);
    const toRead = graded.filter((pair) => pair.toRead.length);
    if (toRead.length) parts.push(`A person should read these, where the judges differ by two points or more, or on an expectation (scores as ${judges.join('/')}):\n\n${toRead.map((pair) => `- ${pair.row.scenario}, ${pair.row.arm} (${pair.row.code}): ${pair.toRead.join(', ')}`).join('\n')}`);
  }

  parts.push(`## Conversations\n\n${judgedTable(judges)(
    ['Scenario', 'Arm', 'Code', 'Replies', 'Words per reply', 'End in a question', 'With a visual', 'Files saved', 'Separate agents', 'Searches', 'Pages opened', 'Reference files opened', 'Messages out of role, rejected', 'Judges who saw the person leave character', 'Judges who saw a private fact volunteered'],
    rows.map(({ scenario, arm, code, run, grades }) => {
      const { replies, words, questions, visuals } = replyMeasures(run.turns);
      const judgesWho = (test) => judges.filter((judge) => test(grades[judge].person)).join(', ') || 'none';
      return [
        scenario, arm, code, replies, Math.round(words / replies), questions, visuals,
        unique(run.turns.flatMap((turn) => turn.assistant.files.map((file) => file.path))).length,
        // Counted without the agents that only open a page, which is how some hosts read the web.
        ...[(turn) => turn.agents?.filter((agent) => !agent.page_reader), (turn) => turn.searches?.filter((search) => !search.failed), (turn) => turn.pages?.filter((page) => page.opened)]
          .map((pick) => run.turns.reduce((sum, turn) => sum + (pick(turn.assistant)?.length ?? 0), 0)),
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
    judges: { type: 'string', default: 'claude,codex' },
    out: { type: 'string', default: path.join(EVALS, 'judging') },
  }, usage);
  if (!batch) fail(usage);
  const dir = path.resolve(values.out, batch);
  const judges = values.judges.split(',');
  const twice = judges.find((judge, i) => judges.indexOf(judge) !== i);
  if (twice) fail(`${twice} is named twice. A judge always agrees with itself.`);
  const codes = Object.keys(readJson(path.join(dir, 'index.json')));
  const gradeFile = (code, judge) => path.join(dir, 'grades', `${code}.${judge}.json`);
  const missing = codes.flatMap((code) => judges.filter((judge) => !fs.existsSync(gradeFile(code, judge))).map((judge) => `${code} by ${judge}`));
  const pairFile = (first, second, judge) => path.join(dir, 'comparisons', `${first}.${second}.${judge}.json`);
  const pairCodes = readJson(path.join(dir, 'pairs.json'));
  missing.push(...pairCodes.flatMap(([a, b]) => [[a, b], [b, a]]).flatMap((order) =>
    judges.filter((judge) => !fs.existsSync(pairFile(...order, judge))).map((judge) => `${order.join(' beside ')} by ${judge}`)));
  // One model under two names is still one judge.
  const modelOf = (judge) => (fs.existsSync(gradeFile(codes[0], judge)) ? readJson(gradeFile(codes[0], judge)).requested_model : judge);
  const same = judges.flatMap((one, i) => judges.slice(i + 1).map((other) => [one, other])).find(([one, other]) => modelOf(one) === modelOf(other));
  if (same) fail(`${same.join(' and ')} are both ${modelOf(same[0])}. A judge always agrees with itself.`);
  if (missing.length) fail(`The key stays closed until everything is judged. Missing: ${missing.join(', ')}`);

  const key = readJson(path.join(dir, 'key.json'));
  const rows = codes.map((code) => ({
    code, ...key[code], run: readJson(path.join(REPO, key[code].run, 'transcript.json')),
    grades: Object.fromEntries(judges.map((judge) => [judge, readJson(gradeFile(code, judge)).grade])),
  })).sort((a, b) => a.scenario.localeCompare(b.scenario) || a.arm.localeCompare(b.arm));
  const pairs = pairCodes.map((codes) => {
    const [a, b] = codes.toSorted((one, other) => key[one].arm.localeCompare(key[other].arm));
    const preferred = Object.fromEntries(judges.map((judge) => [judge, [[a, b], [b, a]].map(([first, second]) => {
      const { from_first, from_second, reason, served_better, quotes_not_found } = readJson(pairFile(first, second, judge)).comparison;
      return {
        arm: { first: key[first].arm, second: key[second].arm, neither: 'neither' }[served_better],
        quotes: { [key[first].arm]: from_first, [key[second].arm]: from_second }, reason, quotes_not_found,
      };
    })]));
    return { scenario: key[a].scenario, arms: [key[a].arm, key[b].arm], preferred };
  }).sort((one, other) => one.arms.join().localeCompare(other.arms.join()) || one.scenario.localeCompare(other.scenario));
  const judging = (work, file) => { const { judge: by, cost_usd: usd, tokens, duration_ms } = readJson(file); return { work, by, usd, tokens, minutes: duration_ms / 60_000 }; };
  const costs = costTable([
    ...rows.filter(({ run, code }, i) => run.status === 'executed' && i === rows.findIndex((row) => key[row.code].run === key[code].run)).map(({ arm, run, code }) => ({ work: 'Conversing', by: arm, ...conversingCost(run, path.join(REPO, key[code].run)) })),
    ...judges.flatMap((judge) => codes.map((code) => judging('Grading', gradeFile(code, judge)))),
    ...judges.flatMap((judge) => pairCodes.flatMap(([a, b]) => [[a, b], [b, a]]).map((order) => judging('Side by side', pairFile(...order, judge)))),
  ]);
  const setup = unique(rows.map(({ run }) => `${run.versions.claude_code}${run.versions.codex ? `, ${run.versions.codex}` : ''}, assistant ${run.assistant.models.join(' + ')}, person ${run.person.models.join(' + ')}, limit ${run.turn_limit}, offered ${run.assistant.tools_offered.toSorted().join(' ') || 'what Codex does not list'}`));
  const statuses = [...Map.groupBy(rows, ({ run }) => run.status)].map(([status, group]) => `${group.length} ${status}`).sort().join(', ');
  const outdated = codes.flatMap((code) => judges.filter((judge) => readJson(gradeFile(code, judge)).rubric_sha256 !== sha256(read(RUBRIC)))).length;
  const warning = outdated ? `\n\n**${outdated} ${outdated === 1 ? 'grade was' : 'grades were'} given with another version of the rubric.**` : '';
  const judged = judges.map((judge) => {
    const all = codes.map((code) => readJson(gradeFile(code, judge)));
    const efforts = unique(all.map((grade) => grade.effort).filter(Boolean));
    return `${judge} (${unique(all.flatMap((grade) => grade.models)).join(', ')}${efforts.length ? `, ${efforts.join(' and ')} effort` : ''}; ${unique(all.map((grade) => grade.version)).join(', ')})`;
  });
  console.log(`# Batch ${batch}\n\n${statuses} conversations. Setup: ${setup.join('; ')}. Judges: ${judged.join('; ')}.${warning}\n\n${report(rows, judges, pairs)}\n\n## Cost\n\n${costs}\n\nMeans for one conversation or one judgement. Minutes are clock time, and several can run at once. Judgements that failed and were asked for again are not counted.`);
}
