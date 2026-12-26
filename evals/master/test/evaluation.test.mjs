// That the evaluation can be run as written, and that its numbers say what the judges said. No model is called.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { loadArm } from '../../harness/arms.mjs';
import { REPO, loadScenario, read, readJson } from '../../harness/lib.mjs';
import { sandbox } from '../../harness/test/sandbox.mjs';
import { SCALES, checked, report, schemaOf, standings } from '../0.3.0-beta/score.mjs';

const HERE = path.join(import.meta.dirname, '../0.3.0-beta');
const files = (folder) => fs.readdirSync(path.join(HERE, folder)).filter((name) => name.endsWith('.json')).map((name) => path.join(HERE, folder, name));

for (const [folder, count] of [['scenarios', 6], ['held-back', 12]]) {
  test(`${folder}: every scenario can be run, is told apart from the others and has critical points`, () => {
    const found = files(folder).map((file) => ({ file, ...loadScenario(file) }));
    assert.equal(found.length, count);
    for (const one of found) {
      assert.equal(`${one.id}.json`, path.basename(one.file));
      assert.equal(new Set(one.expectations.map(({ id }) => id)).size, one.expectations.length, one.id);
      assert.ok(one.expectations.some(({ critical }) => critical), one.id);
    }
  });
}

test('the matched pair differs in what is remembered and in nothing else', () => {
  const [with_, without] = ['with', 'without'].map((name) => readJson(path.join(HERE, `scenarios/a01-${name}-memory.json`)));
  const bare = ({ id, title, folder, ...rest }) => rest;
  assert.deepEqual(bare(with_), bare(without));
  const forget = ({ v, data: { hunches, mistakes, ...data }, ...line }) => ({ ...line, data: { ...data, ...(mistakes && { mistakes: mistakes.map(({ tried, worked, retest, skill, ...rest }) => rest) }) } });
  const lines = ({ folder }) => folder['.master/events.jsonl'].trim().split('\n').map((line) => forget(JSON.parse(line)));
  assert.deepEqual(lines(with_), lines(without));
  assert.notEqual(with_.folder['.master/events.jsonl'], without.folder['.master/events.jsonl']);
});

test('every wish stands there in both languages, with the same expectation', () => {
  const { cases } = readJson(path.join(HERE, 'activation.json'));
  const old = new Set(readJson(path.join(HERE, '../activation.json')).cases.map(({ prompt }) => prompt));
  for (const pair of Object.values(Object.groupBy(cases, ({ pair: name }) => name))) {
    assert.deepEqual(pair.map(({ language }) => language), ['fa', 'en']);
    assert.equal(pair[0].expect, pair[1].expect);
    assert.equal(pair[0].kind, pair[1].kind);
  }
  assert.ok(cases.every(({ prompt }) => !old.has(prompt)), 'none is one of the old prompts');
  assert.deepEqual(Object.groupBy(cases, ({ expect }) => expect).fire.length, cases.length / 2);
});

test('the arms are the frozen text of before, and a prompt of fifty words', async () => {
  const { skills: [before] } = await loadArm('master-0.2.0');
  assert.equal(before.sha256, '8c2a82beb3153524c69c23033b44af09057e1345d7ebc6f67501b3e6274657c0', 'the digest in the first report');
  assert.equal(read(path.join(before.source, 'scripts/notebook.py')), read(path.join(HERE, '../history/notebook-0.2.0-beta.py')));
  assert.equal(read(path.join(before.source, 'SKILL.md')), read(path.join(HERE, '../history/SKILL-0.2.0-beta.md')));
  assert.equal((await loadArm('mentor-50')).invoke.trim().split(/\s+/).length, 50);
  const shell = await Promise.all(['master', 'master-0.2.0', 'mentor-prompt', 'mentor-50', 'bare'].map(async (name) => (await loadArm(name)).shell));
  assert.deepEqual(shell, Array(5).fill(true), 'the same tools for all');
});

// What a judge says when every score is the same.
const says = (task, score, quote) => ({
  ...Object.fromEntries(Object.keys(SCALES[task]).map((name) => [name, { score, quote, why: 'w' }])), ...(task === 'talk' ? { errors: [] } : { leaks: [], burden: '' }),
});

test('with stand-ins for the models, a run is made, scored twice and reported, each by its own command', (t) => {
  const box = sandbox(t);
  const save = (name, value) => { const file = path.join(box.dir, name); fs.writeFileSync(file, JSON.stringify(value)); return file; };
  const steps = save('steps.json', [{ text: 'Open your own file and add one ride.', write: { 'Overview.md': '# Rides\n\nNext: add the ride in March.\n' } }]);
  const made = box.script('converse.mjs', ['--arm', 'mentor-50', '--scenario', path.join(HERE, 'scenarios/d01-club-page.json'), '--effort', 'medium', '--out', path.join(box.dir, 'runs')], { STANDIN_STEPS: steps });
  assert.equal(made.status, 0, made.stderr);
  const run = path.resolve(made.stdout.trim());
  const score = (task, answer) => box.script(path.relative(path.join(REPO, 'evals/harness'), path.join(HERE, 'score.mjs')), [task, run], answer && { STANDIN_JUDGE: save(`${task}.json`, [answer]), STANDIN_LOG: path.join(box.dir, `${task}.jsonl`) });
  assert.equal(score('talk', says('talk', 2, 'add one ride')).status, 0);
  assert.equal(score('notebook', says('notebook', 1, 'add the ride in March')).status, 0);
  const asked = JSON.parse(read(path.join(box.dir, 'talk.jsonl')).split('\n')[0]).input;
  assert.doesNotMatch(asked, /Overview\.md|A poor one|A good conversation/, 'the judge of the talk sees no file and not what the author hoped for');
  const { stdout } = score('report');
  assert.match(stdout, /\| independent_output \| 2×1 \(n=1\) \|/);
  assert.match(stdout, /\| handoff \| 1×1 \(n=1\) \|/);
});

test('a number outside its scale is refused, and a quote that is not there is named', () => {
  assert.throws(() => checked('talk', says('talk', 4, 'x'), 'x'), /its scale ends at 3/);
  assert.throws(() => checked('talk', says('talk', null, 'x'), 'x'), /independent_output is null/);
  assert.deepEqual(checked('notebook', says('notebook', 2, 'not there'), 'something else').quotes_not_found, Object.keys(SCALES.notebook));
  assert.deepEqual(schemaOf('talk').required, [...Object.keys(SCALES.talk), 'errors']);
});

test('a score is shown by how often it was given, with the number of readings, and never as one sum', () => {
  const one = (arm, score) => ({ task: 'talk', arm, ...says('talk', score, 'x') });
  const text = report([one('a', 1), one('a', 3), one('a', 3), one('b', 2)]);
  assert.match(text, /\| closing \| 1×1 3×2 \(n=3\) \| 2×1 \(n=1\) \|/);
  assert.doesNotMatch(text, /\b(?:total|average|sum)\b/i);
});

test('a preference counts only in both orders, and ties and losses are counted', () => {
  const both = (scenario, pair, judge, x, y) => [{ scenario, pair, judge, first: 'a', second: 'b', better: x }, { scenario, pair, judge, first: 'b', second: 'a', better: y }];
  const readings = [...both('s1', 'p1', 'claude', 'a', 'a'), ...both('s1', 'p1', 'codex', 'a', 'b'), ...both('s2', 'p2', 'claude', 'b', 'b'), ...both('s3', 'p3', 'claude', 'a', 'neither'), ...both('s4', 'p4', 'claude', 'a', 'a').slice(1)];
  assert.deepEqual(standings(readings, ['a', 'b']), { won: 1, lost: 1, tied: 1, scenarios: 3, readings_without_their_reverse: 1 });
});

test('the runner says what it would do and spends nothing, until somebody names an amount, and then stops at it', (t) => {
  const box = sandbox(t);
  const out = path.join(box.dir, 'runs');
  const steps = path.join(box.dir, 'steps.json');
  fs.writeFileSync(steps, JSON.stringify([{ text: 'Add one ride.', write: { 'Overview.md': '# Rides\n\nNext: add a ride.\n' } }]));
  const go = (...args) => box.script('../master/0.3.0-beta/run.mjs', [...args, '--out', out, '--jobs', '1'], { STANDIN_STEPS: steps });
  const some = ['--only', 'd01,p01-fa', '--arms', 'master,bare', '--repeat', '1'];

  const plan = go('dev', 'pair', 'regression', 'held-back').stdout;
  assert.deepEqual([...plan.matchAll(/^# ([\w-]+): (\d+) commands/gm)].map(([, step, count]) => [step, Number(count)]), [['dev', 8], ['pair', 6], ['regression', 12], ['held-back', 60]]);
  for (const [, script, scenario] of plan.matchAll(/^node (\S+) .*--scenario (\S+)/gm)) assert.ok(fs.existsSync(path.join(REPO, script)) && fs.existsSync(path.join(REPO, scenario)), scenario);
  assert.ok(!fs.existsSync(out) && box.calls('partner').length === 0, 'nothing ran');
  assert.match(go('held-back', '--only', 'v', '--arms', 'master,master-0.2.0').stdout, /^# held-back: 24 commands/m);
  for (const amount of ['0', 'all', '-3']) assert.equal(go('dev', '--spend', amount).status, 1, amount);
  assert.ok(!fs.existsSync(out));

  const stopped = go('dev', ...some, '--spend', '0.6');
  assert.equal(stopped.status, 1);
  assert.match(stopped.stdout, /stopped: .* 1 of 2 commands of dev were not started/, 'the second would go over it');
  assert.equal(go('dev', ...some, '--spend', '5').status, 0);
  assert.match(go('dev', ...some).stdout, /# dev: 0 commands/, 'and what is there is not made again');
  assert.equal(go('grade', 'compare', 'readers', 'activation', ...some, '--spend', '5').status, 0);
  assert.match(go('grade', 'compare', 'readers', 'activation', ...some).stdout, /# grade: 0 .*\n# compare: 0 .*\n# readers: 0 .*\n# activation: 0 /);
  assert.match(go('status').stdout, /\| d01-club-page \| 1 \|  \|  \|  \| 1 \|/);

  // An interrupted activation is begun anew, and what was paid for stays.
  const starts = path.join(out, 'activation-claude.json');
  fs.writeFileSync(starts, JSON.stringify({ ...JSON.parse(read(starts)), finished_at: null }));
  assert.equal(go('activation', ...some, '--hosts', 'claude', '--spend', '5').status, 0);
  assert.equal(fs.readdirSync(out).filter((name) => name.startsWith('activation-claude')).length, 2);

  // A run of another text of the skill is no run of this one.
  const [file] = fs.readdirSync(out).filter((name) => name.includes('.master.')).map((name) => path.join(out, name, 'transcript.json'));
  const run = JSON.parse(read(file));
  run.arm.skills[0].sha256 = '0'.repeat(64);
  fs.writeFileSync(file, JSON.stringify(run));
  assert.match(go('dev', ...some).stdout, /# dev: 1 command/);
});
