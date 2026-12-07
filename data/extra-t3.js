// Extra practice sentences for unit 3. NOT part of the class notes: written to vary the exercises.
// Format: see js/gen/extra.js.
(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const extra = (FCE.extra = FCE.extra || {});
  Object.assign(extra, {
    // Forms

    // Used to / get used to / be used to (the gap is the expression plus its verb)
    't3-ut-used-to': [
      '*When I was a child, I {{used to}} climb trees.|get used to|am used to|use to',
      '*This town {{used to}} be very quiet.|is used to|gets used to|use to',
      '*We {{used to}} spend every August at the beach.|are used to|get used to|were used',
    ],
    't3-ut-get-used-to': [
      '*It took me months to {{get used to}} driving on the left.|used to|be used|use to',
      '*Don’t worry, you will soon {{get used to}} getting up early.|used to|use to|get use',
      '*She is slowly {{getting used to}} living alone.|used to|using to|get used to',
    ],
    't3-ut-be-used-to': [
      '*I {{am used to}} working at night, so it doesn’t bother me.|used to|use to|get use to',
      '*He grew up in Norway, so he {{is used to}} the cold.|used to|uses to|is use to',
      '*We {{are used to}} having a noisy house.|used to|use to|are use to',
    ],
  });

  // Prepositions of time: one new sentence for each example of the notes (wrong options are in/on/at).
  const prep = {
    'in-the-morning': 'I always feel more awake {{in}} the morning.',
    'in-the-afternoon': 'We usually have a short break {{in}} the afternoon.',
    'in-the-evening': 'My parents like to go for a walk {{in}} the evening.',
    'in-the-last-week-of-october': 'The exams are {{in}} the last week of October.',
    'in-the-autumn-term': 'We start the new project {{in}} the autumn term.',
    'in-march': 'Her course finishes {{in}} March.',
    'in-april': 'It often rains a lot {{in}} April.',
    'in-1656': 'The old bridge was built {{in}} 1656.',
    'in-1973': 'My uncle was born {{in}} 1973.',
    'in-2002': 'They opened their first shop {{in}} 2002.',
    'in-winter': 'The lake sometimes freezes {{in}} winter.',
    'in-spring': 'The garden looks wonderful {{in}} spring.',
    'in-summer': 'We swim in the sea every day {{in}} summer.',
    'in-the-1960s': 'The Beatles became famous {{in}} the 1960s.',
    'in-the-nineties': 'Mobile phones became common {{in}} the nineties.',
    'in-the-18th-century': 'That palace dates from a time of great change {{in}} the 18th century.',
    'in-the-21st-century': 'Technology has changed enormously {{in}} the 21st century.',
    'on-monday': 'I have a meeting {{on}} Monday.',
    'on-friday': 'Shall we go out {{on}} Friday?',
    'on-22nd-november': 'The concert is {{on}} 22nd November.',
    'on-my-birthday': 'I never work {{on}} my birthday.',
    'on-this-day-200-years-ago': 'The museum first opened its doors {{on}} this day 200 years ago.',
    'on-that-day': 'Nobody could have imagined what would happen {{on}} that day.',
    'on-wednesday-afternoon': 'The library is closed {{on}} Wednesday afternoon.',
    'on-saturday-morning': 'We go to the market {{on}} Saturday morning.',
    'on-new-year-s-eve': 'There are fireworks in the square {{on}} New Year’s Eve.',
    'at-six-o-clock': 'The alarm goes off {{at}} six o’clock.',
    'at-half-past-two': 'My class starts {{at}} half past two.',
    'at-3-30': 'The train leaves {{at}} 3:30.',
    'at-midnight': 'Cinderella had to leave {{at}} midnight.',
    'at-breakfast': 'We talked about the trip {{at}} breakfast.',
    'at-the-weekend': 'What do you usually do {{at}} the weekend?',
    'at-bedtime': 'I read my son a story {{at}} bedtime.',
    'at-break-time': 'The children play football {{at}} break time.',
    'at-that-time': 'I was living in Dublin {{at}} that time.',
    'at-the-beginning-of-the-week': 'The boss sends the timetable {{at}} the beginning of the week.',
    'at-the-end-of-the-day': 'She tidies her desk {{at}} the end of the day.',
    'at-night': 'Owls hunt {{at}} night.',
  };
  for (const key of Object.keys(prep)) extra[`t3-prep-${key}`] = [prep[key]];
})(globalThis);
