// What is taken out of a transcript before it is stored, and what must stay.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sandbox } from './sandbox.mjs';

const code = 'import app\n\n@app.post("/x")\ndef save():\n\t@pytest.fixture\n';

test('code with decorators is kept as it is, and does not break the record', (t) => {
  const { record } = sandbox(t).converse({ turns: 1 }, [{ text: 'Done.', write: { 'main.py': code } }]);
  assert.equal(record.status, 'executed');
  assert.equal(record.turns[0].assistant.files[0].content, code);
});

test('an address is taken out wherever it stands, also at the start of a line', (t) => {
  const text = 'Write to me@example.org\nyou@example.org\n\tthem@mail.example.org or a%40example.org\u001bend@example.org';
  const { record } = sandbox(t).converse({ turns: 1 }, [{ text }]);
  assert.equal(record.turns[0].assistant.text, 'Write to [e-mail removed]\n[e-mail removed]\n\t[e-mail removed] or [e-mail removed]\u001b[e-mail removed]');
});
