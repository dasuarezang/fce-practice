(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const gen = (FCE.gen = FCE.gen || {});

  const SUPPORTED = ['pares', 'antonimos', 'colocaciones', 'regla', 'estructura'];

  // Chunks of ≤ size; a lone remainder joins the previous chunk (never a group of 1 unless n=1).
  function chunk(list, size) {
    const out = [];
    for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
    if (out.length > 1 && out[out.length - 1].length === 1) {
      const last = out.pop();
      out[out.length - 1].push(...last);
    }
    return out;
  }

  function buildGroup(items, section, rng, used) {
    const tipo = section.tipo;
    const vids = [];
    // The card to be matched is the notes' own text or, in rotation, one of the extra sentences.
    const cardText = (it, own, asSentence) => {
      const variants = [{ vid: `${it.id}:m`, make: () => ({ text: own }) }];
      gen.extraOf(it).forEach((x, i) => variants.push({ vid: `${it.id}:s${i}`, make: () => ({ text: asSentence(x) }) }));
      const picked = gen.pickVariants(variants, 1, rng, used)[0];
      vids.push(...picked.vids);
      return picked.text;
    };
    const left = [];
    const right = [];
    const pairs = {};
    const lines = [];
    for (const it of items) {
      switch (tipo) {
        case 'pares':
          left.push({ id: it.id, text: it.termino });
          right.push({ id: it.id, text: cardText(it, it.definicion, (x) => x.text) });
          pairs[it.id] = it.id;
          lines.push(`${it.termino} = ${it.definicion}`);
          break;
        case 'antonimos':
          left.push({ id: it.id, text: it.positivo });
          right.push({ id: it.id, text: it.negativo });
          pairs[it.id] = it.id;
          lines.push(`${it.positivo} ↔ ${it.negativo}`);
          break;
        case 'estructura':
          left.push({ id: it.id, text: gen.firstSentence(it.ejemplo) });
          right.push({ id: it.id, text: it.formula });
          pairs[it.id] = it.id;
          lines.push(`${gen.firstSentence(it.ejemplo)} → ${it.formula}`);
          break;
        case 'colocaciones':
          left.push({ id: it.id, text: cardText(it, `___ ${it.resto}`, (x) => x.text) });
          pairs[it.id] = it.verbo;
          lines.push(`${it.verbo} ${it.resto}`);
          break;
        case 'regla':
          right.push({ id: it.id, text: it.titulo });
          it.puntos.forEach((p, i) => {
            left.push({ id: `${it.id}#${i}`, text: p });
            pairs[`${it.id}#${i}`] = it.id;
          });
          lines.push(`${it.titulo}: ${it.formula}`);
          break;
      }
    }
    const fixed = tipo === 'colocaciones' ? section.opciones || ['do', 'make'] : null;
    if (fixed) right.push(...fixed.map((o) => ({ id: o, text: o })));
    return {
      kind: 'match',
      vids,
      itemIds: items.map((i) => i.id),
      left: rng.shuffle(left),
      right: fixed ? right : rng.shuffle(right),
      pairs,
      explain: lines.join('\n'),
    };
  }

  gen.match = function (entries, pool, rng, size, used) {
    const n = size || 5;
    const bySection = new Map();
    for (const e of entries) {
      if (!SUPPORTED.includes(e.section.tipo) || e.section.soloFrases) continue;
      if (!bySection.has(e.section.id)) bySection.set(e.section.id, { section: e.section, items: [] });
      bySection.get(e.section.id).items.push(e.item);
    }
    const out = [];
    for (const { section, items } of bySection.values()) {
      for (const group of chunk(rng.shuffle(items), n)) out.push(buildGroup(group, section, rng, used));
    }
    return out;
  };
})(globalThis);
