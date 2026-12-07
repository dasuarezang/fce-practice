(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const gen = (FCE.gen = FCE.gen || {});

  // Words in a different order from the solution (null if there is no other order).
  function scramble(solution, rng) {
    for (let attempt = 0; attempt < 30; attempt++) {
      const w = rng.shuffle(solution);
      if (w.join(' ') !== solution.join(' ')) return w;
    }
    return null;
  }

  gen.reorder = function (entries, pool, rng, used) {
    const out = [];
    for (const { item: it, section } of entries) {
      if (section.soloHuecos) continue;
      if (section.tipo !== 'estructura' && !(section.tipo === 'regla' && it.ejemplo)) continue;
      if (!it.ejemplo || it.ejemplo.includes('…')) continue; // never build exercises on illegible text
      // One sentence per item, in rotation between the notes' example and the extra ones.
      const sentences = [gen.firstSentence(it.ejemplo), ...((FCE.extraReorder || {})[it.id] || []).map((s) => s.split('|')[0])];
      const variants = sentences.map((sentence, i) => ({
        vid: `${it.id}:r${i}`,
        make: () => {
          const solution = sentence.split(/\s+/);
          return { kind: 'reorder', itemIds: [it.id], words: scramble(solution, rng), solution, purpose: section.tipo === 'estructura' ? it.proposito : undefined, explain: `${it.formula} — ${sentence}` };
        },
      }));
      const [question] = gen.pickVariants(variants, 1, rng, used);
      if (!question.words) continue;
      out.push(question);
      if (section.tipo === 'estructura') {
        // Second exercise: rebuild the structure itself from its tokens ("as + adjective + as").
        const fsol = it.formula.split(/\s+/);
        let fwords = null;
        for (let attempt = 0; attempt < 30 && !fwords; attempt++) {
          const w = rng.shuffle(fsol);
          if (w.join(' ') !== fsol.join(' ')) fwords = w;
        }
        if (fwords) out.push({ kind: 'reorder', itemIds: [it.id], words: fwords, solution: fsol, purpose: it.proposito, formulaOnly: true, explain: `${it.proposito}: ${it.formula}` });
      }
    }
    return out;
  };
})(globalThis);
