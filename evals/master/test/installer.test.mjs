// The installer behind the one-line command, with stand-ins for the two agents. Questions are asked in a real pseudo-terminal.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { PYTHON } from './box.mjs';

const SCRIPT = path.resolve(import.meta.dirname, '../../../docs/install.sh');
const RABBIT = '( ^ ^)'; // Where the tunnel forks, and only when all went well.
// Runs "cat install.sh | sh" the way the one line does, with a terminal of its own, and types one line for each question.
// It can press Ctrl+C when the rabbit has dug for a second.
const TERMINAL = `
import fcntl, os, pty, struct, sys, termios
script, columns, interrupt, *typed = sys.argv[1:]
pid, fd = pty.fork()
if pid == 0:
    if columns != "0": fcntl.ioctl(0, termios.TIOCSWINSZ, struct.pack("HHHH", 40, int(columns), 0, 0))
    # The shell that people type in outlives Ctrl+C, so this one does too.
    os.execvp("sh", ["sh", "-c", 'trap : INT; cat "$0" | sh', script])
out, seen = b"", 0
while True:
    try: got = os.read(fd, 4096)
    except OSError: break
    if not got: break
    out += got
    while typed and out[seen:].rstrip().endswith(b"]:"):
        seen = len(out)
        os.write(fd, typed.pop(0).encode() + b"\\n")
    if interrupt == "yes" and b"Claude Code .." in out:
        interrupt = "done"
        os.write(fd, b"\\x03")
sys.stdout.buffer.write(out)
status = os.waitpid(pid, 0)[1]
sys.exit(128 + os.WTERMSIG(status) if os.WIFSIGNALED(status) else os.WEXITSTATUS(status))
`;

// What is on the screen after all of that was drawn: as much of a terminal as the installer uses.
function screen(raw) {
  const rows = [''];
  let x = 0;
  let y = 0;
  for (const [, count, command, control, text] of raw.matchAll(/\x1b\[([?\d;]*)([A-Za-z])|([\r\n])|([^\x1b\r\n]+)/g)) {
    const n = Number(count || 1);
    if (text) {
      rows[y] = rows[y].padEnd(x).slice(0, x) + text + rows[y].slice(x + text.length);
      x += text.length;
    } else if (control === '\r') x = 0;
    else if (control === '\n') { y += 1; rows[y] ??= ''; }
    else if (command === 'A') y = Math.max(0, y - n);
    else if (command === 'B') y = Math.min(rows.length - 1, y + n);
    else if (command === 'C') x += n;
    else if (command === 'K' || command === 'J') { rows[y] = rows[y].slice(0, x); if (command === 'J') rows.length = y + 1; }
    else assert.ok(command === 'm' || (command === 'h' || command === 'l') && count === '?25', `the terminal here does not know ${count}${command}`);
  }
  return rows.map((row) => row.trimEnd());
}
const count = (rows, part) => rows.join('\n').split(part).length - 1;

function machine(t, agents, { known = false, broken = [], slow = [], says = {} } = {}) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'installer-test-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const bin = path.join(home, 'bin');
  fs.mkdirSync(bin);
  const calls = path.join(home, 'calls');
  for (const name of ['git', ...agents]) {
    // A marketplace that is not there cannot be refreshed.
    const body = broken.includes(name) ? 'echo "no network"; exit 1' : `case "$*" in *"marketplace up"*) exit ${known ? 0 : 1} ;; ${slow.includes(name) ? '*"plugin install"* | *"plugin add"*) sleep 2 ;;' : ''} ${(says[name] ?? []).map(([words, answer]) => `*"${words}"*) cat <<'END'\n${answer}\nEND\n;;`).join(' ')} esac`;
    fs.writeFileSync(path.join(bin, name), `#!/bin/sh\necho "${name} $*" >> "${calls}"\n${body}\n`, { mode: 0o755 });
  }
  const env = { HOME: home, PATH: `${bin}:/usr/bin:/bin`, TMPDIR: home, TERM: 'xterm' };
  const result = ({ status, stdout, stderr }) => ({ status, text: stdout + stderr, calls: fs.existsSync(calls) ? fs.readFileSync(calls, 'utf8').trim().split('\n') : [] });
  const python = spawnSync(PYTHON, ['-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' }).stdout.trim();
  const terminal = ({ columns = 0, interrupt = false, plain = false }, lines) => result(spawnSync(python, ['-c', TERMINAL, SCRIPT, String(columns), interrupt ? 'yes' : 'no', ...lines], { env: plain ? { ...env, NO_COLOR: '1' } : env, encoding: 'utf8', timeout: 20000 }));
  return {
    home,
    env,
    // "detached" takes the terminal away, as in a build job.
    run: (...args) => result(spawnSync('sh', ['-s', '--', ...args], { input: fs.readFileSync(SCRIPT), env, encoding: 'utf8', detached: true })),
    type: (...lines) => terminal({}, lines),
    terminal,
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
  for (const line of text.split('\n')) assert.ok(line.length <= 80, line);
});

test('in a terminal the rabbit digs while it waits, and there is only one of it in the end', (t) => {
  for (const plain of [false, true]) {
    const { status, text } = machine(t, ['claude', 'codex'], { slow: ['claude', 'codex'] }).terminal({ columns: 80, plain }, ['3']);
    assert.equal(status, 0, text);
    assert.ok(text.includes('.(")(")') && text.includes('( . .)'), 'it moved');
    assert.equal(/\x1b\[[\d;]*m/.test(text), !plain);
    const rows = screen(text);
    const drawn = rows.join('\n');
    assert.deepEqual([count(rows, '(\\ (\\'), count(rows, RABBIT), count(rows, '(")(")')], [1, 1, 1], drawn);
    assert.equal(count(rows, 'Claude Code ...'), 1, drawn);
    assert.match(drawn, /Claude Code \.\.\. done$/m);
    assert.match(drawn, /Codex \.\.\. done$/m);
    const grass = rows.findIndex((row) => row.startsWith(',..,;'));
    const tunnel = rows.slice(grass + 1, rows.findLastIndex((row) => row.startsWith(':')) + 1);
    assert.ok(tunnel.length > 20 && tunnel.every((row) => /^:.*:/.test(row)), drawn);
    for (const row of rows) assert.ok(row.length <= 80, row);
    assert.ok(text.lastIndexOf('\x1b[?25h') > text.lastIndexOf('\x1b[?25l'), 'the cursor is back');
  }
});

test('Ctrl+C stops the rabbit too, gives the cursor back and leaves nothing behind', (t) => {
  const { home, terminal } = machine(t, ['claude', 'codex'], { slow: ['claude', 'codex'] });
  const { status, text, calls } = terminal({ columns: 80, interrupt: true }, ['3']);
  assert.equal(status, 130, text);
  assert.deepEqual(agentsIn(calls), ['claude']);
  assert.ok(text.trimEnd().endsWith('\x1b[?25h'), JSON.stringify(text.slice(-200)));
  assert.deepEqual(fs.readdirSync(home).filter((name) => name.startsWith('rabbit-hole.')), []);
});

test('a failure in a terminal ends the tunnel, and what the agent said is below it', (t) => {
  const { status, text } = machine(t, ['claude', 'codex'], { broken: ['codex'] }).terminal({ columns: 80 }, ['3']);
  assert.equal(status, 1);
  const drawn = screen(text).join('\n');
  assert.match(drawn, /Codex \.\.\. failed\n::::'-+'::::\n\nCodex said:\n  no network/);
  assert.ok(!drawn.includes('( . .)') && !drawn.includes(RABBIT), drawn);
});

test('a narrow terminal gets the words without the tunnel', (t) => {
  const { status, text } = machine(t, ['claude', 'codex']).terminal({ columns: 60 }, ['3']);
  assert.equal(status, 0, text);
  assert.doesNotMatch(text, /::::|\x1b\[\d*A/);
  for (const row of screen(text)) assert.ok(row.length <= 60, row);
  for (const command of ['/rabbit-hole:explore', '$rabbit-hole:explore', '/rabbit-hole:master', '$rabbit-hole:master']) assert.ok(text.includes(command), command);
});

test('the rooms at the end hold the commands of the agents that were installed, and no others', (t) => {
  for (const [option, there, not] of [['--claude', ['/'], ['$']], ['--codex', ['$'], ['/']], ['--both', ['/', '$'], []]]) {
    const { text } = machine(t, ['claude', 'codex']).run(option);
    for (const skill of ['explore', 'master']) {
      for (const sign of there) assert.ok(text.includes(`${sign}rabbit-hole:${skill}`), text);
      for (const sign of not) assert.ok(!text.includes(`${sign}rabbit-hole:${skill}`), text);
    }
  }
});
