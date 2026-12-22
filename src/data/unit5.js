import { mc, fb, gl } from './questionHelpers.js';

export const unit5Data = {
  id: 5,
  title: "Unit 5: Adding and Subtracting Polynomials",
  titleUz: "Adding and Subtracting Polynomials",
  desc: "Summing like terms, adding polynomials in standard form, subtracting, and equations (Book pages 35–38)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#2563eb] to-[#1e40af]",
  lessons: [
    {
      id: "5-1",
      title: "Summing polynomials and like terms",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u5_n1_q1", "SAT Practice (p. 37, ex 1): Add similar terms:", "7x + 5x - 3xy + 9xy", "12x + 6xy", ["12x + 12xy", "2x + 6xy", "12x + xy"], "7x + 5x = 12x va -3xy + 9xy = +6xy."),
        mc("u5_n1_q2", "SAT Practice (p. 37, ex 2): Simplify:", "4a^2 + 3a - 2a^2 - 5a", "2a^2 - 2a", ["6a^2 - 2a", "2a^2 + 2a", "-2a"], "(4a^2 - 2a^2) + (3a - 5a) = 2a^2 - 2a."),
        mc("u5_n1_q3", "SAT Practice (p. 37, ex 3): Simplify:", "6x^2 - 4x + 3x^2 + 7x", "9x^2 + 3x", ["3x^2 + 3x", "9x^2 - 3x", "6x^2 + 3x"], "9x^2 + 3x."),
        mc("u5_n1_q4", "SAT Practice (p. 37, ex 5): Simplify:", "5a^2 - 3a + 2a^2 + 7a", "7a^2 + 4a", ["3a^2 + 4a", "7a^2 - 4a", "5a^2 + 4a"], "7a^2 + 4a."),
        mc("u5_n1_q5", "SAT Practice (p. 37, ex 9): Simplify:", "7x^3 - 5x^2 + 2x^3 + 3x^2", "9x^3 - 2x^2", ["5x^3 - 2x^2", "9x^3 + 2x^2", "5x^3 + 2x^2"], "9x^3 - 2x^2."),
        mc("u5_n1_q6", "Summarize similar terms (p. 36, ex 1d):", "5x^2 - 3x^2 + 6x - 4x + 7", "2x^2 + 2x + 7", ["8x^2 + 2x + 7", "2x^2 + 10x + 7", "2x^2 - 2x + 7"], "(5-3)x^2 + (6-4)x + 7 = 2x^2 + 2x + 7."),
        mc("u5_n1_q7", "Collapse (p. 36, ex 1e):", "4a^3 + 2a^2 - a^3 + 5a^2 - a", "3a^3 + 7a^2 - a", ["5a^3 + 7a^2 - a", "3a^3 + 3a^2 - a", "3a^3 + 7a^2 + a"], "3a^3 + 7a^2 - a."),
        mc("u5_n1_q8", "Simplify (p. 36, ex 1g):", "6a^2b - 3ab^2 + 2a^2b - 5ab^2 + 4", "8a^2b - 8ab^2 + 4", ["8a^2b + 2ab^2 + 4", "4a^2b - 8ab^2 + 4", "4"], "8a^2b - 8ab^2 + 4."),
        mc("u5_n1_q9", "SAT Practice (p. 37, ex 10):", "4ab - 3a^2 + 6ab - 2a^2", "10ab - 5a^2", ["2ab - 5a^2", "10ab + 5a^2", "2ab + 5a^2"], "10ab - 5a^2."),
        mc("u5_n1_q10", "SAT Practice (p. 38, ex 19):", "6x^3y - 2x^2y^2 + 4x^3y + 3x^2y^2 - 5x^3y", "5x^3y + x^2y^2", ["5x^3y - x^2y^2", "5x^3y + 5x^2y^2", "5x^3y - 5x^2y^2"], "(6+4-5)x^3y + (-2+3)x^2y^2 = 5x^3y + x^2y^2.")
      ]
    },
    {
      id: "5-2",
      title: "Adding polynomials and standard form",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        fb("u5_n2_q1", "Put a sign in the sum of polynomials (p. 35):", "(3x^3 + 2x^2) + (x^3 - 4x^2) = 4x^3 ", "-", " 2x^2", ["+", "-", "\\times", "\\div"], "2x^2 - 4x^2 = -2x^2."),
        fb("u5_n2_q2", "Put in standard form (p. 36, ex 3a):", "(1 + 3a) + (a^2 - 2a) = a^2 + ", "a", " + 1", ["a", "5a", "-a", "3a"], "In descending order of rank: a^2 + a + 1."),
        fb("u5_n2_q3", "Sum with decimal coefficients (p. 36, ex 4b):", "(-0.8b^2 + 7.4b) + (5.6b - 0.2b^2) = ", "-b^2", " + 13b", ["-b^2", "b^2", "-0.6b^2", "-b"], "-0.8b^2 - 0.2b^2 = -b^2."),
        mc("u5_n2_q4", "Do the addition (p. 36, ex 5e):", "9a^2b + (-4a^2b + 3b^2) + (2a^2b - 6b^2 + 1)", "7a^2b - 3b^2 + 1", ["7a^2b + 3b^2 + 1", "15a^2b - 3b^2 + 1", "7a^2b - 9b^2 + 1"], "(9 - 4 + 2)a^2b + (3 - 6)b^2 + 1 = 7a^2b - 3b^2 + 1."),
        fb("u5_n2_q5", "Complete the sum of polynomials (p. 35):", "(3x^2 - 5x + 1) + (2x^2 + 5x - 4) = 5x^2 ", "-", " 3", ["+", "-", "\\times", "="], "-5x + 5x = 0, 1 - 4 = -3."),
        mc("u5_n2_q6", "Write in standard form (p. 36, ex 4c):", "8x^2 + (4.5 - x^2) - (5.4x^2 - 1)", "1.6x^2 + 5.5", ["1.6x^2 + 3.5", "3.6x^2 + 5.5", "12.4x^2 + 5.5"], "(8 - 1 - 5.4)x^2 + (4.5 + 1) = 1.6x^2 + 5.5."),
        mc("u5_n2_q7", "Put in standard form (p. 36, ex 4d):", "(7.3y - y^2 + 4) + 0.5y^2 - (8.7y - 2.4y^2)", "1.9y^2 - 1.4y + 4", ["-2.9y^2 - 1.4y + 4", "1.9y^2 + 16y + 4", "2.9y^2 - 1.4y + 4"], "(-1 + 0.5 + 2.4)y^2 + (7.3 - 8.7)y + 4 = 1.9y^2 - 1.4y + 4."),
        mc("u5_n2_q8", "Add (p. 35 example):", "(3x^3 + 2x^2 - 5x + 4) + (x^3 - 4x^2 + 3x - 7)", "4x^3 - 2x^2 - 2x - 3", ["4x^3 + 6x^2 - 2x - 3", "2x^3 - 2x^2 - 2x - 3", "4x^3 - 2x^2 + 8x - 3"], "(3+1)x^3 + (2-4)x^2 + (-5+3)x + (4-7) = 4x^3 - 2x^2 - 2x - 3."),
        mc("u5_n2_q9", "Simplify (p. 36, ex 5a):", "(a^2 - 0.6a + 1.5) + (0.9a^2 - 1.4a) - (1.8a^2 - 2a)", "0.1a^2 + 1.5", ["-0.1a^2 + 1.5", "0.1a^2 - 4a + 1.5", "3.7a^2 + 1.5"], "(1 + 0.9 - 1.8)a^2 + (-0.6 - 1.4 + 2)a + 1.5 = 0.1a^2 + 1.5."),
        mc("u5_n2_q10", "Simplify (p. 37, ex 7):", "(3a^2 + 5a - 2) + (2a^2 - 3a + 4)", "5a^2 + 2a + 2", ["a^2 + 2a + 2", "5a^2 - 2a + 2", "5a^2 + 8a + 2"], "5a^2 + 2a + 2.")
      ]
    },
    {
      id: "5-3",
      title: "Subtraction of polynomials",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u5_n3_q1", "SAT Practice (p. 37, ex 4): Subtract:", "(2x^2 + 3x) - (x^2 - 5x)", "x^2 + 8x", ["3x^2 - 2x", "x^2 - 2x", "3x^2 + 8x"], "2x^2 + 3x - x^2 + 5x = x^2 + 8x."),
        fb("u5_n3_q2", "Find the coefficient in the difference (p. 35):", "(5x^3 - 3x^2) - (2x^3 + x^2) = 3x^3 - ", "4", "x^2", ["2", "3", "4", "6"], "-3x^2 - x^2 = -4x^2."),
        mc("u5_n3_q3", "SAT Practice (p. 37, ex 8):", "(x^2 - 3x + 4) - (2x^2 - x - 1)", "-x^2 - 2x + 5", ["x^2 - 2x + 5", "-x^2 + 2x + 5", "x^2 + 2x + 5"], "-x^2 - 2x + 5."),
        mc("u5_n3_q4", "Write the difference (p. 36, ex 3c):", "(b^2 - b + 7) - (6b^2 + b + 8)", "-5b^2 - 2b - 1", ["-5b^2 - 1", "7b^2 - 2b - 1", "-5b^2 + 2b - 1"], "-5b^2 - 2b - 1."),
        mc("u5_n3_q5", "Calculate the difference (p. 36, ex 3d):", "(8n^3 - 3n^2) - (7 + 8n^3 - 2n^2)", "-n^2 - 7", ["-5n^2 - 7", "-n^2 + 7", "16n^3 - n^2 - 7"], "8n^3 - 8n^3 = 0; -3n^2 + 2n^2 = -n^2; -7."),
        mc("u5_n3_q6", "SAT Practice (p. 37, ex 11):", "(3x^2 - 2x + 5) - (5x^2 - 7x + 3) + (2x^2 - x)", "4x + 2", ["4x - 2", "10x^2 + 4x + 2", "-4x + 2"], "(3-5+2)x^2 + (-2+7-1)x + (5-3) = 4x + 2."),
        fb("u5_n3_q7", "Simplify (p. 36, ex 5f):", "(xy + x^2 + y^2) - (x^2 + y^2 - 3xy) - 2xy = ", "2xy", "", ["2xy", "0", "-2xy", "4xy"], "x^2 and y^2 are reduced, xy + 3xy - 2xy = 2xy."),
        mc("u5_n3_q8", "SAT Practice (p. 38, ex 13):", "(2x^3 + x^2 - 3) - (x^3 - 4x^2 + 2) + (3x^3 - x^2 + 1)", "4x^3 + 4x^2 - 4", ["6x^3 - 2x^2 - 4", "4x^3 - 4x^2 - 4", "6x^3 + 4x^2 - 4"], "4x^3 + 4x^2 - 4."),
        mc("u5_n3_q9", "SAT Practice (p. 38, ex 16):", "3x^4 - 2x^3 + 5x^2 - (x^4 - 4x^3 + 2x^2) + (2x^4 - x^2)", "4x^4 + 2x^3 + 2x^2", ["6x^4 + 2x^3 + 4x^2", "4x^4 - 2x^3 + 2x^2", "6x^4 - 2x^3 + 4x^2"], "(3-1+2)x^4 + (-2+4)x^3 + (5-2-1)x^2 = 4x^4 + 2x^3 + 2x^2."),
        mc("u5_n3_q10", "SAT Practice (p. 38, ex 18):", "(x^2 + y^2) - (2xy + x^2 + y^2) + (3xy - x^2)", "xy - x^2", ["0", "-2xy", "x^2"], "x^2+y^2 - 2xy - x^2 - y^2 + 3xy - x^2 = xy - x^2.")
      ]
    },
    {
      id: "5-4",
      title: "Polynomials & Finding Value",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u5_n4_q1", "Pair polynomial terms (p. 37):", [
          { en: "polynomial", uz: "polynomial" },
          { en: "leading term", uz: "leading term" },
          { en: "polynomial sum", uz: "sum of polynomials" },
          { en: "reorder terms", uz: "rearrange the terms" }
        ], "Leading term is the highest term."),
        gl("u5_n4_q2", "Match the verbs with their translation (p. 37):", [
          { en: "subtract polynomials", uz: "Subtract polynomials" },
          { en: "reduce expression", uz: "shorten the expression" },
          { en: "standard form", uz: "standard view" },
          { en: "trinomial", uz: "trinomial" }
        ], "A trinomial is a polynomial with 3 terms."),
        gl("u5_n4_q3", "Match the concepts (p. 35–37):", [
          { en: "degree of polynomial", uz: "polynomial level" },
          { en: "descending order", uz: "descending order" },
          { en: "opposite polynomial", uz: "opposite polynomial" },
          { en: "collect like terms", uz: "sum similar terms" }
        ], "Descending order is sorting from the highest level."),
        mc("u5_n4_q4", "First simplify, then find the value at a = -3 (p. 36, ex 2c):", "6a^3 - a^3 + 4a^3 + a^4 - 8a^3", "54", ["108", "-54", "27"], "a^4 + a^3 = (-3)^4 + (-3)^3 = 81 - 27 = 54."),
        mc("u5_n4_q5", "First simplify, then find the value at x = -10 (p. 36, ex 2a):", "5x^6 - 3x^2 + 7 - 2x^6 - 3x^6 + 4x^2", "107", ["-93", "93", "1007"], "x^6 reduces to: x^2 + 7 => (-10)^2 + 7 = 107."),
        mc("u5_n4_q6", "Simplify (p. 36, ex 2b):", "4a^2b - ab^2 - 3a^2b + ab^2 - ab + 6", "a^2b - ab + 6", ["a^2b - 2ab^2 - ab + 6", "7a^2b - ab + 6", "a^2b + ab + 6"], "a^2b - ab + 6."),
        mc("u5_n4_q7", "Find the value if a = -3, b = 2 (p. 36, ex 2b continued):", "a^2b - ab + 6", "30", ["18", "24", "12"], "(-3)^2·(2) - (-3)(2) + 6 = 18 + 6 + 6 = 30."),
        mc("u5_n4_q8", "Find the value at x = -2, y = -1 (p. 36, ex 2d simplified):", "2x^2y^2 - x^2y + y", "11", ["5", "3", "13"], "2(4)(1) - (4)(-1) + (-1) = 8 + 4 - 1 = 11."),
        fb("u5_n4_q9", "Find the degree of the polynomial:", "\\text{deg}(4x^5 - 2x^3y^4 + 9) = ", "7", "", ["5", "7", "12", "4"], "The degree of the second term 3 + 4 = 7 is the largest."),
        mc("u5_n4_q10", "Simplify (p. 36, ex 4a):", "5.2a - (4.5a + 4.8a^2)", "-4.8a^2 + 0.7a", ["4.8a^2 + 0.7a", "-4.8a^2 + 9.7a", "-4.1a^2"], "-4.8a^2 + 0.7a.")
      ]
    },
    {
      id: "5-5",
      title: "Polynomial Equations & SAT Sprint",
      subtitle: "Phase 5 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u5_n5_q1", "SAT Practice (p. 38, ex 21): Solve the equation:", "(18 + 4x) + (7x - 29) = 33", "x = 4", ["x = 2", "x = 5", "x = 6"], "11x - 11 = 33 => x = 4."),
        mc("u5_n5_q2", "SAT Practice (p. 38, ex 22): Solve the equation:", "(25 + 3x) - (2x - 9) = 41", "x = 7", ["x = 5", "x = 6", "x = 8"], "x + 34 = 41 => x = 7."),
        mc("u5_n5_q3", "Solve the equation (p. 36, ex 6a):", "(23 + 3x) + (8x - 41) = 15", "x = 3", ["x = 2", "x = 5", "x = -3"], "11x - 18 = 15 => 11x = 33 => x = 3."),
        mc("u5_n5_q4", "Solve the equation (p. 36, ex 6b):", "(19 + 2x) - (5x - 11) = 25", "x = \\frac{5}{3}", ["x = 5", "x = -\\frac{5}{3}", "x = 3"], "30 - 3x = 25 => 3x = 5 => x = 5/3."),
        mc("u5_n5_q5", "Solve the equation (p. 36, ex 6c):", "(3.2y - 1.8) - (5.2y + 3.4) = -5.8", "y = 0.3", ["y = 3", "y = -0.3", "y = 0.6"], "-2y - 5.2 = -5.8 => -2y = -0.6 => y = 0.3."),
        mc("u5_n5_q6", "Solve the equation (p. 36, ex 6d):", "1 - (0.5x - 15.8) = 12.8 - 0.7x", "x = -20", ["x = 20", "x = -4", "x = 15"], "16.8 - 0.5x = 12.8 - 0.7x => 0.2x = -4 => x = -20."),
        mc("u5_n5_q7", "SAT Practice (p. 39, ex 29):", "-7x + (5 + 2x) = 15 - x", "x = -2.5", ["x = -2", "x = -3.5", "x = -2.4"], "-5x + 5 = 15 - x => -4x = 10 => x = -2.5."),
        mc("u5_n5_q8", "SAT Practice (p. 39, ex 30):", "1.4x - 3 - (2.6x + 4) = 1.8x - 5", "x = -\\frac{2}{3}", ["x = -1", "x = \\frac{2}{3}", "x = -1.5"], "-1.2x - 7 = 1.8x - 5 => -3x = 2 => x = -2/3."),
        mc("u5_n5_q9", "SAT Practice (p. 38, ex 27):", "9y - 4 - (6 - 3y) = 8", "y = 1.5", ["y = 2", "y = 3", "y = 0.5"], "12y - 10 = 8 => 12y = 18 => y = 1.5."),
        mc("u5_n5_q10", "SAT Practice (p. 38, ex 28):", "0.8y - 2 - (1.2y + 3) = y - 7", "y = \\frac{10}{7}", ["y = 2", "y = 1", "y = \\frac{7}{10}"], "-0.4y - 5 = y - 7 => 1.4y = 2 => y = 2 / 1.4 = 10/7.")
      ]
    },
    {
      id: "5-6",
      title: "Unit 5 Final Test",
      subtitle: "Step 6 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u5_n6_q1", "SAT Practice (p. 38, ex 14):", "7x^2y - 5xy^2 + 3x^2y - 2xy^2 - 4x^2y", "6x^2y - 7xy^2", ["6x^2y - 3xy^2", "10x^2y - 7xy^2", "6x^2y + 7xy^2"], "(7+3-4)x^2y + (-5-2)xy^2 = 6x^2y - 7xy^2."),
        mc("u5_n6_q2", "SAT Practice (p. 38, ex 17):", "(4a^2b - 3ab^2 + 2) - (2a^2b - 5ab^2 + 1) + (a^2b + ab^2)", "3a^2b + 3ab^2 + 1", ["3a^2b - 3ab^2 + 1", "7a^2b + 3ab^2 + 1", "3a^2b + 3ab^2 + 3"], "(4-2+1)a^2b + (-3+5+1)ab^2 + (2-1) = 3a^2b + 3ab^2 + 1."),
        mc("u5_n6_q3", "SAT Practice (p. 38, ex 20): Simplify:", "(2x^2 - 3x + 1) - (x^2 - 5x + 2) - (x^2 + 2x - 3)", "2", ["0", "2x", "-2x"], "x^2: 2-1-1=0; x: -3+5-2=0; free term: 1-2+3 = 2!"),
        mc("u5_n6_q4", "SAT Practice (p. 38, ex 24): Find y or x:", "2 - (0.4x - 12.6) = 10.8 - 0.6x", "x = -19", ["x = 19", "x = -2", "x = -1.9"], "14.6 - 0.4x = 10.8 - 0.6x => 0.2x = -3.8 => x = -19."),
        mc("u5_n6_q5", "SAT Practice (p. 38, ex 26):", "3.6y + 1.2 = 5.4y - (0.9y + 0.6) + 0.9", "y = 1", ["y = 2.5", "y = 3", "y = 3.5"], "3.6y + 1.2 = 4.5y + 0.3 => 0.9y = 0.9 => y = 1."),
        mc("u5_n6_q6", "SAT Practice (p. 38, ex 25):", "5.4 - 1.2y + (3.8y - 1.4) = 2.1y + 0.8", "y = -6.4", ["y = 6.4", "y = -3.2", "y = 3.2"], "4 + 2.6y = 2.1y + 0.8 => 0.5y = -3.2 => y = -6.4."),
        mc("u5_n6_q7", "Find the unknown polynomial P (p. 36):", "P + (x^2 - 3x) = 4x^2 + 2x - 5 \\implies P = ?", "3x^2 + 5x - 5", ["3x^2 - x - 5", "5x^2 - x - 5", "3x^2 + 5x + 5"], "4x^2 - x^2 = 3x^2; 2x - (-3x) = 5x; -5."),
        mc("u5_n6_q8", "Solve the equation (p. 36, ex 6e):", "3.8 - 1.5y + (4.5y - 0.8) = 2.4y + 3", "y = 0", ["y = 1", "y = 3", "\\text{No solution}"], "3 + 3y = 2.4y + 3 => 0.6y = 0 => y = 0."),
        mc("u5_n6_q9", "Solve the equation (p. 36, ex 6f):", "4.2y + 0.8 = 6.2y - (1.1y + 0.8) + 1.2", "y = \\frac{4}{9}", ["y = \\frac{9}{4}", "y = 0.4", "y = 2"], "4.2y + 0.8 = 5.1y + 0.4 => 0.9y = 0.4 => y = 4/9."),
        mc("u5_n6_q10", "Simplify (p. 36, ex 5c):", "7xy - 3x^2 - (4xy + 5x^2 + 2) - (xy - 3x^2 - 2)", "2xy - 5x^2", ["2xy - 11x^2", "10xy - 5x^2", "2xy - 5x^2 - 4"], "xy: 7-4-1 = 2xy; x^2: -3-5+3 = -5x^2; -2+2 = 0.")
      ]
    }
  ]
};
