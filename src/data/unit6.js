import { mc, fb, gl } from './questionHelpers.js';

export const unit6Data = {
  id: 6,
  title: "Unit 6: Multiplication of Polynomials",
  titleUz: "Multiplication of polynomials",
  desc: "Dividing monomials by polynomials, negative signs, and multiplying polynomials by polynomials (Book pages 39–52)",
  color: "blue",
  bannerBg: "bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]",
  lessons: [
    {
      id: "6-1",
      title: "Multiplying a unit by a multiple",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u6_n1_q1", "SAT Practice (p. 41, ex 1): Open the bracket:", "3x(2x^2 - 5x + 4)", "6x^3 - 15x^2 + 12x", ["6x^3 - 15x + 12x", "6x^3 - 5x^2 + 12x", "6x^3 - 15x^2 + 4x"], "We multiply 3x by each term."),
        fb("u6_n1_q2", "Put the sign correctly (p. 39):", "3(2x^3 - 4x^2 + 5x) = 6x^3 ", "-", " 12x^2 + 15x", ["+", "-", "\\times", "\\div"], "3 · (-4x^2) = -12x^2."),
        mc("u6_n1_q3", "SAT Practice (p. 41, ex 3): Do the multiplication:", "5y(3y^2 - 2y + 7)", "15y^3 - 10y^2 + 35y", ["15y^3 - 10y + 35y", "15y^3 - 2y^2 + 35y", "15y^2 - 10y^2 + 35y"], "15y^3 - 10y^2 + 35y."),
        mc("u6_n1_q4", "SAT Practice (p. 42, ex 5): Do the multiplication:", "6m(m^2 - 4m + 2)", "6m^3 - 24m^2 + 12m", ["6m^3 - 4m^2 + 12m", "6m^3 - 24m + 12m", "12m^3 - 24m^2 + 12m"], "6m^3 - 24m^2 + 12m."),
        fb("u6_n1_q5", "Find the omitted term (p. 42, ex 7):", "2x^2(3x - 4) = 6x^3 - ", "8x^2", "", ["8x^2", "8x", "4x^2", "6x^2"], "2x^2 · 4 = 8x^2."),
        mc("u6_n1_q6", "SAT Practice (p. 42, ex 9):", "4a^2(3a - 5)", "12a^3 - 20a^2", ["12a^2 - 20a^2", "12a^3 - 5a^2", "12a^3 - 20a"], "12a^3 - 20a^2."),
        mc("u6_n1_q7", "SAT Practice (p. 42, ex 10):", "7x(2x^2 - x + 3)", "14x^3 - 7x^2 + 21x", ["14x^3 - x^2 + 21x", "9x^3 - 7x^2 + 10x", "14x^3 - 7x + 21"], "14x^3 - 7x^2 + 21x."),
        mc("u6_n1_q8", "SAT Practice (p. 42, ex 13):", "3m^2(2m - 7)", "6m^3 - 21m^2", ["6m^2 - 21m^2", "6m^3 - 7m^2", "6m^3 - 21m"], "6m^3 - 21m^2."),
        mc("u6_n1_q9", "SAT Practice (p. 42, ex 15):", "9x(x^2 - 2x + 5)", "9x^3 - 18x^2 + 45x", ["9x^3 - 2x^2 + 45x", "9x^3 - 18x + 45x", "18x^3 - 18x^2 + 45x"], "9x^3 - 18x^2 + 45x."),
        mc("u6_n1_q10", "Multiply (p. 39, ex 1a):", "2x(x^2 - 7x - 3)", "2x^3 - 14x^2 - 6x", ["2x^3 - 7x^2 - 3", "2x^3 + 14x^2 - 6x", "2x^2 - 14x - 6"], "2x · x^2 - 2x · 7x - 2x · 3 = 2x^3 - 14x^2 - 6x.")
      ]
    },
    {
      id: "6-2",
      title: "Opening negative brackets and parentheses",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u6_n2_q1", "SAT Practice (p. 41, ex 2): Open the bracket:", "-2a(4a^2 - 3a + 5)", "-8a^3 + 6a^2 - 10a", ["-8a^3 - 6a^2 + 10a", "8a^3 - 6a^2 + 10a", "-8a^3 + 6a - 10a"], "A negative multiplier reverses all signs."),
        mc("u6_n2_q2", "SAT Practice (p. 41, ex 4):", "-4x(2x^2 + 3x - 1)", "-8x^3 - 12x^2 + 4x", ["-8x^3 + 12x^2 + 4x", "8x^3 - 12x^2 + 4x", "-8x^3 - 12x + 4x"], "-8x^3 - 12x^2 + 4x."),
        mc("u6_n2_q3", "SAT Practice (p. 42, ex 6):", "-3b(5b^2 - 2b + 4)", "-15b^3 + 6b^2 - 12b", ["-15b^3 - 6b^2 + 12b", "15b^3 + 6b^2 - 12b", "-15b^3 + 6b - 12b"], "-15b^3 + 6b^2 - 12b."),
        fb("u6_n2_q4", "Fill in the blank (p. 42, ex 8):", "-5y^2(2y + 3) = -10y^3 - ", "15y^2", "", ["15y^2", "15y", "3y^2", "8y^2"], "-5y^2 · 3 = -15y^2."),
        mc("u6_n2_q5", "SAT Practice (p. 42, ex 14):", "-4y(5y^2 + y - 2)", "-20y^3 - 4y^2 + 8y", ["-20y^3 + 4y^2 + 8y", "20y^3 - 4y^2 + 8y", "-20y^3 - 4y^2 - 8y"], "-20y^3 - 4y^2 + 8y."),
        mc("u6_n2_q6", "SAT Practice (p. 42, ex 16):", "-2b(7b^2 - 4b + 1)", "-14b^3 + 8b^2 - 2b", ["-14b^3 - 8b^2 - 2b", "14b^3 + 8b^2 - 2b", "-14b^3 + 8b - 2b"], "-14b^3 + 8b^2 - 2b."),
        mc("u6_n2_q7", "SAT Practice (p. 43, ex 21):", "-5x^2(2x^2 - 3x + 4)", "-10x^4 + 15x^3 - 20x^2", ["-10x^4 - 15x^3 - 20x^2", "10x^4 + 15x^3 - 20x^2", "-10x^4 + 15x^2 - 20x"], "-10x^4 + 15x^3 - 20x^2."),
        mc("u6_n2_q8", "Multiplication with decimal coefficients (p. 39, ex 1c):", "-0.5x^2(-2x^2 - 3x + 4)", "x^4 + 1.5x^3 - 2x^2", ["-x^4 + 1.5x^3 - 2x^2", "x^4 - 1.5x^3 + 2x^2", "x^4 + 3x^3 - 2x^2"], "(-0.5)(-2)=1, (-0.5)(-3)=+1.5, (-0.5)(4)=-2."),
        mc("u6_n2_q9", "Multiply (p. 40, ex 3a):", "-3x^2(-x^3 + x - 5)", "3x^5 - 3x^3 + 15x^2", ["-3x^5 - 3x^3 + 15x^2", "3x^5 + 3x^3 - 15x^2", "3x^6 - 3x^3 + 15x^2"], "3x^5 - 3x^3 + 15x^2."),
        mc("u6_n2_q10", "Simplify (p. 40, ex 5a):", "14b + 1 - 6(2 - 11b)", "80b - 11", ["-52b - 11", "80b + 13", "80b - 12"], "14b + 1 - 12 + 66b = 80b - 11.")
      ]
    },
    {
      id: "6-3",
      title: "Multiplying a Polynomial by a Polynomial (FOIL)",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u6_n3_q1", "Multiply the two binomials:", "(x + 3)(x + 5)", "x^2 + 8x + 15", ["x^2 + 15x + 8", "x^2 + 8x + 8", "x^2 + 2x + 15"], "x^2 + 5x + 3x + 15 = x^2 + 8x + 15."),
        fb("u6_n3_q2", "Complete the FOIL rule (p. 49):", "(a + b)(c + d) = ac + ad + ", "bc", " + bd", ["bc", "ab", "cd", "bd"], "ac + ad + bc + bd."),
        mc("u6_n3_q3", "Write in threes (p. 50, ex 9a):", "(x - 2)(5 + x)", "x^2 + 3x - 10", ["x^2 - 3x - 10", "x^2 + 7x - 10", "x^2 + 3x + 10"], "x^2 + 5x - 2x - 10 = x^2 + 3x - 10."),
        mc("u6_n3_q4", "Open the multiplication (p. 50, ex 9d):", "(5c + 2)(2c - 1)", "10c^2 - c - 2", ["10c^2 + c - 2", "10c^2 - 9c - 2", "10c^2 - c + 2"], "10c^2 - 5c + 4c - 2 = 10c^2 - c - 2."),
        mc("u6_n3_q5", "Write in standard form (p. 50, ex 9f):", "(3n - 2)(1 - 4n)", "-12n^2 + 11n - 2", ["-12n^2 - 5n - 2", "12n^2 + 11n - 2", "-12n^2 + 5n - 2"], "3n - 12n^2 - 2 + 8n = -12n^2 + 11n - 2."),
        mc("u6_n3_q6", "Multiply (p. 50, ex 9c):", "(10 - z)(z - 4)", "-z^2 + 14z - 40", ["z^2 - 14z - 40", "-z^2 + 6z - 40", "-z^2 - 14z + 40"], "10z - 40 - z^2 + 4z = -z^2 + 14z - 40."),
        mc("u6_n3_q7", "Multiply (p. 50, ex 9e):", "(3a + 4)(8 - a)", "-3a^2 + 20a + 32", ["-3a^2 + 28a + 32", "3a^2 - 20a + 32", "-3a^2 - 20a + 32"], "24a - 3a^2 + 32 - 4a = -3a^2 + 20a + 32."),
        mc("u6_n3_q8", "SAT Practice (p. 51, ex 1): Which expression is as strong as the one given?", "(x + 3)(x - 5)", "(x - 1)^2 - 16", ["(x + 1)^2 - 14", "(x - 1)^2 - 12", "(x - 2)^2 - 12"], "x^2 - 2x - 15 = (x^2 - 2x + 1) - 16 = (x - 1)^2 - 16."),
        mc("u6_n3_q9", "SAT Practice (p. 51, ex 2): Find the product:", "(2 - 5x)(5x + 2)", "-25x^2 + 4", ["25x^2 - 4", "25x^2 - 10x + 4", "-25x^2 + 10x + 4"], "(2 - 5x)(2 + 5x) = 4 - 25x^2 = -25x^2 + 4."),
        mc("u6_n3_q10", "Multiply (p. 50, ex 9b):", "(y + 7)(y - 11)", "y^2 - 4y - 77", ["y^2 + 4y - 77", "y^2 - 18y - 77", "y^2 - 4y + 77"], "y^2 - 11y + 7y - 77 = y^2 - 4y - 77.")
      ]
    },
    {
      id: "6-4",
      title: "Multiplication Terms & Special Forms",
      subtitle: "Stage 4 • Vocabulary",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u6_n4_q1", "Pair the multiplication terms (p. 41):", [
          { en: "multiplier", uz: "multiplier" },
          { en: "partial product", uz: "fractional multiplication" },
          { en: "sign distribution", uz: "signal distribution" },
          { en: "term-by-term multiplication", uz: "multiply" }
        ], "A multiplier is a term that is multiplied by a number."),
        gl("u6_n4_q2", "Match the two terms (pp. 49–51):", [
          { en: "expand the brackets", uz: "expanding brackets" },
          { en: "binomial", uz: "binomial" },
          { en: "standard order", uz: "standard procedure" },
          { en: "equivalent form", uz: "equally strong appearance" }
        ], "Expand the brackets."),
        gl("u6_n4_q3", "Pair the FOIL terms (p. 51):", [
          { en: "outer terms", uz: "external terms" },
          { en: "inner terms", uz: "internal terms" },
          { en: "double distribution", uz: "double distribution" },
          { en: "quadratic expansion", uz: "expanding a quadratic polynomial" }
        ], "Outer & Inner terms — ad and bc terms in (a+b)(c+d)."),
        gl("u6_n4_q4", "Match the terms (p. 41 & 51):", [
          { en: "single-term multiplier", uz: "unitary multiplier" },
          { en: "special products", uz: "special multiplications" },
          { en: "resulting polynomial", uz: "formed polynomial" },
          { en: "middle term", uz: "middle term" }
        ], "Special products — short multiplication rules."),
        fb("u6_n4_q5", "Complete the multiplication (p. 50, ex 10a):", "(x + y)(x^2 - xy + y^2) = x^3 + ", "y^3", "", ["y^3", "-y^3", "x^2y", "xy^2"], "x^3 - x^2y + xy^2 + x^2y - xy^2 + y^3 = x^3 + y^3."),
        fb("u6_n4_q6", "Complete the result (p. 49, ex 5c):", "(5x - 2y)(25x^2 + 10xy + 4y^2) = 125x^3 - ", "8y^3", "", ["8y^3", "4y^3", "2y^3", "16y^3"], "(5x)^3 - (2y)^3 = 125x^3 - 8y^3."),
        mc("u6_n4_q7", "Open the bracket (p. 49, ex 5i):", "(x - 1)(x^2 + x + 1)", "x^3 - 1", ["x^3 + 1", "x^3 + 2x^2 - 1", "x^3 - 2x - 1"], "x^3 - 1."),
        mc("u6_n4_q8", "Open the bracket (p. 49, ex 5j):", "(a - 1)(a^2 + a + 1)", "a^3 - 1", ["a^3 + 1", "a^3 + 2a^2 - 1", "a^3 - a^2 - 1"], "a^3 - 1."),
        mc("u6_n4_q9", "Proof (p. 41): Find the value of the expression:", "a(b + c - bc) - b(c + a - ac) + c(b - a)", "0", ["2ab", "abc", "-2ac"], "ab+ac-abc - bc-ab+abc + bc-ac = 0 (all terms reduce!)."),
        mc("u6_n4_q10", "Simplify (p. 40, ex 5c):", "14(7x - 1) - 7(14x + 1)", "-21", ["-7", "0", "196x - 21"], "98x - 14 - 98x - 7 = -21.")
      ]
    },
    {
      id: "6-5",
      title: "Advanced Brackets & SAT Sprint",
      subtitle: "Phase 5 • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u6_n5_q1", "SAT Practice (p. 43, ex 23):", "-4y(3y^2 - 2y + 5) + 6y^2(y - 1)", "-6y^3 + 2y^2 - 20y", ["-18y^3 + 2y^2 - 20y", "-6y^3 - 2y^2 - 20y", "6y^3 + 2y^2 - 20y"], "-12y^3 + 8y^2 - 20y + 6y^3 - 6y^2 = -6y^3 + 2y^2 - 20y."),
        mc("u6_n5_q2", "SAT Practice (p. 43, ex 24):", "7m^2(2m - 5) - 3m(4m^2 - m + 6)", "2m^3 - 32m^2 - 18m", ["2m^3 - 38m^2 - 18m", "14m^3 - 35m^2 - 18m", "2m^3 - 32m - 18m"], "14m^3 - 35m^2 - 12m^3 + 3m^2 - 18m = 2m^3 - 32m^2 - 18m."),
        mc("u6_n5_q3", "Simplify (p. 49, ex 6a):", "(3b - 2)(5 - 2b) + 6b^2", "19b - 10", ["11b - 10", "-12b^2 + 19b - 10", "19b + 10"], "15b - 6b^2 - 10 + 4b + 6b^2 = 19b - 10."),
        mc("u6_n5_q4", "Simplify (p. 49, ex 6b):", "(7y - 4)(2y + 3) - 13y", "14y^2 - 12", ["14y^2 + 13y - 12", "14y^2 - 26y - 12", "14y^2 + 12"], "14y^2 + 21y - 8y - 12 - 13y = 14y^2 - 12."),
        mc("u6_n5_q5", "Open the brackets (p. 49, ex 5g):", "(x + y)^2(x - y)", "x^3 + x^2y - xy^2 - y^3", ["x^3 - y^3", "x^3 - x^2y + xy^2 - y^3", "x^3 + 3x^2y + y^3"], "(x + y)(x^2 - y^2) = x^3 + x^2y - xy^2 - y^3."),
        mc("u6_n5_q6", "Simplify (p. 50, ex 12c):", "2x^2 - (x - 2y)(2x + y)", "3xy + 2y^2", ["-3xy - 2y^2", "4x^2 + 3xy + 2y^2", "-5xy + 2y^2"], "2x^2 - (2x^2 - 3xy - 2y^2) = 3xy + 2y^2."),
        mc("u6_n5_q7", "Simplify (p. 50, ex 12d):", "(m - 3n)(m + 2n) - m(m - n)", "-6n^2", ["-2mn - 6n^2", "6n^2", "2m^2 - 6n^2"], "(m^2 - mn - 6n^2) - (m^2 - mn) = -6n^2."),
        mc("u6_n5_q8", "Simplify (p. 49, ex 6e):", "(a - b)(a + 2) - (a + b)(a - 2)", "4a - 2ab", ["4a + 2ab", "2ab - 4b", "4a - 4b"], "(a^2 + 2a - ab - 2b) - (a^2 - 2a + ab - 2b) = 4a - 2ab."),
        mc("u6_n5_q9", "SAT Practice (p. 43, ex 22):", "3a(4a^2 - 5a + 7) - 2a^2(a - 6)", "10a^3 - 3a^2 + 21a", ["10a^3 - 27a^2 + 21a", "14a^3 - 3a^2 + 21a", "10a^3 + 3a^2 + 21a"], "12a^3 - 15a^2 + 21a - 2a^3 + 12a^2 = 10a^3 - 3a^2 + 21a."),
        mc("u6_n5_q10", "SAT Practice (p. 43, ex 25):", "2p(3p^2 - 4p + 1) - 5p(p - 2)", "6p^3 - 13p^2 + 12p", ["6p^3 - 3p^2 - 8p", "6p^3 - 13p^2 - 8p", "6p^3 + 3p^2 + 12p"], "6p^3 - 8p^2 + 2p - 5p^2 + 10p = 6p^3 - 13p^2 + 12p.")
      ]
    },
    {
      id: "6-6",
      title: "Unit 6 Final Test",
      subtitle: "Step 6 • Testing",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u6_n6_q1", "Put in standard form (p. 49, ex d):", "(x + 1)(x + 2)(x + 3)", "x^3 + 6x^2 + 11x + 6", ["x^3 + 6x^2 + 5x + 6", "x^3 + 3x^2 + 6x + 6", "x^3 + 5x^2 + 11x + 6"], "(x^2 + 3x + 2)(x + 3) = x^3 + 6x^2 + 11x + 6."),
        mc("u6_n6_q2", "Multiply (p. 50, ex 11a):", "(x^2 - x - 4)(x - 5)", "x^3 - 6x^2 + x + 20", ["x^3 - 4x^2 + x + 20", "x^3 - 6x^2 - 9x + 20", "x^3 - 6x^2 + x - 20"], "x^3 - 5x^2 - x^2 + 5x - 4x + 20 = x^3 - 6x^2 + x + 20."),
        mc("u6_n6_q3", "Put into standard form (p. 49, ex f):", "(a - 1)(a - 4)(a + 5)", "a^3 - 21a + 20", ["a^3 + 10a^2 - 21a + 20", "a^3 - 21a - 20", "a^3 - 29a + 20"], "(a^2 - 5a + 4)(a + 5) = a^3 - 21a + 20."),
        mc("u6_n6_q4", "Simplify (p. 40, ex 6c):", "4x(x - 1) - 2(2x^2 - 1)", "-4x + 2", ["8x^2 - 4x + 2", "-4x - 2", "4x + 2"], "4x^2 - 4x - 4x^2 + 2 = -4x + 2."),
        mc("u6_n6_q5", "Simplify (p. 40, ex 6d):", "5a(a^2 - 3a) - 3a(a^2 - 5a)", "2a^3", ["2a^3 - 30a^2", "8a^3 - 30a^2", "2a^3 + 15a^2"], "5a^3 - 15a^2 - 3a^3 + 15a^2 = 2a^3."),
        mc("u6_n6_q6", "Simplify (p. 40, ex 6e):", "7b(4c - b) + 4c(c - 7b)", "4c^2 - 7b^2", ["56bc + 4c^2 - 7b^2", "7b^2 - 4c^2", "28bc - 7b^2"], "28bc - 7b^2 + 4c^2 - 28bc = 4c^2 - 7b^2."),
        mc("u6_n6_q7", "First simplify, then find the value at x = 3 (p. 40, ex 7a):", "-2x(x^2 - x + 3) + x(2x^2 + x - 5)", "-6", ["6", "0", "-12"], "-2x^3 + 2x^2 - 6x + 2x^3 + x^2 - 5x = 3x^2 - 11x. x = 3 da: 27 - 33 = -6."),
        mc("u6_n6_q8", "Find the value of the expression if x = -1.5 (p. 40, ex 4a):", "3(2x - 1) + 5(3 - x)", "10.5", ["13.5", "9", "12"], "6x - 3 + 15 - 5x = x + 12 => -1.5 + 12 = 10.5."),
        mc("u6_n6_q9", "If p = 2, find the value of the expression (p. 40, ex 4d):", "12(2 - 3p) + 35p - 9(p + 1)", "-5", ["5", "15", "-15"], "24 - 36p + 35p - 9p - 9 = 15 - 10p. p = 2 da: 15 - 20 = -5."),
        mc("u6_n6_q10", "Simplify the multiplication (p. 51, ex f):", "(c^4 - c^2 + 1)(c^4 + c^2 + 1)", "c^8 + c^4 + 1", ["c^8 - c^4 + 1", "c^8 + 2c^4 + 1", "c^8 - 1"], "(c^4 + 1)^2 - (c^2)^2 = c^8 + 2c^4 + 1 - c^4 = c^8 + c^4 + 1.")
      ]
    }
  ]
};
