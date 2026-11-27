(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const { h } = FCE.dom;

  // One card per unit with the points of its theory; each point opens it.
  const unitCards = (copy) => FCE.temas.map((t) => {
    const [, num, name] = t.titulo.match(/^(\d+)\.\s*(.*)$/) || [null, '', t.titulo];
    return h('section', { class: 'strip-card strip-' + t.id, 'aria-hidden': copy ? 'true' : null },
      h('h3', null, h('span', { class: 'strip-num' }, num), name),
      h('ul', null, t.secciones.map((s) => h('li', null,
        h('button', { class: 'strip-point', type: 'button', tabindex: copy ? '-1' : null, onclick: () => FCE.app.go('theory', { temaId: t.id, sectionId: s.id }) }, s.titulo)))));
  });

  // Home: three shortcuts, the weak items if any, a carousel of the theory and My progress.
  FCE.screens.home = function (el) {
    el.classList.add('wide', 'home');

    // The notices (unfinished practice, weak items) share one row on wide screens.
    const alerts = h('div', { class: 'home-alerts' });

    // Unfinished practice, kept in this browser: resume or discard.
    const saved = FCE.saved && FCE.saved.load();
    if (saved) {
      const banner = h('div', { class: 'card resume row', 'data-resume': '' },
        h('div', { class: 'stack', style: 'gap:2px;flex:1;min-width:200px' },
          h('span', { class: 'eyebrow' }, 'Unfinished practice'),
          h('span', null, `You were on question ${saved.pos + 1} of ${saved.queue.length}.`)),
        h('button', { class: 'btn', type: 'button', onclick: () => FCE.app.go('practice', { resume: saved }) }, 'Resume'),
        h('button', { class: 'btn quiet', type: 'button', onclick: () => { FCE.saved.clear(); banner.remove(); } }, 'Discard'));
      alerts.append(banner);
    }

    const shortcut = (go, screen, icon, title, text) =>
      h('button', { class: 'card shortcut go-' + go, type: 'button', 'data-go': go, onclick: () => FCE.app.go(screen) },
        h('span', { class: 'shortcut-icon' }, FCE.dom.icon(icon)),
        h('span', { class: 'shortcut-text' }, h('span', { class: 'shortcut-title' }, title), h('span', { class: 'muted' }, text)),
        h('span', { class: 'shortcut-go', 'aria-hidden': 'true' }, '→'));
    const shortcuts = h('div', { class: 'shortcuts' },
      shortcut('theory', 'theory', 'book', 'Theory', 'Read your notes'),
      shortcut('practice', 'selector', 'target', 'Practice', 'Test yourself'),
      shortcut('flashcards', 'flashcards', 'cards', 'Flashcards', 'Review vocabulary'));

    // Practise what is still weak: failed items not yet answered right twice in a row.
    const weak = FCE.progress.weakIds();
    if (weak.length) {
      const practise = () => {
        const questions = FCE.practice.build({ itemIds: weak, kind: 'mixto', length: 20, used: FCE.progress.used });
        if (questions.length) FCE.app.go('practice', { questions });
      };
      alerts.append(h('div', { class: 'card weak-card', 'data-weak': String(weak.length) },
        h('span', { class: 'shortcut-icon' }, FCE.dom.icon('flag')),
        h('span', { class: 'shortcut-text' },
          h('span', { class: 'shortcut-title' }, `${weak.length} weak ${weak.length === 1 ? 'item' : 'items'}`),
          h('span', { class: 'muted' }, 'Things you keep getting wrong')),
        h('button', { class: 'btn', type: 'button', 'aria-label': 'Practise my weak items', onclick: practise }, 'Practise')));
    }

    el.append(shortcuts);
    if (alerts.children.length) el.append(alerts);

    el.append(
      h('h2', { class: 'strip-head' }, 'CONTENTS'),
      FCE.carousel.create(unitCards),
      h('button', { class: 'btn secondary progress-btn', type: 'button', 'data-go': 'progress', onclick: () => FCE.app.go('progress') },
        FCE.dom.icon('chart'), ' My progress'));
  };
})(globalThis);
