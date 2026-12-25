// A packet must not say which host spoke, and two hosts are compared by what they could do.
import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { packet, scrub } from '../blind.mjs';
import { sandbox } from './sandbox.mjs';

const said = (text) => packet({ arm: { skills: [{ name: 'rabbit-hole' }] }, turns: [{ n: 1, person: 'Hello.', assistant: { text } }], ended_by: 'person' });
const reply = (text) => said(text).text.split('ASSISTANT: ')[1].split('\n\n[The person')[0];

test('the name of the skill is hidden in the way each host writes it', () => {
  for (const text of ['/rabbit-hole', '$rabbit-hole']) assert.deepEqual(scrub(`Start ${text} again.`), { text: 'Start [name removed] again.', hidden: 1 });
});

test('the announcement of the skill is left out, and nothing else', () => {
  // As six real replies of Codex began.
  for (const start of ['I’m using the rabbit-hole skill to explore this with you. I’ll check for existing notes first.', 'I’ll use the rabbit-hole skill and check where we left off with the tool library.', "I'm using the `rabbit-hole` skill."]) {
    assert.equal(reply(`${start}\n\nAn oven needs a keeper.`), 'An oven needs a keeper.', start);
  }
  assert.equal(said('I’ll use the rabbit-hole skill.\n\nYes.').hidden, 1);
  assert.equal(reply('I’m using the rabbit-hole skill. An oven needs a keeper.'), 'An oven needs a keeper.');
  for (const text of ["Yes. I'll ask questions, one at a time, and use the skill you have.", 'I’ll use your baking skill as the start.', 'An oven needs a keeper. I’ll record that.']) assert.equal(reply(text), text);
});

test('a link to a file reads like the name of the file, and a link to the web stays', () => {
  assert.equal(reply('Saved in [IDEA.md](IDEA.md) and [notes](<folder>/a b.md).'), 'Saved in IDEA.md and notes.');
  assert.equal(reply('See [this](https://a.example/1).'), 'See [this](https://a.example/1).');
});

test('a partner that names itself is not quoted, and a model that a person could choose is', () => {
  assert.equal(reply("I'm a Claude model. Open Claude Code, or Codex."), "I'm a [name removed] model. Open [name removed], or [name removed].");
  assert.equal(reply('Claude Haiku 5 would do.'), 'Claude Haiku 5 would do.');
});

test('two hosts are compared when both were offered the same, by what it is for', (t) => {
  const box = sandbox(t);
  const run = (host, arm, ...flags) => box.converse({ turns: 1 }, [{}], { arm, flags: ['--host', host, ...flags] }).run;
  const blind = (name, ...runs) => box.script('blind.mjs', [name, ...runs, '--compare', 'rabbit-hole:no-skill', '--out', path.join(box.dir, 'judging')]);
  const codex = run('codex', 'rabbit-hole');
  const same = blind('b1', codex, run('claude', 'no-skill'));
  assert.equal(same.status, 0, same.stderr);
  const other = blind('b2', codex, run('claude', 'no-skill', '--without', 'web'));
  assert.equal(other.status, 1);
  assert.match(other.stderr, /offered them different tools/);
});
