(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const gen = (FCE.gen = FCE.gen || {});

  // Extra practice sentences (data/extra-*.js). One string per sentence:
  //   "I {{was sleeping}} (sleep) when it rang.|slept|had slept"
  // {{answer}} is the gap ("a/b" = both right; there may be two gaps), "|" separates wrong options,
  // a leading "*" means multiple choice only (it cannot be typed without seeing the options).
  // A last part "@2 clue" says why: use (or rule point) number 2, shown after answering. "@ clue" has no number.
  gen.parseWhy = function (part) {
    const m = String(part || '').match(/^@(\d*)\s*(.*)$/);
    return m ? { use: m[1] === '' ? null : Number(m[1]), clue: m[2] } : null;
  };

  gen.parseExtra = function (line) {
    const choiceOnly = line[0] === '*';
    const [sentence, ...rest] = (choiceOnly ? line.slice(1) : line).split('|');
    const wrong = rest.filter((part) => part[0] !== '@');
    const why = gen.parseWhy(rest.find((part) => part[0] === '@'));
    const gaps = [];
    const text = sentence.replace(/\{\{(.+?)\}\}/g, (_, g) => {
      gaps.push(g.split('/'));
      return '___';
    });
    if (!gaps.length) throw new Error('extra sentence without {{gap}}: ' + line);
    let combos = [[]];
    for (const g of gaps) combos = combos.flatMap((c) => g.map((v) => [...c, v]));
    let n = 0;
    return {
      text,
      full: sentence.replace(/\{\{.+?\}\}/g, () => gaps[n++][0]).replace(/\s*\([^)]*\)/g, ''),
      answers: combos.map((c) => c.join(', ')),
      wrong,
      choiceOnly,
      why,
    };
  };

  gen.extraOf = function (item) {
    return ((FCE.extra || {})[item.id] || []).map(gen.parseExtra);
  };

  // Rotation: of all the ways of asking about something, take the n shown least often (ties at random).
  gen.pickVariants = function (variants, n, rng, used) {
    const count = used || (() => 0);
    return rng.shuffle(variants)
      .map((v) => ({ v, c: count(v.vid) }))
      .sort((a, b) => a.c - b.c)
      .slice(0, n)
      .map(({ v }) => Object.assign({}, v.make(), { vids: [v.vid] }));
  };
})(globalThis);
