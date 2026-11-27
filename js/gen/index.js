(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const gen = (FCE.gen = FCE.gen || {});

  // Which exercise kinds each content tipo can produce (spec §6).
  gen.SUPPORT = {
    pares: ['kahoot', 'match', 'gapfill'],
    antonimos: ['kahoot', 'match', 'gapfill'],
    colocaciones: ['gapfill', 'match', 'kahoot'],
    tabla: ['kahoot', 'gapfill'],
    regla: ['kahoot', 'match'],
    estructura: ['kahoot', 'match', 'gapfill', 'reorder'],
    verbos: ['columns'],
  };

  // Entry = { item, section }: one per study item, in notebook order.
  gen.allEntries = function () {
    const out = [];
    for (const tema of FCE.temas || []) {
      for (const section of tema.secciones) {
        for (const item of section.items) out.push({ item, section });
      }
    }
    return out;
  };

  // One-line reminder of what an item says, for the feedback sheet.
  gen.summary = function ({ item: it, section }) {
    switch (section.tipo) {
      case 'pares': return `${it.termino} = ${it.definicion}`;
      case 'antonimos': return `${it.positivo} ↔ ${it.negativo}`;
      case 'colocaciones': return `${it.verbo} ${it.resto}`;
      case 'tabla': return `${it.base} → ${it.comparativo} → ${it.superlativo}`;
      case 'regla': return `${it.titulo}: ${it.formula}`;
      case 'estructura': return `${it.proposito}: ${it.formula}`;
      default: return '';
    }
  };

  // Examples may hold several sentences separated by " / "; exercises use the first.
  gen.firstSentence = function (text) {
    return String(text).split(' / ')[0].trim();
  };
})(globalThis);
