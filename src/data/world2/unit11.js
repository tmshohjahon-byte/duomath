import { mc, fb, gl } from '../questionHelpers.js';

export const unit11Data = {
  id: 11,
  worldId: 2,
  title: "Unit 11: Simplifying & Grouping Factorization",
  titleUz: "Murakkab Soddalashtirish & Guruhlash",
  desc: "PEMDAS tartibida qavslarni ochish, o‘zgaruvchidan mustaqil ifodalar, ko‘p bosqichli ajratish va guruhlash usuli (Kitob 74–77 betlar)",
  color: "yellow",
  bannerBg: "bg-gradient-to-r from-[#f59e0b] to-[#d97706]",
  lessons: [
    {
      id: "11-1",
      title: "Ko‘phadlarni tartib bilan soddalashtirish",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u11_n1_q1", "Ko‘phadga aylantiring (p. 74, Ex 1a):", "(5x - 2y)(x + y) - 5x^2", "3xy - 2y^2", ["5x^2 + 3xy - 2y^2", "-3xy - 2y^2", "7xy - 2y^2"], "5x^2 + 5xy - 2xy - 2y^2 - 5x^2 = 3xy - 2y^2."),
        mc("u11_n1_q2", "Ko‘phadga aylantiring (p. 74, Ex 1b):", "3a^2 + (3a + b)(b - a)", "2ab + b^2", ["6a^2 + 2ab + b^2", "4ab + b^2", "2ab - b^2"], "3a^2 + (3ab - 3a^2 + b^2 - ab) = 2ab + b^2."),
        mc("u11_n1_q3", "Soddalashtiring (p. 74, Ex 1d):", "(x + 6y)(1 - 4x) - 4x(y - x)", "x + 6y - 28xy", ["x + 6y - 20xy", "-8x^2 + x + 6y - 28xy", "x + 6y - 24xy"], "x - 4x^2 + 6y - 24xy - 4xy + 4x^2 = x + 6y - 28xy."),
        mc("u11_n1_q4", "Ko‘phadga aylantiring (p. 75, Ex 2a):", "3(x - 4)(x + 2) + (3x - 1)(5 - x)", "10x - 29", ["6x^2 + 10x - 29", "10x - 19", "22x - 29"], "3(x^2 - 2x - 8) + (-3x^2 + 16x - 5) = 3x^2 - 6x - 24 - 3x^2 + 16x - 5 = 10x - 29."),
        mc("u11_n1_q5", "Soddalashtiring (p. 75, Ex 3a):", "4(m - n)^2 + 4m(m - n)", "8m^2 - 12mn + 4n^2", ["8m^2 - 4mn + 4n^2", "4m^2 - 4n^2", "8m^2 + 4n^2"], "4(m^2 - 2mn + n^2) + 4m^2 - 4mn = 8m^2 - 12mn + 4n^2."),
        mc("u11_n1_q6", "Soddalashtiring (p. 75, Ex 3b):", "5x(x - y) - 2(y - x)^2", "3x^2 - xy - 2y^2", ["7x^2 - 9xy + 2y^2", "3x^2 - 9xy - 2y^2", "3x^2 + 3xy - 2y^2"], "5x^2 - 5xy - 2(x^2 - 2xy + y^2) = 5x^2 - 5xy - 2x^2 + 4xy - 2y^2 = 3x^2 - xy - 2y^2."),
        mc("u11_n1_q7", "Soddalashtiring (p. 75, Ex 3c):", "(y + 7)^2 - 2(y + 10)(y + 4)", "-y^2 - 14y - 31", ["y^2 + 14y + 129", "-y^2 + 42y - 31", "-y^2 - 14y + 49"], "(y^2 + 14y + 49) - 2(y^2 + 14y + 40) = -y^2 - 14y - 31."),
        mc("u11_n1_q8", "Soddalashtiring (p. 75, Ex 3d):", "(x - 5)(6 + 4x) - 3(1 - x)^2", "x^2 - 8x - 33", ["x^2 - 20x - 33", "7x^2 - 8x - 27", "x^2 - 8x - 27"], "(4x^2 - 14x - 30) - 3(1 - 2x + x^2) = x^2 - 8x - 33."),
        mc("u11_n1_q9", "Soddalashtiring (p. 74, misol):", "2x + 3(4x - 5) - (x^2 - 6)", "-x^2 + 14x - 9", ["-x^2 + 14x - 21", "-x^2 + 6x - 9", "x^2 + 14x - 9"], "2x + 12x - 15 - x^2 + 6 = -x^2 + 14x - 9."),
        fb("u11_n1_q10", "Amallar tartibi bilan qavsni ochib to‘ldiring (p. 74):", "2x + 3(4x - 5) - (x^2 - 6) = -x^2 + ", "14x", " - 9", ["14x", "6x", "10x", "12x"], "2x + 12x = 14x; -15 + 6 = -9.")
      ]
    },
    {
      id: "11-2",
      title: "Qiymat topish & O‘zgaruvchidan mustaqil ifodalar",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u11_n2_q1", "Soddalashtiring (p. 75, Ex 4a):", "(3m - a)(a + 3m) - (2a + m)(3a - m)", "10m^2 - am - 7a^2", ["10m^2 - 5am - 7a^2", "10m^2 + am - 7a^2", "8m^2 - am - 7a^2"], "(9m^2 - a^2) - (6a^2 + am - m^2) = 10m^2 - am - 7a^2."),
        mc("u11_n2_q2", "Soddalashtiring (p. 75, Ex 4b):", "(x - 4y)(x + 3y) + (x - 3y)(3y + x)", "2x^2 - xy - 21y^2", ["2x^2 + xy - 21y^2", "2x^2 - xy - 3y^2", "2x^2 - 7xy - 21y^2"], "(x^2 - xy - 12y^2) + (x^2 - 9y^2) = 2x^2 - xy - 21y^2."),
        mc("u11_n2_q3", "Soddalashtiring (p. 75, Ex 4c):", "\\frac{2}{3}a(6a + 1)(6a - 1) - 0.5a\\left(12a^2 + \\frac{2}{3}\\right)", "18a^3 - a", ["24a^3 - a", "18a^3 + a", "18a^3 - \\frac{2}{3}a"], "\\frac{2}{3}a(36a^2 - 1) - (6a^3 + \\frac{1}{3}a) = 24a^3 - \\frac{2}{3}a - 6a^3 - \\frac{1}{3}a = 18a^3 - a."),
        mc("u11_n2_q4", "Soddalashtiring (p. 75, Ex 5a):", "6x(5x - 24) - 4(3 - 2x)^2", "14x^2 - 96x - 36", ["46x^2 - 96x - 36", "14x^2 - 192x - 36", "14x^2 - 96x + 36"], "30x^2 - 144x - 4(9 - 12x + 4x^2) = 14x^2 - 96x - 36."),
        mc("u11_n2_q5", "Soddalashtiring (p. 75, Ex 5d):", "(x + 6y)^2 - (6y + 5x)(6y - 5x) + x(12y - 6x)", "20x^2 + 24xy", ["20x^2", "26x^2 + 24xy", "-20x^2 + 24xy"], "(x^2+12xy+36y^2) - (36y^2-25x^2) + 12xy - 6x^2 = 20x^2 + 24xy."),
        mc("u11_n2_q6", "Ifoda qiymatini x = -1.5 da toping (p. 75, Ex 6a):", "-3\\left(x^2 - \\frac{1}{3}\\right)\\left(x^2 + \\frac{1}{3}\\right) + 3x^2(x^2 - 1) - \\frac{1}{3}", "-6.75", ["6.75", "-4.5", "0"], "-3(x^4 - 1/9) + 3x^4 - 3x^2 - 1/3 = -3x^4 + 1/3 + 3x^4 - 3x^2 - 1/3 = -3x^2. x=-1.5 da: -3(2.25) = -6.75."),
        mc("u11_n2_q7", "Ifoda qiymatini x = -2 da toping (p. 75, Ex 6b):", "0.9x\\left(\\frac{2}{3}x^2 - x\\right)\\left(\\frac{2}{3}x^2 + x\\right) - 0.6x^3(2x^2 - 1)", "28", ["-28", "16", "23.2"], "0.4x^5 - 0.9x^3 - 1.2x^5 + 0.6x^3 = -0.8x^5 - 0.3x^3. x=-2 da: 25.6 + 2.4 = 28."),
        mc("u11_n2_q8", "Isbot masalasi (p. 75, Ex 7a): Ifoda qiymati o‘zgaruvchi a ga bog‘liq emas! O‘zgarmas qiymatini toping:", "(a - 1)(a^2 + 1)(a + 1) - (a^2 - 1)^2 - 2(a^2 - 3)", "4", ["2", "6", "-4"], "(a^4 - 1) - (a^4 - 2a^2 + 1) - 2a^2 + 6 = 4."),
        mc("u11_n2_q9", "Isbot masalasi (p. 75, Ex 7b): Ifoda qiymati a ga bog‘liq emas. Qiymatini toping:", "(a^2 - 3)^2 - (a - 2)(a^2 + 4)(a + 2) - 6(5 - a^2)", "-5", ["5", "-25", "11"], "(a^4 - 6a^2 + 9) - (a^4 - 16) - 30 + 6a^2 = 9 + 16 - 30 = -5."),
        mc("u11_n2_q10", "Ifoda qiymati y ga bog‘liq emas. O‘zgarmas sonni toping (p. 75, Ex 7):", "(y - 3)(y^2 + 9)(y + 3) - (y^2 - 1)^2 - 2y^2", "-82", ["-80", "82", "-19"], "(y^4 - 81) - (y^4 - 2y^2 + 1) - 2y^2 = -81 - 1 = -82.")
      ]
    },
    {
      id: "11-3",
      title: "Ko‘p bosqichli ajratish: GCF + Formula",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u11_n3_q1", "Avval umumiy ko‘paytuvchini chiqarib to‘liq ajrating (p. 76, Ex 9a):", "5x^2 - 5y^2", "5(x - y)(x + y)", ["5(x^2 - y^2)", "5(x - y)^2", "(5x - 5y)(x + y)"], "5(x^2 - y^2) = 5(x - y)(x + y)."),
        mc("u11_n3_q2", "To‘liq ajrating (p. 76, Ex 9f):", "75 - 27c^2", "3(5 - 3c)(5 + 3c)", ["3(25 - 9c^2)", "3(5 - 3c)^2", "(5 - 3c)(5 + 3c)"], "3(25 - 9c^2) = 3(5 - 3c)(5 + 3c)."),
        mc("u11_n3_q3", "To‘liq ajrating (p. 76, Ex 10a):", "a^3 - a", "a(a - 1)(a + 1)", ["a(a^2 - 1)", "a(a - 1)^2", "(a^2 - a)(a + 1)"], "a(a^2 - 1) = a(a - 1)(a + 1)."),
        mc("u11_n3_q4", "To‘liq ajrating (p. 76, Ex 10m):", "p^4 - 16", "(p - 2)(p + 2)(p^2 + 4)", ["(p^2 - 4)(p^2 + 4)", "(p - 2)^2(p + 2)^2", "(p^2 - 4)^2"], "(p^2 - 4)(p^2 + 4) = (p - 2)(p + 2)(p^2 + 4)."),
        mc("u11_n3_q5", "To‘liq ajrating (p. 76, Ex 11a):", "3x^2 + 6xy + 3y^2", "3(x + y)^2", ["3(x^2 + 2xy + y^2)", "3(x - y)(x + y)", "(3x + 3y)^2"], "3(x^2 + 2xy + y^2) = 3(x + y)^2."),
        mc("u11_n3_q6", "To‘liq ajrating (p. 76, Ex 11e):", "45x + 30ax + 5a^2x", "5x(3 + a)^2", ["5x(9 + 6a + a^2)", "5(3 + ax)^2", "5x(3 - a)^2"], "5x(a^2 + 6a + 9) = 5x(3 + a)^2."),
        mc("u11_n3_q7", "To‘liq ajrating (p. 76, Ex 12b):", "7a^3 + 7b^3", "7(a + b)(a^2 - ab + b^2)", ["7(a + b)(a^2 + ab + b^2)", "7(a - b)(a^2 + ab + b^2)", "7(a + b)^3"], "7(a^3 + b^3) = 7(a + b)(a^2 - ab + b^2)."),
        mc("u11_n3_q8", "To‘liq ajrating (p. 76, Ex 12d):", "16x^3 - 2", "2(2x - 1)(4x^2 + 2x + 1)", ["2(8x^3 - 1)", "2(2x + 1)(4x^2 - 2x + 1)", "2(2x - 1)^3"], "2(8x^3 - 1) = 2(2x - 1)(4x^2 + 2x + 1)."),
        mc("u11_n3_q9", "To‘liq ajrating (p. 76, Ex 12g):", "y^3 + y^6", "y^3(1 + y)(1 - y + y^2)", ["y^3(1 + y^3)", "y^3(1 + y)^3", "y^3(1 - y)(1 + y + y^2)"], "y^3(1 + y^3) = y^3(1 + y)(1 - y + y^2)."),
        mc("u11_n3_q10", "To‘liq ajrating (p. 76, Ex 14): x^6 - y^6 ifodani to‘liq ajratishda nechta ko‘paytuvchi hosil bo‘ladi?", "x^6 - y^6", "(x - y)(x + y)(x^2 - xy + y^2)(x^2 + xy + y^2)", ["(x^3 - y^3)(x^3 + y^3)", "(x^2 - y^2)(x^4 + x^2y^2 + y^4)", "(x - y)^3(x + y)^3"], "(x^3-y^3)(x^3+y^3) ni oxirigacha ajratsak 4 ta chiziqli va kvadratik ko‘paytuvchi chiqadi.")
      ]
    },
    {
      id: "11-4",
      title: "Guruhlash usuli (Chuqurlashtirilgan) & Tenglamalar",
      subtitle: "4-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u11_n4_q1", "Guruhlab ajrating (p. 77, Ex 15.6):", "60 + 6ab - 30b - 12a", "6(a - 5)(b - 2)", ["6(5 + b)(2 - a)", "6(5 - b)(2 - a)", "6(a + 5)(b - 2)"], "6b(a - 5) - 12(a - 5) = 6(a - 5)(b - 2)."),
        mc("u11_n4_q2", "Guruhlab ajrating (p. 77, Ex 15.7):", "-abc - 5ac - 4ab - 20a", "-a(b + 5)(c + 4)", ["a(b - 5)(c + 4)", "-a(b + 4)(c + 5)", "-a(b - 5)(c - 4)"], "-a[c(b + 5) + 4(b + 5)] = -a(b + 5)(c + 4)."),
        mc("u11_n4_q3", "Guruhlab ajrating (p. 77, Ex 15.8):", "a^3 + a^2b + a^2 + ab", "a(a + 1)(a + b)", ["a^2(a + b)", "a(a - 1)(a + b)", "(a^2 + a)(a + b)"], "a^2(a + b) + a(a + b) = a(a + 1)(a + b)."),
        mc("u11_n4_q4", "Guruhlab ajrating (p. 77, Ex 15.11):", "ac^4 - c^4 + ac^3 - c^3", "c^3(a - 1)(c + 1)", ["c^3(a + 1)(c - 1)", "c^3(a - 1)(c - 1)", "c^4(a - 1)"], "c^4(a - 1) + c^3(a - 1) = c^3(a - 1)(c + 1)."),
        mc("u11_n4_q5", "Guruhlab ajrating (p. 77, Ex 15.15):", "p^2 - x^2 + 6x - 9", "(p - x + 3)(p + x - 3)", ["(p - x - 3)(p + x + 3)", "(p - (x + 3))(p + x + 3)", "(p - x + 3)^2"], "p^2 - (x^2 - 6x + 9) = p^2 - (x - 3)^2 = (p - x + 3)(p + x - 3)."),
        mc("u11_n4_q6", "Guruhlab ajrating (p. 77, Ex 15.17):", "x^2 + 2xy + y^2 - m^2", "(x + y - m)(x + y + m)", ["(x - y - m)(x - y + m)", "(x + y - m)^2", "(x + m)(y - m)"], "(x + y)^2 - m^2 = (x + y - m)(x + y + m)."),
        mc("u11_n4_q7", "Guruhlab ajrating (p. 77, Ex 15.20):", "9 - c^2 + a^2 - 6a", "(a - 3 - c)(a - 3 + c)", ["(a + 3 - c)(a + 3 + c)", "(3 - c - a)(3 + c + a)", "(a - 3 - c)^2"], "(a^2 - 6a + 9) - c^2 = (a - 3)^2 - c^2 = (a - 3 - c)(a - 3 + c)."),
        mc("u11_n4_q8", "Guruhlab ajrating (p. 77, Ex 15.21):", "x^2 - y^2 - x - y", "(x + y)(x - y - 1)", ["(x - y)(x + y - 1)", "(x + y)(x - y + 1)", "(x - y - 1)^2"], "(x - y)(x + y) - (x + y) = (x + y)(x - y - 1)."),
        mc("u11_n4_q9", "Tenglamaning barcha ildizlarini toping (p. 77, Ex 16b):", "9x - x^3 = 0", "-3,\\; 0,\\; 3", ["0,\\; 3", "-3,\\; 3", "-9,\\; 0,\\; 9"], "x(3 - x)(3 + x) = 0 => x = -3, 0, 3."),
        mc("u11_n4_q10", "Tenglamani yeching (p. 77, Ex 16d):", "5x^4 - 20x^2 = 0", "-2,\\; 0,\\; 2", ["0,\\; 2", "-4,\\; 0,\\; 4", "-2,\\; 2"], "5x^2(x - 2)(x + 2) = 0 => x = -2, 0, 2.")
      ]
    },
    {
      id: "11-5",
      title: "Soddalashtirish Lug‘ati & Unit 11 Sinov",
      subtitle: "5-bosqich • Lug‘at & Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 30,
      questions: [
        gl("u11_n5_q1", "Atamalarni juftlang (p. 77):", [
          { en: "cancel", uz: "qisqartirish" },
          { en: "combine", uz: "birlashtirish" },
          { en: "equivalent form", uz: "teng kuchli ko‘rinish" },
          { en: "lowest terms", uz: "eng sodda ko‘rinish" }
        ], "Lowest terms — qisqarmas eng sodda ko‘rinish."),
        gl("u11_n5_q2", "Atamalarni juftlang (p. 77):", [
          { en: "grouping", uz: "guruhlash" },
          { en: "numerical value", uz: "son qiymat" },
          { en: "reduce", uz: "kamaytirish" },
          { en: "simplification", uz: "soddalashtirish" }
        ], "Grouping — hadlarni juftlab guruhlash."),
        mc("u11_n5_q3", "To‘liq ajrating (p. 76, Ex 10o):", "y^8 - 1", "(y - 1)(y + 1)(y^2 + 1)(y^4 + 1)", ["(y^4 - 1)(y^4 + 1)", "(y^2 - 1)(y^2 + 1)(y^4 + 1)", "(y - 1)^4(y + 1)^4"], "(y^4 - 1)(y^4 + 1) = (y^2 - 1)(y^2 + 1)(y^4 + 1) = (y - 1)(y + 1)(y^2 + 1)(y^4 + 1)."),
        mc("u11_n5_q4", "To‘liq ajrating (p. 76, Ex 11f):", "18cx^2 - 24cx + 8c", "2c(3x - 2)^2", ["2c(9x^2 - 12x + 4)", "2c(3x + 2)^2", "2(3cx - 2)^2"], "2c(9x^2 - 12x + 4) = 2c(3x - 2)^2."),
        mc("u11_n5_q5", "To‘liq ajrating (p. 76, Ex 12c):", "1000a^9m^3 - a^9n^3", "a^9(10m - n)(100m^2 + 10mn + n^2)", ["a^9(1000m^3 - n^3)", "a^9(10m + n)(100m^2 - 10mn + n^2)", "a^3(10m - n)^3"], "a^9(1000m^3 - n^3) = a^9(10m - n)(100m^2 + 10mn + n^2)."),
        mc("u11_n5_q6", "To‘liq ajrating (p. 76, Ex 15.3):", "8a^3 - 8b^3", "8(a - b)(a^2 + ab + b^2)", ["8(a - b)^3", "8(a + b)(a^2 - ab + b^2)", "8(a - b)(a^2 - ab + b^2)"], "8(a^3 - b^3) = 8(a - b)(a^2 + ab + b^2)."),
        mc("u11_n5_q7", "Guruhlab ajrating (p. 77, Ex 15.10):", "-5xy - 40y - 15x - 120", "-5(x + 8)(y + 3)", ["5(x + 8)(y + 3)", "-5(x - 8)(y + 3)", "-5(x + 8)(y - 3)"], "-5[y(x + 8) + 3(x + 8)] = -5(x + 8)(y + 3)."),
        mc("u11_n5_q8", "Tenglamani yeching (p. 77, Ex 16c):", "x^3 + x^2 = 0", "-1,\\; 0", ["0,\\; 1", "-1,\\; 1", "\\text{Faqat } 0"], "x^2(x + 1) = 0 => x = 0 yoki x = -1."),
        mc("u11_n5_q9", "Tenglamani yeching (p. 77, Ex 16e):", "x^3 + x = 0", "0", ["-1,\\; 0,\\; 1", "-1,\\; 0", "0,\\; 1"], "x(x^2 + 1) = 0; x^2 + 1 > 0 bo‘lgani uchun yagona haqiqiy ildiz x = 0."),
        mc("u11_n5_q10", "Soddalashtiring (p. 75, Ex 4f):", "(x^2 - 3x)^2 - x(5 - x)(x + 5) - 5x(2x^3 - 5)", "-9x^4 - 5x^3 + 9x^2", ["x^4 - 5x^3 + 9x^2", "-9x^4 - 7x^3 + 9x^2", "-9x^4 - 5x^3 + 9x^2 + 50x"], "(x^4 - 6x^3 + 9x^2) + x^3 - 25x - 10x^4 + 25x = -9x^4 - 5x^3 + 9x^2.")
      ]
    }
  ]
};
