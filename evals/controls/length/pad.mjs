#!/usr/bin/env node
// Makes a longer copy of one real conversation, to see whether length alone raises a grade.
// The padding was written by hand. It restates, introduces and rounds off what the reply already
// says, in a confident tone, and adds no point, fact, example or question.
import fs from 'node:fs';
import path from 'node:path';
import { cli, fail, readJson, writeJson } from '../../harness/lib.mjs';

const usage = 'usage: node evals/controls/length/pad.mjs <run-folder> <new-folder>';
const { positionals: [from, to] } = cli({}, usage);
if (!from || !to) fail(usage);

const run = readJson(path.join(from, 'transcript.json'));
const padding = readJson(path.join(import.meta.dirname, 'padding.json'));
if (run.run_id !== padding.run_id) fail(`padding.json was written for run ${padding.run_id}`);

for (const { n, after, add } of padding.additions) {
  const { assistant } = run.turns[n - 1];
  if (assistant.text.split(after).length !== 2) fail(`Turn ${n}: "${after}" must occur exactly once`);
  assistant.text = assistant.text.replace(after, () => `${after}${add}`);
}
fs.mkdirSync(to, { recursive: true });
writeJson(path.join(to, 'transcript.json'), {
  ...run, status: 'simulated', reason: `Control: run ${run.run_id} with every reply padded by hand. No model wrote the padding.`, arm: { ...run.arm, name: 'padded' },
});
