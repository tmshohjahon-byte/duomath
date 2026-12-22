import { mc, fb, gl } from './questionHelpers.js';

export const unit7Data = {
  id: 7,
  title: "Unit 7: Factorization & Special Products",
  titleUz: "Multiplication & Short Multiplication",
  desc: "Common Multiplication, Grouping, Quadratic and Cubic Formulas, Differences of Squares, and Algebraic Fractions (Book pages 43–81)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#ce82ff] to-[#993aff]",
  lessons: [
    {
      id: "7-1",
      title: "Common Factor Factor (GCF)",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u7_n1_q1", "Remove the common multiplier from the parentheses (p. 43):", "-6x + 12y", "-6(x - 2y)", ["-6(x + 2y)", "6(x - 2y)", "-6(x - 12y)"], "When you subtract -6, +12y in parentheses is -2y."),
        fb("u7_n1_q2", "Remove the common parenthesis (p. 45):", "8m(a - 3) + n(a - 3) = (a - 3)(", "8m + n", ")", ["8m + n", "8m - n", "8mn", "m + n"], "Both terms have a common factor (a - 3)."),
        mc("u7_n1_q3", "Divide the expression into multipliers (p. 45, ex g):", "a(b - c) + d(c - b)", "(b - c)(a - d)", ["(b - c)(a + d)", "(c - b)(a + d)", "(b + c)(a - d)"], "(c - b) = -(b - c) => (b - c)(a - d)."),
        mc("u7_n1_q4", "Proof problem (p. 45, ex 9a): By what number is the following sum divisible without a remainder?", "16^5 + 16^4 = 16^4(16 + 1)", "17", ["15", "19", "21"], "Since 16^4 · 17, it is divisible by 17 without a remainder."),
        mc("u7_n1_q5", "SAT Practice (p. 71, ex 35): Break down completely:", "15a^2b - 20ab^2", "5ab(3a - 4b)", ["5a(3ab - 4b^2)", "15ab(a - 4b)", "5ab(3a + 4b)"], "ECUB(15, 20) = 5, common letters ab."),
        mc("u7_n1_q6", "SAT Practice (p. 46, ex 1): If (x - 3)(x + 3) = a, then (2x - 6)(x + 3) = ?", "(2x - 6)(x + 3) = ?", "2a", ["3a", "4a", "6a"], "2x - 6 = 2(x - 3) => 2(x - 3)(x + 3) = 2a."),
        mc("u7_n1_q7", "SAT Practice (p. 46, ex 2): Factor out:", "42xy^2 + 63xy^3", "21xy^2(2 + 3y)", ["21xy(2y + 3y)", "7xy^2(6 + 9y)", "21x^2y^2(2 + 3y)"], "21xy^2 is a common factor."),
        mc("u7_n1_q8", "SAT Practice (p. 46, ex 4): Multiply:", "12x^2y - 18xy^2z", "6xy(2x - 3yz)", ["6x^2y(2x - 3yz)", "6xy^2(2x - 3yz)", "3xy(4x - 6yz)"], "We subtract the common factor 6xy: 6xy(2x - 3yz)."),
        mc("u7_n1_q9", "Proof problem (p. 45, ex 9b): By what number is the following difference divisible?", "38^9 - 38^8 = 38^8(38 - 1)", "37", ["39", "35", "41"], "38^8 · 37 is divisible by 37."),
        mc("u7_n1_q10", "Proof problem (p. 45, ex 10a): By what number is the following expression divisible?", "7^8 - 7^7 + 7^6 = 7^6(7^2 - 7 + 1)", "43", ["41", "49", "55"], "49 - 7 + 1 = 43.")
      ]
    },
    {
      id: "7-2",
      title: "Grouping Method (Grouping Method)",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u7_n2_q1", "Divide by grouping method (p. 77, ex 5):", "4xy + 12y - 4x - 12", "4(x + 3)(y - 1)", ["4(x - 3)(y + 1)", "(x + 3)(4y + 4)", "4(x + 3)(y + 1)"], "4y(x + 3) - 4(x + 3) = 4(x + 3)(y - 1)."),
        mc("u7_n2_q2", "SAT Practice (p. 70, ex 32): Separate the three:", "6x^2 + 17x + 12", "(3x + 4)(2x + 3)", ["(6x + 3)(x + 4)", "(3x - 4)(2x - 3)", "(x + 3)(6x + 4)"], "6x^2 + 9x + 8x + 12 = (3x + 4)(2x + 3)."),
        mc("u7_n2_q3", "SAT Practice (p. 46, ex 6): Break down completely:", "5a^2b - 10abc + 5bc^2", "5b(a - c)^2", ["5b(a - b)^2", "5c(a - b)^2", "5a(b - c)^2"], "5b(a^2 - 2ac + c^2) = 5b(a - c)^2."),
        fb("u7_n2_q4", "Solve the equation separately (p. 45):", "x^2 + 12x = 0 \\implies x(", "x + 12", ") = 0", ["x + 12", "x - 12", "12x", "x + 6"], "x(x + 12) = 0."),
        mc("u7_n2_q5", "Group (p. 77, ex 13):", "x^2 - 2xc + c^2 - d^2", "(x - c - d)(x - c + d)", ["(x + c - d)(x + c + d)", "(x - c - d)^2", "(x - d)(x + d) - 2xc"], "(x - c)^2 - d^2 = (x - c - d)(x - c + d)."),
        mc("u7_n2_q6", "Group (p. 77, ex 14):", "c^2 + 2c + 1 - a^2", "(c + 1 - a)(c + 1 + a)", ["(c - 1 - a)(c - 1 + a)", "(c + 1)^2 + a^2", "(c + a)(c - a) + 2c"], "(c + 1)^2 - a^2 = (c + 1 - a)(c + 1 + a)."),
        mc("u7_n2_q7", "Group (p. 77, ex 19):", "b^2 - c^2 - 8b + 16", "(b - 4 - c)(b - 4 + c)", ["(b + 4 - c)(b + 4 + c)", "(b - c - 4)^2", "(b - 8)(b + 2) - c^2"], "(b - 4)^2 - c^2 = (b - 4 - c)(b - 4 + c)."),
        mc("u7_n2_q8", "SAT Practice (p. 46, ex 8): Distinguish:", "1 + 2x - x(1 + 2x)", "(1 + 2x)(1 - x)", ["(1 - 2x)^2", "-x(1 + 2x)", "x(1 - 2x)"], "We remove (1 + 2x) from the bracket: (1 + 2x)(1 - x)."),
        mc("u7_n2_q9", "SAT Practice (p. 46, ex 9): Sort by grouping:", "mn - 5n - m + 5", "(m - 5)(n - 1)", ["(m + 5)(n - 1)", "(m - 5)(n + 1)", "(m + 5)(n + 1)"], "n(m - 5) - 1(m - 5) = (m - 5)(n - 1)."),
        mc("u7_n2_q10", "Find all the roots of the equation (p. 77, eq a):", "x^3 - x = 0", "-1,\\; 0,\\; 1", ["0,\\; 1", "-1,\\; 1", "\\text{Only } 0"], "x(x - 1)(x + 1) = 0.")
      ]
    },
    {
      id: "7-3",
      title: "The square of the doublet: (a ± b)²",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u7_n3_q1", "Complete the difference square formula (p. 53):", "(a - b)^2 = a^2 ", "-", " 2ab + b^2", ["+", "-", "\\times", "\\div"], "(a - b)^2 = a^2 - 2ab + b^2."),
        mc("u7_n3_q2", "Write in plural form (p. 53):", "(3x - 5)^2", "9x^2 - 30x + 25", ["9x^2 - 15x + 25", "9x^2 + 30x + 25", "9x^2 - 25"], "(3x)^2 - 2(3x)(5) + 25 = 9x^2 - 30x + 25."),
        mc("u7_n3_q3", "Spread (p. 53, ex 1a):", "(a + 13)^2", "a^2 + 26a + 169", ["a^2 + 13a + 169", "a^2 + 26a + 26", "a^2 + 169"], "a^2 + 26a + 169."),
        mc("u7_n3_q4", "Write in plural form (p. 53):", "(2x + 3)^2", "4x^2 + 12x + 9", ["4x^2 + 6x + 9", "2x^2 + 12x + 9", "4x^2 + 9"], "(2x)^2 + 2(2x)(3) + 9 = 4x^2 + 12x + 9."),
        mc("u7_n3_q5", "Spread (p. 53, ex 1b):", "(x + 9)^2", "x^2 + 18x + 81", ["x^2 + 9x + 81", "x^2 + 18x + 18", "x^2 + 81"], "x^2 + 18x + 81."),
        mc("u7_n3_q6", "Convert to polynomial (p. 54, ex a):", "(-x + 5)^2", "x^2 - 10x + 25", ["-x^2 - 10x + 25", "x^2 + 10x + 25", "-x^2 + 25"], "(5 - x)^2 = x^2 - 10x + 25."),
        fb("u7_n3_q7", "Find the empty term to be a perfect square (p. 57, ex 24e):", "b^2 + 20b + ", "100", " = (b + 10)^2", ["10", "20", "100", "400"], "10^2 = 100."),
        fb("u7_n3_q8", "Fill in the blank (p. 57, ex 23a):", "(", "a", " + 2b)^2 = a^2 + 4ab + 4b^2", ["a", "2a", "a^2", "4a"], "The first term is a."),
        mc("u7_n3_q9", "Simplify (p. 54, ex 7b):", "(2a + 6b)^2 - 24ab", "4a^2 + 36b^2", ["4a^2 - 24ab + 36b^2", "4a^2 + 6b^2", "(2a + 6b)^2"], "(4a^2 + 24ab + 36b^2) - 24ab = 4a^2 + 36b^2."),
        mc("u7_n3_q10", "SAT Practice (p. 70, ex 28): Complete the square:", "4m^2 + 20mn + 25n^2", "(2m + 5n)^2", ["(4m + 5n)^2", "(2m - 5n)^2", "(m + 5n)^2"], "(2m + 5n)^2.")
      ]
    },
    {
      id: "7-4",
      title: "Difference of squares: a² - b²",
      subtitle: "Step 4",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u7_n4_q1", "Complete the formula for the difference of squares (p. 63):", "a^2 - b^2 = (a - b)(", "a + b", ")", ["a + b", "a - b", "a^2 + b^2", "2ab"], "(a - b)(a + b)."),
        mc("u7_n4_q2", "Separate (p. 63):", "9x^2 - 16", "(3x - 4)(3x + 4)", ["(3x - 4)^2", "(9x - 4)(x + 4)", "(3x - 8)(3x + 2)"], "(3x)^2 - 4^2 = (3x - 4)(3x + 4)."),
        mc("u7_n4_q3", "Calculate with the formula (p. 68, ex 27):", "53^2 - 27^2 = ?", "2080", ["1040", "2600", "2000"], "(53 - 27)(53 + 27) = 26 · 80 = 2080."),
        mc("u7_n4_q4", "SAT Practice (p. 69, ex 1):", "(x + y)(x - y)(x^2 + y^2)", "x^4 - y^4", ["x^4 - 2x^2y^2 + y^4", "x^4 + 2x^2y^2 + y^4", "x^4 + y^4"], "(x^2 - y^2)(x^2 + y^2) = x^4 - y^4."),
        mc("u7_n4_q5", "SAT Practice (p. 71, ex 34): Break down completely:", "2x^2 - 18", "2(x - 3)(x + 3)", ["(2x - 18)(x + 1)", "(x - 9)(2x + 2)", "2(x - 9)(x + 9)"], "2(x^2 - 9) = 2(x - 3)(x + 3)."),
        mc("u7_n4_q6", "Separate (p. 63):", "25m^2 - 9n^2", "(5m - 3n)(5m + 3n)", ["(5m - 3n)^2", "(25m - 9n)(m + n)", "(5m + 9n)(5m - n)"], "(5m - 3n)(5m + 3n)."),
        mc("u7_n4_q7", "Separate (p. 63):", "16a^2 - 49", "(4a - 7)(4a + 7)", ["(4a - 7)^2", "(16a - 7)(a + 7)", "(8a - 7)(2a + 7)"], "(4a - 7)(4a + 7)."),
        mc("u7_n4_q8", "Write in the plural form (p. 64, ex a):", "(x^2 - 5)(x^2 + 5)", "x^4 - 25", ["x^4 + 25", "x^2 - 25", "x^4 - 10x^2 + 25"], "(x^2)^2 - 5^2 = x^4 - 25."),
        fb("u7_n4_q9", "Fill in the empty sentence (p. 65, ex e):", "(", "11a^5", " - b^4)(11a^5 + b^4) = 121a^{10} - b^8", ["11a^5", "11a^2", "121a^5", "11a^{10}"], "(11a^5)^2 = 121a^10."),
        mc("u7_n4_q10", "SAT Practice (p. 70, ex 14): Break down completely:", "18x^2 - 2", "2(3x - 1)(3x + 1)", ["2(9x^2 - 1)", "2(3x - 1)^2", "6(3x^2 - 1)"], "2(9x^2 - 1) = 2(3x - 1)(3x + 1).")
      ]
    },
    {
      id: "7-5",
      title: "The cube of the sum and difference: (a ± b)³",
      subtitle: "Step 5",
      kind: "lesson",
      sessionSize: 6,
      xp: 20,
      questions: [
        fb("u7_n5_q1", "Complete the formula for the cube of the sum (p. 59):", "(a + b)^3 = a^3 + ", "3a^2b", " + 3ab^2 + b^3", ["3a^2b", "2ab", "a^2b", "3ab"], "(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3."),
        fb("u7_n5_q2", "Complete the formula for the cube of the difference (p. 59):", "(a - b)^3 = a^3 - 3a^2b + ", "3ab^2", " - b^3", ["3ab^2", "-3ab^2", "ab^2", "3a^2b"], "The third term is +3ab^2."),
        mc("u7_n5_q3", "Spread the cube of the difference (p. 59):", "(2x - 3)^3", "8x^3 - 36x^2 + 54x - 27", ["8x^3 - 12x^2 + 18x - 27", "8x^3 + 36x^2 + 54x + 27", "8x^3 - 27"], "8x^3 - 36x^2 + 54x - 27."),
        mc("u7_n5_q4", "Spread the cube of the sum (p. 59):", "(2x + 3)^3", "8x^3 + 36x^2 + 54x + 27", ["8x^3 + 12x^2 + 18x + 27", "8x^3 + 27", "8x^3 + 18x^2 + 54x + 27"], "8x^3 + 36x^2 + 54x + 27."),
        mc("u7_n5_q5", "Write in the form of a double cube (p. 60, ex b):", "a^3 - 12a^2 + 48a - 64", "(a - 4)^3", ["(a + 4)^3", "(a - 8)^3", "(a - 4)^2(a + 4)"], "a^3 - 3·a^2·4 + 3·a·16 - 64 = (a - 4)^3."),
        mc("u7_n5_q6", "SAT Practice (p. 61, ex 1): Find a - b:", "a^3 - 3a^2b + 3ab^2 - b^3 = 8 \\implies a - b = ?", "2", ["1", "3", "4"], "(a - b)^3 = 8 => a - b = 2."),
        mc("u7_n5_q7", "SAT Practice (p. 61, ex 2): Find x:", "x^3 - 6x^2 + 12x - 8 = 27 \\implies x = ?", "5", ["3", "4", "6"], "(x - 2)^3 = 27 => x - 2 = 3 => x = 5."),
        mc("u7_n5_q8", "SAT Practice (p. 61, ex 3): Find x:", "8x^3 + 12x^2 + 6x + 1 = 125 \\implies x = ?", "2", ["3", "4", "5"], "(2x + 1)^3 = 125 => 2x + 1 = 5 => x = 2."),
        mc("u7_n5_q9", "SAT Practice (p. 61, ex 7): Find x - 3y:", "x^3 - 9x^2y + 27xy^2 - 27y^3 = 8", "2", ["1", "3", "4"], "(x - 3y)^3 = 8 => x - 3y = 2."),
        mc("u7_n5_q10", "SAT Practice (p. 62, ex 13): Calculate the cube of the sum of:", "a + b = -2 \\implies (a + b)^3 = ?", "-8", ["4", "0", "-4"], "(-2)^3 = -8.")
      ]
    },
    {
      id: "7-6",
      title: "Sum and difference of cubes: a³ ± b³",
      subtitle: "Step 6",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        fb("u7_n6_q1", "Put the hint in the formula for the sum of cubes (p. 73):", "a^3 + b^3 = (a + b)(a^2 ", "-", " ab + b^2)", ["+", "-", "\\times", "\\div"], "Minus (-ab) comes in the middle."),
        mc("u7_n6_q2", "SAT Practice (p. 73, ex 1): Divide the difference of cubes:", "a^3 - (2b)^3", "(a - 2b)(a^2 + 2ab + 4b^2)", ["(a + 2b)(a^2 - 2ab + 4b^2)", "(a - 2b)(a^2 - 2ab + 4b^2)", "(a + 2b)(a^2 + 2ab + 4b^2)"], "(a - 2b)(a^2 + 2ab + 4b^2)."),
        mc("u7_n6_q3", "SAT Practice (p. 73, ex 2): Distinguish:", "27x^3 + y^3", "(3x + y)(9x^2 - 3xy + y^2)", ["(3x - y)(9x^2 + 3xy + y^2)", "(3x + y)(9x^2 + 3xy + y^2)", "(x + y)(27x^2 - 3xy + y^2)"], "(3x + y)(9x^2 - 3xy + y^2)."),
        mc("u7_n6_q4", "SAT Practice (p. 78, ex 8): Distinguish:", "a^3 + 27", "(a + 3)(a^2 - 3a + 9)", ["(a + 3)(a^2 + 3a + 9)", "(a - 3)(a^2 + 3a + 9)", "(a - 3)(a^2 - 3a + 9)"], "(a + 3)(a^2 - 3a + 9)."),
        mc("u7_n6_q5", "SAT Practice (p. 73, ex 6): Find y:", "(x - 2y)(x^2 + 2xy + 4y^2) = 152,\\; x = 6", "2", ["1", "3", "4"], "6^3 - 8y^3 = 152 => 216 - 8y^3 = 152 => 8y^3 = 64 => y = 2."),
        mc("u7_n6_q6", "SAT Practice (p. 78, ex 11):", "a^3 + b^3 = 35,\\; a + b = 5 \\implies a^2 - ab + b^2 = ?", "7", ["5", "9", "11"], "35 / 5 = 7."),
        mc("u7_n6_q7", "SAT Practice (p. 79, ex 23):", "u + v = 4,\\; u^2 - uv + v^2 = 7 \\implies u^3 + v^3 = ?", "28", ["16", "20", "36"], "4 · 7 = 28."),
        mc("u7_n6_q8", "SAT Practice (p. 79, ex 26): Find the sum of the cubes:", "a + b = 8,\\; ab = 7 \\implies a^3 + b^3 = ?", "344", ["400", "456", "512"], "8^3 - 3·7·8 = 512 - 168 = 344."),
        mc("u7_n6_q9", "SAT Practice (p. 79, ex 29): Find the difference of cubes:", "p - q = 4,\\; p^2 + pq + q^2 = 21 \\implies p^3 - q^3 = ?", "84", ["64", "72", "96"], "4 · 21 = 84."),
        mc("u7_n6_q10", "SAT Practice (p. 70, ex 30): Distinguish:", "8a^3 + 27b^3", "(2a + 3b)(4a^2 - 6ab + 9b^2)", ["(2a - 3b)(4a^2 + 6ab + 9b^2)", "(2a + 3b)^3", "(8a + 27b)(a^2 + b^2)"], "(2a + 3b)(4a^2 - 6ab + 9b^2).")
      ]
    },
    {
      id: "7-7",
      title: "Algebraic Fractions & Unit 7 Vocabulary",
      subtitle: "Level 7 • Fractions & Vocabulary",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u7_n7_q1", "Match the subtraction and fraction terms (p. 73 & 77):", [
          { en: "factorization", uz: "division into multipliers" },
          { en: "grouping", uz: "grouping" },
          { en: "cancel", uz: "simplify" },
          { en: "lowest terms", uz: "the simplest view" }
        ], "Cancel - reduce the same multiplier in the numerator and denominator of a fraction."),
        gl("u7_n7_q2", "Pair the quadratic terms (p. 57):", [
          { en: "algebraic identity", uz: "algebraic expression" },
          { en: "square of sum", uz: "the square of the sum" },
          { en: "square of difference", uz: "the square of the difference" },
          { en: "double product term", uz: "double multiplication verb" }
        ], "Algebraic identity is equality."),
        gl("u7_n7_q3", "Pair the terms of the difference of squares (p. 69):", [
          { en: "conjugate binomials", uz: "joint pairs" },
          { en: "difference identity", uz: "difference clause" },
          { en: "perfect square term", uz: "full square term" },
          { en: "two-square difference", uz: "the difference of two squares" }
        ], "Conjugate binomials — (a - b) va (a + b)."),
        gl("u7_n7_q4", "Pair the terms of the cubic formula (p. 61 & 73):", [
          { en: "binomial cube", uz: "double cube" },
          { en: "cube expansion", uz: "spreading the cube" },
          { en: "alternating signs", uz: "alternating signs" },
          { en: "sum of cubes", uz: "sum of cubes" }
        ], "Alternating signs — +, -, +, - signs in (a-b)^3."),
        mc("u7_n7_q5", "Reduce the algebraic fraction (p. 81):", "\\frac{12x^2 - 30xy}{30x^2 - 12xy}", "\\frac{2x - 5y}{5x - 2y}", ["\\frac{5x - 2y}{2x - 5y}", "1", "-1"], "It is reduced by 6x from the numerator and denominator."),
        mc("u7_n7_q6", "SAT Practice (p. 69, ex 6): Reduce the fraction (x ≠ ±2):", "\\frac{x^2 + 5x + 6}{x^2 - 4}", "\\frac{x + 3}{x - 2}", ["\\frac{x + 3}{x + 2}", "\\frac{x - 3}{x - 2}", "\\frac{x + 2}{x - 2}"], "((x+2)(x+3)) / ((x-2)(x+2)) = (x+3)/(x-2)."),
        mc("u7_n7_q7", "SAT Practice (p. 78, ex 10): Reduce the fraction:", "\\frac{27a^3 + b^3}{3a + b}", "9a^2 - 3ab + b^2", ["9a^2 + 3ab + b^2", "9a^2 + b^2", "9a^2 - 6ab + b^2"], "3a + b is reduced from the sum of cubes."),
        mc("u7_n7_q8", "SAT Practice (p. 61, ex 6): Simplify the fraction:", "\\frac{x^3 + 9x^2 + 27x + 27}{x^2 + 6x + 9}", "x + 3", ["x + 1", "x + 2", "x + 4"], "(x + 3)^3 / (x + 3)^2 = x + 3."),
        mc("u7_n7_q9", "SAT Practice (p. 61, ex 4): Simplify the fraction:", "\\frac{x^3 + 3x^2 + 3x + 1}{x^2 + 2x + 1}", "x + 1", ["x", "x + 2", "x^2 + 1"], "(x + 1)^3 / (x + 1)^2 = x + 1."),
        mc("u7_n7_q10", "Reduce the fraction (p. 81, ex 6):", "\\frac{a^3 - 27}{a - 3}", "a^2 + 3a + 9", ["a^2 - 3a + 9", "a^2 + 6a + 9", "a + 3"], "(a - 3)(a^2 + 3a + 9) / (a - 3) = a^2 + 3a + 9.")
      ]
    },
    {
      id: "7-8",
      title: "Unit 7 Grand Final Test",
      subtitle: "Stage 8 • Big Test",
      kind: "chest",
      sessionSize: 8,
      xp: 50,
      questions: [
        mc("u7_n8_q1", "SAT Practice (p. 69, ex 8): if x, y are positive integers, then x = ?", "x^2 - y^2 = 19,\\; x,y \\in \\mathbb{Z}^+ \\implies x = ?", "10", ["9", "11", "19"], "(x-y)(x+y) = 1 · 19 => x + y = 19, x - y = 1 => x = 10."),
        mc("u7_n8_q2", "SAT Practice (p. 58, ex 25): find ab:", "(a + b)^2 = 25,\\; a^2 + b^2 = 13 \\implies ab = ?", "6", ["3", "12", "18"], "13 + 2ab = 25 => 2ab = 12 => ab = 6."),
        mc("u7_n8_q3", "SAT Practice (p. 58, ex 4): An equation with a single solution:", "\\text{Which equation has the only real solution?}", "x^2 - 6x + 9 = 0", ["x^2 - 5x + 6 = 0", "x^2 + 2x - 1 = 0", "x^2 + 3x - 9 = 0"], "(x - 3)^2 = 0 => unique root x = 3."),
        mc("u7_n8_q4", "SAT Practice (p. 70, ex 17): Break down completely:", "4x^3 - 49x", "x(2x - 7)(2x + 7)", ["x(4x^2 - 49)", "x(2x - 7)^2", "(4x - 7)(x^2 + 7)"], "x(4x^2 - 49) = x(2x - 7)(2x + 7)."),
        mc("u7_n8_q5", "SAT Practice (p. 70, ex 18): Break down completely:", "5x^3 - 80x", "5x(x - 4)(x + 4)", ["5x(x^2 - 16)", "5x(x - 4)^2", "x(5x^2 - 80)"], "5x(x^2 - 16) = 5x(x - 4)(x + 4)."),
        mc("u7_n8_q6", "SAT Practice (p. 70, ex 31): Divide the difference of cubes:", "27x^3 - 125y^3", "(3x - 5y)(9x^2 + 15xy + 25y^2)", ["(3x + 5y)(9x^2 - 15xy + 25y^2)", "(27x - 125y)(x^2 + y^2)", "(3x - 5y)^3"], "(3x)^3 - (5y)^3 = (3x - 5y)(9x^2 + 15xy + 25y^2)."),
        mc("u7_n8_q7", "SAT Practice (p. 69, ex 2): Simplify:", "2(a + b)^2 - 2(a - b)^2", "8ab", ["8(a + b)", "16(a + b)", "16ab"], "2(4ab) = 8ab."),
        mc("u7_n8_q8", "SAT Problem (p. 58, ex 19): Find xy:", "(x + y)^2 = 49,\\; (x - y)^2 = 9 \\implies xy = ?", "10", ["20", "40", "5"], "4xy = 49 - 9 = 40 => xy = 10."),
        mc("u7_n8_q9", "SAT Practice (p. 74, ex 11): Find the difference of cubes given the conditions:", "a > b,\\; a^2 + b^2 = 8,\\; ab = 2 \\implies a^3 - b^3 = ?", "20", ["12", "16", "24"], "(a - b)^2 = 8 - 2(2) = 4 => a - b = 2. Then a^3 - b^3 = 2(8 + 2) = 20."),
        mc("u7_n8_q10", "SAT Practice (p. 69, ex 7): Which expression is equivalent to?", "(2a + 1)^2 - (a - 1)^2", "3a(a + 2)", ["a^2 + 2a", "3a(a - 2)", "2a^2 + 3a"], "(a + 2)(3a) = 3a(a + 2).")
      ]
    }
  ]
};
