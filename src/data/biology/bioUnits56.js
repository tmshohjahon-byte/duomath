import { bio } from './bioHelpers.js';

// ============================================================
// V bo‘lim: Genetika asoslari (43—59-§)
// VI bo‘lim: Seleksiya asoslari (60—64-§)
// ============================================================

export const bioUnit5 = {
  id: 'bio5',
  unitLabel: 'V bo‘lim',
  emoji: '⚛️',
  title: 'Genetika asoslari',
  titleUz: 'Mendel qonunlari, irsiyat va o‘zgaruvchanlik',
  desc: '43–59-§: irsiyat, Mendel qonunlari, meyozning sitologik asoslari, jins genetikasi, mutatsiyalar, odam genetikasi (Kitob 103–140-betlar)',
  color: 'green',
  bannerBg: 'bg-gradient-to-r from-[#58cc02] to-[#23ac00]',
  lessons: [
    {
      id: 'bio5-t',
      title: 'Tushuntirish: Mendel qonunlari va irsiyat',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Asosiy tushunchalar',
          text: 'Genetika irsiyat va o‘zgaruvchanlikni o‘rganadi. Irsiyat — belgi va xususiyatlarni avlodlarga o‘tkazish xossasi.',
          bullets: [
            'Gen — belgi uchun javob beruvchi irsiy omil',
            'Genotip — organizmning barcha genlari, fenotip — ko‘rinadigan belgilar',
            'Dominant belgi — F1 da namoyon bo‘ladi (katta harf A)',
            'Retsessiv belgi — F1 da yashiringan (kichik harf a)',
            'Gomozigota — AA yoki aa, geterozigota — Aa'
          ]
        },
        {
          heading: 'Mendel qonunlari',
          text: 'G. Mendel xushbo‘y no‘xat o‘simligida 7 juft belgini kuzatgan va gibridologik usuldan foydalangan.',
          bullets: [
            'I qonun — birinchi bo‘g‘in duragaylarining bir xilligi (dominantlik)',
            'II qonun — ajralish qonuni: F2 da 3:1 nisbatda ajralish',
            'III qonun — belgilarning mustaqil taqsimlanishi: diduragayda 9:3:3:1',
            'Chala dominantlik — oraliq (pushti) irsiylanish',
            'Tahliliy chatishtirish — geterozigotani retsessiv gomozigota bilan chatishtirish (1:1)'
          ]
        },
        {
          heading: 'Xromosoma va jins genetikasi',
          text: 'Genlar xromosomalarda joylashgan. Bir xromosomadagi genlar birikkan holda irsiylanadi (T. Morgan).',
          bullets: [
            'Odam: 46 xromosoma — 44 autosoma + 2 jinsiy xromosoma',
            'Ayol — XX (gomogametali), erkak — XY (geterogametali)',
            'Jinsni otadan kelgan X yoki Y spermatozoid belgilaydi',
            'Jinsga birikkan kasalliklar: gemofiliya, daltonizm (X xromosomada)'
          ]
        },
        {
          heading: 'O‘zgaruvchanlik',
          text: 'O‘zgaruvchanlik irsiy (genotipik) va irsiy bo‘lmagan (fenotipik) bo‘ladi.',
          bullets: [
            'Mutatsiya — irsiy materialning o‘zgarishi, ko‘pincha retsessiv',
            'Generativ mutatsiya — jinsiy hujayralarda, naslga o‘tadi',
            'Somatik mutatsiya — tana hujayralarida, naslga o‘tmaydi',
            'Modifikatsion o‘zgaruvchanlik — muhit ta’sirida, naslga o‘tmaydi',
            'Reaksiya normasi — belgining muhit ta’sirida o‘zgarish chegarasi'
          ]
        }
      ]
    },
    {
      id: 'bio5-1',
      title: 'Irsiyat tushunchalari va Mendel I–II',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio5_1_q1', 'Genetika nimani o‘rganadi?', 'irsiyat va o‘zgaruvchanlikni', ['hujayra tuzilishini', 'fotosintezni', 'seleksiyani'], 'Genetika — irsiyat va o‘zgaruvchanlik haqidagi fan.'),
        bio('bio5_1_q2', 'F1 da namoyon bo‘ladigan belgi qanday ataladi?', 'dominant belgi', ['retsessiv belgi', 'gomozigota', 'modifikatsiya'], 'Dominant belgi birinchi bo‘g‘inda namoyon bo‘ladi.'),
        bio('bio5_1_q3', 'Geterozigota organizm qanday yoziladi?', 'Aa', ['AA', 'aa', 'AABB'], 'Geterozigotada har xil allellar: Aa.'),
        bio('bio5_1_q4', 'Mendel qaysi o‘simlikda tajriba o‘tkazgan?', 'xushbo‘y no‘xat', ['g‘o‘za', 'bug‘doy', 'makkajo‘xori'], 'Mendel xushbo‘y no‘xatning 7 juft belgisini o‘rgangan.'),
        bio('bio5_1_q5', 'Mendelning birinchi qonuni nima deyiladi?', 'birinchi bo‘g‘in duragaylarining bir xilligi qonuni', ['ajralish qonuni', 'mustaqil taqsimlanish qonuni', 'gametalar sofligi qonuni'], 'F1 duragaylari bir xil — dominantlik qonuni.'),
        bio('bio5_1_q6', 'Geterozigotalarni chatishtirishda F2 da qanday nisbat olinadi?', '3 : 1', ['9 : 3 : 3 : 1', '1 : 1', '1 : 2 : 1 fenotip bo‘yicha'], 'Fenotip bo‘yicha 3:1, genotip bo‘yicha 1:2:1.'),
        bio('bio5_1_q7', 'Chala dominantlikda F1 da qanday belgi namoyon bo‘ladi?', 'oraliq (pushti) belgi', ['faqat dominant belgi', 'faqat retsessiv belgi', 'belgi umuman chiqmaydi'], 'Chala dominantlikda oraliq irsiylanish kuzatiladi.'),
        bio('bio5_1_q8', 'Gametalar sofligi gipotezasining mazmuni nima?', 'duragayda irsiy omillar aralashmaydi, gametaga bittasi o‘tadi', ['genlar doim qo‘shilib ketadi', 'gametada faqat dominant gen bo‘ladi', 'gametalar diploid bo‘ladi'], 'Har bir gametaga juftdan faqat bitta allel o‘tadi.'),
        bio('bio5_1_q9', '«Genetika» atamasini fanga kim kiritgan?', 'V. Betson', ['G. Mendel', 'T. Morgan', 'N.I. Vavilov'], '1906-yilda angliyalik olim V. Betson kiritgan.'),
        bio('bio5_1_q10', 'Mendel qonunlarini 1900-yilda qayta kashf etgan olimlar kimlar?', 'G. de-Friz, E. Chermak, K. Korrens', ['R. Guk, M. Shleyden, T. Shvann', 'J. Uotson va F. Krik', 'Morgan va Navashin'], '1900-yil genetika fani asos solingan yil hisoblanadi.'),
        bio('bio5_1_q11', 'Qanday chatishtirishda F2 da fenotip bo‘yicha 3:1 ajralish olinadi?', 'geterozigotalarni o‘zaro chatishtirishda (Aa × Aa)', ['gomozigotani gomozigota bilan chatishtirishda', 'geterozigotani retsessiv bilan chatishtirishda', 'mahalliy navlarni ekishda'], 'Aa × Aa natijasida F2 fenotipi 3:1, genotipi 1:2:1 bo‘ladi.'),
        bio('bio5_1_q12', 'Allel genlar deb nimaga aytiladi?', 'bir belgini belgilovchi juft genlarga', ['turli belgilarni belgilovchi genlarga', 'xromosomalar juftiga', 'gametalar yig‘indisiga'], 'No‘xat doni rangi genlari juft genlar — allel genlar.')
      ]
    },
    {
      id: 'bio5-2',
      title: 'Diduragay chatishtirish va o‘zgaruvchanlik',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio5_2_q1', 'Diduragay chatishtirishda F2 da qanday nisbat kuzatiladi?', '9 : 3 : 3 : 1', ['3 : 1', '1 : 1', '1 : 2 : 1'], 'Ikki juft belgi bo‘yicha ajralish 9:3:3:1.'),
        bio('bio5_2_q2', 'Tahliliy chatishtirish nimani aniqlaydi?', 'geterozigota organizmning genotipini', ['dominantlik darajasini', 'mutatsiya sonini', 'xromosoma sonini'], 'Geterozigotani retsessiv gomozigota bilan chatishtirib genotip aniqlanadi.'),
        bio('bio5_2_q3', 'Bir xromosomadagi genlar qanday irsiylanadi?', 'birikkan holda', ['mustaqil', 'faqat dominant holda', 'faqat retsessiv holda'], 'Bir xromosomadagi genlar birikkan holda o‘tadi (Morgan).'),
        bio('bio5_2_q4', 'Odamda jinsiy xromosomalar qanday?', 'ayolda XX, erkakda XY', ['ayolda XY, erkakda XX', 'ikkalasida ham XX', 'ikkalasida ham XY'], 'Ayol gomogametali (XX), erkak geterogametali (XY).'),
        bio('bio5_2_q5', 'Bolaning jinsini nima belgilaydi?', 'otadan kelgan X yoki Y spermatozoid', ['onadan kelgan tuxum hujayra', 'xromosoma soni', 'muhit harorati'], 'Tuxum hujayrada faqat X bo‘ladi, jinsni spermatozoid belgilaydi.'),
        bio('bio5_2_q6', 'Mutatsiya deb nimaga aytiladi?', 'irsiy materialning o‘zgarishiga', ['muhit ta’siridagi o‘zgarishga', 'hujayra bo‘linishiga', 'oqsil sinteziga'], 'Mutatsiya — DNK (gen, xromosoma) darajasidagi o‘zgarish.'),
        bio('bio5_2_q7', 'Modifikatsion o‘zgaruvchanlik naslga o‘tadimi?', 'yo‘q, o‘tmaydi', ['ha, doim o‘tadi', 'faqat o‘simliklarda o‘tadi', 'faqat hayvonlarda o‘tadi'], 'Modifikatsiya muhit ta’sirida bo‘lib, irsiylanmaydi.'),
        bio('bio5_2_q8', 'Reaksiya normasi nima?', 'belgining muhit ta’sirida o‘zgarish chegarasi', ['mutatsiya chastotasi', 'xromosoma uzunligi', 'genlar soni'], 'Reaksiya normasi — organizmning moslashuv chegarasi.'),
        bio('bio5_2_q9', 'Diduragay chatishtirishda F2 nechta fenotipik guruhga ajraladi?', '4 ta', ['2 ta', '3 ta', '8 ta'], 'Fenotip bo‘yicha 9:3:3:1 — to‘rt guruh.'),
        bio('bio5_2_q10', 'Genlarning birikkan holda irsiylanishini kim aniqlagan?', 'T. Morgan', ['G. Mendel', 'N.I. Vavilov', 'S.G. Navashin'], 'T. Morgan va uning shogirdlari aniqlagan.'),
        bio('bio5_2_q11', 'Ayol organizmi qanday jinsiy hujayralar hosil qiladi?', 'faqat X xromosomali', ['X va Y xromosomali', 'faqat Y xromosomali', 'XX va XY xromosomali'], 'Ayolda XX bo‘lgani uchun tuxum hujayra faqat X olib yuradi.'),
        bio('bio5_2_q12', 'Irsiy o‘zgaruvchanlikning ikki turi qaysilar?', 'mutatsion va kombinativ', ['modifikatsion va fenotipik', 'somatik va modifikatsion', 'faqat mutatsion'], 'Irsiy o‘zgaruvchanlik mutatsion va kombinativ bo‘ladi.')
      ]
    },
    {
      id: 'bio5-3',
      title: 'V bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio5_3_q1', 'Fenotip nima?', 'organizmning ko‘rinadigan belgilari yig‘indisi', ['barcha genlar yig‘indisi', 'xromosomalar soni', 'mutatsiyalar soni'], 'Fenotip — tashqi va ichki ko‘rinadigan belgilar.'),
        bio('bio5_3_q2', 'Gemofiliya qanday irsiylanadi?', 'X xromosomaga birikkan holda', ['Y xromosomaga birikkan holda', 'avtosoma orqali', 'faqat onadan qizlarga'], 'Gemofiliya va daltonizm X xromosomaga birikkan retsessiv belgilar.'),
        bio('bio5_3_q3', 'Daun sindromi qanday kasallik?', 'xromosoma sonining o‘zgarishi bilan bog‘liq', ['faqat oziqlanish bilan bog‘liq', 'virusli kasallik', 'immunitet kasalligi'], 'Daun, Klaynfelter, Shershevskiy-Terner — xromosoma kasalliklari.'),
        bio('bio5_3_q4', 'Irsiy kasalliklarni o‘rganishda qaysi usul shajaralarni tahlil qiladi?', 'geneologik usul', ['biokimyoviy usul', 'sitologik usul', 'statistik usul'], 'Geneologik usul nasl-shajara bo‘yicha irsiyatni o‘rganadi.'),
        bio('bio5_3_q5', 'Qandli diabetda qaysi gormon yetishmaydi?', 'insulin', ['adrenalin', 'tiroksin', 'testosteron'], 'Me’da osti bezi insulin kam ajratsa, qondagi qand miqdori ortadi.'),
        bio('bio5_3_q6', 'Generativ mutatsiya qayerda yuz beradi?', 'jinsiy hujayralarda', ['teri hujayralarida', 'mushak hujayralarida', 'qon hujayralarida'], 'Jinsiy hujayradagi mutatsiya naslga o‘tadi.'),
        bio('bio5_3_q7', 'Pleyotropiya nima?', 'bitta genning bir nechta belgiga ta’siri', ['bir belgining bir nechta gen bilan aniqlanishi', 'genlarning almashinuvi', 'xromosoma sonining ortishi'], 'Pleyotropiya — bitta gen ko‘p belgilarga ta’sir qiladi.'),
        bio('bio5_3_q8', 'Allel bo‘lmagan genlarning bir belgiga o‘xshash ta’siri nima deb ataladi?', 'polimeriya', ['komplementarlik', 'krossingover', 'dominantlik'], 'Polimer ta’sirda bir nechta gen bir belgini kuchaytirib ta’sir qiladi.'),
        bio('bio5_3_q9', 'Genotip nima?', 'organizmning barcha genlari yig‘indisi', ['tashqi belgilar yig‘indisi', 'xromosomalar soni', 'bir belgining o‘zgarishi'], 'Genotip — irsiy omillar (genlar) yig‘indisi.'),
        bio('bio5_3_q10', 'Kombinativ o‘zgaruvchanlik nima hisobiga yuzaga keladi?', 'genlarning qayta birikishi (krossingover, mustaqil taqsimlanish) hisobiga', ['muhit ta’sirida', 'suv miqdori o‘zgarishi hisobiga', 'oziqlanish hisobiga'], 'Kombinativ o‘zgaruvchanlikda yangi gen birikmalari hosil bo‘ladi.'),
        bio('bio5_3_q11', 'Daltonizm qanday irsiylanadi?', 'X xromosomaga birikkan retsessiv belgi sifatida', ['Y xromosomaga birikkan holda', 'faqat onadan qizlarga', 'avtosoma orqali dominant'], 'Daltonizm va gemofiliya X xromosomaga birikkan retsessiv belgilar.'),
        bio('bio5_3_q12', 'Klaynfelter sindromida xromosoma to‘plami qanday bo‘ladi?', 'XXY', ['XO', 'XXX', 'XYY'], 'Klaynfelter — XXY, Shershevskiy-Terner — XO.'),
        bio('bio5_3_q13', 'Biokimyoviy usul nimani aniqlashga yordam beradi?', 'moddalar almashinuvidagi buzilishlarni', ['xromosoma tuzilishini', 'nasl-shajarani', 'mutatsiya sonini'], 'Biokimyoviy usul ferment va metabolizm buzilishlarini topadi.'),
        bio('bio5_3_q14', 'Sitologik usul nimani o‘rganadi?', 'xromosomalar sonini va tuzilishini', ['belgilarning rivojlanishini', 'qon guruhlarini', 'oqsil tarkibini'], 'Sitologik usulda xromosomalar mikroskopda tekshiriladi.'),
        bio('bio5_3_q15', 'Egizaklar usuli qanday savolga javob beradi?', 'genotip va muhitning belgiga ta’sirini aniqlaydi', ['xromosoma sonini aniqlaydi', 'nav yaratishga yordam beradi', 'mutatsiya keltiradi'], 'Bir xil egizaklarni taqqoslab, muhit ta’siri o‘rganiladi.')
      ]
    }
  ]
};

export const bioUnit6 = {
  id: 'bio6',
  unitLabel: 'VI bo‘lim',
  emoji: '🌾',
  title: 'Seleksiya asoslari',
  titleUz: 'Nav va zotlar, seleksiya usullari',
  desc: '60–64-§: kelib chiqish markazlari, sun’iy tanlash, duragaylash, poliploidiya, o‘zbekistonlik seleksionerlar (Kitob 141–148-betlar)',
  color: 'blue',
  bannerBg: 'bg-gradient-to-r from-[#1cb0f6] to-[#0c8ecb]',
  lessons: [
    {
      id: 'bio6-t',
      title: 'Tushuntirish: Seleksiya va nav yaratish',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Seleksiya nima',
          text: 'Seleksiya — odam tomonidan foydali belgilarga ega yangi nav, zot va shtamm yaratish fani va amaliyoti.',
          bullets: [
            'Nav — odam yaratgan o‘simliklar populatsiyasi',
            'Zot — odam yaratgan hayvonlar populatsiyasi',
            'Shtamm — mikroorganizmlarning sun’iy populatsiyasi',
            'Har bir nav va zot o‘z reaksiya normasiga ega'
          ]
        },
        {
          heading: 'Kelib chiqish markazlari',
          text: 'N.I. Vavilov madaniy o‘simliklarning kelib chiqish markazlarini aniqladi.',
          bullets: [
            'Dastlab 7 ta, hozir 12 tagacha markaz aniqlangan',
            'Abissiniya (Efiopiya) — arpa, banan, kofe',
            'Markaziy Amerika — makkajo‘xori, loviya, qalampir, kakao',
            'Janubiy Amerika — kartoshka, ananas, tamaki'
          ]
        },
        {
          heading: 'Seleksiya usullari',
          text: 'Asosiy usullar — sun’iy tanlash va duragaylash:',
          bullets: [
            'Sun’iy tanlash: ommaviy va individual',
            'Duragaylash: yaqin (bir tur ichida) va uzoq (turlararo)',
            'Geterozis — birinchi avlod duragayining kuchli rivojlanishi',
            'Poliploidiya — xromosoma sonini sun’iy ko‘paytirish (hosildorlik ortadi)',
            'Mutagenez — sun’iy mutatsiyalar hosil qilish'
          ]
        },
        {
          heading: 'O‘zbekiston seleksiyasi',
          text: 'Mamlakatimizda g‘o‘za, bug‘doy va meva navlari yaratilgan.',
          bullets: [
            'Bug‘doyning «Ulug‘bek-600» va «Sanzor» navlari',
            'Akademik J.A. Musayev — g‘o‘za genetik kolleksiyasi',
            'Xalq seleksioneri Rizamat ota',
            'Mikroorganizmlar seleksiyasi — dori, oqsil, metallarni ajratishda ishlatiladi'
          ]
        }
      ]
    },
    {
      id: 'bio6-1',
      title: 'Nav, zot va kelib chiqish markazlari',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio6_1_q1', 'Seleksiya nimani o‘rganadi va yaratadi?', 'yangi nav, zot va shtammlar yaratishni', ['hujayra tuzilishini', 'genetik kodni', 'fotosintezni'], 'Seleksiya — foydali belgili nav, zot, shtamm yaratish.'),
        bio('bio6_1_q2', 'Nav nima?', 'odam yaratgan o‘simliklar populatsiyasi', ['yovvoyi o‘simlik turi', 'hayvonlar guruhi', 'mikroorganizm turi'], 'Nav — madaniy o‘simliklarning sun’iy populatsiyasi.'),
        bio('bio6_1_q3', 'Madaniy o‘simliklarning kelib chiqish markazlarini kim aniqlagan?', 'N.I. Vavilov', ['G. Mendel', 'T. Morgan', 'I. Michurin'], 'Vavilov 7 ta markazni aniqlagan, hozir 12 ta.'),
        bio('bio6_1_q4', 'Kartoshka qaysi markazdan kelib chiqqan?', 'Janubiy Amerika', ['Abissiniya', 'Markaziy Amerika', 'O‘rta yer dengizi'], 'Janubiy Amerika — kartoshka, ananas, tamaki vatani.'),
        bio('bio6_1_q5', 'Makkajo‘xori qaysi markazga mansub?', 'Markaziy Amerika', ['Abissiniya', 'Janubiy Amerika', 'Hindiston'], 'Markaziy Amerika — makkajo‘xori, loviya, qalampir, kakao.'),
        bio('bio6_1_q6', 'Zot va nav nimasi bilan tavsiflanadi?', 'o‘z reaksiya normasiga ega bo‘ladi', ['yovvoyi tabiatda yashaydi', 'irsiyatsiz bo‘ladi', 'faqat bir yil yashaydi'], 'Har bir zot va nav o‘z reaksiya normasiga ega.'),
        bio('bio6_1_q7', 'Mikroorganizmlarning sun’iy populatsiyasi nima deb ataladi?', 'shtamm', ['nav', 'zot', 'populyatsiya'], 'Shtamm — mikroorganizmlarning sun’iy populatsiyasi.'),
        bio('bio6_1_q8', 'Tovuqning oq leggorn zoti nimasi bilan mashhur?', 'ko‘p tuxum berishi', ['go‘shtining ko‘pligi', 'katta o‘lchami', 'yovvoyiligi'], 'Oq leggorn — tuxumdor zot.'),
        bio('bio6_1_q9', 'Madaniy o‘simliklarning kelib chiqish markazlari hozir nechta?', '12 ta', ['7 ta', '5 ta', '20 ta'], 'Vavilov dastlab 7 ta, keyin 12 tagacha markazni aniqladi.'),
        bio('bio6_1_q10', 'Loviya qaysi markazga mansub?', 'Markaziy Amerika', ['Abissiniya', 'Janubiy Amerika', 'Hindiston'], 'Markaziy Amerika — makkajo‘xori, loviya, qalampir, kakao.'),
        bio('bio6_1_q11', 'Xalq seleksioneri sifatida tanilgan inson kim?', 'Rizamat ota', ['J.A. Musayev', 'N.I. Vavilov', 'S.G. Navashin'], 'Rizamat ota xalq seleksioneri sifatida mashhur.'),
        bio('bio6_1_q12', 'Zot nima?', 'odam yaratgan hayvonlar populatsiyasi', ['yovvoyi hayvonlar guruhi', 'o‘simlik navi', 'mikroorganizm shtammi'], 'Zot — sun’iy yaratilgan hayvonlar populatsiyasi.')
      ]
    },
    {
      id: 'bio6-2',
      title: 'Seleksiya usullari',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio6_2_q1', 'Seleksiyaning asosiy usullari qaysilar?', 'sun’iy tanlash va duragaylash', ['fotosintez va nafas olish', 'mitoz va meyoz', 'diffuziya va osmos'], 'Seleksiya tanlash va duragaylashga asoslanadi.'),
        bio('bio6_2_q2', 'Geterozis nima?', 'birinchi avlod duragayining kuchli rivojlanishi', ['irsiy kasallik', 'mutatsiya turi', 'xromosoma sonining kamayishi'], 'Geterozis — duragay quvvati (gibrid kuchi).'),
        bio('bio6_2_q3', 'Poliploidiya nima?', 'xromosomalar sonining sun’iy ko‘payishi', ['xromosomalar sonining kamayishi', 'genlarning birikishi', 'mutatsiya yo‘qolishi'], 'Poliploid o‘simliklar yirik va hosildor bo‘ladi.'),
        bio('bio6_2_q4', 'Qaysi o‘simliklarning poliploid navlari keng tarqalgan?', 'beda, qand lavlagi, javdar', ['g‘o‘za va sholi', 'kartoshka va makkajo‘xori', 'olma va nok'], 'Beda, qand lavlagi, javdar, grechixa, moyli o‘simliklar.'),
        bio('bio6_2_q5', 'Uzoq duragaylash nima?', 'turlararo yoki avlodlararo chatishtirish', ['bir turning ichida chatishtirish', 'faqat o‘z-o‘zi bilan chatishtirish', 'sun’iy mutatsiya'], 'Uzoq duragaylash — har xil turlarni chatishtirish.'),
        bio('bio6_2_q6', 'Sun’iy mutatsiyalar seleksiyada nima uchun ishlatiladi?', 'genetik xilma-xillikni oshirish uchun', ['irsiyatni yo‘q qilish uchun', 'hujayrani bo‘lish uchun', 'navni quritish uchun'], 'Mutagenez seleksionerga yangi material beradi.'),
        bio('bio6_2_q7', 'Mikroorganizmlar seleksiyasi qaysi sohada qo‘llanadi?', 'dori, oqsil olish va rudalarni boyitishda', ['faqat oziq-ovqatda', 'faqat qurilishda', 'faqat to‘qimachilikda'], 'Mikroorganizmlar tibbiyot, metallurgiya va ozuqa ishlab chiqarishda ishlatiladi.'),
        bio('bio6_2_q8', 'Individual tanlash nimaga asoslanadi?', 'alohida organizmlarni belgisiga qarab tanlashga', ['butun populatsiyani tanlashga', 'chatishtirmaslikka', 'mutatsiya kutishga'], 'Individual tanlashda har bir organizm alohida baholanadi.'),
        bio('bio6_2_q9', 'Ommaviy tanlash nimaga asoslanadi?', 'butun populatsiyani belgisiga qarab tanlashga', ['faqat bitta organizmni tanlashga', 'duragaylashga', 'poliploidiya hosil qilishga'], 'Ommaviy tanlashda bir xil belgili ko‘p individlar ajratiladi.'),
        bio('bio6_2_q10', 'Yaqin duragaylash nima?', 'bir tur ichidagi formalarni chatishtirish', ['har xil turlarni chatishtirish', 'sun’iy mutatsiya hosil qilish', 'faqat o‘z-o‘zi bilan chatishtirish'], 'Yaqin duragaylash bir tur ichida olib boriladi.'),
        bio('bio6_2_q11', 'Geterozis qaysi avlodda kuchli namoyon bo‘ladi?', 'birinchi (F1) avlodda', ['ikkinchi (F2) avlodda', 'faqat keyingi avlodlarda', 'nomalum'], 'Geterozis F1 da kuchli bo‘lib, keyingi avlodda susayadi.'),
        bio('bio6_2_q12', 'Mutagenez nima?', 'sun’iy mutatsiyalar hosil qilish', ['tabiiy tanlanish', 'duragaylash', 'vegetativ ko‘paytirish'], 'Mutagenez rentgen, ultrabinafsha va kimyoviy moddalar bilan olib boriladi.')
      ]
    },
    {
      id: 'bio6-3',
      title: 'VI bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio6_3_q1', '«Ulug‘bek-600» va «Sanzor» nima?', 'O‘zbekistonda yaratilgan serhosil bug‘doy navlari', ['g‘o‘za navlari', 'mikroorganizm shtammlari', 'hayvon zotlari'], 'Bu navlar mamlakatimiz sharoitiga moslab yaratilgan.'),
        bio('bio6_3_q2', 'G‘o‘za genetik kolleksiyasini yaratishda kim katta hissa qo‘shgan?', 'akademik J.A. Musayev', ['S.G. Navashin', 'N.I. Vavilov', 'R. Guk'], 'J.A. Musayev va uning shogirdlari g‘o‘za seleksiyasida ishlagan.'),
        bio('bio6_3_q3', 'Toza liniya (nav) qanday organizmlar populatsiyasi?', 'odam tomonidan sun’iy yaratilgan', ['tabiiy tanlanish natijasida hosil bo‘lgan', 'faqat yovvoyi', 'viruslardan hosil bo‘lgan'], 'Nav — sun’iy yaratilgan, barqaror xossalarga ega populatsiya.'),
        bio('bio6_3_q4', 'Abissiniya (Efiopiya) markazi qaysi o‘simliklarning vatani?', 'arpa, banan, kofe', ['kartoshka, ananas', 'makkajo‘xori, loviya', 'g‘o‘za, bug‘doy'], 'Abissiniya markazi — arpa, banan, kofe daraxti.'),
        bio('bio6_3_q5', 'Seleksiyada tanlash nimaga qaratilgan?', 'foydali xo‘jalik belgilarini mustahkamlashga', ['belgilarni yo‘qotishga', 'irsiyatni buzishga', 'xromosoma sonini kamaytirishga'], 'Tanlash foydali belgilarni saqlab, keraksizlarini chiqarib tashlaydi.'),
        bio('bio6_3_q6', 'Poliploidiya natijasida o‘simliklarda nima kuzatiladi?', 'yiriklik va yuqori hosildorlik', ['maydalanish', 'mutatsiyaning yo‘qolishi', 'xromosoma yo‘qolishi'], 'Poliploid o‘simliklar organik moddani faol sintez qiladi.'),
        bio('bio6_3_q7', 'O‘simliklarning yangi navlari bilan tanishtirish qanday tadbir orqali o‘tkaziladi?', 'ekskursiya', ['imtihon', 'laboratoriya', 'diktant'], '64-§ — ekskursiya, yangi navlarni o‘rganish.'),
        bio('bio6_3_q8', 'Mikroorganizmlar yordamida rudalardan nima ajratib olinadi?', 'metallar', ['suv', 'shakar', 'kraxmal'], 'Mikroorganizmlar metallurgiyada metallarni ajratib olishda qo‘llanadi.'),
        bio('bio6_3_q9', 'Seleksiyaning nazariy asoslarini kim yaratgan?', 'N.I. Vavilov', ['G. Mendel', 'R. Guk', 'S.G. Navashin'], 'N.I. Vavilov kelib chiqish markazlari ta’limotini yaratgan.'),
        bio('bio6_3_q10', 'Nav va zot o‘rtasidagi asosiy farq nimada?', 'nav — o‘simlik, zot — hayvon populatsiyasi', ['nav — yovvoyi, zot — madaniy', 'ikkisi bir xil', 'zot faqat mikroorganizmlarda bo‘ladi'], 'Nav o‘simliklarga, zot hayvonlarga, shtamm mikroorganizmlarga taalluqli.'),
        bio('bio6_3_q11', 'Sun’iy tanlashning ikki turi qaysilar?', 'ommaviy va individual', ['yaqin va uzoq', 'mutatsion va kombinativ', 'tabiiy va sun’iy'], 'Tanlash ommaviy yoki individual bo‘ladi.'),
        bio('bio6_3_q12', 'Duragaylashning ikki turi qaysilar?', 'yaqin va uzoq', ['ommaviy va individual', 'quruq va ho‘l', 'sun’iy va tabiiy'], 'Duragaylash bir tur ichida yoki turlararo bo‘ladi.'),
        bio('bio6_3_q13', 'Mikroorganizmlar seleksiyasida nima yaratiladi?', 'shtamm', ['nav', 'zot', 'duragay'], 'Mikroorganizmlarda yangi shtamm yaratiladi.'),
        bio('bio6_3_q14', '«Sanzor» nomi qaysi ekinga tegishli?', 'bug‘doy', ['g‘o‘za', 'sholi', 'makkajo‘xori'], '«Sanzor» va «Ulug‘bek-600» — bug‘doy navlari.'),
        bio('bio6_3_q15', 'Kartoshka, ananas va tamaki qaysi markazdan kelib chiqqan?', 'Janubiy Amerika', ['Abissiniya', 'Markaziy Amerika', 'O‘rta yer dengizi'], 'Janubiy Amerika markazi — kartoshka, ananas, tamaki.')
      ]
    }
  ]
};
