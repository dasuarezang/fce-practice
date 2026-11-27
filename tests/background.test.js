const test = require('node:test');
const assert = require('node:assert');
require('../js/ui/dom.js');
require('../js/store.js');
require('../js/app.js');

const { backgroundSize } = globalThis.FCE.app;
const phone = { touch: true, portrait: true, screenW: 390, screenH: 844, winW: 390, winH: 760 };

test('on a touch screen the background does not depend on the window, so pinch zoom cannot move it', () => {
  const still = backgroundSize(phone);
  assert.deepStrictEqual(still, { w: 390, h: 844 });
  // What an iPhone reports while zooming in, bouncing past the minimum zoom, and zoomed sideways.
  for (const [winW, winH] of [[195, 380], [430, 838], [410, 400]]) {
    assert.deepStrictEqual(backgroundSize({ ...phone, winW, winH }), still, `${winW}x${winH}`);
  }
});

test('turning the phone does change it, whatever way round the screen reports itself', () => {
  assert.deepStrictEqual(backgroundSize({ ...phone, portrait: false }), { w: 844, h: 390 });
  assert.deepStrictEqual(backgroundSize({ ...phone, portrait: false, screenW: 844, screenH: 390 }), { w: 844, h: 390 });
});

test('with a mouse it still covers a window bigger than the screen (browser zoomed out)', () => {
  assert.deepStrictEqual(backgroundSize({ touch: false, portrait: false, screenW: 1920, screenH: 1080, winW: 2560, winH: 1300 }), { w: 2560, h: 1300 });
  assert.deepStrictEqual(backgroundSize({ touch: false, portrait: false, screenW: 1920, screenH: 1080, winW: 800, winH: 600 }), { w: 1920, h: 1080 });
});

test('a browser that reports no screen size falls back to the window', () => {
  assert.deepStrictEqual(backgroundSize({ touch: true, portrait: true, screenW: 0, screenH: 0, winW: 390, winH: 760 }), { w: 390, h: 760 });
});
