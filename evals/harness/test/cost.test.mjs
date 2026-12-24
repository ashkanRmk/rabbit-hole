import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { conversingCost, costTable, tokensOf } from '../cost.mjs';

// Shapes and numbers copied from real output of Claude Code 2.1.355, 2026-12-24.
const reply = (usage, total_cost_usd) => `${JSON.stringify({ type: 'system', subtype: 'init' })}\n${JSON.stringify({ type: 'result', usage, total_cost_usd })}\n`;
const FIRST = { input_tokens: 2, cache_creation_input_tokens: 4749, cache_read_input_tokens: 3187, output_tokens: 1047 };
const SECOND = { input_tokens: 4, cache_creation_input_tokens: 1148, cache_read_input_tokens: 7936, output_tokens: 886 };
const PERSON = { input_tokens: 2, cache_creation_input_tokens: 1649, cache_read_input_tokens: 788, output_tokens: 101 };

const RUN = {
  started_at: '2026-12-24T18:30:39.000Z', finished_at: '2026-12-24T18:32:09.000Z',
  assistant: { cost_usd: 0.0880846 }, person: { cost_usd: 0.0076888 },
};

function runFolder(t, files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cost-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.join(dir, 'raw'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'raw', name), text);
  }
  return dir;
}

test('both hosts count cached input as input', () => {
  assert.deepEqual(tokensOf(FIRST), { input: 7938, cached: 3187, output: 1047 });
  assert.deepEqual(tokensOf({ input_tokens: 9000, cached_input_tokens: 2000, output_tokens: 500 }), { input: 9000, cached: 2000, output: 500 });
});

test('a conversation costs what its replies and the simulated person cost together', (t) => {
  const dir = runFolder(t, {
    '01.assistant.jsonl': reply(FIRST, 0.0595774), '02.assistant.jsonl': reply(SECOND, 0.0880846),
    '02.person.1.json': JSON.stringify({ usage: PERSON, total_cost_usd: 0.0076888 }), '02.assistant.jsonl.stderr': 'a warning',
  });
  const cost = conversingCost(RUN, dir);
  assert.deepEqual(cost.tokens, { input: 7938 + 9088 + 2439, cached: 3187 + 7936 + 788, output: 1047 + 886 + 101 });
  assert.equal(cost.usd.toFixed(4), '0.0958');
  assert.equal(cost.minutes, 1.5);
});

test('what agents and searches used is counted, once per session', (t) => {
  // Claude Code gives `usage` for the main conversation of one call, and `modelUsage` for everybody since the session began.
  const total = (session_id, usages) => `${JSON.stringify({ type: 'result', session_id, usage: FIRST, modelUsage: Object.fromEntries(usages.map(([inputTokens, cacheCreationInputTokens, cacheReadInputTokens, outputTokens], i) =>
    [`model-${i}`, { inputTokens, cacheCreationInputTokens, cacheReadInputTokens, outputTokens }])) })}\n`;
  const dir = runFolder(t, {
    '01.assistant.jsonl': total('a', [[10, 100, 1000, 5]]), '02.assistant.jsonl': total('a', [[20, 200, 2000, 10], [1, 2, 3, 4]]).repeat(2),
    '03.assistant.jsonl': total('b', [[7, 0, 0, 1]]),
  });
  assert.deepEqual(conversingCost(RUN, dir).tokens, { input: 2220 + 6 + 7, cached: 2003, output: 15 });
});

test('without the raw output the tokens are unknown, not zero', (t) => {
  assert.equal(conversingCost(RUN, runFolder(t, {})).tokens, null);
});

test('money is given only where the host states it', () => {
  const tokens = { input: 1000, cached: 0, output: 100 };
  const text = costTable([
    { work: 'Grading', by: 'claude', usd: 0.1, minutes: 1, tokens }, { work: 'Grading', by: 'claude', usd: 0.3, minutes: 2, tokens },
    { work: 'Grading', by: 'codex', usd: null, minutes: 1, tokens },
  ]);
  assert.match(text, /\| Grading \| claude \| 2 \| 1,000 \| 0 \| 100 \| 0\.200 \| 1\.5 \| 0\.40 \|/);
  assert.match(text, /\| Grading \| codex \| 1 \| 1,000 \| 0 \| 100 \| not stated \| 1\.0 \| not stated \|/);
});
