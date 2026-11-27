(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const { h, clear } = FCE.dom;
  FCE.progress = FCE.store.create();

  const state = { name: 'home', params: {} };
  let screenEl;
  let backBtn;
  let askLine; // the question under the name, only on the home page

  // Screens keep their params in memory; the hash only carries the screen name.
  function go(name, params) {
    state.name = name;
    state.params = params || {};
    if (location.hash !== '#/' + name) location.hash = '#/' + name;
    else render();
  }

  // Same as go() but replaces the history entry (used for 'no params' fallbacks so Back is not trapped).
  function replace(name) {
    state.name = name;
    state.params = {};
    location.replace('#/' + name);
    if (location.hash === '#/' + name) render();
  }

  function render() {
    const wanted = location.hash.replace(/^#\//, '') || 'home';
    if (wanted !== state.name) {
      state.name = wanted;
      state.params = {}; // back/forward or manual hash: no params available
    }
    const screen = FCE.screens[state.name] ? state.name : 'home';
    backBtn.style.visibility = screen === 'home' ? 'hidden' : 'visible';
    askLine.hidden = screen !== 'home';
    screenEl.className = 'screen';
    clear(screenEl);
    root.scrollTo(0, 0);
    try {
      FCE.screens[screen](screenEl, state.params);
    } catch (err) {
      console.error(err);
      screenEl.append(h('p', { class: 'muted' }, 'This screen could not be shown.'));
    }
  }

  // The coloured blocks are sized from the screen, not from the window. On a touch screen the window
  // size is ignored altogether: pinch zoom changes it (iPhone reports only what is visible), and
  // reacting to it made the blocks jump. With a mouse they also cover a window larger than the screen.
  function backgroundSize({ touch, portrait, screenW, screenH, winW, winH }) {
    const long = Math.max(screenW || 0, screenH || 0);
    const short = Math.min(screenW || 0, screenH || 0);
    const w = portrait ? short : long;
    const h = portrait ? long : short;
    if (!w || !h) return { w: winW, h: winH };
    return touch ? { w, h } : { w: Math.max(w, winW), h: Math.max(h, winH) };
  }

  function pinBackground() {
    const matches = (query) => !!(root.matchMedia && root.matchMedia(query).matches);
    let size = { w: 0, h: 0 };
    const measure = () => {
      const s = root.screen || {};
      return backgroundSize({
        touch: matches('(pointer: coarse)'),
        // The orientation of the layout, which zoom does not change (the window's proportions do).
        portrait: root.matchMedia ? matches('(orientation: portrait)') : root.innerHeight > root.innerWidth,
        screenW: s.width, screenH: s.height, winW: root.innerWidth, winH: root.innerHeight,
      });
    };
    const apply = (next) => {
      size = next;
      const rs = document.documentElement.style;
      rs.setProperty('--bw', next.w + 'px');
      rs.setProperty('--bh', next.h + 'px');
    };
    apply(measure());
    root.addEventListener('resize', () => {
      const next = measure();
      // Only a rotation or a window that outgrows the layer; the blocks never shrink for less than that.
      const rotated = (next.w > next.h) !== (size.w > size.h);
      if (rotated || next.w > size.w || next.h > size.h) apply(next);
    });
  }

  function start() {
    const app = document.getElementById('app');
    const themeBtn = h('button', { class: 'theme-toggle', type: 'button', onclick: toggleTheme });
    const SUN = '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>';
    const MOON = '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.7 6.7 0 0 0 10.7 10.7z"/></svg>';
    function paintTheme() {
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      // Show the icon of the mode you will switch to.
      themeBtn.innerHTML = light ? MOON : SUN;
      const label = light ? 'Switch to dark mode' : 'Switch to light mode';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
    }
    function toggleTheme() {
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      if (light) document.documentElement.removeAttribute('data-theme');
      else document.documentElement.setAttribute('data-theme', 'light');
      try { localStorage.setItem('fce.theme', light ? 'dark' : 'light'); } catch (e) { /* storage unavailable: the choice only lasts this visit */ }
      paintTheme();
    }
    paintTheme();
    const soundBtn = h('button', { class: 'theme-toggle sound-toggle', type: 'button', onclick: () => { FCE.sound.setEnabled(!FCE.sound.enabled()); paintSound(); if (FCE.sound.enabled()) FCE.sound.play('right'); } });
    const ON = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
    const OFF = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';
    function paintSound() {
      const on = FCE.sound.enabled();
      soundBtn.innerHTML = on ? ON : OFF;
      const label = on ? 'Turn sounds off' : 'Turn sounds on';
      soundBtn.setAttribute('aria-label', label);
      soundBtn.setAttribute('title', label);
      soundBtn.setAttribute('aria-pressed', String(on));
    }
    paintSound();
    backBtn = h('button', { class: 'theme-toggle home-btn', type: 'button', 'aria-label': 'Home', title: 'Home', onclick: () => go('home') }, FCE.dom.icon('home'));
    askLine = h('span', { class: 'bar-ask' }, 'What are we practising today?');
    const bar = h('header', { class: 'bar glass' },
      h('div', { class: 'bar-inner' }, backBtn, h('span', { class: 'bar-title' }, h('span', { class: 'bar-name' }, 'FCE Practice'), askLine), h('span', { class: 'bar-tools' }, soundBtn, themeBtn)));
    screenEl = h('main', { class: 'screen', id: 'screen' });
    const foot = h('footer', { class: 'foot' },
      h('div', { class: 'foot-inner' },
        h('p', { class: 'foot-note' }, 'Independent, non-profit study resource based on personal class notes. Not affiliated with or endorsed by Cambridge University Press & Assessment.'),
        h('p', { class: 'foot-links' },
          h('button', { class: 'linklike help-link', type: 'button', onclick: () => go('help') },
            h('span', { class: 'help-mark', 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.2a2.9 2.9 0 1 1 4.1 2.6c-.8.4-1.3 1-1.3 1.9"/><path d="M12 17.2h.01"/></svg>' }),
            'How it works'),
          h('a', { class: 'foot-by', href: 'https://dasuarezang.github.io/', target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'by DSA (opens my CV website in a new tab)' },
            h('span', { class: 'foot-logo', 'aria-hidden': 'true', html: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect width="16" height="16" rx="3.5" fill="#05070c"/><path fill="#60a5fa" d="M3 4h2v1h1v1h1v1h1v1H7v1H6v1H5v1H3v-1h1V9h1V8h1V7H5V6H4V5H3zM9 10h5v2H9z"/></svg>' }), 'by DSA'))));
    app.append(bar, screenEl, foot);
    pinBackground();
    root.addEventListener('hashchange', render);
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      // updateViaCache:'none' makes the browser fetch sw.js fresh, and update() looks for a new one every time the app is opened or comes back to the front.
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
        reg.update().catch(() => {});
        document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
      }).catch(() => { /* no offline mode; the web still works */ });
    }
    render();
  }

  FCE.app = { go, replace, start, backgroundSize };
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  }
})(globalThis);
