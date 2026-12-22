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
  GREEN: '#2563eb',
  GREEN_DARK: '#1d4ed8',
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
    "Mixture of fractions and decimals: Find the value of the expression in the simplest common fraction form:",
    "\\frac{11}{25} \\cdot 40\\% + 0.35 \\cdot \\frac{2}{7}",
    "\\frac{69}{250}",
    ["\\frac{27}{100}", "\\frac{71}{250}", "\\frac{33}{125}"],
    "40% = 2/5 => 11/25 · 2/5 = 22/125. 0.35 = 7/20 => 7/20 · 2/7 = 1/10. Sum: 44/250 + 25/250 = 69/250."
  ),
  mc(
    "pro_q2",
    "Mixed Fraction Percent: Find 16% of 2 3/8 in simplest fraction form:",
    "16\\% \\text{ of } 2\\frac{3}{8} = ?",
    "\\frac{19}{50}",
    ["\\frac{19}{25}", "\\frac{38}{125}", "\\frac{17}{50}"],
    "2 3/8 = 19/8; 16% = 16/100 = 4/25. Multiplication: (19/8) · (4/25) = 19/50."
  ),
  mc(
    "pro_q3",
    "Sequential interest trap: The price of the product is first increased by 25%, and then the new price is reduced by 20%. How has it changed from the original price?",
    "100\\% \\xrightarrow{+25\\%} \\dots \\xrightarrow{-20\\%} ?",
    "\\text{Unchanged (}0\\%\\text{)}",
    ["5\\% \\text{ increased}", "5\\% \\text{ Toast}", "4\\% \\text{ Toast}"],
    "1.25 · 0.80 = 1.00 — that is, it was equal to exactly 100% of the initial price."
  ),
  mc(
    "pro_q4",
    "Two-step percentage: The price of the book is first increased by 30%, then the new price is discounted by 30%. What percentage is the final price less than the original price?",
    "P \\xrightarrow{+30\\%} \\dots \\xrightarrow{-30\\%} ?",
    "9\\%",
    ["0\\%", "6\\%", "12\\%"],
    "1.30 · 0.70 = 0.91 => 100% - 91% = 9% less."
  ),
  mc(
    "pro_q5",
    "Two-step reverse interest: The jacket was first discounted by 20%, then the rest of the price was discounted by another 15%, and sold for $102. Find the original price of the jacket:",
    "x \\cdot 0.80 \\cdot 0.85 = 102 \\implies x = ?",
    "\\$150",
    ["\\$140", "\\$160", "\\$157"],
    "0.80 · 0.85 = 0.68. x = 102 / 0.68 = $150."
  ),
  mc(
    "pro_q6",
    "Decimal Reverse Percentage: A number reduced by 37.5% yields 75. Find 2/3 of that original number:",
    "x - 37.5\\%\\,x = 75 \\implies \\frac{2}{3}x = ?",
    "80",
    ["120", "75", "90"],
    "37.5% = 3/8 => remainder 5/8 x = 75 => x = 120. 2/3 of it: (2/3)·120 = 80."
  ),
  mc(
    "pro_q7",
    "Relative Percentage Trap: If number A is 25% greater than number B, by what percentage is number B less than number A?",
    "A = 1.25B \\implies B = A - ?\\%\\,A",
    "20\\%",
    ["25\\%", "15\\%", "30\\%"],
    "B = 100, A = 125. The difference is 25; In relation to A: (25 / 125) · 100% = 20%."
  ),
  mc(
    "pro_q8",
    "Mixing percentage: 50 g of pure salt was added to 200 g of 15% salt solution. Find the percentage of salt in the new solution:",
    "\\frac{200 \\cdot 0.15 + 50}{200 + 50} \\cdot 100\\%",
    "32\\%",
    ["40\\%", "35\\%", "28\\%"],
    "First, salt: 200 · 0.15 = 30 g. After adding: 80 g of salt / 250 g of solution = 32/100 = 32%."
  ),
  mc(
    "pro_q9",
    "Fractions and Percentages Word Problem: The student first read 2/5 of the book, then 25% of the rest. 90 pages left unread. How many pages in the book?",
    "\\frac{3}{5}x \\cdot (1 - 0.25) = 90 \\implies x = ?",
    "200",
    ["180", "225", "240"],
    "75% of the remaining 3/5 (ie 3/4 · 3/5 = 9/20) equals 90 pages => x = 90 · 20 / 9 = 200."
  ),
  mc(
    "pro_q10",
    "Inverse Tax and Discount Problem: After adding 12% tax to the price of the item and then giving the 25% discount, the price is $420. Find the original price:",
    "x \\cdot 1.12 \\cdot 0.75 = 420 \\implies x = ?",
    "\\$500",
    ["\\$480", "\\$490", "\\$520"],
    "1.12 · (3/4) = 0.84. x = 420 / 0.84 = $500."
  )
];

const proPart2Questions = [
  mc(
    "pro_q11",
    "30°-60°-90° triangle: In a right-angled triangle, the leg opposite the 60° angle is 12 cm. Find the length of the hypotenuse:",
    "\\angle A = 60^\\circ,\\; a = 12\\text{ sm} \\implies c = ?",
    "8\\sqrt{3}\\text{ sm}",
    ["24\\text{ sm}", "6\\sqrt{3}\\text{ sm}", "12\\sqrt{3}\\text{ sm}"],
    "Leg opposite 60° = k√3 = 12 => k = 12/√3 = 4√3. Hypotenuse = 2k = 8√3 cm."
  ),
  mc(
    "pro_q12",
    "Surface of a special triangle: Find the surface of a right triangle with a hypotenuse of 16 cm and an angle of 30°:",
    "c = 16,\\; \\angle = 30^\\circ \\implies S = ?",
    "32\\sqrt{3}\\text{ sm}^2",
    ["64\\sqrt{3}\\text{ sm}^2", "16\\sqrt{3}\\text{ sm}^2", "32\\text{ sm}^2"],
    "Opposite 30° = 8 cm, second leg = 8√3 cm. Area = (8 · 8√3)/2 = 32√3 cm²."
  ),
  mc(
    "pro_q13",
    "45°-45°-90° triangle: The hypotenuse of an equilateral right triangle is 10 cm. Find his face:",
    "c = 10\\text{ sm},\\; \\angle = 45^\\circ \\implies S = ?",
    "25\\text{ sm}^2",
    ["50\\text{ sm}^2", "25\\sqrt{2}\\text{ sm}^2", "20\\text{ sm}^2"],
    "Quotient = 10/√2 = 5√2. Area = (5√2 · 5√2)/2 = 50/2 = 25 cm²."
  ),
  mc(
    "pro_q14",
    "Ladder slide (2-step Pythagorean): A 13 m ladder leans against a wall at a height of 12 m. If the upper end slides down 7 m, how many additional meters does the lower end slide from the wall?",
    "13^2 - 12^2 = x_1^2 \\to 13^2 - 5^2 = x_2^2 \\implies x_2 - x_1 = ?",
    "7\\text{ m}",
    ["5\\text{ m}", "12\\text{ m}", "6\\text{ m}"],
    "First bottom distance = √(169 - 144) = 5 m. Then the height is 12 - 7 = 5 m => new distance = √(169 - 25) = 12 m. Displacement = 12 - 5 = 7 m!"
  ),
  mc(
    "pro_q15",
    "Algebraic Pythagoras: Find the perimeter of a right triangle with legs x and (x + 7), hypotenuse (x + 8):",
    "x^2 + (x + 7)^2 = (x + 8)^2 \\implies P = ?",
    "30",
    ["24", "36", "28"],
    "x^2 + x^2 + 14x + 49 = x^2 + 16x + 64 => x^2 - 2x - 15 = 0 => x = 5. Sides: 5, 12, 13 => Perimeter = 30."
  ),
  mc(
    "pro_q16",
    "Hypotenuse height: Find the hypotenuse height of a right triangle with sides 15 cm and 20 cm:",
    "h = \\frac{a \\cdot b}{c} = ?",
    "12\\text{ sm}",
    ["10\\text{ sm}", "12.5\\text{ sm}", "14\\text{ sm}"],
    "Hypotenuse c = √(15² + 20²) = 25 cm. Height h = (15 · 20)/25 = 12 cm."
  ),
  mc(
    "pro_q17",
    "Euclid's theorem: The height dropped from the right angle divides the hypotenuse into sections of 9 cm and 16 cm. Find the small cat:",
    "a = \\sqrt{p \\cdot c},\\; p = 9,\\; q = 16",
    "15\\text{ sm}",
    ["12\\text{ sm}", "20\\text{ sm}", "13\\text{ sm}"],
    "Hypotenuse c = 9 + 16 = 25 cm. Small side a = √(9 · 25) = 15 cm."
  ),
  mc(
    "pro_q18",
    "Proportional angles: The acute angles of a right triangle are in the ratio 2 : 3. How many degrees is the larger acute angle greater than the smaller one?",
    "2k + 3k = 90^\\circ \\implies 3k - 2k = ?",
    "18^\\circ",
    ["36^\\circ", "54^\\circ", "20^\\circ"],
    "5k = 90° => k = 18°. The larger angle is 54°, the smaller one is 36°, the difference is 18°."
  ),
  mc(
    "pro_q19",
    "Chained Pythagoras: In △ABC with ∠C = 90°, AC = 6, BC = 8. Then ∠ABD = 90° and BD = 24. Find the length of segment AD:",
    "AD = \\sqrt{6^2 + 8^2 + 24^2} = ?",
    "26",
    ["25", "28", "30"],
    "AB = √(36 + 64) = 10. Then AD = √(10² + 24²) = √676 = 26."
  ),
  mc(
    "pro_q20",
    "Hypotenuse through the area: Find the hypotenuse of a right triangle with a ratio of 3 : 4 legs and an area of ​​54 cm²:",
    "\\frac{1}{2}(3k)(4k) = 54 \\implies c = ?",
    "15\\text{ sm}",
    ["12\\text{ sm}", "20\\text{ sm}", "18\\text{ sm}"],
    "6k² = 54 => k² = 9 => k = 3. Legs 9 and 12 => hypotenuse 5k = 15 cm."
  )
];

const proPart3Questions = [
  mc(
    "pro_q21",
    "Book p. 73 / Algebraic fractions: Do division and reduction:",
    "\\frac{x^3 - 8}{x^2 - 4} : \\frac{x^2 + 2x + 4}{x^2 + 4x + 4}",
    "x + 2",
    ["x - 2", "\\frac{x + 2}{x - 2}", "x^2 + 2x + 4"],
    "\\frac{(x-2)(x^2+2x+4)}{(x-2)(x+2)} \\cdot \\frac{(x+2)^2}{x^2+2x+4} = x + 2."
  ),
  mc(
    "pro_q22",
    "Book p. 80–81 / Three-decimal operations: Simplify the expression:",
    "\\frac{2}{x - 1} - \\frac{3}{x + 1} + \\frac{x + 5}{x^2 - 1}",
    "\\frac{10}{x^2 - 1}",
    ["\\frac{2x + 10}{x^2 - 1}", "\\frac{4}{x^2 - 1}", "\\frac{10}{x - 1}"],
    "\\frac{2(x+1) - 3(x-1) + x + 5}{x^2 - 1} = \\frac{2x + 2 - 3x + 3 + x + 5}{x^2 - 1} = \\frac{10}{x^2 - 1}."
  ),
  mc(
    "pro_q23",
    "Book p. 74 / Decimal cube expression: Find the value of:",
    "x - \\frac{3}{x} = 4 \\implies x^3 - \\frac{27}{x^3} = ?",
    "100",
    ["64", "76", "28"],
    "x^3 - 27/x^3 = (x - 3/x)^3 + 3·x·(3/x)(x - 3/x) = 64 + 9·4 = 100."
  ),
  mc(
    "pro_q24",
    "Book p. 69 / Difference of degrees and squares: find the product ab:",
    "\\frac{3^{(a+b)^2}}{3^{(a-b)^2}} = 81^3 \\implies ab = ?",
    "3",
    ["4", "6", "12"],
    "3^{(a+b)^2 - (a-b)^2} = 3^{4ab}. 81^3 = (3^4)^3 = 3^{12} => 4ab = 12 => ab = 3."
  ),
  mc(
    "pro_q25",
    "Book p. 79 / Higher order fraction: Simplify:",
    "\\frac{x^6 - 1}{x^2 - 1} - x^4",
    "x^2 + 1",
    ["x^2 - 1", "1", "x^4 + 1"],
    "x^6 - 1 = (x^2 - 1)(x^4 + x^2 + 1) => division x^4 + x^2 + 1; Subtracting x^4 leaves x^2 + 1."
  ),
  mc(
    "pro_q26",
    "Book p. 62 / Level 5 Equation: Find (2x + 7)²:",
    "x^5 + 5x^4 + 10x^3 + 10x^2 + 5x + 1 = -32 \\implies (2x + 7)^2 = ?",
    "1",
    ["9", "25", "-1"],
    "(x + 1)^5 = -32 = (-2)^5 => x + 1 = -2 => x = -3 => (2(-3) + 7)^2 = 1^2 = 1."
  ),
  mc(
    "pro_q27",
    "Book p. 68 / Fraction of the difference of squares: Calculate the value:",
    "\\frac{65^2 - 35^2}{55^2 - 45^2}",
    "3",
    ["2", "4", "1.5"],
    "Sum: (65-35)(65+35) = 30 · 100. Denominator: (55-45)(55+45) = 10 · 100. Ratio = 30/10 = 3."
  ),
  mc(
    "pro_q28",
    "Book p. 77 / Grouping Fractions: Reduce the fraction:",
    "\\frac{p^2 - x^2 + 6x - 9}{p + x - 3}",
    "p - x + 3",
    ["p + x + 3", "p - x - 3", "p + x - 3"],
    "p^2 - (x - 3)^2 = (p - x + 3)(p + x - 3). When reduced by the denominator, p - x + 3 remains."
  ),
  mc(
    "pro_q29",
    "Book p. 81 / Signed square fraction: Reduce the fraction:",
    "\\frac{4a^2 - 12ab + 9b^2}{9b^2 - 4a^2}",
    "-\\frac{2a - 3b}{2a + 3b}",
    ["\\frac{2a - 3b}{2a + 3b}", "\\frac{2a + 3b}{2a - 3b}", "-1"],
    "Photo: (2a - 3b)^2. Denominator: (3b - 2a)(3b + 2a) = -(2a - 3b)(2a + 3b). If shortened -(2a-3b)/(2a+3b)."
  ),
  mc(
    "pro_q30",
    "Book p. 67 & 76 / Fractions with two formulas: Simplify:",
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
    title: "Weekly 5 Hour Pro Exam (30 Tests)",
    titleUz: "Percents, Special Triangles & Book Fractions",
    desc: "Open only 5 hours every weekend! If you leave the site/tab, you will be immediately expelled from the exam (Anti-Cheat).",
    color: "yellow",
    bannerBg: "bg-gradient-to-r from-[#f59e0b] via-[#ea580c] to-[#dc2626]",
    lessons: [
      {
        id: "pro-30",
        title: "🔥 Full 30 Question Pro Exam",
        subtitle: "The Big Marathon • 30/30",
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
        title: "Difficult Percentages & Fractions Problems",
        subtitle: "Part 1 • 10 questions",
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
        title: "Pythagoras & 30-60-90 Triangle Pro",
        subtitle: "Part 2 • 10 questions",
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
        title: "Hardest Algebra & Fractions in the Book",
        subtitle: "Part 3 • 10 questions",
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
