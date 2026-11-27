(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  FCE.ui = FCE.ui || {};
  FCE.screens = FCE.screens || {};

  // Drawn icons, used instead of text symbols.
  const PATHS = {
    check: '<path d="M4.5 12.5 9.5 17.5 19.5 7"/>',
    cross: '<path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5"/>',
    home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5"/>',
    sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.7 6.7 0 0 0 10.7 10.7z"/>',
  };
  PATHS.cards = '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>';
  PATHS.chart = '<path d="M4 20V11M10 20V4M16 20v-6M22 20H2"/>';
  PATHS.book = '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6"/>';
  PATHS.target = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>';
  PATHS.flag = '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>';
  const iconHtml = (name) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${PATHS[name]}</svg>`;

  // h("div", {class:"x", onclick:fn}, child, "text", ...) -> HTMLElement
  FCE.dom = {
    // A percentage drawn as a ring with the number inside, in the colour of the unit around it.
    ring(pct, what) {
      const el = document.createElement('span');
      el.className = 'ring';
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', `${pct}% ${what}`);
      el.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true"><circle class="ring-track" cx="18" cy="18" r="15.5"/>' +
        (pct ? `<circle class="ring-done" cx="18" cy="18" r="15.5" pathLength="100" stroke-dasharray="${pct} 100"/>` : '') +
        `</svg><span class="ring-text" aria-hidden="true">${pct}%</span>`;
      return el;
    },
    // Each unit has its colour (--t0, --t1...), used the same way on every screen.
    unitColor: (id) => `var(--${id}, var(--link))`,
    icon(name) {
      const el = document.createElement('span');
      el.className = 'ico';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = iconHtml(name);
      return el;
    },
    h(tag, attrs, ...children) {
      const el = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs || {})) {
        if (v === null || v === undefined || v === false) continue;
        if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v;
        else el.setAttribute(k, v === true ? '' : v);
      }
      for (const c of children.flat()) {
        if (c === null || c === undefined || c === false) continue;
        el.append(c.nodeType ? c : document.createTextNode(String(c)));
      }
      return el;
    },
    clear(el) {
      while (el.firstChild) el.removeChild(el.firstChild);
      return el;
    },
  };
})(globalThis);
