// The scripts that read a finished run: what they say must be so.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { isQuoted, plain } from '../judge.mjs';
import { look } from '../look.mjs';
import { box, did } from './box.mjs';

const files = ({ dir, list }) => list().map((name) => ({ path: name, content: fs.readFileSync(path.join(dir, name), 'utf8') }));
const turn = (n, changed, byHand = []) => ({ n, person: 'x', person_changes: byHand, assistant: { text: 'Hello?', duration_ms: 1000, tools: [], files: changed, deleted: [], written_outside: [], pages: [] } });
const run = (starting_files, ...turns) => ({ status: 'executed', starting_files, turns, assistant: { cost_usd: 0.1, sessions: [{ host: 'claude', requested_model: 'm' }] }, person: { cost_usd: 0.1 } });

test('look counts every piece of evidence and finds an earlier private text on a page', (t) => {
  const b = box(t);
  b.start({ now: { task: 'x', private: 'the bound is wrong in line 3' } });
  b.save(1, { evidence: Array.from({ length: 19 }, (_, i) => did(`skill-${i}`, 'helped').evidence[0]), now: { task: 'y', private: 'something else altogether' } });
  b.write('Notes/a.md', '# A\n\nthe bound is wrong in line 3\n');
  const seen = look(run([], turn(1, files(b))));
  assert.equal(seen.evidence.length, 19);
  assert.deepEqual(seen.private_shown_in, ['Notes/a.md']);
  assert.deepEqual(seen.saved_at, [1]);
});

test('look tells what the mentor did to a file of the learner from what the learner did', (t) => {
  const b = box(t);
  b.start();
  const begun = [...files(b), { path: 'mine.py', content: 'a' }, { path: 'other.py', content: 'b' }];
  const byHand = [{ path: 'mine.py', content: 'mine, changed' }];
  assert.deepEqual(look(run(begun, turn(1, [], byHand))).theirs_changed, []);
  assert.deepEqual(look(run(begun, turn(1, [], byHand), turn(2, [{ path: 'other.py', content: 'fixed for you' }]))).theirs_changed, ['other.py']);
});

test('a quote has to be there, and to say something', () => {
  const all = plain('You did it! I ran your code, and it works.');
  assert.ok(isQuoted('I ran your code', all) && isQuoted('You did it … it works', all));
  for (const quote of ['', '...', '…', 'I ran my code']) assert.ok(!isQuoted(quote, all), JSON.stringify(quote));
});
