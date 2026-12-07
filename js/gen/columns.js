(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const gen = (FCE.gen = FCE.gen || {});

  // One question per irregular verb: its three forms, shuffled, to be put in their columns.
  gen.columns = function (entries, pool, rng) {
    return entries
      .filter((e) => e.section.tipo === 'verbos')
      .map(({ item: it }) => {
        const solution = [it.base, it.past, it.participle];
        let forms = rng.shuffle(solution);
        // Never hand the answer over already in order (unless all three forms are the same word).
        for (let i = 0; i < 30 && forms.join('|') === solution.join('|') && new Set(solution).size > 1; i++) forms = rng.shuffle(solution);
        return { kind: 'columns', itemIds: [it.id], forms, solution, explain: `${it.base} → ${it.past} → ${it.participle}` };
      });
  };

  // "Did + subject + infinitive?" -> its pieces; the question mark stays written on the page.
  const piecesOf = (formula) => formula.replace(/\?$/, '').split(' + ');

  // One question per tense: fill in its affirmative, negative and question structures, as in Theory.
  gen.forms = function (entries, pool, rng) {
    const tenses = new Map();
    for (const { item: it, section } of entries) {
      if (!section.soloHuecos) continue;
      // Present Perfect keeps its three forms inside one item; the other tenses have one item per form.
      const key = it.formas ? it.id : section.id;
      if (!tenses.has(key)) tenses.set(key, { title: it.formas ? it.titulo : section.titulo, itemIds: [], rows: [] });
      const tense = tenses.get(key);
      tense.itemIds.push(it.id);
      for (const f of it.formas || [it]) tense.rows.push({ signo: f.signo, pieces: piecesOf(f.formula) });
    }
    const everyPiece = [...new Set(pool
      .filter((e) => e.section.soloHuecos)
      .flatMap((e) => e.item.formas || [e.item])
      .flatMap((f) => piecesOf(f.formula)))];
    return [...tenses.values()].map(({ title, itemIds, rows }) => {
      const own = [...new Set(rows.flatMap((r) => r.pieces))];
      const traps = rng.pick(everyPiece.filter((x) => !own.includes(x)), 5);
      const options = [...own, ...traps].sort((a, b) => a.localeCompare(b, 'en'));
      return { kind: 'forms', itemIds, title, rows, options, explain: title };
    });
  };
})(globalThis);
