(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const gen = (FCE.gen = FCE.gen || {});

  // Candidate distractors: same section first, then the rest of the pool.
  function candidates(entry, pool, texter, keyer, sameSectionOnly) {
    const same = [];
    const rest = [];
    for (const e of pool) {
      if (e.item.id === entry.item.id) continue;
      if (keyer(e.item) === keyer(entry.item)) continue;
      const c = { text: texter(e.item) };
      if (c.text === undefined) continue;
      (e.section.id === entry.section.id ? same : rest).push(c);
    }
    return sameSectionOnly ? [same] : [same, rest];
  }

  // Similarity between two option texts, to pick distractors that really compete with the answer:
  // same first word ("come across" / "come along"), shared content words, shared prefix ("un-").
  const STOP = new Set(['to', 'a', 'an', 'the', 'of', 'or', 'and', 'in', 'on', 'be', 'is', 'someone', 'something', 'with', 'from', 'that']);
  const words = (s) => String(s).toLowerCase().split(/[^a-z']+/).filter((w) => w && !STOP.has(w));
  function similarity(a, b) {
    const wa = words(a);
    const wb = words(b);
    let score = wa.filter((w) => wb.includes(w)).length * 2;
    if (wa[0] && wa[0] === wb[0]) score += 3;
    let k = 0;
    const x = String(a).toLowerCase();
    const y = String(b).toLowerCase();
    while (k < x.length && k < y.length && x[k] === y[k]) k++;
    if (k >= 3) score += 1;
    return score;
  }

  function assemble(entry, rng, prompt, correct, groups, explain, similar) {
    if (similar) {
      // shuffle first so ties vary between attempts, then most similar to the answer first
      groups = groups.map((g) => rng.shuffle(g).map((c) => ({ c, s: similarity(c.text, correct) })).sort((p, q) => q.s - p.s).map((x) => x.c));
    }
    const chosen = [];
    const seen = new Set([correct]);
    for (const group of groups) {
      for (const c of similar ? group : rng.shuffle(group)) {
        if (chosen.length >= 3) break;
        if (seen.has(c.text)) continue;
        seen.add(c.text);
        chosen.push(c.text);
      }
    }
    const options = rng.shuffle([correct, ...chosen]);
    return { kind: 'kahoot', itemIds: [entry.item.id], prompt, options, answer: options.indexOf(correct), explain };
  }

  // Wrong-but-tempting forms for a comparative/superlative question.
  gen.formTraps = function (it, comp) {
    const parts = (v) => v.split('/').map((x) => x.trim()).filter(Boolean);
    const right = new Set(parts(comp ? it.comparativo : it.superlativo));
    const traps = [parts(comp ? it.superlativo : it.comparativo)[0]];
    // Two-syllable adjectives accept both patterns, so a pattern trap there could be right.
    if (it.nota !== 'two syllables') {
      traps.push(it.nota === 'three or more syllables'
        ? it.base + (comp ? 'er' : 'est') // inconvenient -> inconvenientest
        : (comp ? 'more ' : 'most ') + it.base); // high -> most high, bad -> most bad
    }
    return traps.filter((t, i) => t && !right.has(t) && traps.indexOf(t) === i);
  };

  // The questions built from the notes themselves; "way" picks one of the ways of asking.
  function fromNotes(entry, pool, rng, way) {
    const it = entry.item;
    switch (entry.section.tipo) {
      case 'pares': {
        const explain = `${it.termino} = ${it.definicion}`;
        if (way === 0) {
          return assemble(entry, rng, `What does “${it.termino}” mean?`, it.definicion,
            candidates(entry, pool, (i) => i.definicion, (i) => i.termino), explain, true);
        }
        return assemble(entry, rng, `Which expression means “${it.definicion}”?`, it.termino,
          candidates(entry, pool, (i) => i.termino, (i) => i.termino), explain, true);
      }
      case 'antonimos':
        if (way === 0) {
          return assemble(entry, rng, `What is the opposite of “${it.positivo}”?`, it.negativo,
            candidates(entry, pool, (i) => i.negativo, (i) => i.positivo), `${it.positivo} ↔ ${it.negativo}`, true);
        }
        return assemble(entry, rng, `“${it.negativo}” is the opposite of…`, it.positivo,
          candidates(entry, pool, (i) => i.positivo, (i) => i.positivo), `${it.positivo} ↔ ${it.negativo}`, true);
      case 'colocaciones': {
        const options = (entry.section.opciones || ['do', 'make']).slice();
        return {
          kind: 'kahoot', itemIds: [it.id], prompt: `___ ${it.resto}`, options,
          answer: options.indexOf(it.verbo), explain: `${it.verbo} ${it.resto}`,
        };
      }
      case 'tabla': {
        const comp = way === 0;
        const field = comp ? 'comparativo' : 'superlativo';
        const groups = candidates(entry, pool, (i) => i[field], (i) => i.base);
        // Traps first, so the answer cannot be found by logic alone: the other degree of the same
        // adjective (worse when asked for the superlative of "bad") and the regular-pattern mistake.
        groups.unshift(gen.formTraps(it, comp).map((text) => ({ text })));
        return assemble(entry, rng, `${comp ? 'Comparative' : 'Superlative'} of “${it.base}”`, it[field],
          groups, `${it.base} → ${it.comparativo} → ${it.superlativo}`);
      }
      case 'regla': {
        const punto = it.puntos[way];
        return assemble(entry, rng, `Which one does this describe: “${punto}”?`, it.titulo,
          candidates(entry, pool, (i) => i.titulo, (i) => i.id, true), `${it.titulo}: ${it.formula}`);
      }
      case 'estructura':
        if (way === 0) {
          // By purpose: same-purpose formulas are excluded from the options, so only one fits.
          return assemble(entry, rng, `Which structure fits: “${it.proposito}”?`, it.formula,
            candidates(entry, pool, (i) => i.formula, (i) => i.proposito), `${it.proposito}: ${it.formula}`);
        }
        return assemble(entry, rng, `Which structure is used in: “${gen.firstSentence(it.ejemplo)}”?`, it.formula,
          candidates(entry, pool, (i) => i.formula, (i) => i.id), `${it.proposito}: ${it.formula}`);
      default:
        return null;
    }
  }

  // Complete-the-sentence questions from the extra bank.
  function fromExtra(entry, pool, rng) {
    const it = entry.item;
    const section = entry.section;
    const out = [];
    gen.extraOf(it).forEach((x, i) => {
      out.push({
        vid: `${it.id}:e${i}`,
        make: () => {
          const answer = x.answers[0];
          let wrong = x.wrong;
          if (!wrong.length && section.tipo === 'colocaciones') wrong = section.opciones.filter((o) => o !== answer);
          const field = section.tipo === 'antonimos' ? 'negativo' : 'termino';
          const groups = wrong.length
            ? [wrong.map((text) => ({ text }))]
            : candidates(entry, pool, (o) => o[field], (o) => o.id, true);
          // The positive form is the tempting mistake for its own opposite.
          if (!x.wrong.length && section.tipo === 'antonimos') groups.unshift([{ text: it.positivo }]);
          return assemble(entry, rng, x.text, answer, groups, `${x.full}\n${gen.summary(entry)}`);
        },
      });
    });
    return out;
  }

  const WAYS = { pares: 2, antonimos: 2, colocaciones: 1, tabla: 2, estructura: 2 };

  gen.kahoot = function (entries, pool, rng, used) {
    const out = [];
    for (const entry of entries) {
      if (entry.section.soloHuecos) continue; // tenses are only typed into gaps
      const tipo = entry.section.tipo;
      const n = tipo === 'regla' ? entry.item.puntos.length : WAYS[tipo] || 0;
      const variants = [];
      for (let way = 0; way < n; way++) variants.push({ vid: `${entry.item.id}:n${way}`, make: () => fromNotes(entry, pool, rng, way) });
      variants.push(...fromExtra(entry, pool, rng));
      if (!variants.length) continue;
      out.push(...gen.pickVariants(variants, 1, rng, used));
    }
    return out;
  };
})(globalThis);
