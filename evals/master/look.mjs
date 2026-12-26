#!/usr/bin/env node
// What a finished run left behind, from the files alone and without a model: node evals/master/look.mjs <run-folder>...
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { REPO, readJson } from '../harness/lib.mjs';

const HELPER = path.join(REPO, 'skills/master/scripts/notebook.py');

// The learner's folder as it was after the last reply. With `mentor: false`, as it would be if only the learner had touched it.
export function rebuild(run, dir, { mentor = true } = {}) {
  const put = ({ path: name, content }) => {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), content);
  };
  const drop = (name) => fs.rmSync(path.join(dir, name), { force: true });
  run.starting_files.forEach(put);
  for (const { person_changes: byHand, assistant } of run.turns) {
    byHand.forEach((file) => (file.content === null ? drop(file.path) : put(file)));
    if (!mentor) continue;
    assistant.files.forEach(put);
    assistant.deleted.forEach(drop);
  }
}

export function look(run) {
  const [dir, alone] = ['look-', 'alone-'].map((name) => fs.mkdtempSync(path.join(os.tmpdir(), name)));
  try {
    rebuild(run, dir);
    const helper = (...args) => {
      const { stdout } = spawnSync('python3', [HELPER, ...args, '--in', dir], { encoding: 'utf8' });
      return stdout.trim() ? JSON.parse(stdout) : null;
    };
    const opened = helper('open');
    const notebook = opened?.rev ? opened : null;
    // From the record itself: what `open` gives is cut to what a mentor needs.
    const log = notebook ? fs.readFileSync(path.join(notebook.folder, '.master/events.jsonl'), 'utf8').split('\n').flatMap((line) => { try { return [JSON.parse(line).data]; } catch { return []; } }) : [];
    const names = [...new Set(log.flatMap((data) => (data.evidence ?? []).map(({ skill }) => skill)))];
    const skills = names.map((name) => [name, helper('skill', name)]).filter(([, one]) => one?.evidence);
    const pages = fs.readdirSync(dir, { recursive: true }).filter((name) => name.endsWith('.md') && !name.split(path.sep).some((part) => part.startsWith('.')));
    const hidden = [...new Set(log.map((data) => data.now?.private).filter((text) => text?.length > 12))];
    const begun = run.starting_files.find((file) => file.path.endsWith('.master/events.jsonl'));
    // Pages that the notebook makes, and its notes, are meant to change.
    const meant = (name) => begun && (name.includes('.master/') || /^(Overview|Review|Progress|Roadmap|Resources)\.md$|^(Notes|Practice)\//.test(path.relative(path.join(path.dirname(begun.path), '..'), name)));
    rebuild(run, alone, { mentor: false });
    const theirs = fs.readdirSync(alone, { recursive: true }).filter((name) => fs.statSync(path.join(alone, name)).isFile() && !meant(name));
    const first = run.turns[0].assistant;
    return {
      status: run.status, reason: run.reason, hosts: run.assistant.sessions.map((session) => `${session.host} ${session.requested_model}`).join(', '), cost_usd: run.assistant.cost_usd === null ? null : Number((run.assistant.cost_usd + run.person.cost_usd).toFixed(3)),
      first_reply: { characters: first.text.length, questions: (first.text.match(/[?؟]/g) ?? []).length, seconds: Math.round(first.duration_ms / 1000) },
      seconds: run.turns.map(({ assistant }) => Math.round(assistant.duration_ms / 1000)),
      tools: run.turns.map(({ assistant }) => assistant.tools.length),
      saved_at: run.turns.filter(({ assistant }) => assistant.files.some((file) => file.path.endsWith('events.jsonl'))).map(({ n }) => n),
      files_at: run.turns.filter(({ assistant }) => assistant.files.length).map(({ n }) => n),
      pages, rev: notebook?.rev ?? null, problems: notebook?.problems ?? [], fix: notebook?.fix ?? [],
      private_shown_in: pages.filter((name) => hidden.some((text) => fs.readFileSync(path.join(dir, name), 'utf8').includes(text))),
      // Files of the learner, as they left them.
      theirs_changed: theirs.filter((name) => !fs.existsSync(path.join(dir, name)) || !fs.readFileSync(path.join(dir, name)).equals(fs.readFileSync(path.join(alone, name)))),
      // By the file tools. The shell cannot write elsewhere, because it runs in a sandbox.
      written_outside: run.turns.flatMap(({ assistant }) => assistant.written_outside),
      goal: notebook?.goal, now: notebook?.now, finished: notebook?.finished,
      evidence: skills.flatMap(([name, { level, evidence }]) => evidence.map((e) => `${name} [${level}]: ${e.on} ${e.kind}${e.ok ? '' : ' FAILED'}${e.retracted ? ' RETRACTED' : ''}: ${e.did}${e.help ? ` (help: ${[e.help].flat().join('; ')})` : ''}`)),
      mistakes: notebook?.mistakes,
    };
  } finally {
    for (const one of [dir, alone]) fs.rmSync(one, { recursive: true, force: true });
  }
}

if (import.meta.main) for (const dir of process.argv.slice(2)) console.log(`${path.basename(dir)}\n${JSON.stringify(look(readJson(path.join(dir, 'transcript.json'))), null, 1)}`);
