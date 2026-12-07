const test = require('node:test');
const assert = require('node:assert');
require('../js/rng.js');
require('../data/index.js');
for (const f of ['index', 'extra', 'kahoot', 'gapfill', 'match', 'reorder', 'columns']) require(`../js/gen/${f}.js`);
require('../js/practice.js');
require('../js/store.js');
require('../js/saved.js');

const FCE = globalThis.FCE;
const entries = () => FCE.gen.allEntries();
const byId = (id) => entries().find((e) => e.item.id === id);
const sectionIds = (t) => FCE.temas.find((x) => x.id === t).secciones.map((s) => s.id);
const memory = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
};

test('units are in order: 0, 1, 2, 3', () => {
  assert.deepStrictEqual(FCE.temas.map((t) => t.titulo), ['0. Basics', '1. Family Affair', '2. Leisure and Pleasure', '3. Happy Holidays']);
});

test('the 102 irregular verbs give exactly one column exercise each, and nothing else', () => {
  const qs = FCE.practice.build({ sectionIds: sectionIds('t0'), kind: 'mixto', length: 'all', seed: 1 });
  assert.strictEqual(qs.length, 102);
  assert.ok(qs.every((q) => q.kind === 'columns'));
  assert.strictEqual(new Set(qs.map((q) => q.itemIds[0])).size, 102);
  assert.deepStrictEqual(FCE.practice.kindsFor(sectionIds('t0')), ['columns']);
  for (const q of qs) {
    assert.deepStrictEqual(q.forms.slice().sort(), q.solution.slice().sort(), q.explain);
    if (new Set(q.solution).size > 1) assert.notDeepStrictEqual(q.forms, q.solution, q.explain);
  }
});

test('verb spot values from the book page', () => {
  assert.deepStrictEqual([byId('t0-v-go').item.past, byId('t0-v-go').item.participle], ['went', 'been/gone']);
  assert.strictEqual(byId('t0-v-be').item.past, 'was/were');
  assert.strictEqual(byId('t0-v-swim').item.participle, 'swum');
  assert.strictEqual(byId('t0-v-read').item.base, 'read /riːd/');
});

test('a column exercise survives being saved and resumed', () => {
  const qs = FCE.practice.build({ sectionIds: sectionIds('t0'), kind: 'columns', length: 2, seed: 1 });
  assert.ok(FCE.saved.valid({ questions: qs, queue: qs.map((q) => ({ q })), pos: 0, originalCorrect: 0, wrong: [], log: [] }));
});

test('every extra sentence belongs to an existing item and parses', () => {
  for (const [id, lines] of Object.entries(FCE.extra)) {
    assert.ok(byId(id), 'unknown item ' + id);
    for (const line of lines) {
      const x = FCE.gen.parseExtra(line);
      assert.ok(x.text.includes('___') && !x.text.includes('{{') && !x.text.includes('}}'), line);
      assert.ok(!x.wrong.some((w) => x.answers.includes(w)), line);
    }
  }
});

test('every item outside the verbs has extra sentences', () => {
  const missing = entries().filter((e) => e.section.tipo !== 'verbos' && !(FCE.extra[e.item.id] || []).length);
  assert.deepStrictEqual(missing.map((e) => e.item.id), []);
});

test('vocabulary sentences use the expression of their own item', () => {
  for (const { item, section } of entries()) {
    const field = section.id === 't3-used-to' ? null : section.tipo === 'pares' ? 'termino' : section.tipo === 'antonimos' ? 'negativo' : null;
    if (!field) continue;
    for (const x of FCE.gen.extraOf(item)) assert.strictEqual(x.answers[0].toLowerCase(), item[field].toLowerCase(), item.id);
  }
});

test('every multiple choice question that can be generated has its answer and distinct options', () => {
  const seen = {};
  const used = (vid) => seen[vid] | 0;
  const all = entries();
  for (let round = 0; round < 12; round++) {
    const qs = FCE.gen.kahoot(all, all, FCE.rng.make(round + 1), used);
    for (const q of qs) {
      assert.ok(q.answer >= 0 && q.answer < q.options.length, q.prompt);
      assert.ok(q.options.length >= 2, q.prompt);
      assert.strictEqual(new Set(q.options).size, q.options.length, q.prompt);
      assert.ok(q.options.every((o) => typeof o === 'string' && o), q.prompt);
      q.vids.forEach((v) => { seen[v] = used(v) + 1; });
    }
  }
});

test('rotation: an item goes through all its questions before repeating one', () => {
  const e = byId('t1-adj-bossy');
  const total = 2 + FCE.extra['t1-adj-bossy'].length; // two ways from the notes + the extra sentences
  const seen = {};
  const prompts = new Set();
  for (let i = 0; i < total; i++) {
    const [q] = FCE.gen.kahoot([e], entries(), FCE.rng.make(7), (v) => seen[v] | 0);
    prompts.add(q.prompt);
    seen[q.vids[0]] = 1;
  }
  assert.strictEqual(prompts.size, total);
});

test('the number of questions per item does not grow with the extra sentences', () => {
  const kinds = { 't1-adjetivos': 20, 't2-comparativos': 8 * 2 };
  for (const [id, n] of Object.entries(kinds)) {
    assert.strictEqual(FCE.practice.build({ sectionIds: [id], kind: 'gapfill', length: 'all', seed: 1 }).length, n, id);
  }
});

test('unit 3 has one section per tense, and the uses are theory only', () => {
  require('../js/theory.js');
  const t3 = FCE.temas.find((t) => t.id === 't3');
  assert.deepStrictEqual(t3.secciones.map((s) => s.titulo), ['Past Simple', 'Past Continuous', 'Used to', 'Used to / get used to / be used to', 'Prepositions of time: in, on, at', 'Past Perfect Simple', 'Past Perfect Continuous']);
  assert.ok(FCE.theory.render(t3.secciones[0]).includes('What happened: something finished in the past'));
  const uses = t3.secciones.flatMap((s) => (s.usos || []).map((u) => u.uso));
  assert.strictEqual(uses.length, 11);
  assert.ok(FCE.theory.render(t3.secciones[1]).includes('Special cases'));
  for (let seed = 1; seed <= 10; seed++) {
    for (const kind of ['kahoot', 'match', 'gapfill', 'reorder']) {
      const text = JSON.stringify(FCE.practice.build({ sectionIds: sectionIds('t3'), kind, length: 'all', seed }));
      for (const uso of uses) assert.ok(!text.includes(uso), uso);
    }
  }
});

test('unit 3 offers multiple choice, match, gap-fill and structure (reorder was only for tenses)', () => {
  assert.deepStrictEqual(FCE.practice.kindsFor(sectionIds('t3')), ['kahoot', 'match', 'gapfill', 'forms']);
});

test('prepositions offer in, on and at', () => {
  const qs = FCE.practice.build({ sectionIds: ['t3-prepositions'], kind: 'gapfill', length: 'all', seed: 2 });
  assert.strictEqual(qs.length, 38);
  for (const q of qs) assert.deepStrictEqual(q.options, ['in', 'on', 'at']);
});

test('typed answers accept long forms and curly apostrophes', () => {
  const q = { answers: ["didn't visit", 'did not visit'] };
  assert.ok(FCE.gen.matches(q, 'didn’t visit'));
  const built = FCE.gen.gapfill([byId('t3-form-ps-neg')], entries(), FCE.rng.make(1));
  assert.ok(FCE.gen.matches(built.find((x) => x.text.startsWith('I ___ (not / sleep)')), 'did not sleep'));
});

test('the store counts what has been shown and forgets it on reset', () => {
  const st = memory();
  const store = FCE.store.create(st);
  store.markUsed(['a:e0', 'a:e0', 'b:n1']);
  assert.strictEqual(store.used('a:e0'), 2);
  assert.strictEqual(FCE.store.create(st).used('b:n1'), 1);
  store.reset();
  assert.strictEqual(store.used('a:e0'), 0);
});

test('no item runs short: several different questions for every item and exercise type', () => {
  const distinct = (item, kind) => {
    const seen = new Set();
    for (let seed = 1; seed <= 250; seed++) {
      for (const q of FCE.practice.build({ itemIds: [item.id], kind, length: 'all', seed })) {
        if (!q.formulaOnly) seen.add(q.prompt || q.text || q.solution.join(' '));
      }
    }
    return seen.size;
  };
  for (const { item, section } of entries()) {
    if (section.tipo === 'verbos' || section.soloHuecos) continue; // tenses: tests/tenses.test.js
    assert.ok(distinct(item, 'kahoot') >= 5, item.id + ' kahoot ' + distinct(item, 'kahoot'));
    assert.ok(distinct(item, 'gapfill') >= 4, item.id + ' gapfill ' + distinct(item, 'gapfill'));
    if (section.tipo === 'estructura' || section.id === 't2-ed-ing') assert.ok(distinct(item, 'reorder') >= 3, item.id + ' reorder ' + distinct(item, 'reorder'));
  }
});

test('extra reorder sentences belong to existing items', () => {
  for (const [id, list] of Object.entries(FCE.extraReorder)) {
    assert.ok(byId(id), id);
    for (const s of list) assert.ok(/^[A-Z].*[.?]$/.test(s.split('|')[0]), s);
  }
});
