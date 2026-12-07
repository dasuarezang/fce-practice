(function (root) {
  const FCE = (root.FCE = root.FCE || {});

  const escape = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const e = escape;

  const icon = (path) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  const SIGNS = {
    pos: { label: 'Affirmative', svg: icon('<path d="M4.5 12.5 9.5 17.5 19.5 7"/>') },
    neg: { label: 'Negative', svg: icon('<path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5"/>') },
    q: { label: 'Question', svg: icon('<path d="M8.5 8.8a3.6 3.6 0 1 1 5.2 3.2c-1.1.6-1.7 1.2-1.7 2.4"/><path d="M12 18.4h.01"/>') },
  };

  // "had + been + verb-ing" -> one block per piece, so the shape of a structure is seen at a glance.
  function blocks(formula) {
    return `<p class="t-blocks">${String(formula).split(' + ')
      .map((part) => `<span class="t-block">${e(part)}</span>`)
      .join('<span class="t-plus">+</span>')}</p>`;
  }

  function pares(s) {
    const rows = s.items
      .map((i) => `<div class="t-row" data-item-id="${e(i.id)}"><dt>${e(i.termino)}</dt><dd>${e(i.definicion)}</dd></div>`)
      .join('');
    return `<dl class="t-pairs">${rows}</dl>`;
  }

  function antonimos(s) {
    const rows = s.items
      .map((i) => `<div class="t-row" data-item-id="${e(i.id)}"><dt>${e(i.positivo)}</dt><dd>${e(i.negativo)}</dd></div>`)
      .join('');
    return `<dl class="t-pairs t-anto">${rows}</dl>`;
  }

  // do / make and in / on / at: one box per word, with the notes' categories inside.
  function colocaciones(s) {
    const options = s.opciones || ['do', 'make'];
    const boxes = options.map((word) => {
      const groups = [];
      for (const i of s.items) {
        if (i.verbo !== word) continue;
        // "in + month" -> "month": the box already says which word it is.
        const nota = (i.nota || '').replace(/^(in|on|at) \+ /, '');
        let group = groups.find((g) => g.nota === nota);
        if (!group) groups.push((group = { nota, items: [] }));
        group.items.push(i);
      }
      const inner = groups.map((g) =>
        `${g.nota ? `<h5 class="t-cat">${e(g.nota)}</h5>` : ''}<ul class="t-chips">${g.items
          .map((i) => `<li data-item-id="${e(i.id)}">${e(i.resto)}</li>`)
          .join('')}</ul>`).join('');
      return `<div class="t-word"><h4>${e(word)}</h4>${inner}</div>`;
    });
    return `<div class="t-words t-words-${options.length}">${boxes.join('')}</div>`;
  }

  function verbos(s) {
    const rows = s.items
      .map((i) => `<tr data-item-id="${e(i.id)}"><td>${e(i.base)}</td><td>${e(i.past)}</td><td>${e(i.participle)}</td></tr>`)
      .join('');
    return `<input class="t-search" type="search" placeholder="Find a verb" aria-label="Find a verb" autocomplete="off" autocapitalize="off" spellcheck="false">
<table class="t-table t-verbs"><thead><tr><th>Base form</th><th>Past Simple</th><th>Past participle</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  function tabla(s) {
    let body = '';
    let lastNota = null;
    for (const i of s.items) {
      if (i.nota && i.nota !== lastNota) {
        body += `<tr class="t-nota"><th colspan="3">${e(i.nota)}</th></tr>`;
        lastNota = i.nota;
      }
      body += `<tr data-item-id="${e(i.id)}"><td>${e(i.base)}</td><td>${e(i.comparativo)}</td><td>${e(i.superlativo)}</td></tr>`;
    }
    return `<table class="t-table t-compare"><thead><tr><th>Adjective</th><th>Comparative</th><th>Superlative</th></tr></thead><tbody>${body}</tbody></table>`;
  }

  // Two rules side by side, to compare them. With forms (tenses) the idea closes the box as a coloured band.
  function regla(s) {
    const boxes = s.items
      .map((i) => {
        const ej = i.ejemplo ? `<p class="t-example">${e(i.ejemplo)}</p>` : '';
        const body = i.formas
          ? `${formas(i.formas)}${i.puntos.map((p) => `<p class="t-key">${e(p)}</p>`).join('')}`
          : `${blocks(i.formula)}<ul>${i.puntos.map((p) => `<li>${e(p)}</li>`).join('')}</ul>`;
        return `<article class="t-box${i.formas ? ' t-tense' : ''}" data-item-id="${e(i.id)}"><h4>${e(i.titulo)}</h4>${body}${ej}</article>`;
      })
      .join('');
    return `<div class="t-boxes">${boxes}</div>`;
  }

  // Forms of a tense: affirmative, negative and question, each with its sign and colour.
  function formas(items) {
    const rows = items
      .map((i) => {
        const sign = SIGNS[i.signo];
        const id = i.id ? ` data-item-id="${e(i.id)}"` : '';
        return `<li class="t-form t-${i.signo}"${id}><span class="t-sign">${sign.svg}</span><div><p class="t-signname">${sign.label}</p>${blocks(i.formula)}<p class="t-example">${e(i.ejemplo)}</p></div></li>`;
      })
      .join('');
    return `<ul class="t-forms">${rows}</ul>`;
  }

  // Expressions: grouped under what they are for, so the purpose is written once.
  function estructura(s) {
    if (s.items.every((i) => SIGNS[i.signo])) return formas(s.items);
    const groups = [];
    for (const i of s.items) {
      let group = groups.find((g) => g.proposito === i.proposito);
      if (!group) groups.push((group = { proposito: i.proposito, items: [] }));
      group.items.push(i);
    }
    return groups
      .map((g) =>
        `<div class="t-purpose-group"><h4>${e(g.proposito)}</h4>${g.items
          .map((i) => `<article class="t-expr" data-item-id="${e(i.id)}">${blocks(i.formula)}<p class="t-example">${e(i.ejemplo)}</p></article>`)
          .join('')}</div>`)
      .join('');
  }

  // Uses of a tense: shown with its forms, never asked. Special cases go in a short note below.
  function usos(list) {
    if (!list || !list.length) return '';
    const rows = (some) => some
      .map((u) => `<li><p class="t-use">${e(u.uso)}</p><p class="t-example">${e(u.ejemplo)}</p></li>`)
      .join('');
    const special = list.filter((u) => u.especial);
    const note = special.length
      ? `<aside class="t-special"><h5>Special cases</h5><ul>${rows(special)}</ul></aside>`
      : '';
    return `<h4 class="t-sub">When to use it</h4><ul class="t-uses">${rows(list.filter((u) => !u.especial))}</ul>${note}`;
  }

  const RENDERERS = { pares, antonimos, colocaciones, tabla, regla, estructura, verbos };

  function render(section) {
    const body = (RENDERERS[section.tipo] || (() => ''))(section);
    const intro = section.intro && section.intro.length
      ? `<ul class="t-intro">${section.intro.map((l) => `<li>${e(l)}</li>`).join('')}</ul>`
      : '';
    return `<section class="t-section" data-section-id="${e(section.id)}"><h3>${e(section.titulo)}</h3>${intro}${body}${usos(section.usos)}</section>`;
  }

  FCE.theory = { render, escape, signs: SIGNS };
})(globalThis);
