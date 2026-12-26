// The installer for Windows, with stand-ins for the two agents. It needs PowerShell: "pwsh" on the path, or its place in PWSH.
// Where there is none only the text is checked. On macOS and Linux this says nothing about Windows itself.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { PYTHON } from './box.mjs';

const SCRIPT = path.resolve(import.meta.dirname, '../../../docs/install.ps1');
const PWSH = process.env.PWSH ?? 'pwsh';
const skip = process.platform === 'win32' ? 'the stand-ins are shell scripts' : spawnSync(PWSH, ['-NoProfile', '-c', '1']).status !== 0 && 'PowerShell is not here';
const RABBIT = '( . .)';
// Runs a command in a terminal of its own, and types one line for each question.
const TERMINAL = `
import os, pty, sys, json
command, typed = json.loads(sys.argv[1])
pid, fd = pty.fork()
if pid == 0: os.execvp(command[0], command)
out, seen = b"", 0
while True:
    try: got = os.read(fd, 4096)
    except OSError: break
    if not got: break
    out += got
    # PowerShell asks the terminal where the cursor is, and waits for the answer.
    for _ in range(got.count(b"\\x1b[6n")): os.write(fd, b"\\x1b[1;1R")
    while typed and b"]:" in out[seen:]:
        seen = len(out)
        os.write(fd, typed.pop(0).encode() + b"\\r")
sys.stdout.buffer.write(out)
os.waitpid(pid, 0)
`;
const LIST = `  ❯ rabbit-hole@rabbit-hole
    Version: 0.1.0-beta
    Scope: project

  ❯ rabbit-hole@rabbit-hole
    Version: 0.3.0-beta
    Scope: user`;

function machine(t, agents, { known = false, broken = [] } = {}) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'installer-windows-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const bin = path.join(home, 'bin'), calls = path.join(home, 'calls');
  fs.mkdirSync(bin);
  for (const name of ['git', ...agents]) {
    const body = broken.includes(name) ? 'echo "no network" >&2; exit 1' : `case "$*" in *"marketplace up"*) exit ${known ? 0 : 1} ;; "plugin list") cat <<'END'\n${LIST}\nEND\n;; "plugin add"*) printf '%s\\n' 'Installed plugin root: C:\\Users\\a b\\.codex\\plugins\\cache\\rabbit-hole\\rabbit-hole\\0.4.0' ;; esac`;
    fs.writeFileSync(path.join(bin, name), `#!/bin/sh\necho "${name} $*" >> "${calls}"\n${body}\n`, { mode: 0o755 });
  }
  const env = { HOME: home, PATH: `${bin}:/usr/bin:/bin`, TMPDIR: home, TERM: 'xterm', NO_COLOR: '1', POWERSHELL_TELEMETRY_OPTOUT: '1' };
  const program = path.isAbsolute(PWSH) ? PWSH : spawnSync('/usr/bin/which', [PWSH], { encoding: 'utf8' }).stdout.trim();
  const ran = ({ stdout, stderr }) => {
    const text = (stdout + stderr).replace(/\x1b(?:\[[\d;?]*[a-zA-Z]|\][^\x07]*\x07|[=>])/g, '').replaceAll('\r', '');
    return { text, code: Number(text.match(/code (\d+)/)?.[1] ?? NaN), calls: fs.existsSync(calls) ? fs.readFileSync(calls, 'utf8').trim().split('\n') : [] };
  };
  const python = spawnSync(PYTHON, ['-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' }).stdout.trim();
  const line = (how) => [program, '-NoProfile', '-c', `${how}; "code $LASTEXITCODE"`];
  return {
    home,
    run: (...args) => { const [command, ...rest] = line(`& ([scriptblock]::Create((Get-Content -Raw '${SCRIPT}'))) ${args.join(' ')}`); return ran(spawnSync(command, rest, { env, encoding: 'utf8', input: '', timeout: 30000 })); },
    type: (...lines) => ran(spawnSync(python, ['-c', TERMINAL, JSON.stringify([line(`Get-Content -Raw '${SCRIPT}' | iex`), lines])], { env, encoding: 'utf8', timeout: 30000 })),
  };
}
const agentsIn = (calls) => [...new Set(calls.map((line) => line.split(' ')[0]))];

test('the script is plain ASCII, never closes the window, and names what install.sh names', () => {
  const [text, shell] = [SCRIPT, SCRIPT.replace(/ps1$/, 'sh')].map((file) => fs.readFileSync(file, 'utf8'));
  assert.doesNotMatch(text, /[^\x20-\x7e\n]/);
  assert.doesNotMatch(text, /^\s*exit\b/m);
  for (const pattern of [/https:\/\/github\.com\/ashkanRmk\/rabbit-hole\.git/, /https:\/\/\S+usage\.md/, /rabbit-hole@rabbit-hole/]) assert.equal(text.match(pattern)[0], shell.match(pattern)[0]);
});

test('each answer goes where it says, and it tells the version of each', { skip }, (t) => {
  for (const [typed, expected] of [[['7', '1'], ['claude']], [['2'], ['codex']], [[''], ['claude', 'codex']]]) {
    const { code, text, calls } = machine(t, ['claude', 'codex']).type(...typed);
    assert.equal(code, 0, text);
    assert.deepEqual(agentsIn(calls), expected, text);
    assert.equal(text.includes('Claude Code ... done, version 0.3.0-beta\n'), expected.includes('claude'), text);
    assert.equal(text.includes('Codex ... done, version 0.4.0\n'), expected.includes('codex'), text);
    assert.ok(text.includes(RABBIT));
  }
});

test('with one agent it offers only that one, and no means no', { skip }, (t) => {
  const yes = machine(t, ['codex']).type('');
  assert.deepEqual([yes.code, agentsIn(yes.calls)], [0, ['codex']], yes.text);
  const no = machine(t, ['claude']).type('n');
  assert.deepEqual([no.code, no.calls, no.text.includes('Nothing was installed.')], [0, [], true], no.text);
});

test('it stops before anything is installed when something is missing', { skip }, (t) => {
  for (const [agents, args, said] of [[[], [], /neither was found/], [['claude'], ['--both'], /Codex was not found/], [['claude', 'codex'], [], /--both/], [['claude'], ['--nope'], /Unknown option: --nope/]]) {
    const { code, text, calls } = machine(t, agents).run(...args);
    assert.match(text, said);
    assert.deepEqual([code, calls], [1, []], text);
  }
});

test('it runs the same plugin commands, new or known', { skip }, (t) => {
  for (const known of [false, true]) {
    const { calls } = machine(t, ['claude', 'codex'], { known }).run('--claude', '--codex');
    const add = (name) => (known ? [] : [`${name} plugin marketplace add https://github.com/ashkanRmk/rabbit-hole.git`]);
    assert.deepEqual(calls, ['claude plugin marketplace update rabbit-hole', ...add('claude'), 'claude plugin install rabbit-hole@rabbit-hole', 'claude plugin update rabbit-hole@rabbit-hole', 'claude plugin list',
      'codex plugin marketplace upgrade rabbit-hole', ...add('codex'), 'codex plugin add rabbit-hole@rabbit-hole']);
  }
});

test('when one agent fails the other still gets it, and there is no rabbit', { skip }, (t) => {
  const { code, text } = machine(t, ['claude', 'codex'], { broken: ['claude'] }).run('--both');
  assert.equal(code, 1);
  assert.match(text, /Claude Code \.\.\. failed\n +no network/);
  assert.match(text, /Codex \.\.\. done/);
  assert.ok(!text.includes(RABBIT));
});

test('an old copy of the skill is pointed out and left alone', { skip }, (t) => {
  const { home, run } = machine(t, ['claude']);
  const old = path.join(home, '.claude/skills/rabbit-hole/SKILL.md');
  fs.mkdirSync(path.dirname(old), { recursive: true });
  fs.writeFileSync(old, 'mine');
  assert.match(run('--claude').text, /old skill is still in/);
  assert.equal(fs.readFileSync(old, 'utf8'), 'mine');
});
