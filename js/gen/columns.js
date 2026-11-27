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
})(globalThis);
