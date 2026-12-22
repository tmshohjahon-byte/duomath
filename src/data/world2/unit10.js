import { mc, fb, gl } from '../questionHelpers.js';

export const unit10Data = {
  id: 10,
  worldId: 2,
  title: "Unit 10: Sum & Difference of Cubes a³ ± b³",
  titleUz: "Sum and Difference of Cubes (a³ ± b³)",
  desc: "Sum and Difference of Cubes Formulas, Division Proofs, Advanced Cubing, and SAT Tests (Book Pages 71–79)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#2563eb] to-[#2563eb]",
  lessons: [
    {
      id: "10-1",
      title: "Formulas a³ ± b³ and basic examples",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u10_n1_q1", "Complete the sum of cubes formula (p. 71):", "a^3 + b^3 = (a + b)(a^2 ", "-", " ab + b^2)", ["-", "+", "2", "-2"], "A minus (-ab) is written in the short multiplication in the sum."),
        fb("u10_n1_q2", "Complete the formula for the difference of cubes (p. 71):", "a^3 - b^3 = (a - b)(a^2 ", "+", " ab + b^2)", ["+", "-", "2", "-2"], "In the difference, a plus (+ab) comes inside the square."),
        mc("u10_n1_q3", "Factorize (p. 71, Ex 1c):", "8 + a^3", "(2 + a)(4 - 2a + a^2)", ["(2 + a)(4 + 2a + a^2)", "(2 - a)(4 + 2a + a^2)", "(2 + a)^3"], "8 = 2^3 => (2 + a)(4 - 2a + a^2)."),
        mc("u10_n1_q4", "Separate (p. 71, Ex 1d):", "27 - y^3", "(3 - y)(9 + 3y + y^2)", ["(3 - y)(9 - 3y + y^2)", "(3 + y)(9 - 3y + y^2)", "(3 - y)^3"], "27 = 3^3 => (3 - y)(9 + 3y + y^2)."),
        mc("u10_n1_q5", "Separate (p. 71, Ex 1e):", "t^3 + 1", "(t + 1)(t^2 - t + 1)", ["(t + 1)(t^2 + t + 1)", "(t - 1)(t^2 + t + 1)", "(t + 1)(t^2 - 2t + 1)"], "t^3 + 1^3 = (t + 1)(t^2 - t + 1)."),
        mc("u10_n1_q6", "Separate (p. 71, Ex 1f):", "1 - c^3", "(1 - c)(1 + c + c^2)", ["(1 - c)(1 - c + c^2)", "(c - 1)(1 + c + c^2)", "(1 + c)(1 - c + c^2)"], "1^3 - c^3 = (1 - c)(1 + c + c^2)."),
        mc("u10_n1_q7", "Separate (p. 71, Ex 1i):", "x^3 - 64", "(x - 4)(x^2 + 4x + 16)", ["(x - 4)(x^2 - 4x + 16)", "(x + 4)(x^2 - 4x + 16)", "(x - 8)(x^2 + 8x + 64)"], "64 = 4^3 => (x - 4)(x^2 + 4x + 16)."),
        mc("u10_n1_q8", "Separate (p. 71, Ex 1j):", "125 + a^3", "(5 + a)(25 - 5a + a^2)", ["(5 + a)(25 + 5a + a^2)", "(5 - a)(25 + 5a + a^2)", "(5 + a)^3"], "125 = 5^3 => (5 + a)(25 - 5a + a^2)."),
        mc("u10_n1_q9", "Separate (p. 71, Ex 1n):", "64x^3 + 1", "(4x + 1)(16x^2 - 4x + 1)", ["(4x + 1)(16x^2 + 4x + 1)", "(8x + 1)(64x^2 - 8x + 1)", "(4x - 1)(16x^2 + 4x + 1)"], "64x^3 = (4x)^3 => (4x + 1)(16x^2 - 4x + 1)."),
        mc("u10_n1_q10", "Separate (p. 71, Ex 1o):", "a^3 - 216", "(a - 6)(a^2 + 6a + 36)", ["(a - 6)(a^2 - 6a + 36)", "(a + 6)(a^2 - 6a + 36)", "(a - 6)^3"], "216 = 6^3 => (a - 6)(a^2 + 6a + 36).")
      ]
    },
    {
      id: "10-2",
      title: "Fractional and advanced cubes",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u10_n2_q1", "Separate (p. 72, Ex 2a):", "8x^3 - 1", "(2x - 1)(4x^2 + 2x + 1)", ["(2x - 1)(4x^2 - 2x + 1)", "(2x + 1)(4x^2 - 2x + 1)", "(2x - 1)^3"], "(2x)^3 - 1^3 = (2x - 1)(4x^2 + 2x + 1)."),
        mc("u10_n2_q2", "Separate (p. 72, Ex 2b):", "1 + 27y^3", "(1 + 3y)(1 - 3y + 9y^2)", ["(1 + 3y)(1 + 3y + 9y^2)", "(1 - 3y)(1 + 3y + 9y^2)", "(1 + 9y)(1 - 9y + 81y^2)"], "1 + (3y)^3 = (1 + 3y)(1 - 3y + 9y^2)."),
        mc("u10_n2_q3", "Cubic difference with a fraction (p. 72, Ex 2c):", "8 - \\frac{1}{8}a^3", "\\left(2 - \\frac{1}{2}a\\right)\\left(4 + a + \\frac{1}{4}a^2\\right)", ["\\left(2 - \\frac{1}{2}a\\right)\\left(4 - a + \\frac{1}{4}a^2\\right)", "\\left(2 + \\frac{1}{2}a\\right)\\left(4 - a + \\frac{1}{4}a^2\\right)", "\\left(2 - \\frac{1}{8}a\\right)\\left(4 + \\frac{1}{4}a + \\frac{1}{64}a^2\\right)"], "2^3 - (a/2)^3 = (2 - a/2)(4 + 2·(a/2) + a^2/4)."),
        mc("u10_n2_q4", "Sum of cubes with fractions (p. 72, Ex 2f):", "\\frac{1}{27}x^3 + \\frac{1}{125}y^3", "\\left(\\frac{1}{3}x + \\frac{1}{5}y\\right)\\left(\\frac{1}{9}x^2 - \\frac{1}{15}xy + \\frac{1}{25}y^2\\right)", ["\\left(\\frac{1}{3}x + \\frac{1}{5}y\\right)\\left(\\frac{1}{9}x^2 + \\frac{1}{15}xy + \\frac{1}{25}y^2\\right)", "\\left(\\frac{1}{9}x + \\frac{1}{25}y\\right)\\left(\\frac{1}{3}x^2 - \\frac{1}{15}xy + \\frac{1}{5}y^2\\right)", "\\left(\\frac{1}{3}x - \\frac{1}{5}y\\right)\\left(\\frac{1}{9}x^2 + \\frac{1}{15}xy + \\frac{1}{25}y^2\\right)"], "(x/3)^3 + (y/5)^3."),
        mc("u10_n2_q5", "High degree cube (p. 72, Ex 2n):", "a^6 + b^3", "(a^2 + b)(a^4 - a^2b + b^2)", ["(a^2 + b)(a^4 + a^2b + b^2)", "(a^3 + b)(a^3 - a^2b + b^2)", "(a^2 - b)(a^4 + a^2b + b^2)"], "(a^2)^3 + b^3 = (a^2 + b)(a^4 - a^2b + b^2)."),
        mc("u10_n2_q6", "Separate (p. 72, Ex 3b):", "a^9 - b^6", "(a^3 - b^2)(a^6 + a^3b^2 + b^4)", ["(a^3 - b^2)(a^6 - a^3b^2 + b^4)", "(a^3 + b^2)(a^6 - a^3b^2 + b^4)", "(a^3 - b^3)^2"], "(a^3)^3 - (b^2)^3 = (a^3 - b^2)(a^6 + a^3b^2 + b^4)."),
        mc("u10_n2_q7", "Separate (p. 72, Ex 3c):", "x^6 - 8", "(x^2 - 2)(x^4 + 2x^2 + 4)", ["(x^2 - 2)(x^4 - 2x^2 + 4)", "(x^3 - 2)(x^3 + 4)", "(x^2 + 2)(x^4 - 2x^2 + 4)"], "(x^2)^3 - 2^3 = (x^2 - 2)(x^4 + 2x^2 + 4)."),
        mc("u10_n2_q8", "Separate (p. 72, Ex 3d):", "27 + y^9", "(3 + y^3)(9 - 3y^3 + y^6)", ["(3 + y^3)(9 + 3y^3 + y^6)", "(3 - y^3)(9 + 3y^3 + y^6)", "(3 + y)^3"], "3^3 + (y^3)^3 = (3 + y^3)(9 - 3y^3 + y^6)."),
        mc("u10_n2_q9", "Separate (p. 72, Ex 3j):", "x^6 + y^6", "(x^2 + y^2)(x^4 - x^2y^2 + y^4)", ["(x^2 + y^2)(x^4 + x^2y^2 + y^4)", "(x^3 + y^3)^2", "(x + y)(x^2 - xy + y^2)"], "(x^2)^3 + (y^2)^3 = (x^2 + y^2)(x^4 - x^2y^2 + y^4)."),
        mc("u10_n2_q10", "Separate (p. 72, Ex 3k):", "a^3b^3 - 1", "(ab - 1)(a^2b^2 + ab + 1)", ["(ab - 1)(a^2b^2 - ab + 1)", "(ab + 1)(a^2b^2 - ab + 1)", "(ab - 1)^3"], "(ab)^3 - 1^3 = (ab - 1)(a^2b^2 + ab + 1).")
      ]
    },
    {
      id: "10-3",
      title: "Division Proofs, Equations & Complex Cubes",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u10_n3_q1", "Division (p. 72, Ex 4a): Why is the sum of 327^3 + 173^3 divisible by 500 without a remainder?", "327^3 + 173^3 = (327 + 173)(\\dots)", "\\text{First multiplier} 327 + 173 = 500", ["\\text{First multiplier} 327 - 173 = 500", "327 \\cdot 173 = 500", "327^3 \\text{ and } 173^3 \\text{ even numbers}"], "According to the formula a^3 + b^3 (327 + 173) = 500 multipliers are separated."),
        mc("u10_n3_q2", "Division (p. 72, Ex 4b): 731^3 - 631^3 is definitely divisible by what number?", "731^3 - 631^3", "100", ["1362", "99", "250"], "731 - 631 = 100 multiplier is divided."),
        mc("u10_n3_q3", "Division (p. 72, Ex 4c): What number divides the sum of 38^3 + 37^3?", "38^3 + 37^3", "75", ["1", "35", "100"], "38 + 37 = 75 multipliers are separated."),
        mc("u10_n3_q4", "Solve the equation (p. 72, Ex 6a):", "(2x - 3)^2 - 2x(4 + 2x) = 11", "-0.1", ["0.1", "-0.5", "1"], "4x^2 - 12x + 9 - 8x - 4x^2 = 11 => -20x = 2 => x = -0.1."),
        mc("u10_n3_q5", "Solve the equation (p. 72, Ex 6b):", "(4x - 3)(3 + 4x) - 2x(8x - 1) = 0", "4.5", ["-4.5", "3", "2.5"], "16x^2 - 9 - 16x^2 + 2x = 0 => 2x = 9 => x = 4.5."),
        mc("u10_n3_q6", "Separate (p. 72, Ex 7a):", "8c^3 + p^3", "(2c + p)(4c^2 - 2cp + p^2)", ["(2c + p)(4c^2 + 2cp + p^2)", "(2c - p)(4c^2 + 2cp + p^2)", "(4c + p)(2c^2 - cp + p^2)"], "(2c)^3 + p^3 = (2c + p)(4c^2 - 2cp + p^2)."),
        mc("u10_n3_q7", "Separate (p. 72, Ex 7e):", "(x - 3)^3 + 64", "(x + 1)(x^2 - 10x + 37)", ["(x + 1)(x^2 - 6x + 25)", "(x - 7)(x^2 - 2x + 37)", "(x + 4)(x^2 - 10x + 25)"], "(x - 3 + 4)((x-3)^2 - 4(x-3) + 16) = (x + 1)(x^2 - 10x + 37)."),
        mc("u10_n3_q8", "Separate completely (p. 72, Ex 8f):", "a^6 - b^6", "(a - b)(a + b)(a^2 - ab + b^2)(a^2 + ab + b^2)", ["(a^3 - b^3)^2", "(a - b)(a + b)(a^4 + b^4)", "(a - b)^3(a + b)^3"], "We divide (a^3 - b^3)(a^3 + b^3) by both cubic formulas."),
        mc("u10_n3_q9", "Complete the statement (p. 72, Ex 8d):", "x^3 + y^3 = (x + y)^3 - 3xy(\\text{?})", "x + y", ["x - y", "xy", "x^2 + y^2"], "x^3 + y^3 = (x+y)^3 - 3xy(x+y)."),
        fb("u10_n3_q10", "Counter-example (p. 72, Ex 5a): Show that x^4 + 4 = (x + 2)^2 is NOT real at x = 1:", "\\text{Left side } = 5,\\; (1 + 2)^2 = ", "9", "", ["9", "5", "4", "1"], "(1 + 2)^2 = 9 \\neq 5, so it's not a problem!")
      ]
    },
    {
      id: "10-4",
      title: "Cubes Vocabulary & SAT Practice I (1–14)",
      subtitle: "Stage 4 • Vocabulary & SAT",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u10_n4_q1", "Match the terms (p. 73):", [
          { en: "cubic", uz: "cubic" },
          { en: "decomposition", uz: "separate" },
          { en: "factorization", uz: "dividing by the multiplier" },
          { en: "identity", uz: "identity" }
        ], "Decomposition / factorization — dividing a polynomial into multipliers."),
        gl("u10_n4_q2", "Match the terms (p. 73):", [
          { en: "remainder", uz: "remainder" },
          { en: "substitution", uz: "substitution" },
          { en: "symmetry", uz: "symmetry" },
          { en: "transformation", uz: "change" }
        ], "Substitution."),
        mc("u10_n4_q3", "SAT Practice (p. 73, ex 2): Find the equivalent expression:", "27x^3 + y^3", "(3x + y)(9x^2 - 3xy + y^2)", ["(3x - y)(9x^2 + 3xy + y^2)", "(3x + y)(9x^2 + 3xy + y^2)", "(x + y)(27x^2 - 3xy + y^2)"], "(3x)^3 + y^3 = (3x + y)(9x^2 - 3xy + y^2)."),
        mc("u10_n4_q4", "SAT Practice (p. 73, ex 4): Simplify fractions:", "\\frac{x^3 + 1}{x^2 - 1} \\cdot \\frac{x^2 + x - 2}{x + 2}", "x^2 - x + 1", ["x^2 + x + 1", "x + 1", "x - 1"], "\\frac{(x+1)(x^2-x+1)}{(x-1)(x+1)} \\cdot \\frac{(x+2)(x-1)}{x+2} = x^2 - x + 1."),
        mc("u10_n4_q5", "SAT Practice (p. 73, ex 5): Do the division:", "\\frac{x^3 + 1}{x^3 - 1} : \\frac{x^2 - x + 1}{x^2 + x + 1}", "\\frac{x + 1}{x - 1}", ["\\frac{x - 1}{x + 1}", "x + 1", "x - 1"], "\\frac{(x+1)(x^2-x+1)}{(x-1)(x^2+x+1)} \\cdot \\frac{x^2+x+1}{x^2-x+1} = \\frac{x+1}{x-1}."),
        mc("u10_n4_q6", "SAT Practice (p. 73, ex 6): If x = 6, find y:", "(x - 2y)(x^2 + 2xy + 4y^2) = 152", "2", ["1", "3", "4"], "x^3 - 8y^3 = 152 => 216 - 8y^3 = 152 => 8y^3 = 64 => y^3 = 8 => y = 2."),
        mc("u10_n4_q7", "SAT Practice (p. 73, ex 7): Simplify:", "\\frac{(a^3 + b^3)(a^2 - b^2)}{(a + b)^2(a^2 + b^2 - ab)}", "a - b", ["a + b", "ab", "a^2 - b^2"], "(a+b)(a^2-ab+b^2)(a-b)(a+b) / ((a+b)^2(a^2-ab+b^2)) = a - b."),
        mc("u10_n4_q8", "SAT Practice (p. 73, ex 8): Simplify:", "\\frac{a^2 - 1}{a + 1} - \\frac{a^2 - a}{a}", "0", ["\\frac{1}{a}", "\\frac{1}{a^2}", "a - 1"], "(a - 1) - (a - 1) = 0."),
        mc("u10_n4_q9", "SAT Practice (p. 74, ex 11): a > b, a^2 + b^2 = 8, ab = 2. Find a^3 - b^3:", "a^3 - b^3 = ?", "20", ["12", "16", "24"], "(a-b)^2 = 8 - 4 = 4 => a-b = 2 => 2(8 + 2) = 20."),
        mc("u10_n4_q10", "SAT Practice (p. 74, ex 14): If x + 2/x = 3, find x^3 + 8/x^3:", "x + \\frac{2}{x} = 3 \\implies x^3 + \\frac{8}{x^3} = ?", "9", ["7", "8", "10"], "(x + 2/x)^3 = x^3 + 8/x^3 + 3(2)(x + 2/x) => 27 = ? + 18 => 9.")
      ]
    },
    {
      id: "10-5",
      title: "SAT Practice II (p. 77–78, ex 1–18)",
      subtitle: "Step 5 • SAT",
      kind: "sprint",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u10_n5_q1", "SAT Practice (p. 77, ex 4): Distinguish:", "27y^3 + 64", "(3y + 4)(9y^2 - 12y + 16)", ["(3y + 4)(9y^2 + 12y + 16)", "(3y - 4)(9y^2 - 12y + 16)", "(3y - 4)(9y^2 + 12y + 16)"], "(3y)^3 + 4^3 = (3y + 4)(9y^2 - 12y + 16)."),
        mc("u10_n5_q2", "SAT Practice (p. 77, ex 5): Distinguish:", "64a^3 - b^3", "(4a - b)(16a^2 + 4ab + b^2)", ["(4a - b)(16a^2 - 4ab + b^2)", "(4a + b)(16a^2 + 4ab + b^2)", "(4a + b)(16a^2 - 4ab + b^2)"], "(4a)^3 - b^3 = (4a - b)(16a^2 + 4ab + b^2)."),
        mc("u10_n5_q3", "SAT Practice (p. 77, ex 6): a^3 - b^3 = 91 and a - b = 7. Find a^2 + ab + b^2:", "a^2 + ab + b^2 = ?", "13", ["7", "9", "91"], "91 / 7 = 13."),
        mc("u10_n5_q4", "SAT Practice (p. 78, ex 7): Distinguish:", "125x^3 + 8y^3", "(5x + 2y)(25x^2 - 10xy + 4y^2)", ["(5x + 2y)(25x^2 + 10xy + 4y^2)", "(5x - 2y)(25x^2 - 10xy + 4y^2)", "(5x - 2y)(25x^2 + 10xy + 4y^2)"], "(5x)^3 + (2y)^3."),
        mc("u10_n5_q5", "SAT Practice (p. 78, ex 12): If x^3 - 27 = (x - 3)P(x), find P(2):", "P(2) = ?", "19", ["1", "7", "13"], "P(x) = x^2 + 3x + 9 => P(2) = 4 + 6 + 9 = 19."),
        mc("u10_n5_q6", "SAT Practice (p. 78, ex 13): Simplify the fraction:", "\\frac{8x^3 - 1}{2x - 1}", "4x^2 + 2x + 1", ["4x^2 - 2x + 1", "8x^2 - 4x + 1", "8x^2 + 4x + 1"], "\\frac{(2x - 1)(4x^2 + 2x + 1)}{2x - 1} = 4x^2 + 2x + 1."),
        mc("u10_n5_q7", "SAT Practice (p. 78, ex 14): a + b = 5 and a^3 + b^3 = 35. Find ab:", "ab = ?", "6", ["2", "5", "7"], "a^2 - ab + b^2 = 35/5 = 7 => (a+b)^2 - 3ab = 7 => 25 - 3ab = 7 => ab = 6."),
        mc("u10_n5_q8", "SAT Practice (p. 78, ex 15): Simplify:", "\\frac{x^3 + 8}{x + 2} + x", "x^2 - x + 4", ["x^2 + 4", "x^2 + 4x + 4", "x^2 + 8"], "(x^2 - 2x + 4) + x = x^2 - x + 4."),
        mc("u10_n5_q9", "SAT Practice (p. 78, ex 16): 64y^3 + 1 = (4y + 1)(Ay^2 + By + C). Find A + B + C:", "A + B + C = ?", "13", ["17", "21", "25"], "16y^2 - 4y + 1 => A=16, B=-4, C=1 => 16 - 4 + 1 = 13."),
        mc("u10_n5_q10", "SAT Practice (p. 78, ex 17): m - n = 2 and m^3 - n^3 = 26. Find mn:", "mn = ?", "3", ["1", "5", "7"], "m^2 + mn + n^2 = 13 => (m-n)^2 + 3mn = 13 => 4 + 3mn = 13 => mn = 3.")
      ]
    },
    {
      id: "10-6",
      title: "SAT Practice III (pp. 78–79) & Unit 10 Test",
      subtitle: "Stage 6 • Big Test",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u10_n6_q1", "SAT Practice (p. 78, ex 18): Simplify:", "\\frac{27a^3 + b^3}{3a + b}", "9a^2 - 3ab + b^2", ["9a^2 + 3ab + b^2", "9a^2 + b^2", "9a^2 - 6ab + b^2"], "27a^3 + b^3 = (3a + b)(9a^2 - 3ab + b^2)."),
        mc("u10_n6_q2", "SAT Practice (p. 78, ex 19): Break down completely:", "x^4 + 8x", "x(x + 2)(x^2 - 2x + 4)", ["x(x^3 + 8)", "(x + 2)(x^3 + 4)", "(x^2 + 2)(x^2 - 2x + 4)"], "x(x^3 + 8) = x(x + 2)(x^2 - 2x + 4)."),
        mc("u10_n6_q3", "SAT Practice (p. 78, ex 21): Distinguish:", "125x^6 - y^6", "(5x^2 - y^2)(25x^4 + 5x^2y^2 + y^4)", ["(5x^2 - y^2)(25x^4 - 5x^2y^2 + y^4)", "(5x^2 - y^2)(25x^4 + 25x^2y^2 + y^4)", "(5x^2 + y^2)(25x^4 - 5x^2y^2 + y^4)"], "(5x^2)^3 - (y^2)^3."),
        mc("u10_n6_q4", "SAT Practice (p. 79, ex 22): If k = (a^3 + 27)/(a + 3), find k - 6a:", "k - 6a = ?", "a^2 - 9a + 9", ["a^2 - 3a + 9", "a^2 - 3a + 3", "a^2 + 3a + 9"], "k = a^2 - 3a + 9 => k - 6a = a^2 - 9a + 9."),
        mc("u10_n6_q5", "SAT Practice (p. 79, ex 23): u + v = 4 and u^2 - uv + v^2 = 7. Find u^3 + v^3:", "u^3 + v^3 = ?", "28", ["16", "20", "36"], "u^3 + v^3 = (u+v)(u^2 - uv + v^2) = 4 · 7 = 28."),
        mc("u10_n6_q6", "SAT Practice (p. 79, ex 24): Reduce the fraction:", "\\frac{a^6 - b^6}{a^3 - b^3}", "a^3 + b^3", ["a^3 - b^3", "a^2 + ab + b^2", "a^2 - ab + b^2"], "\\frac{(a^3 - b^3)(a^3 + b^3)}{a^3 - b^3} = a^3 + b^3."),
        mc("u10_n6_q7", "SAT Practice (p. 79, ex 26): a + b = 8 and ab = 7. Find a^3 + b^3:", "a^3 + b^3 = ?", "344", ["400", "456", "512"], "(a + b)^3 - 3ab(a + b) = 512 - 3(7)(8) = 512 - 168 = 344."),
        mc("u10_n6_q8", "SAT Practice (p. 79, ex 27): Distinguish:", "64x^6 - 729y^6", "(4x^2 - 9y^2)(16x^4 + 36x^2y^2 + 81y^4)", ["(4x^2 - 9y^2)(16x^4 - 36x^2y^2 + 81y^4)", "(8x^3 - 27y^3)^2", "(4x^2 + 9y^2)(16x^4 - 36x^2y^2 + 81y^4)"], "(4x^2)^3 - (9y^2)^3 = (4x^2 - 9y^2)(16x^4 + 36x^2y^2 + 81y^4)."),
        mc("u10_n6_q9", "SAT Practice (p. 79, ex 28): If k = (m^3 + 125)/(m + 5), find k^2 - 50m:", "k^2 - 50m = ?", "m^4 - 10m^3 + 75m^2 - 300m + 625", ["m^4 - 10m^3 + 75m^2 - 250m + 625", "m^4 + 10m^3 + 75m^2 + 250m + 625", "m^2 - 10m + 25"], "k = m^2 - 5m + 25 => k^2 = m^4 - 10m^3 + 75m^2 - 250m + 625; subtract 50m => -300m."),
        mc("u10_n6_q10", "SAT Practice (p. 79, ex 30): Simplify:", "\\frac{x^{12} - y^{12}}{x^4 - y^4}", "x^8 + x^4y^4 + y^8", ["x^8 - x^4y^4 + y^8", "x^6 + y^6", "x^4 - y^4"], "If we divide (x^4)^3 - (y^4)^3 by (x^4 - y^4), we get x^8 + x^4y^4 + y^8.")
      ]
    }
  ]
};
