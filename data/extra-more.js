// Second batch of extra sentences, so no item runs short. NOT part of the class notes.
// Format: see js/gen/extra.js. These are added to the sentences of extra-t*.js.
(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const extra = (FCE.extra = FCE.extra || {});
  const add = (key, lines) => { extra[key] = (extra[key] || []).concat(lines); };
  const addAll = (prefix, map) => { for (const key of Object.keys(map)) add(prefix + key, map[key]); };

  // ---- Unit 1: phrasal verbs
  addAll('t1-pv-', {
    'hang-out': ['Where do your friends usually {{hang out}}?', 'I would rather {{hang out}} at home than go clubbing.'],
    'count-on': ['Whenever I move house, I can {{count on}} my brother to carry boxes.', 'You should not {{count on}} winning the lottery.'],
    'turn-into': ['Caterpillars eventually {{turn into}} butterflies.', 'They want to {{turn into}} a team that can win anything.'],
    'make-it-up': ['Is that a true story, or did you {{make it up}}?', 'He could not remember what happened, so he had to {{make it up}}.'],
    'carry-on': ['The teacher told us to {{carry on}} working in silence.', 'I cannot {{carry on}} like this without a holiday.'],
    'turn-up': ['What time do you think the band will {{turn up}}?', 'Not many people tend to {{turn up}} to the meetings.'],
  });

  // ---- Unit 1: adjectives
  addAll('t1-adj-', {
    anxious: ['Waiting for the test results made her very {{anxious}}.', 'He gets {{anxious}} whenever he has to speak in public.'],
    'bad-tempered': ['After a night without sleep I am usually {{bad-tempered}}.', 'The {{bad-tempered}} old man shouted at the children for laughing.'],
    bossy: ['Nobody wants to work with him because he is so {{bossy}}.', 'She sounds {{bossy}} when she gives everyone orders.'],
    bright: ['The {{bright}} little girl solved the puzzle before the adults.', 'He is {{bright}} enough to get into any university.'],
    considerate: ['Thank you for waiting for me; that was very {{considerate}}.', 'He is always {{considerate}} towards older people.'],
    dishonest: ['It would be {{dishonest}} to keep the money you found in that wallet.', 'He was sacked for being {{dishonest}} about his qualifications.'],
    enthusiastic: ['Our new coach is really {{enthusiastic}}, and it makes us want to train.', 'They gave us an {{enthusiastic}} welcome with cheers and applause.'],
    'hard-working': ['She got promoted because she is so {{hard-working}}.', 'Farmers have to be very {{hard-working}} during the harvest.'],
    impatient: ['Stop tapping the table; you look {{impatient}}.', 'Drivers become {{impatient}} when the traffic does not move.'],
    disappointed: ['I was {{disappointed}} that my best friend forgot my birthday.', 'The fans went home {{disappointed}} after losing the final.'],
    mature: ['She handled the argument in a very {{mature}} way.', 'Living on your own helps you become more {{mature}}.'],
    organised: ['Keep your notes {{organised}} and revising will be much easier.', 'He is very {{organised}}: everything on his desk has its place.'],
    polite: ['Children should learn to be {{polite}} to strangers.', 'She gave a {{polite}} smile and thanked us for coming.'],
    quiet: ['The library is the only {{quiet}} place in this building.', 'You are very {{quiet}} today. Is something wrong?'],
    reserved: ['My uncle is a {{reserved}} man who keeps his opinions to himself.', 'People think she is cold, but she is just {{reserved}}.'],
    responsible: ['Having a pet teaches children to be {{responsible}}.', 'We need a {{responsible}} adult to look after the keys.'],
    sensitive: ['He is a very {{sensitive}} boy and gets hurt easily.', 'She is too {{sensitive}} to watch sad films.'],
    unreliable: ['My old car is so {{unreliable}} that it often refuses to start.', 'We cannot trust that website; it is an {{unreliable}} source.'],
    wise: ['Asking for help was a {{wise}} decision.', 'The {{wise}} old woman knew exactly what to say.'],
    upset: ['Please do not be {{upset}}; it was only an accident.', 'He was so {{upset}} after the argument that he could not eat.'],
  });

  // ---- Unit 1: opposites
  addAll('t1-anto-', {
    considerate: ['Parking in front of someone else’s garage is very {{inconsiderate}}.', 'What an {{inconsiderate}} thing to do: you woke the baby!'],
    enthusiastic: ['I suggested going hiking, but he sounded {{unenthusiastic}}.', 'Her {{unenthusiastic}} answer showed that she did not want to come.'],
    organised: ['He is so {{disorganised}} that he often forgets his appointments.', 'The {{disorganised}} shelves made it impossible to find the file.'],
    responsible: ['Spending all your rent money on games is {{irresponsible}}.', 'An {{irresponsible}} owner left the dog in a hot car.'],
    concerned: ['Everyone else was worried, but she remained {{unconcerned}}.', 'He seemed {{unconcerned}} about losing his job.'],
    mature: ['Stop making silly noises; you are being {{immature}}.', 'His {{immature}} jokes annoy all his colleagues.'],
    polite: ['Interrupting people all the time is {{impolite}}.', 'It is considered {{impolite}} to arrive empty-handed there.'],
    sensitive: ['Asking her about the exam she had just failed was {{insensitive}}.', 'His {{insensitive}} comment made her cry.'],
  });

  // ---- Unit 1: do or make
  addAll('t1-dm-', {
    'do-an-activity': ['We always {{do}} an activity together on Fridays.|make', 'Have you {{done}} the activity on page ten?|made', 'The teacher asked us to {{do}} an activity about animals.|make'],
    'make-an-appointment': ['She {{made}} an appointment for Monday morning.|did', 'I am {{making}} an appointment with the bank.|doing', 'You have to {{make}} an appointment before you visit.|do'],
    'make-an-arrangement': ['I will {{make}} the arrangements for the trip.|do', 'They {{made}} an arrangement to meet once a month.|did', 'We are {{making}} arrangements for the wedding.|doing'],
    'make-the-bed': ['Please {{make}} the bed before you leave.|do', 'He has not {{made}} his bed all week.|done', 'I am {{making}} the bed with clean sheets.|doing'],
    'do-business': ['We do not {{do}} business on Sundays.|make', 'She has {{done}} business all over Europe.|made', 'They {{did}} a lot of business at the fair.|made'],
    'make-a-change': ['It is time to {{make}} a change in your routine.|do', 'We have {{made}} a few changes to the menu.|done', 'They are {{making}} changes to the timetable.|doing'],
    'make-a-choice': ['It is hard to {{make}} a choice with so much on offer.|do', 'You have {{made}} an excellent choice.|done', 'We all have to {{make}} choices in life.|do'],
    'do-the-cleaning': ['I hate {{doing}} the cleaning.|making', 'We {{did}} all the cleaning before the party.|made', 'Whose turn is it to {{do}} the cleaning?|make'],
    'do-a-course': ['I would like to {{do}} a cookery course.|make', 'He has {{done}} several computer courses.|made', 'Are you {{doing}} any courses this year?|making'],
    'make-a-decision': ['We cannot {{make}} a decision without more information.|do', 'The manager {{made}} the decision to close early.|did', 'I am not good at {{making}} decisions.|doing'],
    'make-an-effort': ['If you {{make}} an effort, you will pass.|do', 'She is {{making}} a real effort to eat healthily.|doing', 'He did not even {{make}} an effort to apologise.|do'],
    'make-an-excuse': ['Stop {{making}} excuses and start studying.|doing', 'I will {{make}} an excuse if I cannot go.|do', 'She {{made}} some excuse about the traffic.|did'],
    'do-an-exercise': ['We {{did}} a grammar exercise in class.|made', 'You should {{do}} more exercise.|make', 'I have already {{done}} that exercise.|made'],
    'do-a-favour': ['Can I ask you to {{do}} me a favour?|make', 'She is always {{doing}} favours for her neighbours.|making', 'I {{did}} him a favour and he never thanked me.|made'],
    'make-friends': ['He finds it difficult to {{make}} friends.|do', 'I have {{made}} lots of friends at university.|done', 'The new girl is already {{making}} friends.|doing'],
    'do-homework': ['She {{did}} her homework on the bus.|made', 'You can watch TV when you have {{done}} your homework.|made', 'He is {{doing}} his homework in his room.|making'],
    'do-housework': ['Nobody enjoys {{doing}} housework.|making', 'My brother never {{does}} any housework.|makes', 'We should all {{do}} our share of the housework.|make'],
    'make-an-impression': ['The film {{made}} a deep impression on me.|did', 'You only get one chance to {{make}} a first impression.|do', 'He is always trying to {{make}} an impression on his boss.|do'],
    'do-a-job': ['You have {{done}} a wonderful job.|made', 'The plumber {{did}} the job in half an hour.|made', 'She always {{does}} her job well.|makes'],
    'make-a-mistake': ['Try not to {{make}} the same mistake again.|do', 'I {{made}} a few spelling mistakes in my essay.|did', 'He is afraid of {{making}} mistakes when he speaks.|doing'],
    'make-money': ['They {{made}} a lot of money from that app.|did', 'It is not easy to {{make}} money as a student.|do', 'The shop is finally {{making}} money.|doing'],
    'make-a-noise': ['The children {{made}} a terrible noise.|did', 'Who is {{making}} that noise upstairs?|doing', 'The cat did not {{make}} a noise all night.|do'],
    'make-a-phone-call': ['I need to {{make}} a quick call before we leave.|do', 'He has {{made}} three phone calls already.|done', 'She is outside {{making}} a phone call.|doing'],
    'make-a-plan': ['We should {{make}} a study plan for the exam.|do', 'Have you {{made}} any plans for the summer?|done', 'They are {{making}} plans to move abroad.|doing'],
    'make-progress': ['She has {{made}} excellent progress this term.|done', 'We will never {{make}} progress if we argue.|do', 'The patient is {{making}} good progress.|doing'],
    'make-a-promise': ['He {{made}} a promise that he would call every week.|did', 'I never {{make}} promises I cannot keep.|do', 'Have you ever {{made}} a promise to yourself?|done'],
    'do-the-shopping': ['Could you {{do}} the shopping today?|make', 'I have already {{done}} the shopping.|made', 'She {{does}} the shopping online.|makes'],
    'do-a-sport': ['Everyone should {{do}} some kind of sport.|make', 'I used to {{do}} a lot of sport at school.|make', 'She {{does}} water sports every summer.|makes'],
    'do-work': ['I cannot {{do}} any work with that noise.|make', 'He has {{done}} a lot of work on the project.|made', 'Are you {{doing}} any work this weekend?|making'],
  });

  // ---- Unit 2: phrasal verbs
  addAll('t2-pv-', {
    'come-across': ['You often {{come across}} interesting people when you travel.', 'I hope I never {{come across}} a snake on this path.'],
    'come-along': ['I am taking the dog to the beach if you want to {{come along}}.', 'Another opportunity will {{come along}} soon.'],
    'come-up-against': ['Climbers may {{come up against}} very bad weather.', 'New laws often {{come up against}} public opposition.'],
    'count-on': ['I knew I could {{count on}} my team in a difficult moment.', 'Small charities cannot {{count on}} regular donations.', 'Can I {{count on}} your vote?'],
    'end-up': ['If you leave everything to the last minute, you will {{end up}} stressed.', 'Most of our old furniture will {{end up}} in the attic.'],
    'go-on': ['The strike could {{go on}} for several weeks.', 'How long did the party {{go on}}?'],
    'run-out-of': ['Hurry up, or the bakery will {{run out of}} bread.', 'We must not {{run out of}} time before the last question.'],
    'throw-yourself-into': ['A good way to learn is to {{throw yourself into}} the language.', 'You need to {{throw yourself into}} training if you want to win.'],
  });

  // ---- Unit 2: comparatives and irregular adjectives
  addAll('t2-comp-', {
    high: ['Prices are {{higher}} (high) this year than last year.|highest|more high|more higher', 'That is the {{highest}} (high) score anyone has ever got.|higher|most high|most highest'],
    small: ['A phone is {{smaller}} (small) than a laptop.|smallest|more small|more smaller', 'She chose the {{smallest}} (small) puppy of all.|smaller|most small|most smallest'],
    fat: ['This sandwich is {{fatter}} (fat) than my dictionary.|fater|more fat|fattest', 'He picked up the {{fattest}} (fat) book on the shelf.|fatest|most fat|fatter'],
    sad: ['She looked even {{sadder}} (sad) after the phone call.|sader|more sad|saddest', 'That is the {{saddest}} (sad) song I know.|sadest|most sad|sadder'],
    clever: ['My dog is {{cleverer/more clever}} (clever) than yours.|cleverest|most clever|more cleverer', 'It was the {{cleverest/most clever}} (clever) answer of the day.|cleverer|more clever|most cleverest'],
    narrow: ['The path gets {{narrower/more narrow}} (narrow) near the top.|narrowest|most narrow|more narrower', 'This is the {{narrowest/most narrow}} (narrow) part of the river.|narrower|more narrow|most narrowest'],
    experienced: ['The new teacher is {{more experienced}} (experienced) than the last one.|experienceder|most experienced|more experienceder', 'They sent their {{most experienced}} (experienced) engineer.|experiencedest|more experienced|most experiencedest'],
    inconvenient: ['An early flight is {{more inconvenient}} (inconvenient) than a late one.|inconvenienter|most inconvenient|more inconvenienter', 'That is the {{most inconvenient}} (inconvenient) bus stop in town.|inconvenientest|more inconvenient|most inconvenientest'],
  });

  // ---- Unit 2: comparison expressions
  addAll('t2-expr-', {
    'as-adj-as': ['Her bedroom is {{as}} big {{as}} our living room.|so, than|more, as|as, than', 'I am not sure the film is {{as}} good {{as}} people say.|more, as|as, than|so, than'],
    'not-so-adj-as': ['The weather today is {{not as/not so}} nice as yesterday.|not more|no as|not such', 'The second exam was {{not as/not so}} hard as the first.|not more|not than|no so', 'This hotel is {{not as/not so}} comfortable as the other one.|not than|not more|no as'],
    'less-least': ['This chair is {{less}} (opposite of more) comfortable than that one.|least|fewer|as', 'It was the {{least}} (opposite of most) expensive option.|less|lesser|fewer', 'The new route is {{less}} (opposite of more) dangerous than the old one.|least|lesser|fewer', 'He is the {{least}} (opposite of most) patient person I know.|less|fewer|lesser'],
    'as-adv-as': ['I tried to explain it {{as}} clearly {{as}} I could.|so, than|more, as|as, than', 'Nobody in the team works {{as}} hard {{as}} she does.|more, as|as, than|so, than'],
    'not-so-adv-as': ['I cannot swim {{as/so}} fast {{as}} my sister.|more, as|as, than|so, than', 'He did not answer {{as/so}} politely {{as}} we expected.|more, as|as, than|more, than'],
    'much-more': ['This sofa is {{much/far/a lot/considerably}} more comfortable than the old one.|very|so|too', 'Her flat is {{much/far/a lot/considerably}} bigger than mine.|very|more|too'],
    'not-nearly': ['The sequel is {{not nearly as}} exciting {{as}} the original.|not near so, as|nearly not as, than|not nearly, than'],
    'by-far': ['It is {{by far}} the cheapest option we have seen.|so far|as far|too far', 'He is {{by far}} the most talented student in the group.|so far|very|far from'],
    'one-of-the-most': ['She is {{one of the}} kindest people to work with.|one of|one from the|the one of', 'This is {{one of the}} most difficult puzzles to solve.|one of a|one from the|the one of'],
    slightly: ['The film was {{slightly/a bit/a little}} longer than I expected.|very|few|too', 'Today I feel {{slightly/a bit/a little}} better than yesterday.|very|few|so'],
    'not-quite': ['The food was {{not quite as}} good {{as}} last time.|not quite, than|quite not as, than|not quite so, than'],
  });

  // ---- Unit 3: used to
  addAll('t3-ut-', {
    'used-to': ['My grandparents {{used to}} live on a farm.|use to|are used to|get used to', 'I {{used to}} hate vegetables when I was five.|use to|am used to|get used to', 'She {{used to}} play the violin, but she gave it up.|use to|is used to|gets used to', 'We {{used to}} go camping every Easter.|use to|are used to|get used to'],
    'get-used-to': ['You will {{get used to}} the noise after a few days.|used to|use to|get use', 'I could not {{get used to}} eating dinner so late.|used to|be used|use to', 'It is hard to {{get used to}} living without a car.|used to|use to|get use', 'He needs time to {{get used to}} his new glasses.|used to|use to|be use'],
    'be-used-to': ['Nurses {{are used to}} working long shifts.|used to|use to|are use to', 'I {{am used to}} getting up at six, so it is easy for me.|used to|use to|get use to', 'She {{is used to}} speaking in public after so many years.|used to|uses to|is use to', 'They {{are used to}} hot weather because they come from Seville.|used to|use to|are use to'],
  });

  // ---- Unit 3: prepositions of time (the wrong options are the other two)
  addAll('t3-prep-', {
    'in-the-morning': ['I drink coffee {{in}} the morning.', 'The post usually arrives {{in}} the morning.', 'She goes running {{in}} the morning before work.'],
    'in-the-afternoon': ['The shop is quieter {{in}} the afternoon.', 'I have my English class {{in}} the afternoon.', 'He often takes a nap {{in}} the afternoon.'],
    'in-the-evening': ['We watch the news {{in}} the evening.', 'It gets chilly {{in}} the evening.', 'I prefer to study {{in}} the evening.'],
    'in-the-last-week-of-october': ['The clocks change {{in}} the last week of October.', 'We are going on holiday {{in}} the last week of October.', 'The results will arrive {{in}} the last week of October.'],
    'in-the-autumn-term': ['There is a school trip {{in}} the autumn term.', 'New students join {{in}} the autumn term.', 'We studied volcanoes {{in}} the autumn term.'],
    'in-march': ['My sister’s course begins {{in}} March.', 'The days get noticeably longer {{in}} March.', 'We moved house {{in}} March.'],
    'in-april': ['The new museum opens {{in}} April.', 'I took my driving test {{in}} April.', 'The cherry trees blossom {{in}} April.'],
    'in-1656': ['The painting was finished {{in}} 1656.', 'The church burnt down {{in}} 1656.', 'The explorer set sail {{in}} 1656.'],
    'in-1973': ['The company was founded {{in}} 1973.', 'My parents met {{in}} 1973.', 'That famous album came out {{in}} 1973.'],
    'in-2002': ['The euro coins appeared {{in}} 2002.', 'She started university {{in}} 2002.', 'We visited Japan {{in}} 2002.'],
    'in-winter': ['I love drinking hot chocolate {{in}} winter.', 'It gets dark very early {{in}} winter.', 'Bears sleep a lot {{in}} winter.'],
    'in-spring': ['Many birds return {{in}} spring.', 'My allergies are worse {{in}} spring.', 'We repaint the fence {{in}} spring.'],
    'in-summer': ['The city is very hot {{in}} summer.', 'Students often work in bars {{in}} summer.', 'We eat a lot of salad {{in}} summer.'],
    'in-the-1960s': ['People first walked on the Moon {{in}} the 1960s.', 'My grandmother was a student {{in}} the 1960s.', 'Fashion changed completely {{in}} the 1960s.'],
    'in-the-nineties': ['That sitcom was very popular {{in}} the nineties.', 'I grew up {{in}} the nineties.', 'The internet reached many homes {{in}} the nineties.'],
    'in-the-18th-century': ['Steam engines were developed {{in}} the 18th century.', 'The castle was rebuilt {{in}} the 18th century.', 'That composer lived {{in}} the 18th century.'],
    'in-the-21st-century': ['Smartphones took over {{in}} the 21st century.', 'Climate change is a key issue {{in}} the 21st century.', 'Many new jobs have appeared {{in}} the 21st century.'],
    'on-monday': ['The gym is always full {{on}} Monday.', 'Our new classmate starts {{on}} Monday.', 'I have to hand in the essay {{on}} Monday.'],
    'on-friday': ['We order pizza {{on}} Friday.', 'The office closes early {{on}} Friday.', 'My flight leaves {{on}} Friday.'],
    'on-22nd-november': ['The exhibition closes {{on}} 22nd November.', 'He was born {{on}} 22nd November.', 'We have a dentist appointment {{on}} 22nd November.'],
    'on-my-birthday': ['My friends surprised me {{on}} my birthday.', 'I always have chocolate cake {{on}} my birthday.', 'It snowed {{on}} my birthday.'],
    'on-this-day-200-years-ago': ['The bridge was opened {{on}} this day 200 years ago.', 'A famous poet was born {{on}} this day 200 years ago.', 'The battle took place {{on}} this day 200 years ago.'],
    'on-that-day': ['I will never forget what you said {{on}} that day.', 'The roads were closed {{on}} that day.', 'Everyone wore black {{on}} that day.'],
    'on-wednesday-afternoon': ['I play tennis {{on}} Wednesday afternoon.', 'The doctor does not see patients {{on}} Wednesday afternoon.', 'Shall we meet {{on}} Wednesday afternoon?'],
    'on-saturday-morning': ['I like to sleep late {{on}} Saturday morning.', 'The painters are coming {{on}} Saturday morning.', 'We cleaned the garage {{on}} Saturday morning.'],
    'on-new-year-s-eve': ['We eat twelve grapes {{on}} New Year’s Eve.', 'The trains run all night {{on}} New Year’s Eve.', 'They got engaged {{on}} New Year’s Eve.'],
    'at-six-o-clock': ['The shops shut {{at}} six o’clock.', 'I will pick you up {{at}} six o’clock.', 'The match kicks off {{at}} six o’clock.'],
    'at-half-past-two': ['The meeting finishes {{at}} half past two.', 'We usually have lunch {{at}} half past two.', 'Her plane lands {{at}} half past two.'],
    'at-3-30': ['School finishes {{at}} 3:30.', 'The dentist can see you {{at}} 3:30.', 'The film starts {{at}} 3:30.'],
    'at-midnight': ['The offer ends {{at}} midnight.', 'The phone rang {{at}} midnight.', 'The fireworks begin {{at}} midnight.'],
    'at-breakfast': ['She reads her messages {{at}} breakfast.', 'My dad always sings {{at}} breakfast.', 'I told them the news {{at}} breakfast.'],
    'at-the-weekend': ['We often visit my grandparents {{at}} the weekend.', 'I never set an alarm {{at}} the weekend.', 'The buses are less frequent {{at}} the weekend.'],
    'at-bedtime': ['Take one tablet {{at}} bedtime.', 'My little brother always asks for water {{at}} bedtime.', 'I put my phone away {{at}} bedtime.'],
    'at-break-time': ['We chat in the corridor {{at}} break time.', 'The teacher has a coffee {{at}} break time.', 'I will explain it to you {{at}} break time.'],
    'at-that-time': ['Nobody owned a computer {{at}} that time.', 'She was working as a waitress {{at}} that time.', 'I did not know him very well {{at}} that time.'],
    'at-the-beginning-of-the-week': ['We get our new tasks {{at}} the beginning of the week.', 'I am always full of energy {{at}} the beginning of the week.', 'The market is quiet {{at}} the beginning of the week.'],
    'at-the-end-of-the-day': ['The cleaners come {{at}} the end of the day.', 'I feel exhausted {{at}} the end of the day.', 'We count the money {{at}} the end of the day.'],
    'at-night': ['The streets are very quiet {{at}} night.', 'I find it hard to sleep {{at}} night in summer.', 'This flower only opens {{at}} night.'],
  });
})(globalThis);
