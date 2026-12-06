const test = require('node:test');
const assert = require('node:assert');
require('../data/index.js');
require('../js/theory.js');
const FCE = globalThis.FCE;

test('render output contains data-item-id for every item of every section', () => {
  for (const tema of FCE.temas) {
    for (const s of tema.secciones) {
      const html = FCE.theory.render(s);
      assert.ok(html.includes(`data-section-id="${s.id}"`), s.id);
      for (const it of s.items) assert.ok(html.includes(`data-item-id="${it.id}"`), it.id);
    }
  }
});

test('render escapes < and & in text', () => {
  const s = { id: 'x', titulo: 'A & B <i>', grupo: 'vocabulario', tipo: 'pares', items: [{ id: 'x1', termino: '<b>', definicion: 'a & b', fuente: 1 }] };
  const html = FCE.theory.render(s);
  assert.ok(!html.includes('<b>'));
  assert.ok(html.includes('&lt;b&gt;') && html.includes('a &amp; b') && html.includes('A &amp; B &lt;i&gt;'));
  assert.strictEqual(FCE.theory.escape(`"'<&>`), '&quot;&#39;&lt;&amp;&gt;');
});

const text = (html) => html.replace(/<[^>]+>/g, '');

test('structures are drawn as one block per piece, under what they are for', () => {
  const s = FCE.temas[2].secciones.find((x) => x.id === 't2-expressions');
  const html = FCE.theory.render(s);
  assert.ok(html.includes('<span class="t-block">by far</span><span class="t-plus">+</span><span class="t-block">superlative</span>'));
  assert.strictEqual(html.split('<h4>To express large differences</h4>').length, 2, 'purpose written once');
});

test('the forms of a tense carry an affirmative, negative or question sign', () => {
  const t3 = FCE.temas.find((t) => t.id === 't3');
  const html = FCE.theory.render(t3.secciones.find((x) => x.id === 't3-past-perfect'));
  for (const cls of ['t-form t-pos', 't-form t-neg', 't-form t-q']) assert.ok(html.includes(cls), cls);
  for (const label of ['Affirmative', 'Negative', 'Question']) assert.ok(html.includes(label), label);
});

test('tabla is an HTML table grouped by nota', () => {
  const s = FCE.temas[2].secciones.find((x) => x.id === 't2-comparativos');
  const html = FCE.theory.render(s);
  assert.ok(html.includes('<table'));
  for (const nota of ['one syllable', 'ending single consonant', 'two syllables', 'three or more syllables']) assert.ok(html.includes(nota), nota);
});

test('regla renders formula and every punto', () => {
  const s = FCE.temas[1].secciones.find((x) => x.id === 't1-present-perfect');
  const html = FCE.theory.render(s);
  assert.ok(text(html).includes('subject+have/has+been+verb-ing'));
  assert.ok(html.includes('An action which is still in progress.'));
});

test('revisar does not change the visible theory text', () => {
  const s = FCE.temas[1].secciones.find((x) => x.id === 't1-phrasal');
  assert.ok(!FCE.theory.render(s).includes('Confirmar'));
});

test('comparatives section carries the "comparison vocabulary" definitions and the 3+ syllables rule', () => {
  const s = FCE.temas[2].secciones.find((x) => x.id === 't2-comparativos');
  const html = FCE.theory.render(s);
  assert.ok(/compare two things/i.test(html));
  assert.ok(/compare one thing to a group/i.test(html));
  assert.ok(html.includes('more + adjective') && html.includes('most + adjective'));
});
