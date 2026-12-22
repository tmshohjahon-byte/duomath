import { mc, fb, gl } from '../questionHelpers.js';

export const unit9Data = {
  id: 9,
  worldId: 2,
  title: "Unit 9: Difference of Squares a² - b²",
  titleUz: "Difference of Squares & Composite Binomials",
  desc: "Difference of Squares a² - b², Surface Geometry, Series Expansion, Verbal Arithmetic, and All 35 SAT Tests (Book Pages 63–70)",
  color: "blue",
  bannerBg: "bg-gradient-to-r from-[#1cb0f6] to-[#0284c7]",
  lessons: [
    {
      id: "9-1",
      title: "Multiplication of joint pairs",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u9_n1_q1", "Complete the formula for the difference of squares (p. 63):", "(a - b)(a + b) = a^2 - ", "b^2", "", ["b^2", "2ab", "b", "-b^2"], "The product of compound binomials is equal to the difference of squares."),
        mc("u9_n1_q2", "Write the multiplication in polynomial form (p. 63, Ex 1c):", "(b - a)(b + a)", "b^2 - a^2", ["a^2 - b^2", "b^2 + a^2", "b^2 - 2ab + a^2"], "The difference is considered in parenthesis order: b^2 - a^2."),
        mc("u9_n1_q3", "Convert to plural (p. 63, Ex 1i):", "(n - 3m)(3m + n)", "n^2 - 9m^2", ["9m^2 - n^2", "n^2 - 3m^2", "n^2 + 9m^2"], "(n - 3m)(n + 3m) = n^2 - 9m^2."),
        mc("u9_n1_q4", "Convert to plural (p. 63, Ex 1k):", "(8c + 9d)(9d - 8c)", "81d^2 - 64c^2", ["64c^2 - 81d^2", "81d^2 + 64c^2", "9d^2 - 8c^2"], "(9d + 8c)(9d - 8c) = 81d^2 - 64c^2."),
        mc("u9_n1_q5", "Calculate the product (p. 63, Ex 2e):", "(8b + 5a)(5a - 8b)", "25a^2 - 64b^2", ["64b^2 - 25a^2", "25a^2 + 64b^2", "5a^2 - 8b^2"], "(5a + 8b)(5a - 8b) = 25a^2 - 64b^2."),
        mc("u9_n1_q6", "Write in plural form (p. 64, Ex 3b):", "(4 + y^2)(y^2 - 4)", "y^4 - 16", ["16 - y^4", "y^4 + 16", "y^2 - 16"], "(y^2 + 4)(y^2 - 4) = y^4 - 16."),
        mc("u9_n1_q7", "Multiplication with decimal coefficients (p. 64, Ex 3e):", "(10p^2 - 0.3q^2)(10p^2 + 0.3q^2)", "100p^4 - 0.09q^4", ["100p^4 - 0.9q^4", "100p^2 - 0.09q^2", "10p^4 - 0.09q^4"], "(10p^2)^2 = 100p^4, (0.3q^2)^2 = 0.09q^4."),
        mc("u9_n1_q8", "Power multiplication (p. 64, Ex 3f):", "(a^3 - b^3)(a^3 + b^3)", "a^6 - b^6", ["a^9 - b^9", "a^6 + b^6", "a^6 - 2a^3b^3 + b^6"], "(a^3)^2 - (b^3)^2 = a^6 - b^6."),
        mc("u9_n1_q9", "Write in plural form (p. 64, Ex 4b):", "(5a - b^3)(b^3 + 5a)", "25a^2 - b^6", ["b^6 - 25a^2", "25a^2 - b^9", "25a^2 + b^6"], "(5a - b^3)(5a + b^3) = 25a^2 - b^6."),
        mc("u9_n1_q10", "Write in plural form (p. 64, Ex 4e):", "(1.2c^2 - 7a^2)(1.2c^2 + 7a^2)", "1.44c^4 - 49a^4", ["14.4c^4 - 49a^4", "1.44c^4 + 49a^4", "1.44c^2 - 49a^2"], "1.2^2 = 1.44, 7^2 = 49 => 1.44c^4 - 49a^4.")
      ]
    },
    {
      id: "9-2",
      title: "Area Problem, Points & Chain Multiplication",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u9_n2_q1", "Geometric problem (p. 64, Ex 5): Surface of a rectangle with sides (a+b) and (a-b) 49. If a and b are natural numbers (a > b > 0), find a · b:", "(a + b)(a - b) = 49 \\implies a \\cdot b = ?", "600", ["48", "24", "49"], "a^2 - b^2 = 49 va a > b > 0 => a + b = 49, a - b = 1 => a = 25, b = 24 => a·b = 600."),
        mc("u9_n2_q2", "Choose the correct sign (p. 64, Ex 6a):", "(-y + x)(x + y)", "x^2 - y^2", ["y^2 - x^2", "-x^2 - y^2", "x^2 + y^2"], "(-y + x) = (x - y) => (x - y)(x + y) = x^2 - y^2."),
        mc("u9_n2_q3", "Find the product (p. 64, Ex 6b):", "(-a - b)(b - a)", "a^2 - b^2", ["b^2 - a^2", "-(a + b)^2", "-a^2 - b^2"], "-(a + b)(-(a - b)) = (a + b)(a - b) = a^2 - b^2."),
        mc("u9_n2_q4", "Be careful (p. 64, Ex 6c):", "(-b - c)(b - c)", "c^2 - b^2", ["b^2 - c^2", "-b^2 - c^2", "(b - c)^2"], "(-c - b)(-c + b) = (-c)^2 - b^2 = c^2 - b^2."),
        mc("u9_n2_q5", "Write in the plural form (p. 64, Ex 7d):", "-3a(a + 5)(-5 - a)", "3a^3 + 30a^2 + 75a", ["3a^3 - 75a", "-3a^3 + 75a", "-3a^3 - 30a^2 - 75a"], "(-5 - a) = -(a + 5) => -3a(-(a+5)^2) = 3a(a^2+10a+25) = 3a^3 + 30a^2 + 75a."),
        mc("u9_n2_q6", "Chain multiplication (p. 64, Ex 8c):", "(b - 2)(b + 2)(b^2 + 4)", "b^4 - 16", ["b^4 + 16", "b^4 - 8b^2 + 16", "b^2 - 16"], "(b^2 - 4)(b^2 + 4) = b^4 - 16."),
        mc("u9_n2_q7", "Chain multiplication (p. 64, Ex 8d):", "(3 - y)(3 + y)(9 + y^2)", "81 - y^4", ["y^4 - 81", "81 + y^4", "18 - y^4"], "(9 - y^2)(9 + y^2) = 81 - y^4."),
        mc("u9_n2_q8", "Chain multiplication (p. 64, Ex 8f):", "(c^4 + 1)(c^2 + 1)(c^2 - 1)", "c^8 - 1", ["c^{16} - 1", "c^8 + 1", "c^4 - 1"], "(c^2 + 1)(c^2 - 1) = c^4 - 1 => (c^4 + 1)(c^4 - 1) = c^8 - 1."),
        mc("u9_n2_q9", "Simplify (p. 64, Ex 9a):", "(0.8x + 15)(0.8x - 15) + 0.36x^2", "x^2 - 225", ["0.28x^2 - 225", "x^2 + 225", "x^2 - 15"], "0.64x^2 - 225 + 0.36x^2 = x^2 - 225."),
        mc("u9_n2_q10", "Simplify (p. 64, Ex 9e):", "100x^2 - (5x - 4)(4 + 5x)", "75x^2 + 16", ["75x^2 - 16", "125x^2 + 16", "75x^2 - 8x + 16"], "100x^2 - (25x^2 - 16) = 75x^2 + 16.")
      ]
    },
    {
      id: "9-3",
      title: "Polynomial Simplification & Path Problem",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u9_n3_q1", "Simplify (p. 65, Ex 10d):", "(3m - 2)(3m + 2) + 4", "9m^2", ["9m^2 + 8", "9m^2 - 8", "3m^2"], "9m^2 - 4 + 4 = 9m^2."),
        mc("u9_n3_q2", "Simplify (p. 65, Ex 10e):", "25n^2 - (7 + 5n)(7 - 5n)", "50n^2 - 49", ["-49", "50n^2 + 49", "49 - 50n^2"], "25n^2 - (49 - 25n^2) = 50n^2 - 49."),
        mc("u9_n3_q3", "Simplify (p. 65, Ex 11a):", "(x - 2)(x + 2) - x(x + 5)", "-5x - 4", ["5x - 4", "-5x + 4", "2x^2 - 5x - 4"], "x^2 - 4 - x^2 - 5x = -5x - 4."),
        mc("u9_n3_q4", "Simplify (p. 65, Ex 11b):", "m(m - 4) + (3 - m)(3 + m)", "-4m + 9", ["2m^2 - 4m + 9", "-4m - 9", "4m + 9"], "m^2 - 4m + 9 - m^2 = -4m + 9."),
        mc("u9_n3_q5", "Simplify (p. 65, Ex 12a):", "(5a - 3c)(5a + 3c) - (7c - a)(7c + a)", "26a^2 - 58c^2", ["24a^2 - 40c^2", "26a^2 + 40c^2", "24a^2 - 58c^2"], "(25a^2 - 9c^2) - (49c^2 - a^2) = 26a^2 - 58c^2."),
        mc("u9_n3_q6", "Simplify (p. 65, Ex 12c):", "(3x - 4y)^2 - (3x - 4y)(3x + 4y)", "32y^2 - 24xy", ["-24xy", "18x^2 - 24xy", "32y^2 + 24xy"], "(9x^2 - 24xy + 16y^2) - (9x^2 - 16y^2) = 32y^2 - 24xy."),
        mc("u9_n3_q7", "Road problem (p. 65, Ex 13): What is the shortest way to get to the child's house? (Roads: 25^2 - 7^2, 10^2 - 8^2, 15^2 - 9^2 meters)", "\\text{Which way is the shortest?}", "10^2 - 8^2", ["25^2 - 7^2", "15^2 - 9^2", "\\text{All things equal}"], "25^2-7^2=576 m; 15^2-9^2=144 m; 10^2-8^2=36 m (the shortest green path!)."),
        mc("u9_n3_q8", "Trinomial compound multiplication (p. 65, Ex 14c):", "(a + b + c)(a + b - c)", "a^2 + 2ab + b^2 - c^2", ["a^2 + b^2 - c^2", "a^2 - b^2 - c^2", "a^2 + 2ab - b^2 + c^2"], "(a + b)^2 - c^2 = a^2 + 2ab + b^2 - c^2."),
        mc("u9_n3_q9", "Calculate (p. 65, Ex 14k):", "(x^2 + 2)^2 - (x - 2)(x + 2)(x^2 + 4)", "4x^2 + 20", ["4x^2 - 12", "20", "4x^2 + 12"], "(x^4 + 4x^2 + 4) - (x^4 - 16) = 4x^2 + 20."),
        fb("u9_n3_q10", "Replace * with the appropriate singular (p. 65, Ex 15c):", "(5x + ", "0.4y^2", ")(5x - 0.4y^2) = 25x^2 - 0.16y^4", ["0.4y^2", "0.04y^2", "0.4y", "0.8y^2"], "(0.4y^2)^2 = 0.16y^4.")
      ]
    },
    {
      id: "9-4",
      title: "? restore & factorize",
      subtitle: "Step 4",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u9_n4_q1", "'?' find the appropriate term instead (p. 66, Ex 16a):", "(", "2c", " - 15a)(2c + 15a) = 4c^2 - 225a^2", ["2c", "4c", "c", "15a"], "(2c)^2 = 4c^2."),
        fb("u9_n4_q2", "'?' substitute the appropriate expression (p. 66, Ex 16b):", "(", "0.7x^3", " - c)(0.7x^3 + c) = 0.49x^6 - c^2", ["0.7x^3", "0.49x^3", "7x^3", "0.7x^2"], "(0.7x^3)^2 = 0.49x^6."),
        mc("u9_n4_q3", "Divide into multipliers (p. 66, Ex 17g):", "-49a^2 + 16b^2", "(4b - 7a)(4b + 7a)", ["(7a - 4b)(7a + 4b)", "(16b - 49a)(b + a)", "-(7a - 4b)^2"], "16b^2 - 49a^2 = (4b - 7a)(4b + 7a)."),
        mc("u9_n4_q4", "Divide the decimal expression (p. 66, Ex 17h):", "0.01n^2 - 4m^2", "(0.1n - 2m)(0.1n + 2m)", ["(0.01n - 2m)(0.01n + 2m)", "(0.1n - 4m)(0.1n + 4m)", "(0.1n - 2m)^2"], "0.01n^2 = (0.1n)^2 => (0.1n - 2m)(0.1n + 2m)."),
        mc("u9_n4_q5", "Divide the upper level (p. 66, Ex 18a):", "x^4 - 9", "(x^2 - 3)(x^2 + 3)", ["(x - 3)(x + 3)", "(x^2 - 3)^2", "(x^2 - 9)(x^2 + 1)"], "(x^2)^2 - 3^2 = (x^2 - 3)(x^2 + 3)."),
        mc("u9_n4_q6", "Separate completely (p. 66, Ex 18i):", "a^4 - b^4", "(a - b)(a + b)(a^2 + b^2)", ["(a^2 - b^2)^2", "(a^2 - b)(a^2 + b)", "(a - b)^2(a + b)^2"], "(a^2 - b^2)(a^2 + b^2) = (a - b)(a + b)(a^2 + b^2)."),
        mc("u9_n4_q7", "Separate completely (p. 66, Ex 18e):", "c^6 - d^6 \\text{ (by the method of the difference of squares)}", "(c^3 - d^3)(c^3 + d^3)", ["(c^2 - d^2)(c^4 + d^4)", "(c^3 - d^3)^2", "(c - d)^3(c + d)^3"], "(c^3)^2 - (d^3)^2 = (c^3 - d^3)(c^3 + d^3)."),
        mc("u9_n4_q8", "Factorize (p. 67, Ex 22e):", "1 - 49p^{10}", "(1 - 7p^5)(1 + 7p^5)", ["(1 - 7p^2)(1 + 7p^2)", "(1 - 49p^5)(1 + p^5)", "(1 - 7p^5)^2"], "49p^{10} = (7p^5)^2."),
        mc("u9_n4_q9", "Geometry (p. 67, Ex 21): Triangle legs (x+6) and (x-6), area 32. Find x (x > 6):", "\\frac{(x + 6)(x - 6)}{2} = 32 \\implies x = ?", "10", ["8", "12", "14"], "x^2 - 36 = 64 => x^2 = 100 => x = 10."),
        mc("u9_n4_q10", "Second triangle (p. 67, Ex 21): Legs (x-5) and (x+5), area 72. Find x (x > 5):", "\\frac{(x - 5)(x + 5)}{2} = 72 \\implies x = ?", "13", ["11", "12", "17"], "x^2 - 25 = 144 => x^2 = 169 => x = 13.")
      ]
    },
    {
      id: "9-5",
      title: "Complex Sorting & Quick Verbal Calculation",
      subtitle: "Step 5",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u9_n5_q1", "Write in multiplicative form (p. 67, Ex 23a):", "(x + 3)^2 - 1", "(x + 2)(x + 4)", ["(x + 3)(x + 1)", "(x - 2)(x + 4)", "(x + 2)^2"], "(x + 3 - 1)(x + 3 + 1) = (x + 2)(x + 4)."),
        mc("u9_n5_q2", "Separate (p. 67, Ex 23b):", "64 - (b + 1)^2", "(7 - b)(9 + b)", ["(8 - b)(8 + b)", "(7 + b)(9 - b)", "(9 - b)(7 - b)"], "(8 - (b+1))(8 + b + 1) = (7 - b)(9 + b)."),
        mc("u9_n5_q3", "Separate (p. 67, Ex 23c):", "(4a - 3)^2 - 16", "(4a - 7)(4a + 1)", ["(4a - 1)(4a + 7)", "(4a - 19)(4a + 13)", "(4a - 7)^2"], "(4a - 3 - 4)(4a - 3 + 4) = (4a - 7)(4a + 1)."),
        mc("u9_n5_q4", "Separate and condense (p. 67, Ex 24a):", "(2x + y)^2 - (x - 2y)^2", "(x + 3y)(3x - y)", ["3(x - y)(x + 3y)", "3(x + y)(x - 3y)", "(3x + y)(x - 3y)"], "((2x+y)-(x-2y))((2x+y)+(x-2y)) = (x + 3y)(3x - y)."),
        mc("u9_n5_q5", "Separate and condense (p. 67, Ex 24c):", "(m + n)^2 - (m - n)^2", "4mn", ["2m^2 + 2n^2", "2mn", "m^2 - n^2"], "((m+n)-(m-n))((m+n)+(m-n)) = (2n)(2m) = 4mn."),
        mc("u9_n5_q6", "Calculate with the formula (p. 67, Ex 25c):", "201 \\cdot 199", "39999", ["39991", "40001", "39899"], "(200 + 1)(200 - 1) = 40000 - 1 = 39999."),
        mc("u9_n5_q7", "Calculate with the formula (p. 67, Ex 25e):", "1002 \\cdot 998", "999996", ["999998", "999994", "1000004"], "(1000 + 2)(1000 - 2) = 1000000 - 4 = 999996."),
        mc("u9_n5_q8", "Calculate (p. 67, Ex 26c):", "126^2 - 74^2", "10400", ["5200", "10000", "1040"], "(126 - 74)(126 + 74) = 52 · 200 = 10400."),
        mc("u9_n5_q9", "Calculate the fraction (p. 68, Ex 27a):", "\\frac{36}{13^2 - 11^2}", "\\frac{3}{4}", ["\\frac{1}{2}", "\\frac{3}{2}", "\\frac{9}{4}"], "13^2 - 11^2 = (13-11)(13+11) = 2·24 = 48; 36/48 = 3/4."),
        mc("u9_n5_q10", "Calculate the fraction (p. 68, Ex 27c):", "\\frac{53^2 - 27^2}{79^2 - 51^2}", "\\frac{4}{7}", ["\\frac{1}{2}", "\\frac{2}{5}", "\\frac{5}{7}"], "Quotient: 26·80 = 2080. Denominator: 28·130 = 3640. 2080/3640 = 208/364 = 4/7.")
      ]
    },
    {
      id: "9-6",
      title: "Quadratic differential equations",
      subtitle: "Step 6",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u9_n6_q1", "Solve the equation (p. 68, Ex 28b):", "y^2 - 81 = 0", "\\pm 9", ["9", "-9", "\\pm 81"], "(y - 9)(y + 9) = 0 => y = 9 or y = -9."),
        mc("u9_n6_q2", "Solve the equation (p. 68, Ex 28c):", "\\frac{1}{196} - x^2 = 0", "\\pm \\frac{1}{14}", ["\\pm \\frac{1}{16}", "\\frac{1}{14}", "\\pm \\frac{1}{98}"], "196 = 14^2 => (1/14 - x)(1/14 + x) = 0."),
        mc("u9_n6_q3", "Solve the equation (p. 68, Ex 28g):", "4x^2 - 9 = 0", "\\pm \\frac{3}{2}", ["\\pm \\frac{2}{3}", "\\pm \\frac{9}{4}", "\\frac{3}{2}"], "(2x - 3)(2x + 3) = 0 => x = ±3/2."),
        mc("u9_n6_q4", "Solve the equation (p. 68, Ex 28h):", "25x^2 - 16 = 0", "\\pm \\frac{4}{5}", ["\\pm \\frac{5}{4}", "\\pm \\frac{16}{25}", "\\frac{4}{5}"], "(5x - 4)(5x + 4) = 0 => x = ±4/5."),
        mc("u9_n6_q5", "Solve the equation (p. 68, Ex 29a):", "8m(1 + 2m) - (4m + 3)(4m - 3) = 2m", "-1.5", ["1.5", "-3", "3"], "8m + 16m^2 - (16m^2 - 9) = 2m => 8m + 9 = 2m => 6m = -9 => m = -1.5."),
        mc("u9_n6_q6", "Solve the equation (p. 68, Ex 29c):", "(6x - 1)(6x + 1) - 4x(9x + 2) = -1", "0", ["1", "-1", "\\frac{1}{8}"], "36x^2 - 1 - 36x^2 - 8x = -1 => -8x = 0 => x = 0."),
        mc("u9_n6_q7", "Solve the equation (p. 68, Ex 30a):", "(x + 5)^2 - (x - 1)^2 = 48", "2", ["3", "4", "-2"], "(x + 5 - x + 1)(x + 5 + x - 1) = 6(2x + 4) = 48 => 2x + 4 = 8 => x = 2."),
        mc("u9_n6_q8", "Solve the equation (p. 68, Ex 30c):", "(x + 3)(x - 3) - x(x - 2) = 1", "5", ["4", "6", "-5"], "x^2 - 9 - x^2 + 2x = 1 => 2x = 10 => x = 5."),
        mc("u9_n6_q9", "Solve the equation (p. 68, Ex 30d):", "(2x + 5)(2x - 5) - (2x - 1)^2 = 4", "7.5", ["5", "6.5", "-7.5"], "(4x^2 - 25) - (4x^2 - 4x + 1) = 4x - 26 = 4 => 4x = 30 => x = 7.5."),
        mc("u9_n6_q10", "Solve the equation (p. 68, Ex 30f):", "2(x + 3)^2 - 2(x + 5)(x - 5) = 5", "-5.25", ["-5", "5.25", "-4.5"], "2(x^2 + 6x + 9) - 2(x^2 - 25) = 12x + 68 = 5 => 12x = -63 => x = -63/12 = -5.25.")
      ]
    },
    {
      id: "9-7",
      title: "Difference of Squares Vocabulary & SAT I (1–15)",
      subtitle: "Stage 7 • Vocabulary & SAT",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u9_n7_q1", "Match the terms (p. 69):", [
          { en: "conjugate binomials", uz: "joint pairs" },
          { en: "difference of squares", uz: "difference of squares" },
          { en: "perfect square term", uz: "full square term" },
          { en: "sign reversal", uz: "sign switching" }
        ], "Conjugate binomials are pairs of (a-b) and (a+b)."),
        gl("u9_n7_q2", "Match the terms (p. 69):", [
          { en: "factorization pattern", uz: "separation formula" },
          { en: "reverse expansion", uz: "reverse propagation" },
          { en: "squared quantity", uz: "quadratic expression" },
          { en: "inverse identity", uz: "the opposite is true" }
        ], "Reverse expansion."),
        mc("u9_n7_q3", "SAT Practice (p. 69, ex 2): Find the equivalent expression:", "\\frac{2^{(a+b)^2}}{2^{(a-b)^2}}", "16^{ab}", ["8^{a+b}", "8^{ab}", "16^{a+b}"], "2^{(a+b)^2 - (a-b)^2} = 2^{4ab} = (2^4)^{ab} = 16^{ab}."),
        mc("u9_n7_q4", "SAT Practice (p. 69, ex 3): Simplify:", "\\left(\\frac{a + b}{2}\\right)^2 - \\left(\\frac{a - b}{2}\\right)^2", "ab", ["-ab", "\\frac{2ab + b^2}{2}", "ab + b^2"], "\\frac{(a+b)^2 - (a-b)^2}{4} = \\frac{4ab}{4} = ab."),
        mc("u9_n7_q5", "SAT Practice (p. 69, ex 4): Simplify the fraction:", "\\frac{16a^2 - 9b^2}{4a + 3b}", "4a - 3b", ["4a + 3b", "16a - 9b", "4a - 9b"], "\\frac{(4a - 3b)(4a + 3b)}{4a + 3b} = 4a - 3b."),
        mc("u9_n7_q6", "SAT Practice (p. 69, ex 5): Calculate the value of:", "\\frac{102^2 - 100^2}{51^2 - 50^2}", "4", ["2", "3", "6"], "Quotient: 2·202 = 404. Denominator: 1·101 = 101. 404 / 101 = 4."),
        mc("u9_n7_q7", "SAT Practice (p. 69, ex 6): Reduce the fraction:", "\\frac{x^2 + 5x + 6}{x^2 - 4}", "\\frac{x + 3}{x - 2}", ["\\frac{x + 2}{x - 2}", "\\frac{x + 3}{x + 2}", "\\frac{x + 2}{x + 2}"], "\\frac{(x + 2)(x + 3)}{(x - 2)(x + 2)} = \\frac{x + 3}{x - 2}."),
        mc("u9_n7_q8", "SAT Practice (p. 69, ex 8): x, y ∈ ℤ⁺ and x² - y² = 19. Find x:", "x^2 - y^2 = 19 \\implies x = ?", "10", ["9", "11", "19"], "(x-y)(x+y)=19 (prime number) => x-y=1, x+y=19 => 2x=20 => x=10."),
        mc("u9_n7_q9", "SAT Practice (p. 69, ex 9): x, y ∈ ℤ⁺ and x² - y² = -7. find x:", "x^2 - y^2 = -7 \\implies x = ?", "3", ["2", "4", "5"], "y^2 - x^2 = 7 => y-x=1, y+x=7 => y=4, x=3."),
        mc("u9_n7_q10", "SAT Practice (p. 69, ex 11): Divide by prime factors:", "p^4 - 81", "(p^2 + 9)(p + 3)(p - 3)", ["(p^2 + 9)(p^2 - 9)", "(p^2 - 9)(p^2 - 9)", "(p + 3)^2(p - 3)^2"], "(p^2 + 9)(p^2 - 9) = (p^2 + 9)(p + 3)(p - 3).")
      ]
    },
    {
      id: "9-8",
      title: "SAT Practice II (16–35) & Unit 9 Test",
      subtitle: "Stage 8 • Big Test",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u9_n8_q1", "SAT Practice (p. 70, ex 16): Break down completely:", "x^3 - 36x", "x(x - 6)(x + 6)", ["x(x^2 - 36)", "x(x - 6)^2", "(x^2 - 6)(x + 6)"], "x(x^2 - 36) = x(x - 6)(x + 6)."),
        mc("u9_n8_q2", "SAT Practice (p. 70, ex 18): Break down completely:", "5x^3 - 80x", "5x(x - 4)(x + 4)", ["5x(x^2 - 16)", "5x(x - 4)^2", "x(5x^2 - 80)"], "5x(x^2 - 16) = 5x(x - 4)(x + 4)."),
        mc("u9_n8_q3", "SAT Practice (p. 70, ex 19): Break down completely:", "20x^3 - 45x", "5x(2x - 3)(2x + 3)", ["5x(4x^2 - 9)", "5x(2x - 3)^2", "x(20x^2 - 45)"], "5x(4x^2 - 9) = 5x(2x - 3)(2x + 3)."),
        mc("u9_n8_q4", "SAT Practice (p. 70, ex 22): Break down completely:", "x^4 + 6x^2 - 7", "(x^2 + 7)(x - 1)(x + 1)", ["(x^2 + 7)(x^2 - 1)", "(x^2 - 1)(x^2 + 7)", "(x^2 + 1)(x^2 + 7)"], "(x^2 + 7)(x^2 - 1) = (x^2 + 7)(x - 1)(x + 1)."),
        mc("u9_n8_q5", "SAT Practice (p. 70, ex 24): Break down completely:", "36x^4 - 16y^4", "4(3x^2 - 2y^2)(3x^2 + 2y^2)", ["(6x^2 - 4y^2)(6x^2 + 4y^2)", "(6x^2 - 4y^2)^2", "4(9x^4 - 4y^4)"], "4(9x^4 - 4y^4) = 4(3x^2 - 2y^2)(3x^2 + 2y^2)."),
        mc("u9_n8_q6", "SAT Practice (p. 70, ex 25): Break down completely:", "9x^2 - 24xy + 16y^2 - 25z^2", "(3x - 4y - 5z)(3x - 4y + 5z)", ["(3x - 4y)^2 - 25z^2", "(3x + 4y - 5z)(3x + 4y + 5z)", "(9x^2 - 24xy + 16y^2)(25z^2)"], "(3x - 4y)^2 - (5z)^2 = (3x - 4y - 5z)(3x - 4y + 5z)."),
        mc("u9_n8_q7", "SAT Practice (p. 70, ex 26): Break down completely:", "81a^4 - 64b^4", "(9a^2 - 8b^2)(9a^2 + 8b^2)", ["(3a - 2b)^4", "(81a^2 - 64b^2)", "(9a^2 - 8b^2)^2"], "(9a^2)^2 - (8b^2)^2 = (9a^2 - 8b^2)(9a^2 + 8b^2)."),
        mc("u9_n8_q8", "SAT Practice (p. 70, ex 29): Break down completely:", "x^2 - 14x + 49 - y^2", "(x - 7 - y)(x - 7 + y)", ["(x + 7 - y)(x + 7 + y)", "(x - 7)^2 - y", "(x^2 - 14x + 49)(y^2)"], "(x - 7)^2 - y^2 = (x - 7 - y)(x - 7 + y)."),
        mc("u9_n8_q9", "SAT Practice (p. 70, ex 31): Break down completely:", "27x^3 - 125y^3", "(3x - 5y)(9x^2 + 15xy + 25y^2)", ["(3x + 5y)(9x^2 - 15xy + 25y^2)", "(27x - 125y)(x^2 + y^2)", "(3x - 5y)^3"], "(3x)^3 - (5y)^3 = (3x - 5y)(9x^2 + 15xy + 25y^2)."),
        mc("u9_n8_q10", "SAT Practice (p. 70, ex 33): Factor the trinomial:", "12y^2 - 11y - 5", "(3y + 1)(4y - 5)", ["(6y - 5)(2y + 1)", "(3y - 1)(4y + 5)", "(12y + 5)(y - 1)"], "12y^2 - 15y + 4y - 5 = 3y(4y - 5) + (4y - 5) = (3y + 1)(4y - 5).")
      ]
    }
  ]
};
