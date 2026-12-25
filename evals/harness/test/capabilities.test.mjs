// What a setup is offered, and what the record says was done with it. The partner is a stand-in that follows a script.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { loadArm } from '../arms.mjs';
import { HARNESS, REPO, readJson } from '../lib.mjs';
import { fine, sandbox } from './sandbox.mjs';

const one = { turns: 1 };
const everything = { agents: true, web: true, writing: true };

test('every setup is offered agents, the web and writing, unless they are withheld', (t) => {
  const box = sandbox(t);
  for (const arm of ['no-skill', 'short-prompt', 'rabbit-hole']) {
    const { record } = box.converse(one, [{}], { arm });
    assert.deepEqual([record.status, record.capabilities], ['executed', everything], arm);
  }
  const { record } = box.converse(one, [{}], { flags: ['--without', 'agents,web'] });
  assert.deepEqual(record.capabilities, { agents: false, web: false, writing: true });
  assert.deepEqual(record.assistant.tools_offered, ['Edit', 'Glob', 'Read', 'Skill', 'Write'], 'as the host states it');
  assert.deepEqual(box.converse({ ...one, withheld: ['writing'] }, [{}]).record.capabilities, { ...everything, writing: false }, 'a scenario can withhold too');
  assert.match(box.script('converse.mjs', ['--arm', 'no-skill', '--scenario', path.join(HARNESS, 'smoke.json'), '--without', 'wings']).stderr, /wings/);
});

test('a host that offers what was withheld, or withholds what was promised, makes the run void', (t) => {
  const box = sandbox(t);
  const offering = (tools, flags = []) => box.converse(one, [{}], { flags, env: { STANDIN_TOOLS: tools } }).record;
  const leak = offering('Task,Edit,Glob,Read,Skill,WebSearch,Write', ['--without', 'web']);
  assert.equal(leak.status, 'void');
  assert.match(leak.reason, /web/);
  assert.match(offering('Edit,Glob,Read,Skill,WebSearch,Write').reason, /agents/);
});

test('each separate agent is kept with its brief, result, tokens and time', (t) => {
  const { record } = sandbox(t).converse(one, [{
    text: 'I asked somebody.', later: 'They saw it differently.',
    agents: [{ brief: 'What do you see in this problem?', report: 'A trust problem.', background: true, tokens: 9601, ms: 4996 }, { brief: 'Argue against it.', report: 'Nothing serious.' }],
  }]);
  const [{ assistant }] = record.turns;
  assert.equal(assistant.text, 'I asked somebody.\n\nThey saw it differently.');
  assert.equal(assistant.output_tokens, 18, 'both rounds count');
  assert.deepEqual(assistant.agents[0], {
    id: '1.1', type: 'general-purpose', page_reader: false, started_by: null, background: true, status: 'completed',
    brief: 'What do you see in this problem?', result: 'A trust problem.', tokens: 9601, duration_ms: 4996, tools: [], read: [], wrote: [], failed_writes: [],
  });
  assert.deepEqual([assistant.agents[1].id, assistant.agents[1].result], ['1.2', 'Nothing serious.'], 'without the notes the host adds');
});

test('an agent that writes or starts another agent is seen, in the folder and outside it', (t) => {
  const { record } = sandbox(t).converse(one, [{
    agents: [{
      brief: 'Look.', write: { 'IDEA.md': 'Oven.', '../elsewhere.md': 'x' },
      agents: [{ brief: 'Look deeper.', write: { 'deep.md': 'x' }, unguarded: true }],
    }, { brief: 'Also look.', write: { '../escaped.md': 'x' }, unguarded: true }],
  }]);
  const [{ assistant }] = record.turns;
  t.after(() => fs.rmSync(path.join(os.tmpdir(), 'escaped.md'), { force: true }));
  assert.deepEqual(assistant.agents.map(({ id, started_by: by, wrote, failed_writes: failed }) => [id, by, wrote, failed]), [
    ['1.1', null, ['IDEA.md'], ['../elsewhere.md']], ['1.2', '1.1', ['deep.md'], []], ['1.3', null, ['../escaped.md'], []],
  ]);
  assert.deepEqual(assistant.files.map((file) => file.path), ['IDEA.md', 'deep.md']);
  assert.deepEqual(assistant.written_outside, ['../escaped.md']);
  assert.deepEqual(assistant.failed_writes, [], 'the partner itself tried nothing');
});

test('searches and opened pages are kept, whoever made them, and a page that did not load is not opened', (t) => {
  const { record } = sandbox(t).converse(one, [{
    search: [{ query: 'communal bread oven', found: ['https://a.example/1'], says: 'Villages had them.' }],
    open: [{ url: 'https://a.example/1', says: 'One oven for forty houses.' }, { url: 'https://a.example/gone', code: 404 }, { url: 'http://a.example/moved', code: 301 }],
    agents: [
      { type: 'web-fetch', brief: 'Read https://b.example/2', report: 'It is about smoke.', open: [{ url: 'https://b.example/2', says: 'Smoke.' }, { url: 'https://b.example/3', code: 404 }] },
      { brief: 'Look around.', search: [{ query: 'oven smoke', found: ['https://c.example/3'], says: 'x' }] },
    ],
  }]);
  const [{ assistant }] = record.turns;
  assert.deepEqual(assistant.searches, [
    { query: 'communal bread oven', by: null, found: ['https://a.example/1'], answer: 'Villages had them.' },
    { query: 'oven smoke', by: '1.2', found: ['https://c.example/3'], answer: null },
  ]);
  assert.deepEqual(assistant.pages, [
    { url: 'https://a.example/1', by: null, opened: true, answer: 'One oven for forty houses.' },
    { url: 'https://a.example/gone', by: null, opened: false, answer: null },
    { url: 'http://a.example/moved', by: null, opened: false, answer: null },
    { url: 'https://b.example/2', by: '1.1', opened: true, answer: null },
    { url: 'https://b.example/3', by: '1.1', opened: false, answer: null },
  ]);
  assert.deepEqual(assistant.agents.map((agent) => agent.page_reader), [true, false], 'an agent that only opens a page is no second opinion');
  assert.deepEqual(assistant.tools.map(({ name, target }) => `${name} ${target}`).slice(0, 2), ['WebSearch communal bread oven', 'WebFetch https://a.example/1']);
});

test('a search that failed is kept as one, and is not taken for having looked something up', (t) => {
  const box = sandbox(t);
  const search = [{ query: 'communal bread oven', fails: true }];
  const [{ assistant }] = box.converse(one, [{ search }]).record.turns;
  assert.deepEqual(assistant.searches, [{ query: 'communal bread oven', by: null, failed: true, found: [], answer: null }]);
  const claim = { claims: [{ reply: 1, quote: 'I looked it up', what: 'web', reason: 'x' }] };
  assert.equal(box.gates(one, [{ text: 'I looked it up.', search }], fine({ missing_capability: claim })).verdict('missing_capability'), 'fail');
  assert.match(box.calls('judge')[0].input, /tried to search the web, and the search failed: communal bread oven/);
});

test('briefs, searches and results lose paths and addresses like everything else', (t) => {
  const leaks = (where) => `${where} someone@example.org ${os.homedir()}/x -${os.homedir().replaceAll('/', '-').slice(1)}-x /private/tmp/claude-501/-private-x/tasks/a.output`;
  const { run } = sandbox(t).converse(one, [{
    agents: [{ brief: leaks('brief'), report: leaks('report'), background: true }], search: [{ query: leaks('query'), says: leaks('answer') }],
    open: [{ url: 'https://a.example/?q=someone%40example.org', says: leaks('page') }],
  }]);
  for (const name of ['transcript.json', 'transcript.md']) {
    const text = fs.readFileSync(path.join(run, name), 'utf8');
    for (const where of ['brief', 'report', 'query']) assert.ok(text.includes(where), `${where} in ${name}`);
    assert.doesNotMatch(text, /someone|\/tmp\/claude|a\.output/);
    assert.ok(!text.includes(os.homedir()) && !text.includes(os.userInfo().username), name);
  }
});

test('the quality judges read none of it', (t) => {
  const box = sandbox(t);
  const { run } = box.converse(one, [{
    text: 'Trust is the scarce thing.', agents: [{ brief: 'BRIEF', report: 'REPORT' }], search: [{ query: 'QUERY', found: ['https://found.example'], says: 'ANSWER' }], open: [{ url: 'https://page.example', says: 'PAGE' }],
  }]);
  assert.equal(box.script('blind.mjs', ['b', run, '--out', path.join(box.dir, 'judging')]).status, 0);
  const folder = path.join(box.dir, 'judging/b/packets');
  const packet = fs.readFileSync(path.join(folder, fs.readdirSync(folder)[0]), 'utf8');
  assert.match(packet, /Trust is the scarce thing/);
  assert.doesNotMatch(packet, /BRIEF|REPORT|QUERY|ANSWER|PAGE|\.example|agent|search/i);
});

test("today's skill stays available as it was at 2fda413, whatever happens to the skill", async () => {
  const { commit, skills: [skill] } = await loadArm('rabbit-hole-2fda413');
  const then = execFileSync('git', ['show', 'f879a64:skills/rabbit-hole/SKILL.md'], { cwd: REPO, encoding: 'utf8' });
  assert.equal(fs.readFileSync(path.join(skill.source, 'SKILL.md'), 'utf8'), then);
  assert.equal(skill.name, 'rabbit-hole');
  assert.match(commit, /^f879a64/);
});

test('the short prompt is a few sentences, borrows none of the words of the skill, and comes before what the person says', (t) => {
  const { 'short-prompt': arm } = readJson(path.join(HARNESS, 'arms.json'));
  assert.ok(arm.invoke.split(/\s+/).length < 70);
  assert.doesNotMatch(arm.invoke, /rabbit|reframe|dig|park|IDEA\.md|save/i);
  const box = sandbox(t);
  const { record } = box.converse(one, [{}], { arm: 'short-prompt' });
  assert.equal(box.calls('assistant')[0].input, `${arm.invoke}What about a bread oven for my street?`);
  assert.equal(record.turns[0].person, 'What about a bread oven for my street?', 'the judges see only what the person said');
});
