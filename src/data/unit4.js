import { mc, fb, gl } from './questionHelpers.js';

export const unit4Data = {
  id: 4,
  title: "Unit 4: Monomials",
  titleUz: "Birhadlar va Standart Shakl",
  desc: "Birhad darajasi, bosh koeffitsiyent, ko‘paytirish va darajaga ko‘tarish (Kitob 31–34 betlar)",
  color: "yellow",
  bannerBg: "bg-gradient-to-r from-[#ffc800] to-[#e6a800]",
  lessons: [
    {
      id: "4-1",
      title: "Birhad tushunchasi, koeffitsiyent va daraja",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u4_n1_q1", "Bosh koeffitsiyent (LC) va darajani toping (p. 31):", "-7x^2y^3", "\\text{LC} = -7,\\; \\text{daraja} = 5", ["\\text{LC} = 7,\\; \\text{daraja} = 5", "\\text{LC} = -7,\\; \\text{daraja} = 6", "\\text{LC} = 5,\\; \\text{daraja} = -7"], "Bosh koeffitsiyent -7, daraja esa o‘zgaruvchilar darajalari yig‘indisi: 2 + 3 = 5."),
        fb("u4_n1_q2", "Birhadning darajasini aniqlang (p. 31):", "\\text{deg}(5x^3y^2z) = 3 + 2 + 1 = ", "6", "", ["5", "6", "11", "3"], "z ning darajasi 1 ga teng, jami: 3 + 2 + 1 = 6."),
        fb("u4_n1_q3", "O‘xshash birhadlarni qo‘shing (p. 31):", "4x^2y + 7x^2y = ", "11", "x^2y", ["11", "28", "3", "11x"], "4 + 7 = 11."),
        mc("u4_n1_q4", "O‘xshash birhadlar juftini toping (p. 31):", "\\text{Qaysi hadlar } 3x^2y \\text{ ga o‘xshash?}", "-5x^2y", ["3xy^2", "3x^2", "-5xy"], "O‘zgaruvchilar va ularning darajalari (x^2y) bir xil bo‘lishi kerak."),
        mc("u4_n1_q5", "Birhad darajasini hisoblang (p. 31):", "3x^2y^3z", "6", ["5", "3", "7"], "2 + 3 + 1 = 6."),
        mc("u4_n1_q6", "Qaysi ifoda BIRHAD emas? (p. 31):", "\\text{Ta'rif bo‘yicha toping:}", "x^2 + 3y", ["-7x^3y", "0.5a^4", "12"], "Qo‘shish (+) belgisi orqali ikki hadga ajralgani uchun x^2 + 3y ko‘phaddir."),
        mc("u4_n1_q7", "Koeffitsiyentni toping:", "-abc", "-1", ["0", "1", "-3"], "Harf oldida son yozilmasa, u 1 yoki -1 ga teng bo‘ladi."),
        mc("u4_n1_q8", "Birhadlar ayirmasini toping (p. 31):", "9m^3n - 14m^3n", "-5m^3n", ["5m^3n", "-5m^6n^2", "23m^3n"], "9 - 14 = -5."),
        mc("u4_n1_q9", "Ozod son birhadning darajasi nechaga teng?", "25 \\; (= 25x^0)", "0", ["1", "25", "2"], "O‘zgaruvchi qatnashmagan sonning darajasi 0 ga teng."),
        mc("u4_n1_q10", "Uchta o‘xshash birhadni ixchamlang:", "2a^2b - 7a^2b + 9a^2b", "4a^2b", ["18a^2b", "-4a^2b", "4a^6b^3"], "(2 - 7 + 9)a^2b = 4a^2b.")
      ]
    },
    {
      id: "4-2",
      title: "Birhadlarni ko‘paytirish",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u4_n2_q1", "Birhadlarni ko‘paytiring (p. 31, ex 1a):", "-6x^2y^3 \\cdot 0.5xy^2", "-3x^3y^5", ["3x^3y^5", "-3x^2y^6", "-12x^3y^5"], "-6 · 0.5 = -3, x^3, y^5."),
        mc("u4_n2_q2", "Birhadlarni ko‘paytiring (p. 31, ex 2b):", "3a^4b \\cdot (-2ab^2)", "-6a^5b^3", ["-6a^4b^2", "6a^5b^3", "-5a^5b^3"], "3 · (-2) = -6, a^(4+1)=a^5, b^(1+2)=b^3."),
        mc("u4_n2_q3", "Birhadlarni ko‘paytiring (p. 31, ex 1c):", "-1.2a^3b \\cdot 4ab^2", "-4.8a^4b^3", ["4.8a^4b^3", "-4.8a^3b^2", "-3.6a^4b^3"], "-1.2 · 4 = -4.8, a^4b^3."),
        mc("u4_n2_q4", "Birhadlarni ko‘paytiring (p. 31, ex 1d):", "0.8x^2z \\cdot (-5xz^3)", "-4x^3z^4", ["4x^3z^4", "-40x^3z^4", "-4x^2z^3"], "0.8 · (-5) = -4, x^3z^4."),
        mc("u4_n2_q5", "Birhadlarni ko‘paytiring (p. 31, ex 1f):", "2.5p^3q^2 \\cdot (-4pq)", "-10p^4q^3", ["10p^4q^3", "-10p^3q^2", "-1.5p^4q^3"], "2.5 · (-4) = -10, p^4q^3."),
        fb("u4_n2_q6", "Standart shaklga keltiring (p. 32, ex 4b):", "0.6x^3y \\cdot (-0.5xy^3) = ", "-0.3", "x^4y^4", ["-0.3", "0.3", "-3", "0.1"], "0.6 · (-0.5) = -0.3."),
        mc("u4_n2_q7", "Birhadlarni ko‘paytiring (p. 31, ex 2f):", "-9x^3y^2 \\cdot (-0.2xy)", "1.8x^4y^3", ["-1.8x^4y^3", "18x^4y^3", "1.8x^3y^2"], "(-9) · (-0.2) = +1.8."),
        mc("u4_n2_q8", "Birhadlarni ko‘paytiring (p. 31, ex 2h):", "-3m^5 \\cdot 6m^2n", "-18m^7n", ["18m^7n", "-18m^{10}n", "3m^7n"], "-18m^7n."),
        mc("u4_n2_q9", "Standart shaklga keltiring (p. 32, ex 4a):", "5ab \\cdot 0.7bc \\cdot 40ac", "140a^2b^2c^2", ["14a^2b^2c^2", "140abc", "280a^2b^2c^2"], "5 · 40 · 0.7 = 140, har bir harf 2-darajada."),
        mc("u4_n2_q10", "Birhadlarni ko‘paytiring (p. 32, ex 4d):", "-a^3b \\cdot 3a^2b^4", "-3a^5b^5", ["3a^5b^5", "-3a^6b^4", "-3ab"], "-3a^5b^5.")
      ]
    },
    {
      id: "4-3",
      title: "Birhadni darajaga ko‘tarish",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u4_n3_q1", "Kubga ko‘taring (p. 33, ex a):", "(-4a^2b)^3", "-64a^6b^3", ["64a^6b^3", "-12a^6b^3", "-64a^5b^4"], "(-4)^3 = -64, a^6b^3."),
        mc("u4_n3_q2", "Kvadratga ko‘taring (p. 33, ex c):", "(-3m^4n)^2", "9m^8n^2", ["-9m^8n^2", "9m^6n^2", "-6m^8n^2"], "Juft darajada minus yo‘qoladi: 9m^8n^2."),
        fb("u4_n3_q3", "Koeffitsiyentni toping (p. 33, ex f):", "(-6x^2y^4)^2 = ", "36", "x^4y^8", ["36", "-36", "12", "-12"], "(-6)^2 = 36."),
        mc("u4_n3_q4", "4-darajaga ko‘taring (p. 33, ex d):", "(5ab^3)^4", "625a^4b^{12}", ["20a^4b^{12}", "625a^4b^7", "125a^4b^{12}"], "5^4 = 625, b^(3·4) = b^12."),
        mc("u4_n3_q5", "5-darajaga ko‘taring (p. 33, ex g):", "(2p^3q)^5", "32p^{15}q^5", ["10p^{15}q^5", "32p^8q^5", "16p^{15}q^5"], "2^5 = 32, p^(3·5) = p^15, q^5."),
        mc("u4_n3_q6", "Kubga ko‘taring (p. 33, ex k):", "(-2cd)^3", "-8c^3d^3", ["8c^3d^3", "-6c^3d^3", "-8cd^3"], "(-2)^3 = -8, c^3d^3."),
        fb("u4_n3_q7", "s ning darajasini toping (p. 33, ex l):", "(9rs^2)^2 = 81r^2s^{", "4", "}", ["2", "4", "6", "8"], "(s^2)^2 = s^4."),
        mc("u4_n3_q8", "Kubga ko‘taring (p. 33, ex n):", "(-8x^2y^3)^3", "-512x^6y^9", ["512x^6y^9", "-24x^6y^9", "-512x^5y^6"], "(-8)^3 = -512, x^6y^9."),
        mc("u4_n3_q9", "Soddalashtiring (p. 32, ex 5a):", "(-0.2y)^3 \\cdot 50y^2", "-0.4y^5", ["0.4y^5", "-4y^5", "-0.04y^6"], "-0.008y^3 · 50y^2 = -0.4y^5."),
        mc("u4_n3_q10", "Soddalashtiring (p. 32, ex 5c):", "(-0.6x^3)^2 \\cdot (-5x^4)", "-1.8x^{10}", ["1.8x^{10}", "-3x^{10}", "-1.8x^{24}"], "0.36x^6 · (-5x^4) = -1.8x^10.")
      ]
    },
    {
      id: "4-4",
      title: "Birhad atamalari & Standart shakl",
      subtitle: "4-bosqich • Lug‘at",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u4_n4_q1", "Birhad atamalarini juftlang (p. 33):", [
          { en: "monomial", uz: "birhad" },
          { en: "degree of a term", uz: "had darajasi" },
          { en: "numerical factor", uz: "sonli ko‘paytuvchi" },
          { en: "literal factor", uz: "harfli ko‘paytuvchi" }
        ], "Numerical factor — koeffitsiyent."),
        gl("u4_n4_q2", "Birhad xossalarini juftlang (p. 33):", [
          { en: "standard form of a monomial", uz: "birhadning standart ko‘rinishi" },
          { en: "like monomials", uz: "o‘xshash birhadlar" },
          { en: "leading coefficient", uz: "bosh koeffitsiyent" },
          { en: "power of variable", uz: "o‘zgaruvchining darajasi" }
        ], "Like monomials — bir xil darajali va bir xil harfli hadlar."),
        gl("u4_n4_q3", "Birhad turlarini juftlang (p. 33):", [
          { en: "simplest term", uz: "eng sodda had" },
          { en: "negative term", uz: "manfiy had" },
          { en: "positive term", uz: "musbat had" },
          { en: "product form", uz: "ko‘paytma ko‘rinishi" }
        ], "Product form — ko‘paytma holidagi yozuv."),
        gl("u4_n4_q4", "Atamalarni bog‘lang (p. 33):", [
          { en: "coefficient sign", uz: "koeffitsiyent ishorasi" },
          { en: "algebraic term", uz: "algebraik had" },
          { en: "term with variables", uz: "o‘zgaruvchili had" },
          { en: "degree of monomial", uz: "birhad darajasi" }
        ], "Algebraic term — bitta had."),
        fb("u4_n4_q5", "Birhadlarni ko‘paytirish qoidasi (p. 31):", "(ax^m)(bx^n) = (ab)x^{", "m+n", "}", ["m+n", "mn", "m-n", "2m"], "Sonlar ko‘paytiriladi, darajalar qo‘shiladi."),
        mc("u4_n4_q6", "Standart shaklga keltiring (p. 32, ex 7a):", "(2ab)^2 \\cdot (-3ab)^3", "-108a^5b^5", ["108a^5b^5", "-36a^5b^5", "-108a^6b^6"], "4a^2b^2 · (-27a^3b^3) = -108a^5b^5."),
        mc("u4_n4_q7", "Standart shaklga keltiring (p. 33, ex w):", "(a^{n+2})^2 = ?", "a^{2n+4}", ["a^{n+4}", "a^{2n+2}", "a^{n^2+4}"], "2(n + 2) = 2n + 4."),
        mc("u4_n4_q8", "Standart shaklga keltiring (p. 33, ex z):", "(-3x^4y)^3 = ?", "-27x^{12}y^3", ["27x^{12}y^3", "-9x^{12}y^3", "-27x^7y^3"], "(-3)^3 = -27, (x^4)^3 = x^12."),
        fb("u4_n4_q9", "Daraja yig‘indisi (p. 33, ex x):", "(c^{3n})^3 = c^{", "9n", "}", ["9n", "6n", "3n", "27n"], "3n · 3 = 9n."),
        mc("u4_n4_q10", "Soddalashtiring (p. 31, ex 2i):", "-8p^2q \\cdot 0.25pq^3", "-2p^3q^4", ["2p^3q^4", "-4p^3q^4", "-2p^2q^3"], "-8 · 0.25 = -2, p^3q^4.")
      ]
    },
    {
      id: "4-5",
      title: "Birhadli kasrlar & SAT Amaliyot",
      subtitle: "5-bosqich • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u4_n5_q1", "SAT Practice (p. 33, ex 2): Soddalashtiring:", "\\frac{(2a^3b^{-2})^2}{8a^4b^{-1}}", "\\frac{a^2}{2b^3}", ["\\frac{2a^2}{b^3}", "\\frac{a^2b^3}{2}", "\\frac{a^{10}}{2b^5}"], "4a^6b^(-4) / (8a^4b^(-1)) = a^2 / (2b^3)."),
        mc("u4_n5_q2", "SAT Practice (p. 34, ex 5): Soddalashtiring:", "\\frac{12x^3y}{(3x^{-1}y)^2}", "\\frac{4x^5}{3y}", ["\\frac{4x}{3y}", "\\frac{4x^5y}{3}", "\\frac{3x^5}{4y}"], "12x^3y / (9x^(-2)y^2) = 4x^5 / (3y)."),
        fb("u4_n5_q3", "Daraja ko‘rsatkichini aniqlang (p. 34, ex 8):", "(x^4)^3 \\cdot x^5 = x^{", "17", "}", ["12", "15", "17", "20"], "x^12 · x^5 = x^17."),
        mc("u4_n5_q4", "SAT Practice (p. 34, ex 11): Kasrni soddalashtiring:", "\\frac{(9x^2y^3)^2}{3xy^4}", "27x^3y^2", ["27x^3y^6", "81x^3y^2", "27x^4y^2"], "81x^4y^6 / (3xy^4) = 27x^3y^2."),
        mc("u4_n5_q5", "SAT Practice (p. 34, ex 3): x > 0 uchun k ni toping:", "(x^k)^2 \\cdot (x^5)^3 = x^{21} \\implies k = ?", "3", ["2", "4", "5"], "2k + 15 = 21 => k = 3."),
        mc("u4_n5_q6", "SAT Practice (p. 34, ex 4): Ko‘paytiring:", "(mn^{-3})^{-2} \\cdot (mn^2)^3", "mn^{12}", ["m^{-1}n^{12}", "m^{-1}n^6", "m^5n^6"], "m^(-2)n^6 · m^3n^6 = mn^12."),
        mc("u4_n5_q7", "SAT Practice (p. 34, ex 6): x > 0 uchun soddalashtiring:", "(x^7 \\cdot x^3)^{1/2}", "x^5", ["x^2", "x^{10}", "x^{21}"], "(x^10)^(1/2) = x^5."),
        mc("u4_n5_q8", "SAT Practice (p. 34, ex 16): Agar x > 0 bo‘lsa, x kubining qiymatini toping:", "x^4 = 81,\\; x > 0 \\implies x^3 = ?", "27", ["9", "81", "243"], "x = 3 => 3^3 = 27."),
        mc("u4_n5_q9", "SAT Practice (p. 34, ex 9): t va s qiymatlarini toping:", "a^2b^{-1} \\cdot a^{-5}b^3 = a^tb^s", "t = -3,\\; s = 2", ["t = 3,\\; s = 2", "t = -7,\\; s = 2", "t = -3,\\; s = -2"], "2 + (-5) = -3, -1 + 3 = 2."),
        mc("u4_n5_q10", "SAT Practice (p. 34, ex 7): x > 0 va x ≠ 1 bo‘lsa, a = ?", "\\frac{x^{a-6}}{x^2} = x^{11} \\implies a = ?", "19", ["15", "17", "13"], "a - 6 - 2 = 11 => a = 19.")
      ]
    },
    {
      id: "4-6",
      title: "Unit 4 Yakuniy Sinov",
      subtitle: "6-bosqich • Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u4_n6_q1", "Kitob masalasi (p. 32, ex 6): Ko‘lda 80x⁵ ta muz kubi bor. Har kuni (0.4x³)² ta erisa, necha kunda tugaydi?", "\\frac{80x^5}{(0.4x^3)^2} = ?", "\\frac{500}{x}", ["500x", "\\frac{200}{x}", "320x"], "(0.4x^3)^2 = 0.16x^6 => 80x^5 / 0.16x^6 = 500/x."),
        mc("u4_n6_q2", "Murakkab ko‘paytma (p. 32, ex 5f):", "(-0.4x^5y^6)^3 \\cdot (-1000x^5y^{10})", "64x^{20}y^{28}", ["-64x^{20}y^{28}", "64x^{15}y^{28}", "40x^{20}y^{28}"], "(-0.4)^3 = -0.064; -0.064 · (-1000) = 64. x^(15+5)=x^20, y^(18+10)=y^28."),
        mc("u4_n6_q3", "Soddalashtiring (p. 32, ex 7b):", "(-0.2xy)^3 \\cdot (-5xy)^2", "-0.2x^5y^5", ["0.2x^5y^5", "-2x^5y^5", "-0.04x^5y^5"], "-0.008x^3y^3 · 25x^2y^2 = -0.2x^5y^5."),
        mc("u4_n6_q4", "Soddalashtiring (p. 32, ex 7c):", "-(3xy)^2 \\cdot (-3x)^3", "243x^5y^2", ["-243x^5y^2", "81x^5y^2", "-81x^5y^2"], "-(9x^2y^2) · (-27x^3) = +243x^5y^2."),
        mc("u4_n6_q5", "Soddalashtiring (p. 32, ex 7d):", "(-0.5ac^2)^2 \\cdot (-2a^2c)^4", "4a^{10}c^8", ["-4a^{10}c^8", "2a^{10}c^8", "4a^8c^8"], "0.25a^2c^4 · 16a^8c^4 = 4a^10c^8."),
        mc("u4_n6_q6", "SAT Practice (p. 34, ex 18): x > 0 uchun t ni toping:", "\\frac{x^{2t} \\cdot x^5}{x^3} = x^{17} \\implies t = ?", "7.5", ["6", "7", "8"], "2t + 5 - 3 = 17 => 2t = 15 => t = 7.5."),
        mc("u4_n6_q7", "Ko‘paytiring (p. 33, ex 10g):", "12p^2q^3 \\cdot (0.1pq^2)^3", "0.012p^5q^9", ["0.12p^5q^9", "1.2p^5q^9", "0.012p^3q^6"], "12p^2q^3 · 0.001p^3q^6 = 0.012p^5q^9."),
        mc("u4_n6_q8", "Soddalashtiring (p. 33, ex 10f):", "-0.5x^3y^2 \\cdot (0.2xy^3)^2", "-0.02x^5y^8", ["0.02x^5y^8", "-0.2x^5y^8", "-0.02x^4y^6"], "-0.5x^3y^2 · 0.04x^2y^6 = -0.02x^5y^8."),
        mc("u4_n6_q9", "Bo‘linmani soddalashtiring (p. 34):", "\\frac{36m^5n^4}{-9m^2n}", "-4m^3n^3", ["4m^3n^3", "-4m^7n^5", "-27m^3n^3"], "36/(-9) = -4, m^(5-2)=m^3, n^(4-1)=n^3."),
        mc("u4_n6_q10", "Soddalashtiring (p. 32, ex 7e):", "(-3mn^2)^4 \\cdot (-mn)^3", "-81m^7n^{11}", ["81m^7n^{11}", "-27m^7n^{11}", "-81m^7n^9"], "81m^4n^8 · (-m^3n^3) = -81m^7n^11.")
      ]
    }
  ]
};
