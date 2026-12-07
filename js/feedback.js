// What to say after an answer: the verdict, the right answer and the rule of the notes behind it.
// Pure data in, pure data out (js/ui/feedback-ui.js draws it).
(function (root) {
  const FCE = (root.FCE = root.FCE || {});

  const SIGN = { pos: 'affirmative', neg: 'negative', q: 'question' };
  let byId = null;

  function lookup(id) {
    if (!byId) byId = new Map(FCE.gen.allEntries().map((e) => [e.item.id, e]));
    return byId.get(id);
  }

  // "We {{bought}} (buy) it" -> plain and highlighted pieces, without the "(verb)" hint.
  function pieces(text, answers) {
    const out = [];
    text.split('___').forEach((part, i, all) => {
      const plain = part.replace(/\s*\([^)]*\)/g, '');
      if (plain) out.push({ t: plain });
      if (i < all.length - 1) out.push({ t: answers[i] || '', hit: true });
    });
    return out;
  }

  function fromHueco(hueco) {
    const answers = [];
    const text = hueco.replace(/\{\{(.+?)\}\}/g, (_, g) => {
      answers.push(g.split('/')[0]);
      return '___';
    });
    return pieces(text, answers);
  }

  // The sentence that was asked (found through the variant id) and why it takes that answer.
  function context(q, { item: it, section }) {
    const vid = (q.vids || [])[0] || '';
    const [, way, n] = vid.slice(it.id.length).match(/^:([a-z])(\d*)$/) || [];
    const i = Number(n);
    const own = () => FCE.gen.parseWhy(it.porque);
    if (section.tipo === 'colocaciones' && way !== 'e' && way !== 'g' && way !== 's') {
      return { sentence: [{ t: it.verbo, hit: true }, { t: ' ' + it.resto }] };
    }
    if (way === 'e' || way === 'g' || way === 's') {
      const x = FCE.gen.extraOf(it)[i];
      if (x) return { sentence: pieces(x.text, x.answers[0].split(', ')), why: x.why, hint: (x.text.match(/\(([^)]*)\)/) || [])[1] };
    }
    if (q.kind === 'reorder' && !q.formulaOnly) {
      const extra = i > 0 ? ((FCE.extraReorder || {})[it.id] || [])[i - 1] : null;
      return { sentence: [{ t: q.solution.join(' ') }], why: extra ? FCE.gen.parseWhy(extra.split('|')[1]) : own() };
    }
    if (q.kind === 'gapfill' && it.hueco) {
      return { sentence: fromHueco(it.hueco), why: own(), hint: (it.hueco.match(/\(([^)]*)\)/) || [])[1] };
    }
    if (q.kind === 'kahoot' && way === 'n' && i === 1 && section.tipo === 'estructura') {
      return { sentence: [{ t: FCE.gen.firstSentence(it.ejemplo) }], why: own() };
    }
    if (section.tipo === 'regla' && way === 'n') return { why: { use: i, clue: '' } };
    return {};
  }

  // The verb behind a "(go)" hint, when the answer uses its past or its participle.
  function verbLine(hint, answer) {
    if (!hint || !answer) return '';
    const base = hint.split('/').pop().trim();
    const last = answer.split(' ').pop().toLowerCase();
    const verb = lookup('t0-v-' + base);
    if (verb) {
      const { past, participle } = verb.item;
      const used = [...past.split('/'), ...participle.split('/')].includes(last);
      return used ? `${base} → ${past} → ${participle} (irregular)` : '';
    }
    return /ed$/.test(last) && last !== base && base !== 'use' ? `${base} → ${last} (regular, -ed)` : '';
  }

  function ruleFor(entry, ctx, answer) {
    const { item: it, section } = entry;
    const why = ctx.why || null;
    const clue = (why && why.clue) || '';
    switch (section.tipo) {
      case 'pares':
        return { topic: section.titulo, key: it.termino, value: it.definicion, mark: '=' };
      case 'antonimos':
        return { topic: 'Opposites', key: it.positivo, value: it.negativo, mark: '↔' };
      case 'colocaciones': {
        if (!it.nota) return { topic: section.titulo, key: it.verbo, value: it.resto, mark: '+' };
        const exception = it.nota.includes('exception');
        const group = section.items.filter((o) => o.nota === it.nota).map((o) => o.resto);
        const night = section.items.find((o) => o.nota && o.nota.includes('exception'));
        const rule = { topic: section.titulo, key: it.verbo, value: exception ? it.resto : it.nota.replace(/^\w+ \+ /, ''), mark: '→' };
        if (exception) {
          rule.use = 'Exception to “in” + part of a day';
          rule.careful = 'in the morning, in the afternoon, in the evening';
        } else {
          rule.group = group.join(', ');
          if (it.nota === 'in + part of a day' && night) rule.careful = `${night.verbo} ${night.resto}`;
        }
        return rule;
      }
      case 'tabla': {
        const nota = it.nota || '';
        const line = nota && (section.intro || []).find((l) => l.toLowerCase().startsWith(nota.toLowerCase()));
        const group = section.items.filter((o) => o.id !== it.id && o.nota === it.nota).map((o) => `${o.base} → ${o.comparativo}`);
        return {
          topic: nota ? `${section.titulo}: ${nota}` : section.titulo,
          key: it.base, value: `${it.comparativo} → ${it.superlativo}`, mark: '→',
          use: line || '', group: group.slice(0, 3).join(', '),
        };
      }
      case 'regla': {
        const idx = why && why.use !== null ? why.use : null;
        const other = section.items.find((o) => o.id !== it.id);
        return {
          topic: it.titulo, key: it.formula,
          use: idx === null ? it.puntos.join(' ') : it.puntos[idx],
          clue,
          verb: verbLine(ctx.hint, answer),
          compare: other ? `${other.titulo}: ${other.puntos[idx || 0]}` : '',
        };
      }
      case 'estructura': {
        const use = why && why.use !== null && section.usos ? section.usos[why.use] : null;
        return {
          topic: it.signo ? `${section.titulo} (${SIGN[it.signo]})` : it.proposito,
          key: it.formula,
          use: use ? use.uso : '',
          clue,
          verb: it.signo ? verbLine(ctx.hint, answer) : '',
          example: ctx.sentence ? '' : it.ejemplo,
        };
      }
      case 'verbos':
        return { topic: section.titulo, key: it.base, value: `${it.past} → ${it.participle}`, mark: '→' };
      default:
        return null;
    }
  }

  function matchView(q, ok, links) {
    const text = (list, id) => (list.find((x) => x.id === id) || {}).text || '';
    const rules = [];
    const seen = new Set();
    const pairs = q.left.map((l) => {
      const yours = links && links[l.id];
      const right = q.pairs[l.id];
      const good = yours === right;
      if (!good && !ok) {
        const [id, point] = l.id.split('#');
        const entry = lookup(id);
        // For vocabulary the right pair already says everything there is to say.
        if (entry && !['pares', 'antonimos'].includes(entry.section.tipo)) {
          const rule = ruleFor(entry, point === undefined ? {} : { why: { use: Number(point), clue: '' } }, '');
          const key = [rule.topic, rule.key, rule.value, rule.use].join('|');
          if (!seen.has(key)) { seen.add(key); rules.push(rule); }
        }
      }
      return { left: l.text, right: text(q.right, right), yours: good || !yours ? '' : text(q.right, yours), ok: good };
    });
    return { ok, pairs, rules };
  }

  const answerOf = {
    kahoot: (q) => q.options[q.answer],
    gapfill: (q) => q.answers[0],
    reorder: (q) => q.solution.join(' '),
    columns: (q) => q.solution.join(' → '),
  };

  // given: what was answered (text; for match, left id -> right id); null if nothing was.
  function build(q, ok, given) {
    if (q.kind === 'match') return matchView(q, ok, given);
    // The right structures are the whole correction: shown as in Theory.
    if (q.kind === 'forms') return { ok, title: q.title, forms: q.rows, rules: [] };
    const entry = lookup(q.itemIds[0]);
    const answer = answerOf[q.kind](q);
    if (!entry) return { ok, correct: answer, given: ok ? '' : given || '', sentence: null, rules: [], note: q.explain || '' };
    const ctx = q.kind === 'columns' ? {} : context(q, entry);
    const gaps = ctx.sentence ? ctx.sentence.filter((p) => p.hit).length : 0;
    const shown = (s) => (s && gaps > 1 ? s.split(', ').join(' … ') : s);
    const rule = ruleFor(entry, ctx, answer);
    return {
      ok,
      correct: shown(answer),
      given: ok ? '' : shown(given || ''),
      // A structure built from its own pieces is the rule itself: no sentence to repeat.
      sentence: q.formulaOnly ? null : ctx.sentence || null,
      rules: rule ? [rule] : [],
    };
  }

  FCE.feedback = { build };
})(globalThis);
