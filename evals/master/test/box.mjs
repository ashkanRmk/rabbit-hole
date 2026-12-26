// A folder of a made-up learner, and the shipped helper working in it.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const DRIVE = path.join(import.meta.dirname, 'drive.py');
export const PYTHON = process.env.PYTHON ?? 'python3';

export function box(t, name = 'journey') {
  const top = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'notebook-test-')));
  t.after(() => fs.rmSync(top, { recursive: true, force: true }));
  return at(path.join(top, name));
}

export function at(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const file = (name) => path.join(dir, name);
  const env = ({ now = '2026-12-26T20:00:00+03:30', fail = '' }) => ({ ...process.env, DRIVE_NOW: now, DRIVE_FAIL: fail, PYTHONDONTWRITEBYTECODE: '1' });
  const read = ({ status, stdout, stderr }) => ({ status, stderr, out: stdout.trim() ? JSON.parse(stdout) : null });
  const run = (args, data, when = {}) => read(spawnSync(PYTHON, [DRIVE, ...args, ...(data === undefined ? [] : [JSON.stringify(data)])], { cwd: dir, encoding: 'utf8', input: '', env: env(when) }));
  return {
    dir,
    file,
    run,
    start: (data = {}, when) => run(['start'], { title: 'Learn loops', goal: { text: 'Add up a list without help' }, ...data }, when),
    save: (rev, data, when) => run(['save', '--rev', String(rev)], data, when),
    open: (when) => run(['open'], undefined, when),
    skill: (name, when) => run(['skill', name], undefined, when).out,
    // Without waiting, for writers at the same time.
    later: (args, data, when = {}) => new Promise((resolve) => {
      const child = spawn(PYTHON, [DRIVE, ...args], { cwd: dir, env: env(when) });
      let stdout = '';
      child.stdout.on('data', (chunk) => { stdout += chunk; });
      child.on('close', (status) => resolve(read({ status, stdout })));
      child.stdin.end(data === undefined ? '' : JSON.stringify(data));
    }),
    read: (name) => fs.readFileSync(file(name), 'utf8'),
    write(name, text) {
      fs.mkdirSync(path.dirname(file(name)), { recursive: true });
      fs.writeFileSync(file(name), text);
    },
    lines: () => fs.readFileSync(file('.master/events.jsonl'), 'utf8').split('\n').filter(Boolean),
    list: () => fs.readdirSync(dir, { recursive: true }).filter((name) => fs.statSync(file(name)).isFile()).sort(),
  };
}

export const did = (skill, kind, more = {}) => ({ evidence: [{ skill, kind, did: `${kind} ${skill}`, ...more }] });
export const day = (date, time = '20:00:00+03:30') => ({ now: `${date}T${time}` });
