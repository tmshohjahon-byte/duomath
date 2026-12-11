import { en, enGl } from './enHelpers.js';

// ============================================================
// Registon A2 — Unit 6, Unit 7, Unit 8
// ============================================================

export const enUnit6 = {
  id: 'e6',
  unitLabel: 'A2 • Unit 6',
  emoji: '🍎',
  title: 'Unit 6: Fabulous Food!',
  titleUz: 'Mazali taomlar: Ovqat va ichimlik',
  desc: "Ovqat va ichimlik lug‘ati; sanaladigan/sanalmaydigan otlar, some/any, how much/how many, should/shouldn’t (Kitob 94–109-betlar)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e6-1',
      title: 'Lug‘at: Ovqat va ichimlik',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u6_1_q1', 'Meva-sabzavotlarni juftlang:', [
          { en: 'apple', uz: 'olma' },
          { en: 'carrot', uz: 'sabzi' },
          { en: 'onion', uz: 'piyoz' },
          { en: 'strawberry', uz: 'qulupnay' }
        ], 'carrot — sabzi, onion — piyoz.'),
        enGl('en_u6_1_q2', 'Oziq-ovqatlarni juftlang:', [
          { en: 'bread', uz: 'non' },
          { en: 'butter', uz: 'sariyog‘' },
          { en: 'cheese', uz: 'pishloq' },
          { en: 'honey', uz: 'asal' }
        ], 'butter — sariyog‘, honey — asal.'),
        enGl('en_u6_1_q3', 'Ichimlik va taomlarni juftlang:', [
          { en: 'fizzy drink', uz: 'gazli ichimlik' },
          { en: 'yoghurt', uz: 'qatiq, yogurt' },
          { en: 'pasta', uz: 'makaron' },
          { en: 'chips', uz: 'kartoshka fri' }
        ], 'fizzy drink — gazlangan ichimlik.'),
        en('en_u6_1_q4', 'So‘zni tanlang:', 'We need some ______ for the salad. (bodring)', 'cucumber', ['cabbage', 'pepper', 'pear'], 'Bodring — cucumber.'),
        en('en_u6_1_q5', 'So‘zni tanlang:', 'I would like a glass of ______ water.', 'mineral', ['meal', 'dish', 'plate'], 'Mineral suv — mineral water.'),
        en('en_u6_1_q6', 'So‘zni tanlang:', 'For breakfast I usually eat ______ with milk.', 'cereal', ['oil', 'salt', 'pepper'], 'Nonushtada sut bilan — cereal.'),
        en('en_u6_1_q7', 'So‘zni tanlang:', 'Fish, chicken and eggs are good sources of ______ .', 'protein', ['sugar', 'salt', 'fat'], 'Protein — oqsil.'),
        en('en_u6_1_q8', 'So‘zni tanlang:', 'This soup is too ______ — please add some salt.', 'tasteless', ['tasty', 'sweet', 'spicy'], 'Tuzsiz — tasteless.')
      ]
    },
    {
      id: 'e6-2',
      title: 'Sanaladigan va sanalmaydigan otlar',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u6_2_q1', 'To‘g‘ri shaklni tanlang:', 'I would like ______ apple, please.', 'an', ['a', 'some', 'any'], 'Unli tovush bilan boshlanadi: an apple.'),
        en('en_u6_2_q2', 'To‘g‘ri shaklni tanlang:', 'There is ______ bread on the table.', 'some', ['a', 'an', 'many'], 'Sanalmaydigan ot bilan — some bread.'),
        en('en_u6_2_q3', 'To‘g‘ri shaklni tanlang:', 'How ______ sugar do you want?', 'much', ['many', 'a', 'few'], 'Sanalmaydigan ot: how much.'),
        en('en_u6_2_q4', 'To‘g‘ri shaklni tanlang:', 'How ______ eggs are there in the fridge?', 'many', ['much', 'a', 'some'], 'Sanaladigan ko‘plik: how many.'),
        en('en_u6_2_q5', 'To‘g‘ri shaklni tanlang:', 'We haven’t got ______ milk.', 'any', ['some', 'a', 'many'], 'Inkor gapda — any.'),
        en('en_u6_2_q6', 'Qaysi so‘z sanalmaydi?', 'Quyidagi so‘zlardan qaysi biri sanalmaydigan ot?', 'rice', ['egg', 'tomato', 'banana'], 'rice — guruch (sanalmaydi): some rice.'),
        en('en_u6_2_q7', 'To‘g‘ri shaklni tanlang:', 'I have got ______ oranges and ______ cheese.', 'some / some', ['some / a', 'a / some', 'many / much'], 'Ko‘plik va sanalmaydigan ot bilan — some.'),
        en('en_u6_2_q8', 'To‘g‘ri gapni tanlang:', '«Men bir stakan suv ichdim.»', 'I drank a glass of water.', ['I drank a water.', 'I drank some waters.', 'I drank a glass of a water.'], 'Sanalmaydigan otga o‘lchov: a glass of water.')
      ]
    },
    {
      id: 'e6-3',
      title: 'a lot of, much, many',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u6_3_q1', 'To‘g‘ri shaklni tanlang:', 'There are ______ tomatoes in the garden.', 'a lot of', ['much', 'a', 'any'], 'Ko‘plik ot bilan a lot of ishlatiladi.'),
        en('en_u6_3_q2', 'To‘g‘ri shaklni tanlang:', 'I don’t drink ______ coffee.', 'much', ['many', 'a', 'few'], 'Sanalmaydigan ot inkorda — much.'),
        en('en_u6_3_q3', 'To‘g‘ri shaklni tanlang:', 'She doesn’t have ______ friends at school.', 'many', ['much', 'a', 'some'], 'Ko‘plik ot inkorda — many.'),
        en('en_u6_3_q4', 'To‘g‘ri shaklni tanlang:', 'There is ______ milk in the fridge.', 'a lot of', ['many', 'a', 'an'], 'a lot of sanalmaydigan ot bilan ham ishlaydi.'),
        en('en_u6_3_q5', 'To‘g‘ri shaklni tanlang:', 'How ______ water should I drink every day?', 'much', ['many', 'a', 'few'], 'water — sanalmaydi -> much.'),
        en('en_u6_3_q6', 'To‘g‘ri shaklni tanlang:', 'I have ______ homework today.', 'a lot of', ['many', 'a', 'an'], 'homework — sanalmaydi, a lot of ishlatiladi.'),
        en('en_u6_3_q7', 'To‘g‘ri shaklni tanlang:', 'There aren’t ______ chairs in the kitchen.', 'many', ['much', 'a', 'some'], 'chairs — ko‘plik, inkor -> many.'),
        en('en_u6_3_q8', 'To‘g‘ri gapni tanlang:', '«Muzlatgichda ozgina sut bor.»', 'There is a little milk in the fridge.', ['There is a few milk in the fridge.', 'There are a little milk in the fridge.', 'There is many milk in the fridge.'], 'a little — sanalmaydigan ot bilan «ozgina».')
      ]
    },
    {
      id: 'e6-4',
      title: 'should / shouldn’t + Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u6_4_q1', 'Maslahatni tanlang:', 'You look tired. You ______ go to bed.', 'should', ['shouldn’t', 'mustn’t', 'aren’t'], 'Maslahat uchun — should.'),
        en('en_u6_4_q2', 'Maslahatni tanlang:', 'You ______ eat too much sugar.', 'shouldn’t', ['should', 'must', 'don’t should'], 'Zararli odat uchun — shouldn’t.'),
        en('en_u6_4_q3', 'To‘g‘ri shaklni tanlang:', 'How ______ bananas do we need?', 'many', ['much', 'a', 'some'], 'bananas — ko‘plik -> many.'),
        en('en_u6_4_q4', 'To‘g‘ri shaklni tanlang:', 'There is ______ sugar in my tea.', 'some', ['many', 'a', 'an'], 'sugar — sanalmaydi -> some.'),
        en('en_u6_4_q5', 'So‘zni tanlang:', 'A ______ is a small meal you eat between meals.', 'snack', ['dish', 'menu', 'recipe'], 'Yengil tamaddi — snack.'),
        en('en_u6_4_q6', 'To‘g‘ri shaklni tanlang:', 'We haven’t got ______ bread for sandwiches.', 'any', ['some', 'many', 'a'], 'Inkor: haven’t got any.'),
        en('en_u6_4_q7', 'Maslahatni tanlang:', 'You ______ drink more water in summer.', 'should', ['shouldn’t', 'mustn’t', 'don’t'], 'Foydali maslahat — should.'),
        en('en_u6_4_q8', 'To‘g‘ri gapni tanlang:', '«Men har kuni meva yeyishim kerak.»', 'I should eat fruit every day.', ['I should to eat fruit every day.', 'I should eating fruit every day.', 'I should eats fruit every day.'], 'should + fe’lning boshlang‘ich shakli.')
      ]
    }
  ]
};

export const enUnit7 = {
  id: 'e7',
  unitLabel: 'A2 • Unit 7',
  emoji: '🗓️',
  title: 'Unit 7: Making Plans',
  titleUz: 'Rejalar: Kelasi zamon',
  desc: "Bo‘sh vaqt rejalari va taklif qilish; be going to, will/won’t, Present Continuous kelasi zamon uchun (Kitob 100–107-betlar)",
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#58cc02] to-[#23ac00]',
  lessons: [
    {
      id: 'e7-1',
      title: 'Lug‘at: Reja va takliflar',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u7_1_q1', 'Bo‘sh vaqt mashg‘ulotlarini juftlang:', [
          { en: 'go bowling', uz: 'bouling o‘ynamoq' },
          { en: 'have a barbecue', uz: 'barbekyu qilmoq' },
          { en: 'go sightseeing', uz: 'diqqatga sazovor joylarni ko‘rmoq' },
          { en: 'go camping', uz: 'chodirda dam olmoq' }
        ], 'go sightseeing — shahar diqqatga sazovor joylarini ko‘rish.'),
        enGl('en_u7_1_q2', 'Tabiat va sport mashg‘ulotlarini juftlang:', [
          { en: 'go mountain biking', uz: 'tog‘da velosiped uchmoq' },
          { en: 'play beach volleyball', uz: 'plyaj voleyboli o‘ynamoq' },
          { en: 'go fishing', uz: 'baliq oviga bormoq' },
          { en: 'stay at home', uz: 'uyda qolmoq' }
        ], 'go + -ing: go fishing, go camping, go sightseeing.'),
        enGl('en_u7_1_q3', 'Taklif iboralarini juftlang:', [
          { en: 'How about ...?', uz: '...-chi?' },
          { en: 'Do you want to ...?', uz: '...-ni xohlaysanmi?' },
          { en: 'Sure, that sounds great!', uz: 'Albatta, juda yaxshi fikr!' },
          { en: 'Sorry, I can’t.', uz: 'Kechirasiz, kela olmayman.' }
        ], 'How about + fe’l-ing: How about going bowling?'),
        en('en_u7_1_q4', 'Taklifni to‘ldiring:', 'How about ______ to the cinema tonight?', 'going', ['go', 'to go', 'goes'], 'How about + fe’l-ing.'),
        en('en_u7_1_q5', 'Javobni tanlang:', '— Do you want to come with us? — ______ , I’d love to!', 'Sure', ['Sorry', 'No', 'Not'], 'Rozilik: Sure! / That sounds great!'),
        en('en_u7_1_q6', 'So‘zni tanlang:', 'We are going to ______ a barbecue on Sunday.', 'have', ['do', 'make', 'take'], 'have a barbecue — barbekyu qilmoq.'),
        en('en_u7_1_q7', 'So‘zni tanlang:', 'I’m ______ at home this weekend — I have a lot of homework.', 'staying', ['going', 'playing', 'having'], 'stay at home — uyda qolmoq.'),
        en('en_u7_1_q8', 'Taklifni tanlang:', '«Kinoga borish-chi?»', 'How about going to the cinema?', ['How about go to the cinema?', 'How about to go to the cinema?', 'What about go cinema?'], 'How about + -ing.')
      ]
    },
    {
      id: 'e7-2',
      title: 'be going to',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u7_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ visit my grandmother tomorrow.', 'am going to', ['is going to', 'going to', 'am go to'], 'Reja: am/is/are + going to + fe’l.'),
        en('en_u7_2_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ study medicine next year.', 'is going to', ['am going to', 'are going to', 'going to'], 'she -> is going to.'),
        en('en_u7_2_q3', 'To‘g‘ri shaklni tanlang:', 'They ______ play football on Saturday.', 'are going to', ['is going to', 'am going to', 'goes to'], 'they -> are going to.'),
        en('en_u7_2_q4', 'Inkor shaklni tanlang:', 'We ______ travel this summer.', 'aren’t going to', ['don’t going to', 'isn’t going to', 'not going to'], 'Inkor: aren’t going to.'),
        en('en_u7_2_q5', 'Savol shaklini tanlang:', '______ you going to buy a new phone?', 'Are', ['Do', 'Is', 'Will'], 'Are you going to ...?'),
        en('en_u7_2_q6', 'To‘g‘ri shaklni tanlang:', 'Look at those clouds! It ______ rain.', 'is going to', ['is raining', 'goes to', 'are going to'], 'Dalilga asoslangan bashorat — be going to.'),
        en('en_u7_2_q7', 'To‘g‘ri gapni tanlang:', '«Men ertaga kitob o‘qimoqchiman.»', 'I am going to read a book tomorrow.', ['I am going read a book tomorrow.', 'I going to read a book tomorrow.', 'I am go to read a book tomorrow.'], 'going to + fe’l.'),
        en('en_u7_2_q8', 'To‘g‘ri shaklni tanlang:', '— What ______ you going to do? — I’m going to rest.', 'are', ['is', 'do', 'will'], 'you -> are.')
      ]
    },
    {
      id: 'e7-3',
      title: 'will / won’t & hozirgi zamon kelasi uchun',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u7_3_q1', 'To‘g‘ri shaklni tanlang:', 'I think it ______ rain tomorrow.', 'will', ['is going to', 'will to', 'wills'], '«I think ...» bilan odatda will ishlatiladi.'),
        en('en_u7_3_q2', 'To‘g‘ri shaklni tanlang:', 'Don’t worry, I ______ help you.', 'will', ['am', 'going', 'wills'], 'Qaror/taklif — will.'),
        en('en_u7_3_q3', 'Inkor shaklni tanlang:', 'She ______ come to the party. She is ill.', 'won’t', ['don’t', 'isn’t', 'not will'], 'will inkori — won’t.'),
        en('en_u7_3_q4', 'To‘g‘ri shaklni tanlang:', 'We ______ meet at the café at six. (kelishilgan reja)', 'are meeting', ['meet', 'will meet', 'meeting'], 'Aniq kelishilgan reja — Present Continuous.'),
        en('en_u7_3_q5', 'To‘g‘ri shaklni tanlang:', 'The train ______ at 7:15 tomorrow. (jadval)', 'leaves', ['is leaving', 'will leaving', 'leave'], 'Jadval bo‘yicha — Present Simple.'),
        en('en_u7_3_q6', 'To‘g‘ri shaklni tanlang:', '— I can’t open the door. — I ______ help you!', 'will', ['am going to be', 'going to', 'am'], 'Hozir qabul qilingan qaror — will.'),
        en('en_u7_3_q7', 'Farqni tanlang:', 'Qaysi gap kelishilgan rejani bildiradi?', 'I’m seeing the dentist at 10 tomorrow.', ['I will see the dentist one day.', 'I think I will see the dentist.', 'I should see the dentist.'], 'Present Continuous — aniq vaqtga kelishilgan reja.'),
        en('en_u7_3_q8', 'To‘g‘ri gapni tanlang:', '«Ertaga maktabga bormayman.»', 'I won’t go to school tomorrow.', ['I don’t go to school tomorrow.', 'I won’t to go to school tomorrow.', 'I not will go to school tomorrow.'], 'won’t + fe’l.')
      ]
    },
    {
      id: 'e7-4',
      title: 'Unit 7 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u7_4_q1', 'To‘g‘ri shaklni tanlang:', 'Next weekend we ______ go camping.', 'are going to', ['is going to', 'am going to', 'going to'], 'we -> are going to.'),
        en('en_u7_4_q2', 'Javobni tanlang:', '— How about playing tennis? — ______ .', 'That sounds great!', ['Not at all.', 'I don’t play.', 'You are welcome.'], 'Taklifga rozilik: That sounds great!'),
        en('en_u7_4_q3', 'To‘g‘ri shaklni tanlang:', 'I promise I ______ call you tonight.', 'will', ['am', 'going', 'wills'], 'Va’da — will.'),
        en('en_u7_4_q4', 'To‘g‘ri shaklni tanlang:', 'She ______ have a party on her birthday.', 'is going to', ['are going to', 'going to', 'is go to'], 'she -> is going to.'),
        en('en_u7_4_q5', 'To‘g‘ri shaklni tanlang:', 'Hurry up! The film ______ at 8:00.', 'starts', ['is starting', 'start', 'will starts'], 'Jadval — Present Simple.'),
        en('en_u7_4_q6', 'To‘g‘ri shaklni tanlang:', '— ______ you going to join us? — Yes, I am.', 'Are', ['Do', 'Is', 'Will'], 'Are you going to ...?'),
        en('en_u7_4_q7', 'So‘zni tanlang:', 'We are going ______ in the mountains this summer.', 'mountain biking', ['bowling', 'shopping', 'sightseeing'], 'Tog‘da velosiped — mountain biking.'),
        en('en_u7_4_q8', 'To‘g‘ri gapni tanlang:', '«U ertaga ishlaydi.» (bashorat)', 'I think she will work tomorrow.', ['I think she is work tomorrow.', 'I think she wills work tomorrow.', 'I think she working tomorrow.'], 'will + fe’l.')
      ]
    }
  ]
};

export const enUnit8 = {
  id: 'e8',
  unitLabel: 'A2 • Unit 8',
  emoji: '🤝',
  title: 'Unit 8: Making a Difference',
  titleUz: 'O‘zgarish yaratish: Yordam va jamoa',
  desc: "Xayriya, ko‘ngillilik va jamoa lug‘ati; Present Perfect (have/has + V3), ever/never, just/already/yet (Kitob 108–123-betlar)",
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#8b3fd1]',
  lessons: [
    {
      id: 'e8-1',
      title: 'Lug‘at: Xayriya va jamoa',
      subtitle: '1-bosqich • Lug‘at',
      kind: 'glossary',
      sessionSize: 6,
      xp: 15,
      questions: [
        enGl('en_u8_1_q1', 'Jamoa so‘zlarini juftlang:', [
          { en: 'volunteer', uz: 'ko‘ngilli' },
          { en: 'donation', uz: 'xayriya, hadya' },
          { en: 'community', uz: 'jamoa, mahalla' },
          { en: 'neighbourhood', uz: 'mahalla, ko‘cha' }
        ], 'volunteer — ko‘ngilli yordamchi, donation — xayriya.'),
        enGl('en_u8_1_q2', 'Muammo so‘zlarini juftlang:', [
          { en: 'homeless', uz: 'uysiz' },
          { en: 'hungry', uz: 'och qolgan' },
          { en: 'rubbish', uz: 'axlat' },
          { en: 'waste', uz: 'isrof, chiqindi' }
        ], 'homeless — uysiz; food waste — ovqat isrofi.'),
        enGl('en_u8_1_q3', 'Fe’llarni juftlang:', [
          { en: 'recycle', uz: 'qayta ishlamoq' },
          { en: 'share', uz: 'bo‘lishmoq' },
          { en: 'raise money', uz: 'mablag‘ yig‘moq' },
          { en: 'support', uz: 'qo‘llab-quvvatlamoq' }
        ], 'raise money — pul yig‘moq (for charity).'),
        en('en_u8_1_q4', 'So‘zni tanlang:', 'A ______ helps other people without money.', 'volunteer', ['customer', 'director', 'passenger'], 'Ko‘ngilli yordamchi — volunteer.'),
        en('en_u8_1_q5', 'So‘zni tanlang:', 'We should ______ plastic bottles and paper.', 'recycle', ['throw', 'waste', 'buy'], 'Qayta ishlash — recycle.'),
        en('en_u8_1_q6', 'So‘zni tanlang:', 'The school organised a charity ______ to help poor families.', 'event', ['exam', 'lesson', 'ticket'], 'Xayriya tadbiri — charity event.'),
        en('en_u8_1_q7', 'So‘zni tanlang:', 'People who have no home are ______ .', 'homeless', ['hopeless', 'careless', 'useless'], 'Uysiz — homeless.'),
        en('en_u8_1_q8', 'So‘zni tanlang:', 'Don’t ______ food — give it to people who need it.', 'waste', ['cook', 'taste', 'share'], 'Isrof qilmoq — waste.')
      ]
    },
    {
      id: 'e8-2',
      title: 'Present Perfect: have/has + V3',
      subtitle: '2-bosqich',
      kind: 'lesson',
      sessionSize: 7,
      xp: 20,
      questions: [
        en('en_u8_2_q1', 'To‘g‘ri shaklni tanlang:', 'I ______ my homework already.', 'have finished', ['has finished', 'finished', 'am finishing'], 'I/you/we/they + have + V3.'),
        en('en_u8_2_q2', 'To‘g‘ri shaklni tanlang:', 'She ______ her keys.', 'has lost', ['have lost', 'lost', 'is losing'], 'she -> has + V3.'),
        en('en_u8_2_q3', 'To‘g‘ri shaklni tanlang:', 'They ______ in Tashkent since 2019.', 'have lived', ['has lived', 'live', 'lived'], 'since + boshlanish nuqtasi -> Present Perfect.'),
        en('en_u8_2_q4', 'Inkor shaklni tanlang:', 'He ______ his room yet.', 'hasn’t tidied', ['haven’t tidied', 'didn’t tidied', 'isn’t tidying'], 'he + hasn’t + V3.'),
        en('en_u8_2_q5', 'Savol shaklini tanlang:', '______ you ever been to London?', 'Have', ['Has', 'Did', 'Are'], 'you -> Have you ever ...?'),
        en('en_u8_2_q6', 'To‘g‘ri shaklni tanlang:', 'We ______ just ______ our project.', 'have / started', ['has / started', 'have / start', 'are / starting'], 'just + Present Perfect: have just started.'),
        en('en_u8_2_q7', 'To‘g‘ri shaklni tanlang:', 'My mother ______ dinner. It’s ready!', 'has cooked', ['have cooked', 'cooked', 'is cook'], 'Natija hozir ko‘rinadi -> Present Perfect.'),
        en('en_u8_2_q8', 'To‘g‘ri gapni tanlang:', '«Men bu kitobni o‘qiganman.»', 'I have read this book.', ['I has read this book.', 'I have readed this book.', 'I am read this book.'], 'read — read — read (V3 = read).')
      ]
    },
    {
      id: 'e8-3',
      title: 'ever / never, just / already / yet',
      subtitle: '3-bosqich',
      kind: 'lesson',
      sessionSize: 6,
      xp: 15,
      questions: [
        en('en_u8_3_q1', 'So‘zni tanlang:', 'Have you ______ eaten Uzbek plov?', 'ever', ['never', 'yet', 'already'], 'Savolda tajriba so‘rash — ever.'),
        en('en_u8_3_q2', 'So‘zni tanlang:', 'I have ______ been to Japan. (hech qachon)', 'never', ['ever', 'just', 'yet'], 'never — hech qachon.'),
        en('en_u8_3_q3', 'So‘zni tanlang:', 'She has ______ arrived — she is here now.', 'just', ['yet', 'ever', 'never'], 'just — hozirgina.'),
        en('en_u8_3_q4', 'So‘zni tanlang:', 'I have ______ done my homework, so I can play.', 'already', ['yet', 'ever', 'never'], 'already — allaqachon.'),
        en('en_u8_3_q5', 'So‘zni tanlang:', 'He hasn’t called me ______ .', 'yet', ['already', 'just', 'ever'], 'Inkor gap oxirida — yet.'),
        en('en_u8_3_q6', 'To‘g‘ri gapni tanlang:', '«Men hech qachon xayriya tadbirida qatnashmaganman.»', 'I have never taken part in a charity event.', ['I never have taken part in a charity event.', 'I have ever taken part in a charity event.', 'I didn’t never take part in a charity event.'], 'never + V3.'),
        en('en_u8_3_q7', 'So‘zni tanlang:', '— Has she finished? — Yes, she has ______ finished.', 'already', ['yet', 'ever', 'never'], 'Rozilik javobida — already.'),
        en('en_u8_3_q8', 'To‘g‘ri gapni tanlang:', '«Sen Londonda bo‘lganmisan?»', 'Have you ever been to London?', ['Did you ever been to London?', 'Have you ever gone in London?', 'Do you ever be in London?'], 'have been to — bo‘lgan joy haqida.')
      ]
    },
    {
      id: 'e8-4',
      title: 'Unit 8 Sinov',
      subtitle: '4-bosqich • Sinov',
      kind: 'chest',
      sessionSize: 8,
      xp: 35,
      questions: [
        en('en_u8_4_q1', 'To‘g‘ri shaklni tanlang:', 'We ______ already ______ money for the food bank.', 'have / raised', ['has / raised', 'have / raise', 'are / raising'], 'have + already + V3.'),
        en('en_u8_4_q2', 'So‘zni tanlang:', 'A ______ is a place where free food is given to people in need.', 'food bank', ['food shop', 'book shop', 'food waste'], 'Food bank — oziq-ovqat banki.'),
        en('en_u8_4_q3', 'To‘g‘ri shaklni tanlang:', 'She ______ never ______ a volunteer.', 'has / been', ['have / been', 'has / be', 'is / been'], 'she + has never been.'),
        en('en_u8_4_q4', 'So‘zni tanlang:', 'We should ______ old clothes to poor families.', 'donate', ['throw', 'sell', 'waste'], 'Hadya qilmoq — donate.'),
        en('en_u8_4_q5', 'To‘g‘ri shaklni tanlang:', '— Have you finished the project? — No, not ______ .', 'yet', ['already', 'just', 'ever'], 'No, not yet — «hali yo‘q».'),
        en('en_u8_4_q6', 'So‘zni tanlang:', 'Our ______ cleaned the park last Saturday.', 'community', ['customer', 'company', 'country'], 'Jamoa — community.'),
        en('en_u8_4_q7', 'To‘g‘ri gapni tanlang:', '«U ikki yildan beri ko‘ngilli.»', 'He has been a volunteer for two years.', ['He is a volunteer for two years.', 'He has been a volunteer since two years.', 'He was a volunteer for two years.'], 'for + vaqt davri; since + nuqta.'),
        en('en_u8_4_q8', 'To‘g‘ri shaklni tanlang:', 'I ______ this film three times.', 'have watched', ['has watched', 'watched', 'am watching'], 'Tajriba/natija — Present Perfect.')
      ]
    }
  ]
};
