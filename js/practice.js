(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const KINDS = ['kahoot', 'match', 'gapfill', 'reorder', 'columns', 'forms'];

  function itemsOf(sectionIds) {
    const wanted = new Set(sectionIds);
    return FCE.gen.allEntries().filter((e) => wanted.has(e.section.id));
  }

  function generate(kind, entries, rng, used) {
    const pool = FCE.gen.allEntries();
    if (kind === 'match') return FCE.gen.match(entries, pool, rng, undefined, used);
    return FCE.gen[kind](entries, pool, rng, used);
  }

  // Kinds an item can really produce: its tipo's kinds, plus gap-fill / reorder for rules whose
  // example sentence is complete (a rule without an example only supports kahoot and match).
  function kindsOf(e) {
    // soloHuecos (the tenses): only typing the verb into a sentence.
    if (e.section.soloHuecos) return ['gapfill'];
    const kinds = FCE.gen.SUPPORT[e.section.tipo].slice();
    if (e.section.tipo === 'regla') {
      if (e.item.hueco) kinds.push('gapfill');
      if (e.item.ejemplo && !e.item.ejemplo.includes('…')) kinds.push('reorder');
    }
    return kinds;
  }

  // Mixto: each item gets one of its supported kinds, least-used first, so every kind shows up.
  function assignMixed(entries, rng) {
    const count = Object.fromEntries(KINDS.map((k) => [k, 0]));
    const assigned = new Map(KINDS.map((k) => [k, []]));
    for (const e of rng.shuffle(entries)) {
      const options = kindsOf(e);
      const min = Math.min(...options.map((k) => count[k]));
      const kind = rng.pick(options.filter((k) => count[k] === min), 1)[0];
      count[kind]++;
      assigned.get(kind).push(e);
    }
    // A match group needs at least two items of a section. For a lone one, pull a sibling that
    // supports match into the group; if there is none, move the lone one to kahoot.
    const perSection = {};
    for (const e of assigned.get('match')) perSection[e.section.id] = (perSection[e.section.id] || 0) + 1;
    for (const e of [...assigned.get('match')]) {
      if (perSection[e.section.id] !== 1) continue;
      let sibling = null;
      for (const [kind, list] of assigned) {
        if (kind === 'match') continue;
        sibling = list.find((x) => x.section.id === e.section.id && FCE.gen.SUPPORT[x.section.tipo].includes('match'));
        if (sibling) {
          assigned.set(kind, list.filter((x) => x !== sibling));
          break;
        }
      }
      if (sibling) {
        assigned.get('match').push(sibling);
        perSection[e.section.id] = 2;
      } else {
        assigned.set('match', assigned.get('match').filter((x) => x !== e));
        assigned.get('kahoot').push(e);
      }
    }
    return assigned;
  }

  // A short practice with tenses in it: the subtopics take turns, so the many sentences of one do not
  // crowd out the rest. Tense sentences keep their order (least seen first).
  function takeTurns(questions, entries, length, rng) {
    const sectionOf = new Map(entries.map((e) => [e.item.id, e.section]));
    const buckets = new Map();
    for (const q of questions) {
      const section = sectionOf.get(q.itemIds[0]);
      if (!buckets.has(section)) buckets.set(section, []);
      buckets.get(section).push(q);
    }
    const queues = rng.shuffle([...buckets]).map(([section, list]) => (section.soloHuecos ? list.slice() : rng.shuffle(list)));
    const out = [];
    while (out.length < length && queues.some((list) => list.length)) {
      for (const list of queues) if (list.length && out.length < length) out.push(list.shift());
    }
    return rng.shuffle(out);
  }

  function build(opts) {
    const rng = FCE.rng.make(opts.seed === undefined ? Date.now() : opts.seed);
    const entries = opts.itemIds
      ? FCE.gen.allEntries().filter((e) => opts.itemIds.includes(e.item.id))
      : itemsOf(opts.sectionIds);
    if (!entries.length) return [];
    let questions = [];
    if (opts.kind === 'mixto') {
      for (const [kind, es] of assignMixed(entries, rng)) if (es.length) questions.push(...generate(kind, es, rng, opts.used));
    } else {
      questions = generate(opts.kind, entries, rng, opts.used);
    }
    if (opts.length === 'all' || !opts.length) return rng.shuffle(questions);
    if (entries.some((e) => e.section.soloHuecos)) return takeTurns(questions, entries, opts.length, rng);
    return rng.shuffle(questions).slice(0, opts.length);
  }

  function kindsFor(sectionIds) {
    const entries = itemsOf(sectionIds);
    const rng = FCE.rng.make(1);
    return KINDS.filter((k) => generate(k, entries, rng).length > 0);
  }

  // A structure (Comparison expressions) must be explained before it is asked: the structure entries
  // a question is about (empty when it is not about any). Tenses are never explained: that is Theory.
  function teachEntries(q) {
    const ids = new Set(q.itemIds);
    return FCE.gen.allEntries().filter((e) => e.section.tipo === 'estructura' && !e.section.soloHuecos && ids.has(e.item.id));
  }

  FCE.practice = { build, itemsOf, kindsFor, teachEntries, KINDS };
})(globalThis);
