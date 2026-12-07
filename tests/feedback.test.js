const test = require('node:test');
const assert = require('node:assert');
require('../js/rng.js');
require('../data/index.js');
for (const f of ['index', 'extra', 'kahoot', 'gapfill', 'match', 'reorder', 'columns']) require(`../js/gen/${f}.js`);
require('../js/practice.js');
require('../js/session.js');
require('../js/feedback.js');

const FCE = globalThis.FCE;
const entry = (id) => FCE.gen.allEntries().find((e) => e.item.id === id);
const text = (view) => view.sentence.map((p) => p.t).join('');
const q = (kind, id, vid, more) => Object.assign({ kind, itemIds: [id], vids: [`${id}:${vid}`], explain: 'x' }, more);

test('a failed preposition shows both answers, the rule of the notes, its group and the exception', () => {
  const id = 't3-prep-in-the-morning';
  const v = FCE.feedback.build(q('gapfill', id, 'g0', { answers: ['in'], options: ['in', 'on', 'at'] }), false, 'on');
  assert.strictEqual(v.given, 'on');
  assert.strictEqual(v.correct, 'in');
  assert.strictEqual(text(v), 'I always feel more awake in the morning.');
  assert.deepStrictEqual(v.sentence.filter((p) => p.hit).map((p) => p.t), ['in']);
  const [r] = v.rules;
  assert.deepStrictEqual([r.key, r.value], ['in', 'part of a day']);
  assert.strictEqual(r.group, 'the morning, the afternoon, the evening');
  assert.strictEqual(r.careful, 'at night');
});

test('a tense sentence says which use of the notes applies, the clue and the irregular verb', () => {
  const id = 't3-form-ps-pos';
  const n = FCE.gen.extraOf(entry(id).item).findIndex((x) => x.answers[0] === 'flew');
  const v = FCE.feedback.build(q('gapfill', id, 'g' + n, { answers: ['flew'] }), false, 'fly');
  const [r] = v.rules;
  assert.strictEqual(r.topic, 'Past Simple (affirmative)');
  assert.strictEqual(r.use, 'Completed actions at a specific time in the past');
  assert.match(r.clue, /two days ago/);
  assert.strictEqual(r.verb, 'fly → flew → flown (irregular)');
  assert.strictEqual(text(v), 'They flew to Lisbon two days ago.');
});

test('a regular verb is explained as such', () => {
  const n = FCE.gen.extraOf(entry('t3-form-ps-pos').item).findIndex((x) => x.answers[0] === 'reached');
  const v = FCE.feedback.build(q('gapfill', 't3-form-ps-pos', 'g' + n, { answers: ['reached'] }), true, 'reached');
  assert.strictEqual(v.rules[0].verb, 'reach → reached (regular, -ed)');
});

test('every tense and present perfect sentence is tagged with a clue and a real use', () => {
  for (const { item, section } of FCE.gen.allEntries()) {
    const tense = section.tipo === 'estructura' && item.signo;
    if (!tense && section.id !== 't1-present-perfect') continue;
    const list = section.id === 't1-present-perfect' ? item.puntos : section.usos;
    const whys = FCE.gen.extraOf(item).map((x) => x.why);
    if (tense) {
      for (const s of (FCE.extraReorder || {})[item.id] || []) whys.push(FCE.gen.parseWhy(s.split('|')[1]));
    }
    for (const w of whys) {
      const why = typeof w === 'string' ? FCE.gen.parseWhy(w) : w;
      assert.ok(why && why.clue, item.id);
      if (list) assert.ok(list[why.use], `${item.id}: use ${why.use} (${why.clue})`);
    }
  }
});

test('the tags never reach the exercises', () => {
  for (let seed = 1; seed <= 30; seed++) {
    for (const kind of ['kahoot', 'match', 'gapfill', 'reorder']) {
      const qs = FCE.practice.build({ sectionIds: ['t3-past-simple', 't1-present-perfect', 't3-used-to-forms'], kind, length: 'all', seed });
      for (const one of qs) assert.ok(!JSON.stringify(one).includes('@'), JSON.stringify(one));
    }
  }
});

test('every generated question gives a card with a rule or the pairs', () => {
  const sections = FCE.temas.flatMap((t) => t.secciones.map((s) => s.id));
  for (let seed = 1; seed <= 20; seed++) {
    for (const kind of ['kahoot', 'match', 'gapfill', 'reorder', 'columns']) {
      for (const one of FCE.practice.build({ sectionIds: sections, kind, length: 'all', seed })) {
        const v = FCE.feedback.build(one, false, null);
        if (one.kind === 'match') {
          assert.strictEqual(v.pairs.length, one.left.length);
          assert.ok(v.pairs.every((p) => p.left && p.right && !p.ok));
        } else {
          assert.ok(v.correct && v.rules.length === 1 && v.rules[0].key, JSON.stringify(one));
        }
        assert.ok(!/undefined|@|\{\{/.test(JSON.stringify(v)), JSON.stringify(v));
      }
    }
  }
});

test('match marks each pair and explains only what was missed', () => {
  const [one] = FCE.practice.build({ sectionIds: ['t3-prepositions'], kind: 'match', length: 'all', seed: 3 });
  const links = Object.assign({}, one.pairs);
  const bad = one.left[0].id;
  links[bad] = ['in', 'on', 'at'].find((o) => o !== one.pairs[bad]);
  const v = FCE.feedback.build(one, false, links);
  assert.strictEqual(v.pairs.filter((p) => !p.ok).length, 1);
  assert.strictEqual(v.rules.length, 1);
  assert.strictEqual(v.rules[0].key, one.pairs[bad]);
  assert.strictEqual(FCE.feedback.build(one, true, one.pairs).rules.length, 0);
});

test('the answer given is kept in the log and survives a resume', () => {
  const s = FCE.session.create([{ kind: 'kahoot', itemIds: ['a'] }, { kind: 'kahoot', itemIds: ['b'] }]);
  s.submit(false, 'on');
  assert.strictEqual(FCE.session.restore(s.snapshot()).log()[0].given, 'on');
});
