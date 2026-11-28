(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  FCE.temas = FCE.temas || [];

  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // signo: affirmative (pos), negative (neg) or question (q), from the end of the key
  const F = (key, fuente, proposito, formula, ejemplo, hueco) => ({ id: 't3-form-' + key, signo: key.split('-')[1], proposito, formula, ejemplo, hueco, fuente, porque: porque['t3-form-' + key] });
  // Why the notes' example takes that tense: "@<index of the use> clue".
  const porque = {
    't3-form-ps-pos': "@0 “last year” is a finished time.",
    't3-form-ps-neg': "@0 “last year” is a finished time.",
    't3-form-ps-q': "@0 “last year” is a finished time.",
    't3-form-pc-pos': "@0 “at 8pm” is a specific moment: dinner was in progress.",
    't3-form-pc-neg': "@0 “at 8pm” is a specific moment in the past.",
    't3-form-pc-q': "@0 “at 8pm” is a specific moment in the past.",
    't3-form-ut-pos': "@ “every Saturday” was a habit that is no longer true.",
    't3-form-ut-neg': "@ A past habit. After “didn't” it is “use”, without -d.",
    't3-form-pp-pos': "@0 Completed before another past moment.",
    't3-form-pp-neg': "@0 Not completed before another past moment.",
    't3-form-pp-q': "@0 It asks if it was completed before another past moment.",
    't3-form-ppc-pos': "@0 It focuses on how long, up to another past moment.",
    't3-form-ppc-neg': "@0 It focuses on the activity up to another past moment.",
    't3-form-ppc-q': "@0 It asks about the activity up to another past moment.",
  };
  const formas = [
    F('ps-pos', 1, 'Past Simple: affirmative', 'subject + regular verb-ed / irregular verb',
      'I visited London last year.', 'I {{visited}} (visit) London last year.'),
    F('ps-neg', 1, 'Past Simple: negative', "subject + didn't + infinitive",
      "I didn't visit London last year.", "I {{didn't visit}} (not / visit) London last year."),
    F('ps-q', 1, 'Past Simple: question', 'Did + subject + verb …?',
      'Did you visit London last year?', '{{Did}} you {{visit}} (visit) London last year?'),
    F('pc-pos', 1, 'Past Continuous: affirmative', 'subject + was/were + verb-ing',
      'I was having dinner at 8pm.', 'I {{was having}} (have) dinner at 8pm.'),
    F('pc-neg', 1, 'Past Continuous: negative', "subject + wasn't/weren't + verb-ing",
      "I wasn't having dinner at 8pm.", "I {{wasn't having}} (not / have) dinner at 8pm."),
    F('pc-q', 1, 'Past Continuous: question', 'Was/Were + subject + verb-ing …?',
      'Were you having dinner at 8pm?', '{{Were}} you {{having}} (have) dinner at 8pm?'),
    F('ut-pos', 1, 'Used to: affirmative', 'subject + used to + infinitive',
      'I used to play football every Saturday.', 'I {{used to play}} (play) football every Saturday.'),
    F('ut-neg', 1, 'Used to: negative', "subject + didn't use to + infinitive",
      "I didn't use to play football.", "I {{didn't use to play}} (not / play) football."),
    F('pp-pos', 3, 'Past Perfect Simple: affirmative', 'subject + had + past participle',
      'She had finished.', 'She {{had finished}} (finish).'),
    F('pp-neg', 3, 'Past Perfect Simple: negative', "subject + hadn't + past participle",
      "She hadn't finished.", "She {{hadn't finished}} (not / finish)."),
    F('pp-q', 3, 'Past Perfect Simple: question', 'Had + subject + past participle?',
      'Had she finished?', '{{Had}} she {{finished}} (finish)?'),
    F('ppc-pos', 3, 'Past Perfect Continuous: affirmative', 'subject + had been + verb-ing',
      'She had been working.', 'She {{had been working}} (work).'),
    F('ppc-neg', 3, 'Past Perfect Continuous: negative', "subject + hadn't been + verb-ing",
      "She hadn't been working.", "She {{hadn't been working}} (not / work)."),
    F('ppc-q', 3, 'Past Perfect Continuous: question', 'Had + subject + been + verb-ing?',
      'Had she been working?', '{{Had}} she {{been working}} (work)?'),
  ];

  // Uses of each tense: theory only, no questions are asked about them.
  const U = (uso, ejemplo) => ({ uso, ejemplo });
  const usos = {
    pastSimple: [
      U('Completed actions at a specific time in the past', 'I visited London last year.'),
      U('A sequence of actions, one after another', 'She got up, had a shower and left.'),
      U('Past habits', 'I played football every Saturday as a child.'),
      U('Past states', 'He lived in Madrid for five years.'),
      U('A short action that interrupts a longer one', 'I was sleeping when the phone rang.'),
    ],
    pastContinuous: [
      U('An action in progress at a specific moment in the past', 'At 8pm I was having dinner.'),
      U('A longer action interrupted by a shorter one', 'I was sleeping when the phone rang.'),
      U('Two actions happening at the same time', 'While I was cooking, he was studying.'),
      U('Setting the scene in a story', 'The sun was shining and the birds were singing.'),
      U('Annoying repeated habits (with “always”)', 'He was always losing his keys.'),
      U("Plans that changed or didn't happen", 'I was going to call you, but I forgot.'),
    ],
    pastPerfect: [
      U('An action completed before another past action', 'When I arrived, the film had started.'),
      U('An action completed before a specific time in the past', 'By 2010, he had written three books.'),
      U('Experiences up to a moment in the past', 'I had never seen snow before that trip.'),
      U('States that continued up to a moment in the past (with state verbs)', 'I had known her for years when she moved.'),
      U('Third conditional and wishes about the past', 'If I had studied, I would have passed.'),
    ],
    pastPerfectContinuous: [
      U('How long an action had been in progress before another past moment', 'I had been waiting for two hours when the bus arrived.'),
      U('The cause of a past situation or result', 'He was tired because he had been running.'),
    ],
  };

  const tense = (id, titulo, prefix, uses) => ({
    id: 't3-' + id, titulo, grupo: 'gramatica', tipo: 'estructura', usos: uses,
    items: formas.filter((f) => f.id.startsWith(`t3-form-${prefix}-`)),
  });

  const usedTo = [
    ['used-to', 'used to', 'solía (+ infinitive)'],
    ['get-used-to', 'get used to', 'acostumbrarse (+ verb-ing)'],
    ['be-used-to', 'be used to', 'estar acostumbrado (+ verb-ing)'],
  ].map(([key, termino, definicion]) => ({ id: 't3-ut-' + key, termino, definicion, fuente: 1 }));

  // in / on / at: every example of the notes' three tables, under its category.
  const prep = (verbo, fuente, groups) =>
    groups.flatMap(([nota, restos]) => restos.map((resto) => ({ id: `t3-prep-${verbo}-${slug(resto)}`, verbo, resto, nota: `${verbo} + ${nota}`, fuente })));

  const prepositions = [
    ...prep('in', 2, [
      ['part of a day', ['the morning', 'the afternoon', 'the evening']],
      ['a week or more', ['the last week of October', 'the autumn term']],
      ['month', ['March', 'April']],
      ['year', ['1656', '1973', '2002']],
      ['season', ['winter', 'spring', 'summer']],
      ['decade', ['the 1960s', 'the nineties']],
      ['century', ['the 18th century', 'the 21st century']],
    ]),
    ...prep('on', 2, [
      ['day of the week', ['Monday', 'Friday']],
      ['date', ['22nd November']],
      ['special or particular day', ['my birthday', 'this day 200 years ago', 'that day']],
      ['day + part of the day', ['Wednesday afternoon', 'Saturday morning', "New Year's Eve"]],
    ]),
    ...prep('at', 3, [
      ['clock time', ["six o'clock", 'half past two', '3:30', 'midnight']],
      ['meal', ['breakfast']],
      ['two or three days', ['the weekend']],
      ['expression with time', ['bedtime', 'break time', 'that time']],
      ['the end / beginning of', ['the beginning of the week', 'the end of the day']],
      ['exception to “in” + part of a day', ['night']],
    ]),
  ];

  FCE.temas.push({
    id: 't3',
    titulo: '3. Happy Holidays',
    secciones: [
      tense('past-simple', 'Past Simple', 'ps', usos.pastSimple),
      tense('past-continuous', 'Past Continuous', 'pc', usos.pastContinuous),
      tense('used-to-forms', 'Used to', 'ut'),
      {
        id: 't3-used-to', titulo: 'Used to / get used to / be used to', grupo: 'gramatica', tipo: 'pares', items: usedTo,
        intro: ["Negative of “used to”: subject + didn't use to + infinitive."],
      },
      {
        id: 't3-prepositions', titulo: 'Prepositions of time: in, on, at', grupo: 'gramatica', tipo: 'colocaciones', opciones: ['in', 'on', 'at'], items: prepositions,
      },
      tense('past-perfect', 'Past Perfect Simple', 'pp', usos.pastPerfect),
      tense('past-perfect-continuous', 'Past Perfect Continuous', 'ppc', usos.pastPerfectContinuous),
    ],
  });
})(globalThis);
