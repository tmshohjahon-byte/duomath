import { mc, fb, gl } from './questionHelpers.js';

export const unit2Data = {
  id: 2,
  title: "Unit 2: Linear Equations with One Variable",
  titleUz: "Linear Equations in One Variable",
  desc: "Equations, Decimals and Parentheses, and SAT Problems (Book Pages 12-22)",
  color: "blue",
  bannerBg: "bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]",
  lessons: [
    {
      id: "2-1",
      title: "Fundamentals of Equation & Balance Method",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u2_n1_q1", "Solve the equation (p. 12, ex 1):", "5x = -60 \\implies x = ?", "-12", ["12", "-15", "-10"], "We divide both sides by 5: x = -60 / 5 = -12."),
        fb("u2_n1_q2", "Complete the Balance method step:", "12x - 1 = 35 \\implies 12x = 35 ", "+", " 1", ["+", "-", "\\times", "\\div"], "1 is added to both sides: 12x = 36 => x = 3."),
        mc("u2_n1_q3", "Solve the equation (p. 12):", "3x + 2x = 25 \\implies x = ?", "5", ["4", "6", "25"], "5x = 25 => x = 5."),
        mc("u2_n1_q4", "Solve the equation with brackets (p. 12):", "2(x + 5) = 14 \\implies x = ?", "2", ["4.5", "7", "9"], "x + 5 = 7 => x = 2."),
        mc("u2_n1_q5", "SAT Practice (p. 15, ex 1): A multiple of 18 from n is 125:", "n + 18 = 125 \\implies n = ?", "107", ["117", "143", "125"], "n = 125 - 18 = 107."),
        mc("u2_n1_q6", "Solve the equation (p. 13, ex a):", "2x + 9 = 13 - x", "\\frac{4}{3}", ["4", "\\frac{3}{4}", "2"], "2x + x = 13 - 9 => 3x = 4 => x = 4/3."),
        mc("u2_n1_q7", "The large number equation (p. 13, ex c):", "100000 - x = 25609", "74391", ["75391", "74491", "125609"], "x = 100000 - 25609 = 74391."),
        mc("u2_n1_q8", "Solve the equation (p. 13, ex d):", "15036 - x = 7204", "7832", ["7822", "8832", "22240"], "x = 15036 - 7204 = 7832."),
        fb("u2_n1_q9", "The general solution of the linear equation (p. 12):", "ax + b = 0 \\implies x = ", "-\\frac{b}{a}", "\\; (a \\neq 0)", ["-\\frac{b}{a}", "\\frac{b}{a}", "-\\frac{a}{b}", "a - b"], "ax = -b => x = -b/a."),
        mc("u2_n1_q10", "Solve the equation (p. 13, ex f):", "7000 - (3000 + x) = 909", "3091", ["4091", "3909", "2091"], "4000 - x = 909 => x = 4000 - 909 = 3091.")
      ]
    },
    {
      id: "2-2",
      title: "Decimal equations",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        fb("u2_n2_q1", "Solve the decimal equation (p. 12):", "0.5x + 3 = 8 \\implies 0.5x = 5 \\implies x = ", "10", "", ["2.5", "5", "10", "16"], "x = 5 / 0.5 = 10."),
        mc("u2_n2_q2", "Solve the equation (p. 13, ex b):", "1.7 - 0.3m = 2 + 1.7m", "-0.15", ["0.15", "-0.3", "1.5"], "-0.3m - 1.7m = 2 - 1.7 => -2m = 0.3 => m = -0.15."),
        mc("u2_n2_q3", "Solve the equation (p. 13, ex d):", "14 - y = 19 - 11y", "0.5", ["2", "-0.5", "5"], "10y = 5 => y = 0.5."),
        mc("u2_n2_q4", "Solve the equation (p. 13, ex e):", "0.8x + 14 = 2 - 1.6x", "-5", ["5", "-12", "-6"], "2.4x = -12 => x = -12 / 2.4 = -5."),
        mc("u2_n2_q5", "Solve the equation (p. 13, ex g):", "0.5a + 11 = 4 - 3a", "-2", ["2", "-3.5", "4"], "3.5a = -7 => a = -2."),
        mc("u2_n2_q6", "Solve the equation (p. 13, ex j):", "1.2n + 1 = 1 - n", "0", ["1", "-1", "2.2"], "2.2n = 0 => n = 0."),
        mc("u2_n2_q7", "Solve the decimal equation (p. 13, ex 6a):", "x + 12.4 = 15.83", "3.43", ["2.43", "3.83", "28.23"], "x = 15.83 - 12.4 = 3.43."),
        mc("u2_n2_q8", "Solve the equation (p. 13, ex 6g):", "14.2 - (x + 3.4) = 10.8", "0", ["3.4", "1.4", "2"], "10.8 - x = 10.8 => x = 0."),
        mc("u2_n2_q9", "Decimal equation with brackets (p. 14, ex 11b):", "3(2.5 - 2x) = 13.5 - 14x", "0.75", ["1.5", "-0.75", "2.25"], "7.5 - 6x = 13.5 - 14x => 8x = 6 => x = 0.75."),
        mc("u2_n2_q10", "Solve the equation (p. 14, ex 11d):", "0.6y - 1.5 = 0.3(y - 4)", "1", ["0.1", "3", "-1"], "0.6y - 1.5 = 0.3y - 1.2 => 0.3y = 0.3 => y = 1.")
      ]
    },
    {
      id: "2-3",
      title: "Brackets and multi-step equations",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u2_n3_q1", "Solve the equation (p. 14, ex 9b):", "(x - 7) - (2x + 9) = -13", "-3", ["3", "-29", "11"], "x - 7 - 2x - 9 = -13 => -x - 16 = -13 => x = -3."),
        mc("u2_n3_q2", "Solve the equation (p. 14, ex 9c):", "3a - (10 + 5a) = 54", "-32", ["32", "-22", "22"], "-2a - 10 = 54 => -2a = 64 => a = -32."),
        mc("u2_n3_q3", "Solve the equation (p. 14, ex 9a):", "5x + (3x - 3) = 6x + 11", "7", ["4", "-7", "14"], "8x - 3 = 6x + 11 => 2x = 14 => x = 7."),
        mc("u2_n3_q4", "Solve the equation (p. 14, ex 9e):", "15(x + 2) - 30 = 12x", "0", ["2", "-2", "10"], "15x + 30 - 30 = 12x => 3x = 0 => x = 0."),
        mc("u2_n3_q5", "SAT Practice (p. 16, ex 12):", "x - (3 - 2x) + (4 - 5x) = -7", "4", ["2", "-2", "-4"], "x - 3 + 2x + 4 - 5x = -7 => -2x + 1 = -7 => x = 4."),
        mc("u2_n3_q6", "SAT Practice (p. 18, ex 56):", "2(5x - 20) - (15 + 8x) = 7", "31", ["-61", "-31", "61"], "10x - 40 - 15 - 8x = 7 => 2x = 62 => x = 31."),
        mc("u2_n3_q7", "SAT Practice (p. 16, ex 9):", "-11 + x = 9 \\implies 20 - (11 - x) = ?", "29", ["38", "18", "9"], "x = 20 => 20 - (11 - 20) = 20 + 9 = 29."),
        mc("u2_n3_q8", "SAT Practice (p. 16, ex 10):", "33 - a = a + 27 - 5a \\implies 33 + 3a = ?", "27", ["36", "30", "24"], "33 - a = 27 - 4a => 3a = -6 => a = -2 => 33 + 3(-2) = 27."),
        mc("u2_n3_q9", "SAT Practice (p. 18, ex 50):", "2(3x - 6) + 5(2x - 3) = 5 \\implies x = ?", "2", ["-2", "1", "8"], "6x - 12 + 10x - 15 = 5 => 16x = 32 => x = 2."),
        mc("u2_n3_q10", "SAT Practice (p. 22, ex 118):", "6x - 4x + 9 = 6x + 4 - 9 \\implies x = ?", "3.5", ["-3.5", "1", "-9"], "2x + 9 = 6x - 5 => 4x = 14 => x = 3.5.")
      ]
    },
    {
      id: "2-4",
      title: "Equation Terms & Properties",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u2_n4_q1", "Pair the terms of the equation (p. 15):", [
          { en: "linear equation", uz: "linear equation" },
          { en: "opposite operation", uz: "reverse action" },
          { en: "root of equation", uz: "root of the equation" },
          { en: "check the solution", uz: "check the solution" }
        ], "Root of equation is an unknown value that satisfies the equation."),
        gl("u2_n4_q2", "Match the properties of the equation (p. 15):", [
          { en: "properties of equality", uz: "properties of equality" },
          { en: "equivalent equations", uz: "equal power equations" },
          { en: "solution set", uz: "a set of solutions" },
          { en: "left-hand side (LHS)", uz: "left side" }
        ], "Equivalent equations are equations with exactly the same solution."),
        gl("u2_n4_q3", "Match the terms (p. 15):", [
          { en: "equality", uz: "equality" },
          { en: "right-hand side (RHS)", uz: "right side" },
          { en: "one-variable equation", uz: "equation in one unknown" },
          { en: "solve an equation", uz: "solve the equation" }
        ], "RHS is the right side of the equation."),
        gl("u2_n4_q4", "Match the special case terms (pp. 15–21):", [
          { en: "identity equation", uz: "identity" },
          { en: "no solution", uz: "there is no solution" },
          { en: "infinitely many solutions", uz: "infinitely many solutions" },
          { en: "balance method", uz: "equalization method" }
        ], "0x = 0 has infinitely many solutions."),
        mc("u2_n4_q5", "Determine the number of solutions to the equation (p. 14, ex 8g):", "5(2y - 4) = 2(5y - 10)", "\\text{Infinitely many solutions}", ["\\text{No solution}", "y = 0", "y = 2"], "10y - 20 = 10y - 20 is valid for all y's."),
        mc("u2_n4_q6", "Check the equation (p. 14, ex 9h):", "6x = 1 - (4 - 6x)", "\\text{No solution}", ["\\text{Infinitely many solutions}", "x = 3", "x = -3"], "6x = -3 + 6x => 0 = -3 (false equality), so there is no solution."),
        mc("u2_n4_q7", "Find the number of solutions (p. 14, ex 9f):", "3y - (y - 19) = 2y", "\\text{No solution}", ["y = 19", "y = 0", "\\text{Infinitely many solutions}"], "2y + 19 = 2y => 19 = 0, so there is no solution."),
        mc("u2_n4_q8", "Find the equivalent power equation (p. 14, ex 8h):", "6(1 + 5x) = 5(1 + 6x)", "\\text{No solution}", ["x = 1", "x = 0", "\\text{Infinitely many solutions}"], "6 + 30x = 5 + 30x => 6 = 5, so there is no solution."),
        fb("u2_n4_q9", "Complete the property of equality (p. 12):", "x - a = b \\implies x = b ", "+", " a", ["+", "-", "\\times", "\\div"], "Add a to both sides."),
        mc("u2_n4_q10", "The number of solutions to the equation (p. 14, ex 8j):", "3y + (y - 2) = 2(2y - 1)", "\\text{Infinitely many solutions}", ["\\text{No solution}", "y = 1", "y = 2"], "4y - 2 = 4y - 2 is an exact equation.")
      ]
    },
    {
      id: "2-5",
      title: "Separation of Variables & Fractional Equations",
      subtitle: "Step 5",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u2_n5_q1", "SAT Practice (p. 21, ex 100):", "\\frac{1}{2}x = 13 \\implies x - 1 = ?", "25", ["5", "10", "26"], "x = 26 => x - 1 = 25."),
        mc("u2_n5_q2", "SAT Practice (p. 16, ex 13):", "\\frac{3}{4}n - 20 = n - 25 \\implies n = ?", "20", ["15", "16", "24"], "5 = (1/4)n => n = 20."),
        fb("u2_n5_q3", "Isolate the variable (p. 17, ex 36): find b from the equation ab - 1 = c:", "b = \\frac{", "c + 1", "}{a}", ["c + 1", "c - 1", "ac + 1", "1 - c"], "ab = c + 1 => b = (c + 1)/a."),
        mc("u2_n5_q4", "SAT Practice (p. 17, ex 37): Find g in terms of f and h:", "gh - f = g - h \\implies g = ?", "\\frac{f - h}{h - 1}", ["\\frac{f + h}{h - 1}", "\\frac{f - h}{h + 1}", "\\frac{h - f}{h + 1}"], "g(h - 1) = f - h => g = (f - h)/(h - 1)."),
        mc("u2_n5_q5", "SAT Practice (p. 18, ex 44): Find b from the given equation:", "a = \\frac{1}{2}c - b \\implies b = ?", "\\frac{1}{2}c - a", ["a - \\frac{1}{2}c", "2a - c", "c - 2a"], "b = (1/2)c - a."),
        mc("u2_n5_q6", "SAT Practice (p. 18, ex 53): Find c + d:", "3(c + d) = 5 \\implies c + d = ?", "\\frac{5}{3}", ["\\frac{3}{5}", "2", "15"], "If we divide both sides by 3: c + d = 5/3."),
        mc("u2_n5_q7", "SAT Practice (p. 18, ex 62): Find the value of ax - 0.5:", "12ax - 6 = 36 \\implies ax - 0.5 = ?", "3", ["6", "12", "24"], "We divide both sides by 12: ax - 0.5 = 36/12 = 3."),
        mc("u2_n5_q8", "SAT Practice (p. 18, ex 57):", "2x + 8 = 16 \\implies x + 4 = ?", "8", ["4", "12", "16"], "Divide both sides by 2: x + 4 = 8."),
        mc("u2_n5_q9", "SAT Practice (p. 21, ex 99):", "5k + 15 = 35 \\implies 10k = ?", "40", ["4", "10", "100"], "5k = 20 => 10k = 40."),
        mc("u2_n5_q10", "SAT Practice (p. 30, ex 52): If 3x + 1 = a, what is 6x + 5?", "6x + 5 = ?", "2a + 3", ["a + 3", "a - 3", "2a"], "6x + 5 = 2(3x + 1) + 3 = 2a + 3.")
      ]
    },
    {
      id: "2-6",
      title: "SAT Word Problems Sprint",
      subtitle: "Phase 6 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u2_n6_q1", "SAT Practice (p. 15, ex 2): 20 is 7 less than the double of w:", "2w - 7 = 20 \\implies w = ?", "13.5", ["6.5", "5", "10"], "2w = 27 => w = 13.5."),
        mc("u2_n6_q2", "SAT Practice (p. 16, ex 22): From the equation 2n + 11 = 6n - 9, n = ?", "2n + 11 = 6n - 9", "5", ["3", "4", "6"], "20 = 4n => n = 5."),
        fb("u2_n6_q3", "Write an equation including: \"2n plus 11 equals 6n less than 9\":", "2n + 11 = 6n ", "-", " 9", ["+", "-", "\\times", "="], "\"9 less\" means subtraction."),
        mc("u2_n6_q4", "SAT Problem (p. 16, ex 21): A $48 shirt is $22 more than half the price of a pair of pants. How much are pants?", "48 = \\frac{1}{2}p + 22", "\\$52", ["\\$40", "\\$60", "\\$80"], "0.5p = 26 => p = $52."),
        mc("u2_n6_q5", "SAT Problem (p. 18, ex 46): Dividing a number by 5 is less than its half by 9:", "\\frac{x}{5} = \\frac{x}{2} - 9", "30", ["-20", "-10", "20"], "3x/10 = 9 => x = 30."),
        mc("u2_n6_q6", "SAT Tank Problem (p. 22, ex 108): An empty 1200 gallon tank is filling at 6 gal/min, a full 1200 gallon tank is emptying at 9 gal/min. How many minutes will it equal?", "6t = 1200 - 9t \\implies t = ?", "80", ["60", "100", "120"], "15t = 1200 => t = 80 minutes."),
        mc("u2_n6_q7", "SAT Shopping problem (p. 22, ex 111): The first 6 buns are 55 cents, the rest are c cents. Paid $5.70 for a total of 12. c = ?", "6(55) + 6c = 570 \\implies c = ?", "40", ["25", "30", "35"], "330 + 6c = 570 => 6c = 240 => c = 40 sent."),
        mc("u2_n6_q8", "SAT Running Problem (p. 22, ex 109): Distance to finish: Jason = -8t + 200, Mary = -7.5t + 200. How many meters behind Mary is Jason when he reaches the finish line?", "t = 25 \\implies -7.5(25) + 200 = ?", "12.5", ["10.5", "11.5", "13.5"], "200 - 187.5 = 12.5 meters."),
        mc("u2_n6_q9", "Consecutive odd numbers (p. 22, ex 119): The sum of four consecutive odd numbers is 48. Find the largest:", "x + (x+2) + (x+4) + (x+6) = 48", "15", ["9", "11", "13"], "4x + 12 = 48 => x = 9. The numbers are: 9, 11, 13, 15. The largest is 15."),
        mc("u2_n6_q10", "SAT Club Membership (p. 21, ex 104): One-time fee d, monthly w, first month free. x monthly total payment y:", "y(x) = ?", "w(x - 1) + d", ["wx - 1 + d", "d(x - 1) + w", "dx - 1 + w"], "Since month 1 is free, the payment w is calculated for (x - 1) months: w(x - 1) + d.")
      ]
    },
    {
      id: "2-7",
      title: "Unit 2 Final Test",
      subtitle: "Step 7 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 40,
      questions: [
        mc("u2_n7_q1", "SAT Practice (p. 21, ex 97): If the equation has no solution, r = ?", "4x + 2 = rx + 8", "4", ["2", "6", "8"], "x coefficients are equal (r = 4), free terms are different (2 ≠ 8)."),
        mc("u2_n7_q2", "SAT Practice (p. 21, ex 98): Find a and b if there are infinitely many solutions:", "a(3 - x) - b = -1 - 2x", "a = 2,\\; b = 7", ["a = 2,\\; b = 1", "a = -2,\\; b = 5", "a = -2,\\; b = -5"], "-a = -2 => a = 2; 3(2) - b = -1 => b = 7."),
        mc("u2_n7_q3", "SAT Practice (p. 20, ex 82): If no x satisfies a = ?", "2ax - 15 = 3(x + 5) + 5(x - 1)", "4", ["2", "8", "-4"], "2ax - 15 = 8x + 10 => 2a = 8 => a = 4."),
        mc("u2_n7_q4", "SAT Practice (p. 19, ex 65): 1 - Find the value of ax:", "2(10ax - 5) = 2ax + 26 \\implies 1 - ax = ?", "-1", ["-3", "-2", "0"], "20ax - 10 = 2ax + 26 => 18ax = 36 => ax = 2 => 1 - 2 = -1."),
        mc("u2_n7_q5", "SAT Practice (p. 20, ex 90): Find the value of 4ax:", "2(2ax - 4) = 12 \\implies 4ax = ?", "20", ["6", "12", "16"], "4ax - 8 = 12 => 4ax = 20."),
        mc("u2_n7_q6", "SAT Sistema (p. 18, ex 45): find x:", "x = 1 - y,\\; 3x = 8 - 5y \\implies x = ?", "-\\frac{3}{2}", ["\\frac{3}{2}", "-2", "\\frac{5}{2}"], "3x = 8 - 5(1 - x) = 3 + 5x => -2x = 3 => x = -3/2."),
        mc("u2_n7_q7", "SAT Limitation Problem (p. 19, ex 71): If C = 10x + 4y, C ≤ 2000, and y = 150, the largest value of x is:", "10x + 4(150) \\le 2000", "140", ["125", "500", "1400"], "10x + 600 ≤ 2000 => 10x ≤ 1400 => x ≤ 140."),
        mc("u2_n7_q8", "SAT Parameter (p. 20, ex 89): If the situation is appropriate, a = ?", "(3x + a) - 4(ax - 3) = 7x + 11", "-1", ["6", "4", "1"], "3 - 4a = 7 => -4a = 4 => a = -1 (va -1 + 12 = 11!)."),
        mc("u2_n7_q9", "SAT Maximum (p. 18, ex 52): a = 0.8c, b = 0.4c - 3 and -100 ≤ c ≤ 200. The largest value of a + b:", "a + b = 1.2c - 3", "237", ["117", "120", "177"], "Largest at c = 200: 1.2(200) - 3 = 237."),
        mc("u2_n7_q10", "SAT Unsolved equation (p. 17, ex 28): To have no solution b = ?", "4x + 13 = 7(x - 2) + bx", "-3", ["3", "4", "-7"], "4x + 13 = (7 + b)x - 14 => 7 + b = 4 => b = -3.")
      ]
    }
  ]
};
