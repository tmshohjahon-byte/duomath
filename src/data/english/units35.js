import { en, enGl } from './enHelpers.js';

// ============================================================
// Registon A2 — Unit 3, Unit 4, Unit 5
// ============================================================

export const enUnit3 = {
  id: 'e3',
  unitLabel: 'A2 • Unit 3',
  emoji: '🏃',
  title: 'Unit 3: Active Living',
  titleUz: 'Faol hayot: Tana va sport',
  desc: "Tana a’zolari, jismoniy mashg‘ulotlar va sport; can/can’t, ravish uslubi, have to va must (Kitob 46–61-betlar)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'e3-1',
      title: 'Lug‘at: Tana a’zolari',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u3_1_q1', 'Tana a’zolarini juftlang:', [
          { en: 'shoulder', uz: 'yelka' },
          { en: 'knee', uz: 'tizza' },
          { en: 'finger', uz: 'barmoq (qo‘l)' },
          { en: 'back', uz: 'orqa, bel' }
        ], 'shoulder — yelka, knee — tizza. Barmoq: finger (qo‘l), toe (oyoq).'),
        enGl('en_u3_1_q2', 'Sport va harakat fe’llarini juftlang:', [
          { en: 'run', uz: 'yugurmoq' },
          { en: 'jump', uz: 'sakramoq' },
          { en: 'climb', uz: 'tirmashib chiqmoq' },
          { en: 'swim', uz: 'suzmoq' }
        ], 'climb — tirmashmoq, masalan climb a mountain.'),
        enGl('en_u3_1_q3', 'Sport turlarini juftlang:', [
          { en: 'play basketball', uz: 'basketbol o‘ynamoq' },
          { en: 'do exercise', uz: 'mashq qilmoq' },
          { en: 'ride a bike', uz: 'velosiped minmoq' },
          { en: 'go running', uz: 'yugurishga bormoq' }
        ], 'O‘yin sportlari: play; mashqlar: do; go + -ing: go running.'),
        en('en_u3_1_q4', 'So‘zni tanlang:', 'I have five ______ on each hand.', 'fingers', ['knees', 'shoulders', 'toes'], 'Qo‘lda besh barmoq — five fingers.'),
        en('en_u3_1_q5', 'So‘zni tanlang:', 'You have 32 ______ in your mouth.', 'teeth', ['tooths', 'toothes', 'teeths'], 'tooth — birlik, teeth — ko‘plik.'),
        en('en_u3_1_q6', 'Fe’lni tanlang:', 'My brother can ______ 100 metres in 12 seconds.', 'run', ['runs', 'running', 'ran'], 'can + fe’lning boshlang‘ich shakli.'),
        en('en_u3_1_q7', 'So‘zni tanlang:', 'Football, tennis and swimming are all ______ .', 'sports', ['hobbies', 'homeworks', 'houseworks'], 'sport turlari — sports.'),
        en('en_u3_1_q8', 'So‘zni tanlang:', 'After running I can feel my heart in my ______ .', 'chest', ['finger', 'toe', 'hair'], 'Ko‘krak qafasi — chest.')
      ]
    },
    {
      id: 'e3-2',
      title: 'can / can’t + ravish uslubi',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u3_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ swim very well.', 'can', ['can to', 'cans', 'canning'], 'can dan keyin fe’l -to olmaydi: can swim.'),
        en('en_u3_2_q2', 'Inkor shaklni tanlang:', 'He ______ play the piano.', 'can’t', ['don’t can', 'not can', 'can not to'], 'Inkor: can’t (cannot) + fe’l.'),
        en('en_u3_2_q3', 'Savol shaklini tanlang:', '______ you ride a bike?', 'Can', ['Do can', 'Are', 'Have'], 'can savol boshiga chiqadi: Can you ...?'),
        en('en_u3_2_q4', 'Qisqa javobni tanlang:', '— Can she dance? — Yes, she ______ .', 'can', ['does', 'is', 'cans'], 'can savoliga: Yes, she can.'),
        en('en_u3_2_q5', 'Ravishni tanlang:', 'He speaks English very ______ .', 'well', ['good', 'goodly', 'better'], 'Fe’lni ravish aniqlaydi: speaks well.'),
        en('en_u3_2_q6', 'Ravishni tanlang:', 'The turtle moves ______ .', 'slowly', ['slow', 'slowness', 'slowing'], 'Sifat + -ly = ravish: slow -> slowly.'),
        en('en_u3_2_q7', 'Ravishni tanlang:', 'She is a ______ dancer. She dances ______ .', 'good / well', ['well / good', 'good / good', 'well / well'], 'Ot oldidan sifat (good), fe’l oldidan ravish (well).'),
        en('en_u3_2_q8', 'To‘g‘ri gapni tanlang:', '«Men velosiped mina olaman, lekin suza olmayman.»', 'I can ride a bike, but I can’t swim.', ['I can to ride a bike, but I can’t to swim.', 'I can ride a bike, but I don’t can swim.', 'I cans ride a bike, but I can’t swim.'], 'can/can’t dan keyin fe’l o‘zgarmaydi.')
      ]
    },
    {
      id: 'e3-3',
      title: 'have to / must',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u3_3_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ wear a school uniform every day.', 'have to', ['has to', 'having to', 'have'], 'I/you/we/they + have to; he/she/it + has to.'),
        en('en_u3_3_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ get up early on Mondays.', 'has to', ['have to', 'haves to', 'have'], 'she -> has to.'),
        en('en_u3_3_q3', 'Inkor shaklni tanlang:', 'We ______ go to school on Sundays.', 'don’t have to', ['haven’t to', 'doesn’t have to', 'mustn’t to'], 'have to inkori: don’t have to (shart emas).'),
        en('en_u3_3_q4', 'Qoidani tanlang:', 'You ______ smoke here. It’s a hospital!', 'mustn’t', ['don’t have to', 'must', 'haven’t to'], 'mustn’t — qat’iyan taqiqlangan.'),
        en('en_u3_3_q5', 'Qoidani tanlang:', 'You ______ be quiet in the library.', 'must', ['mustn’t', 'don’t have to', 'can’t to'], 'must — majburiy/qoida.'),
        en('en_u3_3_q6', 'Ma’noni tanlang:', '«You don’t have to come.» — bu nima degani?', 'Kelishing shart emas.', ['Kelishing mumkin emas.', 'Kelishing kerak.', 'Albatta kelishing kerak.'], 'don’t have to — shart emas; mustn’t — mumkin emas.'),
        en('en_u3_3_q7', 'To‘g‘ri shaklni tanlang:', 'My father ______ work at weekends.', 'doesn’t have to', ['don’t have to', 'hasn’t to', 'mustn’t to'], 'my father = he -> doesn’t have to.'),
        en('en_u3_3_q8', 'To‘g‘ri gapni tanlang:', '«Mashg‘ulotdan keyin uy vazifasini qilishim kerak.»', 'I have to do my homework after the lesson.', ['I have to doing my homework after the lesson.', 'I has to do my homework after the lesson.', 'I must to do my homework after the lesson.'], 'have to + fe’l; must dan keyin to ishlatilmaydi.')
      ]
    },
    {
      id: 'e3-4',
      title: 'Unit 3 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u3_4_q1', 'To‘g‘ri shaklni tanlang:', 'My sister ______ swim when she was five.', 'could', ['can', 'cans', 'is can'], 'O‘tgan zamondagi qobiliyat: could.'),
        en('en_u3_4_q2', 'So‘zni tanlang:', 'Touch your ______ with your hand. (oyog‘ingni)', 'foot', ['knee', 'shoulder', 'head'], 'Oyoq — foot (ko‘plik: feet).'),
        en('en_u3_4_q3', 'Ravishni tanlang:', 'Please speak ______ , I can’t hear you.', 'loudly', ['loud', 'loudness', 'louding'], 'Sifat + -ly: loud -> loudly.'),
        en('en_u3_4_q4', 'To‘g‘ri shaklni tanlang:', 'You ______ wear a helmet when you ride a motorbike.', 'must', ['mustn’t', 'don’t have to', 'can’t to'], 'Xavfsizlik qoidasi — must.'),
        en('en_u3_4_q5', 'To‘g‘ri shaklni tanlang:', 'They ______ do sport at school twice a week.', 'have to', ['has to', 'haves to', 'having to'], 'they -> have to.'),
        en('en_u3_4_q6', 'Savolga javobni tanlang:', '— Can you play chess? — No, I ______ .', 'can’t', ['don’t', 'am not', 'not can'], 'Can ...? — No, I can’t.'),
        en('en_u3_4_q7', 'To‘g‘ri gapni tanlang:', '«U juda tez yuguradi.»', 'He runs very fast.', ['He runs very fastly.', 'He run very fast.', 'He is run very fast.'], 'fast — ravish ham, sifat ham bo‘la oladi; «fastly» yo‘q.'),
        en('en_u3_4_q8', 'So‘zni tanlang:', 'Basketball, volleyball and football are ______ games.', 'team', ['teams', 'single', 'alone'], 'Jamoa o‘yinlari — team games.')
      ]
    }
  ]
};

export const enUnit4 = {
  id: 'e4',
  unitLabel: 'A2 • Unit 4',
  emoji: '✈️',
  title: 'Unit 4: On the Move',
  titleUz: 'Yo‘lda: Sayohat va transport',
  desc: "Transport, sayohat so‘zlari; Past Simple (was/were, there was/were), to‘g‘ri va noto‘g‘ri fe’llar, could (Kitob 62–77-betlar)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'e4-1',
      title: 'Lug‘at: Transport va sayohat',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u4_1_q1', 'Transport turlarini juftlang:', [
          { en: 'train', uz: 'poyezd' },
          { en: 'plane', uz: 'samolyot' },
          { en: 'ship', uz: 'kema' },
          { en: 'underground', uz: 'metro' }
        ], 'underground (metro) — yer ostidagi poyezd.'),
        enGl('en_u4_1_q2', 'Sayohat so‘zlarini juftlang:', [
          { en: 'ticket', uz: 'chipta' },
          { en: 'luggage', uz: 'yuk, bagaj' },
          { en: 'passport', uz: 'pasport' },
          { en: 'journey', uz: 'sayohat, yo‘l' }
        ], 'luggage — sanab bo‘lmaydi: much luggage, not «luggages».'),
        enGl('en_u4_1_q3', 'Fe’llarni juftlang:', [
          { en: 'arrive', uz: 'yetib kelmoq' },
          { en: 'leave', uz: 'jo‘nab ketmoq' },
          { en: 'book', uz: 'band qilmoq' },
          { en: 'catch', uz: 'ulgurib olmoq (transport)' }
        ], 'catch a bus — avtobusga ulgurmoq.'),
        en('en_u4_1_q4', 'So‘zni tanlang:', 'You need a ______ to travel to another country.', 'passport', ['ticket office', 'luggage', 'platform'], 'Chet elga chiqish uchun pasport kerak.'),
        en('en_u4_1_q5', 'So‘zni tanlang:', 'We waited for the train on the ______ .', 'platform', ['airport', 'garage', 'harbour'], 'Poyezd kutish joyi — platform.'),
        en('en_u4_1_q6', 'So‘zni tanlang:', 'A ______ is a journey by plane.', 'flight', ['drive', 'ride', 'walk'], 'Samolyotda sayohat — flight.'),
        en('en_u4_1_q7', 'So‘zni tanlang:', 'I ______ the bus at 7:30 every morning.', 'catch', ['book', 'arrive', 'leave'], 'Transportga ulgurib minish — catch.'),
        en('en_u4_1_q8', 'So‘zni tanlang:', 'The train ______ at the station at 9:15.', 'arrives', ['arrive', 'arriving', 'is arrive'], '3-shaxs birlik: arrives.')
      ]
    },
    {
      id: 'e4-2',
      title: 'Past Simple: was / were',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u4_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ at home yesterday evening.', 'was', ['were', 'am', 'been'], 'I/he/she/it + was.'),
        en('en_u4_2_q2', 'To‘g‘ri shaklni tanlang:', 'They ______ in Samarkand last summer.', 'were', ['was', 'are', 'be'], 'we/you/they + were.'),
        en('en_u4_2_q3', 'Inkor shaklni tanlang:', 'She ______ at school yesterday — she was ill.', 'wasn’t', ['weren’t', 'isn’t', 'didn’t'], 'she + wasn’t.'),
        en('en_u4_2_q4', 'Savol shaklini tanlang:', '______ you at the cinema last night?', 'Were', ['Was', 'Did', 'Are'], 'you + Were ...?'),
        en('en_u4_2_q5', 'To‘g‘ri shaklni tanlang:', 'There ______ two tickets in my bag.', 'were', ['was', 'are', 'is'], 'two tickets — ko‘plik -> there were.'),
        en('en_u4_2_q6', 'To‘g‘ri shaklni tanlang:', 'There ______ a big queue at the airport.', 'was', ['were', 'are', 'have'], 'a big queue — birlik -> there was.'),
        en('en_u4_2_q7', 'To‘g‘ri tarjimani tanlang:', '«Kecha men kutubxonada edim.»', 'I was at the library yesterday.', ['I were at the library yesterday.', 'I am at the library yesterday.', 'I was in library yesterday.'], 'was + at the library.'),
        en('en_u4_2_q8', 'To‘g‘ri shaklni tanlang:', '— Where ______ you last weekend?', 'were', ['was', 'did', 'are'], 'you -> were.')
      ]
    },
    {
      id: 'e4-3',
      title: 'Past Simple: to‘g‘ri va noto‘g‘ri fe’llar',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u4_3_q1', 'Fe’lning to‘g‘ri shaklini tanlang:', 'We ______ to Bukhara last year.', 'went', ['goed', 'go', 'gone'], 'go -> went (noto‘g‘ri fe’l).'),
        en('en_u4_3_q2', 'Fe’lning to‘g‘ri shaklini tanlang:', 'She ______ a new dress yesterday.', 'bought', ['buyed', 'buys', 'buy'], 'buy -> bought.'),
        en('en_u4_3_q3', 'Fe’lning to‘g‘ri shaklini tanlang:', 'They ______ football on Saturday.', 'played', ['play', 'plaied', 'playing'], 'To‘g‘ri fe’l: play + -ed.'),
        en('en_u4_3_q4', 'Fe’lning to‘g‘ri shaklini tanlang:', 'I ______ my homework an hour ago.', 'did', ['doed', 'do', 'done'], 'do -> did.'),
        en('en_u4_3_q5', 'Inkor shaklni tanlang:', 'He ______ come to the party.', 'didn’t', ['doesn’t', 'wasn’t', 'not'], 'Past Simple inkori: didn’t + fe’l (to‘liq shakl).'),
        en('en_u4_3_q6', 'Savol shaklini tanlang:', '______ you see the match last night?', 'Did', ['Do', 'Were', 'Was'], 'Past Simple savoli: Did + fe’l.'),
        en('en_u4_3_q7', 'Fe’lning to‘g‘ri shaklini tanlang:', 'We ______ a lot of photos in Registan.', 'took', ['taked', 'take', 'taken'], 'take -> took.'),
        en('en_u4_3_q8', 'Fe’lning to‘g‘ri shaklini tanlang:', 'My mother ______ dinner for the whole family.', 'cooked', ['cook', 'cooks', 'cooking'], 'cook + -ed.')
      ]
    },
    {
      id: 'e4-4',
      title: 'could / couldn’t + Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u4_4_q1', 'To‘g‘ri shaklni tanlang:', 'When I was five, I ______ read but I ______ write.', 'could / couldn’t', ['can / can’t', 'could / can’t', 'can / couldn’t'], 'O‘tgan zamon: could / couldn’t.'),
        en('en_u4_4_q2', 'Fe’lning to‘g‘ri shaklini tanlang:', 'We ______ a taxi to the airport.', 'took', ['taked', 'take', 'taken'], 'take -> took.'),
        en('en_u4_4_q3', 'To‘g‘ri shaklni tanlang:', 'There ______ many people at the station yesterday.', 'were', ['was', 'are', 'is'], 'many people — ko‘plik -> were.'),
        en('en_u4_4_q4', 'Predlogni tanlang:', 'We arrived ______ Tashkent at night.', 'in', ['at', 'to', 'on'], 'arrive in + shahar/davlat; arrive at + bino/joy.'),
        en('en_u4_4_q5', 'Savol shaklini tanlang:', '______ did you go last summer?', 'Where', ['What', 'When', 'Who'], 'Joy so‘rovi — Where.'),
        en('en_u4_4_q6', 'Fe’lning to‘g‘ri shaklini tanlang:', 'She ______ her ticket at home.', 'left', ['leaved', 'leave', 'leaving'], 'leave -> left.'),
        en('en_u4_4_q7', 'Inkor shaklni tanlang:', 'I ______ like the film yesterday.', 'didn’t', ['don’t', 'wasn’t', 'haven’t'], 'O‘tgan zamon inkori: didn’t.'),
        en('en_u4_4_q8', 'To‘g‘ri tarjimani tanlang:', '«Men poyezdda Buxoroga bordim.»', 'I went to Bukhara by train.', ['I go to Bukhara by train.', 'I went to Bukhara on train.', 'I did went to Bukhara by train.'], 'Transport bilan: by train; go -> went.')
      ]
    }
  ]
};

export const enUnit5 = {
  id: 'e5',
  unitLabel: 'A2 • Unit 5',
  emoji: '🎬',
  title: 'Unit 5: Stories',
  titleUz: 'Hikoyalar: Kasblar, kino va san’at',
  desc: "Kasblar, ish joylari va san’at turlari; Past Simple vs Past Continuous, when/while (Kitob 78–93-betlar)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e5-1',
      title: 'Lug‘at: Kasblar va san’at',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u5_1_q1', 'Kasblarni juftlang:', [
          { en: 'actor', uz: 'aktyor' },
          { en: 'director', uz: 'rejissor' },
          { en: 'painter', uz: 'rassom' },
          { en: 'scientist', uz: 'olim' }
        ], 'actor — aktyor, director — rejissor.'),
        enGl('en_u5_1_q2', 'Ish joylarini juftlang:', [
          { en: 'cinema', uz: 'kinoteatr' },
          { en: 'hospital', uz: 'kasalxona' },
          { en: 'laboratory', uz: 'laboratoriya' },
          { en: 'garage', uz: 'avtomobil ustaxonasi' }
        ], 'mechanic works in a garage; scientist works in a laboratory.'),
        enGl('en_u5_1_q3', 'San’at so‘zlarini juftlang:', [
          { en: 'orchestra', uz: 'orkestr' },
          { en: 'band', uz: 'musiqa guruhi' },
          { en: 'novel', uz: 'roman' },
          { en: 'play', uz: 'spektakl' }
        ], 'novel — roman, play — spektakl (teatr uchun).'),
        en('en_u5_1_q4', 'Kasbni tanlang:', 'A ______ plays roles in films and theatre.', 'actor', ['director', 'painter', 'dentist'], 'Rol o‘ynovchi — actor.'),
        en('en_u5_1_q5', 'Kasbni tanlang:', 'A ______ takes care of your teeth.', 'dentist', ['nurse', 'mechanic', 'singer'], 'Tish shifokori — dentist.'),
        en('en_u5_1_q6', 'Kasbni tanlang:', 'A ______ writes for a newspaper.', 'journalist', ['pianist', 'engineer', 'driver'], 'Gazeta uchun yozuvchi — journalist.'),
        en('en_u5_1_q7', 'Ish joyini tanlang:', 'A musician records songs in a ______ .', 'recording studio', ['garage', 'laboratory', 'hospital'], 'Qo‘shiq yozish joyi — recording studio.'),
        en('en_u5_1_q8', 'So‘zni tanlang:', 'He plays the guitar in a ______ .', 'band', ['novel', 'play', 'studio'], 'Musiqa guruhi — band.')
      ]
    },
    {
      id: 'e5-2',
      title: 'Past Simple vs Past Continuous',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u5_2_q1', 'To‘g‘ri shaklni tanlang:', 'At 8 o’clock yesterday I ______ dinner.', 'was having', ['had', 'were having', 'am having'], 'Ma’lum bir vaqtda davom etgan ish — Past Continuous.'),
        en('en_u5_2_q2', 'To‘g‘ri shaklni tanlang:', 'They ______ TV when the phone rang.', 'were watching', ['watched', 'was watching', 'watch'], 'Davom etayotgan ish: were watching.'),
        en('en_u5_2_q3', 'To‘g‘ri shaklni tanlang:', 'While she ______ , her brother was playing.', 'was reading', ['read', 'were reading', 'reads'], 'While + Past Continuous.'),
        en('en_u5_2_q4', 'To‘g‘ri shaklni tanlang:', 'I ______ my leg while I was skiing.', 'broke', ['was breaking', 'break', 'broken'], 'Qisqa tugallangan ish — Past Simple: broke.'),
        en('en_u5_2_q5', 'To‘g‘ri shaklni tanlang:', 'It ______ when we left the house.', 'was raining', ['rained', 'were raining', 'rains'], 'Orqa fon holati — was raining.'),
        en('en_u5_2_q6', 'To‘g‘ri shaklni tanlang:', 'When I saw him, he ______ a book.', 'was reading', ['read', 'reads', 'were reading'], 'Ko‘rgan paytda davom etayotgan ish.'),
        en('en_u5_2_q7', 'To‘g‘ri shaklni tanlang:', 'We ______ to music when the lights went out.', 'were listening', ['listened', 'was listening', 'listen'], 'we + were + -ing.'),
        en('en_u5_2_q8', 'To‘g‘ri tarjimani tanlang:', '«Men uyga kirganimda, onam ovqat pishirayotgan edi.»', 'When I came home, my mother was cooking.', ['When I came home, my mother cooked.', 'When I was coming home, my mother cooked.', 'When I come home, my mother was cooking.'], 'Qisqa ish — came, fon — was cooking.')
      ]
    },
    {
      id: 'e5-3',
      title: 'when / while',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u5_3_q1', 'Bog‘lovchini tanlang:', '______ I was walking home, I met an old friend.', 'While', ['When', 'During', 'As soon'], 'while + davomiy ish (Past Continuous).'),
        en('en_u5_3_q2', 'Bog‘lovchini tanlang:', 'I was cooking ______ the telephone rang.', 'when', ['while', 'during', 'that'], 'when + qisqa tugallangan ish (Past Simple).'),
        en('en_u5_3_q3', 'Bog‘lovchini tanlang:', 'She called me ______ I was doing my homework.', 'while', ['when', 'during', 'until'], 'while + Past Continuous.'),
        en('en_u5_3_q4', 'Bog‘lovchini tanlang:', '______ he opened the door, the cat ran out.', 'When', ['While', 'During', 'Since'], 'when + Past Simple.'),
        en('en_u5_3_q5', 'To‘g‘ri gapni tanlang:', '«U kitob o‘qiyotganda uxlab qoldi.»', 'He fell asleep while he was reading a book.', ['He fell asleep while he read a book.', 'He was falling asleep while he read a book.', 'He fell asleep when he was reading a book.'], 'while + was reading; asosiy ish — fell asleep.'),
        en('en_u5_3_q6', 'Bog‘lovchini tanlang:', 'We were playing football ______ it started to rain.', 'when', ['while', 'during', 'because'], 'when + qisqa hodisa.'),
        en('en_u5_3_q7', 'So‘zni tanlang:', '______ the film, I fell asleep.', 'During', ['While', 'When', 'Between'], 'Ot bilan — during; fe’l bilan — while/when.'),
        en('en_u5_3_q8', 'To‘g‘ri gapni tanlang:', '«Ular suzayotganda kema ko‘rindi.»', 'They saw a ship while they were swimming.', ['They saw a ship while they swam.', 'They were seeing a ship while they swam.', 'They saw a ship when they were swim.'], 'while + were swimming.')
      ]
    },
    {
      id: 'e5-4',
      title: 'Unit 5 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u5_4_q1', 'To‘g‘ri shaklni tanlang:', 'At 10 p.m. last night I ______ .', 'was sleeping', ['slept', 'am sleeping', 'were sleeping'], 'O‘sha paytda davom etgan ish.'),
        en('en_u5_4_q2', 'Kasbni tanlang:', 'A ______ makes and repairs machines.', 'mechanic', ['singer', 'actor', 'dentist'], 'Mashina ta’mirlovchi — mechanic.'),
        en('en_u5_4_q3', 'To‘g‘ri shaklni tanlang:', 'She ______ when I called her.', 'was studying', ['studied', 'studies', 'were studying'], 'called — qisqa ish, studying — davomiy.'),
        en('en_u5_4_q4', 'Bog‘lovchini tanlang:', 'I broke my arm ______ I was playing basketball.', 'while', ['when', 'during', 'so'], 'while + Past Continuous.'),
        en('en_u5_4_q5', 'To‘g‘ri shaklni tanlang:', 'We ______ the museum last Sunday.', 'visited', ['were visiting', 'visit', 'visiting'], 'last Sunday — tugallangan ish: Past Simple.'),
        en('en_u5_4_q6', 'So‘zni tanlang:', 'A ______ writes novels and stories.', 'writer', ['director', 'pianist', 'nurse'], 'Yozuvchi — writer.'),
        en('en_u5_4_q7', 'To‘g‘ri gapni tanlang:', '«Men televizor ko‘rayotganimda u kirdi.»', 'He came in while I was watching TV.', ['He came in while I watched TV.', 'He was coming in while I watched TV.', 'He came in during I was watching TV.'], 'while + was watching.'),
        en('en_u5_4_q8', 'To‘g‘ri shaklni tanlang:', 'They ______ home at midnight.', 'got', ['were getting', 'get', 'getting'], 'Tugallangan harakat — got.')
      ]
    }
  ]
};
