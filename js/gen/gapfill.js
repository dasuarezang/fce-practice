(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const gen = (FCE.gen = FCE.gen || {});

  function expandOptional(s) {
    const m = s.match(/\(([^)]*)\)/);
    if (!m) return [s];
    const before = s.slice(0, m.index);
    const after = s.slice(m.index + m[0].length);
    const out = [];
    for (const mid of [m[1], '']) out.push(...expandOptional(before + mid + after));
    return out;
  }

  const clean = (s) => s.replace(/\s+/g, ' ').trim();

  // "cleverer / more clever" -> two answers; "(an) exercise" -> with and without "an".
  gen.variants = function (answer) {
    const out = [];
    for (const part of String(answer).split('/')) {
      for (const v of expandOptional(part)) {
        const c = clean(v);
        if (c && !out.includes(c)) out.push(c);
      }
    }
    return out;
  };

  function norm(s) {
    return String(s)
      .replace(/[‘’]/g, "'") // phone keyboards type curly apostrophes
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[,;-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/[.!?¡¿]+$/g, '')
      .trim();
  }

  gen.matches = function (q, input) {
    const n = norm(input);
    if (!n) return false;
    const key = (s) => norm(s).replace(/ /g, '');
    const answerKeys = q.answers.map(key);
    if (answerKeys.includes(key(n))) return true;
    // Notebook form "cleverer / more clever": every part must be a valid answer.
    if (String(input).includes('/')) {
      const parts = String(input).split('/').map(key).filter(Boolean);
      return parts.length > 0 && parts.every((p) => answerKeys.includes(p));
    }
    return false;
  };

  // "{{so/as}} ... {{as}}" -> text with ___ and every combination of per-gap alternatives.
  function fromHueco(hueco) {
    const gaps = [];
    const text = hueco.replace(/\{\{(.+?)\}\}/g, (_, g) => {
      gaps.push(gen.variants(g));
      return '___';
    });
    let combos = [[]];
    for (const g of gaps) combos = combos.flatMap((c) => g.map((v) => [...c, v]));
    return { text, answers: combos.map((c) => c.join(', ')) };
  }

  function q(it, text, answers, explain, options) {
    return { kind: 'gapfill', itemIds: [it.id], text, answers, options: options || null, explain };
  }

  // "didn't go" is also right written as "did not go".
  function longForms(list) {
    const out = list.slice();
    for (const a of list) {
      const long = a.replace(/(\w+)n't\b/g, '$1 not');
      if (long !== a) out.push(long);
    }
    return out;
  }

  // "have lost" is also right written as "'ve lost" (has -> 's, had -> 'd).
  const SHORT = { have: "'ve", has: "'s", had: "'d" };
  function shortForms(list) {
    const out = list.slice();
    for (const a of list) {
      const short = a.replace(/^(have|has|had) /i, (_, aux) => SHORT[aux.toLowerCase()] + ' ');
      if (short !== a) out.push(short);
    }
    return out;
  }

  function fromExtra(entry) {
    const { item: it, section } = entry;
    const out = [];
    gen.extraOf(it).forEach((x, i) => {
      if (x.choiceOnly) return;
      // Vocabulary needs the meaning as a clue; grammar sentences carry their own "(verb)".
      const hint = section.tipo === 'pares' ? ` (${it.definicion})`
        : section.tipo === 'antonimos' ? ` (opposite of “${it.positivo}”)`
        : section.tipo === 'estructura' && !x.text.includes('(') ? ` (${it.proposito})` : '';
      const options = section.tipo !== 'colocaciones' ? null
        : x.wrong.length ? [x.answers[0], ...x.wrong].sort() : section.opciones.slice();
      out.push({
        vid: `${it.id}:g${i}`,
        make: () => q(it, x.text + hint, shortForms(longForms(x.answers)), `${x.full}\n${gen.summary(entry)}`, options),
      });
    });
    return out;
  }

  // The questions built from the notes themselves.
  function fromNotes({ item: it, section }) {
    const out = [];
      switch (section.tipo) {
        case 'pares':
          out.push(q(it, `“${it.definicion}” → ___`, gen.variants(it.termino), `${it.termino} = ${it.definicion}`));
          break;
        case 'antonimos':
          out.push(q(it, `“${it.positivo}” → ___ (opposite)`, gen.variants(it.negativo), `${it.positivo} ↔ ${it.negativo}`));
          break;
        case 'colocaciones':
          out.push(q(it, `___ ${it.resto}`, [it.verbo], `${it.verbo} ${it.resto}`, (section.opciones || ['do', 'make']).slice()));
          break;
        case 'tabla': {
          const exp = `${it.base} → ${it.comparativo} → ${it.superlativo}`;
          out.push(q(it, `${it.base} → ___ (comparative)`, gen.variants(it.comparativo), exp));
          out.push(q(it, `${it.base} → ___ (superlative)`, gen.variants(it.superlativo), exp));
          break;
        }
        case 'estructura':
        case 'regla':
          if (it.hueco) {
            const h = fromHueco(it.hueco);
            out.push(q(it, h.text, longForms(h.answers), `${it.formula} — ${it.hueco.replace(/\{\{|\}\}/g, '')}`));
          }
          break;
      }
    return out;
  }

  // Without a random source, only the questions from the notes. With one, as many questions as the
  // notes give for the item, picked in rotation among the notes and the extra sentences.
  gen.gapfill = function (entries, pool, rng, used) {
    const out = [];
    const tenses = new Map(); // sectionId -> its sentences
    for (const entry of entries) {
      if (entry.section.soloHuecos) {
        if (!tenses.has(entry.section.id)) tenses.set(entry.section.id, []);
        tenses.get(entry.section.id).push(...fromExtra(entry));
        continue;
      }
      const notes = fromNotes(entry);
      if (!rng) { out.push(...notes); continue; }
      const variants = notes.map((question, i) => ({ vid: `${entry.item.id}:f${i}`, make: () => question }));
      variants.push(...fromExtra(entry));
      out.push(...gen.pickVariants(variants, notes.length || 1, rng, used));
    }
    // Tenses: every sentence is a question of its own, the least seen first.
    if (rng) for (const list of tenses.values()) out.push(...gen.pickVariants(list, list.length, rng, used));
    return out;
  };
})(globalThis);
