// The installer behind the one-line command, with stand-ins for the two agents. Questions are asked in a real pseudo-terminal.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { PYTHON } from './box.mjs';

const SCRIPT = path.resolve(import.meta.dirname, '../../../docs/install.sh');
const RABBIT = '( . .)';
// Runs "cat install.sh | sh" the way the one line does, with a terminal of its own, and types one line for each question.
const TERMINAL = `
import os, pty, sys
script, *typed = sys.argv[1:]
pid, fd = pty.fork()
if pid == 0:
    os.execvp("sh", ["sh", "-c", 'cat "$0" | sh', script])
out, seen = b"", 0
while True:
    try: got = os.read(fd, 4096)
    except OSError: break
    if not got: break
    out += got
    while typed and out[seen:].rstrip().endswith(b"]:"):
        seen = len(out)
        os.write(fd, typed.pop(0).encode() + b"\\n")
sys.stdout.buffer.write(out)
sys.exit(os.WEXITSTATUS(os.waitpid(pid, 0)[1]))
`;

function machine(t, agents, { known = false, broken = [], says = {} } = {}) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'installer-test-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const bin = path.join(home, 'bin');
  fs.mkdirSync(bin);
  const calls = path.join(home, 'calls');
  for (const name of ['git', ...agents]) {
    // A marketplace that is not there cannot be refreshed.
    const body = broken.includes(name) ? 'echo "no network"; exit 1' : `case "$*" in *"marketplace up"*) exit ${known ? 0 : 1} ;; ${(says[name] ?? []).map(([words, answer]) => `*"${words}"*) cat <<'END'\n${answer}\nEND\n;;`).join(' ')} esac`;
    fs.writeFileSync(path.join(bin, name), `#!/bin/sh\necho "${name} $*" >> "${calls}"\n${body}\n`, { mode: 0o755 });
  }
  const env = { HOME: home, PATH: `${bin}:/usr/bin:/bin`, TMPDIR: home, TERM: 'xterm' };
  const result = ({ status, stdout, stderr }) => ({ status, text: stdout + stderr, calls: fs.existsSync(calls) ? fs.readFileSync(calls, 'utf8').trim().split('\n') : [] });
  const python = spawnSync(PYTHON, ['-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' }).stdout.trim();
  return {
    home,
    env,
    // "detached" takes the terminal away, as in a build job.
    run: (...args) => result(spawnSync('sh', ['-s', '--', ...args], { input: fs.readFileSync(SCRIPT), env, encoding: 'utf8', detached: true })),
    type: (...lines) => result(spawnSync(python, ['-c', TERMINAL, SCRIPT, ...lines], { env, encoding: 'utf8', timeout: 20000 })),
  };
}
const agentsIn = (calls) => [...new Set(calls.map((line) => line.split(' ')[0]))];

test('with both agents it asks, and each answer goes where it says', (t) => {
  for (const [typed, expected] of [['1', ['claude']], ['2', ['codex']], ['3', ['claude', 'codex']], ['', ['claude', 'codex']]]) {
    const { status, text, calls } = machine(t, ['claude', 'codex']).type(typed);
    assert.equal(status, 0, text);
    assert.match(text, /1.*Claude Code[\s\S]*2.*Codex[\s\S]*3.*Both/);
    assert.deepEqual(agentsIn(calls), expected, `answer "${typed}"`);
    assert.ok(text.includes(RABBIT));
  }
});

test('an answer it does not know is asked again', (t) => {
  const { status, calls } = machine(t, ['claude', 'codex']).type('7', '2');
  assert.equal(status, 0);
  assert.deepEqual(agentsIn(calls), ['codex']);
});

test('with one agent it offers only that one, and no means no', (t) => {
  for (const [agent, name, other] of [['claude', 'Claude Code', 'Codex'], ['codex', 'Codex', 'Claude Code']]) {
    const yes = machine(t, [agent]).type('');
    assert.equal(yes.status, 0, yes.text);
    assert.ok(yes.text.includes(`You have ${name}.`) && !yes.text.includes(other), yes.text);
    assert.deepEqual(agentsIn(yes.calls), [agent]);
    const no = machine(t, [agent]).type('n');
    assert.deepEqual([no.status, no.calls, no.text.includes(RABBIT)], [0, [], false]);
  }
});

test('with neither agent it says where to get one', (t) => {
  const { status, text, calls } = machine(t, []).run();
  assert.equal(status, 1);
  assert.match(text, /neither was found/);
  assert.deepEqual(calls, []);
});

test('without a terminal it needs an option, and never guesses', (t) => {
  const both = machine(t, ['claude', 'codex']);
  const silent = both.run();
  assert.equal(silent.status, 1);
  assert.match(silent.text, /--both/);
  assert.deepEqual(silent.calls, []);
  assert.deepEqual(agentsIn(both.run('--claude', '--codex').calls), ['claude', 'codex']);
});

test('an agent that is not there is refused before anything is installed', (t) => {
  const { status, text, calls } = machine(t, ['claude']).run('--both');
  assert.equal(status, 1);
  assert.match(text, /Codex was not found/);
  assert.deepEqual(calls, []);
});

test('a known marketplace is refreshed and not added again', (t) => {
  const fresh = machine(t, ['claude', 'codex']).run('--both').calls;
  const again = machine(t, ['claude', 'codex'], { known: true }).run('--both').calls;
  assert.equal(fresh.filter((line) => line.includes('marketplace add https://github.com/ashkanRmk/rabbit-hole.git')).length, 2);
  assert.equal(again.filter((line) => line.includes('marketplace add')).length, 0);
  for (const calls of [fresh, again]) for (const line of ['claude plugin install rabbit-hole@rabbit-hole', 'claude plugin update rabbit-hole@rabbit-hole', 'codex plugin add rabbit-hole@rabbit-hole']) assert.ok(calls.includes(line), line);
});

test('when one agent fails the other still gets it, and there is no rabbit', (t) => {
  const { status, text, calls } = machine(t, ['claude', 'codex'], { broken: ['claude'] }).run('--both');
  assert.equal(status, 1);
  assert.match(text, /Claude Code \.\.\. failed/);
  assert.match(text, /no network/);
  assert.match(text, /Codex \.\.\. done/);
  assert.ok(calls.includes('codex plugin add rabbit-hole@rabbit-hole'));
  assert.ok(!text.includes(RABBIT));
});

test('it says which version each agent has now, and only what the agent stated', (t) => {
  const says = {
    claude: [['plugin list', `Installed plugins:

  ❯ other@somewhere
    Version: 9.9.9
    Scope: user

  ❯ rabbit-hole@rabbit-hole
    Version: 0.1.0-beta
    Scope: project

  ❯ rabbit-hole@rabbit-hole
    Version: 0.3.0-beta
    Scope: user
    Status: ✔ enabled`]],
    codex: [['plugin add', 'Added plugin `rabbit-hole` from marketplace `rabbit-hole`.\nInstalled plugin root: /home/a b/.codex/plugins/cache/rabbit-hole/rabbit-hole/0.4.0']],
  };
  const { status, text } = machine(t, ['claude', 'codex'], { says }).run('--both');
  assert.equal(status, 0, text);
  assert.match(text, /Claude Code \.\.\. done, version 0\.3\.0-beta$/m);
  assert.match(text, /Codex \.\.\. done, version 0\.4\.0$/m);
  const silent = machine(t, ['claude', 'codex']).run('--both').text;
  assert.match(silent, /Claude Code \.\.\. done$/m);
  assert.match(silent, /Codex \.\.\. done$/m);
});

test('through a git alias it leaves the repository that it was started in alone', (t) => {
  const { home, env } = machine(t, ['claude']);
  const seen = path.join(home, 'seen');
  fs.rmSync(path.join(home, 'bin/git'));
  fs.writeFileSync(path.join(home, 'bin/claude'), `#!/bin/sh\nenv | grep '^GIT_[DWIPC]' >> "${seen}"\necho called >> "${seen}"\n`, { mode: 0o755 });
  const git = (cwd, ...args) => { const { status, stdout, stderr } = spawnSync('git', ['-c', 'user.name=x', '-c', 'user.email=x', ...args], { cwd, env, encoding: 'utf8' }); assert.equal(status, 0, stdout + stderr); return stdout; };
  const repo = path.join(home, 'repo'), linked = path.join(home, 'linked');
  fs.mkdirSync(repo);
  git(repo, 'init', '-q');
  git(repo, 'commit', '-q', '--allow-empty', '-m', 'x');
  git(repo, 'worktree', 'add', '-q', linked);
  // A linked worktree is where git hands on GIT_DIR.
  assert.match(git(linked, '-c', 'alias.dig=! env', 'dig'), /^GIT_DIR=/m);
  git(linked, '-c', `alias.dig=! cat '${SCRIPT}' | sh -s -- --claude`, 'dig');
  assert.deepEqual([...new Set(fs.readFileSync(seen, 'utf8').trim().split('\n'))], ['called']);
});

test('an old copy of the skill is pointed out and left alone', (t) => {
  const { home, run } = machine(t, ['claude']);
  const old = path.join(home, '.claude/skills/rabbit-hole/SKILL.md');
  fs.mkdirSync(path.dirname(old), { recursive: true });
  fs.writeFileSync(old, 'mine');
  assert.match(run('--claude').text, /old skill is still in/);
  assert.equal(fs.readFileSync(old, 'utf8'), 'mine');
});

test('half a download does nothing', (t) => {
  const { home } = machine(t, ['claude']);
  const text = fs.readFileSync(SCRIPT, 'utf8');
  const half = spawnSync('sh', ['-s', '--', '--claude'], { input: text.slice(0, text.lastIndexOf('main "$@"')), env: { HOME: home, PATH: `${home}/bin:/usr/bin:/bin` }, encoding: 'utf8' });
  assert.deepEqual([half.status, half.stdout, fs.existsSync(path.join(home, 'calls'))], [0, '', false]);
});

test('without colours the text is plain, and the lines of the sketch have no loose ends', (t) => {
  const { text } = machine(t, ['codex']).run('--codex');
  assert.doesNotMatch(text, /\x1b/);
  assert.doesNotMatch(text, / +$/m);
});
