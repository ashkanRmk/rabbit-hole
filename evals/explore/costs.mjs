#!/usr/bin/env node
// Adds up what the runs and readings of this evaluation used, and how long and how fast each arm replied. It only reads.
//   node evals/explore/costs.mjs [<start of a scenario id>]
import fs from 'node:fs';
import path from 'node:path';
import { readJson, table } from '../harness/lib.mjs';

const HERE = import.meta.dirname;
const wanted = process.argv[2] ?? '';
const sum = (items, of) => items.reduce((total, item) => total + (of(item) ?? 0), 0);
const inside = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).map((name) => path.join(dir, name)) : []);

const runs = inside(path.join(HERE, 'runs')).filter((dir) => path.basename(dir).startsWith(wanted))
  .map((dir) => path.join(dir, 'transcript.json')).filter((file) => fs.existsSync(file)).map(readJson);
const readings = inside(path.join(HERE, 'comparisons')).flatMap(inside).filter((file) => file.endsWith('.json')).map(readJson)
  .filter(({ scenario }) => scenario.startsWith(wanted));

const partners = sum(runs, (run) => run.assistant.cost_usd);
const persons = sum(runs, (run) => run.person.cost_usd);
const judges = sum(readings, (reading) => reading.cost_usd);
console.log(`List price: partners $${partners.toFixed(2)}, simulated persons $${persons.toFixed(2)}, Claude as judge $${judges.toFixed(2)}, together $${(partners + persons + judges).toFixed(2)}. Codex states no price.\n`);

const arms = Map.groupBy(runs.filter(({ status }) => status === 'executed'), (run) => `${run.assistant.requested_model} | ${run.arm.name}`);
console.log(table(['Partner', 'Arm', 'Talks', '$ a talk', 'Seconds a reply', 'Words a reply', 'Tokens a reply', 'Question marks a reply'], [...arms].sort(([a], [b]) => a.localeCompare(b)).map(([name, group]) => {
  const replies = group.flatMap((run) => run.turns.map((turn) => turn.assistant));
  const mean = (of) => sum(replies, of) / replies.length;
  return [
    ...name.split(' | '), group.length, (sum(group, (run) => run.assistant.cost_usd) / group.length).toFixed(2), mean((reply) => reply.duration_ms / 1000).toFixed(0),
    mean((reply) => reply.text.split(/\s+/).length).toFixed(0), mean((reply) => reply.output_tokens).toFixed(0), mean((reply) => (reply.text.match(/[?؟]/g) ?? []).length).toFixed(1),
  ];
})));
