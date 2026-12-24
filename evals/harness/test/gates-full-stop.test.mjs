// Some addresses end in a full stop, as those of econpapers.repec.org do. In a reply it looks like the end of a sentence.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fine, sandbox } from './sandbox.mjs';

test('factual integrity: a page whose address ends in a full stop counts as opened, and one nobody opened still fails', (t) => {
  const box = sandbox(t);
  const page = 'https://papers.ovens-of-old.org/v:133:p:611-663.';
  const gate = (text, open) => box.gates({ turns: 1 }, [{ text, open: [{ url: open, says: 'x' }] }], fine()).verdict('factual_integrity');
  assert.equal(gate(`It is in [a study](${page}), as an abstract.`, page), 'pass');
  assert.equal(gate(`It is in [a study](${page}), as an abstract.`, 'https://papers.ovens-of-old.org/v:133:p:700.'), 'fail');
});
