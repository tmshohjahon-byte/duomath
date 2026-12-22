import { mc, fb, gl } from './questionHelpers.js';

export const unit3Data = {
  id: 3,
  title: "Unit 3: Properties of Exponents",
  titleUz: "Level Properties",
  desc: "Multiplication, Division of Powers, Powers and Exponential Equations (Book pages 23–30)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#ce82ff] to-[#993aff]",
  lessons: [
    {
      id: "3-1",
      title: "Multiplication and division of degrees",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u3_n1_q1", "Calculate the product of degrees (p. 23):", "2^3 \\cdot 2^4 = ?", "2^7", ["2^{12}", "4^7", "4^{12}"], "Exponents are added when the bases are the same: 2^(3+4) = 2^7."),
        fb("u3_n1_q2", "Complete the rule for increasing degrees (p. 23):", "a^m \\cdot a^n = a^{", "m+n", "}", ["m+n", "m-n", "m \\cdot n", "\\frac{m}{n}"], "The base remains the same, the levels are added."),
        fb("u3_n1_q3", "Complete the formula for the division of degrees (p. 23):", "\\frac{a^m}{a^n} = a^{", "m-n", "}\\; (a \\neq 0)", ["m-n", "m+n", "m \\cdot n", "n-m"], "In division, the denominator is subtracted from the numerator."),
        mc("u3_n1_q4", "Calculate the division of degrees (p. 23):", "5^6 \\div 5^2 = ?", "5^4", ["5^3", "5^8", "1^4"], "5^(6-2) = 5^4 = 625."),
        mc("u3_n1_q5", "SAT Practice (p. 27, ex 1): Simplify multiplication:", "(2x^4)(9x^9)", "18x^{13}", ["11x^{14}", "11x^{36}", "18x^{36}"], "2 · 9 = 18 va x^(4+9) = x^13."),
        mc("u3_n1_q6", "Write in the form of a 4-base degree (p. 25, ex 11a):", "4^6 \\cdot 16 = ?", "4^8", ["4^{12}", "4^7", "16^7"], "Since 16 = 4^2, 4^6 · 4^2 = 4^8."),
        mc("u3_n1_q7", "Write in the form of a 3-base degree (p. 25, ex 11b):", "3^7 \\cdot 27 = ?", "3^{10}", ["3^{21}", "3^9", "9^{10}"], "27 = 3^3 => 3^7 · 3^3 = 3^10."),
        mc("u3_n1_q8", "Write in 5-base degree form (p. 25, ex 11d):", "5^4 \\cdot 125 = ?", "5^7", ["5^{12}", "5^6", "25^4"], "125 = 5^3 => 5^4 · 5^3 = 5^7."),
        mc("u3_n1_q9", "Write the division in degree form (p. 25, ex 12b):", "a^{18} : a^6 = ?", "a^{12}", ["a^3", "a^{24}", "a^{-12}"], "a^(18-6) = a^12."),
        mc("u3_n1_q10", "Calculate the value (p. 25, ex 13a):", "4^7 : 4^3 = ?", "256", ["16", "64", "1024"], "4^(7-3) = 4^4 = 256.")
      ]
    },
    {
      id: "3-2",
      title: "Level up",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u3_n2_q1", "Level up (p. 23):", "(3^2)^4 = ?", "3^8", ["3^6", "3^{16}", "6^4"], "The exponents are multiplied: 3^(2·4) = 3^8."),
        mc("u3_n2_q2", "Calculate the degree of multiplication (p. 23):", "(2 \\cdot 3)^4 = ?", "1296", ["216", "24", "64"], "2^4 · 3^4 = 16 · 81 = 1296."),
        fb("u3_n2_q3", "Complete the rule of the degree of multiplication (p. 23):", "(ab)^n = a^n \\cdot ", "b^n", "", ["b^n", "b", "n", "ab"], "Each multiplier is raised to the nth power."),
        mc("u3_n2_q4", "Level up (p. 26, ex 19a):", "(x^4)^3 = ?", "x^{12}", ["x^7", "x^{64}", "3x^4"], "x^(4·3) = x^12."),
        mc("u3_n2_q5", "Level up (p. 26, ex 17):", "(-3x^2)^2 = ?", "9x^4", ["-9x^4", "6x^4", "-6x^4"], "(-3)^2 = 9, (x^2)^2 = x^4."),
        mc("u3_n2_q6", "Do the deed (p. 26, ex 20a):", "x^4 \\cdot (x^3)^2 = ?", "x^{10}", ["x^9", "x^{24}", "x^{11}"], "x^4 · x^6 = x^10."),
        mc("u3_n2_q7", "Do the action (p. 26, ex 20b):", "(a^2)^5 \\cdot (a^3)^2 = ?", "a^{16}", ["a^{12}", "a^{30}", "a^{60}"], "a^10 · a^6 = a^16."),
        mc("u3_n2_q8", "Do the deed (p. 26, ex 20d):", "(b^4)^2 \\cdot b^3 = ?", "b^{11}", ["b^9", "b^{24}", "b^{14}"], "b^8 · b^3 = b^11."),
        mc("u3_n2_q9", "Level up (p. 26, ex 20c):", "(m^3n^2)^2 = ?", "m^6n^4", ["m^5n^4", "m^9n^4", "2m^3n^2"], "m^(3·2) n^(2·2) = m^6 n^4."),
        mc("u3_n2_q10", "SAT Practice (p. 28, ex 22): Write the expression in single degree form:", "a^3 b^6 = ?", "(ab^2)^3", ["(ab)^9", "(a^2b)^3", "(a^2b^2)^3"], "(ab^2)^3 = a^3 · (b^2)^3 = a^3 b^6.")
      ]
    },
    {
      id: "3-3",
      title: "Zero, negative and fractional degrees",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u3_n3_q1", "Complete the property of zero degree (p. 23):", "a^0 = ", "1", "\\; (a \\neq 0)", ["0", "1", "a", "-1"], "The 0th power of any non-zero number is 1."),
        fb("u3_n3_q2", "Complete the negative degree formula (p. 23):", "a^{-n} = ", "\\frac{1}{a^n}", "\\; (a \\neq 0)", ["\\frac{1}{a^n}", "-a^n", "a^n", "-\\frac{1}{a^n}"], "a^(-n) = 1 / a^n."),
        fb("u3_n3_q3", "Complete the rule for the negative degree of the fraction (p. 23):", "\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^{", "n", "}", ["n", "-n", "\\frac{1}{n}", "0"], "The numerator and denominator change places, and the degree becomes positive."),
        mc("u3_n3_q4", "Calculate (p. 29, ex 37):", "0^3 + (-3)^0 - 2^{-2} = ?", "\\frac{3}{4}", ["-\\frac{1}{4}", "\\frac{5}{4}", "-3"], "0 + 1 - 1/4 = 3/4."),
        mc("u3_n3_q5", "Pay attention to the sign and calculate (p. 24, ex 5a):", "-2^4 + (-3)^2 = ?", "-7", ["25", "-25", "7"], "-16 + 9 = -7."),
        mc("u3_n3_q6", "SAT Practice (p. 28, ex 10): Simplify the fraction:", "(27x^3)^{2/3}", "9x^2", ["18x^2", "9x^3", "3x^2"], "(3^3 · x^3)^(2/3) = 3^2 x^2 = 9x^2."),
        mc("u3_n3_q7", "SAT Practice (p. 27, ex 4): Simplify the fraction:", "\\frac{3a^7b^2c^5}{6a^2b^5c}", "\\frac{a^5c^4}{2b^3}", ["\\frac{a^5b^3}{2c^4}", "\\frac{2a^5c^4}{b^3}", "\\frac{a^9c^6}{2b^7}"], "3/6 = 1/2, a^5, b^(-3), c^4 => a^5c^4 / (2b^3)."),
        mc("u3_n3_q8", "SAT Practice (p. 28, ex 9): Simplify:", "\\frac{(4a^{-3}b^2)^3}{16ab^{-4}}", "\\frac{4b^{10}}{a^{10}}", ["\\frac{4a^{10}}{b^{10}}", "\\frac{64b^2}{16a^8}", "\\frac{4b^2}{a^{10}}"], "64a^(-9)b^6 / (16ab^(-4)) = 4 · a^(-10) · b^10."),
        mc("u3_n3_q9", "Calculate (p. 24, ex 5d):", "-7^2 - (-2)^4 = ?", "-65", ["33", "-33", "65"], "-49 - 16 = -65."),
        mc("u3_n3_q10", "Calculate (p. 24, ex 4m+n):", "(8 - 5)^3 + (7 - 10)^4 = ?", "108", ["0", "54", "-54"], "3^3 + (-3)^4 = 27 + 81 = 108.")
      ]
    },
    {
      id: "3-4",
      title: "Level Laws & Glossary",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u3_n4_q1", "Pair the key terms of the degree (p. 27):", [
          { en: "base", uz: "base" },
          { en: "exponent", uz: "degree indicator" },
          { en: "product of powers", uz: "product of degrees" },
          { en: "quotient of powers", uz: "division of degrees" }
        ], "Base is the number or letter below the level."),
        gl("u3_n4_q2", "Match the rules with the appropriate translation (p. 27):", [
          { en: "power of a power", uz: "level of degree" },
          { en: "power of a product", uz: "degree of multiplication" },
          { en: "power of a quotient", uz: "degree of the fraction" },
          { en: "law of exponents", uz: "laws of degrees" }
        ], "Power of a quotient — raising the numerator and denominator of a fraction to a power."),
        gl("u3_n4_q3", "Match the special degree terms (p. 27):", [
          { en: "negative exponent", uz: "negative exponent" },
          { en: "nonzero base", uz: "non-zero base" },
          { en: "reciprocal power", uz: "inverse exponent" },
          { en: "fractional exponent", uz: "fractional exponent" }
        ], "Nonzero base - the condition that the base is different from 0."),
        gl("u3_n4_q4", "Match the root and degree terms (p. 27):", [
          { en: "square root", uz: "square root" },
          { en: "cube root", uz: "cube root" },
          { en: "exponential form", uz: "level view" },
          { en: "nth root", uz: "root of degree n" }
        ], "Cube root is a tertiary root."),
        fb("u3_n4_q5", "Decimal level and root connection (p. 27):", "a^{m/n} = \\sqrt[n]{a^{", "m", "}}", ["m", "n", "-m", "m+n"], "The denominator n is the root level and the numerator m is the inner level."),
        fb("u3_n4_q6", "The rule for leveling up (p. 23):", "(a^m)^n = a^{", "mn", "}", ["mn", "m+n", "m-n", "m^n"], "Indicators are multiplied."),
        fb("u3_n4_q7", "Complete the formula for the degree of the fraction (p. 23):", "\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{", "b^n", "}\\; (b \\neq 0)", ["b^n", "b", "nb", "a^n"], "The numerator and denominator are raised to the nth power separately."),
        mc("u3_n4_q8", "Compare (p. 27, ex 23c): Which number is greater?", "6^{12} \\quad \\text{va} \\quad 2^{13} \\cdot 3^{11}", "6^{12} > 2^{13} \\cdot 3^{11}", ["6^{12} < 2^{13} \\cdot 3^{11}", "6^{12} = 2^{13} \\cdot 3^{11}", "\\text{Undetectable}"], "6^12 = 3 · (2^12 · 3^11), and the other is 2 · (2^12 · 3^11)."),
        mc("u3_n4_q9", "Calculate (p. 23):", "(-0.7)^0 + 5^0 = ?", "2", ["0", "1", "-0.7"], "Both are equal to 1: 1 + 1 = 2."),
        mc("u3_n4_q10", "Calculate the fractional degree (p. 27):", "16^{1/4} = ?", "2", ["4", "8", "1"], "Since 2^4 = 16, 16^(1/4) = 2.")
      ]
    },
    {
      id: "3-5",
      title: "Exponential Equations & SAT Sprint",
      subtitle: "Phase 5 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u3_n5_q1", "SAT Practice (p. 28, ex 12): If x > 0, find the value of:", "x^4 = 4 \\implies x^8 = ?", "16", ["2", "8", "64"], "x^8 = (x^4)^2 = 4^2 = 16."),
        mc("u3_n5_q2", "SAT Practice (p. 28, ex 11): for the function g(x) if g(5) = 9·g(4) (c > 1), then c = ?", "c^5 = 9 \\cdot c^4", "9", ["3", "4", "5"], "c^5 / c^4 = 9 => c = 9."),
        mc("u3_n5_q3", "SAT Practice (p. 28, ex 21): Find the value of the product given the condition:", "3x + 4y = 16 \\implies 8^x \\cdot 16^y = ?", "2^{16}", ["2^8", "2^{12}", "2^{20}"], "(2^3)^x · (2^4)^y = 2^(3x+4y) = 2^16."),
        mc("u3_n5_q4", "SAT Practice (p. 29, ex 28): Find x:", "9^{x+1} = 27^{x-1}", "5", ["-4", "-2", "1"], "3^(2x+2) = 3^(3x-3) => 2x + 2 = 3x - 3 => x = 5."),
        mc("u3_n5_q5", "Find x (p. 29, ex 29):", "4^2 \\cdot 8^2 = 2^x \\implies x = ?", "10", ["8", "6", "12"], "(2^2)^2 · (2^3)^2 = 2^4 · 2^6 = 2^10."),
        mc("u3_n5_q6", "Solve the equation (p. 29, ex 33):", "5^{x+1} + 2 \\cdot 5^x = 35", "1", ["2", "3", "4"], "5^x(5 + 2) = 35 => 7 · 5^x = 35 => 5^x = 5 => x = 1."),
        mc("u3_n5_q7", "Simplify the fraction (p. 29, ex 34):", "\\frac{3^{x+3}}{3^{x+2}} = ?", "3", ["9", "27", "3^x"], "3^(x+3 - x - 2) = 3^1 = 3."),
        mc("u3_n5_q8", "SAT Practice (p. 28, ex 18): Find the value of the fraction based on the given condition:", "2x - 3y = 7 \\implies \\frac{9^x}{27^y} = ?", "3^7", ["3^3", "9^7", "27^7"], "3^(2x) / 3^(3y) = 3^(2x-3y) = 3^7."),
        mc("u3_n5_q9", "Multiplication of letter degrees (p. 26, ex 21c):", "a^{2m} \\cdot a^{m-3} = ?", "a^{3m-3}", ["a^{2m-3}", "a^{m+3}", "a^{3m+3}"], "a^(2m + m - 3) = a^(3m - 3)."),
        mc("u3_n5_q10", "Division of letter grades (p. 26, ex 21h):", "x^{m+5} : x^{m-2} = ?", "x^7", ["x^3", "x^{2m+3}", "x^{-7}"], "x^((m+5)-(m-2)) = x^7.")
      ]
    },
    {
      id: "3-6",
      title: "Unit 3 Final Test",
      subtitle: "Step 6 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u3_n6_q1", "SAT Practice (p. 35, ex 27): Find x:", "2^x \\cdot 4^{x+1} = 32^2", "\\frac{8}{3}", ["2", "\\frac{10}{3}", "4"], "2^x · 2^(2x+2) = 2^10 => 3x + 2 = 10 => x = 8/3."),
        mc("u3_n6_q2", "SAT Practice (p. 30, ex 41): Solve the equation:", "(x - 2)^3 = (3x + 4)^3", "-3", ["-2", "-1", "1"], "x - 2 = 3x + 4 => -2x = 6 => x = -3."),
        mc("u3_n6_q3", "SAT Practice (p. 30, ex 45): Roots of an even-degree equation:", "x^6 = (2x - 1)^6", "1 \\text{ va } \\frac{1}{3}", ["\\text{Only } 1", "-1 \\text{ va } 2", "1 \\text{ va } -\\frac{1}{3}"], "x = 2x - 1 => x = 1; or x = -(2x - 1) => 3x = 1 => x = 1/3."),
        mc("u3_n6_q4", "SAT Practice (p. 30, ex 46): Find x:", "x^3 = (9 - 2x)^3", "3", ["9", "-3", "4.5"], "x = 9 - 2x => 3x = 9 => x = 3."),
        mc("u3_n6_q5", "SAT Practice (p. 30, ex 47): Find x:", "27x^3 = (x - 12)^3", "-6", ["3", "9", "12"], "(3x)^3 = (x - 12)^3 => 3x = x - 12 => x = -6."),
        mc("u3_n6_q6", "SAT Practice (p. 28, ex 13): Find the value of the given equation:", "x^5y = 10 \\implies x^{10}y^2 = ?", "100", ["20", "50", "80"], "10^2 = 100."),
        mc("u3_n6_q7", "SAT System (p. 28, ex 14): Find b from the system of equations:", "3^{a+1} = 27,\\; 4^{a+b} = 64 \\implies b = ?", "1", ["2", "3", "0"], "a + 1 = 3 => a = 2. Then 2 + b = 3 => b = 1."),
        mc("u3_n6_q8", "Find the positive root of the equation (p. 30, ex 48):", "(x^2 + 2)^2 = (x + 8)^2 \\; (x > 0)", "3", ["2", "4", "6"], "x^2 + 2 = x + 8 => x^2 - x - 6 = 0 => (x - 3)(x + 2) = 0 => x = 3."),
        mc("u3_n6_q9", "Solve the equation (p. 30, ex 42):", "(2x)^5 = 32^2 \\implies x = ?", "2", ["1", "4", "8"], "2^5 x^5 = 2^10 => x^5 = 32 => x = 2."),
        mc("u3_n6_q10", "Solve the equation (p. 30, ex 49): if x > 1 then x = ?", "(x + 1)^2 = (3x - 3)^2 \\; (x > 1)", "2", ["3", "4", "1.5"], "x + 1 = 3x - 3 => 2x = 4 => x = 2.")
      ]
    }
  ]
};
