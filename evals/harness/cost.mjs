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

// The transcript has no input tokens, so they come from the raw output. Every call reports its own.
export function conversingCost(run, dir) {
  const raw = path.join(dir, 'raw');
  const usages = (fs.existsSync(raw) ? fs.readdirSync(raw) : []).flatMap((name) => {
    if (name.endsWith('.assistant.jsonl')) return jsonLines(read(path.join(raw, name))).filter((event) => event.type === 'result');
    return /\.person\.\d+\.json$/.test(name) ? [readJson(path.join(raw, name))] : [];
  }).map(({ usage }) => tokensOf(usage));
  const sum = (name) => usages.reduce((total, usage) => total + usage[name], 0);
  return {
    tokens: usages.length ? { input: sum('input'), cached: sum('cached'), output: sum('output') } : null,
    usd: run.assistant.cost_usd + run.person.cost_usd,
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
