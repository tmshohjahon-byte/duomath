import { bio } from './bioHelpers.js';

// ============================================================
// Biologiya 9-sinf (A.Zikiryayev, A.To‘xtayev, 2014)
// I bo‘lim: Organik olamning xilma-xilligi (1—8-§)
// II bo‘lim: Hujayra haqidagi ta’limot (9—18-§)
// Har bir bo'lim nazariya darsi bilan boshlanadi, keyin testlar.
// ============================================================

export const bioUnit1 = {
  id: 'bio1',
  unitLabel: 'I bo‘lim',
  emoji: '🌍',
  title: 'Organik olamning xilma-xilligi',
  titleUz: 'Tirik va jonsiz tabiat, organizmlar dunyosi',
  desc: '1–8-§: tiriklik belgilari, tuzilish darajalari, viruslar, prokariot va eukariotlar (Kitob 5–32-betlar)',
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#58cc02] to-[#23ac00]',
  lessons: [
    {
      id: 'bio1-t',
      title: 'Tushuntirish: Tiriklik belgilari va tuzilish darajalari',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Tirik va jonsiz tabiat',
          text: 'Organizm — mustaqil hayot kechiradigan mavjudot. Jonsiz jism (qoya, metall) tashqi muhit ta’sirida yemiriladi, tirik organizmda esa oqsil tiklanadi — bu tiriklikning asosiy omili.',
          bullets: [
            'Barcha tirik organizmlar hujayraviy tuzilishga ega',
            'Kit ham, chivin ham hujayralardan tuzilgan',
            'Hujayra — tiriklikning barcha xossalarini o‘zida mujassamlashtirgan eng kichik birlik'
          ]
        },
        {
          heading: 'Tirik organizmlarning asosiy xususiyatlari',
          text: '1-rasmda keltirilgan belgilarni yodda saqlang — testda aynan shular so‘raladi:',
          bullets: [
            'Moddalar va energiya almashinuvi (metabolizm)',
            'Oziqlanish, nafas olish, ajratish',
            'Qo‘zg‘aluvchanlik va harakatlanish',
            'Ko‘payish, o‘sish va rivojlanish',
            'Gomeostaz — ichki muhitni bir me’yorda ushlab turish'
          ]
        },
        {
          heading: 'Tiriklikning tuzilish darajalari',
          text: 'Biologik tizimlar quyi darajadan yuqori darajaga qarab ketadi:',
          bullets: [
            'Molekula → hujayra → to‘qima → organ',
            'Organizm → populyatsiya → biogeotsenoz (ekotizim) → biosfera',
            'To‘qima — kelib chiqishi, tuzilishi va vazifasi o‘xshash hujayralar yig‘indisi',
            'Populyatsiyada dastlabki evolutsion o‘zgarishlar boshlanadi'
          ]
        },
        {
          heading: 'Organizmlarning xilma-xilligi',
          text: 'Barcha tirik mavjudotlar ikki katta guruhga bo‘linadi:',
          bullets: [
            'Prokariotlar — yadrosi to‘liq shakllanmagan (bakteriyalar, ko‘k-yashil suv o‘tlari)',
            'Eukariotlar — haqiqiy yadroga ega (o‘simlik, zamburug‘, hayvon)',
            'Viruslar hujayrasiz shakl: faqat hujayra ichida yashaydi, DNK yoki RNK saqlaydi',
            'Zamburug‘ va hayvonlar geterotrof, o‘simliklar asosan avtotrof'
          ]
        }
      ]
    },
    {
      id: 'bio1-1',
      title: 'Tiriklik belgilari va darajalar',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio1_1_q1', 'Jonsiz jismdan farqli ravishda tirik organizmda qanday jarayon kechadi?', 'oqsilning tiklanishi', ['qoya yemirilishi', 'metall zanglashi', 'suv muzlashi'], 'Tiriklikning asosiy omili — oqsilning tiklanishi.'),
        bio('bio1_1_q2', 'Tiriklikning eng kichik birligi nima?', 'hujayra', ['molekula', 'to‘qima', 'organ'], 'Hujayra tiriklikning barcha xossalarini o‘zida mujassamlashtirgan eng kichik birlik.'),
        bio('bio1_1_q3', 'Kelib chiqishi, tuzilishi va vazifasi o‘xshash hujayralar yig‘indisi nima deb ataladi?', 'to‘qima', ['organ', 'organizm', 'populyatsiya'], 'To‘qima — o‘xshash hujayralar yig‘indisi.'),
        bio('bio1_1_q4', 'Tuzilish darajalari qaysi qatorda to‘g‘ri ketma-ketlikda?', 'molekula → hujayra → to‘qima → organ', ['hujayra → molekula → organ → to‘qima', 'organ → to‘qima → hujayra → molekula', 'to‘qima → molekula → hujayra → organ'], 'Darajalar quyi darajadan yuqoriga qarab: molekula, hujayra, to‘qima, organ.'),
        bio('bio1_1_q5', 'Biogeotsenozning asosiy vazifasi nima?', 'energiyani to‘plash va taqsimlash', ['xromosomalarni saqlash', 'oqsil sintezini boshqarish', 'hujayrani bo‘lish'], 'Biogeotsenoz ochiq, o‘zini o‘zi boshqaradigan sistema bo‘lib, energiya to‘plash va taqsimlaydi.'),
        bio('bio1_1_q6', 'Ichki muhitni bir me’yorda ushlab turish qanday ataladi?', 'gomeostaz', ['metamorfoz', 'osmos', 'diffuziya'], 'Gomeostaz — organizm ichki muhitining doimiyligi.'),
        bio('bio1_1_q7', 'Qaysi organizmlar geterotrof usulda oziqlanadi?', 'zamburug‘lar va hayvonlar', ['yashil o‘simliklar', 'ko‘k-yashil suv o‘tlari', 'barcha bakteriyalar'], 'Zamburug‘ va hayvonlar tayyor organik modda bilan oziqlanadi.'),
        bio('bio1_1_q8', 'O‘simliklarning harakati nima uchun deyarli sezilmaydi?', 'juda sekin bo‘lgani uchun', ['umuman harakatlanmagani uchun', 'faqat kechasi harakatlangani uchun', 'suvsiz harakatlanmagani uchun'], 'O‘simliklar harakatlanadi, lekin bu juda sekin kechadi.'),
        bio('bio1_1_q9', 'Tiriklikning eng zaruriy omili bo‘lib, sayyoramizda hayotning davom etishini ta’minlaydigan xususiyat qaysi?', 'ko‘payish', ['nafas olish', 'harakatlanish', 'ajratish'], 'Ko‘payish tiriklikning eng zaruriy omili hisoblanadi.'),
        bio('bio1_1_q10', 'Irsiyat tufayli nima ta’minlanadi?', 'tur turg‘unligi', ['tur xilma-xilligi', 'hujayralar sonining ortishi', 'oqsil sintezi tezlashishi'], 'Irsiyat tur turg‘unligini ta’minlaydi.'),
        bio('bio1_1_q11', 'O‘zgaruvchanlik natijasida nima ortadi?', 'tur xilma-xilligi', ['tur turg‘unligi', 'hujayra o‘lchami', 'suv miqdori'], 'O‘zgaruvchanlik natijasida tur xilma-xilligi ortadi.'),
        bio('bio1_1_q12', 'Moddalar almashinuvi asosini qaysi ikki jarayon tashkil etadi?', 'assimilyatsiya va dissimilyatsiya', ['mitoz va meyoz', 'irsiyat va o‘zgaruvchanlik', 'fotosintez va bug‘lanish'], 'Assimilyatsiya — sintez, dissimilyatsiya — parchalanish.')
      ]
    },
    {
      id: 'bio1-2',
      title: 'Viruslar, prokariot va eukariotlar',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio1_2_q1', 'Viruslar qayerda ko‘payadi?', 'faqat boshqa hujayra ichida', ['tuproqda', 'suvda', 'havoda'], 'Viruslar hujayra ichi parazitlari; hujayradan tashqarida ko‘paymaydi.'),
        bio('bio1_2_q2', 'Viruslar tarkibida nuklein kislotalardan qaysi biri bo‘ladi?', 'faqat DNK yoki faqat RNK', ['ham DNK, ham RNK birga', 'umuman bo‘lmaydi', 'faqat oqsil'], 'Viruslar DNK saqlovchi yoki RNK saqlovchi guruhlarga ajratiladi.'),
        bio('bio1_2_q3', 'Tamaki mozaikasi virusi tarkibida nima bor?', 'RNK va oqsil qobiq', ['DNK va xitin', 'faqat oqsil', 'yadro va mitoxondriya'], '3-rasmda: 1 — oqsil qobig‘i, 2 — RNK.'),
        bio('bio1_2_q4', 'Prokariot hujayrada qaysi organoid bo‘lmaydi?', 'yadro', ['ribosoma', 'sitoplazmatik membrana', 'hujayra qobig‘i'], 'Prokariotlarda shakllangan yadro bo‘lmaydi, DNK halqasimon.'),
        bio('bio1_2_q5', 'Bakteriya hujayra qobig‘i asosan qanday moddadan tashkil topgan?', 'murein', ['xitin', 'sellyuloza', 'pektin'], 'Prokariot hujayra qobig‘i murein moddasidan iborat.'),
        bio('bio1_2_q6', 'Bakteriofag hujayraga nimalarni kiritadi?', 'DNK (yoki RNK) ni, kapsid tashqarida qoladi', ['butun kapsidni', 'faqat oqsilni', 'xivchinini'], 'Bakteriofag genomini ichi kovak tayoqcha orqali itarib kiritadi.'),
        bio('bio1_2_q7', 'Ko‘k-yashil suv o‘tlari qaysi guruhga kiradi?', 'prokariotlar', ['eukariotlar', 'viruslar', 'zamburug‘lar'], 'Bakteriyalar va ko‘k-yashil suv o‘tlari — prokariotlar.'),
        bio('bio1_2_q8', 'Eukariot hujayrada bo‘linish qanday yo‘l bilan boradi?', 'mitoz yo‘li bilan', ['amitoz yo‘li bilan', 'bo‘linmaydi', 'kurtaklanib'], 'Eukariotlarda hujayra markazi va mitotik ip bo‘lib, bo‘linish mitoz bilan kechadi.'),
        bio('bio1_2_q9', 'Viruslarni o‘rganuvchi fan qanday ataladi?', 'virusologiya', ['mikologiya', 'sitologiya', 'genetika'], 'Virusologiya — viruslar haqidagi fan sohasi.'),
        bio('bio1_2_q10', 'Tamaki mozaikasi kasalligi qo‘zg‘atuvchisini birinchi bo‘lib kim aniqlagan?', 'D.I. Ivanovskiy', ['F. d’Erell', 'L. Paster', 'R. Kok'], '1892-yilda rus olimi D.I. Ivanovskiy tamaki mozaikasi virusini aniqladi.'),
        bio('bio1_2_q11', 'Bakteriyalarni zararlovchi virus qanday ataladi?', 'bakteriofag', ['bakterioid', 'kapsid', 'vibrion'], '1917-yilda F. d’Erell bakteriofagni kashf etdi.'),
        bio('bio1_2_q12', 'Qaysi kasallik viruslar tomonidan qo‘zg‘atiladi?', 'gripp', ['qandli diabet', 'raxit', 'zanglash'], 'Gripp, quturish, qizilcha — virusli kasalliklar.')
      ]
    },
    {
      id: 'bio1-3',
      title: 'I bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio1_3_q1', 'O‘simliklar dunyosi qanday guruhlarga bo‘linadi?', 'tuban va yuksak o‘simliklar', ['bir hujayrali va viruslar', 'prokariot va zamburug‘lar', 'avtotrof va viruslar'], 'O‘simliklar tuban (suv o‘tlari) va yuksak (poyabargli) o‘simliklarga bo‘linadi.'),
        bio('bio1_3_q2', 'Zamburug‘ hujayrasida xitinning ahamiyati nimada?', 'hujayra qobig‘i tarkibiga kiradi', ['fotosintezni amalga oshiradi', 'qonni oqartiradi', 'kislorod ajratadi'], 'Xitin zamburug‘ hujayrasi qobig‘i tarkibida uchraydi.'),
        bio('bio1_3_q3', 'Populyatsiya darajasida qanday o‘zgarishlar boshlanadi?', 'dastlabki evolutsion o‘zgarishlar', ['hujayra bo‘linishi', 'oqsil sintezi', 'fotosintez'], 'Populyatsiya — dastlabki evolutsion o‘zgarishlar kuzatiladigan daraja.'),
        bio('bio1_3_q4', 'Biosfera nima?', 'Yerdagi hayotning barcha ko‘rinishlarini qamrab olgan tizim', ['bitta hujayra', 'bitta organ', 'bitta to‘qima'], 'Biosfera — eng yuqori darajadagi tabiiy tizim.'),
        bio('bio1_3_q5', 'Ko‘k-yashil suv o‘tlari tuproqni nima bilan boyitadi?', 'azot bilan', ['temir bilan', 'kislorod bilan', 'fosfor bilan'], 'Ular atmosferadagi erkin azotni o‘zlashtirib, tuproqni azotga boyitadi.'),
        bio('bio1_3_q6', 'Organizm nima?', 'mustaqil hayot kechiradigan mavjudot', ['faqat ko‘p hujayrali tizim', 'hujayra organoidi', 'o‘simlik navi'], 'Organizm — mustaqil hayot kechiruvchi yaxlit tizim.'),
        bio('bio1_3_q7', 'O‘lat kasalligini tarqatuvchi organizmlar qaysilar?', 'sichqon va kalamushlardagi burgalar', ['chivinlar', 'kanalar', 'suv o‘tlari'], 'O‘lat bakteriyalari kemiruvchi burgalari orqali tarqaladi.'),
        bio('bio1_3_q8', 'Eukariotlarga qaysi organizmlar kiradi?', 'o‘simliklar, zamburug‘lar, hayvonlar', ['faqat bakteriyalar', 'viruslar va faglar', 'faqat ko‘k-yashil suv o‘tlari'], 'Eukariotlar — o‘simlik, zamburug‘ va hayvonlar.'),
        bio('bio1_3_q9', 'Zamburug‘lar qanday oziqlanadi?', 'tayyor organik moddalar hisobiga', ['fotosintez natijasida', 'faqat mineral tuzlar hisobiga', 'faqat suv hisobiga'], 'Zamburug‘lar geterotrof — tayyor organik modda bilan oziqlanadi.'),
        bio('bio1_3_q10', 'Lishaynik nimalardan tashkil topgan?', 'zamburug‘ va suv o‘tining simbiozidan', ['ikki zamburug‘dan', 'virus va bakteriyadan', 'mox va ildizdan'], 'Lishaynik — zamburug‘ va suv o‘ti (yoki ko‘k-yashil suv o‘ti) simbiozi.'),
        bio('bio1_3_q11', 'Tuproqdagi o‘simlik va hayvon qoldiqlarini chirituvchi bakteriyalar qanday ataladi?', 'chirituvchi (saprotrof) bakteriyalar', ['patogen bakteriyalar', 'tugunak bakteriyalar', 'sut kislotali bakteriyalar'], 'Chirituvchi bakteriyalar qoldiqlarni mineral moddalarga aylantiradi.'),
        bio('bio1_3_q12', 'Sut kislotali bakteriyalar qayerda keng foydalaniladi?', 'sut mahsulotlarini tayyorlashda', ['neftni qayta ishlashda', 'qog‘oz oqartirishda', 'metall eritishda'], 'Sut kislotali bakteriyalar qatiq, tvorog kabi mahsulotlarni tayyorlaydi.'),
        bio('bio1_3_q13', 'Tuban o‘simliklarga qaysi organizmlar kiradi?', 'suv o‘tlari', ['moxlar', 'qirqquloqlar', 'gulli o‘simliklar'], 'Tuban o‘simliklar — suv o‘tlari, yuksak o‘simliklar — poyabargli o‘simliklar.'),
        bio('bio1_3_q14', 'Viruslar hujayradan tashqarida qanday holatda bo‘ladi?', 'kristall (faolsiz) holatda', ['faol harakatda', 'bo‘linish holatida', 'kurtaklanish holatida'], 'Hujayradan tashqarida virus faol emas, kristall holatda saqlanadi.'),
        bio('bio1_3_q15', 'Kasallik qo‘zg‘atuvchi bakteriyalar qanday ataladi?', 'patogen bakteriyalar', ['saprotrof bakteriyalar', 'tugunak bakteriyalar', 'sut kislotali bakteriyalar'], 'Patogen bakteriyalar odam, hayvon va o‘simlikda kasallik qo‘zg‘atadi.')
      ]
    }
  ]
};

export const bioUnit2 = {
  id: 'bio2',
  unitLabel: 'II bo‘lim',
  emoji: '🔬',
  title: 'Hujayra haqidagi ta’limot',
  titleUz: 'Sitologiya, hujayra tuzilishi va organoidlar',
  desc: '9–18-§: hujayra nazariyasi, prokariot va eukariot hujayra, organoidlar, yadro, o‘simlik hujayrasi (Kitob 33–52-betlar)',
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0c8ecb]',
  lessons: [
    {
      id: 'bio2-t',
      title: 'Tushuntirish: Hujayra va uning organoidlari',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Hujayra nazariyasi',
          text: '1665-yilda ingliz olimi Robert Guk daraxt po‘stlog‘i kesmasida katakchalarni ko‘rdi va ularni «sellula» deb atadi. XIX asrda M. Shleyden va T. Shvann hujayra nazariyasini asosladilar.',
          bullets: [
            'Barcha tirik organizmlar hujayralardan tashkil topgan',
            'Yangi hujayralar faqat mavjud hujayralarning bo‘linishidan hosil bo‘ladi',
            'Organizmlarning hujayraviy tuzilishi ularning kelib chiqishi bir ekanini ko‘rsatadi'
          ]
        },
        {
          heading: 'Prokariot va eukariot hujayra',
          text: 'Hujayra tuzilishiga ko‘ra organizmlar ikki guruhga bo‘linadi:',
          bullets: [
            'Prokariot: yadro yo‘q, DNK halqasimon, mitoxondriya va plastida yo‘q, qobiq — murein',
            'Eukariot: haqiqiy yadro, xromosomalar, mitoxondriya va plastidalar bor',
            'Sitoplazmatik membrana tanlab o‘tkazadi — yarim o‘tkazuvchanlik',
            'Pinotsitoz — suyuqlik, fagotsitoz — qattiq zarrachalar yutilishi'
          ]
        },
        {
          heading: 'Asosiy organoidlar va vazifalari',
          text: 'Har bir organoidning vazifasini bilib oling — testda ko‘p so‘raladi:',
          bullets: [
            'Endoplazmatik to‘r — moddalarni tashish kanallari',
            'Ribosoma — oqsil sintezi',
            'Golji majmuasi — moddalarni to‘plash va tashish',
            'Lizosoma — hazm qiluvchi fermentlar, parchalash',
            'Mitoxondriya — ATF sintezi, kristalar, o‘z DNKsi bor',
            'Hujayra markazi (sentriola) — bo‘linishda iplarni hosil qiladi'
          ]
        },
        {
          heading: 'Yadro va o‘simlik hujayrasi',
          text: 'Yadro DNKni saqlaydi va moddalar almashinuvini idora qiladi. Yadroda xromatin (DNK + oqsil) va yadrocha bo‘ladi.',
          bullets: [
            'Diploid to‘plam — 2n (odamda 46 ta), gaploid — n (gametalarda 23 ta)',
            'Gomologik xromosomalar — shakl, o‘lcham va iplari bir xil juft xromosomalar',
            'O‘simlik hujayrasi: qalin qobiq, plastidalar, yaxshi rivojlangan vakuola',
            'Vakuola shirasi turgor holatini ta’minlaydi'
          ]
        }
      ]
    },
    {
      id: 'bio2-1',
      title: 'Hujayra nazariyasi va tuzilishi',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio2_1_q1', 'Hujayrani birinchi bo‘lib kim kuzatgan va uni «sellula» deb atagan?', 'Robert Guk', ['Anton van Levenguk', 'M. Shleyden', 'T. Shvann'], '1665-yilda R. Guk po‘kak to‘qimasi kesmasida katakchalarni ko‘rdi.'),
        bio('bio2_1_q2', 'Hujayra nazariyasini kimlar asoslagan?', 'M. Shleyden va T. Shvann', ['J. Uotson va F. Krik', 'G. Mendel va T. Morgan', 'N. Vavilov va I. Michurin'], 'XIX asrda Shleyden va Shvann hujayra nazariyasini asoslagan.'),
        bio('bio2_1_q3', 'Yangi hujayralar qanday hosil bo‘ladi?', 'mavjud hujayralarning bo‘linishi natijasida', ['suvdan o‘z-o‘zidan', 'oqsil yig‘ilishidan', 'viruslardan'], 'Hujayra nazariyasining ikkinchi qoidasi shu.'),
        bio('bio2_1_q4', 'Prokariot hujayrada irsiy axborot qayerda joylashgan?', 'halqasimon DNK nukleotidida', ['yadrocha ichida', 'mitoxondriyada', 'xloroplastda'], 'Prokariotlarda DNK halqasimon shaklda bo‘ladi.'),
        bio('bio2_1_q5', 'Mikroskopning ko‘rish kuchi chegarasi qanday aniqlanadi?', 'yorug‘lik to‘lqin uzunligining yarmiga teng', ['ob’yekt kattaligiga teng', 'ikki hujayra orasidagi masofaga teng', 'mikroskop og‘irligiga bog‘liq'], 'Nazariyaga ko‘ra chegara yorug‘lik to‘lqin uzunligining yarmi — 200–300 mµ.'),
        bio('bio2_1_q6', 'Sitoplazmatik membrananing tanlab o‘tkazish xususiyati nima deb ataladi?', 'yarim o‘tkazuvchanlik', ['fagotsitoz', 'gomeostaz', 'diffuziya'], 'Membrana ayrim moddalarni o‘tkazadi, ayrimlarini o‘tkazmaydi — yarim o‘tkazuvchanlik.'),
        bio('bio2_1_q7', 'Suyuq moddalarning hujayra ichiga yutilishi qanday ataladi?', 'pinotsitoz', ['fagotsitoz', 'translyatsiya', 'transkripsiya'], 'Pinotsitoz — suyuqlik, fagotsitoz — qattiq zarrachalar yutilishi.'),
        bio('bio2_1_q8', 'Eukariot hujayrasining o‘lchami va shakli nimaga bog‘liq?', 'bajaradigan vazifasiga', ['yadro soniga', 'qobiq rangiga', 'yoshiga'], 'Hujayralar vazifasiga qarab yumaloq, yulduzsimon, o‘simtasimon shakl oladi.'),
        bio('bio2_1_q9', 'Tirik hujayrani birinchi bo‘lib o‘z mikroskopida kuzatgan olim kim?', 'A. van Levenguk', ['R. Guk', 'M. Shleyden', 'R. Virxov'], 'Levenguk yasagan mikroskopda tirik hujayralarni ko‘rgan.'),
        bio('bio2_1_q10', 'Hujayra nazariyasini «har bir hujayra — hujayradan» qoidasi bilan kim to‘ldirgan?', 'R. Virxov', ['R. Guk', 'A. van Levenguk', 'G. Mendel'], 'R. Virxov hujayra nazariyasiga bu qoidani qo‘shgan.'),
        bio('bio2_1_q11', 'Fagotsitoz deb nimaga aytiladi?', 'qattiq zarrachalarning hujayra ichiga yutilishi', ['suyuqlikning yutilishi', 'hujayraning bo‘linishi', 'oqsil sintezi'], 'Fagotsitoz — qattiq zarrachalar, pinotsitoz — suyuqlik yutilishi.'),
        bio('bio2_1_q12', 'Sitoplazmatik membrana asosan nimalardan tuzilgan?', 'oqsillar va lipidlardan', ['uglevod va tuzdan', 'DNK va RNKdan', 'xitin va mureindan'], 'Membrana asosini oqsil va lipid molekulalari tashkil qiladi.')
      ]
    },
    {
      id: 'bio2-2',
      title: 'Organoidlar va yadro',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio2_2_q1', 'Oqsil sintezi qaysi organoidda kechadi?', 'ribosomada', ['mitoxondriyada', 'lizosomada', 'Golji majmuasida'], 'Ribosoma — oqsil sintez qiluvchi organoid.'),
        bio('bio2_2_q2', 'Mitoxondriyaning asosiy vazifasi nima?', 'ATF sintezi', ['oqsil sintezi', 'moddalarni tashish', 'hujayrani bo‘lish'], 'Mitoxondriya energiyaning universal manbai ATFni sintez qiladi.'),
        bio('bio2_2_q3', 'Mitoxondriya ichki membranasining burmalari nima deb ataladi?', 'kristalar', ['sisternalar', 'tillalar', 'granalar'], 'Ichki membrana burmalari — kristalar, ularda fermentlar ko‘p.'),
        bio('bio2_2_q4', 'Lizosomaning vazifasi nima?', 'moddalarni parchalash (hazm qilish)', ['oqsil sintez qilish', 'ATF sintez qilish', 'yadroni himoya qilish'], 'Lizosomada hazm qiluvchi fermentlar bo‘ladi.'),
        bio('bio2_2_q5', 'Yadro qanday ikkita asosiy vazifani bajaradi?', 'genetik axborotni saqlaydi va moddalar almashinuvini idora qiladi', ['oqsilni hazm qiladi va ajratadi', 'kislorod ajratadi va suvni parchalaydi', 'hujayrani bo‘ladi va oziqlantiradi'], 'Yadro DNKni saqlaydi, ko‘paytiradi va metabolizmni boshqaradi.'),
        bio('bio2_2_q6', 'Diploid to‘plam qanday belgilanadi?', '2n', ['n', '3n', '4n'], 'Diploid — 2n, gaploid — n.'),
        bio('bio2_2_q7', 'Odamning somatik hujayrasida nechta xromosoma bor?', '46', ['23', '48', '104'], 'Odamda diploid to‘plam 46 ta, gametalarda 23 ta.'),
        bio('bio2_2_q8', 'Xromatin nimalardan iborat?', 'DNK va oqsildan', ['RNK va lipidlardan', 'uglevod va tuzdan', 'suv va fermentdan'], 'Xromatin — DNK va oqsil birikmasi, xromosomaning yoyilgan qismi.'),
        bio('bio2_2_q9', 'Donador endoplazmatik to‘rda nima joylashgan?', 'ribosomalar', ['lizosomalar', 'kristalar', 'yadrochalar'], 'Donador EPS yuzasida ribosoma donachalari bo‘ladi.'),
        bio('bio2_2_q10', 'Hujayra markazi bo‘linish vaqtida nima hosil qiladi?', 'bo‘linish iplarini', ['yadro po‘stini', 'vakuola shirasini', 'oqsil qobig‘ini'], 'Sentriolalar bo‘linish ipini hosil qilib, xromosomalarni qutblarga tortadi.'),
        bio('bio2_2_q11', 'O‘simlik hujayrasida qaysi organoid yaxshi rivojlangan?', 'vakuola', ['sentriola', 'hujayra markazi', 'lizosoma'], 'O‘simlik hujayrasida katta vakuola va plastidalar yaxshi rivojlangan.'),
        bio('bio2_2_q12', 'Xloroplastda qanday pigment bo‘ladi?', 'xlorofill', ['gemoglobin', 'melanin', 'xitin'], 'Xlorofill yorug‘likni yutib, fotosintezni ta’minlaydi.')
      ]
    },
    {
      id: 'bio2-3',
      title: 'II bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio2_3_q1', 'O‘simlik hujayrasining hayvon hujayrasidan asosiy farqi nimada?', 'plastidalar va qalin qobiq bor', ['yadro umuman yo‘q', 'ribosoma yo‘q', 'membrana yo‘q'], 'O‘simlik hujayrasida plastidalar, qalin qobiq va katta vakuola bor.'),
        bio('bio2_3_q2', 'Xloroplastda qanday jarayon kechadi?', 'fotosintez', ['oqsil hazmi', 'ATF parchalanishi', 'DNK replikatsiyasi'], 'Plastidalarda yorug‘lik energiyasi hisobiga organik modda hosil bo‘ladi.'),
        bio('bio2_3_q3', 'Vakuola shirasi nima hosil qiladi?', 'osmotik bosim va turgor holat', ['genetik kod', 'oqsil qobiq', 'kristalar'], 'Vakuola shirasi osmotik bosim hosil qilib, hujayrani tarang (turgor) holatda tutadi.'),
        bio('bio2_3_q4', 'Gomologik xromosomalar deb qanday xromosomalarga aytiladi?', 'shakl, o‘lcham va iplari bir xil juft xromosomalar', ['turli shakldagi xromosomalar', 'faqat jinsiy xromosomalar', 'faqat bitta xromosoma'], 'Bir xil shakl, o‘lcham va ipli xromosomalar jufti — gomologik.'),
        bio('bio2_3_q5', 'Gametaning xromosoma to‘plami qanday bo‘ladi?', 'gaploid (n)', ['diploid (2n)', 'triploid (3n)', 'tetraploid (4n)'], 'Jinsiy hujayraga juftdan faqat bittasi o‘tadi — gaploid to‘plam.'),
        bio('bio2_3_q6', 'Simbioz gipotezasiga ko‘ra mitoxondriya qaysi hujayradan kelib chiqqan?', 'aerob prokariotdan', ['yadrodan', 'Golji majmuasidan', 'virusdan'], 'Mitoxondriya va xloroplast mustaqil kelib chiqqan prokariotlar deb taxmin qilinadi.'),
        bio('bio2_3_q7', 'Endoplazmatik to‘rning vazifasi nima?', 'moddalarni tashish', ['ATF sintezi', 'genetik axborotni saqlash', 'oqsilni hazm qilish'], 'EPS membranali kanallar bo‘lib, moddalarni tashiydi.'),
        bio('bio2_3_q8', 'Golji majmuasi nima qiladi?', 'moddalarni to‘playdi va tashiydi', ['hujayrani bo‘ladi', 'kislorod ajratadi', 'xromosomalarni saqlaydi'], 'EPSda hosil bo‘lgan moddalar Golji majmuasiga tashiladi va qayta ishlanadi.'),
        bio('bio2_3_q9', 'Lizosomalar qaysi organoiddan hosil bo‘ladi?', 'Golji majmuasidan', ['mitoxondriyadan', 'yadrodan', 'ribosomadan'], 'Lizosomalar Golji majmuasining bo‘rtib ajralishidan hosil bo‘ladi.'),
        bio('bio2_3_q10', 'Plastidalarning uch turi qaysilar?', 'xloroplast, xromoplast, leykoplast', ['ribosoma, lizosoma, vakuola', 'mitoxondriya, yadro, sentriola', 'EPS, Golji, yadrocha'], 'Plastidalar rangi va vazifasiga ko‘ra uch turga bo‘linadi.'),
        bio('bio2_3_q11', 'Yadro po‘sti necha qavat membranadan iborat?', '2 ta', ['1 ta', '3 ta', '4 ta'], 'Yadro po‘sti ikki qavat membrana; unda teshiklar bor.'),
        bio('bio2_3_q12', 'Yadrocha nima ishlab chiqaradi?', 'ribosoma RNK va ribosoma donachalarini', ['DNK nusxasini', 'ATF molekulalarini', 'hazm fermentlarini'], 'Yadrocha ribosoma RNK sintez qiladi.'),
        bio('bio2_3_q13', 'Mitoxondriya va xloroplastning o‘z DNKsi bo‘lishi nimani ko‘rsatadi?', 'ular mustaqil prokariotlardan kelib chiqqan', ['ular virusdan hosil bo‘lgan', 'ular yadroga bog‘liq emas', 'ular bo‘linmaydi'], 'Simbioz gipotezasiga ko‘ra ular avval mustaqil prokariot bo‘lgan.'),
        bio('bio2_3_q14', 'Hujayra organoidlari ichida eng kichigi qaysi?', 'ribosoma', ['mitoxondriya', 'yadro', 'lizosoma'], 'Ribosoma eng kichik, lekin juda ko‘p bo‘ladigan organoid.'),
        bio('bio2_3_q15', 'Eritilgan moddalar hujayrada qayerda to‘planadi va saqlanadi?', 'vakuolada', ['yadroda', 'ribosomada', 'mitoxondriyada'], 'Vakuola shirasi moddalarni to‘playdi va turgor holatini beradi.')
      ]
    }
  ]
};
