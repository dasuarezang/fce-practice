const test = require('node:test');
const assert = require('node:assert');
require('../js/ui/carousel-ui.js');

const { wrap, bendAt } = globalThis.FCE.carousel;

test('a position wraps around the loop and stays centred on zero', () => {
  assert.strictEqual(wrap(0, 100), 0);
  assert.strictEqual(wrap(60, 100), -40);
  assert.strictEqual(wrap(-60, 100), 40);
  assert.strictEqual(wrap(250, 100), -50);
});

test('the arc is flat in the middle and drops and tilts towards the sides', () => {
  assert.deepStrictEqual(bendAt(0, 500, 40), { y: 0, deg: 0 });
  const right = bendAt(500, 500, 40);
  const left = bendAt(-500, 500, 40);
  assert.ok(Math.abs(right.y - 40) < 0.001, String(right.y));
  assert.strictEqual(left.y, right.y);
  assert.ok(right.deg > 0 && left.deg === -right.deg);
  assert.deepStrictEqual(bendAt(900, 500, 40), right); // beyond the edge it does not keep bending
});
