#!/usr/bin/env node
// Runs the evaluation of the plan, one step at a time. Without --spend it only prints the commands and what they cost by experience.
//   node evals/master/0.3.0-beta/run.mjs <step>...                     what it would do
//   node evals/master/0.3.0-beta/run.mjs <step>... --spend 25          do it, and start nothing that would go over $25 in this folder
//   node evals/master/0.3.0-beta/run.mjs status                        what is there, what is missing, what it cost
// Steps: dev, pair, regression, held-back are conversations. grade, score, compare, readers read what is there. activation is on its own.
// Options: --out evals/master/runs/0.3.0-beta, --only d01,v (how the names of scenarios begin, or whole names of prompts of activation), --arms master,bare, --repeat 2, --jobs 4, --judges claude,codex, --hosts claude,codex
// An interrupted step goes on with the same command; only activation begins anew. Runs of another text of the skill do not count: a change of skills/master begins anew.
// The limit counts what was spent and what the running commands should cost. One that costs more than expected can still go over it a little.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { loadArm } from '../../harness/arms.mjs';
import { REPO, cli, fail, hashFolder, inParallel, readJson, table } from '../../harness/lib.mjs';
import { rebuild } from '../look.mjs';

const HERE = path.relative(REPO, import.meta.dirname);
const RIVALS = ['master-0.2.0', 'mentor-prompt', 'mentor-50', 'bare'];
const inFolder = (folder, wanted = () => true) => fs.readdirSync(path.join(REPO, folder)).filter((name) => name.endsWith('.json') && wanted(name)).sort().map((name) => path.join(folder, name));
export const TALKS = {
  dev: { files: inFolder(`${HERE}/scenarios`, (name) => name.startsWith('d')), arms: ['master', 'master-0.2.0'], repeat: 1 },
  pair: { files: inFolder(`${HERE}/scenarios`, (name) => name.startsWith('a')), arms: ['master'], repeat: 3 },
  regression: { files: [...inFolder('evals/master/scenarios'), ...inFolder('evals/master/scenarios/held-back')], arms: ['master'], repeat: 1 },
  'held-back': { files: inFolder(`${HERE}/held-back`), arms: ['master', ...RIVALS], repeat: 1 },
};
const READINGS = ['grade', 'score', 'compare', 'readers', 'activation'];
// Dollars a call at list price, from the campaign of 0.2.0. Codex states no price.
const PRICE = { talk: 0.55, grade: 0.18, score: 0.15, compare: 0.16, reader: 0.12, session: 0.07 };

const usage = `usage: node ${HERE}/run.mjs ${[...Object.keys(TALKS), ...READINGS].join('|')}|status... [--spend <dollars>] [--out <folder>] [--only d01,v03] [--arms master,bare] [--repeat 1] [--jobs 4] [--judges claude,codex] [--hosts claude,codex]`;
const list = (value) => value?.split(',').filter(Boolean);

// What was done already, by the text of the skill that did it.
export function finished(out) {
  if (!fs.existsSync(out)) return [];
  return fs.readdirSync(out).map((name) => path.join(out, name)).filter((dir) => fs.existsSync(path.join(dir, 'transcript.json'))).map((dir) => ({ dir, ...readJson(path.join(dir, 'transcript.json')) })).sort((a, b) => a.run_id.localeCompare(b.run_id));
}
const digests = (skills) => (skills ?? []).map(({ sha256 }) => sha256).join();

function spent(out) {
  let sum = 0;
  const add = (file) => { const { cost_usd: cost, assistant, person } = readJson(file); sum += (cost ?? 0) + (assistant?.cost_usd ?? 0) + (person?.cost_usd ?? 0); };
  for (const { dir } of finished(out)) for (const name of fs.readdirSync(dir).filter((one) => /^(transcript|grade\..*|score-.*)\.json$/.test(one))) add(path.join(dir, name));
  for (const folder of ['comparisons', 'readers']) {
    const at = path.join(out, folder);
    if (fs.existsSync(at)) for (const name of fs.readdirSync(at).filter((one) => one.endsWith('.json'))) folder === 'readers' ? Object.values(readJson(path.join(at, name))).forEach((one) => { sum += one.cost_usd ?? 0; }) : add(path.join(at, name));
  }
  if (fs.existsSync(out)) for (const name of fs.readdirSync(out).filter((one) => /^activation-.*\.json$/.test(one))) for (const one of readJson(path.join(out, name)).runs) sum += one.cost_usd ?? 0;
  return sum;
}

// Every command of a step that is still to be run: { args, price, note }.
async function commands(step, values) {
  const only = list(values.only);
  const wanted = (id) => !only || only.some((one) => id.startsWith(one));
  const done = finished(values.out);
  const arms = Object.fromEntries(await Promise.all(['master', ...RIVALS].map(async (name) => [name, digests((await loadArm(name)).skills)])));
  const valid = done.filter((run) => run.status === 'executed' && wanted(run.scenario.id) && digests(run.arm.skills) === arms[run.arm.name]);
  if (TALKS[step]) {
    const { files, arms: usual, repeat } = TALKS[step];
    return files.map((file) => ({ file, id: path.basename(file, '.json') })).filter(({ id }) => wanted(id)).flatMap(({ file, id }) => (list(values.arms) ?? usual).flatMap((arm) => {
      const there = valid.filter((run) => run.scenario.id === id && run.arm.name === arm).length;
      return Array.from({ length: Math.max(0, Number(values.repeat ?? repeat) - there) }, () => ({ price: PRICE.talk, args: ['evals/harness/converse.mjs', '--arm', arm, '--scenario', file, '--effort', 'medium', '--out', values.out] }));
    }));
  }
  const judges = list(values.judges);
  const mine = valid.filter(({ arm }) => !values.arms || list(values.arms).includes(arm.name));
  const price = (judge, each) => (judge.startsWith('codex') ? 0 : each);
  if (step === 'grade') return mine.filter(({ arm }) => arm.name.startsWith('master')).filter(({ dir }) => !fs.existsSync(path.join(dir, 'grade.claude.json'))).map(({ dir }) => ({ price: PRICE.grade, args: ['evals/master/judge.mjs', 'grade', dir] }));
  if (step === 'score') return mine.flatMap(({ dir }) => ['talk', 'notebook'].filter((task) => !fs.existsSync(path.join(dir, `score-${task}.claude.json`))).map((task) => ({ price: PRICE.score, args: [`${HERE}/score.mjs`, task, dir] })));
  if (step === 'compare') {
    const folder = path.join(values.out, 'comparisons');
    const of = (id, arm) => valid.filter((run) => run.scenario.id === id && run.arm.name === arm);
    return [...new Set(valid.map(({ scenario }) => scenario.id))].flatMap((id) => (list(values.arms) ?? RIVALS).filter((name) => name !== 'master').flatMap((rival) => of(id, 'master').flatMap((run, i) => {
      const other = of(id, rival)[i];
      return other ? judges.filter((judge) => !fs.existsSync(path.join(folder, `${other.run_id.slice(-6)}.${run.run_id.slice(-6)}.${judge}.json`)) || !fs.existsSync(path.join(folder, `${run.run_id.slice(-6)}.${other.run_id.slice(-6)}.${judge}.json`))).map((judge) => ({ price: price(judge, 2 * PRICE.compare), args: ['evals/master/judge.mjs', 'compare', run.dir, other.dir, '--judge', judge, '--out', folder] })) : [];
    })));
  }
  if (step === 'readers') {
    const file = (run) => path.join(values.out, 'readers', `${path.basename(run.dir)}.json`);
    return mine.filter((run) => run.arm.name === 'master' && !fs.existsSync(file(run))).slice(0, 3).map((run) => ({ price: PRICE.reader, args: ['evals/master/readers.mjs', path.join(values.out, 'readers', path.basename(run.dir)), '--out', file(run)], before() { const dir = path.join(values.out, 'readers', path.basename(run.dir)); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); rebuild(run, dir); } }));
  }
  const cases = readJson(path.join(REPO, HERE, 'activation.json')).cases.map(({ id }) => id).filter((id) => !only || only.includes(id));
  const file = (host) => path.join(values.out, `activation-${host}.json`);
  const whole = ({ finished_at: end, skill_sha256: hash, runs }) => end && hash === hashFolder(path.join(REPO, 'skills/master')) && runs.length >= cases.length * Number(values.repeat ?? 3);
  return list(values.hosts).filter((host) => !fs.existsSync(file(host)) || !whole(readJson(file(host)))).map((host) => ({
    // An older or unfinished file stays, under another name, because it was paid for.
    before() { if (fs.existsSync(file(host))) fs.renameSync(file(host), file(`${host}.until-${Date.now()}`)); },
    price: price(host, PRICE.session * cases.length * Number(values.repeat ?? 3)),
    args: ['evals/harness/activation.mjs', '--host', host, '--skill', 'master', '--beside', 'explore', '--prompts', `${HERE}/activation.json`, ...(only ? ['--cases', cases.join()] : []), '--runs', values.repeat ?? '3', ...(host === 'codex' ? ['--descriptions', '--quota', '50'] : []), '--out', file(host)],
  }));
}

function status(out) {
  const runs = finished(out);
  const rows = Object.entries(Object.groupBy(runs, ({ scenario }) => scenario.id)).sort(([a], [b]) => a.localeCompare(b)).map(([id, of]) => [id, ...['master', ...RIVALS].map((arm) => {
    const mine = of.filter((run) => run.arm.name === arm);
    const bad = mine.filter((run) => run.status !== 'executed').length;
    return mine.length ? `${mine.length - bad}${bad ? ` (+${bad} void or failed)` : ''}` : '';
  })]);
  console.log(rows.length ? table(['', 'master', ...RIVALS], rows) : `Nothing has been run in ${out}.`);
  console.log(`\nSpent here: $${spent(out).toFixed(2)} at list price, without Codex, which states none.`);
}

if (import.meta.main) {
  const { values, positionals: steps } = cli({
    spend: { type: 'string' }, out: { type: 'string', default: path.join('evals/master/runs/0.3.0-beta') }, only: { type: 'string' }, arms: { type: 'string' }, repeat: { type: 'string' },
    jobs: { type: 'string', default: '4' }, judges: { type: 'string', default: 'claude,codex' }, hosts: { type: 'string', default: 'claude,codex' },
  }, usage);
  process.chdir(REPO);
  if (!steps.length || steps.some((step) => step !== 'status' && !TALKS[step] && !READINGS.includes(step))) fail(usage);
  const budget = values.spend === undefined ? null : Number(values.spend);
  if (budget !== null && !(budget > 0)) fail('--spend needs the dollars that the owner has allowed for this folder, such as --spend 25');
  for (const step of steps) {
    if (step === 'status') { status(values.out); continue; }
    const todo = await commands(step, values);
    const price = todo.reduce((sum, one) => sum + one.price, 0);
    console.log(`# ${step}: ${todo.length} command${todo.length === 1 ? '' : 's'}, about $${price.toFixed(2)} at list price${JSON.stringify(todo.map(({ args }) => args)).includes('codex') ? ', and Codex, which states no price' : ''}`);
    // The held-back scenarios are used once, so the text that they judge has to be a text that can be found again.
    if (step === 'held-back' && budget !== null && execFileSync('git', ['status', '--porcelain', '--', 'skills/master', HERE], { encoding: 'utf8' })) fail('commit the text of the skill and the scenarios first: the held-back ones are used once, on a text that no longer changes');
    if (budget === null) { for (const { args } of todo) console.log(`node ${args.join(' ')}`); continue; }
    let stopped = 0;
    let running = 0;
    await inParallel(todo, values.jobs, async ({ args, before, price: expected }) => {
      if (spent(values.out) + running + expected > budget) { stopped++; return; }
      running += expected;
      before?.();
      const code = await new Promise((resolve) => { spawn(process.execPath, args, { stdio: ['ignore', 'inherit', 'inherit'] }).on('close', resolve); });
      running -= expected;
      if (code) process.exitCode = 1;
    });
    if (stopped) { console.log(`# stopped: $${spent(values.out).toFixed(2)} of $${budget} are used, and ${stopped} of ${todo.length} commands of ${step} were not started`); process.exitCode = 1; break; }
  }
}
