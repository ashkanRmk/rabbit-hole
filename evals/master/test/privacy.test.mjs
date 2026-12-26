// What is forgotten, what is still there, what never reaches a page, and what is not written at all.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { at, box, day, did } from './box.mjs';

// Everything about a folder that a write would change, hidden files and folders included.
const state = (dir) => fs.readdirSync(dir, { recursive: true }).sort().map((name) => {
  const one = fs.statSync(path.join(dir, name));
  return [name, one.mtimeMs, one.isFile() ? fs.readFileSync(path.join(dir, name)).toString('base64') : null];
});

test('13. forgetting a fact takes it out of use, and says where it still stands', (t) => {
  const b = box(t);
  b.start({ facts: { work: 'the print shop of Mr Rahimi', time: 'evenings' } });
  const { out } = b.save(1, { facts: { work: null } });
  assert.deepEqual(b.open().out.facts, { time: 'evenings' });
  assert.ok(!b.read('.master/state.json').includes('Rahimi'));
  assert.ok(b.lines().join('').includes('Rahimi'), 'the record still has it');
  assert.match(JSON.stringify(out), /events\.jsonl/, 'and whoever forgot it is told so');
  assert.equal(b.save(2, { facts: { time: 'mornings' } }).out.forgotten, undefined);
});

test('13. looking without a trace: nothing is written, made or touched, in a notebook that is there and where there is none', (t) => {
  const b = box(t);
  b.start({ now: { task: 'x', done_when: 'y' } }, day('2026-01-01'));
  b.save(1, did('loops', 'helped', { ask: 'Write a loop' }), day('2026-01-01'));
  b.write('Overview.md', b.read('Overview.md').replace('**', 'mine **'));
  for (const name of ['lock', 'seen.json']) fs.rmSync(b.file(`.master/${name}`));
  const before = state(b.dir);
  const { status, out } = b.run(['open', '--no-save'], undefined, day('2026-03-01'));
  assert.equal(status, 0);
  assert.deepEqual([out.title, out.review_waiting], ['Learn loops', 1]);
  b.skill('loops', day('2026-03-01'));
  assert.deepEqual(state(b.dir), before);
  for (const [command, data] of [['start', { title: 'x' }], ['save', did('loops', 'alone')]]) assert.equal(b.run([command, '--rev', '2', '--no-save'], data).status, 1, command);
  assert.deepEqual(state(b.dir), before);

  const empty = box(t);
  empty.write('mine.txt', 'x');
  const untouched = state(empty.dir);
  assert.deepEqual(empty.run(['open', '--no-save']).out, { notebooks: [] });
  assert.deepEqual(empty.open().out, { notebooks: [] });
  assert.deepEqual(state(empty.dir), untouched);
});

function sensitive(t) {
  const b = box(t, 'talks');
  b.start({ title: 'Hard talks', goal: { text: 'Tell Marc what has to change', done_when: 'Marc can say it back' }, facts: { case: 'Marc is late with reports for Contoso', time: 'evenings' }, now: { task: 'Say the first sentence to Marc', done_when: 'it holds one fact', link: 'Practice/first.md', private: 'Marc has access to this folder' } }, day('2026-01-01'));
  b.write('Practice/first.md', '# First sentence\n\n[Home](../Overview.md)\n\nWhat do you say to MARC?\n');
  b.write('Practice/Marc.md', '# Him\n\n[Home](../Overview.md)\n');
  b.write('Projects/plan.txt', 'Ask Contoso first.\n');
  fs.writeFileSync(b.file('Projects/photo.png'), Buffer.from([0x89, 0x50, 0xff, 0x00, 0x4d]));
  b.write('.git/objects/x', 'Marc');
  b.save(1, { ...did('opening', 'alone', { did: 'You told Marc one fact' }), facts: { case: null } }, day('2026-01-02'));
  b.save(2, { ...did('opening', 'helped', { did: 'again, with a hint', help: ['a fact'] }), retract: [{ evidence: b.skill('opening').evidence[0].id, why: 'I had said it first' }] }, day('2026-01-05'));
  b.save(3, { ...did('opening', 'later', { did: 'You opened the talk' }), finished: { outcome: 'achieved', text: 'Marc knows.', proof: ['.1'] } }, day('2026-01-09'));
  return b;
}

test('13. removing for real is a copy without the words: checked, and with a list of what still holds them', (t) => {
  const b = sensitive(t);
  const before = state(b.dir);
  const to = path.join(path.dirname(b.dir), 'talks clean');
  const { status, out } = b.run(['copy', '--to', to], ['marc', 'Contoso'], day('2026-01-10'));
  assert.equal(status, 0, out.error);
  assert.deepEqual(state(b.dir), before, 'the original is as it was');
  const copy = at(to);
  for (const name of copy.list()) assert.doesNotMatch(`${name}\n${copy.read(name)}`, /marc|contoso/i, name);
  assert.deepEqual([out.words_found_in_the_copy, out.saved], [[], undefined]);
  // It is still a notebook: the same history, the same judgements, and proof that is found under its new name.
  const opened = copy.open(day('2026-01-10')).out;
  assert.deepEqual([opened.rev, opened.problems, opened.fix], [4, undefined, undefined]);
  assert.equal(opened.finished.outcome, 'achieved');
  assert.deepEqual(copy.skill('opening').evidence.map((one) => [one.kind, Boolean(one.retracted), one.on]), [['alone', true, '2026-01-02'], ['helped', false, '2026-01-05'], ['later', false, '2026-01-09']]);
  assert.equal(copy.save(4, did('opening', 'helped'), day('2026-01-10')).status, 0);
  // And what is left to do is named.
  const still = JSON.stringify(out.original_still_holds_them);
  for (const name of ['events.jsonl', 'Practice/first.md', 'Practice/Marc.md', 'Projects/plan.txt', '.git']) assert.ok(still.includes(name), name);
  const left = JSON.stringify(out.not_copied);
  for (const name of ['Practice/Marc.md', 'photo.png', '.git']) assert.ok(left.includes(name), name);
  assert.match(out.not_reached, /sync|backup/i);
});

test('13. the copy finds a Persian name however it was typed, and does not overwrite anything', (t) => {
  const b = box(t);
  b.start({ lang: 'fa', facts: { a: 'علي کریمی', b: 'علی\u200cکريمي', c: 'علی كریمی' } });
  const to = path.join(path.dirname(b.dir), 'clean');
  assert.equal(b.run(['copy', '--to', to], ['علی کریمی']).status, 0);
  assert.doesNotMatch(at(to).lines().join(''), /عل[يی]/);
  for (const [where, words, why] of [[to, ['x y'], /empty|new folder/], [path.join(b.dir, 'inside'), ['x y'], /inside/], [`${to}2`, [], /words/], [`${to}2`, ['a'], /words/], [`${to}2`, 'marc', /words/]]) {
    const { status, out } = b.run(['copy', '--to', where], words);
    assert.equal(status, 1, String(why));
    assert.match(out.error, why);
  }
  assert.ok(!fs.existsSync(`${to}2`));
});

test('what is meant for the next mentor reaches the next mentor and no page', (t) => {
  const b = box(t);
  const secret = { private: 'SECRET the bound is one short', tried: 'SECRET overlapping circles', worked: 'SECRET three rows by hand', retest: 'SECRET ask about products', think: 'SECRET sees two steps as one', because: 'SECRET said so twice', next: 'SECRET let them cross rows out' };
  b.start({ now: { task: 'x', done_when: 'y', private: secret.private } }, day('2026-01-01'));
  b.save(1, { ...did('joins', 'alone', { ok: false }), mistakes: [{ id: 'm', skill: 'joins', believed: 'a', really: 'b', tried: [secret.tried], worked: secret.worked, retest: secret.retest }], hunches: { joins: { think: secret.think, because: secret.because, next: secret.next } } }, day('2026-01-01'));
  const seen = JSON.stringify(b.open(day('2026-01-02')).out);
  for (const text of Object.values(secret)) assert.ok(seen.includes(text), text);
  for (const name of b.list().filter((one) => one.endsWith('.md'))) assert.ok(!b.read(name).includes('SECRET'), name);
  b.write('Practice/x.md', `# X\n\n[Home](../Overview.md)\n\nHint: ${secret.private}\n`);
  assert.match(b.open(day('2026-01-02')).out.fix.join(), /Practice\/x\.md.*private/, 'and a page that gives it away is named');
});

test('what did not help is remembered beside what did, and a guess goes when it is no longer held', (t) => {
  const b = box(t);
  b.start({}, day('2026-01-01'));
  b.save(1, { ...did('joins', 'alone', { ok: false }), mistakes: [{ id: 'm', skill: 'joins', believed: 'a', really: 'b', tried: ['circles'] }], hunches: { pace: { think: 'reads past the question' } } }, day('2026-01-01'));
  b.save(2, { mistakes: [{ id: 'm', state: 'back', tried: ['the rule in words', 'circles'] }] }, day('2026-01-05'));
  b.save(3, { mistakes: [{ id: 'm', worked: 'three rows by hand' }], hunches: { pace: null } }, day('2026-01-06'));
  const { mistakes: { m }, hunches } = b.open(day('2026-01-10')).out;
  assert.deepEqual([m.tried, m.worked, m.state, m.skill], [['circles', 'the rule in words'], 'three rows by hand', 'back', 'joins']);
  assert.equal(hunches, undefined);
  const many = Object.fromEntries(Array.from({ length: 7 }, (_, i) => [`h${i}`, { think: 'x' }]));
  assert.match(b.save(4, { hunches: many }).out.error, /hunches/, 'a few guesses, and no file on a person');
});

// Two years of somebody's evenings, in Persian: three goals, many skills, mistakes that come back, and a pile of reviews.
function years(b, steps) {
  const word = (i) => ['حلقه‌ها', 'شرط‌ها', 'تابع‌ها', 'فایل‌ها', 'لیست‌ها', 'خطاها', 'تست‌ها', 'کلاس‌ها'][i % 8];
  const lines = [];
  for (let i = 1; i < steps; i++) {
    const when = new Date(Date.UTC(2025, 0, 1, 17) + i * 32 * 3600e3).toISOString().replace('.000Z', '+00:00');
    const skill = `skill-${i % 60}`;
    const kind = ['seen', 'repeated', 'helped', 'alone', 'alone', 'elsewhere'][i % 6];
    lines.push(JSON.stringify({ v: i < steps / 2 ? 1 : 2, id: `y${i}`, at: when, data: {
      ...(i % 170 === 0 && { goal: { text: `هدف شماره‌ی ${i / 170}: یه برنامه‌ی کوچیک برای حساب‌های مغازه بنویسم`, done_when: 'خودم از صفر بنویسمش و جواب درست بده' } }),
      evidence: [{ skill, title: `${word(i)} (${i % 60})`, kind, ok: i % 11 !== 0, did: `یه برنامه‌ی تازه با ${word(i)} نوشتی و جوابش رو با ماشین‌حساب چک کردی`, task: `t${i}`, ask: `بدون نگاه کردن یه نمونه‌ی کوچیک از ${word(i)} بنویس`, important: i % 7 === 0, ...(kind === 'helped' && { help: ['کدوم خط تکرار می‌شه؟'] }) }],
      ...(i % 9 === 0 && { mistakes: [{ id: `m${i % 30}`, skill, believed: 'فکر می‌کردی حلقه یه بار بیشتر می‌چرخه و آخرین عدد هم حساب می‌شه', really: 'آخرین عدد توی range نیست', state: i % 18 ? 'open' : 'back', tried: ['توضیح با محور اعداد', 'مثال با پله‌ها'], worked: 'نوشتن هر دور روی کاغذ' }] }),
      ...(i % 13 === 0 && { decisions: [`از این به بعد هر جلسه با یه تمرین کوچیک شروع می‌کنیم، چون شروع سخت بود (${i})`] }),
      now: { task: `برنامه‌ی جمع فروش روز ${i} رو درست کن`, done_when: 'جمعش با دفتر یکی باشه', left_off: 'خط سوم خطا می‌ده', help: ['به خط سوم نگاه کن', 'اسم متغیر رو چک کن'], private: 'اسم متغیر با حرف بزرگ نوشته شده' },
    } }));
  }
  fs.appendFileSync(b.file('.master/events.jsonl'), `${lines.join('\n')}\n`);
}

test('after 500 steps in Persian the next mentor gets what matters, small enough to read each time', (t) => {
  const b = box(t);
  b.start({ lang: 'fa', title: 'برنامه‌نویسی', goal: { text: 'برنامه‌نویسی یاد بگیرم' }, facts: { وقت: 'شب‌ها نیم ساعت', وسیله: 'یه لپ‌تاپ ویندوزی که نمی‌شه چیزی روش نصب کرد' } }, day('2025-01-01'));
  years(b, 500);
  const { out } = b.open(day('2026-12-26'));
  assert.deepEqual([out.rev, out.problems], [500, undefined]);
  const size = JSON.stringify(out).length;
  assert.ok(size < 9000, `${size} characters`);
  assert.ok(b.read('Overview.md').length < 1700, `${b.read('Overview.md').length} on the first page`);
  assert.ok(out.now.help.length === 2 && out.now.private && out.review_first.length <= 3 && out.gaps.length);
  assert.ok(Object.values(out.mistakes).every((one) => one.tried && one.worked));
  assert.ok(out.review_first[0].ask);
});
