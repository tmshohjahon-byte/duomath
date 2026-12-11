import { en, enGl } from './enHelpers.js';

// ============================================================
// Registon A2 — Unit 9, Unit 10
// ============================================================

export const enUnit9 = {
  id: 'e9',
  unitLabel: 'A2 • Unit 9',
  emoji: '👕',
  title: 'Unit 9: Fashion & Shopping',
  titleUz: 'Moda va xarid: Kiyim-kechak',
  desc: "Kiyim-kechak va xarid lug‘ati; Present Perfect (for/since) va Past Simple bilan farqi (Kitob 114–129-betlar)",
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]',
  lessons: [
    {
      id: 'e9-1',
      title: 'Lug‘at: Kiyim va xarid',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u9_1_q1', 'Kiyimlarni juftlang:', [
          { en: 'trousers', uz: 'shim' },
          { en: 'jacket', uz: 'kurtka' },
          { en: 'dress', uz: 'ko‘ylak (ayollar)' },
          { en: 'scarf', uz: 'sharf' }
        ], 'trousers — doim ko‘plikda: a pair of trousers.'),
        enGl('en_u9_1_q2', 'Poyabzal va aksessuarlarni juftlang:', [
          { en: 'trainers', uz: 'krossovka' },
          { en: 'boots', uz: 'etik' },
          { en: 'gloves', uz: 'qo‘lqop' },
          { en: 'belt', uz: 'kamar' }
        ], 'trainers — krossovka, gloves — qo‘lqop (juft).'),
        enGl('en_u9_1_q3', 'Xarid so‘zlarini juftlang:', [
          { en: 'shop assistant', uz: 'sotuvchi' },
          { en: 'receipt', uz: 'chek' },
          { en: 'discount', uz: 'chegirma' },
          { en: 'try on', uz: 'kiyib ko‘rmoq' }
        ], 'receipt — xarid cheki; try on — kiyib ko‘rmoq.'),
        en('en_u9_1_q4', 'So‘zni tanlang:', 'I need a new ______ for winter — it’s very cold.', 'coat', ['T-shirt', 'shorts', 'socks'], 'Qishki ustki kiyim — coat.'),
        en('en_u9_1_q5', 'So‘zni tanlang:', 'Can I ______ this shirt, please?', 'try on', ['try', 'put', 'wear on'], 'Kiyib ko‘rish — try on.'),
        en('en_u9_1_q6', 'So‘zni tanlang:', 'These shoes are too small. I need a bigger ______ .', 'size', ['price', 'colour', 'receipt'], 'O‘lcham — size.'),
        en('en_u9_1_q7', 'So‘zni tanlang:', 'The jacket was 500 000 so‘m, but with a 20% ______ it’s cheaper.', 'discount', ['receipt', 'change', 'size'], 'Chegirma — discount.'),
        en('en_u9_1_q8', 'So‘zni tanlang:', 'She is wearing a beautiful silver ______ on her finger.', 'ring', ['belt', 'scarf', 'hat'], 'Barmoqqa taqiladigan taqinchoq — ring.')
      ]
    },
    {
      id: 'e9-2',
      title: 'Present Perfect: for / since',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u9_2_q1', 'So‘zni tanlang:', 'I have known her ______ three years.', 'for', ['since', 'from', 'during'], 'for + vaqt davri (three years).'),
        en('en_u9_2_q2', 'So‘zni tanlang:', 'She has lived here ______ 2019.', 'since', ['for', 'from', 'in'], 'since + aniq nuqta (2019).'),
        en('en_u9_2_q3', 'So‘zni tanlang:', 'We have been friends ______ we were children.', 'since', ['for', 'during', 'from'], 'since + gap (we were children).'),
        en('en_u9_2_q4', 'So‘zni tanlang:', 'He has worked in this shop ______ six months.', 'for', ['since', 'in', 'at'], 'for + six months.'),
        en('en_u9_2_q5', 'To‘g‘ri shaklni tanlang:', 'They ______ married for ten years.', 'have been', ['has been', 'are', 'were'], 'they + have been.'),
        en('en_u9_2_q6', 'To‘g‘ri shaklni tanlang:', 'I ______ this jacket since Monday.', 'have had', ['has had', 'have', 'had'], 'have + V3 (had) + since.'),
        en('en_u9_2_q7', 'To‘g‘ri gapni tanlang:', '«U ikki soatdan beri xarid qilmoqda.»', 'She has been shopping for two hours.', ['She is shopping for two hours.', 'She has been shopping since two hours.', 'She shops for two hours.'], 'for + davr; since + nuqta.'),
        en('en_u9_2_q8', 'To‘g‘ri javobni tanlang:', '— How long have you had this bag? — ______ two years.', 'For', ['Since', 'From', 'During'], '«How long ...?» savoliga javob: For two years.')
      ]
    },
    {
      id: 'e9-3',
      title: 'Present Perfect vs Past Simple',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u9_3_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ my keys yesterday.', 'lost', ['have lost', 'has lost', 'lose'], 'yesterday — aniq o‘tgan vaqt -> Past Simple.'),
        en('en_u9_3_q2', 'To‘g‘ri shaklni tanlang:', 'I ______ my keys. I can’t open the door now.', 'have lost', ['lost', 'has lost', 'lose'], 'Natija hozir muhim -> Present Perfect.'),
        en('en_u9_3_q3', 'To‘g‘ri shaklni tanlang:', 'She ______ to Samarkand last year.', 'went', ['has gone', 'has been', 'goes'], 'last year -> Past Simple.'),
        en('en_u9_3_q4', 'To‘g‘ri shaklni tanlang:', 'She ______ to Samarkand three times.', 'has been', ['went', 'was', 'has gone'], 'Tajriba (necha marta) -> have/has been.'),
        en('en_u9_3_q5', 'To‘g‘ri shaklni tanlang:', 'We ______ that film two days ago.', 'watched', ['have watched', 'has watched', 'watch'], 'ago -> Past Simple.'),
        en('en_u9_3_q6', 'To‘g‘ri shaklni tanlang:', '— ______ you ever bought clothes online?', 'Have', ['Did', 'Are', 'Do'], 'ever bilan — Have you ever ...?'),
        en('en_u9_3_q7', 'To‘g‘ri shaklni tanlang:', 'When ______ you buy this coat?', 'did', ['have', 'has', 'were'], 'When + Past Simple savoli.'),
        en('en_u9_3_q8', 'Farqni tanlang:', 'Qaysi gap «qachondir» ma’nosini beradi?', 'I have visited Paris.', ['I visited Paris in 2020.', 'I was visiting Paris.', 'I visit Paris.'], 'Aniq vaqtsiz tajriba -> Present Perfect.')
      ]
    },
    {
      id: 'e9-4',
      title: 'Unit 9 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u9_4_q1', 'So‘zni tanlang:', 'I have had this phone ______ two years.', 'for', ['since', 'from', 'during'], 'for + davr.'),
        en('en_u9_4_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ her new dress yesterday.', 'wore', ['has worn', 'wear', 'worn'], 'yesterday -> Past Simple.'),
        en('en_u9_4_q3', 'So‘zni tanlang:', 'The shop assistant gave me a ______ after I paid.', 'receipt', ['discount', 'size', 'sale'], 'To‘lov cheki — receipt.'),
        en('en_u9_4_q4', 'To‘g‘ri shaklni tanlang:', 'I ______ never ______ designer clothes.', 'have / bought', ['has / bought', 'have / buy', 'did / bought'], 'have never bought.'),
        en('en_u9_4_q5', 'So‘zni tanlang:', 'These trousers are too tight. Do you have a bigger ______ ?', 'size', ['colour', 'price', 'discount'], 'O‘lcham — size.'),
        en('en_u9_4_q6', 'To‘g‘ri shaklni tanlang:', 'We ______ shopping last Saturday.', 'went', ['have gone', 'has gone', 'go'], 'last Saturday -> Past Simple.'),
        en('en_u9_4_q7', 'So‘zni tanlang:', 'She has been a shop assistant ______ last summer.', 'since', ['for', 'from', 'during'], 'since + nuqta (last summer).'),
        en('en_u9_4_q8', 'To‘g‘ri gapni tanlang:', '«Men bu kurtkani uch yildan beri kiyaman.»', 'I have worn this jacket for three years.', ['I wear this jacket for three years.', 'I have wore this jacket for three years.', 'I am wearing this jacket for three years.'], 'have + V3 (worn) + for.')
      ]
    }
  ]
};

export const enUnit10 = {
  id: 'e10',
  unitLabel: 'A2 • Unit 10',
  emoji: '🙂',
  title: 'Unit 10: The Inner World',
  titleUz: 'Ichki dunyo: Fe’l-atvor va hislar',
  desc: "Fe’l-atvor sifatlari va his-tuyg‘ular; -ed / -ing sifatlar, odamlar haqida savol berish (Kitob 124–139-betlar)",
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'e10-1',
      title: 'Lug‘at: Fe’l-atvor va hislar',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u10_1_q1', 'Ijobiy sifatlarni juftlang:', [
          { en: 'cheerful', uz: 'xushchaqchaq' },
          { en: 'confident', uz: 'o‘ziga ishongan' },
          { en: 'generous', uz: 'saxiy' },
          { en: 'hard-working', uz: 'mehnatkash' }
        ], 'cheerful — xushchaqchaq, generous — saxiy.'),
        enGl('en_u10_1_q2', 'Salbiy sifatlarni juftlang:', [
          { en: 'lazy', uz: 'dangasa' },
          { en: 'shy', uz: 'uyatchan' },
          { en: 'serious', uz: 'jiddiy' },
          { en: 'talkative', uz: 'gapdon' }
        ], 'shy — uyatchan, lazy — dangasa.'),
        enGl('en_u10_1_q3', 'His-tuyg‘ularni juftlang:', [
          { en: 'angry', uz: 'jahli chiqqan' },
          { en: 'bored', uz: 'zerikkan' },
          { en: 'excited', uz: 'hayajonlangan' },
          { en: 'worried', uz: 'xavotirda' }
        ], 'bored — zerikkan; excited — hayajonlangan (ijobiy).'),
        en('en_u10_1_q4', 'Sifatni tanlang:', 'My friend always helps other people and gives money to charity. He is very ______ .', 'generous', ['lazy', 'shy', 'boring'], 'Saxiy — generous.'),
        en('en_u10_1_q5', 'Sifatni tanlang:', 'She never talks in class because she is ______ .', 'shy', ['talkative', 'confident', 'rude'], 'Uyatchan — shy.'),
        en('en_u10_1_q6', 'Hisni tanlang:', 'I have nothing to do. I am ______ .', 'bored', ['boring', 'excited', 'interested'], 'O‘zim zerikkanman — bored.'),
        en('en_u10_1_q7', 'Hisni tanlang:', 'The exam is tomorrow and I don’t know anything. I am ______ .', 'worried', ['relaxed', 'cheerful', 'pleased'], 'Xavotirda — worried.'),
        en('en_u10_1_q8', 'Sifatni tanlang:', 'He always tells the truth. He is very ______ .', 'honest', ['dishonest', 'lazy', 'noisy'], 'Halol — honest.')
      ]
    },
    {
      id: 'e10-2',
      title: '-ed / -ing sifatlar',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u10_2_q1', 'Sifatni tanlang:', 'The film was ______ . I fell asleep.', 'boring', ['bored', 'bore', 'bores'], 'Narsa/hodisa -ing; odam -ed: The film is boring.'),
        en('en_u10_2_q2', 'Sifatni tanlang:', 'I was ______ during the film.', 'bored', ['boring', 'bore', 'bores'], 'Odam hissiyoti — bored.'),
        en('en_u10_2_q3', 'Sifatni tanlang:', 'The news was very ______ .', 'surprising', ['surprised', 'surprise', 'surprises'], 'Yangilik hayratga soladi — surprising.'),
        en('en_u10_2_q4', 'Sifatni tanlang:', 'We were ______ by the news.', 'surprised', ['surprising', 'surprise', 'surprises'], 'Bizni hayratga soldi — surprised.'),
        en('en_u10_2_q5', 'Sifatni tanlang:', 'Maths is ______ for me.', 'interesting', ['interested', 'interest', 'interests'], 'Narsa qiziqarli — interesting.'),
        en('en_u10_2_q6', 'Sifatni tanlang:', 'She is ______ in history.', 'interested', ['interesting', 'interest', 'interests'], 'Odam qiziqadi — interested in.'),
        en('en_u10_2_q7', 'Sifatni tanlang:', 'Walking in the rain is ______ .', 'tiring', ['tired', 'tire', 'tires'], 'Harakat charchatadi — tiring.'),
        en('en_u10_2_q8', 'To‘g‘ri gapni tanlang:', '«Men charchadim, chunki kun juda charchatuvchi edi.»', 'I am tired because the day was tiring.', ['I am tiring because the day was tired.', 'I am tired because the day was tired too.', 'I am boring because the day was bored.'], '-ed odam, -ing narsa/hodisa.')
      ]
    },
    {
      id: 'e10-3',
      title: 'Odamlar haqida savol berish',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u10_3_q1', 'Savolni tanlang:', '«U qanday odam?» (fe’l-atvor)', 'What is she like?', ['What does she like?', 'How is she like?', 'What is she look like?'], 'What is she like? — fe’l-atvori; What does she like? — nimani yaxshi ko‘radi.'),
        en('en_u10_3_q2', 'Savolni tanlang:', '«U qanday ko‘rinishda?» (tashqi ko‘rinish)', 'What does she look like?', ['What is she like?', 'How does she look like?', 'What she looks like?'], 'look like — tashqi ko‘rinish.'),
        en('en_u10_3_q3', 'Javobni tanlang:', '— What is your brother like? — ______ .', 'He is friendly and funny.', ['He likes football.', 'He is tall and thin.', 'He looks like his father.'], 'Fe’l-atvor haqidagi javob.'),
        en('en_u10_3_q4', 'Javobni tanlang:', '— What does your sister look like? — ______ .', 'She is tall with long dark hair.', ['She is kind and honest.', 'She likes music.', 'She is very talkative.'], 'Tashqi ko‘rinish haqidagi javob.'),
        en('en_u10_3_q5', 'To‘g‘ri shaklni tanlang:', 'My best friend is very ______ — she always makes me laugh.', 'funny', ['boring', 'shy', 'lazy'], 'Kuldiradigan — funny.'),
        en('en_u10_3_q6', 'To‘g‘ri shaklni tanlang:', 'He is a ______ person — he never changes his plans.', 'reliable', ['lazy', 'noisy', 'rude'], 'Ishonchli — reliable.'),
        en('en_u10_3_q7', 'To‘g‘ri gapni tanlang:', '«U futbolni yaxshi ko‘radi.»', 'He likes football.', ['He is like football.', 'He is liking football.', 'He like football.'], 'like (yaxshi ko‘rmoq) — fe’l; be like — «o‘xshamoq».'),
        en('en_u10_3_q8', 'Sifatni tanlang:', 'My neighbour is ______ — he says hello to everybody and smiles.', 'friendly', ['unfriendly', 'serious', 'quiet'], 'Do‘stona — friendly.')
      ]
    },
    {
      id: 'e10-4',
      title: 'Unit 10 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 40,
      questions: [
        en('en_u10_4_q1', 'Sifatni tanlang:', 'The lesson was ______ , so everybody listened carefully.', 'fascinating', ['fascinated', 'fascinate', 'fascinates'], 'Narsa — fascinating.'),
        en('en_u10_4_q2', 'Sifatni tanlang:', 'I was ______ when I got my exam results.', 'disappointed', ['disappointing', 'disappoint', 'disappoints'], 'Odam hissiyoti — disappointed.'),
        en('en_u10_4_q3', 'Savolni tanlang:', '«Uning fe’l-atvori qanday?»', 'What is he like?', ['What does he like?', 'What does he look like?', 'How he is?'], 'What is he like? — fe’l-atvor.'),
        en('en_u10_4_q4', 'Sifatni tanlang:', 'She is very ______ — she can speak in front of 500 people.', 'confident', ['shy', 'lazy', 'bored'], 'O‘ziga ishongan — confident.'),
        en('en_u10_4_q5', 'Sifatni tanlang:', 'My brother is ______ — he never does his homework.', 'lazy', ['hard-working', 'honest', 'polite'], 'Dangasa — lazy.'),
        en('en_u10_4_q6', 'To‘g‘ri gapni tanlang:', '«Men bu holatdan xavotirdaman.»', 'I am worried about this situation.', ['I am worrying about this situation.', 'I am worried of this situation.', 'This situation is worried me.'], 'be worried about — xavotirda bo‘lmoq.'),
        en('en_u10_4_q7', 'Hisni tanlang:', 'He received a prize and he feels very ______ .', 'proud', ['bored', 'angry', 'shy'], 'Faxrlanadi — proud.'),
        en('en_u10_4_q8', 'Sifatni tanlang:', 'It was an ______ book — I read it in two days.', 'exciting', ['excited', 'excite', 'excites'], 'Kitob hayajonli — exciting.')
      ]
    }
  ]
};
