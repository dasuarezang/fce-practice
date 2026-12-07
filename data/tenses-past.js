// Past Simple, Past Continuous and Used to: fill-the-gap sentences. NOT part of the class notes.
// Format: see js/gen/extra.js. The tense is never named: the sentence itself has to give it away.
// Where two forms are really right, both are accepted ("a/b").
(function (root) {
  const FCE = (root.FCE = root.FCE || {});
  const extra = (FCE.extra = FCE.extra || {});

  // ---- Past Simple
  extra['t3-form-ps-pos'] = [
    "We {{bought}} (buy) a new sofa last weekend.|@0 “last weekend” is a finished time.",
    "She {{paid}} (pay) the driver, grabbed her suitcase and ran into the airport.|@1 One action after another.",
    "My grandparents {{met}} (meet) in 1965.|@0 “in 1965” is a finished time.",
    "My aunt {{owned}} (own) a flower shop for a decade, and then she retired.|@3 A past state that ended.",
    "I was chopping onions when someone {{knocked}} (knock) at the window.|@4 A short action that interrupts a longer one.",
    "He opened the fridge, {{took}} (take) out the milk and poured a glass.|@1 One action after another.",
    "Columbus {{reached}} (reach) America in 1492.|@0 A finished historical date.",
    "I {{saw}} (see) your cousin at the supermarket yesterday.|@0 “yesterday” is a finished time.",
    "She {{felt}} (feel) nervous before the interview this morning, but it went well.|@3 A past state; the interview is over.",
    "We were crossing the park when we {{found}} (find) a wallet.|@4 A short action during a longer one.",
    "They {{flew}} (fly) to Lisbon two days ago.|@0 “two days ago” is a finished time.",
    "When we were children, we {{spent/used to spend}} (spend) every summer by the sea.|@2 A past habit.",
    "The thief broke the window, climbed in and {{stole}} (steal) the laptop.|@1 One action after another.",
    "I {{taught}} (teach) at that school from 2015 to 2019.|@0 “from 2015 to 2019” is a closed period.",
  ];
  extra['t3-form-ps-neg'] = [
    "I {{didn't sleep}} (not / sleep) at all last night.|@0 “last night” is finished.",
    "She {{didn't come}} (not / come) to class on Monday.|@0 “on Monday” is a past day.",
    "We {{didn't have}} (not / have) enough money, so we walked home.|@3 A past state.",
    "He read the message but {{didn't answer}} (not / answer) it.|@1 What came next in the chain of actions.",
    "They {{didn't win}} (not / win) a single match last season.|@0 “last season” is finished.",
    "I {{didn't know}} (not / know) the answer, so I left it blank.|@3 A past state.",
    "My alarm {{didn't go}} (not / go) off this morning and I missed the train.|@0 The moment is over.",
    "The shop {{didn't open}} (not / open) yesterday because it was a holiday.|@0 “yesterday” is finished.",
    "We {{didn't enjoy}} (not / enjoy) the concert we went to on Friday.|@0 A finished event.",
  ];
  extra['t3-form-ps-q'] = [
    "{{Did}} you {{enjoy}} (enjoy) your cousin's wedding in June?|@0 “in June” is a finished time.",
    "Where {{did}} you {{go}} (go) on holiday last year?|@0 “last year” is finished.",
    "What time {{did}} she {{get}} (get) home yesterday?|@0 “yesterday” is finished.",
    "{{Did}} they {{sell}} (sell) the car in the end?|@0 It asks about a finished action.",
    "Why {{did}} he {{leave}} (leave) his last job?|@0 His “last job” is over.",
    "{{Did}} you {{lock}} (lock) the door when you went out?|@0 It asks about a finished moment.",
    "How much {{did}} those boots {{cost}} (cost) when you bought them?|@0 The purchase is over.",
    "{{Did}} your parents {{live}} (live) abroad before you were born?|@3 It asks about a past state.",
    "Who {{did}} you {{meet}} (meet) at the conference last month?|@0 “last month” is finished.",
  ];

  // ---- Past Continuous
  extra['t3-form-pc-pos'] = [
    "At eight o'clock last night my dad {{was ironing}} (iron) his shirts.|@0 In progress at that exact moment.",
    "I {{was brushing}} (brush) my teeth when the fire alarm went off.|@1 The longer action that was interrupted.",
    "While she {{was walking}} (walk) home, she ran into an old friend.|@1 The longer action around a short one.",
    "A cold wind {{was blowing}} (blow) and dogs were barking when we reached the farm.|@3 Setting the scene.",
    "While Dad was cooking, we {{were laying/laid}} (lay) the table.|@2 Two actions at the same time.",
    "This time yesterday we {{were flying}} (fly) over the Alps.|@0 “This time yesterday”: in progress then.",
    "He {{was cutting}} (cut) some bread when he hurt his finger.|@1 The longer action that was interrupted.",
    "When I looked out of the window, two boys {{were fighting}} (fight) in the street.|@1 Already in progress when I looked.",
    "It {{was pouring}} (pour) with rain as the match began.|@3 The background to the story.",
    "My old flatmate {{was always borrowing/always borrowed}} (always / borrow) my clothes. It drove me mad!|@4 An annoying repeated habit.",
    "At midnight the neighbours {{were still dancing}} (still / dance).|@0 Still in progress at that moment.",
    "While I {{was waiting}} (wait) at the dentist's, I read three magazines.|@1 The background period.",
    "She {{was driving}} (drive) to work when she heard the news.|@1 The longer action that was interrupted.",
    "Everyone {{was shouting}} (shout) at the same time, so I couldn't hear a word.|@3 It paints the scene in progress.",
  ];
  extra['t3-form-pc-neg'] = [
    "I {{wasn't looking}} (not / look) when the goal was scored, so I missed it.|@1 What was not going on at that moment.",
    "She {{wasn't wearing}} (not / wear) a helmet when she fell off her bike.|@1 Her situation at the moment of the fall.",
    "At ten this morning I {{wasn't working}} (not / work). I was still in bed.|@0 At a specific moment.",
    "They {{weren't listening}} (not / listen) while the teacher was explaining the task.|@2 Two things at the same time.",
    "It {{wasn't raining}} (not / rain) when we left, so we didn't take umbrellas.|@1 The situation when we left.",
    "He {{wasn't driving}} (not / drive) fast when the police stopped him.|@1 What he was doing when stopped.",
    "We {{weren't expecting}} (not / expect) visitors when the doorbell rang.|@1 Our situation when the bell rang.",
    "The children {{weren't sleeping}} (not / sleep) when I went upstairs at midnight.|@1 In progress when I went up.",
    "I {{wasn't feeling}} (not / feel) very well that afternoon, so I stayed in.|@0 Over that stretch of the past.",
  ];
  extra['t3-form-pc-q'] = [
    "What {{were}} you {{carrying}} (carry) when I saw you outside the post office?|@1 In progress when I saw you.",
    "{{Was}} it {{snowing}} (snow) when you woke up?|@1 In progress at the moment you woke.",
    "Why {{was}} she {{laughing}} (laugh) when you walked in?|@1 Already happening when you walked in.",
    "{{Were}} they {{watching}} (watch) TV when you got in?|@1 In progress when you arrived.",
    "Who {{were}} you {{talking}} (talk) to when I passed you in the corridor?|@1 In progress when I passed.",
    "{{Were}} you {{sitting}} (sit) near the stage when the lights went out?|@1 Your position at that moment.",
    "Where {{was}} he {{going}} (go) when the accident happened?|@1 The journey that was interrupted.",
    "What {{were}} the others {{doing}} (do) while you were cleaning the kitchen?|@2 Two actions at the same time.",
    "{{Were}} you {{queuing}} (queue) outside the stadium at half past six?|@0 In progress at a specific moment.",
  ];

  // ---- Used to
  extra['t3-form-ut-pos'] = [
    "My sister {{used to collect}} (use to / collect) stamps, but she lost interest years ago.|@0 A past habit that has stopped.",
    "She {{used to be}} (use to / be) very shy, but now she loves meeting people.|@1 A past state that is no longer true.",
    "There {{used to be}} (use to / be) a cinema where the bank is now.|@1 A past state that is no longer true.",
    "My grandfather {{used to smoke}} (use to / smoke) a pipe after every meal.|@0 A past habit that has stopped.",
    "We {{used to live}} (use to / live) in a village before we moved to the city.|@1 A past state that is no longer true.",
    "He {{used to have}} (use to / have) long hair when he was a student.|@1 A past state that is no longer true.",
    "Tom {{used to hate}} (use to / hate) flying, but now he works as a pilot.|@1 A past state that is no longer true.",
    "They {{used to go}} (use to / go) camping every August when the kids were small.|@0 A repeated past habit.",
    "My mum {{used to read}} (use to / read) me a story every night.|@0 A repeated past habit.",
    "This town {{used to have}} (use to / have) three factories. Now there are none.|@1 A past state that is no longer true.",
    "I {{used to bite}} (use to / bite) my nails, but I've managed to stop.|@0 A past habit that has stopped.",
    "Mr Ruiz {{used to work}} (use to / work) as a sailor before he opened this café.|@1 A past situation that has changed.",
    "We {{used to write}} (use to / write) letters before everyone had email.|@0 A past habit that has stopped.",
    "He {{used to cycle}} (use to / cycle) to work until he bought a car.|@0 A habit that ended: “until”.",
    "You {{used to like}} (use to / like) this song. Don't you like it any more?|@1 A past state, maybe no longer true.",
    "Our dog {{used to sleep}} (use to / sleep) on my bed when it was a puppy.|@0 A past habit.",
    "People {{used to think}} (use to / think) that the Earth was flat.|@1 A past belief that is no longer held.",
    "My brother and I {{used to share}} (use to / share) a bedroom.|@1 A past situation that has changed.",
    "The buses here {{used to run}} (use to / run) all night, but not any more.|@0 A past situation that has changed.",
    "That shop {{used to sell}} (use to / sell) records. Now it sells phones.|@1 A past state that is no longer true.",
    "She {{used to swim}} (use to / swim) twice a week before she hurt her shoulder.|@0 A past habit that has stopped.",
    "Neighbours on this street {{used to leave}} (use to / leave) their doors unlocked.|@0 A past habit that has stopped.",
  ];
  extra['t3-form-ut-neg'] = [
    "I {{didn't use to like}} (not / use to / like) vegetables, but now I eat them every day.|@1 After “didn't” it is “use”, without -d.",
    "She {{didn't use to wear}} (not / use to / wear) glasses.|@0 After “didn't” it is “use”, without -d.",
    "We {{didn't use to have}} (not / use to / have) a garden in our old flat.|@1 A past state that has changed.",
    "Before the new bridge was built, lorries {{didn't use to cross}} (not / use to / cross) our village.|@0 The situation was different before.",
    "There {{didn't use to be}} (not / use to / be) so much traffic here.|@1 The situation was different before.",
    "As a teenager, my cousin {{didn't use to care}} (not / use to / care) about clothes at all.|@1 After “didn't” it is “use”, without -d.",
    "My dad {{didn't use to do}} (not / use to / do) any exercise before his operation.|@0 A habit he did not have then.",
    "I {{didn't use to drink}} (not / use to / drink) coffee until I started this job.|@0 A habit I did not have before.",
    "You {{didn't use to be}} (not / use to / be) so tidy. What has happened?|@1 You were different before.",
    "Children {{didn't use to spend}} (not / use to / spend) so many hours looking at screens.|@0 A contrast with the past.",
  ];
  extra['t3-form-ut-q'] = [
    "{{Did}} you {{use to have}} (use to / have) a pet when you were little?|@1 After “Did” it is “use”, without -d.",
    "How {{did}} people {{use to wash}} (use to / wash) their clothes without machines?|@0 It asks about a past habit.",
    "{{Did}} your parents {{use to read}} (use to / read) to you at bedtime?|@0 It asks about a past habit.",
    "What {{did}} you {{use to do}} (use to / do) on Sundays when you were a child?|@0 It asks about a past habit.",
    "{{Did}} your teachers {{use to punish}} (use to / punish) you for arriving late?|@0 It asks about a repeated past action.",
    "{{Did}} this museum {{use to charge}} (use to / charge) for entry?|@1 It asks about a past state.",
    "Who {{did}} you {{use to sit}} (use to / sit) next to in primary school?|@0 It asks about a past habit.",
    "{{Did}} they {{use to visit}} (use to / visit) you often when you lived abroad?|@0 It asks about a repeated past action.",
  ];
})(globalThis);
