import { mc, fb, gl } from './questionHelpers.js';

export const unit7Data = {
  id: 7,
  title: "Unit 7: Factorization & Special Products",
  titleUz: "Ko‘paytuvchilarga Ajratish & Qisqa Ko‘paytirish",
  desc: "Umumiy ko‘paytuvchi, guruhlash, kvadrat va kub formulalari, kvadratlar ayirmasi va algebraik kasrlar (Kitob 43–81 betlar)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#ce82ff] to-[#993aff]",
  lessons: [
    {
      id: "7-1",
      title: "Umumiy ko‘paytuvchini chiqarish (GCF)",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u7_n1_q1", "Umumiy ko‘paytuvchini qavsdan chiqaring (p. 43):", "-6x + 12y", "-6(x - 2y)", ["-6(x + 2y)", "6(x - 2y)", "-6(x - 12y)"], "-6 ni chiqarganda qavs ichidagi +12y had -2y bo‘ladi."),
        fb("u7_n1_q2", "Umumiy qavsni chiqaring (p. 45):", "8m(a - 3) + n(a - 3) = (a - 3)(", "8m + n", ")", ["8m + n", "8m - n", "8mn", "m + n"], "Ikkala hadda ham (a - 3) umumiy ko‘paytuvchi bor."),
        mc("u7_n1_q3", "Ifodani ko‘paytuvchilarga ajrating (p. 45, ex g):", "a(b - c) + d(c - b)", "(b - c)(a - d)", ["(b - c)(a + d)", "(c - b)(a + d)", "(b + c)(a - d)"], "(c - b) = -(b - c) => (b - c)(a - d)."),
        mc("u7_n1_q4", "Isbot masalasi (p. 45, ex 9a): Quyidagi yig‘indi qaysi songa qoldiqsiz bo‘linadi?", "16^5 + 16^4 = 16^4(16 + 1)", "17", ["15", "19", "21"], "16^4 · 17 bo‘lgani uchun 17 ga qoldiqsiz bo‘linadi."),
        mc("u7_n1_q5", "SAT Practice (p. 71, ex 35): To‘liq ajrating:", "15a^2b - 20ab^2", "5ab(3a - 4b)", ["5a(3ab - 4b^2)", "15ab(a - 4b)", "5ab(3a + 4b)"], "EKUB(15, 20) = 5, umumiy harflar ab."),
        mc("u7_n1_q6", "SAT Practice (p. 46, ex 1): (x - 3)(x + 3) = a bo‘lsa, (2x - 6)(x + 3) = ?", "(2x - 6)(x + 3) = ?", "2a", ["3a", "4a", "6a"], "2x - 6 = 2(x - 3) => 2(x - 3)(x + 3) = 2a."),
        mc("u7_n1_q7", "SAT Practice (p. 46, ex 2): Ko‘paytuvchilarga ajrating:", "42xy^2 + 63xy^3", "21xy^2(2 + 3y)", ["21xy(2y + 3y)", "7xy^2(6 + 9y)", "21x^2y^2(2 + 3y)"], "21xy^2 umumiy ko‘paytuvchi."),
        mc("u7_n1_q8", "SAT Practice (p. 46, ex 4): Ko‘paytuvchilarga ajrating:", "12x^2y - 18xy^2z", "6xy(2x - 3yz)", ["6x^2y(2x - 3yz)", "6xy^2(2x - 3yz)", "3xy(4x - 6yz)"], "6xy umumiy ko‘paytuvchini chiqaramiz: 6xy(2x - 3yz)."),
        mc("u7_n1_q9", "Isbot masalasi (p. 45, ex 9b): Quyidagi ayirma qaysi songa bo‘linadi?", "38^9 - 38^8 = 38^8(38 - 1)", "37", ["39", "35", "41"], "38^8 · 37 soni 37 ga bo‘linadi."),
        mc("u7_n1_q10", "Isbot masalasi (p. 45, ex 10a): Quyidagi ifoda qaysi songa bo‘linadi?", "7^8 - 7^7 + 7^6 = 7^6(7^2 - 7 + 1)", "43", ["41", "49", "55"], "49 - 7 + 1 = 43.")
      ]
    },
    {
      id: "7-2",
      title: "Guruhlash usuli (Grouping Method)",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u7_n2_q1", "Guruhlash usuli bilan ajrating (p. 77, ex 5):", "4xy + 12y - 4x - 12", "4(x + 3)(y - 1)", ["4(x - 3)(y + 1)", "(x + 3)(4y + 4)", "4(x + 3)(y + 1)"], "4y(x + 3) - 4(x + 3) = 4(x + 3)(y - 1)."),
        mc("u7_n2_q2", "SAT Practice (p. 70, ex 32): Uchhadni ajrating:", "6x^2 + 17x + 12", "(3x + 4)(2x + 3)", ["(6x + 3)(x + 4)", "(3x - 4)(2x - 3)", "(x + 3)(6x + 4)"], "6x^2 + 9x + 8x + 12 = (3x + 4)(2x + 3)."),
        mc("u7_n2_q3", "SAT Practice (p. 46, ex 6): To‘liq ajrating:", "5a^2b - 10abc + 5bc^2", "5b(a - c)^2", ["5b(a - b)^2", "5c(a - b)^2", "5a(b - c)^2"], "5b(a^2 - 2ac + c^2) = 5b(a - c)^2."),
        fb("u7_n2_q4", "Tenglamani ajratib yeching (p. 45):", "x^2 + 12x = 0 \\implies x(", "x + 12", ") = 0", ["x + 12", "x - 12", "12x", "x + 6"], "x(x + 12) = 0."),
        mc("u7_n2_q5", "Guruhlang (p. 77, ex 13):", "x^2 - 2xc + c^2 - d^2", "(x - c - d)(x - c + d)", ["(x + c - d)(x + c + d)", "(x - c - d)^2", "(x - d)(x + d) - 2xc"], "(x - c)^2 - d^2 = (x - c - d)(x - c + d)."),
        mc("u7_n2_q6", "Guruhlang (p. 77, ex 14):", "c^2 + 2c + 1 - a^2", "(c + 1 - a)(c + 1 + a)", ["(c - 1 - a)(c - 1 + a)", "(c + 1)^2 + a^2", "(c + a)(c - a) + 2c"], "(c + 1)^2 - a^2 = (c + 1 - a)(c + 1 + a)."),
        mc("u7_n2_q7", "Guruhlang (p. 77, ex 19):", "b^2 - c^2 - 8b + 16", "(b - 4 - c)(b - 4 + c)", ["(b + 4 - c)(b + 4 + c)", "(b - c - 4)^2", "(b - 8)(b + 2) - c^2"], "(b - 4)^2 - c^2 = (b - 4 - c)(b - 4 + c)."),
        mc("u7_n2_q8", "SAT Practice (p. 46, ex 8): Ajrating:", "1 + 2x - x(1 + 2x)", "(1 + 2x)(1 - x)", ["(1 - 2x)^2", "-x(1 + 2x)", "x(1 - 2x)"], "(1 + 2x) ni qavsdan chiqaramiz: (1 + 2x)(1 - x)."),
        mc("u7_n2_q9", "SAT Practice (p. 46, ex 9): Guruhlash orqali ajrating:", "mn - 5n - m + 5", "(m - 5)(n - 1)", ["(m + 5)(n - 1)", "(m - 5)(n + 1)", "(m + 5)(n + 1)"], "n(m - 5) - 1(m - 5) = (m - 5)(n - 1)."),
        mc("u7_n2_q10", "Tenglamaning barcha ildizlarini toping (p. 77, eq a):", "x^3 - x = 0", "-1,\\; 0,\\; 1", ["0,\\; 1", "-1,\\; 1", "\\text{Faqat } 0"], "x(x - 1)(x + 1) = 0.")
      ]
    },
    {
      id: "7-3",
      title: "Ikkihadning kvadrati: (a ± b)²",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u7_n3_q1", "Ayirma kvadrati formulasini to‘ldiring (p. 53):", "(a - b)^2 = a^2 ", "-", " 2ab + b^2", ["+", "-", "\\times", "\\div"], "(a - b)^2 = a^2 - 2ab + b^2."),
        mc("u7_n3_q2", "Ko‘phad shaklida yozing (p. 53):", "(3x - 5)^2", "9x^2 - 30x + 25", ["9x^2 - 15x + 25", "9x^2 + 30x + 25", "9x^2 - 25"], "(3x)^2 - 2(3x)(5) + 25 = 9x^2 - 30x + 25."),
        mc("u7_n3_q3", "Yoying (p. 53, ex 1a):", "(a + 13)^2", "a^2 + 26a + 169", ["a^2 + 13a + 169", "a^2 + 26a + 26", "a^2 + 169"], "a^2 + 26a + 169."),
        mc("u7_n3_q4", "Ko‘phad shaklida yozing (p. 53):", "(2x + 3)^2", "4x^2 + 12x + 9", ["4x^2 + 6x + 9", "2x^2 + 12x + 9", "4x^2 + 9"], "(2x)^2 + 2(2x)(3) + 9 = 4x^2 + 12x + 9."),
        mc("u7_n3_q5", "Yoying (p. 53, ex 1b):", "(x + 9)^2", "x^2 + 18x + 81", ["x^2 + 9x + 81", "x^2 + 18x + 18", "x^2 + 81"], "x^2 + 18x + 81."),
        mc("u7_n3_q6", "Ko‘phadga aylantiring (p. 54, ex a):", "(-x + 5)^2", "x^2 - 10x + 25", ["-x^2 - 10x + 25", "x^2 + 10x + 25", "-x^2 + 25"], "(5 - x)^2 = x^2 - 10x + 25."),
        fb("u7_n3_q7", "To‘liq kvadrat bo‘lishi uchun bo‘sh hadni toping (p. 57, ex 24e):", "b^2 + 20b + ", "100", " = (b + 10)^2", ["10", "20", "100", "400"], "10^2 = 100."),
        fb("u7_n3_q8", "Bo‘sh joyni to‘ldiring (p. 57, ex 23a):", "(", "a", " + 2b)^2 = a^2 + 4ab + 4b^2", ["a", "2a", "a^2", "4a"], "Birinchi had a bo‘ladi."),
        mc("u7_n3_q9", "Soddalashtiring (p. 54, ex 7b):", "(2a + 6b)^2 - 24ab", "4a^2 + 36b^2", ["4a^2 - 24ab + 36b^2", "4a^2 + 6b^2", "(2a + 6b)^2"], "(4a^2 + 24ab + 36b^2) - 24ab = 4a^2 + 36b^2."),
        mc("u7_n3_q10", "SAT Practice (p. 70, ex 28): To‘liq kvadratga ajrating:", "4m^2 + 20mn + 25n^2", "(2m + 5n)^2", ["(4m + 5n)^2", "(2m - 5n)^2", "(m + 5n)^2"], "(2m + 5n)^2.")
      ]
    },
    {
      id: "7-4",
      title: "Kvadratlar ayirmasi: a² - b²",
      subtitle: "4-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u7_n4_q1", "Kvadratlar ayirmasi formulasini to‘ldiring (p. 63):", "a^2 - b^2 = (a - b)(", "a + b", ")", ["a + b", "a - b", "a^2 + b^2", "2ab"], "(a - b)(a + b)."),
        mc("u7_n4_q2", "Ajrating (p. 63):", "9x^2 - 16", "(3x - 4)(3x + 4)", ["(3x - 4)^2", "(9x - 4)(x + 4)", "(3x - 8)(3x + 2)"], "(3x)^2 - 4^2 = (3x - 4)(3x + 4)."),
        mc("u7_n4_q3", "Formula bilan hisoblang (p. 68, ex 27):", "53^2 - 27^2 = ?", "2080", ["1040", "2600", "2000"], "(53 - 27)(53 + 27) = 26 · 80 = 2080."),
        mc("u7_n4_q4", "SAT Practice (p. 69, ex 1):", "(x + y)(x - y)(x^2 + y^2)", "x^4 - y^4", ["x^4 - 2x^2y^2 + y^4", "x^4 + 2x^2y^2 + y^4", "x^4 + y^4"], "(x^2 - y^2)(x^2 + y^2) = x^4 - y^4."),
        mc("u7_n4_q5", "SAT Practice (p. 71, ex 34): To‘liq ajrating:", "2x^2 - 18", "2(x - 3)(x + 3)", ["(2x - 18)(x + 1)", "(x - 9)(2x + 2)", "2(x - 9)(x + 9)"], "2(x^2 - 9) = 2(x - 3)(x + 3)."),
        mc("u7_n4_q6", "Ajrating (p. 63):", "25m^2 - 9n^2", "(5m - 3n)(5m + 3n)", ["(5m - 3n)^2", "(25m - 9n)(m + n)", "(5m + 9n)(5m - n)"], "(5m - 3n)(5m + 3n)."),
        mc("u7_n4_q7", "Ajrating (p. 63):", "16a^2 - 49", "(4a - 7)(4a + 7)", ["(4a - 7)^2", "(16a - 7)(a + 7)", "(8a - 7)(2a + 7)"], "(4a - 7)(4a + 7)."),
        mc("u7_n4_q8", "Ko‘phad shaklida yozing (p. 64, ex a):", "(x^2 - 5)(x^2 + 5)", "x^4 - 25", ["x^4 + 25", "x^2 - 25", "x^4 - 10x^2 + 25"], "(x^2)^2 - 5^2 = x^4 - 25."),
        fb("u7_n4_q9", "Bo‘sh birhadni qo‘ying (p. 65, ex e):", "(", "11a^5", " - b^4)(11a^5 + b^4) = 121a^{10} - b^8", ["11a^5", "11a^2", "121a^5", "11a^{10}"], "(11a^5)^2 = 121a^10."),
        mc("u7_n4_q10", "SAT Practice (p. 70, ex 14): To‘liq ajrating:", "18x^2 - 2", "2(3x - 1)(3x + 1)", ["2(9x^2 - 1)", "2(3x - 1)^2", "6(3x^2 - 1)"], "2(9x^2 - 1) = 2(3x - 1)(3x + 1).")
      ]
    },
    {
      id: "7-5",
      title: "Yig‘indi va ayirmaning kubi: (a ± b)³",
      subtitle: "5-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 20,
      questions: [
        fb("u7_n5_q1", "Yig‘indining kubi formulasini to‘ldiring (p. 59):", "(a + b)^3 = a^3 + ", "3a^2b", " + 3ab^2 + b^3", ["3a^2b", "2ab", "a^2b", "3ab"], "(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3."),
        fb("u7_n5_q2", "Ayirmaning kubi formulasini to‘ldiring (p. 59):", "(a - b)^3 = a^3 - 3a^2b + ", "3ab^2", " - b^3", ["3ab^2", "-3ab^2", "ab^2", "3a^2b"], "Uchinchi had +3ab^2."),
        mc("u7_n5_q3", "Ayirmaning kubini yoying (p. 59):", "(2x - 3)^3", "8x^3 - 36x^2 + 54x - 27", ["8x^3 - 12x^2 + 18x - 27", "8x^3 + 36x^2 + 54x + 27", "8x^3 - 27"], "8x^3 - 36x^2 + 54x - 27."),
        mc("u7_n5_q4", "Yig‘indining kubini yoying (p. 59):", "(2x + 3)^3", "8x^3 + 36x^2 + 54x + 27", ["8x^3 + 12x^2 + 18x + 27", "8x^3 + 27", "8x^3 + 18x^2 + 54x + 27"], "8x^3 + 36x^2 + 54x + 27."),
        mc("u7_n5_q5", "Ikkihad kubi ko‘rinishida yozing (p. 60, ex b):", "a^3 - 12a^2 + 48a - 64", "(a - 4)^3", ["(a + 4)^3", "(a - 8)^3", "(a - 4)^2(a + 4)"], "a^3 - 3·a^2·4 + 3·a·16 - 64 = (a - 4)^3."),
        mc("u7_n5_q6", "SAT Practice (p. 61, ex 1): a - b ni toping:", "a^3 - 3a^2b + 3ab^2 - b^3 = 8 \\implies a - b = ?", "2", ["1", "3", "4"], "(a - b)^3 = 8 => a - b = 2."),
        mc("u7_n5_q7", "SAT Practice (p. 61, ex 2): x ni toping:", "x^3 - 6x^2 + 12x - 8 = 27 \\implies x = ?", "5", ["3", "4", "6"], "(x - 2)^3 = 27 => x - 2 = 3 => x = 5."),
        mc("u7_n5_q8", "SAT Practice (p. 61, ex 3): x ni toping:", "8x^3 + 12x^2 + 6x + 1 = 125 \\implies x = ?", "2", ["3", "4", "5"], "(2x + 1)^3 = 125 => 2x + 1 = 5 => x = 2."),
        mc("u7_n5_q9", "SAT Practice (p. 61, ex 7): x - 3y ni toping:", "x^3 - 9x^2y + 27xy^2 - 27y^3 = 8", "2", ["1", "3", "4"], "(x - 3y)^3 = 8 => x - 3y = 2."),
        mc("u7_n5_q10", "SAT Practice (p. 62, ex 13): Yig‘indining kubini hisoblang:", "a + b = -2 \\implies (a + b)^3 = ?", "-8", ["4", "0", "-4"], "(-2)^3 = -8.")
      ]
    },
    {
      id: "7-6",
      title: "Kublar yig‘indisi va ayirmasi: a³ ± b³",
      subtitle: "6-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        fb("u7_n6_q1", "Kublar yig‘indisi formulasidagi ishorani qo‘ying (p. 73):", "a^3 + b^3 = (a + b)(a^2 ", "-", " ab + b^2)", ["+", "-", "\\times", "\\div"], "O‘rta hadda minus (-ab) keladi."),
        mc("u7_n6_q2", "SAT Practice (p. 73, ex 1): Kublar ayirmasini ajrating:", "a^3 - (2b)^3", "(a - 2b)(a^2 + 2ab + 4b^2)", ["(a + 2b)(a^2 - 2ab + 4b^2)", "(a - 2b)(a^2 - 2ab + 4b^2)", "(a + 2b)(a^2 + 2ab + 4b^2)"], "(a - 2b)(a^2 + 2ab + 4b^2)."),
        mc("u7_n6_q3", "SAT Practice (p. 73, ex 2): Ajrating:", "27x^3 + y^3", "(3x + y)(9x^2 - 3xy + y^2)", ["(3x - y)(9x^2 + 3xy + y^2)", "(3x + y)(9x^2 + 3xy + y^2)", "(x + y)(27x^2 - 3xy + y^2)"], "(3x + y)(9x^2 - 3xy + y^2)."),
        mc("u7_n6_q4", "SAT Practice (p. 78, ex 8): Ajrating:", "a^3 + 27", "(a + 3)(a^2 - 3a + 9)", ["(a + 3)(a^2 + 3a + 9)", "(a - 3)(a^2 + 3a + 9)", "(a - 3)(a^2 - 3a + 9)"], "(a + 3)(a^2 - 3a + 9)."),
        mc("u7_n6_q5", "SAT Practice (p. 73, ex 6): y ni toping:", "(x - 2y)(x^2 + 2xy + 4y^2) = 152,\\; x = 6", "2", ["1", "3", "4"], "6^3 - 8y^3 = 152 => 216 - 8y^3 = 152 => 8y^3 = 64 => y = 2."),
        mc("u7_n6_q6", "SAT Practice (p. 78, ex 11):", "a^3 + b^3 = 35,\\; a + b = 5 \\implies a^2 - ab + b^2 = ?", "7", ["5", "9", "11"], "35 / 5 = 7."),
        mc("u7_n6_q7", "SAT Practice (p. 79, ex 23):", "u + v = 4,\\; u^2 - uv + v^2 = 7 \\implies u^3 + v^3 = ?", "28", ["16", "20", "36"], "4 · 7 = 28."),
        mc("u7_n6_q8", "SAT Practice (p. 79, ex 26): Kublar yig‘indisini toping:", "a + b = 8,\\; ab = 7 \\implies a^3 + b^3 = ?", "344", ["400", "456", "512"], "8^3 - 3·7·8 = 512 - 168 = 344."),
        mc("u7_n6_q9", "SAT Practice (p. 79, ex 29): Kublar ayirmasini toping:", "p - q = 4,\\; p^2 + pq + q^2 = 21 \\implies p^3 - q^3 = ?", "84", ["64", "72", "96"], "4 · 21 = 84."),
        mc("u7_n6_q10", "SAT Practice (p. 70, ex 30): Ajrating:", "8a^3 + 27b^3", "(2a + 3b)(4a^2 - 6ab + 9b^2)", ["(2a - 3b)(4a^2 + 6ab + 9b^2)", "(2a + 3b)^3", "(8a + 27b)(a^2 + b^2)"], "(2a + 3b)(4a^2 - 6ab + 9b^2).")
      ]
    },
    {
      id: "7-7",
      title: "Algebraik kasrlar & Unit 7 Lug‘ati",
      subtitle: "7-bosqich • Kasr & Lug‘at",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u7_n7_q1", "Ajratish va kasr atamalarini juftlang (p. 73 & 77):", [
          { en: "factorization", uz: "ko‘paytuvchilarga ajratish" },
          { en: "grouping", uz: "guruhlash" },
          { en: "cancel", uz: "qisqartirish" },
          { en: "lowest terms", uz: "eng sodda ko‘rinish" }
        ], "Cancel — kasr surat va maxrajidagi bir xil ko‘paytuvchini qisqartirish."),
        gl("u7_n7_q2", "Kvadrat ayniyat atamalarini juftlang (p. 57):", [
          { en: "algebraic identity", uz: "algebraik ayniyat" },
          { en: "square of sum", uz: "yig‘indining kvadrati" },
          { en: "square of difference", uz: "ayirmaning kvadrati" },
          { en: "double product term", uz: "ikkilangan ko‘paytma hadi" }
        ], "Algebraic identity — aynan tenglik."),
        gl("u7_n7_q3", "Kvadratlar ayirmasi terminlarini juftlang (p. 69):", [
          { en: "conjugate binomials", uz: "qo‘shma ikkihadlar" },
          { en: "difference identity", uz: "ayirma ayniyati" },
          { en: "perfect square term", uz: "to‘liq kvadrat had" },
          { en: "two-square difference", uz: "ikki kvadrat ayirmasi" }
        ], "Conjugate binomials — (a - b) va (a + b)."),
        gl("u7_n7_q4", "Kub formulalari terminlarini juftlang (p. 61 & 73):", [
          { en: "binomial cube", uz: "ikkihad kubi" },
          { en: "cube expansion", uz: "kubni yoyish" },
          { en: "alternating signs", uz: "almashib keluvchi ishoralar" },
          { en: "sum of cubes", uz: "kublar yig‘indisi" }
        ], "Alternating signs — (a-b)^3 dagi +, -, +, - ishoralar."),
        mc("u7_n7_q5", "Algebraik kasrni qisqartiring (p. 81):", "\\frac{12x^2 - 30xy}{30x^2 - 12xy}", "\\frac{2x - 5y}{5x - 2y}", ["\\frac{5x - 2y}{2x - 5y}", "1", "-1"], "Surat va maxrajdan 6x chiqib qisqaradi."),
        mc("u7_n7_q6", "SAT Practice (p. 69, ex 6): Kasrni qisqartiring (x ≠ ±2):", "\\frac{x^2 + 5x + 6}{x^2 - 4}", "\\frac{x + 3}{x - 2}", ["\\frac{x + 3}{x + 2}", "\\frac{x - 3}{x - 2}", "\\frac{x + 2}{x - 2}"], "((x+2)(x+3)) / ((x-2)(x+2)) = (x+3)/(x-2)."),
        mc("u7_n7_q7", "SAT Practice (p. 78, ex 10): Kasrni qisqartiring:", "\\frac{27a^3 + b^3}{3a + b}", "9a^2 - 3ab + b^2", ["9a^2 + 3ab + b^2", "9a^2 + b^2", "9a^2 - 6ab + b^2"], "Kublar yig‘indisidan 3a + b qisqaradi."),
        mc("u7_n7_q8", "SAT Practice (p. 61, ex 6): Kasrni soddalashtiring:", "\\frac{x^3 + 9x^2 + 27x + 27}{x^2 + 6x + 9}", "x + 3", ["x + 1", "x + 2", "x + 4"], "(x + 3)^3 / (x + 3)^2 = x + 3."),
        mc("u7_n7_q9", "SAT Practice (p. 61, ex 4): Kasrni soddalashtiring:", "\\frac{x^3 + 3x^2 + 3x + 1}{x^2 + 2x + 1}", "x + 1", ["x", "x + 2", "x^2 + 1"], "(x + 1)^3 / (x + 1)^2 = x + 1."),
        mc("u7_n7_q10", "Kasrni qisqartiring (p. 81, ex 6):", "\\frac{a^3 - 27}{a - 3}", "a^2 + 3a + 9", ["a^2 - 3a + 9", "a^2 + 6a + 9", "a + 3"], "(a - 3)(a^2 + 3a + 9) / (a - 3) = a^2 + 3a + 9.")
      ]
    },
    {
      id: "7-8",
      title: "Unit 7 Katta Yakuniy Sinov",
      subtitle: "8-bosqich • Katta Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 50,
      questions: [
        mc("u7_n8_q1", "SAT Practice (p. 69, ex 8): x, y musbat butun sonlar bo‘lsa x = ?", "x^2 - y^2 = 19,\\; x,y \\in \\mathbb{Z}^+ \\implies x = ?", "10", ["9", "11", "19"], "(x-y)(x+y) = 1 · 19 => x + y = 19, x - y = 1 => x = 10."),
        mc("u7_n8_q2", "SAT Practice (p. 58, ex 25): ab ni toping:", "(a + b)^2 = 25,\\; a^2 + b^2 = 13 \\implies ab = ?", "6", ["3", "12", "18"], "13 + 2ab = 25 => 2ab = 12 => ab = 6."),
        mc("u7_n8_q3", "SAT Practice (p. 58, ex 4): Yagona yechimli tenglama:", "\\text{Qaysi tenglama yagona haqiqiy yechimga ega?}", "x^2 - 6x + 9 = 0", ["x^2 - 5x + 6 = 0", "x^2 + 2x - 1 = 0", "x^2 + 3x - 9 = 0"], "(x - 3)^2 = 0 => yagona ildiz x = 3."),
        mc("u7_n8_q4", "SAT Practice (p. 70, ex 17): To‘liq ajrating:", "4x^3 - 49x", "x(2x - 7)(2x + 7)", ["x(4x^2 - 49)", "x(2x - 7)^2", "(4x - 7)(x^2 + 7)"], "x(4x^2 - 49) = x(2x - 7)(2x + 7)."),
        mc("u7_n8_q5", "SAT Practice (p. 70, ex 18): To‘liq ajrating:", "5x^3 - 80x", "5x(x - 4)(x + 4)", ["5x(x^2 - 16)", "5x(x - 4)^2", "x(5x^2 - 80)"], "5x(x^2 - 16) = 5x(x - 4)(x + 4)."),
        mc("u7_n8_q6", "SAT Practice (p. 70, ex 31): Kublar ayirmasini ajrating:", "27x^3 - 125y^3", "(3x - 5y)(9x^2 + 15xy + 25y^2)", ["(3x + 5y)(9x^2 - 15xy + 25y^2)", "(27x - 125y)(x^2 + y^2)", "(3x - 5y)^3"], "(3x)^3 - (5y)^3 = (3x - 5y)(9x^2 + 15xy + 25y^2)."),
        mc("u7_n8_q7", "SAT Practice (p. 69, ex 2): Soddalashtiring:", "2(a + b)^2 - 2(a - b)^2", "8ab", ["8(a + b)", "16(a + b)", "16ab"], "2(4ab) = 8ab."),
        mc("u7_n8_q8", "SAT Masala (p. 58, ex 19): xy ni toping:", "(x + y)^2 = 49,\\; (x - y)^2 = 9 \\implies xy = ?", "10", ["20", "40", "5"], "4xy = 49 - 9 = 40 => xy = 10."),
        mc("u7_n8_q9", "SAT Practice (p. 74, ex 11): Berilgan shartlarga ko‘ra kublar ayirmasini toping:", "a > b,\\; a^2 + b^2 = 8,\\; ab = 2 \\implies a^3 - b^3 = ?", "20", ["12", "16", "24"], "(a - b)^2 = 8 - 2(2) = 4 => a - b = 2. Shunda a^3 - b^3 = 2(8 + 2) = 20."),
        mc("u7_n8_q10", "SAT Practice (p. 69, ex 7): Qaysi ifodaga teng?", "(2a + 1)^2 - (a - 1)^2", "3a(a + 2)", ["a^2 + 2a", "3a(a - 2)", "2a^2 + 3a"], "(a + 2)(3a) = 3a(a + 2).")
      ]
    }
  ]
};
