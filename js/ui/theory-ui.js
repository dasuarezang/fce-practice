(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const { h } = FCE.dom;

  const ACCENT = { t0: 'var(--t0)', t1: 'var(--t1)', t2: 'var(--t2)', t3: 'var(--t3)' };
  const GROUPS = [
    ['vocabulario', 'Vocabulary'],
    ['gramatica', 'Grammar'],
    ['expressions', 'Expressions'],
  ];
  const KEY = 'fce.theoryUnit';

  const remembered = () => { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } };
  const remember = (id) => { try { sessionStorage.setItem(KEY, id); } catch (e) { /* only a convenience */ } };

  // Theory: one unit at a time, so you always know where you are. Unit tabs on top, the index of
  // that unit beside the notes (a swipeable row on phones) with the section you are reading marked.
  FCE.screens.theory = function (el, params) {
    el.classList.add('wide');
    const temas = FCE.temas;
    const tabs = h('div', { class: 'th-tabs', role: 'tablist', 'aria-label': 'Units' });
    const host = h('div');
    let onScroll = null;

    function parts(tema) {
      const m = tema.titulo.match(/^(\d+)\.\s*(.*)$/);
      return m ? { num: m[1], name: m[2] } : { num: '', name: tema.titulo };
    }

    function show(temaId, scrollTop) {
      const index = Math.max(0, temas.findIndex((t) => t.id === temaId));
      const tema = temas[index];
      remember(tema.id);
      el.style.setProperty('--unit', ACCENT[tema.id] || 'var(--link)');
      for (const tab of tabs.children) {
        const on = tab.dataset.tema === tema.id;
        tab.setAttribute('aria-selected', String(on));
      }

      const nav = h('nav', { class: 'th-nav', 'aria-label': 'Contents of this unit' });
      const body = h('div', { class: 'stack th-body' });
      const links = [];
      for (const [grupo, label] of GROUPS) {
        const secs = tema.secciones.filter((s) => s.grupo === grupo);
        if (!secs.length) continue;
        body.append(h('h2', { class: 'th-group' }, label));
        for (const s of secs) {
          const card = h('div', { class: 'card solid theory', id: 'sec-' + s.id, html: FCE.theory.render(s) });
          const link = h('button', {
            class: 'th-link', type: 'button',
            onclick: () => card.scrollIntoView({ behavior: 'smooth', block: 'start' }),
          }, s.titulo);
          links.push({ link, card });
          nav.append(link);
          body.append(card);
        }
      }

      const search = body.querySelector('.t-search');
      if (search) {
        const rows = [...body.querySelectorAll('.t-verbs tbody tr')];
        const none = h('p', { class: 'muted', hidden: true }, 'No verb matches that.');
        search.parentNode.append(none);
        search.addEventListener('input', () => {
          const wanted = search.value.trim().toLowerCase();
          let shown = 0;
          for (const tr of rows) {
            tr.hidden = !!wanted && ![...tr.children].some((td) => td.textContent.toLowerCase().split('/').some((f) => f.startsWith(wanted)));
            if (!tr.hidden) shown++;
          }
          none.hidden = shown > 0;
        });
      }

      const step = (t, text) => t && h('button', { class: 'btn secondary', type: 'button', onclick: () => show(t.id, true) }, `${text}: ${t.titulo}`);
      body.append(h('div', { class: 'row th-step' }, step(temas[index - 1], 'Previous'), step(temas[index + 1], 'Next')));

      host.replaceChildren(h('div', { class: 'th-layout' }, nav, body));

      // Mark the section being read, and keep its link visible in the phone's swipeable row.
      let current = null;
      onScroll = () => {
        if (!el.isConnected || !host.isConnected) { root.removeEventListener('scroll', spy); return; }
        let active = links[0];
        for (const x of links) if (x.card.getBoundingClientRect().top < root.innerHeight * 0.4) active = x;
        if (!active || active === current) return;
        current = active;
        for (const x of links) {
          if (x === active) x.link.setAttribute('aria-current', 'true');
          else x.link.removeAttribute('aria-current');
        }
        if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: active.link.offsetLeft - 12, behavior: 'smooth' });
      };
      onScroll();
      if (scrollTop) root.scrollTo(0, 0);
    }

    function spy() { if (onScroll) onScroll(); }

    for (const tema of temas) {
      const p = parts(tema);
      tabs.append(h('button', {
        class: 'th-tab', type: 'button', role: 'tab', 'data-tema': tema.id, style: `--tab:${ACCENT[tema.id] || 'var(--link)'}`,
        onclick: () => show(tema.id, false),
      }, h('span', { class: 'th-tab-num' }, p.num), h('span', { class: 'th-tab-name' }, p.name)));
    }

    el.append(h('h1', { class: 'title-l', style: 'margin-bottom:14px' }, 'Theory'), tabs, host);
    root.addEventListener('scroll', spy, { passive: true });
    show((params && params.temaId) || remembered() || temas[0].id, false);
    const wanted = params && params.sectionId;
    // After the app has scrolled the new screen to the top.
    if (wanted) setTimeout(() => { const card = document.getElementById('sec-' + wanted); if (card && el.isConnected) card.scrollIntoView({ block: 'start' }); }, 60);
  };
})(globalThis);
