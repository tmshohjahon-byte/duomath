import { bio } from './bioHelpers.js';

// ============================================================
// III bo‘lim: Hayotiy jarayonlarning kimyoviy asoslari (19—34-§)
// IV bo‘lim: Ko‘payish va individual rivojlanish (35—42-§)
// ============================================================

export const bioUnit3 = {
  id: 'bio3',
  unitLabel: 'III bo‘lim',
  emoji: '⚗️',
  title: 'Hayotiy jarayonlarning kimyoviy asoslari',
  titleUz: 'Hujayra tarkibi, oqsil, ATF va fotosintez',
  desc: '19–34-§: elementar tarkib, biomolekulalar, nuklein kislotalar, moddalar va energiya almashinuvi, fotosintez (Kitob 53–76-betlar)',
  color: 'purple',
  bannerBg: 'bg-gradient-to-r from-[#ce82ff] to-[#a559d9]',
  lessons: [
    {
      id: 'bio3-t',
      title: 'Tushuntirish: Hujayraning kimyoviy tarkibi va almashinuv',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Kimyoviy tarkib',
          text: 'Hujayra tarkibida 80 dan ortiq element uchraydi. Ularning 98% ini to‘rtta element tashkil qiladi:',
          bullets: [
            'Organogenlar: C, O, H, N',
            'Kam miqdorda: K, Na, Ca, Mg, Fe, Cl',
            'Suv — o‘simlik hujayrasida 90% dan ko‘p, ko‘p hujayrali organizmda o‘rtacha 80%',
            'Suv gidrolizda qatnashadi, katta issiqlik sig‘imiga ega'
          ]
        },
        {
          heading: 'Organik moddalar',
          text: 'Hujayraning 20–30% ini organik birikmalar (biomolekulalar) tashkil qiladi. Kichik molekulalar — monomerlar, ulardan hosil bo‘lgan katta molekulalar — polimerlar.',
          bullets: [
            'Oqsillar: aminokislotalardan (20 xil) tuzilgan, fermentlar oqsil tabiatiga ega',
            'Uglevodlar: Cn(H2O)m, asosiy energiya manbai — 1 g da 17,6 kJ',
            'Lipidlar: energiya zaxirasi, fosfolipidlar membrana tarkibida',
            'Nuklein kislotalar: DNK (A, T, G, C) va RNK (A, U, G, C)'
          ]
        },
        {
          heading: 'Plastik va energiya almashinuvi',
          text: 'Metabolizm ikki tomonga bo‘linadi:',
          bullets: [
            'Assimilatsiya (plastik almashinuv) — oddiy moddalardan murakkab modda sintezi',
            'Dissimilatsiya (energiya almashinuvi) — murakkab moddalar parchalanishi, energiya ajralishi',
            'Genetik kod — 20 aminokislotaning 4 nukleotid bilan ifodalanishi; har bir aminokislota 3 nukleotid (triplet) bilan kodlanadi',
            'ATF — energiyaning universal manbai'
          ]
        },
        {
          heading: 'Fotosintez va xemosintez',
          text: 'Fotosintez xloroplastlarda kechadi, quyosh energiyasi organik modda (glukoza) bog‘laridagi energiyaga aylanadi.',
          bullets: [
            'Atmosferaga chiqadigan kislorod manbai — suvning fotolizi',
            'Xlorofill pigmenti yorug‘likni yutadi',
            'Xemosintez — xlorofillsiz bakteriyalar kimyoviy reaksiyalar energiyasidan foydalanadi',
            'Avtotroflar: fototroflar (yorug‘lik) va xemotroflar (kimyoviy energiya)'
          ]
        }
      ]
    },
    {
      id: 'bio3-1',
      title: 'Elementlar, suv va biomolekulalar',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio3_1_q1', 'Hujayra massasining asosiy qismini qaysi elementlar tashkil qiladi?', 'C, O, H, N', ['Fe, Cu, Zn, I', 'Na, K, Cl, Ca', 'Al, Si, Pb, Hg'], 'Organogenlar — uglerod, kislorod, vodorod, azot.'),
        bio('bio3_1_q2', 'O‘simlik hujayrasida suv miqdori qancha?', '90% dan ko‘proq', ['10% atrofida', '50% atrofida', '30% atrofida'], 'O‘simlik hujayrasida suv 90% dan ko‘p, tish emalida 10% ga yaqin.'),
        bio('bio3_1_q3', 'Suv qaysi reaksiyada bevosita qatnashadi?', 'gidroliz', ['kondensatsiya', 'polimerlanish', 'translyatsiya'], 'Katalizatorlar ta’sirida suv gidroliz reaksiyalarini amalga oshiradi.'),
        bio('bio3_1_q4', 'Monomer nima?', 'kichik molekulali oddiy organik molekula', ['juda katta polimer', 'anorganik tuz', 'ferment'], 'Monomerlar qo‘shilib polimer (makromolekula) hosil qiladi.'),
        bio('bio3_1_q5', 'Hujayrada qaysi organik modda miqdor va ahamiyati bo‘yicha birinchi o‘rinda turadi?', 'oqsillar', ['uglevodlar', 'lipidlar', 'nuklein kislotalar'], 'Oqsillar hujayradagi organik moddalar ichida birinchi o‘rinda.'),
        bio('bio3_1_q6', 'Oqsilning monomeri nima?', 'aminokislota', ['nukleotid', 'glukoza', 'glitserin'], 'Oqsillar aminokislotalardan tuziladi, ular 20 xil bo‘ladi.'),
        bio('bio3_1_q7', 'Fermentlar qanday tabiatga ega?', 'oqsil', ['lipid', 'uglevod', 'mineral tuz'], 'Barcha biologik katalizatorlar asosan oqsil tabiatiga ega.'),
        bio('bio3_1_q8', '1 g uglevod parchalanganda qancha energiya ajraladi?', '17,6 kJ', ['2,8 kJ', '38,9 kJ', '100 kJ'], 'Kitobda: 1 g uglevod parchalanganda 17,6 kJ energiya ajraladi.'),
        bio('bio3_1_q9', 'Hujayra tarkibida necha xil kimyoviy element uchraydi?', '80 dan ortiq', ['20 ta', '40 ta', '120 ta'], 'Hujayrada 80 dan ortiq element uchraydi, 98% ini 4 ta organogen tashkil qiladi.'),
        bio('bio3_1_q10', 'Lipidlarning monomeri nima?', 'glitserin va yog‘ kislotalari', ['aminokislota', 'nukleotid', 'glukoza'], 'Lipidlar glitserin va yog‘ kislotalaridan hosil bo‘ladi.'),
        bio('bio3_1_q11', 'Uglevodlarning umumiy formulasi qanday?', 'Cn(H2O)m', ['CnH2n', 'CnNmOm', 'C2H5OH'], 'Uglevodlar Cn(H2O)m umumiy formula bilan ifodalanadi.'),
        bio('bio3_1_q12', 'Tish emalida suv miqdori qancha?', '10% ga yaqin', ['90% dan ko‘p', '50% atrofida', '30% atrofida'], 'Tish emalida suv 10% ga yaqin, o‘simlik hujayrasida 90% dan ko‘p.')
      ]
    },
    {
      id: 'bio3-2',
      title: 'Nuklein kislotalar va almashinuv',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio3_2_q1', 'DNKning tuzilishini kim kashf etgan?', 'J. Uotson va F. Krik', ['G. Mendel va T. Morgan', 'R. Guk va M. Shleyden', 'N. Vavilov va I. Michurin'], 'DNK qo‘sh spirali 1953-yilda Uotson va Krik tomonidan aniqlangan.'),
        bio('bio3_2_q2', 'RNK tarkibida DNKdan farqli qaysi azot asosi bor?', 'uratsil', ['timin', 'adenin', 'guanin'], 'RNKda timin o‘rniga uratsil (U) bo‘ladi.'),
        bio('bio3_2_q3', 'Genetik kod nechta nukleotiddan iborat?', '3 ta (triplet)', ['1 ta', '2 ta', '4 ta'], 'Har bir aminokislota 3 ta nukleotid — triplet bilan kodlanadi.'),
        bio('bio3_2_q4', 'Genetik kod nechta aminokislotani ifodalaydi?', '20 ta', ['4 ta', '64 ta', '8 ta'], '20 xil aminokislota 4 xil nukleotid yordamida kodlanadi.'),
        bio('bio3_2_q5', 'Oqsil biosintezi qaysi organoidda amalga oshiriladi?', 'ribosomada', ['mitoxondriyada', 'yadrochada', 'vakuolada'], 'Translyatsiya ribosomada kechadi.'),
        bio('bio3_2_q6', 'Assimilatsiya nima?', 'oddiy moddalardan murakkab moddalar sintezi', ['murakkab moddalarning parchalanishi', 'suvning fotolizi', 'hujayra bo‘linishi'], 'Assimilatsiya — plastik almashinuv, biosintez.'),
        bio('bio3_2_q7', 'Energiyaning universal manbai nima?', 'ATF', ['DNK', 'glukoza', 'kraxmal'], 'ATF mitoxondriyada sintezlanadi va energiya beradi.'),
        bio('bio3_2_q8', 'Bir molekula glukozadagi potensial energiya qancha?', '2800 kJ', ['17,6 kJ', '600 kJ', '38 kJ'], '180 g glukozadagi bog‘lar energiyasi 2800 kJ ga teng.'),
        bio('bio3_2_q9', 'DNKda timin qaysi azot asosi bilan juftlashadi?', 'adenin', ['guanin', 'sitozin', 'uratsil'], 'Komplementarlik qoidasi: A—T, G—C.'),
        bio('bio3_2_q10', 'Transkripsiya deb nimaga aytiladi?', 'yadrodagi DNKdan RNK nusxasining sintezlanishi', ['RNKdan oqsil sintezlanishi', 'DNKning ikki barobar ko‘payishi', 'ATF sintezlanishi'], 'Transkripsiyada DNK matritsasidan axborot RNK sintezlanadi.'),
        bio('bio3_2_q11', '1 g lipid parchalanganda qancha energiya ajraladi?', '38,9 kJ', ['17,6 kJ', '2,8 kJ', '2800 kJ'], 'Lipidlar energiyasi uglevodlardan ikki barobar ko‘p — 38,9 kJ/g.'),
        bio('bio3_2_q12', 'Nuklein kislotalarning monomeri nima?', 'nukleotid', ['aminokislota', 'glukoza', 'glitserin'], 'DNK va RNK nukleotidlardan tuzilgan polimerlardir.')
      ]
    },
    {
      id: 'bio3-3',
      title: 'III bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio3_3_q1', 'Fotosintez qayerda kechadi?', 'xloroplastlarda', ['mitoxondriyada', 'ribosomada', 'yadroda'], 'Fotosintez xloroplastlarda, xlorofill ishtirokida kechadi.'),
        bio('bio3_3_q2', 'Fotosintezda atmosferaga chiqadigan kislorod manbai nima?', 'suv', ['karbonat angidrid', 'glukoza', 'ATF'], 'Suvning fotolizi natijasida molekular kislorod hosil bo‘ladi.'),
        bio('bio3_3_q3', 'Xemosintez qanday organizmlarda uchraydi?', 'xlorofillsiz bakteriyalarda', ['yashil o‘simliklarda', 'hayvonlarda', 'zamburug‘larda'], 'Xemosintez — xlorofill pigmenti bo‘lmagan ayrim bakteriyalarda.'),
        bio('bio3_3_q4', 'Energiya almashinuvi necha bosqichga bo‘linadi?', '3 ta', ['2 ta', '4 ta', '5 ta'], 'Tayyorgarlik, kislorodsiz (to‘liqsiz) va kislorodli bosqich.'),
        bio('bio3_3_q5', 'Achish jarayoni qaysi bosqichga kiradi?', 'kislorodsiz (to‘liqsiz) parchalanish', ['tayyorgarlik bosqichi', 'kislorodli bosqich', 'fotosintez'], 'Ikkinchi bosqich — to‘liqsiz yoki kislorodsiz parchalanish (achish).'),
        bio('bio3_3_q6', 'Fototroflar qanday energiya manbaidan foydalanadi?', 'quyosh energiyasidan', ['kimyoviy reaksiyalar energiyasidan', 'ATFdan', 'issiqlikdan'], 'Fototroflar — quyosh, xemotroflar — kimyoviy reaksiya energiyasi.'),
        bio('bio3_3_q7', 'Tolasimon oqsillarga misol keltiring.', 'jun, soch, mushak va ipak oqsillari', ['gemoglobin va fermentlar', 'kraxmal va glikogen', 'DNK va RNK'], 'Tolasimon oqsillar — jun, soch, mushak, ipak qurti ipagi.'),
        bio('bio3_3_q8', 'Fosfolipidlar qayerda muhim?', 'hujayra membranalari tarkibida', ['xromosoma tarkibida', 'hujayra shirasida', 'yadrochada'], 'Fosfolipidlar membranalar hosil bo‘lishida qatnashadi.'),
        bio('bio3_3_q9', 'Xlorofill qaysi organoidda joylashgan?', 'xloroplastda', ['mitoxondriyada', 'ribosomada', 'vakuolada'], 'Xlorofill xloroplast granalarida bo‘ladi.'),
        bio('bio3_3_q10', 'Energiya almashinuvining tayyorgarlik bosqichida nima bo‘ladi?', 'murakkab moddalar oddiy moddalarga parchalanadi', ['glyukoza to‘liq oksidlanadi', 'ATF sintezlanadi', 'oqsil sintezlanadi'], 'Tayyorgarlik bosqichida ozuqa moddalari oddiy moddalarga parchalanadi.'),
        bio('bio3_3_q11', 'Kislorodsiz (to‘liqsiz) parchalanishda glyukozadan nima hosil bo‘ladi?', 'sut kislotasi yoki spirt', ['karbonat angidrid va suv', 'aminokislotalar', 'nukleotidlar'], 'Achishda glyukoza sut kislotasi yoki spirtga parchalanadi.'),
        bio('bio3_3_q12', 'Oqsilning birlamchi tuzilishi nima?', 'aminokislotalarning ketma-ketligi', ['spiral shakli', 'globula shakli', 'bir necha oqsil birikmasi'], 'Birlamchi tuzilish — aminokislotalar tartibi.'),
        bio('bio3_3_q13', 'Denaturatsiya nima?', 'oqsilning tabiiy tuzilishini yo‘qotishi', ['oqsil sintezi', 'ferment faollashuvi', 'hujayra bo‘linishi'], 'Qizdirish yoki kislota ta’sirida oqsil tuzilishi buziladi.'),
        bio('bio3_3_q14', 'Fermentlar reaksiya tezligini qanday o‘zgartiradi?', 'bir necha marta tezlashtiradi', ['o‘zgartirmaydi', 'sekinlashtiradi', 'to‘xtatadi'], 'Fermentlar biologik katalizator, reaksiyani tezlashtiradi.'),
        bio('bio3_3_q15', 'ATF qanday bog‘lar hisobiga energiya beradi?', 'fosfat bog‘lari hisobiga', ['vodorod bog‘lari hisobiga', 'peptid bog‘lari hisobiga', 'ion bog‘lari hisobiga'], 'ATFda fosfat bog‘lar uzilganda energiya ajraladi.')
      ]
    }
  ]
};

export const bioUnit4 = {
  id: 'bio4',
  unitLabel: 'IV bo‘lim',
  emoji: '🧬',
  title: 'Ko‘payish va individual rivojlanish',
  titleUz: 'Mitoz, meyoz, urug‘lanish va ontogenez',
  desc: '35–42-§: hujayra sikli, mitoz, ko‘payish xillari, jinsiy hujayralar, meyoz, embrional va postembrional rivojlanish (Kitob 77–102-betlar)',
  color: 'yellow',
  bannerBg: 'bg-gradient-to-r from-[#ffc800] to-[#e6a800]',
  lessons: [
    {
      id: 'bio4-t',
      title: 'Tushuntirish: Mitoz, meyoz va rivojlanish',
      subtitle: 'Nazariya • avval o‘qing',
      kind: 'theory',
      xp: 10,
      questions: [],
      sections: [
        {
          heading: 'Hujayra sikli va mitoz',
          text: 'Hujayra sikli interfaza va bo‘linishdan iborat. Interfaza bosqichlari: G1 (oqsill va RNK sintezi), S (DNK reduplikatsiyasi), G2.',
          bullets: [
            'Mitoz bosqichlari: profaza → metafaza → anafaza → telofaza',
            'Metafazada xromosomalar ekvator tekisligida bir tekis joylashadi',
            'Anafazada xromatidlar qutblarga tomon harakatlanadi',
            'Mitoz natijasida 2 ta bir xil (diploid) hujayra hosil bo‘ladi'
          ]
        },
        {
          heading: 'Ko‘payish xillari',
          text: 'Jinssiz ko‘payishda bitta yoki bir nechta somatik hujayradan yangi organizm rivojlanadi, genotip bir xil bo‘ladi.',
          bullets: [
            'Bo‘linish: amyoba, evglena, infuzoriya',
            'Kurtaklanish: achitqi zamburug‘i, gidra',
            'Bo‘laklarga bo‘linish: oq planariya',
            'Vegetativ ko‘payish: qulupnay (ormaluvchi poya), kartoshka (tugunak), piyoz (piyozbosh)'
          ]
        },
        {
          heading: 'Jinsiy ko‘payish va meyoz',
          text: 'Meyoz — kamayish bo‘linishi: bitta diploid hujayradan 4 ta gaploid hujayra hosil bo‘ladi, ikkita bo‘linishdan iborat.',
          bullets: [
            'Meyozning I bo‘linishida gomologik xromosomalar juftlashadi (konyugatsiya)',
            'Krossingover — gomologik xromosomalar qismlarining almashinuvi',
            'Urug‘lanishda diploid to‘plam qayta tiklanadi, zigota hosil bo‘ladi',
            'Gulli o‘simliklarda qo‘sh urug‘lanish (S.G. Navashin kashf etgan)'
          ]
        },
        {
          heading: 'Ontogenez',
          text: 'Ontogenez — organizmning individual rivojlanishi. Embrional davr: maydalanish → blastula → gastrula → organogenez.',
          bullets: [
            'Murtak varaqlari: ektoderma, entoderma, mezoderma',
            'Postembrional rivojlanish: to‘g‘ri yoki noto‘g‘ri (metamorfoz)',
            'Metamorfoz — baqa, kapalak, assidiya',
            'Biogenetik qonun: ontogenez filogenezning qisqa takrori'
          ]
        }
      ]
    },
    {
      id: 'bio4-1',
      title: 'Mitoz va ko‘payish xillari',
      subtitle: '1-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio4_1_q1', 'Mitoz bosqichlari qaysi qatorda to‘g‘ri?', 'profaza → metafaza → anafaza → telofaza', ['anafaza → profaza → telofaza → metafaza', 'metafaza → telofaza → profaza → anafaza', 'telofaza → anafaza → metafaza → profaza'], 'Mitoz shu to‘rt bosqichda kechadi.'),
        bio('bio4_1_q2', 'DNK reduplikatsiyasi interfazaning qaysi bosqichida bo‘ladi?', 'S bosqichida', ['G1 bosqichida', 'G2 bosqichida', 'telofazada'], 'G1 — oqsil sintezi, S — DNK sintezi (reduplikatsiya).'),
        bio('bio4_1_q3', 'Mitoz natijasida nechta hujayra hosil bo‘ladi?', '2 ta bir xil hujayra', ['4 ta gaploid hujayra', '1 ta hujayra', '8 ta hujayra'], 'Mitoz — diploid to‘plamni saqlagan holda 2 ta hujayra beradi.'),
        bio('bio4_1_q4', 'Achitqi zamburug‘i qanday ko‘payadi?', 'kurtaklanib', ['bo‘linib', 'vegetativ', 'urug‘lanib'], 'Achitqi kurtaklanib ko‘payadi.'),
        bio('bio4_1_q5', 'Kartoshka qaysi organ bilan vegetativ ko‘payadi?', 'tugunak bilan', ['piyozbosh bilan', 'ildizpoya bilan', 'urug‘ bilan'], 'Kartoshka tugunaklari orqali ko‘payadi.'),
        bio('bio4_1_q6', 'Jinssiz ko‘payishda genotip qanday bo‘ladi?', 'bir xil (ona organizmga o‘xshash)', ['har doim har xil', 'gaploid', 'mutatsiyaga uchragan'], 'Jinssiz ko‘payishda avlod genotipi bir xil bo‘ladi.'),
        bio('bio4_1_q7', 'Amyoba qanday ko‘payadi?', 'teng ikkiga bo‘linish bilan', ['kurtaklanib', 'urug‘lanib', 'vegetativ'], 'Bir hujayrali sodda hayvonlar teng ikkiga bo‘linadi.'),
        bio('bio4_1_q8', 'Mitozning biologik ahamiyati nimada?', 'tanadagi hujayralar sonini tiklab, bir xil irsiyatni saqlaydi', ['gaploid hujayralar hosil qiladi', 'genlarni qayta taqsimlaydi', 'mutatsiya keltiradi'], 'Mitoz o‘sish, tiklanish va irsiyat doimiyligini ta’minlaydi.'),
        bio('bio4_1_q9', 'Interfazaning G2 bosqichida nima sodir bo‘ladi?', 'hujayra bo‘linishga tayyorlanadi', ['DNK ikki barobar ko‘payadi', 'xromosomalar qutblarga ketadi', 'yadro bo‘linadi'], 'G2 — bo‘linishga tayyorgarlik bosqichi.'),
        bio('bio4_1_q10', 'Gidra qanday ko‘payadi?', 'kurtaklanib', ['bo‘linib', 'urug‘lanib', 'vegetativ'], 'Gidra tanasida kurtak hosil bo‘lib, u yangi organizmga aylanadi.'),
        bio('bio4_1_q11', 'Qulupnay qaysi organ bilan vegetativ ko‘payadi?', 'ormaluvchi poya bilan', ['tugunak bilan', 'piyozbosh bilan', 'ildizpoya bilan'], 'Qulupnay ormaluvchi poyalar (vujalar) orqali ko‘payadi.'),
        bio('bio4_1_q12', 'Oq planariya qanday ko‘payadi?', 'bo‘laklarga bo‘linib', ['kurtaklanib', 'urug‘lanib', 'piyozbosh bilan'], 'Planariya tanasi bo‘laklarga bo‘linib, har bo‘lakdan yangi organizm chiqadi.')
      ]
    },
    {
      id: 'bio4-2',
      title: 'Meyoz, urug‘lanish va ontogenez',
      subtitle: '2-bosqich • Test',
      kind: 'lesson',
      forgiving: true,
      sessionSize: 12,
      xp: 20,
      questions: [
        bio('bio4_2_q1', 'Meyoz natijasida nechta hujayra hosil bo‘ladi?', '4 ta gaploid hujayra', ['2 ta diploid hujayra', '1 ta zigota', '8 ta diploid hujayra'], 'Meyoz — 2 bo‘linish, natijada 4 ta gaploid hujayra.'),
        bio('bio4_2_q2', 'Meyoz nechta bo‘linishdan iborat?', '2 ta', ['1 ta', '3 ta', '4 ta'], 'Meyoz I va meyoz II bo‘linishlaridan iborat.'),
        bio('bio4_2_q3', 'Odamning jinsiy hujayrasida nechta xromosoma bo‘ladi?', '23 ta', ['46 ta', '92 ta', '48 ta'], 'Diploid 46, gaploid gametada 23 ta.'),
        bio('bio4_2_q4', 'Urug‘lanish natijasida nima hosil bo‘ladi?', 'zigota', ['blastula', 'gastrula', 'gameta'], 'Spermatozoid va tuxum hujayra qo‘shilib zigota hosil qiladi.'),
        bio('bio4_2_q5', 'Murtak varaqlari qaysilar?', 'ektoderma, entoderma, mezoderma', ['blastula, gastrula, zigota', 'profaza, metafaza, anafaza', 'spermatozoid, tuxum, zigota'], 'Gastrulyatsiyada uchta murtak varaqasi hosil bo‘ladi.'),
        bio('bio4_2_q6', 'Baqada rivojlanish qanday kechadi?', 'noto‘g‘ri (metamorfoz bilan)', ['to‘g‘ri, o‘zgarishsiz', 'jinssiz', 'partenogenez bilan'], 'Baqa itbaliq bosqichidan metamorfoz orqali o‘tadi.'),
        bio('bio4_2_q7', 'Gulli o‘simliklardagi qo‘sh urug‘lanishni kim kashf etgan?', 'S.G. Navashin', ['G. Mendel', 'T. Morgan', 'N. Vavajlov'], 'Qo‘sh urug‘lanishni S.G. Navashin kashf etgan.'),
        bio('bio4_2_q8', 'Biogenetik qonunning mazmuni nima?', 'ontogenez filogenezning qisqa takroridir', ['ontogenez filogenezga bog‘liq emas', 'har bir organizm bir xil rivojlanadi', 'meyoz mitozni takrorlaydi'], 'Organizm rivojlanishida ajdodlar tarixi qisqa takrorlanadi.'),
        bio('bio4_2_q9', 'Meyoz I da gomologik xromosomalarning juftlashuvi nima deb ataladi?', 'konyugatsiya', ['krossingover', 'reduplikatsiya', 'transkripsiya'], 'Konyugatsiyada gomologik xromosomalar juftlashadi.'),
        bio('bio4_2_q10', 'Meyozda xromosoma to‘plami qanday o‘zgaradi?', 'diploiddan gaploidga kamayadi', ['gaploiddan diploidga ortadi', 'o‘zgarmaydi', 'ikki barobar ortadi'], 'Meyoz — kamayish bo‘linishi: 2n dan n hosil bo‘ladi.'),
        bio('bio4_2_q11', 'Urug‘lanishdan keyin zigotada birinchi jarayon nima boshlanadi?', 'maydalanish', ['gastrulyatsiya', 'organogenez', 'metamorfoz'], 'Zigota maydalanib blastula hosil qiladi.'),
        bio('bio4_2_q12', 'Gastrula bosqichida nechta murtak varaqasi hosil bo‘ladi?', '3 ta', ['1 ta', '2 ta', '4 ta'], 'Ektoderma, entoderma va mezoderma — uch murtak varaqasi.')
      ]
    },
    {
      id: 'bio4-3',
      title: 'IV bo‘lim sinovi',
      subtitle: 'Yakuniy sinov • 15 savol',
      kind: 'chest',
      forgiving: true,
      sessionSize: 15,
      xp: 35,
      questions: [
        bio('bio4_3_q1', 'Metafazada xromosomalar qanday joylashadi?', 'ekvator tekisligida bir tekis', ['qutblarda to‘planadi', 'yadrochada', 'sitoplazmada sochilgan'], 'Metafazada xromosomalar ekvatorda bir xil masofada turadi.'),
        bio('bio4_3_q2', 'Krossingover nima?', 'gomologik xromosomalar qismlarining almashinuvi', ['DNK reduplikatsiyasi', 'hujayra bo‘linishi', 'oqsil sintezi'], 'Konyugatsiyada xromosomalar qism almashadi — krossingover.'),
        bio('bio4_3_q3', 'Mezoz I anafazasida nima ajraladi?', 'gomologik xromosomalar', ['xromatidlar', 'yadrocha', 'sentriola'], 'Anafaza I da gomologik xromosomalar qutblarga ketadi, xromatidlar ajralmaydi.'),
        bio('bio4_3_q4', 'Tuxum hujayraning spermatozoiddan asosiy farqi nimada?', 'kattaligi va oziq moddaga boyligi', ['harakatchanligi', 'xivchinining borligi', 'xromosoma soni'], 'Tuxum hujayra katta va oziq moddaga boy, harakatsiz.'),
        bio('bio4_3_q5', 'Maydalanish natijasida qanday tuzilma hosil bo‘ladi?', 'blastula', ['gastrula', 'zigota', 'organizm'], 'Zigota maydalanib blastulani hosil qiladi.'),
        bio('bio4_3_q6', 'Metamorfozning biologik ahamiyati nimada?', 'lichinka va voyaga yetgan individ turli sharoitda yashab, raqobat kamayadi', ['rivojlanish tezlashadi', 'xromosoma soni ortadi', 'genotip o‘zgaradi'], 'Lichinka va kattalar har xil muhitda yashaydi — oziq uchun raqobat kamayadi.'),
        bio('bio4_3_q7', 'Hujayra siklining G1 bosqichida nima bo‘ladi?', 'oqsil va RNK tez sintezlanadi', ['DNK ikki barobar ko‘payadi', 'xromosomalar qutblarga ketadi', 'hujayra bo‘linadi'], 'G1 — DNK sinteziga tayyorgarlik, oqsil va RNK sintezi.'),
        bio('bio4_3_q8', 'Partogenez nima?', 'urug‘lanmasdan ko‘payish', ['ikkiga bo‘linish', 'kurtaklanish', 'vegetativ ko‘payish'], 'Eukariotlar ba’zan urug‘lanmasdan ham ko‘payadi — partenogenez.'),
        bio('bio4_3_q9', 'Hujayra siklidagi interfaza qaysi bosqichlarni o‘z ichiga oladi?', 'G1, S va G2', ['profaza, metafaza, anafaza', 'meyoz I va meyoz II', 'blastula va gastrula'], 'Interfaza uch bosqichdan iborat: G1, S, G2.'),
        bio('bio4_3_q10', 'Telofazada nima sodir bo‘ladi?', 'yadro po‘sti tiklanib, ikkita yadro hosil bo‘ladi', ['xromosomalar ekvatorga joylashadi', 'DNK ikki barobar ko‘payadi', 'hujayra kurtaklanadi'], 'Telofazada xromosomalar yechiladi, yadro po‘sti tiklanadi.'),
        bio('bio4_3_q11', 'Meyozning biologik ahamiyati nimada?', 'gaploid jinsiy hujayralar hosil qilib, irsiy xilma-xillik yaratadi', ['hujayralar sonini ikki barobar oshiradi', 'irsiyatni o‘zgartirmaydi', 'oqsil sintezini tezlashtiradi'], 'Meyoz xromosoma sonini saqlaydi va kombinativ xilma-xillik beradi.'),
        bio('bio4_3_q12', 'Spermatozoidda qanday jinsiy xromosoma bo‘ladi?', 'X yoki Y', ['faqat X', 'faqat Y', 'XX'], 'Spermatozoid X yoki Y olib keladi, tuxum hujayrada faqat X bor.'),
        bio('bio4_3_q13', 'Ontogenez nima?', 'organizmning individual rivojlanishi', ['turni tarixiy rivojlanishi', 'hujayra bo‘linishi', 'xromosoma o‘zgarishi'], 'Ontogenez — urug‘lanishdan to hayot oxirigacha rivojlanish.'),
        bio('bio4_3_q14', 'Embrional rivojlanish bosqichlarining to‘g‘ri ketma-ketligi qaysi?', 'maydalanish → blastula → gastrula → organogenez', ['blastula → maydalanish → organogenez → gastrula', 'gastrula → blastula → maydalanish → organogenez', 'organogenez → gastrula → blastula → maydalanish'], 'Embrional davr shu tartibda kechadi.'),
        bio('bio4_3_q15', 'Hujayra siklida S bosqichining vazifasi nima?', 'DNK reduplikatsiyasi', ['oqsil sintezi tugashi', 'yadro bo‘linishi', 'hujayra o‘sishining to‘xtashi'], 'S bosqichida DNK ikki barobar ko‘payadi.')
      ]
    }
  ]
};
