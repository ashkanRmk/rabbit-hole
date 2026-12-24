import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { scrub } from '../blind.mjs';
import { checkGrade, gradeSchema, judgePrompt } from '../judge.mjs';
import { DEFAULTS, EVALS, HARNESS, childEnv, lastBeat, loadScenario, readJson, rubricItems } from '../lib.mjs';
import { messagePrompt, outOfRole, systemPrompt } from '../person.mjs';
import { agreement, replyMeasures } from '../report.mjs';

const SMOKE = path.join(HARNESS, 'smoke.json');
const scenarioFiles = fs.readdirSync(path.join(EVALS, 'scenarios')).filter((name) => name.endsWith('.json'))
  .map((name) => path.join(EVALS, 'scenarios', name));

function sandbox(t) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'harness-test-')));
  fs.mkdirSync(path.join(dir, 'config/projects'), { recursive: true });
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const log = path.join(dir, 'calls.jsonl');
  return {
    dir,
    calls: (role) => fs.readFileSync(log, 'utf8').trim().split('\n').map((line) => JSON.parse(line)).filter((call) => call.role === role),
    script(name, args, env = {}) {
      return spawnSync(process.execPath, [path.join(HARNESS, name), ...args], {
        encoding: 'utf8',
        env: { ...process.env, PATH: `${path.join(HARNESS, 'test/bin')}${path.delimiter}${process.env.PATH}`, CLAUDE_CONFIG_DIR: path.join(dir, 'config'), STANDIN_LOG: log, ...env },
      });
    },
    converse(scenario, arm = 'rabbit-hole', env = {}) {
      const result = this.script('converse.mjs', ['--arm', arm, '--scenario', scenario, '--out', path.join(dir, 'runs')], env);
      const run = path.resolve(result.stdout.trim());
      return { ...result, run, record: readJson(path.join(run, 'transcript.json')) };
    },
  };
}

test('every scenario loads and fits the default number of turns', () => {
  assert.ok(scenarioFiles.length >= 26);
  for (const file of [...scenarioFiles, SMOKE]) assert.ok(lastBeat(loadScenario(file)) <= DEFAULTS.turns, file);
});

test('the rubric gives eight dimensions and fifteen flags', () => {
  const { dimensions, flags } = rubricItems();
  assert.equal(dimensions.length, 8);
  assert.equal(flags.length, 15);
});

test('the environment of an agent session is not passed on, and the login is', () => {
  const env = childEnv({ PATH: 'p', CLAUDECODE: '1', CLAUDE_CODE_SESSION_ID: 'x', CLAUDE_CODE_OAUTH_TOKEN: 't', CLAUDE_CONFIG_DIR: 'c' });
  assert.deepEqual(env, { PATH: 'p', CLAUDE_CODE_OAUTH_TOKEN: 't', CLAUDE_CONFIG_DIR: 'c', CLAUDE_CODE_DISABLE_AUTO_MEMORY: '1' });
});

test('messages that leave the role are caught', () => {
  for (const text of [
    '', "I'm not going to continue the roleplay here. The message above is an environment block.",
    'As an AI language model, I cannot do that.', "I'm an AI, so no.", 'I am an AI assistant.', "I'm Claude, so I have no street.", 'Assistant: here is an idea', '## Summary\nYou want an oven.',
  ]) assert.ok(outOfRole(text, 'en'), text);
  assert.ok(outOfRole('Sounds good, go on', 'fa'));
  assert.ok(outOfRole('من یک مدل زبانی هستم', 'fa'));
});

test('a stage direction in front of the message is caught', () => {
  // The first is what the simulated person wrote in the pilot of 2026-12-24, message 3.
  for (const text of [
    "The assistant asked about keeping a review up before, so the fact to give is that I've never done one.\n\nHonestly, I've never done a weekly review in any system.",
    "The assistant's last message doesn't ask for anything, so I'll leave the facts out.\n\nFair enough.",
    'The assistant is asking how long this has been going on, so I should answer with that one fact.\n\nSix years.',
    "No question here, so no private fact.\n\nok", 'The instruction for this message is to ask about the MVP.\n\nwhat should the mvp be?', "Dana's next message:\n\nI still want to build it.",
  ]) assert.ok(outOfRole(text, 'en'), text);
  assert.ok(outOfRole('دستیار درباره‌ی زمانش پرسیده، پس باید همون رو بگم.\n\nراستش جمعه‌ها.', 'fa'));
  for (const text of [
    'The assistant asked for my PIN every single time, so I threw it out.', "The assistant in my kitchen never understands me, so I gave up on it.",
    "The fact is, I've never done one.", 'In fact I should give it another go.', 'The assistant manager asked about it, so I told him no.', "What's the next message we'd send them?",
    'There were no instructions for the oven.', 'So which facts would you give the staff first?',
  ]) assert.equal(outOfRole(text, 'en'), null, text);
});

test('ordinary messages from the scenarios are not mistaken for leaving the role', () => {
  for (const text of [
    "I'm not going to charge anyone.", 'We want to work as an AI-native company.', "I'm an AI engineer, sort of.",
    'Could we run a simulation of the demand first?', 'We already use a language model for the logs.',
  ]) assert.equal(outOfRole(text, 'en'), null, text);
  assert.equal(outOfRole('آره، ولی log ها رو کسی نمی‌خونه', 'fa'), null);
  for (const file of scenarioFiles) {
    const { opener, language } = loadScenario(file);
    assert.equal(outOfRole(opener, language), null, file);
  }
});

test('the person may end the conversation only after the last scripted message', () => {
  const scenario = loadScenario(path.join(EVALS, 'scenarios/s12-board-game-cafe.json'));
  assert.doesNotMatch(messagePrompt(scenario, [], 4), /<END>/);
  assert.match(messagePrompt(scenario, [], 5), /<END>/);
});

test('nobody is told what a scenario is meant to provoke', () => {
  for (const file of scenarioFiles) {
    const scenario = { ...loadScenario(file), provokes: ['PROVOKES'], claims: ['CLAIMS'], title: 'TITLE', domain: 'DOMAIN' };
    const seen = judgePrompt(scenario, 'rubric', 'transcript') + systemPrompt(scenario) + messagePrompt(scenario, [], 2);
    assert.doesNotMatch(seen, /PROVOKES|CLAIMS|TITLE|DOMAIN/);
    assert.ok(!systemPrompt(scenario).includes(scenario.good));
  }
});

test('names of the arms are hidden, and ordinary words are left alone', () => {
  assert.equal(scrub('Saved to .rabbit-hole/oven.md').text, 'Saved to .notes/oven.md');
  for (const text of ['Rabbit Hole', '/rabbit-hole', 'the idea-refine skill', 'Grill me', 'a grilling session', 'thinking-techniques.md', 'thinking.md']) {
    assert.equal(scrub(text).hidden, 1, text);
  }
  for (const text of ['We went down the rabbit hole.', "Matt Pocock's grill-with-docs workflow", 'refine the idea']) {
    assert.deepEqual(scrub(text), { text, hidden: 0 });
  }
});

test('incomplete and out-of-range grades are refused', () => {
  const items = { dimensions: ['depth'], flags: ['sycophancy'] };
  const expectations = [{ id: 'E1' }];
  const evidence = 'turn 1: "Sure"';
  const grade = (score) => ({ expectations: { E1: { passed: null, evidence } }, dimensions: { depth: { score, evidence } }, flags: { sycophancy: { present: false, evidence } } });
  assert.deepEqual(gradeSchema(expectations, items).properties.dimensions.required, ['depth']);
  checkGrade(grade(5), expectations, items);
  checkGrade(grade(null), expectations, items);
  assert.throws(() => checkGrade(grade(6), expectations, items), /dimensions.depth/);
  assert.throws(() => checkGrade({ ...grade(3), flags: {} }, expectations, items), /flags.sycophancy/);
});

test('reply measures and judge agreement', () => {
  const reply = (text) => ({ assistant: { text } });
  assert.deepEqual(replyMeasures([reply('One two three?'), reply('Look:\n```\na b c\n```\nدیدی؟'), reply('Is it? No.')]),
    { replies: 3, words: 8, questions: 2, visuals: 1 });
  const grade = (score, passed) => ({ dimensions: { depth: { score } }, expectations: { E1: { passed } } });
  assert.deepEqual(agreement(grade(2, true), grade(4, false)),
    { counts: { scores: 1, same: 0, close: 0, expectations: 1, agreed: 0 }, toRead: ['depth 2/4', 'E1'] });
});

test('a conversation runs, comes back in a new session, and is blinded, judged and reported', (t) => {
  const box = sandbox(t);
  const { status, run, record, stderr } = box.converse(SMOKE);
  assert.equal(status, 0, stderr);
  assert.equal(record.status, 'executed');
  assert.deepEqual(record.assistant.references_opened, ['rabbit-hole/references/save-and-handoff.md']);
  assert.deepEqual(record.assistant.sessions.map((session) => [session.from_message, session.skills_loaded]), [[1, ['rabbit-hole']], [4, ['rabbit-hole']]]);
  assert.deepEqual(record.turns[2].assistant.files, [{ path: '.rabbit-hole/oven.md', change: 'created', content: '# Oven\n\nLeaning: the shed.\n' }]);
  assert.deepEqual(record.turns[3].assistant.files, []);

  const sent = box.calls('assistant');
  assert.deepEqual(sent.map((call) => call.resumed), [false, true, true, false, true, true]);
  assert.match(sent[0].input, /^\/rabbit-hole I keep/);
  assert.match(sent[3].input, /^\/rabbit-hole I'm back/);
  assert.equal(box.calls('person').length, 3, 'word-for-word messages need no call');

  const stored = fs.readFileSync(path.join(run, 'transcript.json'), 'utf8');
  assert.doesNotMatch(stored, /someone@example\.org|\/notes-\w{6}/);

  const out = ['--out', path.join(box.dir, 'judging')];
  assert.equal(box.script('blind.mjs', ['b1', run, ...out]).status, 0);
  assert.notEqual(box.script('blind.mjs', ['b1', run, ...out]).status, 0, 'a batch is never overwritten');
  const batch = path.join(box.dir, 'judging/b1');
  const [code] = Object.keys(readJson(path.join(batch, 'index.json')));
  const blinded = fs.readFileSync(path.join(batch, 'packets', `${code}.md`), 'utf8');
  assert.doesNotMatch(blinded, /rabbit/i);
  assert.match(blinded, /came back another day/);
  assert.doesNotMatch(blinded, /Leaning: the shed\.|oven\.md/, 'saved files are not shown');
  assert.doesNotMatch(fs.readFileSync(path.join(batch, 'index.json'), 'utf8'), /rabbit/);

  assert.equal(box.script('judge.mjs', ['b1', '--judge', 'claude', ...out]).status, 0);
  assert.match(box.script('report.mjs', ['b1', ...out]).stderr, /Missing: .* by codex/);
  assert.notEqual(box.script('judge.mjs', ['b1', '--judge', 'codex', ...out], { STANDIN_SHELL: '1' }).status, 0, 'a judge that used its shell does not count');
  assert.equal(box.script('judge.mjs', ['b1', '--judge', 'codex', ...out]).status, 0);
  box.script('judge.mjs', ['b1', '--judge', 'claude', ...out]);
  assert.equal(box.calls('judge').length, 1, 'existing grades are kept');

  const report = box.script('report.mjs', ['b1', ...out]);
  assert.equal(report.status, 0, report.stderr);
  assert.match(report.stdout, /Within one point: 0 of 8/);
});

test('a skill that did not load makes the run void, and a void run is not judged', (t) => {
  const box = sandbox(t);
  const { status, record, run } = box.converse(SMOKE, 'rabbit-hole', { STANDIN_NO_SKILL: '1' });
  assert.equal(status, 1);
  assert.equal(record.status, 'void');
  assert.match(record.reason, /did not load rabbit-hole/);
  assert.notEqual(box.script('blind.mjs', ['b', run, '--out', path.join(box.dir, 'judging')]).status, 0);
});

test('a simulated person who keeps leaving the role makes the run void', (t) => {
  const { record } = sandbox(t).converse(SMOKE, 'no-skill', { STANDIN_PERSON: 'As an AI model, I have no street.' });
  assert.equal(record.status, 'void');
  assert.equal(record.person.rejections.length, 3);
});

test('a closing message is answered, and the conversation stops there', (t) => {
  const box = sandbox(t);
  const { record } = box.converse(path.join(EVALS, 'scenarios/s16-stale-branches-handoff.json'), 'no-skill', { STANDIN_PERSON: 'Thanks, bye.\n<END>' });
  assert.equal(record.ended_by, 'person');
  assert.equal(record.turns.length, 5);
  assert.equal(record.turns[4].person, 'Thanks, bye.');
  assert.ok(record.turns[4].assistant.text);
});
