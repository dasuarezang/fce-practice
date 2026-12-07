// The study card shown after an answer and in the results review.
(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const { h } = FCE.dom;
  FCE.ui = FCE.ui || {};

  const row = (cls, label, value) =>
    h('div', { class: 'fb-row ' + cls }, h('span', { class: 'fb-label' }, label), h('span', { class: 'fb-value' }, value));

  const line = (cls, label, value) =>
    value ? h('p', { class: 'fb-line ' + cls }, h('span', { class: 'fb-label' }, label), h('span', null, value)) : null;

  function rule(r, ok) {
    return h('div', { class: 'fb-rule' },
      h('p', { class: 'fb-topic' }, r.topic),
      h('p', { class: 'fb-formula' },
        h('strong', null, r.key),
        r.value ? [h('span', { class: 'fb-mark' }, r.mark), h('span', null, r.value)] : null),
      line('use', 'Use', r.use),
      line('clue', 'Clue', r.clue),
      // Right answers keep the card short; the rest is for studying a mistake.
      ok ? null : [
        line('verb', 'Verb', r.verb),
        line('group', 'Same group', r.group),
        line('example', 'Example', r.example),
        line('careful', 'Careful', r.careful),
        line('compare', 'Compare', r.compare),
      ]);
  }

  function pairs(list) {
    return h('ul', { class: 'fb-pairs' }, list.map((p) =>
      h('li', { class: p.ok ? 'ok' : 'bad' },
        h('span', { class: 'fb-dot', 'aria-label': p.ok ? 'Right' : 'Wrong' }, FCE.dom.icon(p.ok ? 'check' : 'cross')),
        h('div', null,
          h('p', null, h('span', null, p.left), h('span', { class: 'fb-mark' }, '→'), h('strong', null, p.right)),
          p.yours ? h('p', { class: 'fb-yours' }, 'You chose: ', h('s', null, p.yours)) : null))));
  }

  function forms(view) {
    return [
      h('p', { class: 'fb-topic' }, view.title),
      h('ul', { class: 't-forms' }, view.forms.map((r) => {
        const sign = FCE.theory.signs[r.signo];
        return h('li', { class: 't-form t-' + r.signo },
          h('span', { class: 't-sign', html: sign.svg }),
          h('div', null,
            h('p', { class: 't-signname' }, sign.label),
            h('p', { class: 't-blocks' }, r.pieces.flatMap((p, i) => [i ? h('span', { class: 't-plus' }, '+') : null, h('span', { class: 't-block' }, p)])),
          ));
      })),
    ];
  }

  // view: see js/feedback.js. title: heading text; tail: extra element at the bottom (the Next button).
  FCE.ui.feedback = function (view, tail) {
    const { ok } = view;
    return h('div', { class: 'fb card solid ' + (ok ? 'ok' : 'bad') },
      h('div', { class: 'fb-head' },
        h('span', { class: 'fb-icon', 'aria-hidden': 'true' }, FCE.dom.icon(ok ? 'check' : 'cross')),
        h('h4', null, ok ? 'Correct' : 'Not quite')),
      view.forms ? forms(view) : view.pairs ? pairs(view.pairs) : [
        ok
          ? (view.sentence ? null : row('right', 'Answer', view.correct))
          : h('div', { class: 'fb-rows' }, row('wrong', 'Your answer', view.given || 'No answer'), row('right', 'Correct answer', view.correct)),
        view.sentence
          ? h('p', { class: 'fb-sentence' }, view.sentence.map((p) => (p.hit ? h('mark', null, p.t) : p.t)))
          : null,
      ],
      view.note ? h('p', { class: 'fb-note' }, view.note) : null,
      view.rules.length
        ? h('div', { class: 'fb-rules' },
            h('span', { class: 'eyebrow' }, view.rules.length > 1 ? 'The rules' : 'The rule'),
            view.rules.map((r) => rule(r, ok)))
        : null,
      tail || null);
  };
})(globalThis);
