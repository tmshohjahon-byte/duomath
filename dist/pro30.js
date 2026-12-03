// ==========================================
// DuoMath Pro 30 Lazy-Loaded Data Bundle
// Generated automatically by build.py
// ==========================================
(function () {
  'use strict';

// --- src/types.js ---
// Exercise Types and UI Constants
const EXERCISE_TYPES = {
  SAT_MC: 'sat_mc',
  GLOSSARY_MATCH: 'glossary_match',
  FORMULA_BUILDER: 'formula_builder'
};

const COLORS = {
  GREEN: '#58cc02',
  GREEN_DARK: '#46a302',
  BLUE: '#1cb0f6',
  BLUE_DARK: '#1899d6',
  RED: '#ff4b4b',
  RED_DARK: '#ea2b2b',
  YELLOW: '#ffc800',
  YELLOW_DARK: '#e6a800',
  PURPLE: '#ce82ff',
  PURPLE_DARK: '#a559d9',
  GRAY: '#e5e5e5',
  GRAY_DARK: '#afafaf'
};


// --- src/data/questionHelpers.js ---

// Concise factory for SAT Multiple Choice questions (options auto-shuffled per session)
const mc = (id, question, math, correctText, distractors, explanation) => ({
  id,
  type: EXERCISE_TYPES.SAT_MC,
  question,
  math,
  options: [
    { id: 'opt_a', label: 'A', text: correctText, correct: true },
    { id: 'opt_b', label: 'B', text: distractors[0] },
    { id: 'opt_c', label: 'C', text: distractors[1] },
    { id: 'opt_d', label: 'D', text: distractors[2] },
  ],
  explanation,
});

// Concise factory for Formula Builder / Fill-in-the-blank exercises
const fb = (
  id,
  question,
  formulaPrefix,
  formulaSlotCorrect,
  formulaSuffix,
  tokens,
  explanation
) => ({
  id,
  type: EXERCISE_TYPES.FORMULA_BUILDER,
  question,
  formulaPrefix,
  formulaSlotCorrect,
  formulaSuffix,
  tokens,
  explanation,
});

// Concise factory for Glossary Matching exercises
const gl = (id, question, pairs, explanation) => ({
  id,
  type: EXERCISE_TYPES.GLOSSARY_MATCH,
  question,
  pairs,
  explanation,
});


// --- src/data/pro30.js ---

// 30 ta Qiyin Pro Savol:
// - 10 ta Qiyin Foizlar & Kasrlar (9 AB Pro uslubi)
// - 10 ta To‘g‘ri Burchakli Uchburchak, Pifagor & Maxsus Uchburchaklar (30-60-90, 45-45-90)
// - 10 ta Part 1 & Part 2 Kitobdagi Eng Qiyin Algebraik Kasrlar & Formulalar

const proPart1Questions = [
  mc(
    "pro_q1",
    "Kasr va o‘nlik qism aralashmasi: Ifodaning qiymatini eng sodda oddiy kasr shaklida toping:",
    "\\frac{11}{25} \\cdot 40\\% + 0.35 \\cdot \\frac{2}{7}",
    "\\frac{69}{250}",
    ["\\frac{27}{100}", "\\frac{71}{250}", "\\frac{33}{125}"],
    "40% = 2/5 => 11/25 · 2/5 = 22/125. 0.35 = 7/20 => 7/20 · 2/7 = 1/10. Yig‘indi: 44/250 + 25/250 = 69/250."
  ),
  mc(
    "pro_q2",
    "Aralash kasrning foizi: 2 3/8 sonining 16% ini eng sodda kasr ko‘rinishida toping:",
    "16\\% \\text{ of } 2\\frac{3}{8} = ?",
    "\\frac{19}{50}",
    ["\\frac{19}{25}", "\\frac{38}{125}", "\\frac{17}{50}"],
    "2 3/8 = 19/8; 16% = 16/100 = 4/25. Ko‘paytma: (19/8) · (4/25) = 19/50."
  ),
  mc(
    "pro_q3",
    "Ketma-ket foiz tuzog‘i: Mahsulot narxi avval 25% ga oshirilib, so‘ng yangi narx 20% ga tushirildi. Boshlang‘ich narxga nisbatan qanday o‘zgardi?",
    "100\\% \\xrightarrow{+25\\%} \\dots \\xrightarrow{-20\\%} ?",
    "\\text{O‘zgarmadi (}0\\%\\text{)}",
    ["5\\% \\text{ oshdi}", "5\\% \\text{ tushdi}", "4\\% \\text{ tushdi}"],
    "1.25 · 0.80 = 1.00 — ya’ni boshlang‘ich narxning aynan 100% iga teng bo‘lib qoldi."
  ),
  mc(
    "pro_q4",
    "Ikki bosqichli foiz: Kitob narxi avval 30% ga ko‘tarildi, keyin yangi narxdan 30% chegirma qilindi. Yakuniy narx asl narxdan necha foiz kam?",
    "P \\xrightarrow{+30\\%} \\dots \\xrightarrow{-30\\%} ?",
    "9\\%",
    ["0\\%", "6\\%", "12\\%"],
    "1.30 · 0.70 = 0.91 => 100% - 91% = 9% kam."
  ),
  mc(
    "pro_q5",
    "Ikki bosqichli teskari foiz: Kurtkaga avval 20% chegirma, so‘ng qolgan narxga yana 15% chegirma berilib, $102 ga sotildi. Kurtkaning asl narxini toping:",
    "x \\cdot 0.80 \\cdot 0.85 = 102 \\implies x = ?",
    "\\$150",
    ["\\$140", "\\$160", "\\$157"],
    "0.80 · 0.85 = 0.68. x = 102 / 0.68 = $150."
  ),
  mc(
    "pro_q6",
    "Kasrli teskari foiz: Bir son 37.5% ga kamaytirilganda 75 hosil bo‘ldi. O‘sha asl sonning 2/3 qismini toping:",
    "x - 37.5\\%\\,x = 75 \\implies \\frac{2}{3}x = ?",
    "80",
    ["120", "75", "90"],
    "37.5% = 3/8 => qolgan qism 5/8 x = 75 => x = 120. Uning 2/3 qismi: (2/3)·120 = 80."
  ),
  mc(
    "pro_q7",
    "Nisbiy foiz tuzog‘i: Agar A soni B sonidan 25% ga katta bo‘lsa, B soni A sonidan necha foizga kichik?",
    "A = 1.25B \\implies B = A - ?\\%\\,A",
    "20\\%",
    ["25\\%", "15\\%", "30\\%"],
    "B = 100, A = 125. Farq 25; A ga nisbatan: (25 / 125) · 100% = 20%."
  ),
  mc(
    "pro_q8",
    "Aralashma foizi: 200 g lik 15% li tuz eritmasiga 50 g toza tuz qo‘shildi. Yangi eritmadagi tuz foizini toping:",
    "\\frac{200 \\cdot 0.15 + 50}{200 + 50} \\cdot 100\\%",
    "32\\%",
    ["40\\%", "35\\%", "28\\%"],
    "Avval tuz: 200 · 0.15 = 30 g. Qo‘shilgach: 80 g tuz / 250 g eritma = 32/100 = 32%."
  ),
  mc(
    "pro_q9",
    "Kasr va foizli matnli masala: O‘quvchi kitobning avval 2/5 qismini, keyin qolganining 25% ini o‘qidi. O‘qilmagan 90 bet qoldi. Kitob jami necha bet?",
    "\\frac{3}{5}x \\cdot (1 - 0.25) = 90 \\implies x = ?",
    "200",
    ["180", "225", "240"],
    "Qolgan 3/5 qismning 75% i (ya’ni 3/4 · 3/5 = 9/20) 90 betga teng => x = 90 · 20 / 9 = 200."
  ),
  mc(
    "pro_q10",
    "Soliq va chegirma teskari masalasi: Tovar narxiga 12% soliq qo‘shilib, so‘ngra 25% chegirma berilgandan keyin narx $420 bo‘ldi. Asl narxni toping:",
    "x \\cdot 1.12 \\cdot 0.75 = 420 \\implies x = ?",
    "\\$500",
    ["\\$480", "\\$490", "\\$520"],
    "1.12 · (3/4) = 0.84. x = 420 / 0.84 = $500."
  )
];

const proPart2Questions = [
  mc(
    "pro_q11",
    "30°-60°-90° uchburchak: To‘g‘ri burchakli uchburchakda 60° li burchak qarshisidagi katet 12 sm. Gipotenuza uzunligini toping:",
    "\\angle A = 60^\\circ,\\; a = 12\\text{ sm} \\implies c = ?",
    "8\\sqrt{3}\\text{ sm}",
    ["24\\text{ sm}", "6\\sqrt{3}\\text{ sm}", "12\\sqrt{3}\\text{ sm}"],
    "60° qarshisidagi katet = k√3 = 12 => k = 12/√3 = 4√3. Gipotenuza = 2k = 8√3 sm."
  ),
  mc(
    "pro_q12",
    "Maxsus uchburchak yuzasi: Gipotenuzasi 16 sm va bir burchagi 30° bo‘lgan to‘g‘ri burchakli uchburchakning yuzini toping:",
    "c = 16,\\; \\angle = 30^\\circ \\implies S = ?",
    "32\\sqrt{3}\\text{ sm}^2",
    ["64\\sqrt{3}\\text{ sm}^2", "16\\sqrt{3}\\text{ sm}^2", "32\\text{ sm}^2"],
    "30° qarshisi = 8 sm, ikkinchi katet = 8√3 sm. Yuza = (8 · 8√3)/2 = 32√3 sm²."
  ),
  mc(
    "pro_q13",
    "45°-45°-90° uchburchak: Teng yonli to‘g‘ri burchakli uchburchakning gipotenuzasi 10 sm. Uning yuzini toping:",
    "c = 10\\text{ sm},\\; \\angle = 45^\\circ \\implies S = ?",
    "25\\text{ sm}^2",
    ["50\\text{ sm}^2", "25\\sqrt{2}\\text{ sm}^2", "20\\text{ sm}^2"],
    "Katet = 10/√2 = 5√2. Yuza = (5√2 · 5√2)/2 = 50/2 = 25 sm²."
  ),
  mc(
    "pro_q14",
    "Narvon sirpanishi (2 bosqichli Pifagor): 13 m li narvon devorga 12 m balandlikda suyalgan. Yuqori uchi 7 m pastga sirpansa, pastki uchi devordan necha metr qo‘shimcha siljiydi?",
    "13^2 - 12^2 = x_1^2 \\to 13^2 - 5^2 = x_2^2 \\implies x_2 - x_1 = ?",
    "7\\text{ m}",
    ["5\\text{ m}", "12\\text{ m}", "6\\text{ m}"],
    "Avval pastki masofa = √(169 - 144) = 5 m. Keyin balandlik 12 - 7 = 5 m => yangi masofa = √(169 - 25) = 12 m. Siljish = 12 - 5 = 7 m!"
  ),
  mc(
    "pro_q15",
    "Algebraik Pifagor: Katetlari x va (x + 7), gipotenuzasi (x + 8) bo‘lgan to‘g‘ri burchakli uchburchakning perimetrini toping:",
    "x^2 + (x + 7)^2 = (x + 8)^2 \\implies P = ?",
    "30",
    ["24", "36", "28"],
    "x^2 + x^2 + 14x + 49 = x^2 + 16x + 64 => x^2 - 2x - 15 = 0 => x = 5. Tomonlar: 5, 12, 13 => Perimetr = 30."
  ),
  mc(
    "pro_q16",
    "Gipotenuzaga tushirilgan balandlik: Katetlari 15 sm va 20 sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzaga tushirilgan balandligini toping:",
    "h = \\frac{a \\cdot b}{c} = ?",
    "12\\text{ sm}",
    ["10\\text{ sm}", "12.5\\text{ sm}", "14\\text{ sm}"],
    "Gipotenuza c = √(15² + 20²) = 25 sm. Balandlik h = (15 · 20)/25 = 12 sm."
  ),
  mc(
    "pro_q17",
    "Evklid teoremasi: To‘g‘ri burchakdan tushirilgan balandlik gipotenuzani 9 sm va 16 sm kesmalarga bo‘ladi. Kichik katetni toping:",
    "a = \\sqrt{p \\cdot c},\\; p = 9,\\; q = 16",
    "15\\text{ sm}",
    ["12\\text{ sm}", "20\\text{ sm}", "13\\text{ sm}"],
    "Gipotenuza c = 9 + 16 = 25 sm. Kichik katet a = √(9 · 25) = 15 sm."
  ),
  mc(
    "pro_q18",
    "Nisbatli burchaklar: To‘g‘ri burchakli uchburchakning o‘tkir burchaklari 2 : 3 nisbatda. Katta o‘tkir burchak kichigidan necha gradus katta?",
    "2k + 3k = 90^\\circ \\implies 3k - 2k = ?",
    "18^\\circ",
    ["36^\\circ", "54^\\circ", "20^\\circ"],
    "5k = 90° => k = 18°. Katta burchak 54°, kichigi 36°, farq 18°."
  ),
  mc(
    "pro_q19",
    "Zanjirsimon Pifagor: ∠C = 90° li △ABC da AC = 6, BC = 8. So‘ng ∠ABD = 90° bo‘lib BD = 24. AD kesma uzunligini toping:",
    "AD = \\sqrt{6^2 + 8^2 + 24^2} = ?",
    "26",
    ["25", "28", "30"],
    "AB = √(36 + 64) = 10. Keyin AD = √(10² + 24²) = √676 = 26."
  ),
  mc(
    "pro_q20",
    "Yuza orqali gipotenuza: Katetlari nisbati 3 : 4 va yuzasi 54 sm² bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasini toping:",
    "\\frac{1}{2}(3k)(4k) = 54 \\implies c = ?",
    "15\\text{ sm}",
    ["12\\text{ sm}", "20\\text{ sm}", "18\\text{ sm}"],
    "6k² = 54 => k² = 9 => k = 3. Katetlar 9 va 12 => gipotenuza 5k = 15 sm."
  )
];

const proPart3Questions = [
  mc(
    "pro_q21",
    "Kitob p. 73 / Algebraik kasrlar: Bo‘lish va qisqartirishni bajaring:",
    "\\frac{x^3 - 8}{x^2 - 4} : \\frac{x^2 + 2x + 4}{x^2 + 4x + 4}",
    "x + 2",
    ["x - 2", "\\frac{x + 2}{x - 2}", "x^2 + 2x + 4"],
    "\\frac{(x-2)(x^2+2x+4)}{(x-2)(x+2)} \\cdot \\frac{(x+2)^2}{x^2+2x+4} = x + 2."
  ),
  mc(
    "pro_q22",
    "Kitob p. 80–81 / Uchta kasrli amal: Ifodani soddalashtiring:",
    "\\frac{2}{x - 1} - \\frac{3}{x + 1} + \\frac{x + 5}{x^2 - 1}",
    "\\frac{10}{x^2 - 1}",
    ["\\frac{2x + 10}{x^2 - 1}", "\\frac{4}{x^2 - 1}", "\\frac{10}{x - 1}"],
    "\\frac{2(x+1) - 3(x-1) + x + 5}{x^2 - 1} = \\frac{2x + 2 - 3x + 3 + x + 5}{x^2 - 1} = \\frac{10}{x^2 - 1}."
  ),
  mc(
    "pro_q23",
    "Kitob p. 74 / Kasrli kub ayniyati: Qiymatini toping:",
    "x - \\frac{3}{x} = 4 \\implies x^3 - \\frac{27}{x^3} = ?",
    "100",
    ["64", "76", "28"],
    "x^3 - 27/x^3 = (x - 3/x)^3 + 3·x·(3/x)(x - 3/x) = 64 + 9·4 = 100."
  ),
  mc(
    "pro_q24",
    "Kitob p. 69 / Daraja va kvadratlar ayirmasi: ab ko‘paytmani toping:",
    "\\frac{3^{(a+b)^2}}{3^{(a-b)^2}} = 81^3 \\implies ab = ?",
    "3",
    ["4", "6", "12"],
    "3^{(a+b)^2 - (a-b)^2} = 3^{4ab}. 81^3 = (3^4)^3 = 3^{12} => 4ab = 12 => ab = 3."
  ),
  mc(
    "pro_q25",
    "Kitob p. 79 / Yuqori darajali kasr: Soddalashtiring:",
    "\\frac{x^6 - 1}{x^2 - 1} - x^4",
    "x^2 + 1",
    ["x^2 - 1", "1", "x^4 + 1"],
    "x^6 - 1 = (x^2 - 1)(x^4 + x^2 + 1) => bo‘linma x^4 + x^2 + 1; x^4 ni ayirsak x^2 + 1 qoladi."
  ),
  mc(
    "pro_q26",
    "Kitob p. 62 / 5-darajali tenglama: (2x + 7)² ni toping:",
    "x^5 + 5x^4 + 10x^3 + 10x^2 + 5x + 1 = -32 \\implies (2x + 7)^2 = ?",
    "1",
    ["9", "25", "-1"],
    "(x + 1)^5 = -32 = (-2)^5 => x + 1 = -2 => x = -3 => (2(-3) + 7)^2 = 1^2 = 1."
  ),
  mc(
    "pro_q27",
    "Kitob p. 68 / Kvadratlar ayirmasi kasri: Qiymatini hisoblang:",
    "\\frac{65^2 - 35^2}{55^2 - 45^2}",
    "3",
    ["2", "4", "1.5"],
    "Surat: (65-35)(65+35) = 30 · 100. Maxraj: (55-45)(55+45) = 10 · 100. Nisbat = 30/10 = 3."
  ),
  mc(
    "pro_q28",
    "Kitob p. 77 / Guruhlash kasri: Kasrni qisqartiring:",
    "\\frac{p^2 - x^2 + 6x - 9}{p + x - 3}",
    "p - x + 3",
    ["p + x + 3", "p - x - 3", "p + x - 3"],
    "p^2 - (x - 3)^2 = (p - x + 3)(p + x - 3). Maxraj bilan qisqarganda p - x + 3 qoladi."
  ),
  mc(
    "pro_q29",
    "Kitob p. 81 / Ishorali kvadrat kasr: Kasrni qisqartiring:",
    "\\frac{4a^2 - 12ab + 9b^2}{9b^2 - 4a^2}",
    "-\\frac{2a - 3b}{2a + 3b}",
    ["\\frac{2a - 3b}{2a + 3b}", "\\frac{2a + 3b}{2a - 3b}", "-1"],
    "Surat: (2a - 3b)^2. Maxraj: (3b - 2a)(3b + 2a) = -(2a - 3b)(2a + 3b). Qisqarsa -(2a-3b)/(2a+3b)."
  ),
  mc(
    "pro_q30",
    "Kitob p. 67 & 76 / Ikki formulali kasr: Soddalashtiring:",
    "\\frac{(a + b)^2 - (a - b)^2}{4ab} + \\frac{a^3 - b^3}{a - b} - (a^2 + b^2)",
    "ab + 1",
    ["ab", "ab - 1", "2ab + 1"],
    "4ab / 4ab = 1; (a^3 - b^3)/(a - b) = a^2 + ab + b^2 => 1 + a^2 + ab + b^2 - a^2 - b^2 = ab + 1."
  )
];

const allPro30Questions = [
  ...proPart1Questions,
  ...proPart2Questions,
  ...proPart3Questions
];

const pro30Units = [
  {
    id: 13,
    worldId: 3,
    title: "Haftalik 5 Soatlik Pro Imtihon (30 Test)",
    titleUz: "Foizlar, Maxsus Uchburchaklar & Kitob Kasrlari",
    desc: "Har hafta yakunida atigi 5 soat ochiladi! Sayt/tabdan chiqib ketilsa imtihondan darhol chiqarib yuboriladi (Anti-Cheat).",
    color: "yellow",
    bannerBg: "bg-gradient-to-r from-[#f59e0b] via-[#ea580c] to-[#dc2626]",
    lessons: [
      {
        id: "pro-30",
        title: "🔥 To‘liq 30 Savollik Pro Imtihon",
        subtitle: "Katta Marafon • 30/30",
        kind: "chest",
        alwaysUnlocked: true,
        weeklyGated: true,
        antiCheat: true,
        sessionSize: 30,
        xp: 120,
        questions: allPro30Questions
      },
      {
        id: "pro-1",
        title: "Qiyin Foizlar & Kasrli Masalalar",
        subtitle: "1-qism • 10 savol",
        kind: "sprint",
        alwaysUnlocked: true,
        weeklyGated: true,
        antiCheat: true,
        sessionSize: 10,
        xp: 35,
        questions: proPart1Questions
      },
      {
        id: "pro-2",
        title: "Pifagor & 30-60-90 Uchburchak Pro",
        subtitle: "2-qism • 10 savol",
        kind: "sprint",
        alwaysUnlocked: true,
        weeklyGated: true,
        antiCheat: true,
        sessionSize: 10,
        xp: 35,
        questions: proPart2Questions
      },
      {
        id: "pro-3",
        title: "Kitobdagi Eng Qiyin Algebra & Kasrlar",
        subtitle: "3-qism • 10 savol",
        kind: "lesson",
        alwaysUnlocked: true,
        weeklyGated: true,
        antiCheat: true,
        sessionSize: 10,
        xp: 35,
        questions: proPart3Questions
      }
    ]
  }
];


  if (typeof window !== 'undefined') {
    window.__DUOMATH_PRO30_UNITS__ = pro30Units;
  }
})();
