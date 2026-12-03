import { mc, fb, gl } from '../questionHelpers.js';

export const unit12Data = {
  id: 12,
  worldId: 2,
  title: "Unit 12: Operations with Algebraic Fractions",
  titleUz: "Algebraik Kasrlar Bilan Amallar",
  desc: "Kasrlarni qisqartirish, umumiy ko‘paytuvchi va formulalar bilan qisqartirish, LCD umumiy maxraj hamda kasr amallari (Kitob 80–81 betlar)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#7c3aed] to-[#4f46e5]",
  lessons: [
    {
      id: "12-1",
      title: "Monomli va qavsli kasrlarni qisqartirish",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u12_n1_q1", "Algebraik kasrni qisqartiring (p. 80, Ex 1a):", "\\frac{6ab}{4a}", "\\frac{3b}{2}", ["\\frac{3ab}{2}", "\\frac{2b}{3}", "\\frac{3}{2a}"], "2a ga qisqartiramiz: 6ab / 4a = 3b / 2."),
        mc("u12_n1_q2", "Kasrni qisqartiring (p. 80, Ex 1e):", "\\frac{12a^4b^2}{18a^2b^3}", "\\frac{2a^2}{3b}", ["\\frac{2a^2}{3b^2}", "\\frac{3a^2}{2b}", "\\frac{2a}{3b}"], "6a^2b^2 ga qisqartiramiz => 2a^2 / (3b)."),
        mc("u12_n1_q3", "Kasrni qisqartiring (p. 80, Ex 1f):", "\\frac{25a^7bc^2}{125ac^3}", "\\frac{a^6b}{5c}", ["\\frac{a^6b}{5c^2}", "\\frac{5a^6b}{c}", "\\frac{a^7b}{5c}"], "25ac^2 ga qisqartirsak a^6b / (5c) qoladi."),
        mc("u12_n1_q4", "Kasrni qisqartiring (p. 80, Ex 1i):", "\\frac{2b(m - n)}{8b(m - n)(m - n)}", "\\frac{1}{4(m - n)}", ["\\frac{m - n}{4}", "\\frac{1}{4b(m - n)}", "\\frac{1}{6(m - n)}"], "2b(m - n) ga qisqartiramiz."),
        mc("u12_n1_q5", "Ishoraga e’tibor bering (p. 80, Ex 1k):", "\\frac{2(a - b)}{b - a}", "-2", ["2", "-\\frac{1}{2}", "2(a - b)"], "b - a = -(a - b) bo‘lgani uchun (a-b)/-(a-b) = -1 => -2."),
        mc("u12_n1_q6", "Qavsdan chiqarib qisqartiring (p. 80, Ex 2a):", "\\frac{3x + 3y}{6c}", "\\frac{x + y}{2c}", ["\\frac{x + 3y}{2c}", "\\frac{x + y}{3c}", "\\frac{x + y}{2}"], "\\frac{3(x + y)}{6c} = \\frac{x + y}{2c}."),
        mc("u12_n1_q7", "Qisqartiring (p. 80, Ex 2d):", "\\frac{12a - 3}{6a + 9}", "\\frac{4a - 1}{2a + 3}", ["\\frac{4a - 3}{2a + 3}", "\\frac{2a - 1}{a + 3}", "\\frac{4a - 1}{2a + 9}"], "Surat va maxrajdan 3 ni chiqaramiz: \\frac{3(4a - 1)}{3(2a + 3)}."),
        mc("u12_n1_q8", "Qisqartiring (p. 80, Ex 2e):", "\\frac{ac - bc}{ac + bc}", "\\frac{a - b}{a + b}", ["-1", "\\frac{a}{b}", "\\frac{c - b}{c + b}"], "c(a - b) / (c(a + b)) = (a - b) / (a + b)."),
        mc("u12_n1_q9", "Qisqartiring (p. 80, Ex 2h):", "\\frac{pq^3}{p^2q - pq^2}", "\\frac{q^2}{p - q}", ["\\frac{q}{p - q}", "\\frac{pq}{p - q}", "\\frac{q^2}{p + q}"], "\\frac{pq^3}{pq(p - q)} = \\frac{q^2}{p - q}."),
        mc("u12_n1_q10", "Ishora bilan qisqartiring (p. 80, Ex 2l):", "\\frac{x^2 - 2xy}{2y^2 - xy}", "-\\frac{x}{y}", ["\\frac{x}{y}", "-\\frac{y}{x}", "\\frac{x}{2y}"], "\\frac{x(x - 2y)}{y(2y - x)} = \\frac{x(x - 2y)}{-y(x - 2y)} = -\\frac{x}{y}.")
      ]
    },
    {
      id: "12-2",
      title: "GCF va Kvadratlar ayirmasi bilan qisqartirish",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u12_n2_q1", "Kasrni qisqartiring (p. 81, Ex 3a):", "\\frac{12x^2 - 30xy}{30x^2 - 12xy}", "\\frac{2x - 5y}{5x - 2y}", ["\\frac{2x + 5y}{5x + 2y}", "\\frac{x - 5y}{5x - y}", "-1"], "6x ni chiqaramiz: \\frac{6x(2x - 5y)}{6x(5x - 2y)} = \\frac{2x - 5y}{5x - 2y}."),
        mc("u12_n2_q2", "Qisqartiring (p. 81, Ex 3c):", "\\frac{3m^3 - 3m^2n}{3m^2n - 3m^3}", "-1", ["1", "\\frac{m}{n}", "-\\frac{m}{n}"], "Surat va maxraj bir-biriga qarama-qarshi: A / (-A) = -1."),
        mc("u12_n2_q3", "Qisqartiring (p. 81, Ex 3e):", "\\frac{a^2 - b^2}{a + b}", "a - b", ["a + b", "a - 1", "\\frac{1}{a - b}"], "\\frac{(a - b)(a + b)}{a + b} = a - b."),
        mc("u12_n2_q4", "Qisqartiring (p. 81, Ex 3f):", "\\frac{a - b}{a^2 - b^2}", "\\frac{1}{a + b}", ["a + b", "\\frac{1}{a - b}", "-\\frac{1}{a + b}"], "\\frac{a - b}{(a - b)(a + b)} = \\frac{1}{a + b}."),
        mc("u12_n2_q5", "Qisqartiring (p. 81, Ex 3g):", "\\frac{4c^2 - 9x^2}{2c - 3x}", "2c + 3x", ["2c - 3x", "4c + 9x", "-2c - 3x"], "\\frac{(2c - 3x)(2c + 3x)}{2c - 3x} = 2c + 3x."),
        mc("u12_n2_q6", "Qisqartiring (p. 81, Ex 3h):", "\\frac{25 - x^2}{5 - x}", "5 + x", ["5 - x", "x - 5", "-x - 5"], "\\frac{(5 - x)(5 + x)}{5 - x} = 5 + x."),
        mc("u12_n2_q7", "Ishoraga qarang (p. 81, Ex 4a):", "\\frac{8 - 3c}{9c^2 - 64}", "-\\frac{1}{3c + 8}", ["\\frac{1}{3c + 8}", "\\frac{1}{3c - 8}", "-\\frac{1}{3c - 8}"], "9c^2 - 64 = (3c - 8)(3c + 8); 8 - 3c = -(3c - 8) => -1/(3c + 8)."),
        mc("u12_n2_q8", "Qisqartiring (p. 81, Ex 4c):", "\\frac{2y^2 - 50}{25 - y^2}", "-2", ["2", "\\frac{2}{y + 5}", "-2(y + 5)"], "\\frac{2(y^2 - 25)}{-(y^2 - 25)} = -2."),
        mc("u12_n2_q9", "Qisqartiring (p. 81, Ex 4d):", "\\frac{5y - y^2}{25 - y^2}", "\\frac{y}{5 + y}", ["\\frac{y}{5 - y}", "-\\frac{y}{5 + y}", "\\frac{5}{5 + y}"], "\\frac{y(5 - y)}{(5 - y)(5 + y)} = \\frac{y}{5 + y}."),
        mc("u12_n2_q10", "Qisqartiring (p. 81, Ex 4f):", "\\frac{5a^3b + 5ab^3}{a^4 - b^4}", "\\frac{5ab}{a^2 - b^2}", ["\\frac{5ab}{a^2 + b^2}", "\\frac{5}{a - b}", "\\frac{5ab}{a + b}"], "\\frac{5ab(a^2 + b^2)}{(a^2 - b^2)(a^2 + b^2)} = \\frac{5ab}{a^2 - b^2}.")
      ]
    },
    {
      id: "12-3",
      title: "To‘liq kvadrat & Kublar bilan kasr qisqartirish",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u12_n3_q1", "Qisqartiring (p. 81, Ex 5a):", "\\frac{4y^2 - 4y + 1}{4y^2 - 1}", "\\frac{2y - 1}{2y + 1}", ["\\frac{2y + 1}{2y - 1}", "\\frac{1}{2y + 1}", "1"], "\\frac{(2y - 1)^2}{(2y - 1)(2y + 1)} = \\frac{2y - 1}{2y + 1}."),
        mc("u12_n3_q2", "Qisqartiring (p. 81, Ex 5b):", "\\frac{16a^2 - 1}{16a^2 - 8a + 1}", "\\frac{4a + 1}{4a - 1}", ["\\frac{4a - 1}{4a + 1}", "4a + 1", "\\frac{1}{4a - 1}"], "\\frac{(4a - 1)(4a + 1)}{(4a - 1)^2} = \\frac{4a + 1}{4a - 1}."),
        mc("u12_n3_q3", "Qisqartiring (p. 81, Ex 5c):", "\\frac{3a^2 - 6ab + 3b^2}{6a^2 - 6b^2}", "\\frac{a - b}{2(a + b)}", ["\\frac{a + b}{2(a - b)}", "\\frac{a - b}{2}", "\\frac{a - b}{a + b}"], "\\frac{3(a - b)^2}{6(a - b)(a + b)} = \\frac{a - b}{2(a + b)}."),
        mc("u12_n3_q4", "Qisqartiring (p. 81, Ex 5d):", "\\frac{50m^2 + 100mn + 50n^2}{15m^2 - 15n^2}", "\\frac{10(m + n)}{3(m - n)}", ["\\frac{10(m - n)}{3(m + n)}", "\\frac{10}{3}", "\\frac{5(m + n)}{3(m - n)}"], "\\frac{50(m + n)^2}{15(m - n)(m + n)} = \\frac{10(m + n)}{3(m - n)}."),
        mc("u12_n3_q5", "Qisqartiring (p. 81, Ex 5e):", "\\frac{1 - a^2}{(a - 1)^2}", "-\\frac{1 + a}{a - 1}", ["\\frac{1 + a}{a - 1}", "\\frac{1}{a - 1}", "-1"], "\\frac{(1 - a)(1 + a)}{(1 - a)^2} = \\frac{1 + a}{1 - a} = -\\frac{1 + a}{a - 1}."),
        mc("u12_n3_q6", "Kublar formulasi bilan qisqartiring (p. 81, Ex 6a):", "\\frac{a + b}{a^3 + b^3}", "\\frac{1}{a^2 - ab + b^2}", ["\\frac{1}{a^2 + ab + b^2}", "a^2 - ab + b^2", "\\frac{1}{(a + b)^2}"], "\\frac{a + b}{(a + b)(a^2 - ab + b^2)} = \\frac{1}{a^2 - ab + b^2}."),
        mc("u12_n3_q7", "Qisqartiring (p. 81, Ex 6b):", "\\frac{a^3 - 27}{a - 3}", "a^2 + 3a + 9", ["a^2 - 3a + 9", "a^2 + 9", "(a - 3)^2"], "\\frac{(a - 3)(a^2 + 3a + 9)}{a - 3} = a^2 + 3a + 9."),
        mc("u12_n3_q8", "Qisqartiring (p. 81, Ex 6c):", "\\frac{8c^3 - 1}{4c^2 + 2c + 1}", "2c - 1", ["2c + 1", "4c - 1", "\\frac{1}{2c - 1}"], "\\frac{(2c - 1)(4c^2 + 2c + 1)}{4c^2 + 2c + 1} = 2c - 1."),
        mc("u12_n3_q9", "Qisqartiring (p. 81, Ex 7a):", "\\frac{9c^2 - 16}{16 - 24c + 9c^2}", "\\frac{3c + 4}{3c - 4}", ["\\frac{3c - 4}{3c + 4}", "-\\frac{3c + 4}{3c - 4}", "1"], "\\frac{(3c - 4)(3c + 4)}{(3c - 4)^2} = \\frac{3c + 4}{3c - 4}."),
        mc("u12_n3_q10", "Qisqartiring (p. 81, Ex 7e):", "\\frac{25b - 49b^3}{49b^3 - 70b^2 + 25b}", "-\\frac{5 + 7b}{7b - 5}", ["\\frac{5 + 7b}{7b - 5}", "\\frac{5 - 7b}{7b + 5}", "-1"], "\\frac{b(5 - 7b)(5 + 7b)}{b(7b - 5)^2} = -\\frac{5 + 7b}{7b - 5}.")
      ]
    },
    {
      id: "12-4",
      title: "Darajali kasrlar & Eng kichik umumiy maxraj (LCD)",
      subtitle: "4-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u12_n4_q1", "Daraja xossalari bilan qisqartiring (p. 81, Ex 8b):", "\\frac{b^n}{b^{n-3}}", "b^3", ["b^{-3}", "b^{2n-3}", "3"], "b^{n - (n - 3)} = b^3."),
        mc("u12_n4_q2", "Qisqartiring (p. 81, Ex 8c):", "\\frac{a^m b^{m+n}}{a^m b^n}", "b^m", ["a^m b^m", "b^n", "a^m"], "\\frac{a^m b^m b^n}{a^m b^n} = b^m."),
        mc("u12_n4_q3", "Darajali kasrni qisqartiring (p. 81, Ex 8d):", "\\frac{30a^{2n-1}b^{2n+2}}{25a^{n+2}b^{3n+2}}", "\\frac{6a^{n-3}}{5b^n}", ["\\frac{6a^{n+1}}{5b^n}", "\\frac{5a^{n-3}}{6b^n}", "\\frac{6a^{3n-1}}{5b^{5n}}"], "30/25 = 6/5; (2n-1)-(n+2) = n - 3; (2n+2)-(3n+2) = -n."),
        mc("u12_n4_q4", "Umumiy maxraj (LCD) toping (p. 81, Ex 9d):", "\\frac{a}{b} \\text{ va } \\frac{a}{2b} \\text{ ning LCD si:}", "2b", ["b", "2b^2", "ab"], "b va 2b ning eng kichik umumiy maxraji 2b."),
        mc("u12_n4_q5", "Umumiy maxrajga keltiring (p. 81, Ex 9e):", "\\frac{x}{2y} \\text{ va } \\frac{x}{3y} \\text{ ning LCD si:}", "6y", ["5y", "6y^2", "3y"], "EKUK(2y, 3y) = 6y."),
        mc("u12_n4_q6", "LCD toping (p. 81, Ex 9g):", "\\frac{3}{4a},\\; \\frac{1}{5b},\\; \\frac{7}{20ab} \\text{ larning LCD si:}", "20ab", ["400a^2b^2", "20a^2b^2", "40ab"], "EKUK(4, 5, 20) = 20, barcha harflar max darajasi a·b => 20ab."),
        mc("u12_n4_q7", "LCD toping (p. 81, Ex 9h):", "\\frac{3x}{4y},\\; \\frac{6}{xy},\\; \\frac{4y}{3x} \\text{ larning LCD si:}", "12xy", ["12x^2y^2", "7xy", "12y"], "EKUK(4y, xy, 3x) = 12xy."),
        mc("u12_n4_q8", "LCD toping (p. 81, Ex 9i):", "\\frac{7}{a^2} \\text{ va } \\frac{8}{a^3} \\text{ ning LCD si:}", "a^3", ["a^5", "a^2", "a^6"], "Eng katta daraja olinadi: a^3."),
        mc("u12_n4_q9", "LCD toping (p. 81, Ex 9j):", "\\frac{3a}{4b} \\text{ va } \\frac{5}{6b} \\text{ ning LCD si:}", "12b", ["24b", "12b^2", "6b"], "EKUK(4, 6) = 12 va umumiy harf b => 12b."),
        mc("u12_n4_q10", "Umumiy maxrajga keltiring (p. 81, Ex 10b):", "3b \\text{ ni maxraji } 2b \\text{ bo‘lgan kasrga aylantiring:}", "\\frac{6b^2}{2b}", ["\\frac{3b^2}{2b}", "\\frac{6b}{2b}", "\\frac{3b}{2b}"], "3b = \\frac{3b \\cdot 2b}{2b} = \\frac{6b^2}{2b}.")
      ]
    },
    {
      id: "12-5",
      title: "Algebraik kasrlarni qo‘shish, ayirish, ko‘paytirish, bo‘lish",
      subtitle: "5-bosqich • Katta Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u12_n5_q1", "Kasrlarni qo‘shing (p. 80, Key Idea):", "\\frac{2}{x} + \\frac{3}{x - 1}", "\\frac{5x - 2}{x(x - 1)}", ["\\frac{5x + 2}{x(x - 1)}", "\\frac{5}{2x - 1}", "\\frac{5x - 3}{x(x - 1)}"], "\\frac{2(x - 1) + 3x}{x(x - 1)} = \\frac{5x - 2}{x(x - 1)}."),
        mc("u12_n5_q2", "Kasrlarni ayiring (p. 80, Rules):", "\\frac{1}{x - 2} - \\frac{1}{x + 2}", "\\frac{4}{x^2 - 4}", ["\\frac{2x}{x^2 - 4}", "-\\frac{4}{x^2 - 4}", "\\frac{4}{x^2 + 4}"], "\\frac{(x + 2) - (x - 2)}{x^2 - 4} = \\frac{4}{x^2 - 4}."),
        mc("u12_n5_q3", "Qo‘shishni bajaring (p. 80, Example 1):", "\\frac{1}{x} + \\frac{2}{x + 3}", "\\frac{3x + 3}{x(x + 3)}", ["\\frac{3}{2x + 3}", "\\frac{3x + 2}{x(x + 3)}", "\\frac{x + 5}{x(x + 3)}"], "\\frac{(x + 3) + 2x}{x(x + 3)} = \\frac{3x + 3}{x(x + 3)}."),
        mc("u12_n5_q4", "Ayirishni bajaring (p. 80, Example 2):", "\\frac{3}{x - 1} - \\frac{2}{x + 1}", "\\frac{x + 5}{x^2 - 1}", ["\\frac{x + 1}{x^2 - 1}", "\\frac{x - 5}{x^2 - 1}", "\\frac{5x + 1}{x^2 - 1}"], "\\frac{3(x + 1) - 2(x - 1)}{x^2 - 1} = \\frac{3x + 3 - 2x + 2}{x^2 - 1} = \\frac{x + 5}{x^2 - 1}."),
        mc("u12_n5_q5", "Ko‘paytirishni bajaring (p. 80, Example 3):", "\\frac{2x}{x - 3} \\cdot \\frac{x + 1}{4}", "\\frac{x(x + 1)}{2(x - 3)}", ["\\frac{2x(x + 1)}{x - 3}", "\\frac{x + 1}{2(x - 3)}", "\\frac{x(x - 1)}{2(x - 3)}"], "2 bilan 4 qisqaradi => \\frac{x(x + 1)}{2(x - 3)}."),
        mc("u12_n5_q6", "Bo‘lishni bajaring (p. 80, Example 4):", "\\frac{3x}{x + 2} : \\frac{x - 1}{5}", "\\frac{15x}{(x + 2)(x - 1)}", ["\\frac{3x(x - 1)}{5(x + 2)}", "\\frac{15x}{x + 1}", "\\frac{3x}{5(x + 2)(x - 1)}"], "Ikkinchi kasrni teskari aylantirib ko‘paytiramiz: \\frac{3x}{x+2} \\cdot \\frac{5}{x-1}."),
        fb("u12_n5_q7", "Qo‘shish qoidasini to‘ldiring (p. 80):", "\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{", "bd", "}", ["bd", "b + d", "b - d", "ac"], "Umumiy maxraj bd ga keltiriladi."),
        mc("u12_n5_q8", "LCD qoidasi (p. 80): x + a va x + b ikkihadlarning umumiy maxraji (LCD) nima?", "\\text{LCD}(x + a,\\; x + b)", "(x + a)(x + b)", ["x + a + b", "x^2 + ab", "(x + a)^2"], "O‘zaro tub ikkihadlar ko‘paytmasi olinadi."),
        mc("u12_n5_q9", "Murakkab ayirish (p. 80):", "\\frac{x}{x^2 - 9} - \\frac{1}{x + 3}", "\\frac{3}{(x - 3)(x + 3)}", ["\\frac{x - 1}{x^2 - 9}", "\\frac{x + 3}{x^2 - 9}", "-\\frac{3}{x^2 - 9}"], "\\frac{x - (x - 3)}{(x - 3)(x + 3)} = \\frac{3}{x^2 - 9}."),
        gl("u12_n5_q10", "Kasr amallari terminlarini juftlang (p. 80):", [
          { en: "algebraic fraction", uz: "algebraik kasr" },
          { en: "common denominator", uz: "umumiy maxraj" },
          { en: "numerator", uz: "surat" },
          { en: "denominator", uz: "maxraj" }
        ], "LCD — eng kichik umumiy maxraj (Lowest Common Denominator).")
      ]
    }
  ]
};
