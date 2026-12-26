import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { REPO, loadScenario } from '../../harness/lib.mjs';

const HERE = path.join(import.meta.dirname, '..');
const files = (folder) => fs.readdirSync(path.join(HERE, folder)).filter((name) => name.endsWith('.json')).map((name) => path.join(HERE, folder, name));

for (const [folder, count] of [['dev', 6], ['scenarios', 10], ['checks', 6]]) {
  test(`${folder}: every scenario can be run`, () => {
    const found = files(folder);
    assert.equal(found.length, count);
    for (const file of found) assert.equal(loadScenario(file).id, path.basename(file, '.json'));
  });
}

test('the test sheet names the text that lies in skills/explore', async () => {
  const { createHash } = await import('node:crypto');
  const hash = createHash('sha256').update(fs.readFileSync(path.join(REPO, 'skills/explore/SKILL.md'))).digest('hex');
  assert.match(fs.readFileSync(path.join(HERE, 'try-it.md'), 'utf8'), new RegExp(`begins with \`${hash.slice(0, 12)}\``));
});
