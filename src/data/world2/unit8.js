import { mc, fb, gl } from '../questionHelpers.js';

export const unit8Data = {
  id: 8,
  worldId: 2,
  title: "Unit 8: Cube of Sum & Difference (a ± b)³",
  titleUz: "Ikkihadning Kubi: (a ± b)³ va Yuqori Darajalar",
  desc: "Yig‘indi va ayirmaning kubi formulalari, kubik ko‘phadlarni yig‘ish, noma’lum hadlarni tiklash va SAT testlari (Kitob 59–62 betlar)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#a855f7] to-[#7e22ce]",
  lessons: [
    {
      id: "8-1",
      title: "Yig‘indi kubi: (a + b)³ asoslari",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u8_n1_q1", "Yig‘indining kubi formulasini to‘ldiring (p. 59):", "(a + b)^3 = a^3 + ", "3a^2b", " + 3ab^2 + b^3", ["3a^2b", "2a^2b", "3ab", "a^2b"], "(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3."),
        mc("u8_n1_q2", "Ko‘phad shaklida yozing (p. 59, Ex 1a):", "(x + y)^3", "x^3 + 3x^2y + 3xy^2 + y^3", ["x^3 + y^3", "x^3 + 3xy + y^3", "x^3 + x^2y + xy^2 + y^3"], "(x + y)^3 = x^3 + 3x^2y + 3xy^2 + y^3."),
        mc("u8_n1_q3", "Ko‘phad shaklida yozing (p. 59, Ex 1b):", "(a + 1)^3", "a^3 + 3a^2 + 3a + 1", ["a^3 + 1", "a^3 + 3a + 1", "a^3 + 2a^2 + 2a + 1"], "a^3 + 3·a^2·1 + 3·a·1^2 + 1^3 = a^3 + 3a^2 + 3a + 1."),
        mc("u8_n1_q4", "Yig‘indi kubini yoying (p. 59, Ex 1c):", "(x^2 + 5)^3", "x^6 + 15x^4 + 75x^2 + 125", ["x^6 + 15x^4 + 25x^2 + 125", "x^6 + 5x^4 + 25x^2 + 125", "x^5 + 15x^3 + 75x + 125"], "(x^2)^3 + 3(x^2)^2(5) + 3(x^2)(25) + 125 = x^6 + 15x^4 + 75x^2 + 125."),
        mc("u8_n1_q5", "Ko‘phadga aylantiring (p. 59, Ex 1d):", "(x^2 + y^2)^3", "x^6 + 3x^4y^2 + 3x^2y^4 + y^6", ["x^6 + y^6", "x^6 + 3x^2y^2 + y^6", "x^5 + 3x^4y^2 + 3x^2y^4 + y^5"], "(x^2)^3 + 3(x^2)^2(y^2) + 3(x^2)(y^2)^2 + (y^2)^3."),
        mc("u8_n1_q6", "Kubga oshiring (p. 59, Ex 1h):", "(4x^3 + 5y^2)^3", "64x^9 + 240x^6y^2 + 300x^3y^4 + 125y^6", ["64x^9 + 120x^6y^2 + 150x^3y^4 + 125y^6", "12x^9 + 240x^6y^2 + 300x^3y^4 + 15y^6", "64x^6 + 240x^5y^2 + 300x^3y^4 + 125y^5"], "(4x^3)^3 = 64x^9, 3·16x^6·5y^2 = 240x^6y^2, 3·4x^3·25y^4 = 300x^3y^4, (5y^2)^3 = 125y^6."),
        mc("u8_n1_q7", "O‘nlik kasrli kubni yoying (p. 59, Ex 1k):", "(0.2a + 0.5b)^3", "0.008a^3 + 0.06a^2b + 0.15ab^2 + 0.125b^3", ["0.08a^3 + 0.06a^2b + 0.15ab^2 + 0.25b^3", "0.008a^3 + 0.03a^2b + 0.15ab^2 + 0.125b^3", "0.008a^3 + 0.125b^3"], "0.2^3 = 0.008; 3(0.04)(0.5) = 0.06; 3(0.2)(0.25) = 0.15; 0.5^3 = 0.125."),
        mc("u8_n1_q8", "Darajali ifoda kubi (p. 59, Ex 1o):", "(a^m + 2)^3", "a^{3m} + 6a^{2m} + 12a^m + 8", ["a^{m+3} + 6a^{2m} + 12a^m + 8", "a^{3m} + 6a^m + 12a^{2m} + 8", "a^{3m} + 8"], "(a^m)^3 = a^{3m}, 3·a^{2m}·2 = 6a^{2m}, 3·a^m·4 = 12a^m, 2^3 = 8."),
        mc("u8_n1_q9", "Darajali ifoda kubi (p. 59, Ex 1r):", "(x^n + 2)^3", "x^{3n} + 6x^{2n} + 12x^n + 8", ["x^{3n} + 8", "x^{n+3} + 6x^{n+2} + 12x^n + 8", "x^{3n} + 3x^{2n} + 6x^n + 8"], "x^{3n} + 3·2·x^{2n} + 3·4·x^n + 8 = x^{3n} + 6x^{2n} + 12x^n + 8."),
        fb("u8_n1_q10", "Misoldagi ikkinchi hadni toping (p. 59):", "(2x + 3)^3 = 8x^3 + ", "36x^2", " + 54x + 27", ["36x^2", "18x^2", "12x^2", "24x^2"], "3·(2x)^2·3 = 3·4x^2·3 = 36x^2.")
      ]
    },
    {
      id: "8-2",
      title: "Ayirma kubi: (a - b)³ & Kasrlar",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u8_n2_q1", "Ayirmaning kubida ishoralar tartibini to‘ldiring (p. 59):", "(a - b)^3 = a^3 - 3a^2b + 3ab^2 ", "-", " b^3", ["-", "+", "\\times", "\\div"], "(a - b)^3 da ishoralar +, -, +, - ketma-ketligida keladi."),
        mc("u8_n2_q2", "Standart shaklda yozing (p. 59, Ex 2a):", "(2z - 3)^3", "8z^3 - 36z^2 + 54z - 27", ["8z^3 - 36z^2 - 54z - 27", "8z^3 - 12z^2 + 18z - 27", "8z^3 - 27"], "8z^3 - 3(4z^2)(3) + 3(2z)(9) - 27 = 8z^3 - 36z^2 + 54z - 27."),
        mc("u8_n2_q3", "Standart shaklda yozing (p. 59, Ex 2g):", "(2m^2 - 3n^2)^3", "8m^6 - 36m^4n^2 + 54m^2n^4 - 27n^6", ["8m^6 - 18m^4n^2 + 27m^2n^4 - 27n^6", "8m^5 - 36m^4n^2 + 54m^2n^4 - 27n^5", "8m^6 - 27n^6"], "8m^6 - 3(4m^4)(3n^2) + 3(2m^2)(9n^4) - 27n^6."),
        mc("u8_n2_q4", "Kasrli ikkihad kubi (p. 59, Ex 2c):", "\\left(\\frac{2}{3}a - \\frac{1}{3}b\\right)^3", "\\frac{8}{27}a^3 - \\frac{4}{9}a^2b + \\frac{2}{9}ab^2 - \\frac{1}{27}b^3", ["\\frac{8}{27}a^3 - \\frac{4}{27}a^2b + \\frac{2}{27}ab^2 - \\frac{1}{27}b^3", "\\frac{4}{9}a^3 - \\frac{4}{9}a^2b + \\frac{2}{9}ab^2 - \\frac{1}{9}b^3", "\\frac{8}{27}a^3 - \\frac{1}{27}b^3"], "3·(4/9)·(1/3) = 4/9; 3·(2/3)·(1/9) = 2/9."),
        mc("u8_n2_q5", "Kubni yoying (p. 60, Ex 2l):", "(x^2 - y^2)^3", "x^6 - 3x^4y^2 + 3x^2y^4 - y^6", ["x^6 + 3x^4y^2 + 3x^2y^4 - y^6", "x^6 - 3x^2y^2 + 3x^2y^2 - y^6", "x^6 - y^6"], "Ishoralar almashadi: +, -, +, -."),
        mc("u8_n2_q6", "O‘nlik kasrli kub (p. 60, Ex 2m):", "(0.2m - 0.1n)^3", "0.008m^3 - 0.012m^2n + 0.006mn^2 - 0.001n^3", ["0.008m^3 - 0.012m^2n + 0.006mn^2 + 0.001n^3", "0.08m^3 - 0.12m^2n + 0.06mn^2 - 0.01n^3", "0.008m^3 - 0.001n^3"], "3(0.04)(0.1)=0.012, 3(0.2)(0.01)=0.006, 0.1^3=0.001."),
        mc("u8_n2_q7", "Standart shaklda yozing (p. 60, Ex 2n):", "(3a^2 - 6a)^3", "27a^6 - 162a^5 + 324a^4 - 216a^3", ["27a^6 - 54a^5 + 108a^4 - 216a^3", "27a^6 - 162a^4 + 324a^3 - 216a^3", "27a^6 - 216a^3"], "27a^6 - 3(9a^4)(6a) + 3(3a^2)(36a^2) - 216a^3 = 27a^6 - 162a^5 + 324a^4 - 216a^3."),
        mc("u8_n2_q8", "Standart shaklda yozing (p. 60, Ex 2p):", "(0.3x^3 - 0.2y)^3", "0.027x^9 - 0.054x^6y + 0.036x^3y^2 - 0.008y^3", ["0.027x^9 - 0.018x^6y + 0.012x^3y^2 - 0.008y^3", "0.27x^9 - 0.054x^6y + 0.036x^3y^2 - 0.08y^3", "0.027x^6 - 0.054x^5y + 0.036x^3y^2 - 0.008y^2"], "0.3^3=0.027; 3(0.09)(0.2)=0.054; 3(0.3)(0.04)=0.036; 0.2^3=0.008."),
        mc("u8_n2_q9", "Kubga oshiring (p. 60, Ex 2i):", "\\left(\\frac{2}{3}x - 3y\\right)^3", "\\frac{8}{27}x^3 - 4x^2y + 18xy^2 - 27y^3", ["\\frac{8}{27}x^3 - 2x^2y + 6xy^2 - 27y^3", "\\frac{8}{27}x^3 - 4x^2y - 18xy^2 - 27y^3", "\\frac{8}{9}x^3 - 4x^2y + 18xy^2 - 27y^3"], "3·(4/9)·3 = 4; 3·(2/3)·9 = 18."),
        fb("u8_n2_q10", "Uchinchi hadning koeffitsiyentini yozing (p. 59):", "(2x - 3)^3 = 8x^3 - 36x^2 + ", "54x", " - 27", ["54x", "-54x", "18x", "27x"], "3·(2x)·(-3)^2 = +54x.")
      ]
    },
    {
      id: "8-3",
      title: "Ko‘phadni (a ± b)³ ga yig‘ish & Hajm",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u8_n3_q1", "Ko‘phad kubi ko‘rinishida yozing (p. 60, Ex 3a):", "m^3 + n^3 + 3m^2n + 3mn^2", "(m + n)^3", ["(m - n)^3", "(m + n)^2(m - n)", "m^3 + n^3"], "Hadlar tartibi o‘zgargan: m^3 + 3m^2n + 3mn^2 + n^3 = (m + n)^3."),
        mc("u8_n3_q2", "Ikkihad kubi shakliga keltiring (p. 60, Ex 3b):", "x^3 + 6x^2y^4 + 12xy^8 + 8y^{12}", "(x + 2y^4)^3", ["(x + 2y^3)^3", "(x + 4y^4)^3", "(x - 2y^4)^3"], "8y^{12} = (2y^4)^3 va 3·x^2·(2y^4) = 6x^2y^4."),
        mc("u8_n3_q3", "Kubga yig‘ing (p. 60, Ex 3c):", "1000 + 300a + 30a^2 + a^3", "(10 + a)^3", ["(100 + a)^3", "(10 - a)^3", "(10 + 3a)^3"], "10^3 + 3·10^2·a + 3·10·a^2 + a^3 = (10 + a)^3."),
        mc("u8_n3_q4", "Kubga yig‘ing (p. 60, Ex 3d):", "x^6 + 15x^4 + 75x^2 + 125", "(x^2 + 5)^3", ["(x^2 + 25)^3", "(x + 5)^3", "(x^3 + 5)^3"], "(x^2)^3 + 3(x^2)^2(5) + 3(x^2)(25) + 5^3 = (x^2 + 5)^3."),
        mc("u8_n3_q5", "Kubga yig‘ing (p. 60, Ex 3f):", "-b^3 - 12b^2 - 48b - 64", "-(b + 4)^3", ["(b - 4)^3", "-(b - 4)^3", "(4 - b)^3"], "-1 ni chiqarsak: -(b^3 + 12b^2 + 48b + 64) = -(b + 4)^3."),
        mc("u8_n3_q6", "Ayirma kubiga yig‘ing (p. 60, Ex 4a):", "p^3 - 3p^2q + 3pq^2 - q^3", "(p - q)^3", ["(p + q)^3", "(q - p)^3", "(p - 3q)^3"], "Klassik ayirma kubi: (p - q)^3."),
        mc("u8_n3_q7", "Ayirma kubiga yig‘ing (p. 60, Ex 4c):", "x^3 - 6x^2y^4 + 12xy^8 - 8y^{12}", "(x - 2y^4)^3", ["(x + 2y^4)^3", "(x - 4y^4)^3", "(x - 2y^3)^3"], "x^3 - 3(x^2)(2y^4) + 3x(2y^4)^2 - (2y^4)^3 = (x - 2y^4)^3."),
        mc("u8_n3_q8", "Kubga yig‘ing (p. 60, Ex 4d):", "8a^3 - 36a^2b + 54ab^2 - 27b^3", "(2a - 3b)^3", ["(2a + 3b)^3", "(4a - 3b)^3", "(2a - 9b)^3"], "(2a)^3 - 3(4a^2)(3b) + 3(2a)(9b^2) - (3b)^3 = (2a - 3b)^3."),
        mc("u8_n3_q9", "Kubga yig‘ing (p. 60, Ex 4f):", "125x^3 - 300x^2y + 240xy^2 - 64y^3", "(5x - 4y)^3", ["(5x + 4y)^3", "(25x - 16y)^3", "(5x - 8y)^3"], "125x^3 = (5x)^3, 64y^3 = (4y)^3 => (5x - 4y)^3."),
        mc("u8_n3_q10", "Geometrik masala (p. 60, Ex 5): Qirrasi (a + b) bo‘lgan katta kubdan qirrasi b bo‘lgan kichik kub kesib olindi. Qolgan hajmni toping:", "(a + b)^3 - b^3", "a^3 + 3a^2b + 3ab^2", ["a^3", "a^3 - b^3", "a^3 + 3a^2b + 3ab^2 + 2b^3"], "(a^3 + 3a^2b + 3ab^2 + b^3) - b^3 = a^3 + 3a^2b + 3ab^2.")
      ]
    },
    {
      id: "8-4",
      title: "Noma’lum (?) hadlar & Kub shaklida yozish",
      subtitle: "4-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        fb("u8_n4_q1", "'?' o‘rniga mos hadni qo‘ying (p. 60, Ex 6a):", "(3c - ", "2y", ")^3 = 27c^3 - 54c^2y + 36cy^2 - 8y^3", ["2y", "4y", "8y", "3y"], "8y^3 = (2y)^3 bo‘lgani uchun ikkinchi had 2y."),
        fb("u8_n4_q2", "Ayniyat to‘g‘ri bo‘lishi uchun bo‘sh hadni toping (p. 60, Ex 6c):", "(", "10x", " - 3b)^3 = 1000x^3 - 900x^2b + 270xb^2 - 27b^3", ["10x", "100x", "5x", "20x"], "1000x^3 = (10x)^3."),
        fb("u8_n4_q3", "'?' o‘rnini to‘ldiring (p. 60, Ex 7a):", "(", "z^2", " + 2x)^3 = z^6 + 6z^4x + 12z^2x^2 + 8x^3", ["z^2", "z^3", "z", "2z^2"], "(z^2)^3 = z^6."),
        fb("u8_n4_q4", "Bo‘sh hadni toping (p. 60, Ex 7b):", "(4x^5 + ", "5x^2", ")^3 = \\dots + 125x^6", ["5x^2", "25x^2", "5x^3", "5x"], "(5x^2)^3 = 125x^6."),
        fb("u8_n4_q5", "Bo‘sh hadni toping (p. 60, Ex 7):", "(", "2a^2", " + 4a)^3 = 8a^6 + 48a^5 + 96a^4 + 64a^3", ["2a^2", "4a^2", "a^2", "3a^2"], "(2a^2)^3 = 8a^6 va 3·(2a^2)^2·(4a) = 48a^5."),
        fb("u8_n4_q6", "'?' o‘rnini to‘ldiring (p. 60, Ex 7f):", "(", "4b", " + 5c)^3 = 64b^3 + 240b^2c + 300bc^2 + 125c^3", ["4b", "8b", "16b", "2b"], "64b^3 = (4b)^3."),
        mc("u8_n4_q7", "Yagona kub shaklida yozing (p. 61, Ex 8b):", "8c^3(a + b)^3", "(2ac + 2bc)^3", ["(8ac + 8bc)^3", "(2c + a + b)^3", "(4c(a + b))^3"], "(2c)^3(a + b)^3 = (2c(a + b))^3 = (2ac + 2bc)^3."),
        mc("u8_n4_q8", "Yagona kub shaklida yozing (p. 61, Ex 8h):", "216a^6b^6(a^2 + b^3)^3", "(6a^4b^2 + 6a^2b^5)^3", ["(36a^2b^2(a^2 + b^3))^3", "(6a^3b^3(a^2 + b^3))^3", "(6a^4b^3 + 6a^2b^5)^3"], "216a^6b^6 = (6a^2b^2)^3 => 6a^2b^2(a^2 + b^3) = 6a^4b^2 + 6a^2b^5."),
        mc("u8_n4_q9", "Ko‘paytmani kub shaklida yozing (p. 61, Ex 8k):", "(a + x)^3(a - x)^3", "(a^2 - x^2)^3", ["(a^2 + x^2)^3", "(a - x)^6", "(a^3 - x^3)^2"], "((a + x)(a - x))^3 = (a^2 - x^2)^3."),
        mc("u8_n4_q10", "Ko‘paytmani kub shaklida yozing (p. 61, Ex 8l):", "(2a + 1)^3(2a - 1)^3", "(4a^2 - 1)^3", ["(4a^2 + 1)^3", "(2a^2 - 1)^3", "(4a - 1)^3"], "((2a + 1)(2a - 1))^3 = (4a^2 - 1)^3.")
      ]
    },
    {
      id: "8-5",
      title: "Kubik Lug‘at & SAT Practice I (1–14)",
      subtitle: "5-bosqich • Lug‘at & SAT",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u8_n5_q1", "Kubik ifodalar lug‘atini juftlang (p. 61):", [
          { en: "binomial cube", uz: "ikkihad kubi" },
          { en: "cube expansion", uz: "kubni yoyish" },
          { en: "cube of sum", uz: "yig‘indining kubi" },
          { en: "cube of difference", uz: "ayirmaning kubi" }
        ], "Binomial cube — ikkihad kubi, cube expansion — kubni yoyish."),
        gl("u8_n5_q2", "Atamalarni juftlang (p. 61):", [
          { en: "sign pattern", uz: "ishoralar ketma-ketligi" },
          { en: "alternating signs", uz: "almashib keluvchi ishoralar" },
          { en: "cubic identity", uz: "kubik ayniyat" },
          { en: "middle terms", uz: "o‘rta hadlar" }
        ], "Alternating signs — (a-b)^3 dagi +, -, +, - almashinuvi."),
        mc("u8_n5_q3", "SAT Practice (p. 61, ex 4): Ifodani soddalashtiring:", "\\frac{x^3 + 3x^2 + 3x + 1}{x^2 + 2x + 1}", "x + 1", ["x", "x + 2", "x^2 + 1"], "\\frac{(x + 1)^3}{(x + 1)^2} = x + 1."),
        mc("u8_n5_q4", "SAT Practice (p. 61, ex 5): Kasrni qisqartiring:", "\\frac{x^3 - 9x^2y + 27xy^2 - 27y^3}{(x - 3y)^2}", "x - 3y", ["x + 3y", "x - 9y", "3x - y"], "\\frac{(x - 3y)^3}{(x - 3y)^2} = x - 3y."),
        mc("u8_n5_q5", "SAT Practice (p. 61, ex 6): Kasrni soddalashtiring:", "\\frac{x^3 + 9x^2 + 27x + 27}{x^2 + 6x + 9}", "x + 3", ["x + 1", "x + 2", "x + 4"], "\\frac{(x + 3)^3}{(x + 3)^2} = x + 3."),
        mc("u8_n5_q6", "SAT Practice (p. 61, ex 8): Agar b = 1 bo‘lsa, a ning qiymatini toping:", "8a^3 + 12a^2b + 6ab^2 + b^3 = 64", "\\frac{3}{2}", ["1", "2", "3"], "(2a + b)^3 = 64 => 2a + 1 = 4 => a = 3/2."),
        mc("u8_n5_q7", "SAT Practice (p. 62, ex 9): Sistema berilgan, a + b ni toping:", "\\begin{cases} a^3 + 3ab^2 = 8 \\\\ b^3 + 3a^2b = 19 \\end{cases}", "3", ["1", "2", "4"], "Tenglamalarni qo‘shsak: (a + b)^3 = 8 + 19 = 27 => a + b = 3."),
        mc("u8_n5_q8", "SAT Practice (p. 62, ex 10): Agar x > y bo‘lsa, x - y ni toping:", "x^4 - 4x^3y + 6x^2y^2 - 4xy^3 + y^4 = 16", "2", ["1", "3", "4"], "(x - y)^4 = 16 va x > y => x - y = 2."),
        mc("u8_n5_q9", "SAT Practice (p. 62, ex 11): x ning qiymatini toping:", "x^5 - 5x^4 + 10x^3 - 10x^2 + 5x - 1 = 32", "3", ["2", "4", "5"], "(x - 1)^5 = 32 = 2^5 => x - 1 = 2 => x = 3."),
        mc("u8_n5_q10", "SAT Practice (p. 62, ex 12): (x + 2)^3 qiymatini toping:", "3x + 1 = -8 \\implies (x + 2)^3 = ?", "-1", ["1", "8", "125"], "3x = -9 => x = -3 => (-3 + 2)^3 = (-1)^3 = -1.")
      ]
    },
    {
      id: "8-6",
      title: "SAT Practice II (15–26) & Unit 8 Sinov",
      subtitle: "6-bosqich • Katta Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u8_n6_q1", "SAT Practice (p. 62, ex 14): a - b ni toping:", "a^3 - 3a^2b + 3ab^2 - b^3 = 27", "3", ["1", "2", "4"], "(a - b)^3 = 27 => a - b = 3."),
        mc("u8_n6_q2", "SAT Practice (p. 62, ex 15): x ni toping:", "x^3 - 9x^2 + 27x - 27 = 64", "7", ["3", "5", "6"], "(x - 3)^3 = 64 => x - 3 = 4 => x = 7."),
        mc("u8_n6_q3", "SAT Practice (p. 62, ex 16): x ni toping:", "27x^3 + 27x^2 + 9x + 1 = 64", "1", ["2", "3", "4"], "(3x + 1)^3 = 64 => 3x + 1 = 4 => x = 1."),
        mc("u8_n6_q4", "SAT Practice (p. 62, ex 17): Kasr qiymatini toping:", "\\frac{x^3 + 6x^2 + 12x + 8}{x^2 + 4x + 4}", "x + 2", ["x + 1", "x + 3", "x + 4"], "\\frac{(x + 2)^3}{(x + 2)^2} = x + 2."),
        mc("u8_n6_q5", "SAT Practice (p. 62, ex 18): Kasrni soddalashtiring:", "\\frac{x^3 - 6x^2y + 12xy^2 - 8y^3}{(x - 2y)^2}", "x - 2y", ["x + 2y", "x - 4y", "2x - y"], "\\frac{(x - 2y)^3}{(x - 2y)^2} = x - 2y."),
        mc("u8_n6_q6", "SAT Practice (p. 62, ex 19): Soddalashtiring:", "\\frac{x^3 + 12x^2 + 48x + 64}{x^2 + 8x + 16}", "x + 4", ["x + 2", "x + 3", "x + 5"], "\\frac{(x + 4)^3}{(x + 4)^2} = x + 4."),
        mc("u8_n6_q7", "SAT Practice (p. 62, ex 22): Sistemadan a + b ni toping:", "\\begin{cases} a^3 + 3ab^2 = 27 \\\\ b^3 + 3a^2b = 37 \\end{cases}", "4", ["2", "3", "5"], "(a + b)^3 = 27 + 37 = 64 => a + b = 4."),
        mc("u8_n6_q8", "SAT Practice (p. 62, ex 23): x > y bo‘lsa, x - y ni toping:", "x^4 - 4x^3y + 6x^2y^2 - 4xy^3 + y^4 = 81", "3", ["2", "4", "5"], "(x - y)^4 = 81 => x - y = 3."),
        mc("u8_n6_q9", "SAT Practice (p. 62, ex 24): x ni toping:", "x^5 - 5x^4 + 10x^3 - 10x^2 + 5x - 1 = 243", "4", ["2", "3", "5"], "(x - 1)^5 = 243 = 3^5 => x - 1 = 3 => x = 4."),
        mc("u8_n6_q10", "SAT Practice (p. 62, ex 26): Kubning qiymatini toping:", "a + b = -3 \\implies (a + b)^3 = ?", "-27", ["9", "-9", "27"], "(-3)^3 = -27.")
      ]
    }
  ]
};
