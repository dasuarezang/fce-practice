// A curved, endless carousel: it drifts by itself, can be dragged, and its cards follow an arc.
// The cards are ordinary HTML, so their text stays sharp and their buttons work.
(function (root) {
  const FCE = (root.FCE = root.FCE || {});

  const SPEED = 30; // px per second when left alone

  // x moved into the range [-total/2, total/2).
  const wrap = (x, total) => ((((x + total / 2) % total) + total) % total) - total / 2;

  // How far down and how tilted a card is at x from the centre. half: half the width; bend: drop at the edges.
  function bendAt(x, half, bend) {
    const radius = (half * half + bend * bend) / (2 * bend);
    const near = Math.min(Math.abs(x), half);
    if (!near) return { y: 0, deg: 0 };
    return {
      y: radius - Math.sqrt(radius * radius - near * near),
      deg: Math.sign(x) * (Math.asin(near / radius) * 180) / Math.PI,
    };
  }

  // makeCards(copy) returns one full set of card elements; copy is true for the repeats, which only
  // fill the loop and must be hidden from screen readers and the keyboard.
  function create(makeCards) {
    const host = document.createElement('div');
    host.className = 'carousel';
    const cards = [...makeCards(false)];
    const perSet = cards.length;
    cards.forEach((c) => host.append(c));

    const still = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let offset = 0;
    let velocity = 0; // from a drag, dies down
    let hovered = false;
    let focused = false;
    let drag = null;
    let dragged = false;
    let width = 0;
    let step = 0;
    let bend = 0;
    let layout = '';
    let last = null;

    function measure() {
      // The size of the layout, which pinch zoom does not change (the window's size does).
      const height = document.documentElement.clientHeight;
      width = host.clientWidth;
      if (!width) return;
      layout = width + 'x' + height;
      const card = cards[0];
      step = card.offsetWidth + parseFloat(getComputedStyle(card).marginRight || 0);
      // Enough sets that a card never jumps while it is still in sight.
      const sets = Math.max(2, Math.ceil((width + 2 * step) / (perSet * step)));
      while (cards.length < sets * perSet) {
        for (const c of makeCards(true)) {
          cards.push(c);
          host.append(c);
        }
      }
      // Gentler on phones (easier to read) and on short windows (less height).
      bend = width < 600 ? 12 : height < 800 ? 16 : height < 1100 ? 26 : 48;
      host.style.height = Math.max(...cards.map((c) => c.offsetHeight)) + bend + 24 + 'px';
      place();
    }

    function place() {
      const total = cards.length * step;
      cards.forEach((card, i) => {
        const x = wrap(i * step - offset, total);
        const { y, deg } = bendAt(x, width / 2, bend);
        card.style.transform = `translate(-50%, 0) translate(${x}px, ${y}px) rotate(${deg}deg)`;
      });
    }

    function frame(now) {
      if (!host.isConnected) { root.removeEventListener('resize', onResize); return; }
      const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!width) measure();
      if (width && !drag) {
        if (Math.abs(velocity) > 8) {
          offset += velocity * dt;
          velocity *= Math.pow(0.05, dt);
        } else if (!still && !hovered && !focused) offset += SPEED * dt;
        place();
      }
      root.requestAnimationFrame(frame);
    }

    host.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovered = true; });
    host.addEventListener('pointerleave', () => { hovered = false; });
    host.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { x: e.clientX, from: offset, lastX: e.clientX, at: e.timeStamp };
      dragged = false;
      velocity = 0;
    });
    host.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const moved = e.clientX - drag.x;
      if (!dragged && Math.abs(moved) > 6) {
        dragged = true;
        try { host.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
        host.classList.add('dragging');
      }
      if (!dragged) return;
      offset = drag.from - moved;
      const ms = e.timeStamp - drag.at;
      if (ms > 0) velocity = (-(e.clientX - drag.lastX) / ms) * 1000;
      drag.lastX = e.clientX;
      drag.at = e.timeStamp;
      place();
    });
    const release = () => {
      drag = null;
      host.classList.remove('dragging');
    };
    host.addEventListener('pointerup', release);
    host.addEventListener('pointercancel', release);
    // A drag that ends over a button must not press it.
    host.addEventListener('click', (e) => {
      if (!dragged) return;
      e.stopPropagation();
      e.preventDefault();
      dragged = false;
    }, true);
    // Keyboard: bring the card being focused to the middle.
    host.addEventListener('focusin', (e) => {
      const i = cards.findIndex((c) => c.contains(e.target));
      if (i < 0 || !e.target.matches(':focus-visible')) return;
      focused = true;
      velocity = 0;
      offset = i * step;
      place();
    });
    host.addEventListener('focusout', () => { focused = false; });

    // A resize that leaves the layout as it was (pinch zoom) must not rebuild anything.
    function onResize() {
      if (host.clientWidth + 'x' + document.documentElement.clientHeight !== layout) measure();
    }
    root.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (host.isConnected) measure(); });
    root.requestAnimationFrame(frame);
    return host;
  }

  FCE.carousel = { create, wrap, bendAt };
})(globalThis);
