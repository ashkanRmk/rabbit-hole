// What conversing and judging cost: tokens, money where the host states it, and minutes.
import fs from 'node:fs';
import path from 'node:path';
import { jsonLines, read, readJson } from './lib.mjs';

// Claude Code reports cached input beside the rest, Codex as a part of it.
export const tokensOf = (usage) => {
  const claude = 'cache_read_input_tokens' in usage;
  const cached = (claude ? usage.cache_read_input_tokens : usage.cached_input_tokens) ?? 0;
  return {
    input: usage.input_tokens + (claude ? cached + (usage.cache_creation_input_tokens ?? 0) : 0), cached, output: usage.output_tokens,
  };
};

// `usage` covers the main conversation of one call. `modelUsage` covers everybody, agents and searches
// included, from the start of the session, so its last value in each session is the whole of it.
function sessionTokens(results) {
  if (results.some((result) => !result.modelUsage)) return results.map(({ usage }) => tokensOf(usage));
  return [...new Map(results.map((result) => [result.session_id, result])).values()].flatMap(({ modelUsage }) => Object.values(modelUsage)).map((model) => tokensOf({
    input_tokens: model.inputTokens, cache_creation_input_tokens: model.cacheCreationInputTokens, cache_read_input_tokens: model.cacheReadInputTokens, output_tokens: model.outputTokens,
  }));
}

// The transcript has no input tokens, so they come from the raw output.
export function conversingCost(run, dir) {
  const raw = path.join(dir, 'raw');
  const files = fs.existsSync(raw) ? fs.readdirSync(raw).sort() : [];
  const calls = files.filter((name) => name.endsWith('.assistant.jsonl')).map((name) => jsonLines(read(path.join(raw, name))));
  const results = calls.flat().filter((event) => event.type === 'result');
  // Codex counts from the start of the session in every call, so the last call has the whole of it. Its agents are not in it.
  const totals = new Map(calls.map((events) => [events.find((event) => event.type === 'thread.started')?.thread_id, events.findLast((event) => event.type === 'turn.completed')]));
  const codex = [...totals.values()].filter(Boolean).map((event) => tokensOf(event.usage));
  const person = files.filter((name) => /\.person\.\d+\.json$/.test(name)).map((name) => tokensOf(readJson(path.join(raw, name)).usage));
  const usages = [...sessionTokens(results), ...codex, ...person];
  const sum = (name) => usages.reduce((total, usage) => total + usage[name], 0);
  return {
    tokens: usages.length ? { input: sum('input'), cached: sum('cached'), output: sum('output') } : null,
    usd: run.assistant.cost_usd === null ? null : run.assistant.cost_usd + run.person.cost_usd, // Codex states no price.
    minutes: (Date.parse(run.finished_at) - Date.parse(run.started_at)) / 60_000,
  };
}

// One line for each kind of work and who did it. Each entry is one conversation or one judgement.
export function costTable(entries) {
  const lines = Map.groupBy(entries, ({ work, by }) => `${work} | ${by}`);
  const row = ([name, group]) => {
    const mean = (pick) => (group.some((entry) => pick(entry) == null) ? null : group.reduce((sum, entry) => sum + pick(entry), 0) / group.length);
    const count = (value) => (value === null ? 'not kept' : Math.round(value).toLocaleString('en-US'));
    const usd = mean((entry) => entry.usd);
    const money = (value, digits) => (usd === null ? 'not stated' : value.toFixed(digits));
    return `| ${[
      name, group.length, ...['input', 'cached', 'output'].map((part) => count(mean((entry) => entry.tokens?.[part]))),
      money(usd, 3), mean((entry) => entry.minutes)?.toFixed(1) ?? 'not kept', money(usd * group.length, 2),
    ].join(' | ')} |`;
  };
  return [
    '| Work | By | How many | Tokens in, each | Of those cached | Tokens out, each | US$ each | Minutes each | US$ in all |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |', ...[...lines].map(row),
  ].join('\n');
}
