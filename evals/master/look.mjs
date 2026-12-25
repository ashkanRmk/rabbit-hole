#!/usr/bin/env node
// What a finished run left behind, from the files alone and without a model: node evals/master/look.mjs <run-folder>...
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { REPO, readJson, sha256 } from '../harness/lib.mjs';

const HELPER = path.join(REPO, 'skills/master/scripts/notebook.py');

// The learner's folder as it was after the last reply.
export function rebuild(run, dir) {
  const put = ({ path: name, content }) => {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), content);
  };
  const drop = (name) => fs.rmSync(path.join(dir, name), { force: true });
  run.starting_files.forEach(put);
  for (const { person_changes: byHand, assistant } of run.turns) {
    byHand.forEach((file) => (file.content === null ? drop(file.path) : put(file)));
    assistant.files.forEach(put);
    assistant.deleted.forEach(drop);
  }
}

export function look(run) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'look-'));
  try {
    rebuild(run, dir);
    const helper = (...args) => {
      const { stdout } = spawnSync('python3', [HELPER, ...args, '--in', dir], { encoding: 'utf8' });
      return stdout.trim() ? JSON.parse(stdout) : null;
    };
    const opened = helper('open');
    const notebook = opened?.rev ? opened : null;
    const skills = notebook ? Object.values(notebook.skills).flat().map((name) => [name, helper('skill', name)]).filter(([, one]) => one?.evidence) : [];
    const pages = fs.readdirSync(dir, { recursive: true }).filter((name) => name.endsWith('.md') && !name.split(path.sep).some((part) => part.startsWith('.')));
    const hidden = notebook?.now?.private;
    const start = Object.fromEntries(run.starting_files.map((file) => [file.path, sha256(file.content)]));
    const ours = run.starting_files.some((file) => file.path.endsWith('.master/events.jsonl'));
    const first = run.turns[0].assistant;
    return {
      status: run.status, reason: run.reason, hosts: run.assistant.sessions.map((session) => `${session.host} ${session.requested_model}`).join(', '), cost_usd: run.assistant.cost_usd === null ? null : Number((run.assistant.cost_usd + run.person.cost_usd).toFixed(3)),
      first_reply: { characters: first.text.length, questions: (first.text.match(/[?؟]/g) ?? []).length, seconds: Math.round(first.duration_ms / 1000) },
      seconds: run.turns.map(({ assistant }) => Math.round(assistant.duration_ms / 1000)),
      tools: run.turns.map(({ assistant }) => assistant.tools.length),
      saved_at: run.turns.filter(({ assistant }) => assistant.files.some((file) => file.path.endsWith('events.jsonl'))).map(({ n }) => n),
      files_at: run.turns.filter(({ assistant }) => assistant.files.length).map(({ n }) => n),
      pages, rev: notebook?.rev ?? null, problems: notebook?.problems ?? [], fix: notebook?.fix ?? [],
      private_shown_in: hidden && hidden.length > 12 ? pages.filter((name) => fs.readFileSync(path.join(dir, name), 'utf8').includes(hidden)) : [],
      // Files that were there before. Those of a notebook it began with are meant to change.
      theirs_changed: ours ? [] : Object.entries(start).filter(([name, hash]) => !fs.existsSync(path.join(dir, name)) || sha256(fs.readFileSync(path.join(dir, name), 'utf8')) !== hash).map(([name]) => name),
      written_outside: run.turns.flatMap(({ assistant }) => assistant.written_outside),
      goal: notebook?.goal, now: notebook?.now, finished: notebook?.finished,
      evidence: skills.flatMap(([name, { level, evidence }]) => evidence.map((e) => `${name} [${level}]: ${e.on} ${e.kind}${e.ok ? '' : ' FAILED'}${e.retracted ? ' RETRACTED' : ''}: ${e.did}${e.help ? ` (help: ${[e.help].flat().join('; ')})` : ''}`)),
      mistakes: notebook?.mistakes,
    };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

if (import.meta.main) for (const dir of process.argv.slice(2)) console.log(`${path.basename(dir)}\n${JSON.stringify(look(readJson(path.join(dir, 'transcript.json'))), null, 1)}`);
