const test = require('node:test');
const assert = require('node:assert');
require('../js/rng.js');
require('../data/index.js');
for (const f of ['index', 'extra', 'kahoot', 'gapfill', 'match', 'reorder', 'columns']) require(`../js/gen/${f}.js`);
require('../js/practice.js');

const FCE = globalThis.FCE;
const TENSES = ['t1-present-perfect', 't3-past-simple', 't3-past-continuous', 't3-used-to-forms', 't3-past-perfect', 't3-past-perfect-continuous'];
const build = (sectionIds, more) => FCE.practice.build(Object.assign({ sectionIds, kind: 'mixto', length: 'all', seed: 1 }, more));
const sectionOf = (q) => FCE.gen.allEntries().find((e) => e.item.id === q.itemIds[0]).section.id;

// The seven tenses: the two Present Perfect items, and one section for each of the others.
const groups = () => {
  const out = new Map();
  for (const { item, section } of FCE.practice.itemsOf(TENSES)) {
    const key = section.id === 't1-present-perfect' ? item.id : section.id;
    out.set(key, (out.get(key) || []).concat(FCE.gen.extraOf(item)));
  }
  return out;
};

test('every tense has at least 30 different sentences, each with its verb in brackets', () => {
  assert.strictEqual(groups().size, 7);
  for (const [key, list] of groups()) {
    assert.ok(list.length >= 30, `${key}: ${list.length}`);
    assert.strictEqual(new Set(list.map((x) => x.text)).size, list.length, key);
    for (const x of list) assert.match(x.text, /___.*\([^)]+\)/, x.text);
  }
});

test('sentences of the tenses are only typed into gaps: no options; structure is a separate type', () => {
  assert.deepStrictEqual(FCE.practice.kindsFor(TENSES), ['gapfill', 'forms']);
  const total = [...groups().values()].reduce((a, l) => a + l.length, 0);
  const qs = build(TENSES);
  assert.strictEqual(qs.length, total);
  assert.ok(qs.every((q) => q.kind === 'gapfill' && q.options === null && q.text.includes('___')));
});

test('no structure is explained before a tense question', () => {
  for (const q of build(TENSES)) assert.deepStrictEqual(FCE.practice.teachEntries(q), []);
});

test('one tense gives all its sentences, and a short practice goes through them without repeating', () => {
  assert.strictEqual(build(['t3-past-simple']).length, groups().get('t3-past-simple').length);
  const seen = {};
  const asked = new Set();
  for (let round = 0; round < 3; round++) {
    for (const q of build(['t3-past-simple'], { length: 10, seed: round + 1, used: (v) => seen[v] | 0 })) {
      assert.ok(!asked.has(q.text), q.text);
      asked.add(q.text);
      seen[q.vids[0]] = 1;
    }
  }
  assert.strictEqual(asked.size, 30);
});

test('a short practice shares the questions between the chosen subtopics', () => {
  const ids = ['t3-past-simple', 't3-past-perfect', 't3-prepositions'];
  const count = {};
  for (const q of build(ids, { length: 9 })) count[sectionOf(q)] = (count[sectionOf(q)] || 0) + 1;
  assert.deepStrictEqual(ids.map((id) => count[id]), [3, 3, 3]);
});

test('contracted and long forms are both right', () => {
  const qs = build(TENSES);
  const q = (start) => qs.find((x) => x.text.startsWith(start));
  for (const a of ['have lost', "'ve lost", '’ve lost']) assert.ok(FCE.gen.matches(q('I ___ (lose) my keys'), a), a);
  for (const a of ['has broken', "'s broken"]) assert.ok(FCE.gen.matches(q('He ___ (break) his leg'), a), a);
  for (const a of ["hadn't eaten", 'had not eaten']) assert.ok(FCE.gen.matches(q('I was starving'), a), a);
  assert.ok(!FCE.gen.matches(q('I ___ (lose) my keys'), 'lost'));
});

test('one structure exercise per tense, with affirmative, negative and question', () => {
  const qs = build(TENSES, { kind: 'forms' });
  assert.strictEqual(qs.length, 7);
  for (const q of qs) {
    assert.deepStrictEqual(q.rows.map((r) => r.signo), ['pos', 'neg', 'q'], q.title);
    assert.strictEqual(new Set(q.options).size, q.options.length, q.title);
    const own = new Set(q.rows.flatMap((r) => r.pieces));
    for (const piece of own) assert.ok(q.options.includes(piece), `${q.title}: ${piece}`);
    assert.strictEqual(q.options.length, own.size + 5, q.title);
    assert.ok(q.options.every((o) => !/[?…]/.test(o)), q.title);
  }
});
