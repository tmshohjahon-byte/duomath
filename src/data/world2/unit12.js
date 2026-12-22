import { mc, fb, gl } from '../questionHelpers.js';

export const unit12Data = {
  id: 12,
  worldId: 2,
  title: "Unit 12: Operations with Algebraic Fractions",
  titleUz: "Operations with Algebraic Fractions",
  desc: "Reduction of fractions, reduction with common multiplier and formulas, LCD common denominator and fraction operations (Book pages 80-81)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#7c3aed] to-[#4f46e5]",
  lessons: [
    {
      id: "12-1",
      title: "Reducing fractions with monomials and brackets",
      subtitle: "Stage 1",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u12_n1_q1", "Reduce the algebraic fraction (p. 80, Ex 1a):", "\\frac{6ab}{4a}", "\\frac{3b}{2}", ["\\frac{3ab}{2}", "\\frac{2b}{3}", "\\frac{3}{2a}"], "We reduce to 2a: 6ab / 4a = 3b / 2."),
        mc("u12_n1_q2", "Reduce the fraction (p. 80, Ex 1e):", "\\frac{12a^4b^2}{18a^2b^3}", "\\frac{2a^2}{3b}", ["\\frac{2a^2}{3b^2}", "\\frac{3a^2}{2b}", "\\frac{2a}{3b}"], "We reduce to 6a^2b^2 => 2a^2 / (3b)."),
        mc("u12_n1_q3", "Reduce the fraction (p. 80, Ex 1f):", "\\frac{25a^7bc^2}{125ac^3}", "\\frac{a^6b}{5c}", ["\\frac{a^6b}{5c^2}", "\\frac{5a^6b}{c}", "\\frac{a^7b}{5c}"], "If we reduce to 25ac^2, a^6b / (5c) remains."),
        mc("u12_n1_q4", "Reduce the fraction (p. 80, Ex 1i):", "\\frac{2b(m - n)}{8b(m - n)(m - n)}", "\\frac{1}{4(m - n)}", ["\\frac{m - n}{4}", "\\frac{1}{4b(m - n)}", "\\frac{1}{6(m - n)}"], "We reduce to 2b(m - n)."),
        mc("u12_n1_q5", "Note the hint (p. 80, Ex 1k):", "\\frac{2(a - b)}{b - a}", "-2", ["2", "-\\frac{1}{2}", "2(a - b)"], "Since b - a = -(a - b), (a-b)/-(a-b) = -1 => -2."),
        mc("u12_n1_q6", "Abbreviate from parentheses (p. 80, Ex 2a):", "\\frac{3x + 3y}{6c}", "\\frac{x + y}{2c}", ["\\frac{x + 3y}{2c}", "\\frac{x + y}{3c}", "\\frac{x + y}{2}"], "\\frac{3(x + y)}{6c} = \\frac{x + y}{2c}."),
        mc("u12_n1_q7", "Abbreviate (p. 80, Ex 2d):", "\\frac{12a - 3}{6a + 9}", "\\frac{4a - 1}{2a + 3}", ["\\frac{4a - 3}{2a + 3}", "\\frac{2a - 1}{a + 3}", "\\frac{4a - 1}{2a + 9}"], "We subtract 3 from the numerator and denominator: \\frac{3(4a - 1)}{3(2a + 3)}."),
        mc("u12_n1_q8", "Abbreviate (p. 80, Ex 2e):", "\\frac{ac - bc}{ac + bc}", "\\frac{a - b}{a + b}", ["-1", "\\frac{a}{b}", "\\frac{c - b}{c + b}"], "c(a - b) / (c(a + b)) = (a - b) / (a + b)."),
        mc("u12_n1_q9", "Abbreviate (p. 80, Ex 2h):", "\\frac{pq^3}{p^2q - pq^2}", "\\frac{q^2}{p - q}", ["\\frac{q}{p - q}", "\\frac{pq}{p - q}", "\\frac{q^2}{p + q}"], "\\frac{pq^3}{pq(p - q)} = \\frac{q^2}{p - q}."),
        mc("u12_n1_q10", "Abbreviate with a hint (p. 80, Ex 2l):", "\\frac{x^2 - 2xy}{2y^2 - xy}", "-\\frac{x}{y}", ["\\frac{x}{y}", "-\\frac{y}{x}", "\\frac{x}{2y}"], "\\frac{x(x - 2y)}{y(2y - x)} = \\frac{x(x - 2y)}{-y(x - 2y)} = -\\frac{x}{y}.")
      ]
    },
    {
      id: "12-2",
      title: "Reduction by GCF and Difference of Squares",
      subtitle: "Stage 2",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u12_n2_q1", "Reduce the fraction (p. 81, Ex 3a):", "\\frac{12x^2 - 30xy}{30x^2 - 12xy}", "\\frac{2x - 5y}{5x - 2y}", ["\\frac{2x + 5y}{5x + 2y}", "\\frac{x - 5y}{5x - y}", "-1"], "We subtract 6x: \\frac{6x(2x - 5y)}{6x(5x - 2y)} = \\frac{2x - 5y}{5x - 2y}."),
        mc("u12_n2_q2", "Abbreviate (p. 81, Ex 3c):", "\\frac{3m^3 - 3m^2n}{3m^2n - 3m^3}", "-1", ["1", "\\frac{m}{n}", "-\\frac{m}{n}"], "The numerator and denominator are opposite: A / (-A) = -1."),
        mc("u12_n2_q3", "Abbreviate (p. 81, Ex 3e):", "\\frac{a^2 - b^2}{a + b}", "a - b", ["a + b", "a - 1", "\\frac{1}{a - b}"], "\\frac{(a - b)(a + b)}{a + b} = a - b."),
        mc("u12_n2_q4", "Abbreviate (p. 81, Ex 3f):", "\\frac{a - b}{a^2 - b^2}", "\\frac{1}{a + b}", ["a + b", "\\frac{1}{a - b}", "-\\frac{1}{a + b}"], "\\frac{a - b}{(a - b)(a + b)} = \\frac{1}{a + b}."),
        mc("u12_n2_q5", "Abbreviate (p. 81, Ex 3g):", "\\frac{4c^2 - 9x^2}{2c - 3x}", "2c + 3x", ["2c - 3x", "4c + 9x", "-2c - 3x"], "\\frac{(2c - 3x)(2c + 3x)}{2c - 3x} = 2c + 3x."),
        mc("u12_n2_q6", "Abbreviate (p. 81, Ex 3h):", "\\frac{25 - x^2}{5 - x}", "5 + x", ["5 - x", "x - 5", "-x - 5"], "\\frac{(5 - x)(5 + x)}{5 - x} = 5 + x."),
        mc("u12_n2_q7", "See the reference (p. 81, Ex 4a):", "\\frac{8 - 3c}{9c^2 - 64}", "-\\frac{1}{3c + 8}", ["\\frac{1}{3c + 8}", "\\frac{1}{3c - 8}", "-\\frac{1}{3c - 8}"], "9c^2 - 64 = (3c - 8)(3c + 8); 8 - 3c = -(3c - 8) => -1/(3c + 8)."),
        mc("u12_n2_q8", "Abbreviate (p. 81, Ex 4c):", "\\frac{2y^2 - 50}{25 - y^2}", "-2", ["2", "\\frac{2}{y + 5}", "-2(y + 5)"], "\\frac{2(y^2 - 25)}{-(y^2 - 25)} = -2."),
        mc("u12_n2_q9", "Abbreviate (p. 81, Ex 4d):", "\\frac{5y - y^2}{25 - y^2}", "\\frac{y}{5 + y}", ["\\frac{y}{5 - y}", "-\\frac{y}{5 + y}", "\\frac{5}{5 + y}"], "\\frac{y(5 - y)}{(5 - y)(5 + y)} = \\frac{y}{5 + y}."),
        mc("u12_n2_q10", "Abbreviate (p. 81, Ex 4f):", "\\frac{5a^3b + 5ab^3}{a^4 - b^4}", "\\frac{5ab}{a^2 - b^2}", ["\\frac{5ab}{a^2 + b^2}", "\\frac{5}{a - b}", "\\frac{5ab}{a + b}"], "\\frac{5ab(a^2 + b^2)}{(a^2 - b^2)(a^2 + b^2)} = \\frac{5ab}{a^2 - b^2}.")
      ]
    },
    {
      id: "12-3",
      title: "Decimal Reduction with Whole Squares & Cubes",
      subtitle: "Stage 3",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u12_n3_q1", "Abbreviate (p. 81, Ex 5a):", "\\frac{4y^2 - 4y + 1}{4y^2 - 1}", "\\frac{2y - 1}{2y + 1}", ["\\frac{2y + 1}{2y - 1}", "\\frac{1}{2y + 1}", "1"], "\\frac{(2y - 1)^2}{(2y - 1)(2y + 1)} = \\frac{2y - 1}{2y + 1}."),
        mc("u12_n3_q2", "Abbreviate (p. 81, Ex 5b):", "\\frac{16a^2 - 1}{16a^2 - 8a + 1}", "\\frac{4a + 1}{4a - 1}", ["\\frac{4a - 1}{4a + 1}", "4a + 1", "\\frac{1}{4a - 1}"], "\\frac{(4a - 1)(4a + 1)}{(4a - 1)^2} = \\frac{4a + 1}{4a - 1}."),
        mc("u12_n3_q3", "Abbreviate (p. 81, Ex 5c):", "\\frac{3a^2 - 6ab + 3b^2}{6a^2 - 6b^2}", "\\frac{a - b}{2(a + b)}", ["\\frac{a + b}{2(a - b)}", "\\frac{a - b}{2}", "\\frac{a - b}{a + b}"], "\\frac{3(a - b)^2}{6(a - b)(a + b)} = \\frac{a - b}{2(a + b)}."),
        mc("u12_n3_q4", "Abbreviate (p. 81, Ex 5d):", "\\frac{50m^2 + 100mn + 50n^2}{15m^2 - 15n^2}", "\\frac{10(m + n)}{3(m - n)}", ["\\frac{10(m - n)}{3(m + n)}", "\\frac{10}{3}", "\\frac{5(m + n)}{3(m - n)}"], "\\frac{50(m + n)^2}{15(m - n)(m + n)} = \\frac{10(m + n)}{3(m - n)}."),
        mc("u12_n3_q5", "Abbreviate (p. 81, Ex 5e):", "\\frac{1 - a^2}{(a - 1)^2}", "-\\frac{1 + a}{a - 1}", ["\\frac{1 + a}{a - 1}", "\\frac{1}{a - 1}", "-1"], "\\frac{(1 - a)(1 + a)}{(1 - a)^2} = \\frac{1 + a}{1 - a} = -\\frac{1 + a}{a - 1}."),
        mc("u12_n3_q6", "Reduce with the cube formula (p. 81, Ex 6a):", "\\frac{a + b}{a^3 + b^3}", "\\frac{1}{a^2 - ab + b^2}", ["\\frac{1}{a^2 + ab + b^2}", "a^2 - ab + b^2", "\\frac{1}{(a + b)^2}"], "\\frac{a + b}{(a + b)(a^2 - ab + b^2)} = \\frac{1}{a^2 - ab + b^2}."),
        mc("u12_n3_q7", "Abbreviate (p. 81, Ex 6b):", "\\frac{a^3 - 27}{a - 3}", "a^2 + 3a + 9", ["a^2 - 3a + 9", "a^2 + 9", "(a - 3)^2"], "\\frac{(a - 3)(a^2 + 3a + 9)}{a - 3} = a^2 + 3a + 9."),
        mc("u12_n3_q8", "Abbreviate (p. 81, Ex 6c):", "\\frac{8c^3 - 1}{4c^2 + 2c + 1}", "2c - 1", ["2c + 1", "4c - 1", "\\frac{1}{2c - 1}"], "\\frac{(2c - 1)(4c^2 + 2c + 1)}{4c^2 + 2c + 1} = 2c - 1."),
        mc("u12_n3_q9", "Abbreviate (p. 81, Ex 7a):", "\\frac{9c^2 - 16}{16 - 24c + 9c^2}", "\\frac{3c + 4}{3c - 4}", ["\\frac{3c - 4}{3c + 4}", "-\\frac{3c + 4}{3c - 4}", "1"], "\\frac{(3c - 4)(3c + 4)}{(3c - 4)^2} = \\frac{3c + 4}{3c - 4}."),
        mc("u12_n3_q10", "Abbreviate (p. 81, Ex 7e):", "\\frac{25b - 49b^3}{49b^3 - 70b^2 + 25b}", "-\\frac{5 + 7b}{7b - 5}", ["\\frac{5 + 7b}{7b - 5}", "\\frac{5 - 7b}{7b + 5}", "-1"], "\\frac{b(5 - 7b)(5 + 7b)}{b(7b - 5)^2} = -\\frac{5 + 7b}{7b - 5}.")
      ]
    },
    {
      id: "12-4",
      title: "Exponents & Least Common Denominator (LCD)",
      subtitle: "Step 4",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u12_n4_q1", "Reduce with degree properties (p. 81, Ex 8b):", "\\frac{b^n}{b^{n-3}}", "b^3", ["b^{-3}", "b^{2n-3}", "3"], "b^{n - (n - 3)} = b^3."),
        mc("u12_n4_q2", "Abbreviate (p. 81, Ex 8c):", "\\frac{a^m b^{m+n}}{a^m b^n}", "b^m", ["a^m b^m", "b^n", "a^m"], "\\frac{a^m b^m b^n}{a^m b^n} = b^m."),
        mc("u12_n4_q3", "Reduce the power fraction (p. 81, Ex 8d):", "\\frac{30a^{2n-1}b^{2n+2}}{25a^{n+2}b^{3n+2}}", "\\frac{6a^{n-3}}{5b^n}", ["\\frac{6a^{n+1}}{5b^n}", "\\frac{5a^{n-3}}{6b^n}", "\\frac{6a^{3n-1}}{5b^{5n}}"], "30/25 = 6/5; (2n-1)-(n+2) = n - 3; (2n+2)-(3n+2) = -n."),
        mc("u12_n4_q4", "Find the common denominator (LCD) (p. 81, Ex 9d):", "\\frac{a}{b} \\text{ va } \\frac{a}{2b} \\text{ ning LCD si:}", "2b", ["b", "2b^2", "ab"], "The least common denominator of b and 2b is 2b."),
        mc("u12_n4_q5", "Reduce to a common denominator (p. 81, Ex 9e):", "\\frac{x}{2y} \\text{ va } \\frac{x}{3y} \\text{ ning LCD si:}", "6y", ["5y", "6y^2", "3y"], "ECUK(2y, 3y) = 6y."),
        mc("u12_n4_q6", "Find LCD (p. 81, Ex 9g):", "\\frac{3}{4a},\\; \\frac{1}{5b},\\; LCD of \\frac{7}{20ab} \\text{:}", "20ab", ["400a^2b^2", "20a^2b^2", "40ab"], "EKUK(4, 5, 20) = 20, all letters max rank a·b => 20ab."),
        mc("u12_n4_q7", "Find LCD (p. 81, Ex 9h):", "\\frac{3x}{4y},\\; \\frac{6}{xy},\\; LCD of \\frac{4y}{3x} \\text{:}", "12xy", ["12x^2y^2", "7xy", "12y"], "ECUK(4y, xy, 3x) = 12xy."),
        mc("u12_n4_q8", "Find LCD (p. 81, Ex 9i):", "\\frac{7}{a^2} \\text{ va } \\frac{8}{a^3} \\text{ ning LCD si:}", "a^3", ["a^5", "a^2", "a^6"], "The largest degree is obtained: a^3."),
        mc("u12_n4_q9", "Find LCD (p. 81, Ex 9j):", "\\frac{3a}{4b} \\text{ va } \\frac{5}{6b} \\text{ ning LCD si:}", "12b", ["24b", "12b^2", "6b"], "EKUK(4, 6) = 12 and common letter b => 12b."),
        mc("u12_n4_q10", "Bring to the common denominator (p. 81, Ex 10b):", "Convert 3b \\text{ to a fraction with denominator } 2b \\text{:}", "\\frac{6b^2}{2b}", ["\\frac{3b^2}{2b}", "\\frac{6b}{2b}", "\\frac{3b}{2b}"], "3b = \\frac{3b \\cdot 2b}{2b} = \\frac{6b^2}{2b}.")
      ]
    },
    {
      id: "12-5",
      title: "Add, subtract, multiply, divide algebraic fractions",
      subtitle: "Stage 5 • Big Test",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u12_n5_q1", "Add fractions (p. 80, Key Idea):", "\\frac{2}{x} + \\frac{3}{x - 1}", "\\frac{5x - 2}{x(x - 1)}", ["\\frac{5x + 2}{x(x - 1)}", "\\frac{5}{2x - 1}", "\\frac{5x - 3}{x(x - 1)}"], "\\frac{2(x - 1) + 3x}{x(x - 1)} = \\frac{5x - 2}{x(x - 1)}."),
        mc("u12_n5_q2", "Subtract fractions (p. 80, Rules):", "\\frac{1}{x - 2} - \\frac{1}{x + 2}", "\\frac{4}{x^2 - 4}", ["\\frac{2x}{x^2 - 4}", "-\\frac{4}{x^2 - 4}", "\\frac{4}{x^2 + 4}"], "\\frac{(x + 2) - (x - 2)}{x^2 - 4} = \\frac{4}{x^2 - 4}."),
        mc("u12_n5_q3", "Do the addition (p. 80, Example 1):", "\\frac{1}{x} + \\frac{2}{x + 3}", "\\frac{3x + 3}{x(x + 3)}", ["\\frac{3}{2x + 3}", "\\frac{3x + 2}{x(x + 3)}", "\\frac{x + 5}{x(x + 3)}"], "\\frac{(x + 3) + 2x}{x(x + 3)} = \\frac{3x + 3}{x(x + 3)}."),
        mc("u12_n5_q4", "Do the subtraction (p. 80, Example 2):", "\\frac{3}{x - 1} - \\frac{2}{x + 1}", "\\frac{x + 5}{x^2 - 1}", ["\\frac{x + 1}{x^2 - 1}", "\\frac{x - 5}{x^2 - 1}", "\\frac{5x + 1}{x^2 - 1}"], "\\frac{3(x + 1) - 2(x - 1)}{x^2 - 1} = \\frac{3x + 3 - 2x + 2}{x^2 - 1} = \\frac{x + 5}{x^2 - 1}."),
        mc("u12_n5_q5", "Do the multiplication (p. 80, Example 3):", "\\frac{2x}{x - 3} \\cdot \\frac{x + 1}{4}", "\\frac{x(x + 1)}{2(x - 3)}", ["\\frac{2x(x + 1)}{x - 3}", "\\frac{x + 1}{2(x - 3)}", "\\frac{x(x - 1)}{2(x - 3)}"], "2 reduces to 4 => \\frac{x(x + 1)}{2(x - 3)}."),
        mc("u12_n5_q6", "Do the division (p. 80, Example 4):", "\\frac{3x}{x + 2} : \\frac{x - 1}{5}", "\\frac{15x}{(x + 2)(x - 1)}", ["\\frac{3x(x - 1)}{5(x + 2)}", "\\frac{15x}{x + 1}", "\\frac{3x}{5(x + 2)(x - 1)}"], "We multiply by turning the second fraction upside down: \\frac{3x}{x+2} \\cdot \\frac{5}{x-1}."),
        fb("u12_n5_q7", "Complete the addition rule (p. 80):", "\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{", "bd", "}", ["bd", "b + d", "b - d", "ac"], "The common denominator is reduced to bd."),
        mc("u12_n5_q8", "LCD rule (p. 80): What is the common denominator (LCD) of x + a and x + b?", "\\text{LCD}(x + a,\\; x + b)", "(x + a)(x + b)", ["x + a + b", "x^2 + ab", "(x + a)^2"], "The product of two radical binomials is obtained."),
        mc("u12_n5_q9", "Complex subtraction (p. 80):", "\\frac{x}{x^2 - 9} - \\frac{1}{x + 3}", "\\frac{3}{(x - 3)(x + 3)}", ["\\frac{x - 1}{x^2 - 9}", "\\frac{x + 3}{x^2 - 9}", "-\\frac{3}{x^2 - 9}"], "\\frac{x - (x - 3)}{(x - 3)(x + 3)} = \\frac{3}{x^2 - 9}."),
        gl("u12_n5_q10", "Pair the terms of fractional operations (p. 80):", [
          { en: "algebraic fraction", uz: "algebraic fraction" },
          { en: "common denominator", uz: "common denominator" },
          { en: "numerator", uz: "surat" },
          { en: "denominator", uz: "denominator" }
        ], "LCD is the lowest common denominator (Lowest Common Denominator).")
      ]
    }
  ]
};
