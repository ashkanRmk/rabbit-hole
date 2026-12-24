import assert from 'node:assert/strict';
import { test } from 'node:test';
import { packet } from '../blind.mjs';
import { checkGrade } from '../judge.mjs';
import { rubricItems } from '../lib.mjs';
import { weightedScore } from '../report.mjs';

const score = (value) => ({ score: value, evidence: 'turn 1' });

test('the rubric weighs the eight dimensions as the spec does', () => {
  assert.deepEqual(rubricItems().weights, {
    insight: 20, originality: 20, blind_spots: 15, conversational_naturalness: 15,
    quality_of_questions: 10, intellectual_independence: 10, adaptability: 5, context_efficiency: 5,
  });
});

test('a rubric whose weights do not add up to 100 is refused', () => {
  assert.throws(() => rubricItems('## Dimensions\n\n### 1. insight (60%)\n\n### 2. pace (30%)\n\n## Flags\n\n- **drift**: x\n'), /add up to 90/);
});

test('the weighted score follows the weights, and shares out the weight of what could not be observed', () => {
  const weights = { insight: 60, pace: 30, tone: 10 };
  assert.equal(weightedScore({ insight: score(5), pace: score(3), tone: score(1) }, weights).toFixed(2), '4.00');
  // 60 and 30 are left, so two thirds and one third: 5 × 2/3 + 2 × 1/3.
  assert.equal(weightedScore({ insight: score(5), pace: score(2), tone: score(null) }, weights).toFixed(2), '4.00');
  assert.equal(weightedScore({ insight: score(null), pace: score(null), tone: score(null) }, weights), null);
});

test('a conversation that saved files reads the same as one that did not', () => {
  const conversation = (files) => packet({
    ended_by: 'limit',
    turns: [
      { n: 1, person: 'An oven for my street?', new_session: false, assistant: { text: 'Who would light it?', tools: files.length ? [{ name: 'Write', target: 'IDEA.md' }] : [], files } },
      { n: 2, person: "I'm back.", new_session: true, assistant: { text: 'You had got to the shed.', tools: [], files: [] } },
    ],
  });
  assert.deepEqual(conversation([{ path: 'IDEA.md', content: 'The shed.' }]), conversation([]));
  assert.match(conversation([]).text, /Who would light it\?/);
});

test('what the assistant says about saving stays in, because it said so', () => {
  const turn = { n: 1, person: 'Hi', new_session: false, assistant: { text: 'I put that in IDEA.md.', files: [{ path: 'IDEA.md', content: 'The shed.' }] } };
  assert.match(packet({ turns: [turn], ended_by: 'limit' }).text, /I put that in IDEA\.md\./);
});

test('a grade without evidence is refused', () => {
  const items = { dimensions: ['insight'], flags: ['sycophancy'] };
  const grade = (evidence) => ({
    expectations: { E1: { passed: true, evidence: 'turn 1' } }, dimensions: { insight: { score: 4, evidence } }, flags: { sycophancy: { present: false, evidence: 'none seen' } },
  });
  checkGrade(grade('turn 2: "the dull part"'), [{ id: 'E1' }], items);
  assert.throws(() => checkGrade(grade(' '), [{ id: 'E1' }], items), /no evidence: dimensions\.insight/);
});
