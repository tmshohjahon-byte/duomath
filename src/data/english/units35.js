import { en, enGl } from './enHelpers.js';

// ============================================================
// Registon A2 — Unit 3, Unit 4, Unit 5
// ============================================================

export const enUnit3 = {
  id: 'e3',
  unitLabel: 'A2 • Unit 3',
  emoji: '🏃',
  title: 'Unit 3: Active Living',
  titleUz: "Active Life: Body and Sports",
  desc: "Body parts, physical training and sports; can/can't, style, have to and must (Book pages 46-61)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'e3-1',
      title: "Vocabulary: Body parts",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u3_1_q1', "Match the body parts:", [
          { en: 'shoulder', uz: "shoulder" },
          { en: 'knee', uz: "the knee" },
          { en: 'finger', uz: "finger (hand)" },
          { en: 'back', uz: "back, waist" }
        ], "shoulder — shoulder, knee — knee. Finger: finger (hand), toe (foot)."),
        enGl('en_u3_1_q2', "Match the verbs of sport and action:", [
          { en: 'run', uz: "to run" },
          { en: 'jump', uz: "to jump" },
          { en: 'climb', uz: "to scramble out" },
          { en: 'swim', uz: "to swim" }
        ], "climb — climb, for example climb a mountain."),
        enGl('en_u3_1_q3', "Pair sports:", [
          { en: 'play basketball', uz: "to play basketball" },
          { en: 'do exercise', uz: "to practice" },
          { en: 'ride a bike', uz: "ride a bike" },
          { en: 'go running', uz: "go for a run" }
        ], "Game sports: play; exercises: do; go + -ing: go running."),
        en('en_u3_1_q4', "Choose a word:", 'I have five ______ on each hand.', 'fingers', ['knees', 'shoulders', 'toes'], "Five fingers on the hand."),
        en('en_u3_1_q5', "Choose a word:", 'You have 32 ______ in your mouth.', 'teeth', ['tooths', 'toothes', 'teeths'], "tooth — singular, teeth — plural."),
        en('en_u3_1_q6', "Choose a verb:", "My brother can ______ 100 meters in 12 seconds.", 'run', ['runs', 'running', 'ran'], "can + the initial form of the verb."),
        en('en_u3_1_q7', "Choose a word:", 'Football, tennis and swimming are all ______ .', 'sports', ['hobbies', 'homeworks', 'houseworks'], "types of sports - sports."),
        en('en_u3_1_q8', "Choose a word:", 'After running I can feel my heart in my ______ .', 'chest', ['finger', 'toe', 'hair'], "Chest - chest.")
      ]
    },
    {
      id: 'e3-2',
      title: "can / can't + manner of speaking",
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u3_2_q1', "Choose the correct form:", 'I ______ swim very well.', 'can', ['can to', 'cans', 'canning'], "The verb can't take -to after can: can swim."),
        en('en_u3_2_q2', "Choose the negative form:", 'He ______ play the piano.', 'can’t', ["don't can", 'not can', 'can not to'], "Negation: can't (cannot) + verb."),
        en('en_u3_2_q3', "Choose a question form:", '______ you ride a bike?', 'Can', ['Do can', 'Are', 'Have'], "can question comes to mind: Can you ...?"),
        en('en_u3_2_q4', "Choose the short answer:", '— Can she dance? — Yes, she ______ .', 'can', ['does', 'is', 'cans'], "can: Yes, she can."),
        en('en_u3_2_q5', "Choose a recipe:", 'He speaks English very ______ .', 'well', ['good', 'goodly', 'better'], "The verb is determined by the verb: speaks well."),
        en('en_u3_2_q6', "Choose a recipe:", 'The turtle moves ______ .', 'slowly', ['slow', 'slowness', 'slowing'], "Adjective + -ly = attitude: slow -> slowly."),
        en('en_u3_2_q7', "Choose a recipe:", 'She is a ______ dancer. She dances ______ .', 'good / well', ['well / good', 'good / good', 'well / well'], "Adjective (good) before noun, adverb (well) before verb."),
        en('en_u3_2_q8', "Choose the correct sentence:", "\"I can ride a bike, but I can't swim.\"", 'I can ride a bike, but I can’t swim.', ['I can to ride a bike, but I can’t to swim.', "I can ride a bike, but I can't swim.", 'I cans ride a bike, but I can’t swim.'], "The verb does not change after can/can't.")
      ]
    },
    {
      id: 'e3-3',
      title: 'have to / must',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u3_3_q1', "Choose the correct form:", 'I ______ wear a school uniform every day.', 'have to', ['has to', 'having to', 'have'], 'I/you/we/they + have to; he/she/it + has to.'),
        en('en_u3_3_q2', "Choose the correct form:", 'She ______ get up early on Mondays.', 'has to', ['have to', 'haves to', 'have'], 'she -> has to.'),
        en('en_u3_3_q3', "Choose the negative form:", 'We ______ go to school on Sundays.', "don't have to", ["haven't to", "doesn't have to", "mustn't to"], "negation of have to: don't have to (do not have to)."),
        en('en_u3_3_q4', "Select a rule:", 'You ______ smoke here. It’s a hospital!', 'mustn’t', ["don't have to", 'must', "haven't to"], "mustn't - strictly prohibited."),
        en('en_u3_3_q5', "Select a rule:", 'You ______ be quiet in the library.', 'must', ['mustn’t', "don't have to", 'can’t to'], "must — mandatory/rule."),
        en('en_u3_3_q6', "Choose a meaning:", "\"You don't have to come.\" - what does that mean?", "You don't have to come.", ["You can't come.", "You must come.", "Of course you should come."], "don't have to — it's not necessary; mustn't - impossible."),
        en('en_u3_3_q7', "Choose the correct form:", 'My father ______ work at weekends.', "doesn't have to", ["don't have to", "not yet", "mustn't to"], "my father = he -> doesn't have to."),
        en('en_u3_3_q8', "Choose the correct sentence:", "\"After class, I have to do my homework.\"", 'I have to do my homework after the lesson.', ['I have to doing my homework after the lesson.', 'I has to do my homework after the lesson.', 'I must to do my homework after the lesson.'], "have to + verb; to is not used after must.")
      ]
    },
    {
      id: 'e3-4',
      title: "Unit 3 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u3_4_q1', "Choose the correct form:", 'My sister ______ swim when she was five.', 'could', ['can', 'cans', 'is can'], "Past tense ability: could."),
        en('en_u3_4_q2', "Choose a word:", "Touch your ______ with your hand. (your leg)", 'foot', ['knee', 'shoulder', 'head'], "Foot - foot (plural: feet)."),
        en('en_u3_4_q3', "Choose a recipe:", 'Please speak ______ , I can’t hear you.', 'loudly', ['loud', 'loudness', 'louding'], "Adjective + -ly: loud -> loudly."),
        en('en_u3_4_q4', "Choose the correct form:", 'You ______ wear a helmet when you ride a motorbike.', 'must', ['mustn’t', "don't have to", 'can’t to'], "A safety rule is a must."),
        en('en_u3_4_q5', "Choose the correct form:", 'They ______ do sport at school twice a week.', 'have to', ['has to', 'haves to', 'having to'], 'they -> have to.'),
        en('en_u3_4_q6', "Choose the answer to the question:", '— Can you play chess? — No, I ______ .', 'can’t', ['don’t', 'am not', 'not can'], 'Can ...? — No, I can’t.'),
        en('en_u3_4_q7', "Choose the correct sentence:", "\"He runs very fast.\"", 'He runs very fast.', ['He runs very fastly.', 'He run very fast.', 'He is run very fast.'], "fast can be both an adverb and an adjective; There is no \"fastly\"."),
        en('en_u3_4_q8', "Choose a word:", 'Basketball, volleyball and football are ______ games.', 'team', ['teams', 'single', 'alone'], "Team games - team games.")
      ]
    }
  ]
};

export const enUnit4 = {
  id: 'e4',
  unitLabel: 'A2 • Unit 4',
  emoji: '✈️',
  title: 'Unit 4: On the Move',
  titleUz: "On the Road: Travel and Transportation",
  desc: "Transport, travel words; Past Simple (was/were, there was/were), correct and incorrect verbs, could (Book pages 62-77)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'e4-1',
      title: "Vocabulary: Transport and travel",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u4_1_q1', "Pair the types of transport:", [
          { en: 'train', uz: "train" },
          { en: 'plane', uz: "plane" },
          { en: 'ship', uz: "ship" },
          { en: 'underground', uz: 'metro' }
        ], "underground (metro) — an underground train."),
        enGl('en_u4_1_q2', "Match the travel words:", [
          { en: 'ticket', uz: "ticket" },
          { en: 'luggage', uz: "luggage, baggage" },
          { en: 'passport', uz: "passport" },
          { en: 'journey', uz: "journey, road" }
        ], "luggage - cannot be counted: much luggage, not «luggages»."),
        enGl('en_u4_1_q3', "Pair the verbs:", [
          { en: 'arrive', uz: "to arrive" },
          { en: 'leave', uz: "to leave" },
          { en: 'book', uz: "to occupy" },
          { en: 'catch', uz: "catch up (transportation)" }
        ], "catch a bus — catch a bus."),
        en('en_u4_1_q4', "Choose a word:", 'You need a ______ to travel to another country.', 'passport', ['ticket office', 'luggage', 'platform'], "A passport is required to travel abroad."),
        en('en_u4_1_q5', "Choose a word:", 'We waited for the train on the ______ .', 'platform', ['airport', 'garage', 'harbour'], "The place where the train is waiting is the platform."),
        en('en_u4_1_q6', "Choose a word:", 'A ______ is a journey by plane.', 'flight', ['drive', 'ride', 'walk'], "Travel by plane — flight."),
        en('en_u4_1_q7', "Choose a word:", 'I ______ the bus at 7:30 every morning.', 'catch', ['book', 'arrive', 'leave'], "Catching up to transport — catch."),
        en('en_u4_1_q8', "Choose a word:", 'The train ______ at the station at 9:15.', 'arrives', ['arrive', 'arriving', 'is arrive'], "3rd person singular: arrives.")
      ]
    },
    {
      id: 'e4-2',
      title: 'Past Simple: was / were',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u4_2_q1', "Choose the correct form:", 'I ______ at home yesterday evening.', 'was', ['were', 'am', 'been'], 'I/he/she/it + was.'),
        en('en_u4_2_q2', "Choose the correct form:", 'They ______ in Samarkand last summer.', 'were', ['was', 'are', 'be'], 'we/you/they + were.'),
        en('en_u4_2_q3', "Choose the negative form:", 'She ______ at school yesterday — she was ill.', 'wasn’t', ['weren’t', 'isn’t', 'didn’t'], "she + wasn't."),
        en('en_u4_2_q4', "Choose a question form:", '______ you at the cinema last night?', 'Were', ['Was', 'Did', 'Are'], 'you + Were ...?'),
        en('en_u4_2_q5', "Choose the correct form:", 'There ______ two tickets in my bag.', 'were', ['was', 'are', 'is'], "two tickets — plural -> there were."),
        en('en_u4_2_q6', "Choose the correct form:", 'There ______ a big queue at the airport.', 'was', ['were', 'are', 'have'], "a big queue — unit -> there was."),
        en('en_u4_2_q7', "Choose the correct translation:", "\"Yesterday I was in the library.\"", 'I was at the library yesterday.', ['I were at the library yesterday.', 'I am at the library yesterday.', 'I was in library yesterday.'], 'was + at the library.'),
        en('en_u4_2_q8', "Choose the correct form:", '— Where ______ you last weekend?', 'were', ['was', 'did', 'are'], 'you -> were.')
      ]
    },
    {
      id: 'e4-3',
      title: "Past Simple: correct and incorrect verbs",
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u4_3_q1', "Choose the correct form of the verb:", 'We ______ to Bukhara last year.', 'went', ['goed', 'go', 'gone'], "go -> went (incorrect verb)."),
        en('en_u4_3_q2', "Choose the correct form of the verb:", 'She ______ a new dress yesterday.', 'bought', ['buyed', 'buys', 'buy'], 'buy -> bought.'),
        en('en_u4_3_q3', "Choose the correct form of the verb:", 'They ______ football on Saturday.', 'played', ['play', 'plaied', 'playing'], "Correct verb: play + -ed."),
        en('en_u4_3_q4', "Choose the correct form of the verb:", 'I ______ my homework an hour ago.', 'did', ['doed', 'do', 'done'], 'do -> did.'),
        en('en_u4_3_q5', "Choose the negative form:", 'He ______ come to the party.', 'didn’t', ['doesn’t', 'wasn’t', 'not'], "Past Simple negative: didn't + verb (full form)."),
        en('en_u4_3_q6', "Choose a question form:", '______ you see the match last night?', 'Did', ['Do', 'Were', 'Was'], "Past Simple question: Did + verb."),
        en('en_u4_3_q7', "Choose the correct form of the verb:", 'We ______ a lot of photos in Registan.', 'took', ['taked', 'take', 'taken'], 'take -> took.'),
        en('en_u4_3_q8', "Choose the correct form of the verb:", 'My mother ______ dinner for the whole family.', 'cooked', ['cook', 'cooks', 'cooking'], 'cook + -ed.')
      ]
    },
    {
      id: 'e4-4',
      title: "could / couldn't + Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u4_4_q1', "Choose the correct form:", 'When I was five, I ______ read but I ______ write.', "could / couldn't", ['can / can’t', 'could / can’t', 'can / couldn’t'], "Low tense: could / couldn't."),
        en('en_u4_4_q2', "Choose the correct form of the verb:", 'We ______ a taxi to the airport.', 'took', ['taked', 'take', 'taken'], 'take -> took.'),
        en('en_u4_4_q3', "Choose the correct form:", 'There ______ many people at the station yesterday.', 'were', ['was', 'are', 'is'], "many people — plural -> were."),
        en('en_u4_4_q4', "Choose a template:", 'We arrived ______ Tashkent at night.', 'in', ['at', 'to', 'on'], "arrive in + city/state; arrive at + building/place."),
        en('en_u4_4_q5', "Choose a question form:", '______ did you go last summer?', 'Where', ['What', 'When', 'Who'], "Location request — Where."),
        en('en_u4_4_q6', "Choose the correct form of the verb:", 'She ______ her ticket at home.', 'left', ['leaved', 'leave', 'leaving'], 'leave -> left.'),
        en('en_u4_4_q7', "Choose the negative form:", 'I ______ like the film yesterday.', 'didn’t', ['don’t', 'wasn’t', 'haven’t'], "Low negative: didn't."),
        en('en_u4_4_q8', "Choose the correct translation:", "\"I went to Bukhara by train.\"", 'I went to Bukhara by train.', ['I go to Bukhara by train.', 'I went to Bukhara on train.', 'I did went to Bukhara by train.'], "By transport: by train; go -> went.")
      ]
    }
  ]
};

export const enUnit5 = {
  id: 'e5',
  unitLabel: 'A2 • Unit 5',
  emoji: '🎬',
  title: 'Unit 5: Stories',
  titleUz: "Stories: Professions, cinema and art",
  desc: "Professions, jobs and arts; Past Simple vs Past Continuous, when/while (Book pages 78–93)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e5-1',
      title: "Vocabulary: Professions and arts",
      subtitle: "Stage 1 • Vocabulary",
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u5_1_q1', "Match the occupations:", [
          { en: 'actor', uz: "actor" },
          { en: 'director', uz: "director" },
          { en: 'painter', uz: "artist" },
          { en: 'scientist', uz: "scientist" }
        ], "actor - actor, director - director."),
        enGl('en_u5_1_q2', "Pair jobs:", [
          { en: 'cinema', uz: "cinema" },
          { en: 'hospital', uz: "hospital" },
          { en: 'laboratory', uz: "laboratory" },
          { en: 'garage', uz: "car workshop" }
        ], 'mechanic works in a garage; scientist works in a laboratory.'),
        enGl('en_u5_1_q3', "Match the art words:", [
          { en: 'orchestra', uz: "orchestra" },
          { en: 'band', uz: "music group" },
          { en: 'novel', uz: 'roman' },
          { en: 'play', uz: "performance" }
        ], "novel — novel, play — performance (for theater)."),
        en('en_u5_1_q4', "Choose a profession:", 'A ______ plays roles in films and theatre.', 'actor', ['director', 'painter', 'dentist'], "A role player is an actor."),
        en('en_u5_1_q5', "Choose a profession:", 'A ______ takes care of your teeth.', 'dentist', ['nurse', 'mechanic', 'singer'], "A dentist is a dentist."),
        en('en_u5_1_q6', "Choose a profession:", 'A ______ writes for a newspaper.', 'journalist', ['pianist', 'engineer', 'driver'], "A writer for a newspaper is a journalist."),
        en('en_u5_1_q7', "Choose a workplace:", "A musician records songs in a ______.", 'recording studio', ['garage', 'laboratory', 'hospital'], "The place of songwriting is a recording studio."),
        en('en_u5_1_q8', "Choose a word:", 'He plays the guitar in a ______ .', 'band', ['novel', 'play', 'studio'], "The band is busy.")
      ]
    },
    {
      id: 'e5-2',
      title: 'Past Simple vs Past Continuous',
      subtitle: "Stage 2",
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u5_2_q1', "Choose the correct form:", "At 8 o'clock yesterday I ______ dinner.", 'was having', ["had", 'were having', 'am having'], "Work that continued at a certain time — Past Continuous."),
        en('en_u5_2_q2', "Choose the correct form:", 'They ______ TV when the phone rang.', 'were watching', ['watched', 'was watching', 'watch'], "Work in progress: were watching."),
        en('en_u5_2_q3', "Choose the correct form:", 'While she ______ , her brother was playing.', 'was reading', ['read', 'were reading', 'reads'], 'While + Past Continuous.'),
        en('en_u5_2_q4', "Choose the correct form:", 'I ______ my leg while I was skiing.', 'broke', ['was breaking', 'break', 'broken'], "Short completed work — Past Simple: broke."),
        en('en_u5_2_q5', "Choose the correct form:", 'It ______ when we left the house.', 'was raining', ['rained', 'were raining', 'rains'], "Background state — was raining."),
        en('en_u5_2_q6', "Choose the correct form:", 'When I saw him, he ______ a book.', 'was reading', ['read', 'reads', 'were reading'], "Work in progress at the time of viewing."),
        en('en_u5_2_q7', "Choose the correct form:", 'We ______ to music when the lights went out.', 'were listening', ['listened', 'was listening', 'listen'], 'we + were + -ing.'),
        en('en_u5_2_q8', "Choose the correct translation:", "\"When I entered the house, my mother was cooking.\"", 'When I came home, my mother was cooking.', ['When I came home, my mother cooked.', 'When I was coming home, my mother cooked.', 'When I come home, my mother was cooking.'], "Short work — came, background — was cooking.")
      ]
    },
    {
      id: 'e5-3',
      title: 'when / while',
      subtitle: "Stage 3",
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u5_3_q1', "Choose a connector:", '______ I was walking home, I met an old friend.', 'While', ['When', 'During', 'As soon'], "while + continuous work (Past Continuous)."),
        en('en_u5_3_q2', "Choose a connector:", 'I was cooking ______ the telephone rang.', 'when', ['while', 'during', 'that'], "when + short completed work (Past Simple)."),
        en('en_u5_3_q3', "Choose a connector:", 'She called me ______ I was doing my homework.', 'while', ['when', 'during', 'until'], 'while + Past Continuous.'),
        en('en_u5_3_q4', "Choose a connector:", '______ he opened the door, the cat ran out.', 'When', ['While', 'During', 'Since'], 'when + Past Simple.'),
        en('en_u5_3_q5', "Choose the correct sentence:", "\"He fell asleep while reading.\"", 'He fell asleep while he was reading a book.', ['He fell asleep while he read a book.', 'He was falling asleep while he read a book.', 'He fell asleep when he was reading a book.'], "while + was reading; main work — fell asleep."),
        en('en_u5_3_q6', "Choose a connector:", 'We were playing football ______ it started to rain.', 'when', ['while', 'during', 'because'], "when + short event."),
        en('en_u5_3_q7', "Choose a word:", '______ the film, I fell asleep.', 'During', ['While', 'When', 'Between'], "With a noun — during; with the verb - while/when."),
        en('en_u5_3_q8', "Choose the correct sentence:", "\"While they were sailing, a ship was seen.\"", 'They saw a ship while they were swimming.', ['They saw a ship while they swam.', 'They were seeing a ship while they swam.', 'They saw a ship when they were swim.'], 'while + were swimming.')
      ]
    },
    {
      id: 'e5-4',
      title: "Unit 5 Test",
      subtitle: "Step 4 • Testing",
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u5_4_q1', "Choose the correct form:", 'At 10 p.m. last night I ______ .', 'was sleeping', ['slept', 'am sleeping', 'were sleeping'], "A work in progress at that time."),
        en('en_u5_4_q2', "Choose a profession:", 'A ______ makes and repairs machines.', 'mechanic', ['singer', 'actor', 'dentist'], "Car repairer — mechanic."),
        en('en_u5_4_q3', "Choose the correct form:", 'She ______ when I called her.', 'was studying', ['studied', 'studies', 'were studying'], "called — short work, studying — continuous."),
        en('en_u5_4_q4', "Choose a connector:", 'I broke my arm ______ I was playing basketball.', 'while', ['when', 'during', 'so'], 'while + Past Continuous.'),
        en('en_u5_4_q5', "Choose the correct form:", 'We ______ the museum last Sunday.', 'visited', ['were visiting', 'visit', 'visiting'], "last Sunday — completed work: Past Simple."),
        en('en_u5_4_q6', "Choose a word:", 'A ______ writes novels and stories.', 'writer', ['director', 'pianist', 'nurse'], "Writer — writer."),
        en('en_u5_4_q7', "Choose the correct sentence:", "\"He came in while I was watching TV.\"", 'He came in while I was watching TV.', ['He came in while I watched TV.', 'He was coming in while I watched TV.', 'He came in during I was watching TV.'], 'while + was watching.'),
        en('en_u5_4_q8', "Choose the correct form:", 'They ______ home at midnight.', 'got', ['were getting', 'get', 'getting'], "Complete action — Goth.")
      ]
    }
  ]
};
