import { mc, fb, gl } from '../questionHelpers.js';

export const unit10Data = {
  id: 10,
  worldId: 2,
  title: "Unit 10: Sum & Difference of Cubes a³ ± b³",
  titleUz: "Kublar Yig‘indisi va Ayirmasi (a³ ± b³)",
  desc: "Kublar yig‘indisi va ayirmasi formulalari, bo‘linish isbotlari, yuqori darajali kubik ajratish va SAT testlari (Kitob 71–79 betlar)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#58cc02] to-[#16a34a]",
  lessons: [
    {
      id: "10-1",
      title: "a³ ± b³ formulalari va asosiy misollar",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u10_n1_q1", "Kublar yig‘indisi formulasini to‘ldiring (p. 71):", "a^3 + b^3 = (a + b)(a^2 ", "-", " ab + b^2)", ["-", "+", "2", "-2"], "Yig‘indida qisqa ko‘paytmada minus (-ab) yoziladi."),
        fb("u10_n1_q2", "Kublar ayirmasi formulasini to‘ldiring (p. 71):", "a^3 - b^3 = (a - b)(a^2 ", "+", " ab + b^2)", ["+", "-", "2", "-2"], "Ayirmada chala kvadrat ichida plus (+ab) keladi."),
        mc("u10_n1_q3", "Ko‘paytuvchilarga ajrating (p. 71, Ex 1c):", "8 + a^3", "(2 + a)(4 - 2a + a^2)", ["(2 + a)(4 + 2a + a^2)", "(2 - a)(4 + 2a + a^2)", "(2 + a)^3"], "8 = 2^3 => (2 + a)(4 - 2a + a^2)."),
        mc("u10_n1_q4", "Ajrating (p. 71, Ex 1d):", "27 - y^3", "(3 - y)(9 + 3y + y^2)", ["(3 - y)(9 - 3y + y^2)", "(3 + y)(9 - 3y + y^2)", "(3 - y)^3"], "27 = 3^3 => (3 - y)(9 + 3y + y^2)."),
        mc("u10_n1_q5", "Ajrating (p. 71, Ex 1e):", "t^3 + 1", "(t + 1)(t^2 - t + 1)", ["(t + 1)(t^2 + t + 1)", "(t - 1)(t^2 + t + 1)", "(t + 1)(t^2 - 2t + 1)"], "t^3 + 1^3 = (t + 1)(t^2 - t + 1)."),
        mc("u10_n1_q6", "Ajrating (p. 71, Ex 1f):", "1 - c^3", "(1 - c)(1 + c + c^2)", ["(1 - c)(1 - c + c^2)", "(c - 1)(1 + c + c^2)", "(1 + c)(1 - c + c^2)"], "1^3 - c^3 = (1 - c)(1 + c + c^2)."),
        mc("u10_n1_q7", "Ajrating (p. 71, Ex 1i):", "x^3 - 64", "(x - 4)(x^2 + 4x + 16)", ["(x - 4)(x^2 - 4x + 16)", "(x + 4)(x^2 - 4x + 16)", "(x - 8)(x^2 + 8x + 64)"], "64 = 4^3 => (x - 4)(x^2 + 4x + 16)."),
        mc("u10_n1_q8", "Ajrating (p. 71, Ex 1j):", "125 + a^3", "(5 + a)(25 - 5a + a^2)", ["(5 + a)(25 + 5a + a^2)", "(5 - a)(25 + 5a + a^2)", "(5 + a)^3"], "125 = 5^3 => (5 + a)(25 - 5a + a^2)."),
        mc("u10_n1_q9", "Ajrating (p. 71, Ex 1n):", "64x^3 + 1", "(4x + 1)(16x^2 - 4x + 1)", ["(4x + 1)(16x^2 + 4x + 1)", "(8x + 1)(64x^2 - 8x + 1)", "(4x - 1)(16x^2 + 4x + 1)"], "64x^3 = (4x)^3 => (4x + 1)(16x^2 - 4x + 1)."),
        mc("u10_n1_q10", "Ajrating (p. 71, Ex 1o):", "a^3 - 216", "(a - 6)(a^2 + 6a + 36)", ["(a - 6)(a^2 - 6a + 36)", "(a + 6)(a^2 - 6a + 36)", "(a - 6)^3"], "216 = 6^3 => (a - 6)(a^2 + 6a + 36).")
      ]
    },
    {
      id: "10-2",
      title: "Kasrli va yuqori darajali kublar",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u10_n2_q1", "Ajrating (p. 72, Ex 2a):", "8x^3 - 1", "(2x - 1)(4x^2 + 2x + 1)", ["(2x - 1)(4x^2 - 2x + 1)", "(2x + 1)(4x^2 - 2x + 1)", "(2x - 1)^3"], "(2x)^3 - 1^3 = (2x - 1)(4x^2 + 2x + 1)."),
        mc("u10_n2_q2", "Ajrating (p. 72, Ex 2b):", "1 + 27y^3", "(1 + 3y)(1 - 3y + 9y^2)", ["(1 + 3y)(1 + 3y + 9y^2)", "(1 - 3y)(1 + 3y + 9y^2)", "(1 + 9y)(1 - 9y + 81y^2)"], "1 + (3y)^3 = (1 + 3y)(1 - 3y + 9y^2)."),
        mc("u10_n2_q3", "Kasrli kub ayirmasi (p. 72, Ex 2c):", "8 - \\frac{1}{8}a^3", "\\left(2 - \\frac{1}{2}a\\right)\\left(4 + a + \\frac{1}{4}a^2\\right)", ["\\left(2 - \\frac{1}{2}a\\right)\\left(4 - a + \\frac{1}{4}a^2\\right)", "\\left(2 + \\frac{1}{2}a\\right)\\left(4 - a + \\frac{1}{4}a^2\\right)", "\\left(2 - \\frac{1}{8}a\\right)\\left(4 + \\frac{1}{4}a + \\frac{1}{64}a^2\\right)"], "2^3 - (a/2)^3 = (2 - a/2)(4 + 2·(a/2) + a^2/4)."),
        mc("u10_n2_q4", "Kasrli kublar yig‘indisi (p. 72, Ex 2f):", "\\frac{1}{27}x^3 + \\frac{1}{125}y^3", "\\left(\\frac{1}{3}x + \\frac{1}{5}y\\right)\\left(\\frac{1}{9}x^2 - \\frac{1}{15}xy + \\frac{1}{25}y^2\\right)", ["\\left(\\frac{1}{3}x + \\frac{1}{5}y\\right)\\left(\\frac{1}{9}x^2 + \\frac{1}{15}xy + \\frac{1}{25}y^2\\right)", "\\left(\\frac{1}{9}x + \\frac{1}{25}y\\right)\\left(\\frac{1}{3}x^2 - \\frac{1}{15}xy + \\frac{1}{5}y^2\\right)", "\\left(\\frac{1}{3}x - \\frac{1}{5}y\\right)\\left(\\frac{1}{9}x^2 + \\frac{1}{15}xy + \\frac{1}{25}y^2\\right)"], "(x/3)^3 + (y/5)^3."),
        mc("u10_n2_q5", "Yuqori darajali kub (p. 72, Ex 2n):", "a^6 + b^3", "(a^2 + b)(a^4 - a^2b + b^2)", ["(a^2 + b)(a^4 + a^2b + b^2)", "(a^3 + b)(a^3 - a^2b + b^2)", "(a^2 - b)(a^4 + a^2b + b^2)"], "(a^2)^3 + b^3 = (a^2 + b)(a^4 - a^2b + b^2)."),
        mc("u10_n2_q6", "Ajrating (p. 72, Ex 3b):", "a^9 - b^6", "(a^3 - b^2)(a^6 + a^3b^2 + b^4)", ["(a^3 - b^2)(a^6 - a^3b^2 + b^4)", "(a^3 + b^2)(a^6 - a^3b^2 + b^4)", "(a^3 - b^3)^2"], "(a^3)^3 - (b^2)^3 = (a^3 - b^2)(a^6 + a^3b^2 + b^4)."),
        mc("u10_n2_q7", "Ajrating (p. 72, Ex 3c):", "x^6 - 8", "(x^2 - 2)(x^4 + 2x^2 + 4)", ["(x^2 - 2)(x^4 - 2x^2 + 4)", "(x^3 - 2)(x^3 + 4)", "(x^2 + 2)(x^4 - 2x^2 + 4)"], "(x^2)^3 - 2^3 = (x^2 - 2)(x^4 + 2x^2 + 4)."),
        mc("u10_n2_q8", "Ajrating (p. 72, Ex 3d):", "27 + y^9", "(3 + y^3)(9 - 3y^3 + y^6)", ["(3 + y^3)(9 + 3y^3 + y^6)", "(3 - y^3)(9 + 3y^3 + y^6)", "(3 + y)^3"], "3^3 + (y^3)^3 = (3 + y^3)(9 - 3y^3 + y^6)."),
        mc("u10_n2_q9", "Ajrating (p. 72, Ex 3j):", "x^6 + y^6", "(x^2 + y^2)(x^4 - x^2y^2 + y^4)", ["(x^2 + y^2)(x^4 + x^2y^2 + y^4)", "(x^3 + y^3)^2", "(x + y)(x^2 - xy + y^2)"], "(x^2)^3 + (y^2)^3 = (x^2 + y^2)(x^4 - x^2y^2 + y^4)."),
        mc("u10_n2_q10", "Ajrating (p. 72, Ex 3k):", "a^3b^3 - 1", "(ab - 1)(a^2b^2 + ab + 1)", ["(ab - 1)(a^2b^2 - ab + 1)", "(ab + 1)(a^2b^2 - ab + 1)", "(ab - 1)^3"], "(ab)^3 - 1^3 = (ab - 1)(a^2b^2 + ab + 1).")
      ]
    },
    {
      id: "10-3",
      title: "Bo‘linish isbotlari, Tenglamalar & Murakkab kublar",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u10_n3_q1", "Bo‘linish (p. 72, Ex 4a): Nima uchun 327^3 + 173^3 yig‘indisi 500 ga qoldiqsiz bo‘linadi?", "327^3 + 173^3 = (327 + 173)(\\dots)", "\\text{Birinchi ko‘paytuvchi } 327 + 173 = 500", ["\\text{Birinchi ko‘paytuvchi } 327 - 173 = 500", "327 \\cdot 173 = 500", "327^3 \\text{ va } 173^3 \\text{ juft sonlar}"], "a^3 + b^3 formulasi bo‘yicha (327 + 173) = 500 ko‘paytuvchi ajraladi."),
        mc("u10_n3_q2", "Bo‘linish (p. 72, Ex 4b): 731^3 - 631^3 ayirmasi qaysi songa albatta bo‘linadi?", "731^3 - 631^3", "100", ["1362", "99", "250"], "731 - 631 = 100 ko‘paytuvchi ajraladi."),
        mc("u10_n3_q3", "Bo‘linish (p. 72, Ex 4c): 38^3 + 37^3 yig‘indisi qaysi songa bo‘linadi?", "38^3 + 37^3", "75", ["1", "35", "100"], "38 + 37 = 75 ko‘paytuvchi ajraladi."),
        mc("u10_n3_q4", "Tenglamani yeching (p. 72, Ex 6a):", "(2x - 3)^2 - 2x(4 + 2x) = 11", "-0.1", ["0.1", "-0.5", "1"], "4x^2 - 12x + 9 - 8x - 4x^2 = 11 => -20x = 2 => x = -0.1."),
        mc("u10_n3_q5", "Tenglamani yeching (p. 72, Ex 6b):", "(4x - 3)(3 + 4x) - 2x(8x - 1) = 0", "4.5", ["-4.5", "3", "2.5"], "16x^2 - 9 - 16x^2 + 2x = 0 => 2x = 9 => x = 4.5."),
        mc("u10_n3_q6", "Ajrating (p. 72, Ex 7a):", "8c^3 + p^3", "(2c + p)(4c^2 - 2cp + p^2)", ["(2c + p)(4c^2 + 2cp + p^2)", "(2c - p)(4c^2 + 2cp + p^2)", "(4c + p)(2c^2 - cp + p^2)"], "(2c)^3 + p^3 = (2c + p)(4c^2 - 2cp + p^2)."),
        mc("u10_n3_q7", "Ajrating (p. 72, Ex 7e):", "(x - 3)^3 + 64", "(x + 1)(x^2 - 10x + 37)", ["(x + 1)(x^2 - 6x + 25)", "(x - 7)(x^2 - 2x + 37)", "(x + 4)(x^2 - 10x + 25)"], "(x - 3 + 4)((x-3)^2 - 4(x-3) + 16) = (x + 1)(x^2 - 10x + 37)."),
        mc("u10_n3_q8", "To‘liq ajrating (p. 72, Ex 8f):", "a^6 - b^6", "(a - b)(a + b)(a^2 - ab + b^2)(a^2 + ab + b^2)", ["(a^3 - b^3)^2", "(a - b)(a + b)(a^4 + b^4)", "(a - b)^3(a + b)^3"], "(a^3 - b^3)(a^3 + b^3) ni ikkala kub formulasi bilan ajratamiz."),
        mc("u10_n3_q9", "Ayniyatni to‘ldiring (p. 72, Ex 8d):", "x^3 + y^3 = (x + y)^3 - 3xy(\\text{?})", "x + y", ["x - y", "xy", "x^2 + y^2"], "x^3 + y^3 = (x+y)^3 - 3xy(x+y)."),
        fb("u10_n3_q10", "Kontr-misol (p. 72, Ex 5a): x^4 + 4 = (x + 2)^2 ayniyat EMASligini x = 1 da ko‘rsating:", "\\text{Chap taraf } = 5,\\; (1 + 2)^2 = ", "9", "", ["9", "5", "4", "1"], "(1 + 2)^2 = 9 \\neq 5, demak ayniyat emas!")
      ]
    },
    {
      id: "10-4",
      title: "Kublar Lug‘ati & SAT Practice I (1–14)",
      subtitle: "4-bosqich • Lug‘at & SAT",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u10_n4_q1", "Atamalarni juftlang (p. 73):", [
          { en: "cubic", uz: "kubik" },
          { en: "decomposition", uz: "ajratish" },
          { en: "factorization", uz: "ko‘paytuvchiga ajratish" },
          { en: "identity", uz: "ayniyat" }
        ], "Decomposition / factorization — ko‘phadni ko‘paytuvchilarga ajratish."),
        gl("u10_n4_q2", "Atamalarni juftlang (p. 73):", [
          { en: "remainder", uz: "qoldiq" },
          { en: "substitution", uz: "almashtirish" },
          { en: "symmetry", uz: "simmetriya" },
          { en: "transformation", uz: "o‘zgartirish" }
        ], "Substitution — o‘rniga qo‘yib almashtirish."),
        mc("u10_n4_q3", "SAT Practice (p. 73, ex 2): Teng kuchli ifodani toping:", "27x^3 + y^3", "(3x + y)(9x^2 - 3xy + y^2)", ["(3x - y)(9x^2 + 3xy + y^2)", "(3x + y)(9x^2 + 3xy + y^2)", "(x + y)(27x^2 - 3xy + y^2)"], "(3x)^3 + y^3 = (3x + y)(9x^2 - 3xy + y^2)."),
        mc("u10_n4_q4", "SAT Practice (p. 73, ex 4): Kasrlarni soddalashtiring:", "\\frac{x^3 + 1}{x^2 - 1} \\cdot \\frac{x^2 + x - 2}{x + 2}", "x^2 - x + 1", ["x^2 + x + 1", "x + 1", "x - 1"], "\\frac{(x+1)(x^2-x+1)}{(x-1)(x+1)} \\cdot \\frac{(x+2)(x-1)}{x+2} = x^2 - x + 1."),
        mc("u10_n4_q5", "SAT Practice (p. 73, ex 5): Bo‘lishni bajaring:", "\\frac{x^3 + 1}{x^3 - 1} : \\frac{x^2 - x + 1}{x^2 + x + 1}", "\\frac{x + 1}{x - 1}", ["\\frac{x - 1}{x + 1}", "x + 1", "x - 1"], "\\frac{(x+1)(x^2-x+1)}{(x-1)(x^2+x+1)} \\cdot \\frac{x^2+x+1}{x^2-x+1} = \\frac{x+1}{x-1}."),
        mc("u10_n4_q6", "SAT Practice (p. 73, ex 6): Agar x = 6 bo‘lsa, y ni toping:", "(x - 2y)(x^2 + 2xy + 4y^2) = 152", "2", ["1", "3", "4"], "x^3 - 8y^3 = 152 => 216 - 8y^3 = 152 => 8y^3 = 64 => y^3 = 8 => y = 2."),
        mc("u10_n4_q7", "SAT Practice (p. 73, ex 7): Soddalashtiring:", "\\frac{(a^3 + b^3)(a^2 - b^2)}{(a + b)^2(a^2 + b^2 - ab)}", "a - b", ["a + b", "ab", "a^2 - b^2"], "(a+b)(a^2-ab+b^2)(a-b)(a+b) / ((a+b)^2(a^2-ab+b^2)) = a - b."),
        mc("u10_n4_q8", "SAT Practice (p. 73, ex 8): Soddalashtiring:", "\\frac{a^2 - 1}{a + 1} - \\frac{a^2 - a}{a}", "0", ["\\frac{1}{a}", "\\frac{1}{a^2}", "a - 1"], "(a - 1) - (a - 1) = 0."),
        mc("u10_n4_q9", "SAT Practice (p. 74, ex 11): a > b, a^2 + b^2 = 8, ab = 2. a^3 - b^3 ni toping:", "a^3 - b^3 = ?", "20", ["12", "16", "24"], "(a-b)^2 = 8 - 4 = 4 => a-b = 2 => 2(8 + 2) = 20."),
        mc("u10_n4_q10", "SAT Practice (p. 74, ex 14): Agar x + 2/x = 3 bo‘lsa, x^3 + 8/x^3 ni toping:", "x + \\frac{2}{x} = 3 \\implies x^3 + \\frac{8}{x^3} = ?", "9", ["7", "8", "10"], "(x + 2/x)^3 = x^3 + 8/x^3 + 3(2)(x + 2/x) => 27 = ? + 18 => 9.")
      ]
    },
    {
      id: "10-5",
      title: "SAT Practice II (p. 77–78, ex 1–18)",
      subtitle: "5-bosqich • SAT",
      kind: "sprint",
      sessionSize: 7,
      xp: 25,
      questions: [
        mc("u10_n5_q1", "SAT Practice (p. 77, ex 4): Ajrating:", "27y^3 + 64", "(3y + 4)(9y^2 - 12y + 16)", ["(3y + 4)(9y^2 + 12y + 16)", "(3y - 4)(9y^2 - 12y + 16)", "(3y - 4)(9y^2 + 12y + 16)"], "(3y)^3 + 4^3 = (3y + 4)(9y^2 - 12y + 16)."),
        mc("u10_n5_q2", "SAT Practice (p. 77, ex 5): Ajrating:", "64a^3 - b^3", "(4a - b)(16a^2 + 4ab + b^2)", ["(4a - b)(16a^2 - 4ab + b^2)", "(4a + b)(16a^2 + 4ab + b^2)", "(4a + b)(16a^2 - 4ab + b^2)"], "(4a)^3 - b^3 = (4a - b)(16a^2 + 4ab + b^2)."),
        mc("u10_n5_q3", "SAT Practice (p. 77, ex 6): a^3 - b^3 = 91 va a - b = 7. a^2 + ab + b^2 ni toping:", "a^2 + ab + b^2 = ?", "13", ["7", "9", "91"], "91 / 7 = 13."),
        mc("u10_n5_q4", "SAT Practice (p. 78, ex 7): Ajrating:", "125x^3 + 8y^3", "(5x + 2y)(25x^2 - 10xy + 4y^2)", ["(5x + 2y)(25x^2 + 10xy + 4y^2)", "(5x - 2y)(25x^2 - 10xy + 4y^2)", "(5x - 2y)(25x^2 + 10xy + 4y^2)"], "(5x)^3 + (2y)^3."),
        mc("u10_n5_q5", "SAT Practice (p. 78, ex 12): x^3 - 27 = (x - 3)P(x) bo‘lsa, P(2) ni toping:", "P(2) = ?", "19", ["1", "7", "13"], "P(x) = x^2 + 3x + 9 => P(2) = 4 + 6 + 9 = 19."),
        mc("u10_n5_q6", "SAT Practice (p. 78, ex 13): Kasrni soddalashtiring:", "\\frac{8x^3 - 1}{2x - 1}", "4x^2 + 2x + 1", ["4x^2 - 2x + 1", "8x^2 - 4x + 1", "8x^2 + 4x + 1"], "\\frac{(2x - 1)(4x^2 + 2x + 1)}{2x - 1} = 4x^2 + 2x + 1."),
        mc("u10_n5_q7", "SAT Practice (p. 78, ex 14): a + b = 5 va a^3 + b^3 = 35. ab ni toping:", "ab = ?", "6", ["2", "5", "7"], "a^2 - ab + b^2 = 35/5 = 7 => (a+b)^2 - 3ab = 7 => 25 - 3ab = 7 => ab = 6."),
        mc("u10_n5_q8", "SAT Practice (p. 78, ex 15): Soddalashtiring:", "\\frac{x^3 + 8}{x + 2} + x", "x^2 - x + 4", ["x^2 + 4", "x^2 + 4x + 4", "x^2 + 8"], "(x^2 - 2x + 4) + x = x^2 - x + 4."),
        mc("u10_n5_q9", "SAT Practice (p. 78, ex 16): 64y^3 + 1 = (4y + 1)(Ay^2 + By + C). A + B + C ni toping:", "A + B + C = ?", "13", ["17", "21", "25"], "16y^2 - 4y + 1 => A=16, B=-4, C=1 => 16 - 4 + 1 = 13."),
        mc("u10_n5_q10", "SAT Practice (p. 78, ex 17): m - n = 2 va m^3 - n^3 = 26. mn ni toping:", "mn = ?", "3", ["1", "5", "7"], "m^2 + mn + n^2 = 13 => (m-n)^2 + 3mn = 13 => 4 + 3mn = 13 => mn = 3.")
      ]
    },
    {
      id: "10-6",
      title: "SAT Practice III (p. 78–79) & Unit 10 Sinov",
      subtitle: "6-bosqich • Katta Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u10_n6_q1", "SAT Practice (p. 78, ex 18): Soddalashtiring:", "\\frac{27a^3 + b^3}{3a + b}", "9a^2 - 3ab + b^2", ["9a^2 + 3ab + b^2", "9a^2 + b^2", "9a^2 - 6ab + b^2"], "27a^3 + b^3 = (3a + b)(9a^2 - 3ab + b^2)."),
        mc("u10_n6_q2", "SAT Practice (p. 78, ex 19): To‘liq ajrating:", "x^4 + 8x", "x(x + 2)(x^2 - 2x + 4)", ["x(x^3 + 8)", "(x + 2)(x^3 + 4)", "(x^2 + 2)(x^2 - 2x + 4)"], "x(x^3 + 8) = x(x + 2)(x^2 - 2x + 4)."),
        mc("u10_n6_q3", "SAT Practice (p. 78, ex 21): Ajrating:", "125x^6 - y^6", "(5x^2 - y^2)(25x^4 + 5x^2y^2 + y^4)", ["(5x^2 - y^2)(25x^4 - 5x^2y^2 + y^4)", "(5x^2 - y^2)(25x^4 + 25x^2y^2 + y^4)", "(5x^2 + y^2)(25x^4 - 5x^2y^2 + y^4)"], "(5x^2)^3 - (y^2)^3."),
        mc("u10_n6_q4", "SAT Practice (p. 79, ex 22): Agar k = (a^3 + 27)/(a + 3) bo‘lsa, k - 6a ni toping:", "k - 6a = ?", "a^2 - 9a + 9", ["a^2 - 3a + 9", "a^2 - 3a + 3", "a^2 + 3a + 9"], "k = a^2 - 3a + 9 => k - 6a = a^2 - 9a + 9."),
        mc("u10_n6_q5", "SAT Practice (p. 79, ex 23): u + v = 4 va u^2 - uv + v^2 = 7. u^3 + v^3 ni toping:", "u^3 + v^3 = ?", "28", ["16", "20", "36"], "u^3 + v^3 = (u+v)(u^2 - uv + v^2) = 4 · 7 = 28."),
        mc("u10_n6_q6", "SAT Practice (p. 79, ex 24): Kasrni qisqartiring:", "\\frac{a^6 - b^6}{a^3 - b^3}", "a^3 + b^3", ["a^3 - b^3", "a^2 + ab + b^2", "a^2 - ab + b^2"], "\\frac{(a^3 - b^3)(a^3 + b^3)}{a^3 - b^3} = a^3 + b^3."),
        mc("u10_n6_q7", "SAT Practice (p. 79, ex 26): a + b = 8 va ab = 7. a^3 + b^3 ni toping:", "a^3 + b^3 = ?", "344", ["400", "456", "512"], "(a + b)^3 - 3ab(a + b) = 512 - 3(7)(8) = 512 - 168 = 344."),
        mc("u10_n6_q8", "SAT Practice (p. 79, ex 27): Ajrating:", "64x^6 - 729y^6", "(4x^2 - 9y^2)(16x^4 + 36x^2y^2 + 81y^4)", ["(4x^2 - 9y^2)(16x^4 - 36x^2y^2 + 81y^4)", "(8x^3 - 27y^3)^2", "(4x^2 + 9y^2)(16x^4 - 36x^2y^2 + 81y^4)"], "(4x^2)^3 - (9y^2)^3 = (4x^2 - 9y^2)(16x^4 + 36x^2y^2 + 81y^4)."),
        mc("u10_n6_q9", "SAT Practice (p. 79, ex 28): k = (m^3 + 125)/(m + 5) bo‘lsa, k^2 - 50m ni toping:", "k^2 - 50m = ?", "m^4 - 10m^3 + 75m^2 - 300m + 625", ["m^4 - 10m^3 + 75m^2 - 250m + 625", "m^4 + 10m^3 + 75m^2 + 250m + 625", "m^2 - 10m + 25"], "k = m^2 - 5m + 25 => k^2 = m^4 - 10m^3 + 75m^2 - 250m + 625; ayiramiz 50m => -300m."),
        mc("u10_n6_q10", "SAT Practice (p. 79, ex 30): Soddalashtiring:", "\\frac{x^{12} - y^{12}}{x^4 - y^4}", "x^8 + x^4y^4 + y^8", ["x^8 - x^4y^4 + y^8", "x^6 + y^6", "x^4 - y^4"], "(x^4)^3 - (y^4)^3 ni (x^4 - y^4) ga bo‘lsak x^8 + x^4y^4 + y^8 chiqadi.")
      ]
    }
  ]
};
