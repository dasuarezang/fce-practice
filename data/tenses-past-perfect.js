// Past Perfect Simple and Continuous: fill-the-gap sentences. NOT part of the class notes.
// Format: see js/gen/extra.js. The tense is never named: the sentence itself has to give it away.
// Where two forms are really right, both are accepted ("a/b").
(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const extra = (FCE.extra = FCE.extra || {});

  // ---- Past Perfect Simple
  extra['t3-form-pp-pos'] = [
    "When we got to the cinema, the film {{had already started}} (already / start).|@0 It started before we got there.",
    "I couldn't get in because I {{had lost}} (lose) my keys.|@0 The loss came before the locked door.",
    "By 2010 she {{had written}} (write) four novels.|@1 “By 2010”: before a time in the past.",
    "By the time the police arrived, the thieves {{had escaped}} (escape).|@0 “By the time”: earlier than the arrival.",
    "He was nervous because it was the first time he {{had flown}} (fly).|@2 Experience up to that past moment.",
    "I {{had known}} (know) Marta for years before she told me about her family.|@3 A state that lasted up to then.",
    "She didn't want to see the film because she {{had seen}} (see) it twice.|@0 She saw it before that moment.",
    "When I opened the fridge, I found that someone {{had eaten}} (eat) my yoghurt.|@0 Eaten before I looked.",
    "If I {{had studied}} (study) harder, I would have passed.|@4 Third conditional: an unreal past.",
    "I wish I {{had taken}} (take) your advice last year.|@4 A wish about the past.",
    "The garden was white: it {{had snowed}} (snow) during the night.|@0 The snow came before the morning scene.",
    "He told me he {{had sold}} (sell) his motorbike the week before.|@0 “the week before” he told me.",
    "By the end of the day we {{had walked}} (walk) twenty kilometres.|@1 “By the end of the day”: a total up to then.",
    "They moved to a bigger house after they {{had had}} (have) their third child.|@0 The birth came first.",
    "If you {{had told}} (tell) me, I would have helped you.|@4 Third conditional.",
    "She realised that she {{had left}} (leave) the oven on.|@0 She left it on before realising.",
  ];
  extra['t3-form-pp-neg'] = [
    "I was starving because I {{hadn't eaten}} (not / eat) anything since the night before.|@0 Before that past moment.",
    "He failed the test because he {{hadn't revised}} (not / revise).|@0 The lack of revision came first.",
    "We {{had never seen}} (never / see) the sea before that summer.|@2 Experience up to a past moment.",
    "When the guests arrived, I {{hadn't finished}} (not / finish) cooking.|@0 Not completed before they came.",
    "If she {{hadn't missed}} (not / miss) the bus, she would have been on time.|@4 Third conditional.",
    "She didn't recognise him because she {{hadn't seen}} (not / see) him since they were children.|@0 Up to that meeting.",
    "By midnight he still {{hadn't called}} (not / call), so we started to worry.|@1 “By midnight”: up to that time.",
    "I wish I {{hadn't said}} (not / say) that to her yesterday.|@4 A wish about the past.",
  ];
  extra['t3-form-pp-q'] = [
    "{{Had}} you {{met}} (meet) him before the wedding?|@2 Experience up to a past moment.",
    "{{Had}} the train already {{left}} (leave) when you got to the station?|@0 Before you got there?",
    "{{Had}} she ever {{driven}} (drive) a lorry before she got that job?|@2 Experience up to a past moment.",
    "Why {{had}} they {{cancelled}} (cancel) the flight? Did anyone tell you at the airport?|@0 The cancellation came before you were there.",
    "{{Had}} you {{finished}} (finish) your work when the boss asked for it?|@0 Complete before the request?",
    "How many countries {{had}} he {{visited}} (visit) by the age of twenty?|@1 “by the age of twenty”.",
    "{{Had}} anyone {{told}} (tell) you the news before you read it in the paper?|@0 Earlier than reading it.",
    "Where {{had}} she {{put}} (put) the tickets? She couldn't remember at the door.|@0 She put them somewhere before that moment.",
  ];

  // ---- Past Perfect Continuous
  extra['t3-form-ppc-pos'] = [
    "I {{had been waiting}} (wait) for two hours when the bus finally arrived.|@0 How long, up to the arrival.",
    "He was out of breath because he {{had been running}} (run).|@1 The activity explains his state.",
    "Her eyes were red because she {{had been crying}} (cry).|@1 The activity explains the red eyes.",
    "They {{had been driving}} (drive) all day, so they stopped at the first hotel they saw.|@0 “all day”, up to the stop.",
    "The ground was wet because it {{had been raining}} (rain).|@1 The cause of a past result.",
    "She {{had been studying/had studied}} (study) Chinese for three years before she went to Beijing.|@0 “for three years” before going.",
    "We {{had been looking}} (look) for him for over an hour when he turned up.|@0 How long, until he appeared.",
    "His hands were black because he {{had been repairing}} (repair) his bike.|@1 The cause of the dirty hands.",
    "By the time the doctor saw me, I {{had been sitting}} (sit) there for three hours.|@0 How long, up to then.",
    "The kitchen smelt wonderful: Gran {{had been baking}} (bake).|@1 The cause of the smell.",
    "He lost his voice because he {{had been shouting}} (shout) at the match all afternoon.|@1 The cause of the result.",
    "I {{had been working/had worked}} (work) there for only a month when the company closed.|@0 “for only a month” up to the closure.",
    "She was exhausted: she {{had been looking}} (look) after the twins since six in the morning.|@1 The cause of how she felt.",
    "They {{had been arguing}} (argue) for ten minutes before they noticed I was there.|@0 “for ten minutes” before noticing.",
    "My legs ached because I {{had been dancing}} (dance) all night.|@1 The cause of the ache.",
    "The band {{had been playing}} (play) for half an hour when the power failed.|@0 How long, up to the power cut.",
  ];
  extra['t3-form-ppc-neg'] = [
    "I was out of shape because I {{hadn't been training}} (not / train) for months.|@1 The cause of my condition.",
    "He {{hadn't been sleeping}} (not / sleep) well for weeks, so he went to the doctor.|@0 “for weeks” up to the visit.",
    "She {{hadn't been waiting}} (not / wait) long when her taxi arrived.|@0 How long, up to the taxi.",
    "They failed because they {{hadn't been paying}} (not / pay) attention in class all term.|@1 The cause of failing.",
    "We {{hadn't been walking}} (not / walk) for more than ten minutes when it started to hail.|@0 How long, up to the hail.",
    "The plants died because nobody {{had been watering}} (water) them while we were away.|@1 The cause of the result.",
    "I {{hadn't been listening}} (not / listen), so I had no idea what to answer when she asked me.|@1 The cause of not knowing.",
    "He {{hadn't been feeling/hadn't felt}} (not / feel) well for days before he finally stayed at home.|@0 “for days” before that.",
  ];
  extra['t3-form-ppc-q'] = [
    "How long {{had}} you {{been waiting}} (wait) when she finally showed up?|@0 How long, up to her arrival.",
    "You looked terrible this morning when I saw you. {{Had}} you {{been working}} (work) all night?|@1 It asks about the cause of how you looked.",
    "{{Had}} it {{been snowing}} (snow) for long when you set off?|@0 How long, up to setting off.",
    "Why was he so dirty? {{Had}} he {{been playing}} (play) football in the mud?|@1 It asks about the cause.",
    "How long {{had}} they {{been going}} (go) out before they got married?|@0 How long, up to the wedding.",
    "{{Had}} she {{been crying}} (cry)? Her eyes looked swollen when she opened the door.|@1 It asks about the cause.",
    "How long {{had}} he {{been living/lived}} (live) in London when he found that job?|@0 How long, up to the job.",
    "{{Had}} you {{been expecting}} (expect) the call for a long time when it finally came?|@0 How long, up to the call.",
  ];
})(globalThis);
