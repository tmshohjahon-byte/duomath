import { mc, fb, gl } from './questionHelpers.js';

export const unit1Data = {
  id: 1,
  title: "Unit 1: Transformation of Algebraic Expressions",
  titleUz: "Transforming Algebraic Expressions",
  desc: "Unbracketing, Collapsing Like Terms, GCF and SAT Tests (Book Pages 8–11)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#2563eb] to-[#1e40af]",
  lessons: [
    {
      id: "1-1",
      title: "Open parentheses (+ / - parentheses)",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        fb("u1_n1_q1", "Complete the minus sign rule before the parenthesis (p. 8):", "-(2x - 3y + 4) = -2x ", "+", " 3y - 4", ["+", "-", "\\times", "\\div"], "If there is a minus in front of the parenthesis, each term inside is reversed: -(-3y) = +3y."),
        fb("u1_n1_q2", "Complete the bracketing rule (p. 8):", "-(x - 4y + 2) = -x + ", "4y", " - 2", ["4y", "-4y", "2y", "y"], "-(-4y) = +4y."),
        mc("u1_n1_q3", "Open the brackets (p. 8, ex 2c):", "x + y - (b + c - m)", "x + y - b - c + m", ["x + y - b + c - m", "x + y - b - c - m", "x + y + b + c - m"], "Minus before parenthesis: b -> -b, +c -> -c, -m -> +m."),
        mc("u1_n1_q4", "Open the brackets (p. 8, ex 2b):", "a - (b - c - d)", "a - b + c + d", ["a - b - c - d", "a - b + c - d", "a + b - c - d"], "A minus sign replaces each term in parentheses: a - b + c + d."),
        mc("u1_n1_q5", "Open the bracket (p. 8, ex 2j):", "-(m - n + 5)", "-m + n - 5", ["-m - n + 5", "-m + n + 5", "m - n - 5"], "Each term goes to the opposite sign: -m + n - 5."),
        mc("u1_n1_q6", "Open the brackets (p. 8, ex 2l):", "-(2a - b) + (m - 1)", "-2a + b + m - 1", ["-2a - b + m - 1", "-2a + b - m + 1", "2a - b + m - 1"], "The signs of the first parenthesis will change, and the second parenthesis will be opened unchanged because it is + in front of it."),
        mc("u1_n1_q7", "Open the inner brackets (p. 8, ex 2m):", "a + (b - (c - d))", "a + b - c + d", ["a + b - c - d", "a + b + c - d", "a - b + c - d"], "First the inner parenthesis: b - c + d, then a + b - c + d."),
        mc("u1_n1_q8", "Open the inner brackets (p. 8, ex 2n):", "x - (y - (p + k))", "x - y + p + k", ["x - y - p - k", "x - y + p - k", "x + y - p - k"], "y - p - k with a minus in front of the parenthesis: x - y + p + k."),
        mc("u1_n1_q9", "Simplify by opening the parentheses (p. 11, ex 11):", "(3a - 1) + (2a + 4)", "5a + 3", ["5a + 5", "6a + 3", "6a + 5"], "(3a + 2a) + (-1 + 4) = 5a + 3."),
        mc("u1_n1_q10", "Calculate the difference (p. 11, ex 12):", "(8y + 6) - (3y + 2)", "5y + 4", ["5y + 8", "11y + 4", "11y + 8"], "8y + 6 - 3y - 2 = 5y + 4.")
      ]
    },
    {
      id: "1-2",
      title: "Consolidation of like terms",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u1_n2_q1", "Add similar terms (p. 11, ex 10):", "2x + 3x + 4x", "9x", ["7x", "8x", "10x"], "(2 + 3 + 4)x = 9x."),
        mc("u1_n2_q2", "Simplify (p. 10, ex 1):", "5x + 12x - 3x", "14x", ["15x", "16x", "17x"], "(5 + 12 - 3)x = 14x."),
        mc("u1_n2_q3", "Collapse (p. 10, ex 2):", "9a - 4a + 7a", "12a", ["10a", "11a", "13a"], "(9 - 4 + 7)a = 12a."),
        mc("u1_n2_q4", "Summarize similar terms (p. 10, ex 3):", "3y + 8 - 5y + 2", "-2y + 10", ["8y + 10", "-2y + 6", "2y + 10"], "(3y - 5y) + (8 + 2) = -2y + 10."),
        mc("u1_n2_q5", "Collapse (p. 8, ex 1a):", "5a + 27a - a", "31a", ["32a", "33a", "30a"], "5 + 27 - 1 = 31 => 31a."),
        mc("u1_n2_q6", "Summarize similar terms (p. 8, ex 1b):", "12b - 17b - b", "-6b", ["-5b", "6b", "-4b"], "(12 - 17 - 1)b = -6b."),
        mc("u1_n2_q7", "Simplify (p. 8, ex 1c):", "6x - 14 - 13x + 26", "-7x + 12", ["7x + 12", "-7x - 12", "19x + 12"], "(6x - 13x) + (-14 + 26) = -7x + 12."),
        mc("u1_n2_q8", "Simplify (p. 8, ex 1d):", "-8 - y + 17 - 10y", "9 - 11y", ["9 - 9y", "-25 - 11y", "9 + 11y"], "(-8 + 17) + (-y - 10y) = 9 - 11y."),
        mc("u1_n2_q9", "Collapse (p. 8, ex 1e):", "13a + 2b - 2a - b", "11a + b", ["11a - b", "15a + b", "11a + 3b"], "(13a - 2a) + (2b - b) = 11a + b."),
        fb("u1_n2_q10", "Write the sum of similar terms (p. 8):", "7x + 2x = ", "9x", "", ["9x", "14x", "5x", "9x^2"], "7x + 2x = (7 + 2)x = 9x.")
      ]
    },
    {
      id: "1-3",
      title: "Distributive Law & Decimal Terms",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u1_n3_q1", "Fill in the formula of the distribution law (p. 8):", "a(b + c) = ab + ", "ac", "", ["ac", "bc", "a^2", "c"], "The multiplier outside the parentheses is multiplied by each term: ab + ac."),
        mc("u1_n3_q2", "Expand the expression (p. 10, ex 6):", "3(2x + 5)", "6x + 15", ["6x + 5", "5x + 15", "6x + 10"], "3·2x + 3·5 = 6x + 15."),
        mc("u1_n3_q3", "Simplify (p. 10, ex 7):", "4(3a - 2) + a", "13a - 8", ["12a - 8", "12a - 2", "13a - 2"], "12a - 8 + a = 13a - 8."),
        mc("u1_n3_q4", "Simplify (p. 10, ex 8):", "5(2y + 3) - 3y", "7y + 15", ["10y + 15", "7y + 3", "13y + 15"], "10y + 15 - 3y = 7y + 15."),
        mc("u1_n3_q5", "Simplify (p. 11, ex 13):", "6(2x - 1) + x", "13x - 6", ["12x - 6", "13x - 1", "12x - 1"], "12x - 6 + x = 13x - 6."),
        mc("u1_n3_q6", "Simplify (p. 11, ex 14):", "4(3y + 2) - 5y", "7y + 8", ["12y + 8", "7y + 2", "12y + 2"], "12y + 8 - 5y = 7y + 8."),
        mc("u1_n3_q7", "Open the brackets with decimal coefficients (p. 9, ex 3a):", "(x - 1) + (12 - 7.5x)", "-6.5x + 11", ["8.5x + 11", "-6.5x + 13", "-8.5x + 11"], "(x - 7.5x) + (-1 + 12) = -6.5x + 11."),
        mc("u1_n3_q8", "Simplify the decimal terms (p. 9, ex 3b):", "(2p + 1.9) - (7 - p)", "3p - 5.1", ["p - 5.1", "3p + 8.9", "p + 5.1"], "2p + 1.9 - 7 + p = 3p - 5.1."),
        mc("u1_n3_q9", "Open the bracket (p. 9, ex 5a):", "3(6 - 5x) + 17x - 10", "2x + 8", ["-2x + 8", "2x + 28", "32x + 8"], "18 - 15x + 17x - 10 = 2x + 8."),
        mc("u1_n3_q10", "Simplify (p. 9, ex 5b):", "2(7.3 - 1.6a) + 3.2a - 9.6", "5", ["6.4a + 5", "14.6", "5 - 3.2a"], "14.6 - 3.2a + 3.2a - 9.6 = 5 (-3.2a and +3.2a are reduced!).")
      ]
    },
    {
      id: "1-4",
      title: "Vocabulary and GCF rules",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u1_n4_q1", "Match each term with its meaning (p. 10):", [
          { en: "distributive property", uz: "distributive law" },
          { en: "combine like terms", uz: "combining like terms" },
          { en: "remove parentheses", uz: "expanding brackets" },
          { en: "constant", uz: "constant" }
        ], "Distributive property — a(b+c) = ab + ac."),
        gl("u1_n4_q2", "Pair the algebraic terms (p. 10):", [
          { en: "common factor", uz: "common multiplier" },
          { en: "coefficient", uz: "coefficient" },
          { en: "expression", uz: "expression" },
          { en: "evaluate", uz: "find the value of" }
        ], "Common factor — a common multiplier, Evaluate — to calculate a value."),
        gl("u1_n4_q3", "Pair the concepts (p. 10):", [
          { en: "term", uz: "had" },
          { en: "like terms", uz: "similar terms" },
          { en: "variable", uz: "variable" },
          { en: "simplified form", uz: "simplified view" }
        ], "Like terms are terms with the same letter part."),
        gl("u1_n4_q4", "Match the verbs with their translation (p. 10):", [
          { en: "simplify", uz: "simplification" },
          { en: "expand", uz: "expand brackets" },
          { en: "subtract", uz: "subtract" },
          { en: "factor", uz: "factor" }
        ], "Expand - to open brackets, Factor - to divide into multipliers."),
        fb("u1_n4_q5", "Derive the common factor (GCF) (p. 8):", "6x + 9 = 3 \\cdot (2x + ", "3", ")", ["2", "3", "6", "9"], "ECU of 6x and 9 is 3."),
        fb("u1_n4_q6", "Find the common factor (p. 8):", "12a^2b + 8ab^2 = ", "4ab", "(3a + 2b)", ["2ab", "4ab", "4a", "8ab"], "ECUBi 4 of 12 and 8, common letters ab."),
        fb("u1_n4_q7", "Divide by GCF (p. 8):", "15x + 20 = 5(", "3x", " + 4)", ["3x", "5x", "10x", "x"], "15x / 5 = 3x."),
        mc("u1_n4_q8", "Compact the decimal terms (p. 8, ex 1f):", "-5.1a - 4b - 4.9a + b", "-10a - 3b", ["-10a - 5b", "-0.2a - 3b", "10a - 3b"], "(-5.1 - 4.9)a + (-4 + 1)b = -10a - 3b."),
        mc("u1_n4_q9", "Summarize similar terms (p. 8, ex 1h):", "7.5x + y - 8.5x - 3.5y", "-x - 2.5y", ["-x + 2.5y", "x - 2.5y", "-16x - 2.5y"], "(7.5 - 8.5)x + (1 - 3.5)y = -x - 2.5y."),
        mc("u1_n4_q10", "Simplify (p. 8, ex 1l):", "1.6a + 4x - 2.8a - 7.5x", "-1.2a - 3.5x", ["1.2a - 3.5x", "-1.2a + 3.5x", "-4.4a - 3.5x"], "(1.6 - 2.8)a + (4 - 7.5)x = -1.2a - 3.5x.")
      ]
    },
    {
      id: "1-5",
      title: "SAT Sprint: Bracketing & Condensing",
      subtitle: "Phase 5 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u1_n5_q1", "SAT Practice (p. 10, ex 4):", "(x + 5) + (3x - 2)", "4x + 3", ["3x + 3", "4x - 3", "5x + 3"], "x + 3x + 5 - 2 = 4x + 3."),
        mc("u1_n5_q2", "SAT Practice (p. 10, ex 5):", "(6x - 4) - (2x - 1)", "4x - 3", ["4x - 5", "8x - 3", "8x - 5"], "6x - 4 - 2x + 1 = 4x - 3."),
        mc("u1_n5_q3", "SAT Practice (p. 10, ex 9):", "(7x + 2) - (3x + 5)", "4x - 3", ["4x + 3", "10x - 3", "4x + 7"], "7x - 3x + 2 - 5 = 4x - 3."),
        mc("u1_n5_q4", "SAT Practice (p. 11, ex 15):", "(5x - 3) + (2x + 6)", "7x + 3", ["7x + 9", "3x + 3", "3x + 9"], "5x + 2x - 3 + 6 = 7x + 3."),
        mc("u1_n5_q5", "SAT Practice (p. 11, ex 16):", "(9a + 4) - (4a + 1)", "5a + 3", ["5a + 5", "13a + 3", "13a + 5"], "9a - 4a + 4 - 1 = 5a + 3."),
        mc("u1_n5_q6", "SAT Practice (p. 11, ex 17):", "3(4x + 2) - 2x", "10x + 6", ["12x + 6", "10x + 2", "12x + 2"], "12x + 6 - 2x = 10x + 6."),
        mc("u1_n5_q7", "SAT Practice (p. 11, ex 18):", "7(2y + 1) - 3y", "11y + 7", ["14y + 7", "11y + 1", "14y + 1"], "14y + 7 - 3y = 11y + 7."),
        mc("u1_n5_q8", "SAT Practice (p. 11, ex 19):", "(6x + 5) - (2x + 3)", "4x + 2", ["4x + 8", "8x + 2", "8x + 8"], "6x - 2x + 5 - 3 = 4x + 2."),
        mc("u1_n5_q9", "SAT Practice (p. 11, ex 21):", "5(2x - 3) + 4x", "14x - 15", ["10x - 15", "14x - 3", "9x - 15"], "10x - 15 + 4x = 14x - 15."),
        mc("u1_n5_q10", "SAT Practice (p. 11, ex 25):", "7(2p + 3) - 4(p - 1)", "10p + 25", ["18p + 17", "10p + 17", "14p + 25"], "14p + 21 - 4p + 4 = 10p + 25.")
      ]
    },
    {
      id: "1-6",
      title: "Unit 1 Final Test",
      subtitle: "Step 6 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u1_n6_q1", "SAT Practice (p. 11, ex 22):", "3(4a + 1) - 2(a - 5)", "10a + 13", ["14a - 7", "10a - 7", "12a + 13"], "12a + 3 - 2a + 10 = 10a + 13."),
        mc("u1_n6_q2", "SAT Practice (p. 11, ex 23):", "6(2m - 1) - 3(m + 4)", "9m - 18", ["9m + 6", "15m - 18", "9m - 12"], "12m - 6 - 3m - 12 = 9m - 18."),
        mc("u1_n6_q3", "SAT Practice (p. 11, ex 29):", "6(3p + 2) - 4(2p - 1) - 5", "10p + 11", ["10p + 9", "26p + 1", "14p + 9"], "18p + 12 - 8p + 4 - 5 = 10p + 11."),
        mc("u1_n6_q4", "SAT Practice (p. 11, ex 34):", "5(2b + 1) - 7 + (3 - 4b)", "6b + 1", ["6b - 3", "14b - 3", "6b + 11"], "10b + 5 - 7 + 3 - 4b = 6b + 1."),
        mc("u1_n6_q5", "SAT Practice (p. 11, ex 36):", "3(4n - 5) - 2(3n - 1) + 8", "6n - 5", ["18n - 20", "6n - 4", "12n + 4"], "12n - 15 - 6n + 2 + 8 = 6n - 5."),
        mc("u1_n6_q6", "Parentheses (p. 11, ex 42):", "4(3t + 1) - 2[5 - (t - 2)]", "14t - 10", ["14t - 6", "10t + 6", "12t - 6"], "12t + 4 - 2(7 - t) = 12t + 4 - 14 + 2t = 14t - 10."),
        mc("u1_n6_q7", "Parentheses (p. 11, ex 43):", "3(2x - 5) - 2[4 - (x - 3)] + 7", "8x - 22", ["8x - 5", "4x - 8", "6x - 5"], "6x - 15 - 2(7 - x) + 7 = 6x - 15 - 14 + 2x + 7 = 8x - 22."),
        mc("u1_n6_q8", "Parentheses (p. 11, ex 44):", "5(3a - 2) - 4[a - (2a - 1)]", "19a - 14", ["11a - 6", "19a - 6", "15a - 14"], "15a - 10 - 4(-a + 1) = 15a - 10 + 4a - 4 = 19a - 14."),
        mc("u1_n6_q9", "Parentheses (p. 11, ex 47):", "6m - [3(2m - 5) - 2(m + 4)]", "2m + 23", ["2m + 7", "4m + 7", "2m - 7"], "6m - [6m - 15 - 2m - 8] = 6m - 4m + 23 = 2m + 23."),
        mc("u1_n6_q10", "Parentheses (p. 11, ex 49):", "2(4k - 1) + 5[3 - (k - 2)]", "3k + 23", ["13k + 13", "3k + 13", "8k + 23"], "8k - 2 + 5(5 - k) = 8k - 2 + 25 - 5k = 3k + 23.")
      ]
    }
  ]
};
