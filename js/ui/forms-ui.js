(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const { h } = FCE.dom;
  FCE.ui = FCE.ui || {};

  // The structure of a tense, drawn as in Theory, with every block to be chosen from a list.
  FCE.ui.forms = {
    render(el, q, onAnswer) {
      let locked = false;
      const blanks = []; // { select, answer }
      const btn = h('button', { class: 'btn', type: 'button', disabled: true, onclick: check }, 'Check');

      function blank(answer, label) {
        const select = h('select', {
          class: 't-select', 'aria-label': label,
          onchange: () => {
            select.classList.toggle('filled', !!select.value);
            btn.disabled = blanks.some((b) => !b.select.value);
          },
        }, h('option', { value: '' }, '…'), q.options.map((o) => h('option', { value: o }, o)));
        blanks.push({ select, answer });
        return select;
      }

      const rows = q.rows.map((r) => {
        const sign = FCE.theory.signs[r.signo];
        return h('li', { class: 't-form t-' + r.signo },
          h('span', { class: 't-sign', html: sign.svg }),
          h('div', null,
            h('p', { class: 't-signname' }, sign.label),
            h('p', { class: 't-blocks' },
              r.pieces.flatMap((p, i) => [i ? h('span', { class: 't-plus' }, '+') : null, blank(p, `${sign.label}, part ${i + 1}`)]),
              r.signo === 'q' ? h('span', { class: 't-plus' }, '?') : null)));
      });

      function check() {
        if (locked || blanks.some((b) => !b.select.value)) return;
        locked = true;
        let ok = true;
        for (const { select, answer } of blanks) {
          const right = select.value === answer;
          select.classList.add(right ? 'right' : 'wrong');
          select.disabled = true;
          if (!right) ok = false;
        }
        btn.disabled = true;
        onAnswer(ok, blanks.map((b) => b.select.value).join(' + '));
      }

      el.append(
        h('div', { class: 'card solid theory' }, h('h3', null, q.title), h('ul', { class: 't-forms' }, rows)),
        h('div', { class: 'actions' }, btn));
    },
  };
})(globalThis);
