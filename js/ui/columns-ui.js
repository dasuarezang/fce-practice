(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const { h } = FCE.dom;
  FCE.ui = FCE.ui || {};

  const HEADS = ['Base form', 'Past Simple', 'Past participle'];

  // Verb forms: each tap sends a form to the next empty column, left to right. Tapping a placed form
  // takes it out; dragging it onto another column swaps them.
  // Identical forms (put, put, put) are interchangeable: the text is what is checked.
  FCE.ui.columns = {
    render(el, q, onAnswer) {
      let locked = false;
      let suppressClick = false;
      const pool = h('div', { class: 'word-area pool', 'data-area': 'pool', 'aria-label': 'Forms to place' });
      const slots = HEADS.map((head, i) => h('div', { class: 'col-slot', 'data-col': i, 'aria-label': head + ' column' }));
      const btn = h('button', { class: 'btn', type: 'button', disabled: true, onclick: check }, 'Check');

      // target: a column slot or the pool. A chip already in the slot swaps places with the one moved.
      function move(chip, target) {
        if (locked) return;
        const from = chip.parentNode;
        if (from !== target) {
          const there = target !== pool && target.querySelector('.chip');
          if (there) from.append(there);
          target.append(chip);
        }
        btn.disabled = pool.children.length > 0;
      }

      function tap(chip) {
        if (locked || suppressClick) return;
        const target = chip.parentNode === pool ? slots.find((s) => !s.querySelector('.chip')) : pool;
        if (target) move(chip, target);
      }

      function makeChip(form) {
        // Two spellings ("spoiled/spoilt") may break after the slash, not inside a word. <wbr> adds no text.
        const chip = h('button', { class: 'chip', type: 'button' },
          form.split('/').map((part, i, all) => (i < all.length - 1 ? [part + '/', h('wbr')] : part)).flat());
        chip.addEventListener('click', (e) => { e.stopPropagation(); tap(chip); });
        chip.addEventListener('keydown', (e) => e.stopPropagation());
        chip.addEventListener('pointerdown', (e) => {
          if (locked || (e.pointerType === 'mouse' && e.button !== 0)) return;
          const start = { x: e.clientX, y: e.clientY };
          let dragging = false;
          try { chip.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer: events still reach the chip */ }
          const drag = (ev) => {
            const dx = ev.clientX - start.x;
            const dy = ev.clientY - start.y;
            if (!dragging && Math.hypot(dx, dy) > 6) { dragging = true; chip.classList.add('dragging'); }
            if (dragging) chip.style.transform = `translate(${dx}px, ${dy}px)`;
          };
          const up = (ev) => {
            chip.removeEventListener('pointermove', drag);
            chip.removeEventListener('pointerup', up);
            chip.removeEventListener('pointercancel', up);
            if (!dragging) return; // a plain tap: the click handler does the work
            chip.style.pointerEvents = 'none';
            const under = document.elementFromPoint(ev.clientX, ev.clientY);
            chip.style.pointerEvents = '';
            chip.style.transform = '';
            chip.classList.remove('dragging');
            suppressClick = true;
            setTimeout(() => { suppressClick = false; }, 0);
            const target = under && under.closest ? under.closest('.col-slot, .word-area') : null;
            if (target && ev.type === 'pointerup') move(chip, target);
          };
          chip.addEventListener('pointermove', drag);
          chip.addEventListener('pointerup', up);
          chip.addEventListener('pointercancel', up);
        });
        return chip;
      }

      const chips = q.forms.map(makeChip);
      chips.forEach((c) => pool.append(c));

      function check() {
        if (locked || pool.children.length) return;
        locked = true;
        let ok = true;
        slots.forEach((slot, i) => {
          const chip = slot.querySelector('.chip');
          const right = !!chip && chip.textContent === q.solution[i];
          slot.classList.add(right ? 'right' : 'wrong');
          if (!right) ok = false;
        });
        chips.forEach((c) => { c.disabled = true; });
        btn.disabled = true;
        onAnswer(ok, slots.map((s) => (s.querySelector('.chip') || {}).textContent || '—').join(' → '));
      }

      el.append(
        h('p', { class: 'muted', style: 'margin-bottom:12px' }, 'Tap the forms in order to fill the columns from left to right. Tap one to take it out, or drag it to swap.'),
        pool,
        h('div', { class: 'col-grid' }, HEADS.map((head, i) => h('div', { class: 'col' }, h('span', { class: 'col-head' }, head), slots[i]))),
        h('div', { class: 'actions' }, btn));
    },
  };
})(globalThis);
