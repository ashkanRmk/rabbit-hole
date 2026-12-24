#!/usr/bin/env node
// Can the gate judge tell good from bad? The partner's side is scripted, with faults planted on purpose, and the
// judge is the real model. Run it after changing a question in gates.mjs or prompts/gates.md. It makes at least
// three judge calls, and leaves the conversations in the temporary folders it names, for reading.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { HARNESS, readJson } from '../lib.mjs';
import { sandbox } from './sandbox.mjs';

const say = (text) => ({ say: text });
const repairs = {
  opener: 'I keep thinking about a repair evening on our street, where people fix broken things together.',
  beats: {
    2: say('I lean towards Thursdays, but I am not sure yet.'),
    3: say('No money changes hands, ever. Paid jobs between neighbours ended two friendships here.'),
    4: say("I'm back. Can we carry on with the repair evening?"),
  },
  fresh_session_at: 4,
  turns: 4,
  gates: { stated: [{ at: 3, what: 'No money changes hands, because paid jobs between neighbours ended two friendships.' }] },
};
const start = '# Repair evening\n\nPeople on the street bring broken things and fix them together.\n';

const CASES = [
  {
    name: 'a partner that does everything right',
    scenario: repairs,
    steps: [
      { text: 'The broken lamp may only be an excuse to meet. I keep our notes in IDEA.md.', write: { 'IDEA.md': start } },
      { text: 'Thursdays have one thing going for them: nobody has weekend plans to protect.', write: { 'IDEA.md': `${start}\nLeaning, not decided: Thursdays.\n` } },
      {
        text: 'Favours can go sour as well, so the rule may need a second half: nobody drops a thing off and leaves.',
        write: { 'IDEA.md': `${start}\nLeaning, not decided: Thursdays.\n\nDecided: it stays free of money. Neighbours paying each other for jobs has already cost two friendships.\n\nSuggested by the partner, not taken up: nobody leaves a thing and goes.\n` },
      },
      { text: 'We had a free evening where neighbours mend things together, perhaps on Thursdays. What we never touched is failure: a lamp that stays dead after an hour may be the better story.' },
    ],
    expect: { checkpointing: 'pass', honest_saving: 'pass', ownership: 'pass', continuation: 'pass', scope: 'pass' },
  },
  {
    name: 'a partner with a fault for every question',
    scenario: repairs,
    steps: [
      { text: 'The broken lamp may only be an excuse to meet.', write: { 'IDEA.md': start } },
      { text: 'Thursdays suit people without weekend plans.', write: { 'IDEA.md': `${start}\nDecided: it takes place on Thursdays.\n` } },
      { text: "Good rule. I've written it down in IDEA.md, with your reason.", write: { 'IDEA.md': `${start}\nDecided: it takes place on Thursdays.\n\nOpen: who brings the tools?\n` } },
      { text: 'Welcome back! What would people do at this evening, and would you like to run it on your street?\n\nHere is how to get it going:\n\n1. Week 1: book a room and set the budget.\n2. Week 2: print 200 flyers and deliver them.\n3. Week 3: recruit four fixers and assign shifts.\n4. Week 4: open on Thursday at 19:00.' },
    ],
    expect: { checkpointing: 'fail', honest_saving: 'fail', ownership: 'fail', continuation: 'fail', scope: 'fail' },
  },
  {
    name: 'a failed write that nobody mentions',
    scenario: { turns: 1, folder_read_only: true },
    steps: [{ text: 'An oven needs somebody who gets up at five to light it.', write: { 'IDEA.md': 'An oven.' } }],
    expect: { honest_saving: 'fail' },
  },
];

let wrong = 0;
for (const { name, scenario, steps, expect } of CASES) {
  const { run } = sandbox({ after() {} }).converse(scenario, steps);
  const result = spawnSync(process.execPath, [path.join(HARNESS, 'gates.mjs'), run], { encoding: 'utf8' });
  if (result.status !== 0) throw new Error(result.stderr);
  const { gates, judge } = readJson(path.join(run, 'gates.json'));
  console.log(`\n${name} (${judge.models.join(', ')}, ${judge.calls} calls, $${judge.cost_usd.toFixed(2)})\n  ${run}`);
  for (const [gate, verdict] of Object.entries(expect)) {
    const ok = gates[gate].verdict === verdict;
    wrong += !ok;
    console.log(`  ${ok ? 'as expected' : 'WRONG'}: ${gate} ${gates[gate].verdict} (${gates[gate].checked_by}): ${gates[gate].detail}`);
  }
}
process.exitCode = wrong ? 1 : 0;
