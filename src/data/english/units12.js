import { en, enGl } from './enHelpers.js';

// ============================================================
// Registon A2 — Starter Unit + Unit 1 + Unit 2
// ============================================================

export const enStarterUnit = {
  id: 'es',
  unitLabel: 'Starter',
  emoji: '📖',
  title: 'Starter Unit: First Steps',
  titleUz: 'Boshlang‘ich Bo‘lim: Birinchi Qadamlar',
  desc: "Sinf jihozlari, davlatlar va millatlar, oila, to be fe'li, have got (Kitob 6–13-betlar)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#2563eb] to-[#1e40af]',
  lessons: [
    {
      id: 'es-1',
      title: 'Lug‘at: Sinf va dunyo',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_es_1_q1', 'Sinf jihozlarini o‘zbekcha tarjimasi bilan juftlang:', [
          { en: 'whiteboard', uz: 'oq doska' },
          { en: 'desk', uz: 'parta' },
          { en: 'rubber', uz: 'o‘chirg‘ich' },
          { en: 'ruler', uz: 'chizg‘ich' }
        ], 'whiteboard — oq doska, desk — parta, rubber — o‘chirg‘ich, ruler — chizg‘ich.'),
        enGl('en_es_1_q2', 'Davlatlarni juftlang:', [
          { en: 'the UK', uz: 'Buyuk Britaniya' },
          { en: 'Canada', uz: 'Kanada' },
          { en: 'Australia', uz: 'Avstraliya' },
          { en: 'Japan', uz: 'Yaponiya' }
        ], 'the UK — Buyuk Britaniya. Davlat nomlari inglizchada bosh harf bilan yoziladi.'),
        enGl('en_es_1_q3', 'Oila a’zolarini juftlang:', [
          { en: 'cousin', uz: 'amakivachcha' },
          { en: 'aunt', uz: 'amma / xola' },
          { en: 'grandmother', uz: 'buvi' },
          { en: 'parents', uz: 'ota-ona' }
        ], 'parents — ota-ona (ko‘plik), aunt — amma yoki xola.'),
        en('en_es_1_q4', '«o‘chirg‘ich» so‘zining inglizchasi qaysi?', 'Men doskadagi xatoni o‘chirdim: I need a ______ .', 'rubber', ['ruler', 'notebook', 'sharpener'], 'rubber (amerikancha: eraser) — o‘chirg‘ich.'),
        en('en_es_1_q5', 'Millatni to‘g‘ri tanlang:', 'Anna is from Canada. She is ______ .', 'Canadian', ['Canadan', 'Canada', 'Canadese'], 'Davlat + -ian/-an: Canada -> Canadian.'),
        en('en_es_1_q6', 'Oila a’zosini toping:', 'My mother’s brother is my ______ .', 'uncle', ['aunt', 'cousin', 'grandfather'], 'Onaning akasi/ukasi — uncle (amaki/tog‘a).'),
        en('en_es_1_q7', 'Maktab fanini toping:', '______ is my favourite subject. I love numbers and problems.', 'Maths', ['Art', 'PE', 'Geography'], 'Maths (matematika) — sonlar va masalalar. PE — jismoniy tarbiya.'),
        en('en_es_1_q8', 'Ta’rifni to‘ldiring:', 'My sister has got long ______ hair.', 'curly', ['curls', 'curling', 'curled'], 'Sifat ot oldidan o‘zgarmaydi: long curly hair.')
      ]
    },
    {
      id: 'es-2',
      title: 'To be va ega olmoshlari',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_es_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ a student at School No. 12.', 'am', ['is', 'are', 'be'], 'I + am, he/she/it + is, we/you/they + are.'),
        en('en_es_2_q2', 'To‘g‘ri shaklni tanlang:', 'My brother ______ ten years old.', 'is', ['am', 'are', 'be'], 'My brother = he -> is.'),
        en('en_es_2_q3', 'To‘g‘ri shaklni tanlang:', 'We ______ from Uzbekistan.', 'are', ['is', 'am', 'be'], 'We + are.'),
        en('en_es_2_q4', 'Olmoshni tanlang:', '______ is my teacher. She is very kind.', 'She', ['He', 'It', 'They'], 'Ayol kishi haqida — she.'),
        en('en_es_2_q5', 'Olmoshni tanlang:', 'Tom and I are friends. ______ are in Class 8.', 'We', ['They', 'You', 'He'], 'Tom and I = we.'),
        en('en_es_2_q6', 'Olmoshni tanlang:', 'This is my bag. ______ is blue.', 'It', ['He', 'She', 'They'], 'Narsa (bag) — it.'),
        en('en_es_2_q7', 'Qisqa javobni to‘ldiring:', '— Are you from Tashkent? — Yes, I ______ .', 'am', ['is', 'are', 'be'], 'Are you...? — Yes, I am. (qisqa javobda olmosh + to be)'),
        en('en_es_2_q8', 'To‘g‘ri shaklni tanlang:', 'My parents ______ teachers.', 'are', ['is', 'am', 'be'], 'parents — ko‘plik, shuning uchun are.')
      ]
    },
    {
      id: 'es-3',
      title: 'Have got & ko‘rsatish olmoshlari',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_es_3_q1', 'Have got ning to‘g‘ri shakli:', 'I ______ got two sisters.', 'have', ['has', 'am', 'is'], 'I/you/we/they + have got; he/she/it + has got.'),
        en('en_es_3_q2', 'Have got ning to‘g‘ri shakli:', 'She ______ got a new bike.', 'has', ['have', 'is', 'are'], 'She (3-shaxs birlik) + has got.'),
        en('en_es_3_q3', 'Ko‘rsatish olmoshini tanlang:', '______ books are mine. (yaqin turgan, ko‘plik)', 'These', ['This', 'That', 'Those'], 'This/these — yaqin; that/those — uzoq. Ko‘plik: these / those.'),
        en('en_es_3_q4', 'Ko‘rsatish olmoshini tanlang:', '______ is my pen. (uzoqda turgan, birlik)', 'That', ['This', 'These', 'Those'], 'Birlik + uzoq = that.'),
        en('en_es_3_q5', 'Inkor gapni to‘ldiring:', 'We haven’t ______ a car.', 'got', ['get', 'have', 'has'], 'have got ning inkori: haven’t got.'),
        en('en_es_3_q6', 'Buyruq gapni tanlang:', '______ your books on the desk, please!', 'Put', ['To put', 'Putting', 'Puts'], 'Buyruq gap fe’lning boshlang‘ich shaklida boshlanadi: Put!'),
        en('en_es_3_q7', 'Vaqtni to‘g‘ri ayting:', 'Soat 7:15. Inglizchada qanday aytiladi?', 'It’s quarter past seven.', ['It’s quarter to seven.', 'It’s half past seven.', 'It’s half to seven.'], 'quarter past — o‘tgan 15 daqiqa; quarter to — qolgan 15 daqiqa.'),
        en('en_es_3_q8', 'Egalik olmoshini tanlang:', 'My father’s car is new. ______ colour is black.', 'Its', ['It’s', 'It', 'Their'], 'Narsaga tegishli egalik: its (apostrofsiz). It’s = it is.')
      ]
    },
    {
      id: 'es-4',
      title: 'Starter Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 30,
      questions: [
        en('en_es_4_q1', 'Egalik olmoshini tanlang:', '______ name is Aziza. (meniki)', 'My', ['I', 'Me', 'Mine'], 'Ot oldidan egalik sifatdoshi: my name.'),
        en('en_es_4_q2', 'Egalik olmoshini tanlang:', 'This is my friend. ______ name is Bekzod.', 'His', ['Her', 'Him', 'He'], 'Bekzod — o‘g‘il bola, shuning uchun his.'),
        en('en_es_4_q3', 'Egalik olmoshini tanlang:', 'Are these ______ pens? (sizniki)', 'your', ['you', 'yours', 'your’s'], 'Ot oldidan: your pens.'),
        en('en_es_4_q4', 'To‘g‘ri tarjimani tanlang:', '«Bu mening kitobim.»', 'This is my book.', ['This is book my.', 'This my is book.', 'This is mine book.'], 'Inglizchada tartib: ega + fe’l + egalik + ot.'),
        en('en_es_4_q5', 'To be shaklini tanlang:', 'The children ______ in the classroom.', 'are', ['is', 'am', 'be'], 'children — ko‘plik -> are.'),
        en('en_es_4_q6', 'Egalik olmoshini tanlang:', 'I have got a cat. ______ name is Tom.', 'Its', ['It’s', 'His', 'Hers'], 'Hayvon uchun — its.'),
        en('en_es_4_q7', 'To‘g‘ri tarjimani tanlang:', '«Sinfda yigirma nafar o‘quvchi bor.»', 'There are twenty students in the classroom.', ['There is twenty students in the classroom.', 'It has twenty students in classroom.', 'The classroom are twenty students.'], 'Ko‘plikda: There are + ko‘plik ot.'),
        en('en_es_4_q8', 'To‘g‘ri tarjimani tanlang:', '«Mening ismim Jasur.»', 'My name is Jasur.', ['I name is Jasur.', 'Me name is Jasur.', 'Mine name is Jasur.'], 'My name is ... — «mening ismim ...».')
      ]
    }
  ]
};

export const enUnit1 = {
  id: 'e1',
  unitLabel: 'A2 • Unit 1',
  emoji: '⏰',
  title: 'Unit 1: From Day to Day',
  titleUz: 'Kundan-kunga: Kundalik hayot',
  desc: "Kundalik ishlar, bo‘sh vaqt mashg‘ulotlari, shahardagi joylar; Present Simple, chastota ravishlari va vaqt predloglari (Kitob 14–29-betlar)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e1-1',
      title: 'Lug‘at: Kundalik ishlar',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u1_1_q1', 'Kundalik ishlarni juftlang:', [
          { en: 'get up', uz: 'o‘rindan turmoq' },
          { en: 'have breakfast', uz: 'nonushta qilmoq' },
          { en: 'do homework', uz: 'uyga vazifa qilmoq' },
          { en: 'go to bed', uz: 'uxlashga yotmoq' }
        ], 'get up — o‘rindan turmoq. Diqqat: go to bed — yotmoq, go to sleep — uxlab qolmoq.'),
        enGl('en_u1_1_q2', 'Bo‘sh vaqt mashg‘ulotlarini juftlang:', [
          { en: 'play football', uz: 'futbol o‘ynamoq' },
          { en: 'go swimming', uz: 'suzishga bormoq' },
          { en: 'ride a bike', uz: 'velosiped minmoq' },
          { en: 'listen to music', uz: 'musiqa tinglamoq' }
        ], 'go + -ing: go swimming, go shopping, go fishing.'),
        enGl('en_u1_1_q3', 'Shahardagi joylarni juftlang:', [
          { en: 'library', uz: 'kutubxona' },
          { en: 'cinema', uz: 'kinoteatr' },
          { en: 'shopping centre', uz: 'savdo markazi' },
          { en: 'museum', uz: 'muzey' }
        ], 'library — kutubxona, shopping centre — savdo markazi.'),
        en('en_u1_1_q4', 'Fe’lni to‘g‘ri tanlang:', 'I ______ up at seven o’clock every morning.', 'get', ['gets', 'getting', 'got'], 'I bilan fe’l -s olmaydi: I get up.'),
        en('en_u1_1_q5', 'Fe’lni to‘g‘ri tanlang:', 'She ______ her homework in the evening.', 'does', ['do', 'doing', 'did'], 'do homework — she does homework (3-shaxs: does).'),
        en('en_u1_1_q6', 'Predlogni tanlang:', 'We go to the sports centre ______ Saturday.', 'on', ['in', 'at', 'by'], 'Hafta kunlari bilan — on: on Saturday.'),
        en('en_u1_1_q7', '«tushlik qilmoq» qanday aytiladi?', 'We usually ______ at one o’clock.', 'have lunch', ['have breakfast', 'have dinner', 'have a shower'], 'have breakfast / lunch / dinner — nonushta / tushlik / kechki ovqat.'),
        en('en_u1_1_q8', 'So‘zni tanlang:', 'My favourite place is the ______ — I love reading books there.', 'library', ['cinema', 'museum', 'café'], 'Kitob o‘qiladigan joy — library.')
      ]
    },
    {
      id: 'e1-2',
      title: 'Present Simple: +, –, ?',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u1_2_q1', 'Fe’lning to‘g‘ri shaklini tanlang:', 'She ______ to school by bus.', 'goes', ['go', 'going', 'goed'], 'he/she/it + fe’l + -s: she goes.'),
        en('en_u1_2_q2', 'Fe’lning to‘g‘ri shaklini tanlang:', 'They ______ football every Sunday.', 'play', ['plays', 'playing', 'is play'], 'they — ko‘plik, fe’l -s olmaydi.'),
        en('en_u1_2_q3', 'Inkor shaklni tanlang:', 'He ______ like fish.', 'doesn’t', ['don’t', 'isn’t', 'not'], 'he/she/it uchun inkor: doesn’t + fe’l.'),
        en('en_u1_2_q4', 'Savol shaklini tanlang:', '— ______ you live in Tashkent? — Yes, I do.', 'Do', ['Does', 'Are', 'Is'], 'you bilan savol: Do you ...?'),
        en('en_u1_2_q5', 'Fe’lning to‘g‘ri shaklini tanlang:', 'My sister ______ TV in the evening.', 'watches', ['watch', 'watching', 'watchs'], '-ch, -sh, -s, -x, -o bilan tugasa: -es: watch -> watches.'),
        en('en_u1_2_q6', 'Inkor shaklni tanlang:', 'We ______ get up early on Sundays.', 'don’t', ['doesn’t', 'aren’t', 'not'], 'we bilan inkor: don’t + fe’l.'),
        en('en_u1_2_q7', 'Savol shaklini tanlang:', '______ your brother play tennis?', 'Does', ['Do', 'Is', 'Are'], 'your brother = he -> Does ...?'),
        en('en_u1_2_q8', 'Fe’lning to‘g‘ri shaklini tanlang:', 'I ______ breakfast at 7:00.', 'have', ['has', 'having', 'haves'], 'I have; he/she has.')
      ]
    },
    {
      id: 'e1-3',
      title: 'Chastota ravishlari & vaqt predloglari',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u1_3_q1', 'To‘g‘ri gapni tanlang:', 'always (har doim) qaysi gapda to‘g‘ri joylashgan?', 'I usually go to bed at ten.', ['I go usually to bed at ten.', 'I go to bed usually at ten.', 'Usually I go at ten to bed.'], 'Chastota ravishi asosiy fe’ldan oldin turadi: I usually go ...'),
        en('en_u1_3_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ late for school. (hech qachon)', 'is never', ['never is', 'never', 'is not never'], 'to be fe’lidan keyin: is never.'),
        en('en_u1_3_q3', '«har doim» so‘zining inglizchasi:', 'I ______ do my homework after school.', 'always', ['usually', 'sometimes', 'never'], 'always — har doim, usually — odatda, sometimes — ba’zan, never — hech qachon.'),
        en('en_u1_3_q4', 'Predlogni tanlang:', 'My birthday is ______ May.', 'in', ['on', 'at', 'by'], 'Oy va yil bilan — in: in May, in 2026.'),
        en('en_u1_3_q5', 'Predlogni tanlang:', 'The lesson starts ______ 9 o’clock.', 'at', ['in', 'on', 'by'], 'Aniq vaqt bilan — at: at 9 o’clock.'),
        en('en_u1_3_q6', 'Predlogni tanlang:', 'We play football ______ Friday.', 'on', ['in', 'at', 'by'], 'Hafta kuni bilan — on: on Friday.'),
        en('en_u1_3_q7', 'Savolni to‘ldiring:', '— ______ do you get up? — At half past six.', 'What time', ['How time', 'When time', 'What hour'], 'Vaqtni so‘rashda: What time ...?'),
        en('en_u1_3_q8', 'Predlogni tanlang:', 'I go to the swimming pool ______ the afternoon.', 'in', ['on', 'at', 'by'], 'in the morning / in the afternoon / in the evening, lekin at night.')
      ]
    },
    {
      id: 'e1-4',
      title: 'Unit 1 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u1_4_q1', 'Fe’lning to‘g‘ri shaklini tanlang:', 'My mother ______ up at five o’clock.', 'gets', ['get', 'getting', 'getted'], 'my mother = she -> gets.'),
        en('en_u1_4_q2', 'Qisqa javobni tanlang:', '— Do you like tea? — No, I ______ .', 'don’t', ['doesn’t', 'am not', 'not'], 'Do ...? savoliga qisqa javob: Yes, I do / No, I don’t.'),
        en('en_u1_4_q3', 'Fe’lning to‘g‘ri shaklini tanlang:', 'He ______ his homework after dinner.', 'does', ['do', 'doing', 'dos'], 'he -> does.'),
        en('en_u1_4_q4', 'Fe’lning to‘g‘ri shaklini tanlang:', 'We ______ to the cinema on Sundays.', 'go', ['goes', 'going', 'are go'], 'we -> go.'),
        en('en_u1_4_q5', 'To‘g‘ri tarjimani tanlang:', '«Men hech qachon kech qolmayman.»', 'I am never late.', ['I never am late.', 'I am not never late.', 'Never I am late.'], 'never to be fe’lidan keyin: am never.'),
        en('en_u1_4_q6', 'Predlogni tanlang:', 'The film starts ______ 8 p.m.', 'at', ['in', 'on', 'of'], 'Soat vaqti bilan — at.'),
        en('en_u1_4_q7', 'Fe’lning to‘g‘ri shaklini tanlang:', 'She ______ English very well.', 'speaks', ['speak', 'speaking', 'is speak'], 'she -> speaks.'),
        en('en_u1_4_q8', 'Savol shaklini tanlang:', '______ your parents work in an office?', 'Do', ['Does', 'Are', 'Is'], 'your parents = they -> Do ...?')
      ]
    }
  ]
};

export const enUnit2 = {
  id: 'e2',
  unitLabel: 'A2 • Unit 2',
  emoji: '🏠',
  title: 'Unit 2: Welcome Home',
  titleUz: 'Uyga xush kelibsiz: Uy va jihozlar',
  desc: "Uy xonalari, mebel va uy ishlari; there is/are, joy predloglari, Present Continuous (Kitob 30–45-betlar)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e2-1',
      title: 'Lug‘at: Xonalar va mebel',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u2_1_q1', 'Uy xonalarini juftlang:', [
          { en: 'living room', uz: 'mehmonxona' },
          { en: 'bedroom', uz: 'yotoqxona' },
          { en: 'kitchen', uz: 'oshxona' },
          { en: 'bathroom', uz: 'hammom' }
        ], 'living room — mehmonxona, kitchen — oshxona.'),
        enGl('en_u2_1_q2', 'Mebel va jihozlarni juftlang:', [
          { en: 'sofa', uz: 'divan' },
          { en: 'wardrobe', uz: 'kiyim shkafi' },
          { en: 'fridge', uz: 'muzlatgich' },
          { en: 'carpet', uz: 'gilam' }
        ], 'wardrobe — kiyim shkafi, cupboard — oshxona javoni.'),
        enGl('en_u2_1_q3', 'Uy ishlarini juftlang:', [
          { en: 'do the washing-up', uz: 'idish yuvmoq' },
          { en: 'make the bed', uz: 'karavotni yig‘ishtirmoq' },
          { en: 'sweep the floor', uz: 'pol supurmoq' },
          { en: 'take out the rubbish', uz: 'axlatni chiqarmoq' }
        ], 'washing-up — idishlar; rubbish — axlat.'),
        en('en_u2_1_q4', 'So‘zni tanlang:', 'We cook and eat in the ______ .', 'kitchen', ['bedroom', 'bathroom', 'garage'], 'Ovqat pishiriladigan joy — kitchen.'),
        en('en_u2_1_q5', 'So‘zni tanlang:', 'I keep my clothes in the ______ .', 'wardrobe', ['fridge', 'sink', 'mirror'], 'Kiyim — wardrobe.'),
        en('en_u2_1_q6', 'So‘zni tanlang:', 'The plates are dirty. Let’s do the ______ .', 'washing-up', ['shopping', 'beds', 'floor'], 'Idish yuvish — do the washing-up.'),
        en('en_u2_1_q7', 'So‘zni tanlang:', 'There is a big ______ on the floor in the living room.', 'carpet', ['curtain', 'cupboard', 'cooker'], 'Poldagi gilam — carpet.'),
        en('en_u2_1_q8', '«kir yuvmoq» qanday aytiladi?', 'On Saturdays my mother ______ .', 'does the washing', ['does the washing-up', 'makes the bed', 'tidies up'], 'do the washing — kir yuvish; do the washing-up — idish yuvish.')
      ]
    },
    {
      id: 'e2-2',
      title: 'There is / There are + joy predloglari',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u2_2_q1', 'To‘g‘ri shaklni tanlang:', '______ a book on the table.', 'There is', ['There are', 'It is', 'There have'], 'Birlik ot bilan: There is.'),
        en('en_u2_2_q2', 'To‘g‘ri shaklni tanlang:', '______ four chairs in the kitchen.', 'There are', ['There is', 'It is', 'There have'], 'Ko‘plik ot bilan: There are.'),
        en('en_u2_2_q3', 'So‘zni tanlang:', 'There aren’t ______ pictures on the wall.', 'any', ['some', 'a', 'much'], 'Inkor va savolda — any.'),
        en('en_u2_2_q4', 'Predlogni tanlang:', 'The cat is ______ the table. (stol ostida)', 'under', ['on', 'in', 'between'], 'under — ostida.'),
        en('en_u2_2_q5', 'Predlogni tanlang:', 'The bank is ______ the shop and the café.', 'between', ['next', 'opposite', 'behind'], 'between A and B — A va B orasida.'),
        en('en_u2_2_q6', 'To‘g‘ri shaklni tanlang:', 'There ______ some milk in the fridge.', 'is', ['are', 'have', 'be'], 'milk — sanab bo‘lmaydigan ot, shuning uchun is.'),
        en('en_u2_2_q7', 'Predlogni tanlang:', 'The lamp is ______ the bed. (karavot yonida)', 'next to', ['between', 'under', 'on'], 'next to — yonida.'),
        en('en_u2_2_q8', 'Savol shaklini tanlang:', '______ there a TV in your room?', 'Is', ['Are', 'Have', 'Do'], 'a TV — birlik -> Is there ...?')
      ]
    },
    {
      id: 'e2-3',
      title: 'Present Continuous',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u2_3_q1', 'To‘g‘ri shaklni tanlang:', 'Look! The baby ______ .', 'is sleeping', ['sleeps', 'sleep', 'are sleeping'], 'Hozir bo‘layotgan ish: am/is/are + fe’l-ing.'),
        en('en_u2_3_q2', 'To‘g‘ri shaklni tanlang:', 'I ______ TV now.', 'am watching', ['watch', 'watches', 'is watching'], 'I + am + watching.'),
        en('en_u2_3_q3', 'To‘g‘ri shaklni tanlang:', 'They ______ football at the moment.', 'are playing', ['play', 'is playing', 'plays'], 'they + are + playing.'),
        en('en_u2_3_q4', 'To‘g‘ri shaklni tanlang:', 'She ______ a shower right now.', 'is having', ['has', 'have', 'are having'], 'she + is + having.'),
        en('en_u2_3_q5', 'Inkor shaklni tanlang:', 'We ______ dinner now — we are waiting for dad.', 'aren’t having', ['don’t have', 'not having', 'isn’t having'], 'Present Continuous inkori: aren’t + fe’l-ing.'),
        en('en_u2_3_q6', 'Javobni to‘ldiring:', '— What are you doing? — I ______ my homework.', 'am doing', ['do', 'does', 'are doing'], 'you -> I am doing.'),
        en('en_u2_3_q7', 'To‘g‘ri shaklni tanlang:', 'The children ______ in the garden now.', 'are playing', ['is playing', 'play', 'plays'], 'children — ko‘plik -> are.'),
        en('en_u2_3_q8', 'To‘g‘ri shaklni tanlang:', 'It ______ outside. Take an umbrella!', 'is raining', ['rains', 'rain', 'are raining'], 'Hozirgi payt: It is raining.')
      ]
    },
    {
      id: 'e2-4',
      title: 'Simple vs Continuous + Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u2_4_q1', 'Ikkala bo‘sh joyni to‘g‘ri to‘ldiring:', 'I usually ______ tea, but today I ______ coffee.', 'drink / am drinking', ['am drinking / drink', 'drinks / am drinking', 'drink / drink'], 'Odat — Present Simple, hozirgi payt — Continuous.'),
        en('en_u2_4_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ to school every day.', 'walks', ['is walking', 'walk', 'walking'], 'every day — odat, Present Simple.'),
        en('en_u2_4_q3', 'To‘g‘ri shaklni tanlang:', 'Be quiet! The baby ______ .', 'is sleeping', ['sleeps', 'sleep', 'are sleeping'], 'Hozir — Continuous.'),
        en('en_u2_4_q4', 'To‘g‘ri shaklni tanlang:', 'My father ______ work at 8 o’clock every morning.', 'starts', ['is starting', 'start', 'starting'], 'every morning — odat.'),
        en('en_u2_4_q5', 'To‘g‘ri shaklni tanlang:', 'They ______ TV at the moment.', 'are watching', ['watch', 'watches', 'is watching'], 'at the moment — Continuous.'),
        en('en_u2_4_q6', 'To‘g‘ri shaklni tanlang:', 'We ______ to the park on Sundays.', 'go', ['are going', 'goes', 'going'], 'on Sundays — odat, Present Simple.'),
        en('en_u2_4_q7', 'To‘g‘ri shaklni tanlang:', 'Look! It ______ .', 'is snowing', ['snows', 'snow', 'are snowing'], 'Look! — hozirgi payt.'),
        en('en_u2_4_q8', 'To‘g‘ri shaklni tanlang:', 'He never ______ meat.', 'eats', ['is eating', 'eat', 'eating'], 'never — odat, Present Simple; he -> eats.')
      ]
    }
  ]
};
