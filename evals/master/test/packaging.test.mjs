// What is shipped, and that Explore was the same skill when it was renamed.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { box } from './box.mjs';

const REPO = path.resolve(import.meta.dirname, '../../..');
const SKILLS = path.join(REPO, 'skills');
const read = (...parts) => fs.readFileSync(path.join(...parts), 'utf8');
const header = (text) => Object.fromEntries([...text.split('---\n')[1].matchAll(/^([\w-]+): (.*)$/gm)].map(([, name, value]) => [name, value.replace(/^"(.*)"$/, '$1')]));

// The skill as it was at 42ad755, before it had a sibling: skills/rabbit-hole/SKILL.md, 9613 bytes.
const ORIGINAL = '9e191a996d9eb0ab5f2a244ad2a75e53ebeee4b340a2cdef25a7b65c06ecb327';
// Every change that was allowed, whole lines, new and old. Taking them back must give the original to the byte.
const ALLOWED = [['name: explore', 'name: rabbit-hole'], ['# Rabbit Hole: Explore', '# Rabbit Hole']];

function restored(text) {
  const lines = text.split('\n');
  for (const [now, before] of ALLOWED) {
    const found = lines.flatMap((line, i) => (line === now ? [i] : []));
    assert.equal(found.length, 1, `"${now}" stands there once`);
    lines[found[0]] = before;
  }
  return createHash('sha256').update(lines.join('\n')).digest('hex');
}

// The rename is history: Explore has been rewritten since. So it is proved on the text that shipped then, and not on today's.
const RENAMED = path.join(REPO, 'evals/explore/history/explore-0.1.0-beta.md');

test('when it got its new name, Explore differed from the original skill by two lines and nothing else', () => {
  const text = read(RENAMED);
  assert.equal(restored(text), ORIGINAL);
  assert.notEqual(restored(text.replace('IDEA.md', 'idea.md')), ORIGINAL, 'the check notices one letter');
});

// What a person installs, name by name. A new file is a decision and belongs in this list.
const SHIPPED = {
  '.claude-plugin': ['plugin.json'],
  explore: ['SKILL.md', 'references/notes.md', 'references/survey.md'],
  master: ['SKILL.md', 'references/notebook.md', 'scripts/notebook.py'],
};
const filesIn = (dir) => fs.readdirSync(dir, { recursive: true }).filter((name) => fs.statSync(path.join(dir, name)).isFile() && !name.includes('__pycache__')).sort();

test('only what runs is shipped', () => {
  assert.deepEqual(filesIn(SKILLS), Object.entries(SHIPPED).flatMap(([dir, names]) => names.map((name) => `${dir}/${name}`)).sort());
});

test('a skill on its own finds every file that it points to, and points to every file that it brings', (t) => {
  const { dir } = box(t);
  for (const name of ['explore', 'master']) {
    const alone = path.join(dir, 'skills', name);
    fs.cpSync(path.join(SKILLS, name), alone, { recursive: true, filter: (from) => !from.includes('__pycache__') });
    const seen = new Set(['SKILL.md']);
    for (const file of seen) {
      if (!file.endsWith('.md')) continue;
      for (const [, target] of read(alone, file).matchAll(/\]\((?!https?:)([^)#]+)\)/g)) {
        const found = path.normalize(path.join(path.dirname(file), target));
        assert.ok(!found.startsWith('..'), `${name}/${file} points out of its folder: ${target}`);
        assert.ok(fs.existsSync(path.join(alone, found)), `${name}/${file}: ${target}`);
        seen.add(found);
      }
      for (const script of SHIPPED[name].filter((one) => one.startsWith('scripts/'))) if (read(alone, file).includes(script)) seen.add(script);
    }
    assert.deepEqual([...seen].sort(), SHIPPED[name]);
  }
});

test('nothing of the workshop is in what a person installs', () => {
  for (const [dir, names] of Object.entries(SHIPPED)) for (const name of names.filter((one) => one.endsWith('.md'))) {
    // Everyday words such as "judge" are left out of this list, because the skills use them.
    const leaked = read(SKILLS, dir, name).match(/evals\/|\/Users\/|TODO|FIXME|harness|transcript|short[- ]prompt|held[- ]back|claude-(?:opus|sonnet)|gpt-/i);
    assert.equal(leaked?.[0], undefined, `${dir}/${name}`);
  }
});

test('each skill is named like its folder, and says when it is for and when not', () => {
  for (const name of ['explore', 'master']) {
    const { name: given, description } = header(read(SKILLS, name, 'SKILL.md'));
    assert.equal(given, name);
    assert.ok(description.length <= 1024, `${name}: ${description.length}`);
    assert.match(description, /Use when .* Not for /);
  }
});

test('neither skill needs the other', () => {
  for (const name of ['SKILL.md', 'references/notebook.md', 'scripts/notebook.py']) assert.doesNotMatch(read(SKILLS, 'master', name), /IDEA\.md|\.rabbit-hole|skills\/explore|\/explore\b/, name);
  for (const name of SHIPPED.explore) assert.doesNotMatch(read(SKILLS, 'explore', name), /Overview\.md|\.master\b|notebook\.py|skills\/master|\/master\b/, name);
});

test('the plugin and the marketplace agree', () => {
  const plugin = JSON.parse(read(SKILLS, '.claude-plugin/plugin.json'));
  const { plugins: [entry] } = JSON.parse(read(REPO, '.claude-plugin/marketplace.json'));
  assert.deepEqual([entry.name, entry.source, plugin.name, plugin.description], ['rabbit-hole', './skills', 'rabbit-hole', 'Explore possibilities. Master anything.']);
  // Codex installs a plugin that says ["."] and then knows none of its skills. Named one by one, both hosts list them.
  assert.deepEqual(plugin.skills, ['./explore', './master']);
});

test('Master stays short: what a session always reads is under about 2,000 tokens', () => {
  const text = read(SKILLS, 'master/SKILL.md').split('---\n').slice(2).join('---\n');
  assert.ok(text.length / 4 < 2000, `${Math.round(text.length / 4)} tokens, estimated at four characters each`);
  for (const [, target] of text.matchAll(/\]\((references\/[^)]+)\)/g)) assert.ok(fs.existsSync(path.join(SKILLS, 'master', target)), target);
});

test('the reference names every field the helper takes', () => {
  const helper = read(SKILLS, 'master/scripts/notebook.py');
  const fields = [...helper.split('FIELDS = {')[1].split('\n}')[0].matchAll(/"(\w+)":/g)].map((match) => match[1]);
  assert.ok(fields.length > 8);
  for (const field of fields) assert.ok(read(SKILLS, 'master/references/notebook.md').includes(`\`${field}\``), field);
});

test('the examples in the skill work as they stand, in a shell, on one line each', (t) => {
  const { dir, read: page } = box(t);
  // On more lines, or on standard input, Claude Code asks for permission at every save. With "python3" before it, "don't ask again" holds for that one
  // command, and by its own name for every later save. So the file must be one that can be run.
  const helper = path.join(SKILLS, 'master/scripts/notebook.py');
  const text = read(SKILLS, 'master/SKILL.md');
  const own = '"${CLAUDE_SKILL_DIR}/scripts/notebook.py"';
  assert.ok(fs.statSync(helper).mode & 0o111, 'it can be run');
  assert.equal(header(text)['allowed-tools'], `Bash(${own} *)`);
  assert.ok(text.includes(`NB is \`${own}\``));
  const examples = [...text.matchAll(/^NB (start|save --rev 3) (.*)$/gm)];
  assert.equal(examples.length, 2);
  examples.forEach(([, args, data], i) => {
    const { stdout } = spawnSync('sh', ['-c', `"$0" ${args.replace('--rev 3', `--rev ${i}`)} ${data.replace('Print your', 'Print it\\u0027s your')}`, helper], { cwd: dir, encoding: 'utf8', env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } });
    assert.equal(JSON.parse(stdout).saved, true, stdout);
    if (i === 0) assert.match(page('Overview.md'), /it's your/);
  });
  assert.match(page('Progress.md'), /You added up five numbers/);
});
