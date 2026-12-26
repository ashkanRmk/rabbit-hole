#!/usr/bin/env node
// Writes results.json: every conversation and every verdict of this evaluation, without a word of any conversation.
//   node evals/explore/export.mjs
import fs from 'node:fs';
import path from 'node:path';
import { readJson, writeJson } from '../harness/lib.mjs';
import { FAULTS, verdictsOf } from './compare.mjs';

const HERE = import.meta.dirname;
const folders = (name) => fs.readdirSync(path.join(HERE, name)).sort();
const sum = (items) => items.reduce((total, item) => total + (item ?? 0), 0);

const runs = folders('runs').map((dir) => path.join(HERE, 'runs', dir, 'transcript.json')).filter((file) => fs.existsSync(file)).map(readJson).map((run) => ({
  run: run.run_id, scenario: run.scenario.id, arm: run.arm.name, commit: run.arm.commit ?? null, skill: run.arm.skills.map(({ sha256 }) => sha256).join() || null,
  model: run.assistant.requested_model, requested_effort: run.assistant.requested_effort, stated_effort: [...new Set(run.assistant.sessions.map(({ effort }) => effort))].join(),
  withheld: Object.entries(run.capabilities ?? {}).filter(([, offered]) => !offered).map(([name]) => name).join() || null,
  status: run.status, replies: run.turns.length, seconds: Math.round(sum(run.turns.map(({ assistant }) => assistant.duration_ms)) / 1000), words: sum(run.turns.map(({ assistant }) => assistant.text.split(/\s+/).length)),
  output_tokens: sum(run.turns.map(({ assistant }) => assistant.output_tokens)), partner_usd: run.assistant.cost_usd, person_usd: run.person.cost_usd,
}));

// A pair of the final comparison that was read again counts only in `final-clean`, and `final-extra` was read by mistake. See plan.md, 11 and 14.
const key = ({ judge, runs: pair }) => `${judge} ${pair.toSorted().join(' ')}`;
const again = new Set(verdictsOf(['final-clean']).map(key));
const counts = (batch, verdict) => batch !== 'final-extra' && !(batch === 'final' && again.has(key(verdict)));

const verdicts = folders('comparisons').flatMap((batch) => verdictsOf([batch]).map((one) => ({ ...one, counts: counts(batch, one) })).map(({ counts: counted, judge, scenario, language, partner, arms, runs: pair, verdict, readings }) => ({
  batch, counts: counted, scenario, language, partner, judge, judge_model: readings[0].requested_model, judge_effort: readings[0].effort, arms, runs: pair, verdict,
  readings: readings.map(({ first, valid, better }) => ({ first, valid, better })),
  faults: Object.fromEntries(arms.map((arm) => [arm, Object.fromEntries(FAULTS.map((kind) => [kind, sum(readings.filter(({ valid }) => valid).map(({ first, answer }) => (first === arm ? answer.first : answer.second).faults.filter((fault) => fault.kind === kind).length))]).filter(([, n]) => n))])),
  usd: readings.some(({ cost_usd: usd }) => usd === null) ? null : sum(readings.map(({ cost_usd: usd }) => usd)),
})));

writeJson(path.join(HERE, 'results.json'), { runs, verdicts });
console.log(`${runs.length} conversations and ${verdicts.length} verdicts`);
