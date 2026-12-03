// ==========================================
// DuoMath World 2 Lazy-Loaded Data Bundle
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


// --- src/data/world2/unit8.js ---

const unit8Data = {
  id: 8,
  worldId: 2,
  title: "Unit 8: Cube of Sum & Difference (a ± b)³",
  titleUz: "Ikkihadning Kubi: (a ± b)³ va Yuqori Darajalar",
  desc: "Yig‘indi va ayirmaning kubi formulalari, kubik ko‘phadlarni yig‘ish, noma’lum hadlarni tiklash va SAT testlari (Kitob 59–62 betlar)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#a855f7] to-[#7e22ce]",
  lessons: [
    {
      id: "8-1",
      title: "Yig‘indi kubi: (a + b)³ asoslari",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u8_n1_q1", "Yig‘indining kubi formulasini to‘ldiring (p. 59):", "(a + b)^3 = a^3 + ", "3a^2b", " + 3ab^2 + b^3", ["3a^2b", "2a^2b", "3ab", "a^2b"], "(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3."),
        mc("u8_n1_q2", "Ko‘phad shaklida yozing (p. 59, Ex 1a):", "(x + y)^3", "x^3 + 3x^2y + 3xy^2 + y^3", ["x^3 + y^3", "x^3 + 3xy + y^3", "x^3 + x^2y + xy^2 + y^3"], "(x + y)^3 = x^3 + 3x^2y + 3xy^2 + y^3."),
        mc("u8_n1_q3", "Ko‘phad shaklida yozing (p. 59, Ex 1b):", "(a + 1)^3", "a^3 + 3a^2 + 3a + 1", ["a^3 + 1", "a^3 + 3a + 1", "a^3 + 2a^2 + 2a + 1"], "a^3 + 3·a^2·1 + 3·a·1^2 + 1^3 = a^3 + 3a^2 + 3a + 1."),
        mc("u8_n1_q4", "Yig‘indi kubini yoying (p. 59, Ex 1c):", "(x^2 + 5)^3", "x^6 + 15x^4 + 75x^2 + 125", ["x^6 + 15x^4 + 25x^2 + 125", "x^6 + 5x^4 + 25x^2 + 125", "x^5 + 15x^3 + 75x + 125"], "(x^2)^3 + 3(x^2)^2(5) + 3(x^2)(25) + 125 = x^6 + 15x^4 + 75x^2 + 125."),
        mc("u8_n1_q5", "Ko‘phadga aylantiring (p. 59, Ex 1d):", "(x^2 + y^2)^3", "x^6 + 3x^4y^2 + 3x^2y^4 + y^6", ["x^6 + y^6", "x^6 + 3x^2y^2 + y^6", "x^5 + 3x^4y^2 + 3x^2y^4 + y^5"], "(x^2)^3 + 3(x^2)^2(y^2) + 3(x^2)(y^2)^2 + (y^2)^3."),
        mc("u8_n1_q6", "Kubga oshiring (p. 59, Ex 1h):", "(4x^3 + 5y^2)^3", "64x^9 + 240x^6y^2 + 300x^3y^4 + 125y^6", ["64x^9 + 120x^6y^2 + 150x^3y^4 + 125y^6", "12x^9 + 240x^6y^2 + 300x^3y^4 + 15y^6", "64x^6 + 240x^5y^2 + 300x^3y^4 + 125y^5"], "(4x^3)^3 = 64x^9, 3·16x^6·5y^2 = 240x^6y^2, 3·4x^3·25y^4 = 300x^3y^4, (5y^2)^3 = 125y^6."),
        mc("u8_n1_q7", "O‘nlik kasrli kubni yoying (p. 59, Ex 1k):", "(0.2a + 0.5b)^3", "0.008a^3 + 0.06a^2b + 0.15ab^2 + 0.125b^3", ["0.08a^3 + 0.06a^2b + 0.15ab^2 + 0.25b^3", "0.008a^3 + 0.03a^2b + 0.15ab^2 + 0.125b^3", "0.008a^3 + 0.125b^3"], "0.2^3 = 0.008; 3(0.04)(0.5) = 0.06; 3(0.2)(0.25) = 0.15; 0.5^3 = 0.125."),
        mc("u8_n1_q8", "Darajali ifoda kubi (p. 59, Ex 1o):", "(a^m + 2)^3", "a^{3m} + 6a^{2m} + 12a^m + 8", ["a^{m+3} + 6a^{2m} + 12a^m + 8", "a^{3m} + 6a^m + 12a^{2m} + 8", "a^{3m} + 8"], "(a^m)^3 = a^{3m}, 3·a^{2m}·2 = 6a^{2m}, 3·a^m·4 = 12a^m, 2^3 = 8."),
        mc("u8_n1_q9", "Darajali ifoda kubi (p. 59, Ex 1r):", "(x^n + 2)^3", "x^{3n} + 6x^{2n} + 12x^n + 8", ["x^{3n} + 8", "x^{n+3} + 6x^{n+2} + 12x^n + 8", "x^{3n} + 3x^{2n} + 6x^n + 8"], "x^{3n} + 3·2·x^{2n} + 3·4·x^n + 8 = x^{3n} + 6x^{2n} + 12x^n + 8."),
        fb("u8_n1_q10", "Misoldagi ikkinchi hadni toping (p. 59):", "(2x + 3)^3 = 8x^3 + ", "36x^2", " + 54x + 27", ["36x^2", "18x^2", "12x^2", "24x^2"], "3·(2x)^2·3 = 3·4x^2·3 = 36x^2.")
      ]
    },
    {
      id: "8-2",
      title: "Ayirma kubi: (a - b)³ & Kasrlar",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u8_n2_q1", "Ayirmaning kubida ishoralar tartibini to‘ldiring (p. 59):", "(a - b)^3 = a^3 - 3a^2b + 3ab^2 ", "-", " b^3", ["-", "+", "\\times", "\\div"], "(a - b)^3 da ishoralar +, -, +, - ketma-ketligida keladi."),
        mc("u8_n2_q2", "Standart shaklda yozing (p. 59, Ex 2a):", "(2z - 3)^3", "8z^3 - 36z^2 + 54z - 27", ["8z^3 - 36z^2 - 54z - 27", "8z^3 - 12z^2 + 18z - 27", "8z^3 - 27"], "8z^3 - 3(4z^2)(3) + 3(2z)(9) - 27 = 8z^3 - 36z^2 + 54z - 27."),
        mc("u8_n2_q3", "Standart shaklda yozing (p. 59, Ex 2g):", "(2m^2 - 3n^2)^3", "8m^6 - 36m^4n^2 + 54m^2n^4 - 27n^6", ["8m^6 - 18m^4n^2 + 27m^2n^4 - 27n^6", "8m^5 - 36m^4n^2 + 54m^2n^4 - 27n^5", "8m^6 - 27n^6"], "8m^6 - 3(4m^4)(3n^2) + 3(2m^2)(9n^4) - 27n^6."),
        mc("u8_n2_q4", "Kasrli ikkihad kubi (p. 59, Ex 2c):", "\\left(\\frac{2}{3}a - \\frac{1}{3}b\\right)^3", "\\frac{8}{27}a^3 - \\frac{4}{9}a^2b + \\frac{2}{9}ab^2 - \\frac{1}{27}b^3", ["\\frac{8}{27}a^3 - \\frac{4}{27}a^2b + \\frac{2}{27}ab^2 - \\frac{1}{27}b^3", "\\frac{4}{9}a^3 - \\frac{4}{9}a^2b + \\frac{2}{9}ab^2 - \\frac{1}{9}b^3", "\\frac{8}{27}a^3 - \\frac{1}{27}b^3"], "3·(4/9)·(1/3) = 4/9; 3·(2/3)·(1/9) = 2/9."),
        mc("u8_n2_q5", "Kubni yoying (p. 60, Ex 2l):", "(x^2 - y^2)^3", "x^6 - 3x^4y^2 + 3x^2y^4 - y^6", ["x^6 + 3x^4y^2 + 3x^2y^4 - y^6", "x^6 - 3x^2y^2 + 3x^2y^2 - y^6", "x^6 - y^6"], "Ishoralar almashadi: +, -, +, -."),
        mc("u8_n2_q6", "O‘nlik kasrli kub (p. 60, Ex 2m):", "(0.2m - 0.1n)^3", "0.008m^3 - 0.012m^2n + 0.006mn^2 - 0.001n^3", ["0.008m^3 - 0.012m^2n + 0.006mn^2 + 0.001n^3", "0.08m^3 - 0.12m^2n + 0.06mn^2 - 0.01n^3", "0.008m^3 - 0.001n^3"], "3(0.04)(0.1)=0.012, 3(0.2)(0.01)=0.006, 0.1^3=0.001."),
        mc("u8_n2_q7", "Standart shaklda yozing (p. 60, Ex 2n):", "(3a^2 - 6a)^3", "27a^6 - 162a^5 + 324a^4 - 216a^3", ["27a^6 - 54a^5 + 108a^4 - 216a^3", "27a^6 - 162a^4 + 324a^3 - 216a^3", "27a^6 - 216a^3"], "27a^6 - 3(9a^4)(6a) + 3(3a^2)(36a^2) - 216a^3 = 27a^6 - 162a^5 + 324a^4 - 216a^3."),
        mc("u8_n2_q8", "Standart shaklda yozing (p. 60, Ex 2p):", "(0.3x^3 - 0.2y)^3", "0.027x^9 - 0.054x^6y + 0.036x^3y^2 - 0.008y^3", ["0.027x^9 - 0.018x^6y + 0.012x^3y^2 - 0.008y^3", "0.27x^9 - 0.054x^6y + 0.036x^3y^2 - 0.08y^3", "0.027x^6 - 0.054x^5y + 0.036x^3y^2 - 0.008y^2"], "0.3^3=0.027; 3(0.09)(0.2)=0.054; 3(0.3)(0.04)=0.036; 0.2^3=0.008."),
        mc("u8_n2_q9", "Kubga oshiring (p. 60, Ex 2i):", "\\left(\\frac{2}{3}x - 3y\\right)^3", "\\frac{8}{27}x^3 - 4x^2y + 18xy^2 - 27y^3", ["\\frac{8}{27}x^3 - 2x^2y + 6xy^2 - 27y^3", "\\frac{8}{27}x^3 - 4x^2y - 18xy^2 - 27y^3", "\\frac{8}{9}x^3 - 4x^2y + 18xy^2 - 27y^3"], "3·(4/9)·3 = 4; 3·(2/3)·9 = 18."),
        fb("u8_n2_q10", "Uchinchi hadning koeffitsiyentini yozing (p. 59):", "(2x - 3)^3 = 8x^3 - 36x^2 + ", "54x", " - 27", ["54x", "-54x", "18x", "27x"], "3·(2x)·(-3)^2 = +54x.")
      ]
    },
    {
      id: "8-3",
      title: "Ko‘phadni (a ± b)³ ga yig‘ish & Hajm",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u8_n3_q1", "Ko‘phad kubi ko‘rinishida yozing (p. 60, Ex 3a):", "m^3 + n^3 + 3m^2n + 3mn^2", "(m + n)^3", ["(m - n)^3", "(m + n)^2(m - n)", "m^3 + n^3"], "Hadlar tartibi o‘zgargan: m^3 + 3m^2n + 3mn^2 + n^3 = (m + n)^3."),
        mc("u8_n3_q2", "Ikkihad kubi shakliga keltiring (p. 60, Ex 3b):", "x^3 + 6x^2y^4 + 12xy^8 + 8y^{12}", "(x + 2y^4)^3", ["(x + 2y^3)^3", "(x + 4y^4)^3", "(x - 2y^4)^3"], "8y^{12} = (2y^4)^3 va 3·x^2·(2y^4) = 6x^2y^4."),
        mc("u8_n3_q3", "Kubga yig‘ing (p. 60, Ex 3c):", "1000 + 300a + 30a^2 + a^3", "(10 + a)^3", ["(100 + a)^3", "(10 - a)^3", "(10 + 3a)^3"], "10^3 + 3·10^2·a + 3·10·a^2 + a^3 = (10 + a)^3."),
        mc("u8_n3_q4", "Kubga yig‘ing (p. 60, Ex 3d):", "x^6 + 15x^4 + 75x^2 + 125", "(x^2 + 5)^3", ["(x^2 + 25)^3", "(x + 5)^3", "(x^3 + 5)^3"], "(x^2)^3 + 3(x^2)^2(5) + 3(x^2)(25) + 5^3 = (x^2 + 5)^3."),
        mc("u8_n3_q5", "Kubga yig‘ing (p. 60, Ex 3f):", "-b^3 - 12b^2 - 48b - 64", "-(b + 4)^3", ["(b - 4)^3", "-(b - 4)^3", "(4 - b)^3"], "-1 ni chiqarsak: -(b^3 + 12b^2 + 48b + 64) = -(b + 4)^3."),
        mc("u8_n3_q6", "Ayirma kubiga yig‘ing (p. 60, Ex 4a):", "p^3 - 3p^2q + 3pq^2 - q^3", "(p - q)^3", ["(p + q)^3", "(q - p)^3", "(p - 3q)^3"], "Klassik ayirma kubi: (p - q)^3."),
        mc("u8_n3_q7", "Ayirma kubiga yig‘ing (p. 60, Ex 4c):", "x^3 - 6x^2y^4 + 12xy^8 - 8y^{12}", "(x - 2y^4)^3", ["(x + 2y^4)^3", "(x - 4y^4)^3", "(x - 2y^3)^3"], "x^3 - 3(x^2)(2y^4) + 3x(2y^4)^2 - (2y^4)^3 = (x - 2y^4)^3."),
        mc("u8_n3_q8", "Kubga yig‘ing (p. 60, Ex 4d):", "8a^3 - 36a^2b + 54ab^2 - 27b^3", "(2a - 3b)^3", ["(2a + 3b)^3", "(4a - 3b)^3", "(2a - 9b)^3"], "(2a)^3 - 3(4a^2)(3b) + 3(2a)(9b^2) - (3b)^3 = (2a - 3b)^3."),
        mc("u8_n3_q9", "Kubga yig‘ing (p. 60, Ex 4f):", "125x^3 - 300x^2y + 240xy^2 - 64y^3", "(5x - 4y)^3", ["(5x + 4y)^3", "(25x - 16y)^3", "(5x - 8y)^3"], "125x^3 = (5x)^3, 64y^3 = (4y)^3 => (5x - 4y)^3."),
        mc("u8_n3_q10", "Geometrik masala (p. 60, Ex 5): Qirrasi (a + b) bo‘lgan katta kubdan qirrasi b bo‘lgan kichik kub kesib olindi. Qolgan hajmni toping:", "(a + b)^3 - b^3", "a^3 + 3a^2b + 3ab^2", ["a^3", "a^3 - b^3", "a^3 + 3a^2b + 3ab^2 + 2b^3"], "(a^3 + 3a^2b + 3ab^2 + b^3) - b^3 = a^3 + 3a^2b + 3ab^2.")
      ]
    },
    {
      id: "8-4",
      title: "Noma’lum (?) hadlar & Kub shaklida yozish",
      subtitle: "4-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        fb("u8_n4_q1", "'?' o‘rniga mos hadni qo‘ying (p. 60, Ex 6a):", "(3c - ", "2y", ")^3 = 27c^3 - 54c^2y + 36cy^2 - 8y^3", ["2y", "4y", "8y", "3y"], "8y^3 = (2y)^3 bo‘lgani uchun ikkinchi had 2y."),
        fb("u8_n4_q2", "Ayniyat to‘g‘ri bo‘lishi uchun bo‘sh hadni toping (p. 60, Ex 6c):", "(", "10x", " - 3b)^3 = 1000x^3 - 900x^2b + 270xb^2 - 27b^3", ["10x", "100x", "5x", "20x"], "1000x^3 = (10x)^3."),
        fb("u8_n4_q3", "'?' o‘rnini to‘ldiring (p. 60, Ex 7a):", "(", "z^2", " + 2x)^3 = z^6 + 6z^4x + 12z^2x^2 + 8x^3", ["z^2", "z^3", "z", "2z^2"], "(z^2)^3 = z^6."),
        fb("u8_n4_q4", "Bo‘sh hadni toping (p. 60, Ex 7b):", "(4x^5 + ", "5x^2", ")^3 = \\dots + 125x^6", ["5x^2", "25x^2", "5x^3", "5x"], "(5x^2)^3 = 125x^6."),
        fb("u8_n4_q5", "Bo‘sh hadni toping (p. 60, Ex 7):", "(", "2a^2", " + 4a)^3 = 8a^6 + 48a^5 + 96a^4 + 64a^3", ["2a^2", "4a^2", "a^2", "3a^2"], "(2a^2)^3 = 8a^6 va 3·(2a^2)^2·(4a) = 48a^5."),
        fb("u8_n4_q6", "'?' o‘rnini to‘ldiring (p. 60, Ex 7f):", "(", "4b", " + 5c)^3 = 64b^3 + 240b^2c + 300bc^2 + 125c^3", ["4b", "8b", "16b", "2b"], "64b^3 = (4b)^3."),
        mc("u8_n4_q7", "Yagona kub shaklida yozing (p. 61, Ex 8b):", "8c^3(a + b)^3", "(2ac + 2bc)^3", ["(8ac + 8bc)^3", "(2c + a + b)^3", "(4c(a + b))^3"], "(2c)^3(a + b)^3 = (2c(a + b))^3 = (2ac + 2bc)^3."),
        mc("u8_n4_q8", "Yagona kub shaklida yozing (p. 61, Ex 8h):", "216a^6b^6(a^2 + b^3)^3", "(6a^4b^2 + 6a^2b^5)^3", ["(36a^2b^2(a^2 + b^3))^3", "(6a^3b^3(a^2 + b^3))^3", "(6a^4b^3 + 6a^2b^5)^3"], "216a^6b^6 = (6a^2b^2)^3 => 6a^2b^2(a^2 + b^3) = 6a^4b^2 + 6a^2b^5."),
        mc("u8_n4_q9", "Ko‘paytmani kub shaklida yozing (p. 61, Ex 8k):", "(a + x)^3(a - x)^3", "(a^2 - x^2)^3", ["(a^2 + x^2)^3", "(a - x)^6", "(a^3 - x^3)^2"], "((a + x)(a - x))^3 = (a^2 - x^2)^3."),
        mc("u8_n4_q10", "Ko‘paytmani kub shaklida yozing (p. 61, Ex 8l):", "(2a + 1)^3(2a - 1)^3", "(4a^2 - 1)^3", ["(4a^2 + 1)^3", "(2a^2 - 1)^3", "(4a - 1)^3"], "((2a + 1)(2a - 1))^3 = (4a^2 - 1)^3.")
      ]
    },
    {
      id: "8-5",
      title: "Kubik Lug‘at & SAT Practice I (1–14)",
      subtitle: "5-bosqich • Lug‘at & SAT",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u8_n5_q1", "Kubik ifodalar lug‘atini juftlang (p. 61):", [
          { en: "binomial cube", uz: "ikkihad kubi" },
          { en: "cube expansion", uz: "kubni yoyish" },
          { en: "cube of sum", uz: "yig‘indining kubi" },
          { en: "cube of difference", uz: "ayirmaning kubi" }
        ], "Binomial cube — ikkihad kubi, cube expansion — kubni yoyish."),
        gl("u8_n5_q2", "Atamalarni juftlang (p. 61):", [
          { en: "sign pattern", uz: "ishoralar ketma-ketligi" },
          { en: "alternating signs", uz: "almashib keluvchi ishoralar" },
          { en: "cubic identity", uz: "kubik ayniyat" },
          { en: "middle terms", uz: "o‘rta hadlar" }
        ], "Alternating signs — (a-b)^3 dagi +, -, +, - almashinuvi."),
        mc("u8_n5_q3", "SAT Practice (p. 61, ex 4): Ifodani soddalashtiring:", "\\frac{x^3 + 3x^2 + 3x + 1}{x^2 + 2x + 1}", "x + 1", ["x", "x + 2", "x^2 + 1"], "\\frac{(x + 1)^3}{(x + 1)^2} = x + 1."),
        mc("u8_n5_q4", "SAT Practice (p. 61, ex 5): Kasrni qisqartiring:", "\\frac{x^3 - 9x^2y + 27xy^2 - 27y^3}{(x - 3y)^2}", "x - 3y", ["x + 3y", "x - 9y", "3x - y"], "\\frac{(x - 3y)^3}{(x - 3y)^2} = x - 3y."),
        mc("u8_n5_q5", "SAT Practice (p. 61, ex 6): Kasrni soddalashtiring:", "\\frac{x^3 + 9x^2 + 27x + 27}{x^2 + 6x + 9}", "x + 3", ["x + 1", "x + 2", "x + 4"], "\\frac{(x + 3)^3}{(x + 3)^2} = x + 3."),
        mc("u8_n5_q6", "SAT Practice (p. 61, ex 8): Agar b = 1 bo‘lsa, a ning qiymatini toping:", "8a^3 + 12a^2b + 6ab^2 + b^3 = 64", "\\frac{3}{2}", ["1", "2", "3"], "(2a + b)^3 = 64 => 2a + 1 = 4 => a = 3/2."),
        mc("u8_n5_q7", "SAT Practice (p. 62, ex 9): Sistema berilgan, a + b ni toping:", "\\begin{cases} a^3 + 3ab^2 = 8 \\\\ b^3 + 3a^2b = 19 \\end{cases}", "3", ["1", "2", "4"], "Tenglamalarni qo‘shsak: (a + b)^3 = 8 + 19 = 27 => a + b = 3."),
        mc("u8_n5_q8", "SAT Practice (p. 62, ex 10): Agar x > y bo‘lsa, x - y ni toping:", "x^4 - 4x^3y + 6x^2y^2 - 4xy^3 + y^4 = 16", "2", ["1", "3", "4"], "(x - y)^4 = 16 va x > y => x - y = 2."),
        mc("u8_n5_q9", "SAT Practice (p. 62, ex 11): x ning qiymatini toping:", "x^5 - 5x^4 + 10x^3 - 10x^2 + 5x - 1 = 32", "3", ["2", "4", "5"], "(x - 1)^5 = 32 = 2^5 => x - 1 = 2 => x = 3."),
        mc("u8_n5_q10", "SAT Practice (p. 62, ex 12): (x + 2)^3 qiymatini toping:", "3x + 1 = -8 \\implies (x + 2)^3 = ?", "-1", ["1", "8", "125"], "3x = -9 => x = -3 => (-3 + 2)^3 = (-1)^3 = -1.")
      ]
    },
    {
      id: "8-6",
      title: "SAT Practice II (15–26) & Unit 8 Sinov",
      subtitle: "6-bosqich • Katta Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u8_n6_q1", "SAT Practice (p. 62, ex 14): a - b ni toping:", "a^3 - 3a^2b + 3ab^2 - b^3 = 27", "3", ["1", "2", "4"], "(a - b)^3 = 27 => a - b = 3."),
        mc("u8_n6_q2", "SAT Practice (p. 62, ex 15): x ni toping:", "x^3 - 9x^2 + 27x - 27 = 64", "7", ["3", "5", "6"], "(x - 3)^3 = 64 => x - 3 = 4 => x = 7."),
        mc("u8_n6_q3", "SAT Practice (p. 62, ex 16): x ni toping:", "27x^3 + 27x^2 + 9x + 1 = 64", "1", ["2", "3", "4"], "(3x + 1)^3 = 64 => 3x + 1 = 4 => x = 1."),
        mc("u8_n6_q4", "SAT Practice (p. 62, ex 17): Kasr qiymatini toping:", "\\frac{x^3 + 6x^2 + 12x + 8}{x^2 + 4x + 4}", "x + 2", ["x + 1", "x + 3", "x + 4"], "\\frac{(x + 2)^3}{(x + 2)^2} = x + 2."),
        mc("u8_n6_q5", "SAT Practice (p. 62, ex 18): Kasrni soddalashtiring:", "\\frac{x^3 - 6x^2y + 12xy^2 - 8y^3}{(x - 2y)^2}", "x - 2y", ["x + 2y", "x - 4y", "2x - y"], "\\frac{(x - 2y)^3}{(x - 2y)^2} = x - 2y."),
        mc("u8_n6_q6", "SAT Practice (p. 62, ex 19): Soddalashtiring:", "\\frac{x^3 + 12x^2 + 48x + 64}{x^2 + 8x + 16}", "x + 4", ["x + 2", "x + 3", "x + 5"], "\\frac{(x + 4)^3}{(x + 4)^2} = x + 4."),
        mc("u8_n6_q7", "SAT Practice (p. 62, ex 22): Sistemadan a + b ni toping:", "\\begin{cases} a^3 + 3ab^2 = 27 \\\\ b^3 + 3a^2b = 37 \\end{cases}", "4", ["2", "3", "5"], "(a + b)^3 = 27 + 37 = 64 => a + b = 4."),
        mc("u8_n6_q8", "SAT Practice (p. 62, ex 23): x > y bo‘lsa, x - y ni toping:", "x^4 - 4x^3y + 6x^2y^2 - 4xy^3 + y^4 = 81", "3", ["2", "4", "5"], "(x - y)^4 = 81 => x - y = 3."),
        mc("u8_n6_q9", "SAT Practice (p. 62, ex 24): x ni toping:", "x^5 - 5x^4 + 10x^3 - 10x^2 + 5x - 1 = 243", "4", ["2", "3", "5"], "(x - 1)^5 = 243 = 3^5 => x - 1 = 3 => x = 4."),
        mc("u8_n6_q10", "SAT Practice (p. 62, ex 26): Kubning qiymatini toping:", "a + b = -3 \\implies (a + b)^3 = ?", "-27", ["9", "-9", "27"], "(-3)^3 = -27.")
      ]
    }
  ]
};


// --- src/data/world2/unit9.js ---

const unit9Data = {
  id: 9,
  worldId: 2,
  title: "Unit 9: Difference of Squares a² - b²",
  titleUz: "Kvadratlar Ayirmasi & Qo‘shma Ikkihadlar",
  desc: "Kvadratlar ayirmasi a² - b², yuzalar geometriyasi, ketma-ket yoyish, og‘zaki hisob va barcha 35 ta SAT testlari (Kitob 63–70 betlar)",
  color: "blue",
  bannerBg: "bg-gradient-to-r from-[#1cb0f6] to-[#0284c7]",
  lessons: [
    {
      id: "9-1",
      title: "Qo‘shma ikkihadlarni ko‘paytirish",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u9_n1_q1", "Kvadratlar ayirmasi formulasini to‘ldiring (p. 63):", "(a - b)(a + b) = a^2 - ", "b^2", "", ["b^2", "2ab", "b", "-b^2"], "Qo‘shma ikkihadlar ko‘paytmasi kvadratlar ayirmasiga teng."),
        mc("u9_n1_q2", "Ko‘paytmani ko‘phad shaklida yozing (p. 63, Ex 1c):", "(b - a)(b + a)", "b^2 - a^2", ["a^2 - b^2", "b^2 + a^2", "b^2 - 2ab + a^2"], "Ayirma qavs tartibiga qaraladi: b^2 - a^2."),
        mc("u9_n1_q3", "Ko‘phadga aylantiring (p. 63, Ex 1i):", "(n - 3m)(3m + n)", "n^2 - 9m^2", ["9m^2 - n^2", "n^2 - 3m^2", "n^2 + 9m^2"], "(n - 3m)(n + 3m) = n^2 - 9m^2."),
        mc("u9_n1_q4", "Ko‘phadga aylantiring (p. 63, Ex 1k):", "(8c + 9d)(9d - 8c)", "81d^2 - 64c^2", ["64c^2 - 81d^2", "81d^2 + 64c^2", "9d^2 - 8c^2"], "(9d + 8c)(9d - 8c) = 81d^2 - 64c^2."),
        mc("u9_n1_q5", "Ko‘paytmani hisoblang (p. 63, Ex 2e):", "(8b + 5a)(5a - 8b)", "25a^2 - 64b^2", ["64b^2 - 25a^2", "25a^2 + 64b^2", "5a^2 - 8b^2"], "(5a + 8b)(5a - 8b) = 25a^2 - 64b^2."),
        mc("u9_n1_q6", "Ko‘phad shaklida yozing (p. 64, Ex 3b):", "(4 + y^2)(y^2 - 4)", "y^4 - 16", ["16 - y^4", "y^4 + 16", "y^2 - 16"], "(y^2 + 4)(y^2 - 4) = y^4 - 16."),
        mc("u9_n1_q7", "O‘nlik koeffitsiyentli ko‘paytma (p. 64, Ex 3e):", "(10p^2 - 0.3q^2)(10p^2 + 0.3q^2)", "100p^4 - 0.09q^4", ["100p^4 - 0.9q^4", "100p^2 - 0.09q^2", "10p^4 - 0.09q^4"], "(10p^2)^2 = 100p^4, (0.3q^2)^2 = 0.09q^4."),
        mc("u9_n1_q8", "Darajali ko‘paytma (p. 64, Ex 3f):", "(a^3 - b^3)(a^3 + b^3)", "a^6 - b^6", ["a^9 - b^9", "a^6 + b^6", "a^6 - 2a^3b^3 + b^6"], "(a^3)^2 - (b^3)^2 = a^6 - b^6."),
        mc("u9_n1_q9", "Ko‘phad shaklida yozing (p. 64, Ex 4b):", "(5a - b^3)(b^3 + 5a)", "25a^2 - b^6", ["b^6 - 25a^2", "25a^2 - b^9", "25a^2 + b^6"], "(5a - b^3)(5a + b^3) = 25a^2 - b^6."),
        mc("u9_n1_q10", "Ko‘phad shaklida yozing (p. 64, Ex 4e):", "(1.2c^2 - 7a^2)(1.2c^2 + 7a^2)", "1.44c^4 - 49a^4", ["14.4c^4 - 49a^4", "1.44c^4 + 49a^4", "1.44c^2 - 49a^2"], "1.2^2 = 1.44, 7^2 = 49 => 1.44c^4 - 49a^4.")
      ]
    },
    {
      id: "9-2",
      title: "Yuza masalasi, Ishoralar & Zanjir ko‘paytma",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u9_n2_q1", "Geometrik masala (p. 64, Ex 5): Tomonlari (a+b) va (a-b) bo‘lgan to‘rtburchak yuzasi 49. Agar a va b natural sonlar bo‘lsa (a > b > 0), a · b ni toping:", "(a + b)(a - b) = 49 \\implies a \\cdot b = ?", "600", ["48", "24", "49"], "a^2 - b^2 = 49 va a > b > 0 => a + b = 49, a - b = 1 => a = 25, b = 24 => a·b = 600."),
        mc("u9_n2_q2", "Ishorani to‘g‘ri tanlang (p. 64, Ex 6a):", "(-y + x)(x + y)", "x^2 - y^2", ["y^2 - x^2", "-x^2 - y^2", "x^2 + y^2"], "(-y + x) = (x - y) => (x - y)(x + y) = x^2 - y^2."),
        mc("u9_n2_q3", "Ko‘paytmani toping (p. 64, Ex 6b):", "(-a - b)(b - a)", "a^2 - b^2", ["b^2 - a^2", "-(a + b)^2", "-a^2 - b^2"], "-(a + b)(-(a - b)) = (a + b)(a - b) = a^2 - b^2."),
        mc("u9_n2_q4", "Ehtiyot bo‘ling (p. 64, Ex 6c):", "(-b - c)(b - c)", "c^2 - b^2", ["b^2 - c^2", "-b^2 - c^2", "(b - c)^2"], "(-c - b)(-c + b) = (-c)^2 - b^2 = c^2 - b^2."),
        mc("u9_n2_q5", "Ko‘phad shaklida yozing (p. 64, Ex 7d):", "-3a(a + 5)(-5 - a)", "3a^3 + 30a^2 + 75a", ["3a^3 - 75a", "-3a^3 + 75a", "-3a^3 - 30a^2 - 75a"], "(-5 - a) = -(a + 5) => -3a(-(a+5)^2) = 3a(a^2+10a+25) = 3a^3 + 30a^2 + 75a."),
        mc("u9_n2_q6", "Zanjir ko‘paytma (p. 64, Ex 8c):", "(b - 2)(b + 2)(b^2 + 4)", "b^4 - 16", ["b^4 + 16", "b^4 - 8b^2 + 16", "b^2 - 16"], "(b^2 - 4)(b^2 + 4) = b^4 - 16."),
        mc("u9_n2_q7", "Zanjir ko‘paytma (p. 64, Ex 8d):", "(3 - y)(3 + y)(9 + y^2)", "81 - y^4", ["y^4 - 81", "81 + y^4", "18 - y^4"], "(9 - y^2)(9 + y^2) = 81 - y^4."),
        mc("u9_n2_q8", "Zanjir ko‘paytma (p. 64, Ex 8f):", "(c^4 + 1)(c^2 + 1)(c^2 - 1)", "c^8 - 1", ["c^{16} - 1", "c^8 + 1", "c^4 - 1"], "(c^2 + 1)(c^2 - 1) = c^4 - 1 => (c^4 + 1)(c^4 - 1) = c^8 - 1."),
        mc("u9_n2_q9", "Soddalashtiring (p. 64, Ex 9a):", "(0.8x + 15)(0.8x - 15) + 0.36x^2", "x^2 - 225", ["0.28x^2 - 225", "x^2 + 225", "x^2 - 15"], "0.64x^2 - 225 + 0.36x^2 = x^2 - 225."),
        mc("u9_n2_q10", "Soddalashtiring (p. 64, Ex 9e):", "100x^2 - (5x - 4)(4 + 5x)", "75x^2 + 16", ["75x^2 - 16", "125x^2 + 16", "75x^2 - 8x + 16"], "100x^2 - (25x^2 - 16) = 75x^2 + 16.")
      ]
    },
    {
      id: "9-3",
      title: "Ko‘p hadli soddalashtirish & Yo‘l masalasi",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u9_n3_q1", "Soddalashtiring (p. 65, Ex 10d):", "(3m - 2)(3m + 2) + 4", "9m^2", ["9m^2 + 8", "9m^2 - 8", "3m^2"], "9m^2 - 4 + 4 = 9m^2."),
        mc("u9_n3_q2", "Soddalashtiring (p. 65, Ex 10e):", "25n^2 - (7 + 5n)(7 - 5n)", "50n^2 - 49", ["-49", "50n^2 + 49", "49 - 50n^2"], "25n^2 - (49 - 25n^2) = 50n^2 - 49."),
        mc("u9_n3_q3", "Soddalashtiring (p. 65, Ex 11a):", "(x - 2)(x + 2) - x(x + 5)", "-5x - 4", ["5x - 4", "-5x + 4", "2x^2 - 5x - 4"], "x^2 - 4 - x^2 - 5x = -5x - 4."),
        mc("u9_n3_q4", "Soddalashtiring (p. 65, Ex 11b):", "m(m - 4) + (3 - m)(3 + m)", "-4m + 9", ["2m^2 - 4m + 9", "-4m - 9", "4m + 9"], "m^2 - 4m + 9 - m^2 = -4m + 9."),
        mc("u9_n3_q5", "Soddalashtiring (p. 65, Ex 12a):", "(5a - 3c)(5a + 3c) - (7c - a)(7c + a)", "26a^2 - 58c^2", ["24a^2 - 40c^2", "26a^2 + 40c^2", "24a^2 - 58c^2"], "(25a^2 - 9c^2) - (49c^2 - a^2) = 26a^2 - 58c^2."),
        mc("u9_n3_q6", "Soddalashtiring (p. 65, Ex 12c):", "(3x - 4y)^2 - (3x - 4y)(3x + 4y)", "32y^2 - 24xy", ["-24xy", "18x^2 - 24xy", "32y^2 + 24xy"], "(9x^2 - 24xy + 16y^2) - (9x^2 - 16y^2) = 32y^2 - 24xy."),
        mc("u9_n3_q7", "Yo‘l masalasi (p. 65, Ex 13): Bolaning uyiga borish uchun qaysi yo‘l eng qisqa? (Yo‘llar: 25^2 - 7^2, 10^2 - 8^2, 15^2 - 9^2 metr)", "\\text{Qaysi yo‘l eng qisqa?}", "10^2 - 8^2", ["25^2 - 7^2", "15^2 - 9^2", "\\text{Barchasi teng}"], "25^2-7^2=576 m; 15^2-9^2=144 m; 10^2-8^2=36 m (eng qisqa yashil yo‘l!)."),
        mc("u9_n3_q8", "Uch hadli qo‘shma ko‘paytma (p. 65, Ex 14c):", "(a + b + c)(a + b - c)", "a^2 + 2ab + b^2 - c^2", ["a^2 + b^2 - c^2", "a^2 - b^2 - c^2", "a^2 + 2ab - b^2 + c^2"], "(a + b)^2 - c^2 = a^2 + 2ab + b^2 - c^2."),
        mc("u9_n3_q9", "Hisoblang (p. 65, Ex 14k):", "(x^2 + 2)^2 - (x - 2)(x + 2)(x^2 + 4)", "4x^2 + 20", ["4x^2 - 12", "20", "4x^2 + 12"], "(x^4 + 4x^2 + 4) - (x^4 - 16) = 4x^2 + 20."),
        fb("u9_n3_q10", "* o‘rniga mos birhadni qo‘ying (p. 65, Ex 15c):", "(5x + ", "0.4y^2", ")(5x - 0.4y^2) = 25x^2 - 0.16y^4", ["0.4y^2", "0.04y^2", "0.4y", "0.8y^2"], "(0.4y^2)^2 = 0.16y^4.")
      ]
    },
    {
      id: "9-4",
      title: "? ni tiklash & Ko‘paytuvchilarga ajratish",
      subtitle: "4-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u9_n4_q1", "'?' o‘rniga mos hadni toping (p. 66, Ex 16a):", "(", "2c", " - 15a)(2c + 15a) = 4c^2 - 225a^2", ["2c", "4c", "c", "15a"], "(2c)^2 = 4c^2."),
        fb("u9_n4_q2", "'?' o‘rniga mos ifodani qo‘ying (p. 66, Ex 16b):", "(", "0.7x^3", " - c)(0.7x^3 + c) = 0.49x^6 - c^2", ["0.7x^3", "0.49x^3", "7x^3", "0.7x^2"], "(0.7x^3)^2 = 0.49x^6."),
        mc("u9_n4_q3", "Ko‘paytuvchilarga ajrating (p. 66, Ex 17g):", "-49a^2 + 16b^2", "(4b - 7a)(4b + 7a)", ["(7a - 4b)(7a + 4b)", "(16b - 49a)(b + a)", "-(7a - 4b)^2"], "16b^2 - 49a^2 = (4b - 7a)(4b + 7a)."),
        mc("u9_n4_q4", "O‘nlik ifodani ajrating (p. 66, Ex 17h):", "0.01n^2 - 4m^2", "(0.1n - 2m)(0.1n + 2m)", ["(0.01n - 2m)(0.01n + 2m)", "(0.1n - 4m)(0.1n + 4m)", "(0.1n - 2m)^2"], "0.01n^2 = (0.1n)^2 => (0.1n - 2m)(0.1n + 2m)."),
        mc("u9_n4_q5", "Yuqori darajani ajrating (p. 66, Ex 18a):", "x^4 - 9", "(x^2 - 3)(x^2 + 3)", ["(x - 3)(x + 3)", "(x^2 - 3)^2", "(x^2 - 9)(x^2 + 1)"], "(x^2)^2 - 3^2 = (x^2 - 3)(x^2 + 3)."),
        mc("u9_n4_q6", "To‘liq ajrating (p. 66, Ex 18i):", "a^4 - b^4", "(a - b)(a + b)(a^2 + b^2)", ["(a^2 - b^2)^2", "(a^2 - b)(a^2 + b)", "(a - b)^2(a + b)^2"], "(a^2 - b^2)(a^2 + b^2) = (a - b)(a + b)(a^2 + b^2)."),
        mc("u9_n4_q7", "To‘liq ajrating (p. 66, Ex 18e):", "c^6 - d^6 \\text{ (kvadratlar ayirmasi usulida)}", "(c^3 - d^3)(c^3 + d^3)", ["(c^2 - d^2)(c^4 + d^4)", "(c^3 - d^3)^2", "(c - d)^3(c + d)^3"], "(c^3)^2 - (d^3)^2 = (c^3 - d^3)(c^3 + d^3)."),
        mc("u9_n4_q8", "Ko‘paytuvchilarga ajrating (p. 67, Ex 22e):", "1 - 49p^{10}", "(1 - 7p^5)(1 + 7p^5)", ["(1 - 7p^2)(1 + 7p^2)", "(1 - 49p^5)(1 + p^5)", "(1 - 7p^5)^2"], "49p^{10} = (7p^5)^2."),
        mc("u9_n4_q9", "Geometriya (p. 67, Ex 21): Uchburchak katetlari (x+6) va (x-6), yuzasi 32. x ni toping (x > 6):", "\\frac{(x + 6)(x - 6)}{2} = 32 \\implies x = ?", "10", ["8", "12", "14"], "x^2 - 36 = 64 => x^2 = 100 => x = 10."),
        mc("u9_n4_q10", "Ikkinchi uchburchak (p. 67, Ex 21): Katetlari (x-5) va (x+5), yuzasi 72. x ni toping (x > 5):", "\\frac{(x - 5)(x + 5)}{2} = 72 \\implies x = ?", "13", ["11", "12", "17"], "x^2 - 25 = 144 => x^2 = 169 => x = 13.")
      ]
    },
    {
      id: "9-5",
      title: "Murakkab ajratish & Tezkor og‘zaki hisob",
      subtitle: "5-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u9_n5_q1", "Ko‘paytma shaklida yozing (p. 67, Ex 23a):", "(x + 3)^2 - 1", "(x + 2)(x + 4)", ["(x + 3)(x + 1)", "(x - 2)(x + 4)", "(x + 2)^2"], "(x + 3 - 1)(x + 3 + 1) = (x + 2)(x + 4)."),
        mc("u9_n5_q2", "Ajrating (p. 67, Ex 23b):", "64 - (b + 1)^2", "(7 - b)(9 + b)", ["(8 - b)(8 + b)", "(7 + b)(9 - b)", "(9 - b)(7 - b)"], "(8 - (b+1))(8 + b + 1) = (7 - b)(9 + b)."),
        mc("u9_n5_q3", "Ajrating (p. 67, Ex 23c):", "(4a - 3)^2 - 16", "(4a - 7)(4a + 1)", ["(4a - 1)(4a + 7)", "(4a - 19)(4a + 13)", "(4a - 7)^2"], "(4a - 3 - 4)(4a - 3 + 4) = (4a - 7)(4a + 1)."),
        mc("u9_n5_q4", "Ajrating va ixchamlang (p. 67, Ex 24a):", "(2x + y)^2 - (x - 2y)^2", "(x + 3y)(3x - y)", ["3(x - y)(x + 3y)", "3(x + y)(x - 3y)", "(3x + y)(x - 3y)"], "((2x+y)-(x-2y))((2x+y)+(x-2y)) = (x + 3y)(3x - y)."),
        mc("u9_n5_q5", "Ajrating va ixchamlang (p. 67, Ex 24c):", "(m + n)^2 - (m - n)^2", "4mn", ["2m^2 + 2n^2", "2mn", "m^2 - n^2"], "((m+n)-(m-n))((m+n)+(m-n)) = (2n)(2m) = 4mn."),
        mc("u9_n5_q6", "Formula bilan hisoblang (p. 67, Ex 25c):", "201 \\cdot 199", "39999", ["39991", "40001", "39899"], "(200 + 1)(200 - 1) = 40000 - 1 = 39999."),
        mc("u9_n5_q7", "Formula bilan hisoblang (p. 67, Ex 25e):", "1002 \\cdot 998", "999996", ["999998", "999994", "1000004"], "(1000 + 2)(1000 - 2) = 1000000 - 4 = 999996."),
        mc("u9_n5_q8", "Hisoblang (p. 67, Ex 26c):", "126^2 - 74^2", "10400", ["5200", "10000", "1040"], "(126 - 74)(126 + 74) = 52 · 200 = 10400."),
        mc("u9_n5_q9", "Kasrni hisoblang (p. 68, Ex 27a):", "\\frac{36}{13^2 - 11^2}", "\\frac{3}{4}", ["\\frac{1}{2}", "\\frac{3}{2}", "\\frac{9}{4}"], "13^2 - 11^2 = (13-11)(13+11) = 2·24 = 48; 36/48 = 3/4."),
        mc("u9_n5_q10", "Kasrni hisoblang (p. 68, Ex 27c):", "\\frac{53^2 - 27^2}{79^2 - 51^2}", "\\frac{4}{7}", ["\\frac{1}{2}", "\\frac{2}{5}", "\\frac{5}{7}"], "Surat: 26·80 = 2080. Maxraj: 28·130 = 3640. 2080/3640 = 208/364 = 4/7.")
      ]
    },
    {
      id: "9-6",
      title: "Kvadratlar ayirmasi tenglamalari",
      subtitle: "6-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u9_n6_q1", "Tenglamani yeching (p. 68, Ex 28b):", "y^2 - 81 = 0", "\\pm 9", ["9", "-9", "\\pm 81"], "(y - 9)(y + 9) = 0 => y = 9 yoki y = -9."),
        mc("u9_n6_q2", "Tenglamani yeching (p. 68, Ex 28c):", "\\frac{1}{196} - x^2 = 0", "\\pm \\frac{1}{14}", ["\\pm \\frac{1}{16}", "\\frac{1}{14}", "\\pm \\frac{1}{98}"], "196 = 14^2 => (1/14 - x)(1/14 + x) = 0."),
        mc("u9_n6_q3", "Tenglamani yeching (p. 68, Ex 28g):", "4x^2 - 9 = 0", "\\pm \\frac{3}{2}", ["\\pm \\frac{2}{3}", "\\pm \\frac{9}{4}", "\\frac{3}{2}"], "(2x - 3)(2x + 3) = 0 => x = ±3/2."),
        mc("u9_n6_q4", "Tenglamani yeching (p. 68, Ex 28h):", "25x^2 - 16 = 0", "\\pm \\frac{4}{5}", ["\\pm \\frac{5}{4}", "\\pm \\frac{16}{25}", "\\frac{4}{5}"], "(5x - 4)(5x + 4) = 0 => x = ±4/5."),
        mc("u9_n6_q5", "Tenglamani yeching (p. 68, Ex 29a):", "8m(1 + 2m) - (4m + 3)(4m - 3) = 2m", "-1.5", ["1.5", "-3", "3"], "8m + 16m^2 - (16m^2 - 9) = 2m => 8m + 9 = 2m => 6m = -9 => m = -1.5."),
        mc("u9_n6_q6", "Tenglamani yeching (p. 68, Ex 29c):", "(6x - 1)(6x + 1) - 4x(9x + 2) = -1", "0", ["1", "-1", "\\frac{1}{8}"], "36x^2 - 1 - 36x^2 - 8x = -1 => -8x = 0 => x = 0."),
        mc("u9_n6_q7", "Tenglamani yeching (p. 68, Ex 30a):", "(x + 5)^2 - (x - 1)^2 = 48", "2", ["3", "4", "-2"], "(x + 5 - x + 1)(x + 5 + x - 1) = 6(2x + 4) = 48 => 2x + 4 = 8 => x = 2."),
        mc("u9_n6_q8", "Tenglamani yeching (p. 68, Ex 30c):", "(x + 3)(x - 3) - x(x - 2) = 1", "5", ["4", "6", "-5"], "x^2 - 9 - x^2 + 2x = 1 => 2x = 10 => x = 5."),
        mc("u9_n6_q9", "Tenglamani yeching (p. 68, Ex 30d):", "(2x + 5)(2x - 5) - (2x - 1)^2 = 4", "7.5", ["5", "6.5", "-7.5"], "(4x^2 - 25) - (4x^2 - 4x + 1) = 4x - 26 = 4 => 4x = 30 => x = 7.5."),
        mc("u9_n6_q10", "Tenglamani yeching (p. 68, Ex 30f):", "2(x + 3)^2 - 2(x + 5)(x - 5) = 5", "-5.25", ["-5", "5.25", "-4.5"], "2(x^2 + 6x + 9) - 2(x^2 - 25) = 12x + 68 = 5 => 12x = -63 => x = -63/12 = -5.25.")
      ]
    },
    {
      id: "9-7",
      title: "Kvadratlar ayirmasi Lug‘ati & SAT I (1–15)",
      subtitle: "7-bosqich • Lug‘at & SAT",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u9_n7_q1", "Atamalarni juftlang (p. 69):", [
          { en: "conjugate binomials", uz: "qo‘shma ikkihadlar" },
          { en: "difference of squares", uz: "kvadratlar ayirmasi" },
          { en: "perfect square term", uz: "to‘liq kvadrat had" },
          { en: "sign reversal", uz: "ishorani almashtirish" }
        ], "Conjugate binomials — (a-b) va (a+b) jufti."),
        gl("u9_n7_q2", "Atamalarni juftlang (p. 69):", [
          { en: "factorization pattern", uz: "ajratish formulasi" },
          { en: "reverse expansion", uz: "teskari yoyish" },
          { en: "squared quantity", uz: "kvadrat ifoda" },
          { en: "inverse identity", uz: "teskari ayniyat" }
        ], "Reverse expansion — teskari yoyish (ajratish)."),
        mc("u9_n7_q3", "SAT Practice (p. 69, ex 2): Teng kuchli ifodani toping:", "\\frac{2^{(a+b)^2}}{2^{(a-b)^2}}", "16^{ab}", ["8^{a+b}", "8^{ab}", "16^{a+b}"], "2^{(a+b)^2 - (a-b)^2} = 2^{4ab} = (2^4)^{ab} = 16^{ab}."),
        mc("u9_n7_q4", "SAT Practice (p. 69, ex 3): Soddalashtiring:", "\\left(\\frac{a + b}{2}\\right)^2 - \\left(\\frac{a - b}{2}\\right)^2", "ab", ["-ab", "\\frac{2ab + b^2}{2}", "ab + b^2"], "\\frac{(a+b)^2 - (a-b)^2}{4} = \\frac{4ab}{4} = ab."),
        mc("u9_n7_q5", "SAT Practice (p. 69, ex 4): Kasrni soddalashtiring:", "\\frac{16a^2 - 9b^2}{4a + 3b}", "4a - 3b", ["4a + 3b", "16a - 9b", "4a - 9b"], "\\frac{(4a - 3b)(4a + 3b)}{4a + 3b} = 4a - 3b."),
        mc("u9_n7_q6", "SAT Practice (p. 69, ex 5): Qiymatini hisoblang:", "\\frac{102^2 - 100^2}{51^2 - 50^2}", "4", ["2", "3", "6"], "Surat: 2·202 = 404. Maxraj: 1·101 = 101. 404 / 101 = 4."),
        mc("u9_n7_q7", "SAT Practice (p. 69, ex 6): Kasrni qisqartiring:", "\\frac{x^2 + 5x + 6}{x^2 - 4}", "\\frac{x + 3}{x - 2}", ["\\frac{x + 2}{x - 2}", "\\frac{x + 3}{x + 2}", "\\frac{x + 2}{x + 2}"], "\\frac{(x + 2)(x + 3)}{(x - 2)(x + 2)} = \\frac{x + 3}{x - 2}."),
        mc("u9_n7_q8", "SAT Practice (p. 69, ex 8): x, y ∈ ℤ⁺ va x² - y² = 19. x ni toping:", "x^2 - y^2 = 19 \\implies x = ?", "10", ["9", "11", "19"], "(x-y)(x+y)=19 (tub son) => x-y=1, x+y=19 => 2x=20 => x=10."),
        mc("u9_n7_q9", "SAT Practice (p. 69, ex 9): x, y ∈ ℤ⁺ va x² - y² = -7. x ni toping:", "x^2 - y^2 = -7 \\implies x = ?", "3", ["2", "4", "5"], "y^2 - x^2 = 7 => y-x=1, y+x=7 => y=4, x=3."),
        mc("u9_n7_q10", "SAT Practice (p. 69, ex 11): To‘liq ko‘paytuvchilarga ajrating:", "p^4 - 81", "(p^2 + 9)(p + 3)(p - 3)", ["(p^2 + 9)(p^2 - 9)", "(p^2 - 9)(p^2 - 9)", "(p + 3)^2(p - 3)^2"], "(p^2 + 9)(p^2 - 9) = (p^2 + 9)(p + 3)(p - 3).")
      ]
    },
    {
      id: "9-8",
      title: "SAT Practice II (16–35) & Unit 9 Sinov",
      subtitle: "8-bosqich • Katta Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u9_n8_q1", "SAT Practice (p. 70, ex 16): To‘liq ajrating:", "x^3 - 36x", "x(x - 6)(x + 6)", ["x(x^2 - 36)", "x(x - 6)^2", "(x^2 - 6)(x + 6)"], "x(x^2 - 36) = x(x - 6)(x + 6)."),
        mc("u9_n8_q2", "SAT Practice (p. 70, ex 18): To‘liq ajrating:", "5x^3 - 80x", "5x(x - 4)(x + 4)", ["5x(x^2 - 16)", "5x(x - 4)^2", "x(5x^2 - 80)"], "5x(x^2 - 16) = 5x(x - 4)(x + 4)."),
        mc("u9_n8_q3", "SAT Practice (p. 70, ex 19): To‘liq ajrating:", "20x^3 - 45x", "5x(2x - 3)(2x + 3)", ["5x(4x^2 - 9)", "5x(2x - 3)^2", "x(20x^2 - 45)"], "5x(4x^2 - 9) = 5x(2x - 3)(2x + 3)."),
        mc("u9_n8_q4", "SAT Practice (p. 70, ex 22): To‘liq ajrating:", "x^4 + 6x^2 - 7", "(x^2 + 7)(x - 1)(x + 1)", ["(x^2 + 7)(x^2 - 1)", "(x^2 - 1)(x^2 + 7)", "(x^2 + 1)(x^2 + 7)"], "(x^2 + 7)(x^2 - 1) = (x^2 + 7)(x - 1)(x + 1)."),
        mc("u9_n8_q5", "SAT Practice (p. 70, ex 24): To‘liq ajrating:", "36x^4 - 16y^4", "4(3x^2 - 2y^2)(3x^2 + 2y^2)", ["(6x^2 - 4y^2)(6x^2 + 4y^2)", "(6x^2 - 4y^2)^2", "4(9x^4 - 4y^4)"], "4(9x^4 - 4y^4) = 4(3x^2 - 2y^2)(3x^2 + 2y^2)."),
        mc("u9_n8_q6", "SAT Practice (p. 70, ex 25): To‘liq ajrating:", "9x^2 - 24xy + 16y^2 - 25z^2", "(3x - 4y - 5z)(3x - 4y + 5z)", ["(3x - 4y)^2 - 25z^2", "(3x + 4y - 5z)(3x + 4y + 5z)", "(9x^2 - 24xy + 16y^2)(25z^2)"], "(3x - 4y)^2 - (5z)^2 = (3x - 4y - 5z)(3x - 4y + 5z)."),
        mc("u9_n8_q7", "SAT Practice (p. 70, ex 26): To‘liq ajrating:", "81a^4 - 64b^4", "(9a^2 - 8b^2)(9a^2 + 8b^2)", ["(3a - 2b)^4", "(81a^2 - 64b^2)", "(9a^2 - 8b^2)^2"], "(9a^2)^2 - (8b^2)^2 = (9a^2 - 8b^2)(9a^2 + 8b^2)."),
        mc("u9_n8_q8", "SAT Practice (p. 70, ex 29): To‘liq ajrating:", "x^2 - 14x + 49 - y^2", "(x - 7 - y)(x - 7 + y)", ["(x + 7 - y)(x + 7 + y)", "(x - 7)^2 - y", "(x^2 - 14x + 49)(y^2)"], "(x - 7)^2 - y^2 = (x - 7 - y)(x - 7 + y)."),
        mc("u9_n8_q9", "SAT Practice (p. 70, ex 31): To‘liq ajrating:", "27x^3 - 125y^3", "(3x - 5y)(9x^2 + 15xy + 25y^2)", ["(3x + 5y)(9x^2 - 15xy + 25y^2)", "(27x - 125y)(x^2 + y^2)", "(3x - 5y)^3"], "(3x)^3 - (5y)^3 = (3x - 5y)(9x^2 + 15xy + 25y^2)."),
        mc("u9_n8_q10", "SAT Practice (p. 70, ex 33): Uchhadni ko‘paytuvchilarga ajrating:", "12y^2 - 11y - 5", "(3y + 1)(4y - 5)", ["(6y - 5)(2y + 1)", "(3y - 1)(4y + 5)", "(12y + 5)(y - 1)"], "12y^2 - 15y + 4y - 5 = 3y(4y - 5) + (4y - 5) = (3y + 1)(4y - 5).")
      ]
    }
  ]
};


// --- src/data/world2/unit10.js ---

const unit10Data = {
  id: 10,
  worldId: 2,
  title: "Unit 10: Sum & Difference of Cubes a³ ± b³",
  titleUz: "Kublar Yig‘indisi va Ayirmasi (a³ ± b³)",
  desc: "Kublar yig‘indisi va ayirmasi formulalari, bo‘linish isbotlari, yuqori darajali kubik ajratish va SAT testlari (Kitob 71–79 betlar)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#58cc02] to-[#16a34a]",
  lessons: [
    {
      id: "10-1",
      title: "a³ ± b³ formulalari va asosiy misollar",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u10_n1_q1", "Kublar yig‘indisi formulasini to‘ldiring (p. 71):", "a^3 + b^3 = (a + b)(a^2 ", "-", " ab + b^2)", ["-", "+", "2", "-2"], "Yig‘indida qisqa ko‘paytmada minus (-ab) yoziladi."),
        fb("u10_n1_q2", "Kublar ayirmasi formulasini to‘ldiring (p. 71):", "a^3 - b^3 = (a - b)(a^2 ", "+", " ab + b^2)", ["+", "-", "2", "-2"], "Ayirmada chala kvadrat ichida plus (+ab) keladi."),
        mc("u10_n1_q3", "Ko‘paytuvchilarga ajrating (p. 71, Ex 1c):", "8 + a^3", "(2 + a)(4 - 2a + a^2)", ["(2 + a)(4 + 2a + a^2)", "(2 - a)(4 + 2a + a^2)", "(2 + a)^3"], "8 = 2^3 => (2 + a)(4 - 2a + a^2)."),
        mc("u10_n1_q4", "Ajrating (p. 71, Ex 1d):", "27 - y^3", "(3 - y)(9 + 3y + y^2)", ["(3 - y)(9 - 3y + y^2)", "(3 + y)(9 - 3y + y^2)", "(3 - y)^3"], "27 = 3^3 => (3 - y)(9 + 3y + y^2)."),
        mc("u10_n1_q5", "Ajrating (p. 71, Ex 1e):", "t^3 + 1", "(t + 1)(t^2 - t + 1)", ["(t + 1)(t^2 + t + 1)", "(t - 1)(t^2 + t + 1)", "(t + 1)(t^2 - 2t + 1)"], "t^3 + 1^3 = (t + 1)(t^2 - t + 1)."),
        mc("u10_n1_q6", "Ajrating (p. 71, Ex 1f):", "1 - c^3", "(1 - c)(1 + c + c^2)", ["(1 - c)(1 - c + c^2)", "(c - 1)(1 + c + c^2)", "(1 + c)(1 - c + c^2)"], "1^3 - c^3 = (1 - c)(1 + c + c^2)."),
        mc("u10_n1_q7", "Ajrating (p. 71, Ex 1i):", "x^3 - 64", "(x - 4)(x^2 + 4x + 16)", ["(x - 4)(x^2 - 4x + 16)", "(x + 4)(x^2 - 4x + 16)", "(x - 8)(x^2 + 8x + 64)"], "64 = 4^3 => (x - 4)(x^2 + 4x + 16)."),
        mc("u10_n1_q8", "Ajrating (p. 71, Ex 1j):", "125 + a^3", "(5 + a)(25 - 5a + a^2)", ["(5 + a)(25 + 5a + a^2)", "(5 - a)(25 + 5a + a^2)", "(5 + a)^3"], "125 = 5^3 => (5 + a)(25 - 5a + a^2)."),
        mc("u10_n1_q9", "Ajrating (p. 71, Ex 1n):", "64x^3 + 1", "(4x + 1)(16x^2 - 4x + 1)", ["(4x + 1)(16x^2 + 4x + 1)", "(8x + 1)(64x^2 - 8x + 1)", "(4x - 1)(16x^2 + 4x + 1)"], "64x^3 = (4x)^3 => (4x + 1)(16x^2 - 4x + 1)."),
        mc("u10_n1_q10", "Ajrating (p. 71, Ex 1o):", "a^3 - 216", "(a - 6)(a^2 + 6a + 36)", ["(a - 6)(a^2 - 6a + 36)", "(a + 6)(a^2 - 6a + 36)", "(a - 6)^3"], "216 = 6^3 => (a - 6)(a^2 + 6a + 36).")
      ]
    },
    {
      id: "10-2",
      title: "Kasrli va yuqori darajali kublar",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u10_n2_q1", "Ajrating (p. 72, Ex 2a):", "8x^3 - 1", "(2x - 1)(4x^2 + 2x + 1)", ["(2x - 1)(4x^2 - 2x + 1)", "(2x + 1)(4x^2 - 2x + 1)", "(2x - 1)^3"], "(2x)^3 - 1^3 = (2x - 1)(4x^2 + 2x + 1)."),
        mc("u10_n2_q2", "Ajrating (p. 72, Ex 2b):", "1 + 27y^3", "(1 + 3y)(1 - 3y + 9y^2)", ["(1 + 3y)(1 + 3y + 9y^2)", "(1 - 3y)(1 + 3y + 9y^2)", "(1 + 9y)(1 - 9y + 81y^2)"], "1 + (3y)^3 = (1 + 3y)(1 - 3y + 9y^2)."),
        mc("u10_n2_q3", "Kasrli kub ayirmasi (p. 72, Ex 2c):", "8 - \\frac{1}{8}a^3", "\\left(2 - \\frac{1}{2}a\\right)\\left(4 + a + \\frac{1}{4}a^2\\right)", ["\\left(2 - \\frac{1}{2}a\\right)\\left(4 - a + \\frac{1}{4}a^2\\right)", "\\left(2 + \\frac{1}{2}a\\right)\\left(4 - a + \\frac{1}{4}a^2\\right)", "\\left(2 - \\frac{1}{8}a\\right)\\left(4 + \\frac{1}{4}a + \\frac{1}{64}a^2\\right)"], "2^3 - (a/2)^3 = (2 - a/2)(4 + 2·(a/2) + a^2/4)."),
        mc("u10_n2_q4", "Kasrli kublar yig‘indisi (p. 72, Ex 2f):", "\\frac{1}{27}x^3 + \\frac{1}{125}y^3", "\\left(\\frac{1}{3}x + \\frac{1}{5}y\\right)\\left(\\frac{1}{9}x^2 - \\frac{1}{15}xy + \\frac{1}{25}y^2\\right)", ["\\left(\\frac{1}{3}x + \\frac{1}{5}y\\right)\\left(\\frac{1}{9}x^2 + \\frac{1}{15}xy + \\frac{1}{25}y^2\\right)", "\\left(\\frac{1}{9}x + \\frac{1}{25}y\\right)\\left(\\frac{1}{3}x^2 - \\frac{1}{15}xy + \\frac{1}{5}y^2\\right)", "\\left(\\frac{1}{3}x - \\frac{1}{5}y\\right)\\left(\\frac{1}{9}x^2 + \\frac{1}{15}xy + \\frac{1}{25}y^2\\right)"], "(x/3)^3 + (y/5)^3."),
        mc("u10_n2_q5", "Yuqori darajali kub (p. 72, Ex 2n):", "a^6 + b^3", "(a^2 + b)(a^4 - a^2b + b^2)", ["(a^2 + b)(a^4 + a^2b + b^2)", "(a^3 + b)(a^3 - a^2b + b^2)", "(a^2 - b)(a^4 + a^2b + b^2)"], "(a^2)^3 + b^3 = (a^2 + b)(a^4 - a^2b + b^2)."),
        mc("u10_n2_q6", "Ajrating (p. 72, Ex 3b):", "a^9 - b^6", "(a^3 - b^2)(a^6 + a^3b^2 + b^4)", ["(a^3 - b^2)(a^6 - a^3b^2 + b^4)", "(a^3 + b^2)(a^6 - a^3b^2 + b^4)", "(a^3 - b^3)^2"], "(a^3)^3 - (b^2)^3 = (a^3 - b^2)(a^6 + a^3b^2 + b^4)."),
        mc("u10_n2_q7", "Ajrating (p. 72, Ex 3c):", "x^6 - 8", "(x^2 - 2)(x^4 + 2x^2 + 4)", ["(x^2 - 2)(x^4 - 2x^2 + 4)", "(x^3 - 2)(x^3 + 4)", "(x^2 + 2)(x^4 - 2x^2 + 4)"], "(x^2)^3 - 2^3 = (x^2 - 2)(x^4 + 2x^2 + 4)."),
        mc("u10_n2_q8", "Ajrating (p. 72, Ex 3d):", "27 + y^9", "(3 + y^3)(9 - 3y^3 + y^6)", ["(3 + y^3)(9 + 3y^3 + y^6)", "(3 - y^3)(9 + 3y^3 + y^6)", "(3 + y)^3"], "3^3 + (y^3)^3 = (3 + y^3)(9 - 3y^3 + y^6)."),
        mc("u10_n2_q9", "Ajrating (p. 72, Ex 3j):", "x^6 + y^6", "(x^2 + y^2)(x^4 - x^2y^2 + y^4)", ["(x^2 + y^2)(x^4 + x^2y^2 + y^4)", "(x^3 + y^3)^2", "(x + y)(x^2 - xy + y^2)"], "(x^2)^3 + (y^2)^3 = (x^2 + y^2)(x^4 - x^2y^2 + y^4)."),
        mc("u10_n2_q10", "Ajrating (p. 72, Ex 3k):", "a^3b^3 - 1", "(ab - 1)(a^2b^2 + ab + 1)", ["(ab - 1)(a^2b^2 - ab + 1)", "(ab + 1)(a^2b^2 - ab + 1)", "(ab - 1)^3"], "(ab)^3 - 1^3 = (ab - 1)(a^2b^2 + ab + 1).")
      ]
    },
    {
      id: "10-3",
      title: "Bo‘linish isbotlari, Tenglamalar & Murakkab kublar",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u10_n3_q1", "Bo‘linish (p. 72, Ex 4a): Nima uchun 327^3 + 173^3 yig‘indisi 500 ga qoldiqsiz bo‘linadi?", "327^3 + 173^3 = (327 + 173)(\\dots)", "\\text{Birinchi ko‘paytuvchi } 327 + 173 = 500", ["\\text{Birinchi ko‘paytuvchi } 327 - 173 = 500", "327 \\cdot 173 = 500", "327^3 \\text{ va } 173^3 \\text{ juft sonlar}"], "a^3 + b^3 formulasi bo‘yicha (327 + 173) = 500 ko‘paytuvchi ajraladi."),
        mc("u10_n3_q2", "Bo‘linish (p. 72, Ex 4b): 731^3 - 631^3 ayirmasi qaysi songa albatta bo‘linadi?", "731^3 - 631^3", "100", ["1362", "99", "250"], "731 - 631 = 100 ko‘paytuvchi ajraladi."),
        mc("u10_n3_q3", "Bo‘linish (p. 72, Ex 4c): 38^3 + 37^3 yig‘indisi qaysi songa bo‘linadi?", "38^3 + 37^3", "75", ["1", "35", "100"], "38 + 37 = 75 ko‘paytuvchi ajraladi."),
        mc("u10_n3_q4", "Tenglamani yeching (p. 72, Ex 6a):", "(2x - 3)^2 - 2x(4 + 2x) = 11", "-0.1", ["0.1", "-0.5", "1"], "4x^2 - 12x + 9 - 8x - 4x^2 = 11 => -20x = 2 => x = -0.1."),
        mc("u10_n3_q5", "Tenglamani yeching (p. 72, Ex 6b):", "(4x - 3)(3 + 4x) - 2x(8x - 1) = 0", "4.5", ["-4.5", "3", "2.5"], "16x^2 - 9 - 16x^2 + 2x = 0 => 2x = 9 => x = 4.5."),
        mc("u10_n3_q6", "Ajrating (p. 72, Ex 7a):", "8c^3 + p^3", "(2c + p)(4c^2 - 2cp + p^2)", ["(2c + p)(4c^2 + 2cp + p^2)", "(2c - p)(4c^2 + 2cp + p^2)", "(4c + p)(2c^2 - cp + p^2)"], "(2c)^3 + p^3 = (2c + p)(4c^2 - 2cp + p^2)."),
        mc("u10_n3_q7", "Ajrating (p. 72, Ex 7e):", "(x - 3)^3 + 64", "(x + 1)(x^2 - 10x + 37)", ["(x + 1)(x^2 - 6x + 25)", "(x - 7)(x^2 - 2x + 37)", "(x + 4)(x^2 - 10x + 25)"], "(x - 3 + 4)((x-3)^2 - 4(x-3) + 16) = (x + 1)(x^2 - 10x + 37)."),
        mc("u10_n3_q8", "To‘liq ajrating (p. 72, Ex 8f):", "a^6 - b^6", "(a - b)(a + b)(a^2 - ab + b^2)(a^2 + ab + b^2)", ["(a^3 - b^3)^2", "(a - b)(a + b)(a^4 + b^4)", "(a - b)^3(a + b)^3"], "(a^3 - b^3)(a^3 + b^3) ni ikkala kub formulasi bilan ajratamiz."),
        mc("u10_n3_q9", "Ayniyatni to‘ldiring (p. 72, Ex 8d):", "x^3 + y^3 = (x + y)^3 - 3xy(\\text{?})", "x + y", ["x - y", "xy", "x^2 + y^2"], "x^3 + y^3 = (x+y)^3 - 3xy(x+y)."),
        fb("u10_n3_q10", "Kontr-misol (p. 72, Ex 5a): x^4 + 4 = (x + 2)^2 ayniyat EMASligini x = 1 da ko‘rsating:", "\\text{Chap taraf } = 5,\\; (1 + 2)^2 = ", "9", "", ["9", "5", "4", "1"], "(1 + 2)^2 = 9 \\neq 5, demak ayniyat emas!")
      ]
    },
    {
      id: "10-4",
      title: "Kublar Lug‘ati & SAT Practice I (1–14)",
      subtitle: "4-bosqich • Lug‘at & SAT",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u10_n4_q1", "Atamalarni juftlang (p. 73):", [
          { en: "cubic", uz: "kubik" },
          { en: "decomposition", uz: "ajratish" },
          { en: "factorization", uz: "ko‘paytuvchiga ajratish" },
          { en: "identity", uz: "ayniyat" }
        ], "Decomposition / factorization — ko‘phadni ko‘paytuvchilarga ajratish."),
        gl("u10_n4_q2", "Atamalarni juftlang (p. 73):", [
          { en: "remainder", uz: "qoldiq" },
          { en: "substitution", uz: "almashtirish" },
          { en: "symmetry", uz: "simmetriya" },
          { en: "transformation", uz: "o‘zgartirish" }
        ], "Substitution — o‘rniga qo‘yib almashtirish."),
        mc("u10_n4_q3", "SAT Practice (p. 73, ex 2): Teng kuchli ifodani toping:", "27x^3 + y^3", "(3x + y)(9x^2 - 3xy + y^2)", ["(3x - y)(9x^2 + 3xy + y^2)", "(3x + y)(9x^2 + 3xy + y^2)", "(x + y)(27x^2 - 3xy + y^2)"], "(3x)^3 + y^3 = (3x + y)(9x^2 - 3xy + y^2)."),
        mc("u10_n4_q4", "SAT Practice (p. 73, ex 4): Kasrlarni soddalashtiring:", "\\frac{x^3 + 1}{x^2 - 1} \\cdot \\frac{x^2 + x - 2}{x + 2}", "x^2 - x + 1", ["x^2 + x + 1", "x + 1", "x - 1"], "\\frac{(x+1)(x^2-x+1)}{(x-1)(x+1)} \\cdot \\frac{(x+2)(x-1)}{x+2} = x^2 - x + 1."),
        mc("u10_n4_q5", "SAT Practice (p. 73, ex 5): Bo‘lishni bajaring:", "\\frac{x^3 + 1}{x^3 - 1} : \\frac{x^2 - x + 1}{x^2 + x + 1}", "\\frac{x + 1}{x - 1}", ["\\frac{x - 1}{x + 1}", "x + 1", "x - 1"], "\\frac{(x+1)(x^2-x+1)}{(x-1)(x^2+x+1)} \\cdot \\frac{x^2+x+1}{x^2-x+1} = \\frac{x+1}{x-1}."),
        mc("u10_n4_q6", "SAT Practice (p. 73, ex 6): Agar x = 6 bo‘lsa, y ni toping:", "(x - 2y)(x^2 + 2xy + 4y^2) = 152", "2", ["1", "3", "4"], "x^3 - 8y^3 = 152 => 216 - 8y^3 = 152 => 8y^3 = 64 => y^3 = 8 => y = 2."),
        mc("u10_n4_q7", "SAT Practice (p. 73, ex 7): Soddalashtiring:", "\\frac{(a^3 + b^3)(a^2 - b^2)}{(a + b)^2(a^2 + b^2 - ab)}", "a - b", ["a + b", "ab", "a^2 - b^2"], "(a+b)(a^2-ab+b^2)(a-b)(a+b) / ((a+b)^2(a^2-ab+b^2)) = a - b."),
        mc("u10_n4_q8", "SAT Practice (p. 73, ex 8): Soddalashtiring:", "\\frac{a^2 - 1}{a + 1} - \\frac{a^2 - a}{a}", "0", ["\\frac{1}{a}", "\\frac{1}{a^2}", "a - 1"], "(a - 1) - (a - 1) = 0."),
        mc("u10_n4_q9", "SAT Practice (p. 74, ex 11): a > b, a^2 + b^2 = 8, ab = 2. a^3 - b^3 ni toping:", "a^3 - b^3 = ?", "20", ["12", "16", "24"], "(a-b)^2 = 8 - 4 = 4 => a-b = 2 => 2(8 + 2) = 20."),
        mc("u10_n4_q10", "SAT Practice (p. 74, ex 14): Agar x + 2/x = 3 bo‘lsa, x^3 + 8/x^3 ni toping:", "x + \\frac{2}{x} = 3 \\implies x^3 + \\frac{8}{x^3} = ?", "9", ["7", "8", "10"], "(x + 2/x)^3 = x^3 + 8/x^3 + 3(2)(x + 2/x) => 27 = ? + 18 => 9.")
      ]
    },
    {
      id: "10-5",
      title: "SAT Practice II (p. 77–78, ex 1–18)",
      subtitle: "5-bosqich • SAT",
      kind: "sprint",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u10_n5_q1", "SAT Practice (p. 77, ex 4): Ajrating:", "27y^3 + 64", "(3y + 4)(9y^2 - 12y + 16)", ["(3y + 4)(9y^2 + 12y + 16)", "(3y - 4)(9y^2 - 12y + 16)", "(3y - 4)(9y^2 + 12y + 16)"], "(3y)^3 + 4^3 = (3y + 4)(9y^2 - 12y + 16)."),
        mc("u10_n5_q2", "SAT Practice (p. 77, ex 5): Ajrating:", "64a^3 - b^3", "(4a - b)(16a^2 + 4ab + b^2)", ["(4a - b)(16a^2 - 4ab + b^2)", "(4a + b)(16a^2 + 4ab + b^2)", "(4a + b)(16a^2 - 4ab + b^2)"], "(4a)^3 - b^3 = (4a - b)(16a^2 + 4ab + b^2)."),
        mc("u10_n5_q3", "SAT Practice (p. 77, ex 6): a^3 - b^3 = 91 va a - b = 7. a^2 + ab + b^2 ni toping:", "a^2 + ab + b^2 = ?", "13", ["7", "9", "91"], "91 / 7 = 13."),
        mc("u10_n5_q4", "SAT Practice (p. 78, ex 7): Ajrating:", "125x^3 + 8y^3", "(5x + 2y)(25x^2 - 10xy + 4y^2)", ["(5x + 2y)(25x^2 + 10xy + 4y^2)", "(5x - 2y)(25x^2 - 10xy + 4y^2)", "(5x - 2y)(25x^2 + 10xy + 4y^2)"], "(5x)^3 + (2y)^3."),
        mc("u10_n5_q5", "SAT Practice (p. 78, ex 12): x^3 - 27 = (x - 3)P(x) bo‘lsa, P(2) ni toping:", "P(2) = ?", "19", ["1", "7", "13"], "P(x) = x^2 + 3x + 9 => P(2) = 4 + 6 + 9 = 19."),
        mc("u10_n5_q6", "SAT Practice (p. 78, ex 13): Kasrni soddalashtiring:", "\\frac{8x^3 - 1}{2x - 1}", "4x^2 + 2x + 1", ["4x^2 - 2x + 1", "8x^2 - 4x + 1", "8x^2 + 4x + 1"], "\\frac{(2x - 1)(4x^2 + 2x + 1)}{2x - 1} = 4x^2 + 2x + 1."),
        mc("u10_n5_q7", "SAT Practice (p. 78, ex 14): a + b = 5 va a^3 + b^3 = 35. ab ni toping:", "ab = ?", "6", ["2", "5", "7"], "a^2 - ab + b^2 = 35/5 = 7 => (a+b)^2 - 3ab = 7 => 25 - 3ab = 7 => ab = 6."),
        mc("u10_n5_q8", "SAT Practice (p. 78, ex 15): Soddalashtiring:", "\\frac{x^3 + 8}{x + 2} + x", "x^2 - x + 4", ["x^2 + 4", "x^2 + 4x + 4", "x^2 + 8"], "(x^2 - 2x + 4) + x = x^2 - x + 4."),
        mc("u10_n5_q9", "SAT Practice (p. 78, ex 16): 64y^3 + 1 = (4y + 1)(Ay^2 + By + C). A + B + C ni toping:", "A + B + C = ?", "13", ["17", "21", "25"], "16y^2 - 4y + 1 => A=16, B=-4, C=1 => 16 - 4 + 1 = 13."),
        mc("u10_n5_q10", "SAT Practice (p. 78, ex 17): m - n = 2 va m^3 - n^3 = 26. mn ni toping:", "mn = ?", "3", ["1", "5", "7"], "m^2 + mn + n^2 = 13 => (m-n)^2 + 3mn = 13 => 4 + 3mn = 13 => mn = 3.")
      ]
    },
    {
      id: "10-6",
      title: "SAT Practice III (p. 78–79) & Unit 10 Sinov",
      subtitle: "6-bosqich • Katta Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u10_n6_q1", "SAT Practice (p. 78, ex 18): Soddalashtiring:", "\\frac{27a^3 + b^3}{3a + b}", "9a^2 - 3ab + b^2", ["9a^2 + 3ab + b^2", "9a^2 + b^2", "9a^2 - 6ab + b^2"], "27a^3 + b^3 = (3a + b)(9a^2 - 3ab + b^2)."),
        mc("u10_n6_q2", "SAT Practice (p. 78, ex 19): To‘liq ajrating:", "x^4 + 8x", "x(x + 2)(x^2 - 2x + 4)", ["x(x^3 + 8)", "(x + 2)(x^3 + 4)", "(x^2 + 2)(x^2 - 2x + 4)"], "x(x^3 + 8) = x(x + 2)(x^2 - 2x + 4)."),
        mc("u10_n6_q3", "SAT Practice (p. 78, ex 21): Ajrating:", "125x^6 - y^6", "(5x^2 - y^2)(25x^4 + 5x^2y^2 + y^4)", ["(5x^2 - y^2)(25x^4 - 5x^2y^2 + y^4)", "(5x^2 - y^2)(25x^4 + 25x^2y^2 + y^4)", "(5x^2 + y^2)(25x^4 - 5x^2y^2 + y^4)"], "(5x^2)^3 - (y^2)^3."),
        mc("u10_n6_q4", "SAT Practice (p. 79, ex 22): Agar k = (a^3 + 27)/(a + 3) bo‘lsa, k - 6a ni toping:", "k - 6a = ?", "a^2 - 9a + 9", ["a^2 - 3a + 9", "a^2 - 3a + 3", "a^2 + 3a + 9"], "k = a^2 - 3a + 9 => k - 6a = a^2 - 9a + 9."),
        mc("u10_n6_q5", "SAT Practice (p. 79, ex 23): u + v = 4 va u^2 - uv + v^2 = 7. u^3 + v^3 ni toping:", "u^3 + v^3 = ?", "28", ["16", "20", "36"], "u^3 + v^3 = (u+v)(u^2 - uv + v^2) = 4 · 7 = 28."),
        mc("u10_n6_q6", "SAT Practice (p. 79, ex 24): Kasrni qisqartiring:", "\\frac{a^6 - b^6}{a^3 - b^3}", "a^3 + b^3", ["a^3 - b^3", "a^2 + ab + b^2", "a^2 - ab + b^2"], "\\frac{(a^3 - b^3)(a^3 + b^3)}{a^3 - b^3} = a^3 + b^3."),
        mc("u10_n6_q7", "SAT Practice (p. 79, ex 26): a + b = 8 va ab = 7. a^3 + b^3 ni toping:", "a^3 + b^3 = ?", "344", ["400", "456", "512"], "(a + b)^3 - 3ab(a + b) = 512 - 3(7)(8) = 512 - 168 = 344."),
        mc("u10_n6_q8", "SAT Practice (p. 79, ex 27): Ajrating:", "64x^6 - 729y^6", "(4x^2 - 9y^2)(16x^4 + 36x^2y^2 + 81y^4)", ["(4x^2 - 9y^2)(16x^4 - 36x^2y^2 + 81y^4)", "(8x^3 - 27y^3)^2", "(4x^2 + 9y^2)(16x^4 - 36x^2y^2 + 81y^4)"], "(4x^2)^3 - (9y^2)^3 = (4x^2 - 9y^2)(16x^4 + 36x^2y^2 + 81y^4)."),
        mc("u10_n6_q9", "SAT Practice (p. 79, ex 28): k = (m^3 + 125)/(m + 5) bo‘lsa, k^2 - 50m ni toping:", "k^2 - 50m = ?", "m^4 - 10m^3 + 75m^2 - 300m + 625", ["m^4 - 10m^3 + 75m^2 - 250m + 625", "m^4 + 10m^3 + 75m^2 + 250m + 625", "m^2 - 10m + 25"], "k = m^2 - 5m + 25 => k^2 = m^4 - 10m^3 + 75m^2 - 250m + 625; ayiramiz 50m => -300m."),
        mc("u10_n6_q10", "SAT Practice (p. 79, ex 30): Soddalashtiring:", "\\frac{x^{12} - y^{12}}{x^4 - y^4}", "x^8 + x^4y^4 + y^8", ["x^8 - x^4y^4 + y^8", "x^6 + y^6", "x^4 - y^4"], "(x^4)^3 - (y^4)^3 ni (x^4 - y^4) ga bo‘lsak x^8 + x^4y^4 + y^8 chiqadi.")
      ]
    }
  ]
};


// --- src/data/world2/unit11.js ---

const unit11Data = {
  id: 11,
  worldId: 2,
  title: "Unit 11: Simplifying & Grouping Factorization",
  titleUz: "Murakkab Soddalashtirish & Guruhlash",
  desc: "PEMDAS tartibida qavslarni ochish, o‘zgaruvchidan mustaqil ifodalar, ko‘p bosqichli ajratish va guruhlash usuli (Kitob 74–77 betlar)",
  color: "yellow",
  bannerBg: "bg-gradient-to-r from-[#f59e0b] to-[#d97706]",
  lessons: [
    {
      id: "11-1",
      title: "Ko‘phadlarni tartib bilan soddalashtirish",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u11_n1_q1", "Ko‘phadga aylantiring (p. 74, Ex 1a):", "(5x - 2y)(x + y) - 5x^2", "3xy - 2y^2", ["5x^2 + 3xy - 2y^2", "-3xy - 2y^2", "7xy - 2y^2"], "5x^2 + 5xy - 2xy - 2y^2 - 5x^2 = 3xy - 2y^2."),
        mc("u11_n1_q2", "Ko‘phadga aylantiring (p. 74, Ex 1b):", "3a^2 + (3a + b)(b - a)", "2ab + b^2", ["6a^2 + 2ab + b^2", "4ab + b^2", "2ab - b^2"], "3a^2 + (3ab - 3a^2 + b^2 - ab) = 2ab + b^2."),
        mc("u11_n1_q3", "Soddalashtiring (p. 74, Ex 1d):", "(x + 6y)(1 - 4x) - 4x(y - x)", "x + 6y - 28xy", ["x + 6y - 20xy", "-8x^2 + x + 6y - 28xy", "x + 6y - 24xy"], "x - 4x^2 + 6y - 24xy - 4xy + 4x^2 = x + 6y - 28xy."),
        mc("u11_n1_q4", "Ko‘phadga aylantiring (p. 75, Ex 2a):", "3(x - 4)(x + 2) + (3x - 1)(5 - x)", "10x - 29", ["6x^2 + 10x - 29", "10x - 19", "22x - 29"], "3(x^2 - 2x - 8) + (-3x^2 + 16x - 5) = 3x^2 - 6x - 24 - 3x^2 + 16x - 5 = 10x - 29."),
        mc("u11_n1_q5", "Soddalashtiring (p. 75, Ex 3a):", "4(m - n)^2 + 4m(m - n)", "8m^2 - 12mn + 4n^2", ["8m^2 - 4mn + 4n^2", "4m^2 - 4n^2", "8m^2 + 4n^2"], "4(m^2 - 2mn + n^2) + 4m^2 - 4mn = 8m^2 - 12mn + 4n^2."),
        mc("u11_n1_q6", "Soddalashtiring (p. 75, Ex 3b):", "5x(x - y) - 2(y - x)^2", "3x^2 - xy - 2y^2", ["7x^2 - 9xy + 2y^2", "3x^2 - 9xy - 2y^2", "3x^2 + 3xy - 2y^2"], "5x^2 - 5xy - 2(x^2 - 2xy + y^2) = 5x^2 - 5xy - 2x^2 + 4xy - 2y^2 = 3x^2 - xy - 2y^2."),
        mc("u11_n1_q7", "Soddalashtiring (p. 75, Ex 3c):", "(y + 7)^2 - 2(y + 10)(y + 4)", "-y^2 - 14y - 31", ["y^2 + 14y + 129", "-y^2 + 42y - 31", "-y^2 - 14y + 49"], "(y^2 + 14y + 49) - 2(y^2 + 14y + 40) = -y^2 - 14y - 31."),
        mc("u11_n1_q8", "Soddalashtiring (p. 75, Ex 3d):", "(x - 5)(6 + 4x) - 3(1 - x)^2", "x^2 - 8x - 33", ["x^2 - 20x - 33", "7x^2 - 8x - 27", "x^2 - 8x - 27"], "(4x^2 - 14x - 30) - 3(1 - 2x + x^2) = x^2 - 8x - 33."),
        mc("u11_n1_q9", "Soddalashtiring (p. 74, misol):", "2x + 3(4x - 5) - (x^2 - 6)", "-x^2 + 14x - 9", ["-x^2 + 14x - 21", "-x^2 + 6x - 9", "x^2 + 14x - 9"], "2x + 12x - 15 - x^2 + 6 = -x^2 + 14x - 9."),
        fb("u11_n1_q10", "Amallar tartibi bilan qavsni ochib to‘ldiring (p. 74):", "2x + 3(4x - 5) - (x^2 - 6) = -x^2 + ", "14x", " - 9", ["14x", "6x", "10x", "12x"], "2x + 12x = 14x; -15 + 6 = -9.")
      ]
    },
    {
      id: "11-2",
      title: "Qiymat topish & O‘zgaruvchidan mustaqil ifodalar",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u11_n2_q1", "Soddalashtiring (p. 75, Ex 4a):", "(3m - a)(a + 3m) - (2a + m)(3a - m)", "10m^2 - am - 7a^2", ["10m^2 - 5am - 7a^2", "10m^2 + am - 7a^2", "8m^2 - am - 7a^2"], "(9m^2 - a^2) - (6a^2 + am - m^2) = 10m^2 - am - 7a^2."),
        mc("u11_n2_q2", "Soddalashtiring (p. 75, Ex 4b):", "(x - 4y)(x + 3y) + (x - 3y)(3y + x)", "2x^2 - xy - 21y^2", ["2x^2 + xy - 21y^2", "2x^2 - xy - 3y^2", "2x^2 - 7xy - 21y^2"], "(x^2 - xy - 12y^2) + (x^2 - 9y^2) = 2x^2 - xy - 21y^2."),
        mc("u11_n2_q3", "Soddalashtiring (p. 75, Ex 4c):", "\\frac{2}{3}a(6a + 1)(6a - 1) - 0.5a\\left(12a^2 + \\frac{2}{3}\\right)", "18a^3 - a", ["24a^3 - a", "18a^3 + a", "18a^3 - \\frac{2}{3}a"], "\\frac{2}{3}a(36a^2 - 1) - (6a^3 + \\frac{1}{3}a) = 24a^3 - \\frac{2}{3}a - 6a^3 - \\frac{1}{3}a = 18a^3 - a."),
        mc("u11_n2_q4", "Soddalashtiring (p. 75, Ex 5a):", "6x(5x - 24) - 4(3 - 2x)^2", "14x^2 - 96x - 36", ["46x^2 - 96x - 36", "14x^2 - 192x - 36", "14x^2 - 96x + 36"], "30x^2 - 144x - 4(9 - 12x + 4x^2) = 14x^2 - 96x - 36."),
        mc("u11_n2_q5", "Soddalashtiring (p. 75, Ex 5d):", "(x + 6y)^2 - (6y + 5x)(6y - 5x) + x(12y - 6x)", "20x^2 + 24xy", ["20x^2", "26x^2 + 24xy", "-20x^2 + 24xy"], "(x^2+12xy+36y^2) - (36y^2-25x^2) + 12xy - 6x^2 = 20x^2 + 24xy."),
        mc("u11_n2_q6", "Ifoda qiymatini x = -1.5 da toping (p. 75, Ex 6a):", "-3\\left(x^2 - \\frac{1}{3}\\right)\\left(x^2 + \\frac{1}{3}\\right) + 3x^2(x^2 - 1) - \\frac{1}{3}", "-6.75", ["6.75", "-4.5", "0"], "-3(x^4 - 1/9) + 3x^4 - 3x^2 - 1/3 = -3x^4 + 1/3 + 3x^4 - 3x^2 - 1/3 = -3x^2. x=-1.5 da: -3(2.25) = -6.75."),
        mc("u11_n2_q7", "Ifoda qiymatini x = -2 da toping (p. 75, Ex 6b):", "0.9x\\left(\\frac{2}{3}x^2 - x\\right)\\left(\\frac{2}{3}x^2 + x\\right) - 0.6x^3(2x^2 - 1)", "28", ["-28", "16", "23.2"], "0.4x^5 - 0.9x^3 - 1.2x^5 + 0.6x^3 = -0.8x^5 - 0.3x^3. x=-2 da: 25.6 + 2.4 = 28."),
        mc("u11_n2_q8", "Isbot masalasi (p. 75, Ex 7a): Ifoda qiymati o‘zgaruvchi a ga bog‘liq emas! O‘zgarmas qiymatini toping:", "(a - 1)(a^2 + 1)(a + 1) - (a^2 - 1)^2 - 2(a^2 - 3)", "4", ["2", "6", "-4"], "(a^4 - 1) - (a^4 - 2a^2 + 1) - 2a^2 + 6 = 4."),
        mc("u11_n2_q9", "Isbot masalasi (p. 75, Ex 7b): Ifoda qiymati a ga bog‘liq emas. Qiymatini toping:", "(a^2 - 3)^2 - (a - 2)(a^2 + 4)(a + 2) - 6(5 - a^2)", "-5", ["5", "-25", "11"], "(a^4 - 6a^2 + 9) - (a^4 - 16) - 30 + 6a^2 = 9 + 16 - 30 = -5."),
        mc("u11_n2_q10", "Ifoda qiymati y ga bog‘liq emas. O‘zgarmas sonni toping (p. 75, Ex 7):", "(y - 3)(y^2 + 9)(y + 3) - (y^2 - 1)^2 - 2y^2", "-82", ["-80", "82", "-19"], "(y^4 - 81) - (y^4 - 2y^2 + 1) - 2y^2 = -81 - 1 = -82.")
      ]
    },
    {
      id: "11-3",
      title: "Ko‘p bosqichli ajratish: GCF + Formula",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u11_n3_q1", "Avval umumiy ko‘paytuvchini chiqarib to‘liq ajrating (p. 76, Ex 9a):", "5x^2 - 5y^2", "5(x - y)(x + y)", ["5(x^2 - y^2)", "5(x - y)^2", "(5x - 5y)(x + y)"], "5(x^2 - y^2) = 5(x - y)(x + y)."),
        mc("u11_n3_q2", "To‘liq ajrating (p. 76, Ex 9f):", "75 - 27c^2", "3(5 - 3c)(5 + 3c)", ["3(25 - 9c^2)", "3(5 - 3c)^2", "(5 - 3c)(5 + 3c)"], "3(25 - 9c^2) = 3(5 - 3c)(5 + 3c)."),
        mc("u11_n3_q3", "To‘liq ajrating (p. 76, Ex 10a):", "a^3 - a", "a(a - 1)(a + 1)", ["a(a^2 - 1)", "a(a - 1)^2", "(a^2 - a)(a + 1)"], "a(a^2 - 1) = a(a - 1)(a + 1)."),
        mc("u11_n3_q4", "To‘liq ajrating (p. 76, Ex 10m):", "p^4 - 16", "(p - 2)(p + 2)(p^2 + 4)", ["(p^2 - 4)(p^2 + 4)", "(p - 2)^2(p + 2)^2", "(p^2 - 4)^2"], "(p^2 - 4)(p^2 + 4) = (p - 2)(p + 2)(p^2 + 4)."),
        mc("u11_n3_q5", "To‘liq ajrating (p. 76, Ex 11a):", "3x^2 + 6xy + 3y^2", "3(x + y)^2", ["3(x^2 + 2xy + y^2)", "3(x - y)(x + y)", "(3x + 3y)^2"], "3(x^2 + 2xy + y^2) = 3(x + y)^2."),
        mc("u11_n3_q6", "To‘liq ajrating (p. 76, Ex 11e):", "45x + 30ax + 5a^2x", "5x(3 + a)^2", ["5x(9 + 6a + a^2)", "5(3 + ax)^2", "5x(3 - a)^2"], "5x(a^2 + 6a + 9) = 5x(3 + a)^2."),
        mc("u11_n3_q7", "To‘liq ajrating (p. 76, Ex 12b):", "7a^3 + 7b^3", "7(a + b)(a^2 - ab + b^2)", ["7(a + b)(a^2 + ab + b^2)", "7(a - b)(a^2 + ab + b^2)", "7(a + b)^3"], "7(a^3 + b^3) = 7(a + b)(a^2 - ab + b^2)."),
        mc("u11_n3_q8", "To‘liq ajrating (p. 76, Ex 12d):", "16x^3 - 2", "2(2x - 1)(4x^2 + 2x + 1)", ["2(8x^3 - 1)", "2(2x + 1)(4x^2 - 2x + 1)", "2(2x - 1)^3"], "2(8x^3 - 1) = 2(2x - 1)(4x^2 + 2x + 1)."),
        mc("u11_n3_q9", "To‘liq ajrating (p. 76, Ex 12g):", "y^3 + y^6", "y^3(1 + y)(1 - y + y^2)", ["y^3(1 + y^3)", "y^3(1 + y)^3", "y^3(1 - y)(1 + y + y^2)"], "y^3(1 + y^3) = y^3(1 + y)(1 - y + y^2)."),
        mc("u11_n3_q10", "To‘liq ajrating (p. 76, Ex 14): x^6 - y^6 ifodani to‘liq ajratishda nechta ko‘paytuvchi hosil bo‘ladi?", "x^6 - y^6", "(x - y)(x + y)(x^2 - xy + y^2)(x^2 + xy + y^2)", ["(x^3 - y^3)(x^3 + y^3)", "(x^2 - y^2)(x^4 + x^2y^2 + y^4)", "(x - y)^3(x + y)^3"], "(x^3-y^3)(x^3+y^3) ni oxirigacha ajratsak 4 ta chiziqli va kvadratik ko‘paytuvchi chiqadi.")
      ]
    },
    {
      id: "11-4",
      title: "Guruhlash usuli (Chuqurlashtirilgan) & Tenglamalar",
      subtitle: "4-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u11_n4_q1", "Guruhlab ajrating (p. 77, Ex 15.6):", "60 + 6ab - 30b - 12a", "6(a - 5)(b - 2)", ["6(5 + b)(2 - a)", "6(5 - b)(2 - a)", "6(a + 5)(b - 2)"], "6b(a - 5) - 12(a - 5) = 6(a - 5)(b - 2)."),
        mc("u11_n4_q2", "Guruhlab ajrating (p. 77, Ex 15.7):", "-abc - 5ac - 4ab - 20a", "-a(b + 5)(c + 4)", ["a(b - 5)(c + 4)", "-a(b + 4)(c + 5)", "-a(b - 5)(c - 4)"], "-a[c(b + 5) + 4(b + 5)] = -a(b + 5)(c + 4)."),
        mc("u11_n4_q3", "Guruhlab ajrating (p. 77, Ex 15.8):", "a^3 + a^2b + a^2 + ab", "a(a + 1)(a + b)", ["a^2(a + b)", "a(a - 1)(a + b)", "(a^2 + a)(a + b)"], "a^2(a + b) + a(a + b) = a(a + 1)(a + b)."),
        mc("u11_n4_q4", "Guruhlab ajrating (p. 77, Ex 15.11):", "ac^4 - c^4 + ac^3 - c^3", "c^3(a - 1)(c + 1)", ["c^3(a + 1)(c - 1)", "c^3(a - 1)(c - 1)", "c^4(a - 1)"], "c^4(a - 1) + c^3(a - 1) = c^3(a - 1)(c + 1)."),
        mc("u11_n4_q5", "Guruhlab ajrating (p. 77, Ex 15.15):", "p^2 - x^2 + 6x - 9", "(p - x + 3)(p + x - 3)", ["(p - x - 3)(p + x + 3)", "(p - (x + 3))(p + x + 3)", "(p - x + 3)^2"], "p^2 - (x^2 - 6x + 9) = p^2 - (x - 3)^2 = (p - x + 3)(p + x - 3)."),
        mc("u11_n4_q6", "Guruhlab ajrating (p. 77, Ex 15.17):", "x^2 + 2xy + y^2 - m^2", "(x + y - m)(x + y + m)", ["(x - y - m)(x - y + m)", "(x + y - m)^2", "(x + m)(y - m)"], "(x + y)^2 - m^2 = (x + y - m)(x + y + m)."),
        mc("u11_n4_q7", "Guruhlab ajrating (p. 77, Ex 15.20):", "9 - c^2 + a^2 - 6a", "(a - 3 - c)(a - 3 + c)", ["(a + 3 - c)(a + 3 + c)", "(3 - c - a)(3 + c + a)", "(a - 3 - c)^2"], "(a^2 - 6a + 9) - c^2 = (a - 3)^2 - c^2 = (a - 3 - c)(a - 3 + c)."),
        mc("u11_n4_q8", "Guruhlab ajrating (p. 77, Ex 15.21):", "x^2 - y^2 - x - y", "(x + y)(x - y - 1)", ["(x - y)(x + y - 1)", "(x + y)(x - y + 1)", "(x - y - 1)^2"], "(x - y)(x + y) - (x + y) = (x + y)(x - y - 1)."),
        mc("u11_n4_q9", "Tenglamaning barcha ildizlarini toping (p. 77, Ex 16b):", "9x - x^3 = 0", "-3,\\; 0,\\; 3", ["0,\\; 3", "-3,\\; 3", "-9,\\; 0,\\; 9"], "x(3 - x)(3 + x) = 0 => x = -3, 0, 3."),
        mc("u11_n4_q10", "Tenglamani yeching (p. 77, Ex 16d):", "5x^4 - 20x^2 = 0", "-2,\\; 0,\\; 2", ["0,\\; 2", "-4,\\; 0,\\; 4", "-2,\\; 2"], "5x^2(x - 2)(x + 2) = 0 => x = -2, 0, 2.")
      ]
    },
    {
      id: "11-5",
      title: "Soddalashtirish Lug‘ati & Unit 11 Sinov",
      subtitle: "5-bosqich • Lug‘at & Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 30,
      questions: [
        gl("u11_n5_q1", "Atamalarni juftlang (p. 77):", [
          { en: "cancel", uz: "qisqartirish" },
          { en: "combine", uz: "birlashtirish" },
          { en: "equivalent form", uz: "teng kuchli ko‘rinish" },
          { en: "lowest terms", uz: "eng sodda ko‘rinish" }
        ], "Lowest terms — qisqarmas eng sodda ko‘rinish."),
        gl("u11_n5_q2", "Atamalarni juftlang (p. 77):", [
          { en: "grouping", uz: "guruhlash" },
          { en: "numerical value", uz: "son qiymat" },
          { en: "reduce", uz: "kamaytirish" },
          { en: "simplification", uz: "soddalashtirish" }
        ], "Grouping — hadlarni juftlab guruhlash."),
        mc("u11_n5_q3", "To‘liq ajrating (p. 76, Ex 10o):", "y^8 - 1", "(y - 1)(y + 1)(y^2 + 1)(y^4 + 1)", ["(y^4 - 1)(y^4 + 1)", "(y^2 - 1)(y^2 + 1)(y^4 + 1)", "(y - 1)^4(y + 1)^4"], "(y^4 - 1)(y^4 + 1) = (y^2 - 1)(y^2 + 1)(y^4 + 1) = (y - 1)(y + 1)(y^2 + 1)(y^4 + 1)."),
        mc("u11_n5_q4", "To‘liq ajrating (p. 76, Ex 11f):", "18cx^2 - 24cx + 8c", "2c(3x - 2)^2", ["2c(9x^2 - 12x + 4)", "2c(3x + 2)^2", "2(3cx - 2)^2"], "2c(9x^2 - 12x + 4) = 2c(3x - 2)^2."),
        mc("u11_n5_q5", "To‘liq ajrating (p. 76, Ex 12c):", "1000a^9m^3 - a^9n^3", "a^9(10m - n)(100m^2 + 10mn + n^2)", ["a^9(1000m^3 - n^3)", "a^9(10m + n)(100m^2 - 10mn + n^2)", "a^3(10m - n)^3"], "a^9(1000m^3 - n^3) = a^9(10m - n)(100m^2 + 10mn + n^2)."),
        mc("u11_n5_q6", "To‘liq ajrating (p. 76, Ex 15.3):", "8a^3 - 8b^3", "8(a - b)(a^2 + ab + b^2)", ["8(a - b)^3", "8(a + b)(a^2 - ab + b^2)", "8(a - b)(a^2 - ab + b^2)"], "8(a^3 - b^3) = 8(a - b)(a^2 + ab + b^2)."),
        mc("u11_n5_q7", "Guruhlab ajrating (p. 77, Ex 15.10):", "-5xy - 40y - 15x - 120", "-5(x + 8)(y + 3)", ["5(x + 8)(y + 3)", "-5(x - 8)(y + 3)", "-5(x + 8)(y - 3)"], "-5[y(x + 8) + 3(x + 8)] = -5(x + 8)(y + 3)."),
        mc("u11_n5_q8", "Tenglamani yeching (p. 77, Ex 16c):", "x^3 + x^2 = 0", "-1,\\; 0", ["0,\\; 1", "-1,\\; 1", "\\text{Faqat } 0"], "x^2(x + 1) = 0 => x = 0 yoki x = -1."),
        mc("u11_n5_q9", "Tenglamani yeching (p. 77, Ex 16e):", "x^3 + x = 0", "0", ["-1,\\; 0,\\; 1", "-1,\\; 0", "0,\\; 1"], "x(x^2 + 1) = 0; x^2 + 1 > 0 bo‘lgani uchun yagona haqiqiy ildiz x = 0."),
        mc("u11_n5_q10", "Soddalashtiring (p. 75, Ex 4f):", "(x^2 - 3x)^2 - x(5 - x)(x + 5) - 5x(2x^3 - 5)", "-9x^4 - 5x^3 + 9x^2", ["x^4 - 5x^3 + 9x^2", "-9x^4 - 7x^3 + 9x^2", "-9x^4 - 5x^3 + 9x^2 + 50x"], "(x^4 - 6x^3 + 9x^2) + x^3 - 25x - 10x^4 + 25x = -9x^4 - 5x^3 + 9x^2.")
      ]
    }
  ]
};


// --- src/data/world2/unit12.js ---

const unit12Data = {
  id: 12,
  worldId: 2,
  title: "Unit 12: Operations with Algebraic Fractions",
  titleUz: "Algebraik Kasrlar Bilan Amallar",
  desc: "Kasrlarni qisqartirish, umumiy ko‘paytuvchi va formulalar bilan qisqartirish, LCD umumiy maxraj hamda kasr amallari (Kitob 80–81 betlar)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#7c3aed] to-[#4f46e5]",
  lessons: [
    {
      id: "12-1",
      title: "Monomli va qavsli kasrlarni qisqartirish",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u12_n1_q1", "Algebraik kasrni qisqartiring (p. 80, Ex 1a):", "\\frac{6ab}{4a}", "\\frac{3b}{2}", ["\\frac{3ab}{2}", "\\frac{2b}{3}", "\\frac{3}{2a}"], "2a ga qisqartiramiz: 6ab / 4a = 3b / 2."),
        mc("u12_n1_q2", "Kasrni qisqartiring (p. 80, Ex 1e):", "\\frac{12a^4b^2}{18a^2b^3}", "\\frac{2a^2}{3b}", ["\\frac{2a^2}{3b^2}", "\\frac{3a^2}{2b}", "\\frac{2a}{3b}"], "6a^2b^2 ga qisqartiramiz => 2a^2 / (3b)."),
        mc("u12_n1_q3", "Kasrni qisqartiring (p. 80, Ex 1f):", "\\frac{25a^7bc^2}{125ac^3}", "\\frac{a^6b}{5c}", ["\\frac{a^6b}{5c^2}", "\\frac{5a^6b}{c}", "\\frac{a^7b}{5c}"], "25ac^2 ga qisqartirsak a^6b / (5c) qoladi."),
        mc("u12_n1_q4", "Kasrni qisqartiring (p. 80, Ex 1i):", "\\frac{2b(m - n)}{8b(m - n)(m - n)}", "\\frac{1}{4(m - n)}", ["\\frac{m - n}{4}", "\\frac{1}{4b(m - n)}", "\\frac{1}{6(m - n)}"], "2b(m - n) ga qisqartiramiz."),
        mc("u12_n1_q5", "Ishoraga e’tibor bering (p. 80, Ex 1k):", "\\frac{2(a - b)}{b - a}", "-2", ["2", "-\\frac{1}{2}", "2(a - b)"], "b - a = -(a - b) bo‘lgani uchun (a-b)/-(a-b) = -1 => -2."),
        mc("u12_n1_q6", "Qavsdan chiqarib qisqartiring (p. 80, Ex 2a):", "\\frac{3x + 3y}{6c}", "\\frac{x + y}{2c}", ["\\frac{x + 3y}{2c}", "\\frac{x + y}{3c}", "\\frac{x + y}{2}"], "\\frac{3(x + y)}{6c} = \\frac{x + y}{2c}."),
        mc("u12_n1_q7", "Qisqartiring (p. 80, Ex 2d):", "\\frac{12a - 3}{6a + 9}", "\\frac{4a - 1}{2a + 3}", ["\\frac{4a - 3}{2a + 3}", "\\frac{2a - 1}{a + 3}", "\\frac{4a - 1}{2a + 9}"], "Surat va maxrajdan 3 ni chiqaramiz: \\frac{3(4a - 1)}{3(2a + 3)}."),
        mc("u12_n1_q8", "Qisqartiring (p. 80, Ex 2e):", "\\frac{ac - bc}{ac + bc}", "\\frac{a - b}{a + b}", ["-1", "\\frac{a}{b}", "\\frac{c - b}{c + b}"], "c(a - b) / (c(a + b)) = (a - b) / (a + b)."),
        mc("u12_n1_q9", "Qisqartiring (p. 80, Ex 2h):", "\\frac{pq^3}{p^2q - pq^2}", "\\frac{q^2}{p - q}", ["\\frac{q}{p - q}", "\\frac{pq}{p - q}", "\\frac{q^2}{p + q}"], "\\frac{pq^3}{pq(p - q)} = \\frac{q^2}{p - q}."),
        mc("u12_n1_q10", "Ishora bilan qisqartiring (p. 80, Ex 2l):", "\\frac{x^2 - 2xy}{2y^2 - xy}", "-\\frac{x}{y}", ["\\frac{x}{y}", "-\\frac{y}{x}", "\\frac{x}{2y}"], "\\frac{x(x - 2y)}{y(2y - x)} = \\frac{x(x - 2y)}{-y(x - 2y)} = -\\frac{x}{y}.")
      ]
    },
    {
      id: "12-2",
      title: "GCF va Kvadratlar ayirmasi bilan qisqartirish",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u12_n2_q1", "Kasrni qisqartiring (p. 81, Ex 3a):", "\\frac{12x^2 - 30xy}{30x^2 - 12xy}", "\\frac{2x - 5y}{5x - 2y}", ["\\frac{2x + 5y}{5x + 2y}", "\\frac{x - 5y}{5x - y}", "-1"], "6x ni chiqaramiz: \\frac{6x(2x - 5y)}{6x(5x - 2y)} = \\frac{2x - 5y}{5x - 2y}."),
        mc("u12_n2_q2", "Qisqartiring (p. 81, Ex 3c):", "\\frac{3m^3 - 3m^2n}{3m^2n - 3m^3}", "-1", ["1", "\\frac{m}{n}", "-\\frac{m}{n}"], "Surat va maxraj bir-biriga qarama-qarshi: A / (-A) = -1."),
        mc("u12_n2_q3", "Qisqartiring (p. 81, Ex 3e):", "\\frac{a^2 - b^2}{a + b}", "a - b", ["a + b", "a - 1", "\\frac{1}{a - b}"], "\\frac{(a - b)(a + b)}{a + b} = a - b."),
        mc("u12_n2_q4", "Qisqartiring (p. 81, Ex 3f):", "\\frac{a - b}{a^2 - b^2}", "\\frac{1}{a + b}", ["a + b", "\\frac{1}{a - b}", "-\\frac{1}{a + b}"], "\\frac{a - b}{(a - b)(a + b)} = \\frac{1}{a + b}."),
        mc("u12_n2_q5", "Qisqartiring (p. 81, Ex 3g):", "\\frac{4c^2 - 9x^2}{2c - 3x}", "2c + 3x", ["2c - 3x", "4c + 9x", "-2c - 3x"], "\\frac{(2c - 3x)(2c + 3x)}{2c - 3x} = 2c + 3x."),
        mc("u12_n2_q6", "Qisqartiring (p. 81, Ex 3h):", "\\frac{25 - x^2}{5 - x}", "5 + x", ["5 - x", "x - 5", "-x - 5"], "\\frac{(5 - x)(5 + x)}{5 - x} = 5 + x."),
        mc("u12_n2_q7", "Ishoraga qarang (p. 81, Ex 4a):", "\\frac{8 - 3c}{9c^2 - 64}", "-\\frac{1}{3c + 8}", ["\\frac{1}{3c + 8}", "\\frac{1}{3c - 8}", "-\\frac{1}{3c - 8}"], "9c^2 - 64 = (3c - 8)(3c + 8); 8 - 3c = -(3c - 8) => -1/(3c + 8)."),
        mc("u12_n2_q8", "Qisqartiring (p. 81, Ex 4c):", "\\frac{2y^2 - 50}{25 - y^2}", "-2", ["2", "\\frac{2}{y + 5}", "-2(y + 5)"], "\\frac{2(y^2 - 25)}{-(y^2 - 25)} = -2."),
        mc("u12_n2_q9", "Qisqartiring (p. 81, Ex 4d):", "\\frac{5y - y^2}{25 - y^2}", "\\frac{y}{5 + y}", ["\\frac{y}{5 - y}", "-\\frac{y}{5 + y}", "\\frac{5}{5 + y}"], "\\frac{y(5 - y)}{(5 - y)(5 + y)} = \\frac{y}{5 + y}."),
        mc("u12_n2_q10", "Qisqartiring (p. 81, Ex 4f):", "\\frac{5a^3b + 5ab^3}{a^4 - b^4}", "\\frac{5ab}{a^2 - b^2}", ["\\frac{5ab}{a^2 + b^2}", "\\frac{5}{a - b}", "\\frac{5ab}{a + b}"], "\\frac{5ab(a^2 + b^2)}{(a^2 - b^2)(a^2 + b^2)} = \\frac{5ab}{a^2 - b^2}.")
      ]
    },
    {
      id: "12-3",
      title: "To‘liq kvadrat & Kublar bilan kasr qisqartirish",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u12_n3_q1", "Qisqartiring (p. 81, Ex 5a):", "\\frac{4y^2 - 4y + 1}{4y^2 - 1}", "\\frac{2y - 1}{2y + 1}", ["\\frac{2y + 1}{2y - 1}", "\\frac{1}{2y + 1}", "1"], "\\frac{(2y - 1)^2}{(2y - 1)(2y + 1)} = \\frac{2y - 1}{2y + 1}."),
        mc("u12_n3_q2", "Qisqartiring (p. 81, Ex 5b):", "\\frac{16a^2 - 1}{16a^2 - 8a + 1}", "\\frac{4a + 1}{4a - 1}", ["\\frac{4a - 1}{4a + 1}", "4a + 1", "\\frac{1}{4a - 1}"], "\\frac{(4a - 1)(4a + 1)}{(4a - 1)^2} = \\frac{4a + 1}{4a - 1}."),
        mc("u12_n3_q3", "Qisqartiring (p. 81, Ex 5c):", "\\frac{3a^2 - 6ab + 3b^2}{6a^2 - 6b^2}", "\\frac{a - b}{2(a + b)}", ["\\frac{a + b}{2(a - b)}", "\\frac{a - b}{2}", "\\frac{a - b}{a + b}"], "\\frac{3(a - b)^2}{6(a - b)(a + b)} = \\frac{a - b}{2(a + b)}."),
        mc("u12_n3_q4", "Qisqartiring (p. 81, Ex 5d):", "\\frac{50m^2 + 100mn + 50n^2}{15m^2 - 15n^2}", "\\frac{10(m + n)}{3(m - n)}", ["\\frac{10(m - n)}{3(m + n)}", "\\frac{10}{3}", "\\frac{5(m + n)}{3(m - n)}"], "\\frac{50(m + n)^2}{15(m - n)(m + n)} = \\frac{10(m + n)}{3(m - n)}."),
        mc("u12_n3_q5", "Qisqartiring (p. 81, Ex 5e):", "\\frac{1 - a^2}{(a - 1)^2}", "-\\frac{1 + a}{a - 1}", ["\\frac{1 + a}{a - 1}", "\\frac{1}{a - 1}", "-1"], "\\frac{(1 - a)(1 + a)}{(1 - a)^2} = \\frac{1 + a}{1 - a} = -\\frac{1 + a}{a - 1}."),
        mc("u12_n3_q6", "Kublar formulasi bilan qisqartiring (p. 81, Ex 6a):", "\\frac{a + b}{a^3 + b^3}", "\\frac{1}{a^2 - ab + b^2}", ["\\frac{1}{a^2 + ab + b^2}", "a^2 - ab + b^2", "\\frac{1}{(a + b)^2}"], "\\frac{a + b}{(a + b)(a^2 - ab + b^2)} = \\frac{1}{a^2 - ab + b^2}."),
        mc("u12_n3_q7", "Qisqartiring (p. 81, Ex 6b):", "\\frac{a^3 - 27}{a - 3}", "a^2 + 3a + 9", ["a^2 - 3a + 9", "a^2 + 9", "(a - 3)^2"], "\\frac{(a - 3)(a^2 + 3a + 9)}{a - 3} = a^2 + 3a + 9."),
        mc("u12_n3_q8", "Qisqartiring (p. 81, Ex 6c):", "\\frac{8c^3 - 1}{4c^2 + 2c + 1}", "2c - 1", ["2c + 1", "4c - 1", "\\frac{1}{2c - 1}"], "\\frac{(2c - 1)(4c^2 + 2c + 1)}{4c^2 + 2c + 1} = 2c - 1."),
        mc("u12_n3_q9", "Qisqartiring (p. 81, Ex 7a):", "\\frac{9c^2 - 16}{16 - 24c + 9c^2}", "\\frac{3c + 4}{3c - 4}", ["\\frac{3c - 4}{3c + 4}", "-\\frac{3c + 4}{3c - 4}", "1"], "\\frac{(3c - 4)(3c + 4)}{(3c - 4)^2} = \\frac{3c + 4}{3c - 4}."),
        mc("u12_n3_q10", "Qisqartiring (p. 81, Ex 7e):", "\\frac{25b - 49b^3}{49b^3 - 70b^2 + 25b}", "-\\frac{5 + 7b}{7b - 5}", ["\\frac{5 + 7b}{7b - 5}", "\\frac{5 - 7b}{7b + 5}", "-1"], "\\frac{b(5 - 7b)(5 + 7b)}{b(7b - 5)^2} = -\\frac{5 + 7b}{7b - 5}.")
      ]
    },
    {
      id: "12-4",
      title: "Darajali kasrlar & Eng kichik umumiy maxraj (LCD)",
      subtitle: "4-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u12_n4_q1", "Daraja xossalari bilan qisqartiring (p. 81, Ex 8b):", "\\frac{b^n}{b^{n-3}}", "b^3", ["b^{-3}", "b^{2n-3}", "3"], "b^{n - (n - 3)} = b^3."),
        mc("u12_n4_q2", "Qisqartiring (p. 81, Ex 8c):", "\\frac{a^m b^{m+n}}{a^m b^n}", "b^m", ["a^m b^m", "b^n", "a^m"], "\\frac{a^m b^m b^n}{a^m b^n} = b^m."),
        mc("u12_n4_q3", "Darajali kasrni qisqartiring (p. 81, Ex 8d):", "\\frac{30a^{2n-1}b^{2n+2}}{25a^{n+2}b^{3n+2}}", "\\frac{6a^{n-3}}{5b^n}", ["\\frac{6a^{n+1}}{5b^n}", "\\frac{5a^{n-3}}{6b^n}", "\\frac{6a^{3n-1}}{5b^{5n}}"], "30/25 = 6/5; (2n-1)-(n+2) = n - 3; (2n+2)-(3n+2) = -n."),
        mc("u12_n4_q4", "Umumiy maxraj (LCD) toping (p. 81, Ex 9d):", "\\frac{a}{b} \\text{ va } \\frac{a}{2b} \\text{ ning LCD si:}", "2b", ["b", "2b^2", "ab"], "b va 2b ning eng kichik umumiy maxraji 2b."),
        mc("u12_n4_q5", "Umumiy maxrajga keltiring (p. 81, Ex 9e):", "\\frac{x}{2y} \\text{ va } \\frac{x}{3y} \\text{ ning LCD si:}", "6y", ["5y", "6y^2", "3y"], "EKUK(2y, 3y) = 6y."),
        mc("u12_n4_q6", "LCD toping (p. 81, Ex 9g):", "\\frac{3}{4a},\\; \\frac{1}{5b},\\; \\frac{7}{20ab} \\text{ larning LCD si:}", "20ab", ["400a^2b^2", "20a^2b^2", "40ab"], "EKUK(4, 5, 20) = 20, barcha harflar max darajasi a·b => 20ab."),
        mc("u12_n4_q7", "LCD toping (p. 81, Ex 9h):", "\\frac{3x}{4y},\\; \\frac{6}{xy},\\; \\frac{4y}{3x} \\text{ larning LCD si:}", "12xy", ["12x^2y^2", "7xy", "12y"], "EKUK(4y, xy, 3x) = 12xy."),
        mc("u12_n4_q8", "LCD toping (p. 81, Ex 9i):", "\\frac{7}{a^2} \\text{ va } \\frac{8}{a^3} \\text{ ning LCD si:}", "a^3", ["a^5", "a^2", "a^6"], "Eng katta daraja olinadi: a^3."),
        mc("u12_n4_q9", "LCD toping (p. 81, Ex 9j):", "\\frac{3a}{4b} \\text{ va } \\frac{5}{6b} \\text{ ning LCD si:}", "12b", ["24b", "12b^2", "6b"], "EKUK(4, 6) = 12 va umumiy harf b => 12b."),
        mc("u12_n4_q10", "Umumiy maxrajga keltiring (p. 81, Ex 10b):", "3b \\text{ ni maxraji } 2b \\text{ bo‘lgan kasrga aylantiring:}", "\\frac{6b^2}{2b}", ["\\frac{3b^2}{2b}", "\\frac{6b}{2b}", "\\frac{3b}{2b}"], "3b = \\frac{3b \\cdot 2b}{2b} = \\frac{6b^2}{2b}.")
      ]
    },
    {
      id: "12-5",
      title: "Algebraik kasrlarni qo‘shish, ayirish, ko‘paytirish, bo‘lish",
      subtitle: "5-bosqich • Katta Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u12_n5_q1", "Kasrlarni qo‘shing (p. 80, Key Idea):", "\\frac{2}{x} + \\frac{3}{x - 1}", "\\frac{5x - 2}{x(x - 1)}", ["\\frac{5x + 2}{x(x - 1)}", "\\frac{5}{2x - 1}", "\\frac{5x - 3}{x(x - 1)}"], "\\frac{2(x - 1) + 3x}{x(x - 1)} = \\frac{5x - 2}{x(x - 1)}."),
        mc("u12_n5_q2", "Kasrlarni ayiring (p. 80, Rules):", "\\frac{1}{x - 2} - \\frac{1}{x + 2}", "\\frac{4}{x^2 - 4}", ["\\frac{2x}{x^2 - 4}", "-\\frac{4}{x^2 - 4}", "\\frac{4}{x^2 + 4}"], "\\frac{(x + 2) - (x - 2)}{x^2 - 4} = \\frac{4}{x^2 - 4}."),
        mc("u12_n5_q3", "Qo‘shishni bajaring (p. 80, Example 1):", "\\frac{1}{x} + \\frac{2}{x + 3}", "\\frac{3x + 3}{x(x + 3)}", ["\\frac{3}{2x + 3}", "\\frac{3x + 2}{x(x + 3)}", "\\frac{x + 5}{x(x + 3)}"], "\\frac{(x + 3) + 2x}{x(x + 3)} = \\frac{3x + 3}{x(x + 3)}."),
        mc("u12_n5_q4", "Ayirishni bajaring (p. 80, Example 2):", "\\frac{3}{x - 1} - \\frac{2}{x + 1}", "\\frac{x + 5}{x^2 - 1}", ["\\frac{x + 1}{x^2 - 1}", "\\frac{x - 5}{x^2 - 1}", "\\frac{5x + 1}{x^2 - 1}"], "\\frac{3(x + 1) - 2(x - 1)}{x^2 - 1} = \\frac{3x + 3 - 2x + 2}{x^2 - 1} = \\frac{x + 5}{x^2 - 1}."),
        mc("u12_n5_q5", "Ko‘paytirishni bajaring (p. 80, Example 3):", "\\frac{2x}{x - 3} \\cdot \\frac{x + 1}{4}", "\\frac{x(x + 1)}{2(x - 3)}", ["\\frac{2x(x + 1)}{x - 3}", "\\frac{x + 1}{2(x - 3)}", "\\frac{x(x - 1)}{2(x - 3)}"], "2 bilan 4 qisqaradi => \\frac{x(x + 1)}{2(x - 3)}."),
        mc("u12_n5_q6", "Bo‘lishni bajaring (p. 80, Example 4):", "\\frac{3x}{x + 2} : \\frac{x - 1}{5}", "\\frac{15x}{(x + 2)(x - 1)}", ["\\frac{3x(x - 1)}{5(x + 2)}", "\\frac{15x}{x + 1}", "\\frac{3x}{5(x + 2)(x - 1)}"], "Ikkinchi kasrni teskari aylantirib ko‘paytiramiz: \\frac{3x}{x+2} \\cdot \\frac{5}{x-1}."),
        fb("u12_n5_q7", "Qo‘shish qoidasini to‘ldiring (p. 80):", "\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{", "bd", "}", ["bd", "b + d", "b - d", "ac"], "Umumiy maxraj bd ga keltiriladi."),
        mc("u12_n5_q8", "LCD qoidasi (p. 80): x + a va x + b ikkihadlarning umumiy maxraji (LCD) nima?", "\\text{LCD}(x + a,\\; x + b)", "(x + a)(x + b)", ["x + a + b", "x^2 + ab", "(x + a)^2"], "O‘zaro tub ikkihadlar ko‘paytmasi olinadi."),
        mc("u12_n5_q9", "Murakkab ayirish (p. 80):", "\\frac{x}{x^2 - 9} - \\frac{1}{x + 3}", "\\frac{3}{(x - 3)(x + 3)}", ["\\frac{x - 1}{x^2 - 9}", "\\frac{x + 3}{x^2 - 9}", "-\\frac{3}{x^2 - 9}"], "\\frac{x - (x - 3)}{(x - 3)(x + 3)} = \\frac{3}{x^2 - 9}."),
        gl("u12_n5_q10", "Kasr amallari terminlarini juftlang (p. 80):", [
          { en: "algebraic fraction", uz: "algebraik kasr" },
          { en: "common denominator", uz: "umumiy maxraj" },
          { en: "numerator", uz: "surat" },
          { en: "denominator", uz: "maxraj" }
        ], "LCD — eng kichik umumiy maxraj (Lowest Common Denominator).")
      ]
    }
  ]
};


// --- src/data/world2/world2Registry.js ---

const world2Units = [
  unit8Data,
  unit9Data,
  unit10Data,
  unit11Data,
  unit12Data
];


  if (typeof window !== 'undefined') {
    window.__DUOMATH_WORLD2_UNITS__ = world2Units;
  }
})();
