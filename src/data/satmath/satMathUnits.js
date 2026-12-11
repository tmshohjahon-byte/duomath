import { mc } from '../questionHelpers.js';

// Sattashkent MathBook (College Board real exam questions 2023–2025) —
// mavzular bo‘yicha, kitobdagi tartibda. Aralashtirilmaydi.
export const satMathUnits = [
  {
    id: 201,
    unitLabel: 'Algebra',
    title: 'Algebra',
    titleUz: 'Algebra',
    desc: 'SAT MathBook • Expressions (9–13-betlar)',
    color: 'green',
    bannerBg: 'bg-gradient-to-r from-[#58cc02] to-[#23ac00]',
    lessons: [
      {
        id: 'sm-alg-1',
        title: 'Algebra formulas',
        subtitle: '1-bosqich • Nazariya',
        kind: 'theory',
        xp: 10,
        alwaysUnlocked: true,
        sections: [
          {
            heading: 'Integer, domain, range',
            bullets: [
              'Integer — butun son, kasr emas.',
              'Domain (x) — x ning mumkin bo‘lgan qiymatlari.',
              'Range (y) — y ning mumkin bo‘lgan qiymatlari.',
              'x-intercept — y = 0 bo‘lgan nuqta.',
              'y-intercept — x = 0 bo‘lgan nuqta.'
            ]
          },
          {
            heading: 'Line: slope-intercept form',
            bullets: [
              'y = mx + b',
              'm — slope (og‘ish): m = (y2 − y1) / (x2 − x1) = rise / run',
              'b — y-intercept (x = 0 dagi qiymat)',
              'Ikki chiziq bir xil m ga ega bo‘lsa — parallel (yechim yo‘q, agar b har xil bo‘lsa).',
              'm va b ikkalasi bir xil bo‘lsa — cheksiz yechim.'
            ]
          },
          {
            heading: 'Standard form: a1x + b1y = c1, a2x + b2y = c2',
            bullets: [
              'Bitta yechim: a1/a2 ≠ b1/b2',
              'Yechim yo‘q: a1/a2 = b1/b2 ≠ c1/c2',
              'Cheksiz yechim: a1/a2 = b1/b2 = c1/c2'
            ]
          },
          {
            heading: 'Bu bo‘limda nimalar bor?',
            text: 'Quyidagi testlar kitobning «Expressions» mavzusidan. Savollar kitobdagi tartibda beriladi va mavzu aralashtirilmaydi. Har bir savol ostida javob va qisqa izoh bor.'
          }
        ]
      },
      {
        id: 'sm-alg-2',
        title: 'Expressions I (1–12)',
        subtitle: '2-bosqich • Test • 12 savol',
        kind: 'lesson',
        fixedOrder: true,
        sessionSize: 12,
        xp: 30,
        forgiving: true,
        questions: [
          mc('sm_exp_1', 'Which expression is equivalent to 7x(x + 4)?', '7x(x + 4)',
            '7x^2 + 28x', ['7x^2 + 4', '8x^2 + 4', '8x^2 + 11x'],
            '7x · x = 7x², 7x · 4 = 28x.'),
          mc('sm_exp_2', 'For an object with a mass of 65 kilograms, the equation relates kinetic energy K (joules) to speed v (m/s). Which equation expresses v in terms of K?', '65 = \\frac{2K}{v^2}',
            'v = \\sqrt{\\frac{2K}{65}}', ['v = \\frac{2K}{65^2}', 'v = \\frac{65^2}{2K}', 'v = \\sqrt{\\frac{65}{2K}}'],
            'v² = 2K/65, shuning uchun v = √(2K/65).'),
          mc('sm_exp_3', 'The percent increase in mass of a red kangaroo from 110 to 210 days old was 773%. If its mass was k grams at 110 days, which expression gives its mass at 210 days?', null,
            '8.73k', ['0.07k', '1.07k', '7.73k'],
            '773% o‘sish: k + 7.73k = 8.73k.'),
          mc('sm_exp_4', 'The percent increase in mass of a red kangaroo from 90 to 160 days old was 438%. If its mass was k grams at 90 days, which expression gives its mass at 160 days?', null,
            '5.38k', ['0.06k', '1.06k', '4.38k'],
            '438% o‘sish: k + 4.38k = 5.38k.'),
          mc('sm_exp_5', 'Which expression is equivalent to (8nr² + 2nr) + (4n²r + 3nr)?', null,
            '8nr^2 + 4n^2r + 5nr', ['12n^2r^2 + 5nr', '12n^3r^3 + 5n^2r^2', '32n^3r^3 + 6n^2r^2'],
            '2nr + 3nr = 5nr; qolgan hadlar o‘z holida qo‘shiladi.'),
          mc('sm_exp_6', 'R = 0.43l / A relates the resistance R (ohms) of a wire to its length l (meters) and area A (m²). Which equation expresses l in terms of R and A?', 'R = \\frac{0.43l}{A}',
            'l = \\frac{AR}{0.43}', ['l = \\frac{R - A}{0.43}', 'l = \\frac{R + A}{0.43}', 'l = \\frac{0.43R}{A}'],
            'R·A = 0.43l, shuning uchun l = AR / 0.43.'),
          mc('sm_exp_7', 'Which expression is equivalent to 6x(x + 7)?', '6x(x + 7)',
            '6x^2 + 42x', ['6x^2 + 7x', '7x^2 + 7x', '6x^2 + 13x'],
            '6x · x = 6x², 6x · 7 = 42x.'),
          mc('sm_exp_8', 'b − 38 = x / y relates the positive numbers b, x and y. Which equation expresses x in terms of b and y?', 'b - 38 = \\frac{x}{y}',
            'x = by - 38y', ['x = by - 38', 'x = \\frac{b - 38}{y}', 'x = \\frac{by - 38}{y}'],
            'Ikkala tomonni y ga ko‘paytiramiz: x = y(b − 38) = by − 38y.'),
          mc('sm_exp_9', 'Which expression represents the product of (x⁻⁹y⁸z⁴) and (x⁵z⁴ + y³z⁻⁷)?', '(x^{-9}y^{8}z^{4})(x^{5}z^{4} + y^{3}z^{-7})',
            'x^{-4}y^{8}z^{8} + x^{-9}y^{11}z^{-3}',
            ['x^{-4}y^{8}z^{8} + y^{3}z^{-7}', 'x^{-4}z^{8} + x^{-9}z^{-3}', 'x^{-4}z^{8} + y^{11}z^{-3}'],
            'Darajalarni qo‘shamiz: x⁻⁹·x⁵ = x⁻⁴, z⁴·z⁴ = z⁸; ikkinchi hadda x⁻⁹, y⁸·y³ = y¹¹, z⁴·z⁻⁷ = z⁻³.'),
          mc('sm_exp_10', 'a(b + c) = 55 relates the positive numbers a, b and c. Which equation expresses a in terms of b and c?', 'a(b + c) = 55',
            'a = \\frac{55}{b + c}', ['a = b + c', 'a = 55 - (b + c)', 'a = 55(b + c)'],
            'Ikkala tomonni (b + c) ga bo‘lamiz.'),
          mc('sm_exp_11', 'a / (b + c) = 64 relates the positive numbers a, b and c. Which equation expresses a in terms of b and c?', '\\frac{a}{b + c} = 64',
            'a = 64(b + c)', ['a = b + c', 'a = 64 - (b + c)', 'a = \\frac{64}{b + c}'],
            'Ikkala tomonni (b + c) ga ko‘paytiramiz.'),
          mc('sm_exp_12', 'Which expression is equivalent to (3x³ − 8x + 5) − (4x⁶ + 9x − 2)?', '(3x^{3} - 8x + 5) - (4x^{6} + 9x - 2)',
            '-4x^6 + 3x^3 - 17x + 7',
            ['-x^9 - 17x - 7', '-x^9 - x + 3', '-4x^6 + 3x^3 + x + 3'],
            'Qavsdagi ishoralar teskari: −8x − 9x = −17x, 5 + 2 = 7.')
        ]
      },
      {
        id: 'sm-alg-3',
        title: 'Expressions II (13–24)',
        subtitle: '3-bosqich • Test • 10 savol',
        kind: 'lesson',
        fixedOrder: true,
        sessionSize: 10,
        xp: 30,
        forgiving: true,
        questions: [
          mc('sm_exp_13', 'Which expression is equivalent to v⁴ − 590v³?', 'v^{4} - 590v^{3}',
            'v^3(v - 590)', ['v^3(v + 590)', '(v^2 + 59)(v^2 - 10)', '(v^2 - 59)(v^2 - 10)'],
            'Umumiy v³ ni chiqaramiz: v³(v − 590).'),
          mc('sm_exp_14', 'b − 19 = x / y relates the positive numbers b, x and y. Which equation expresses x in terms of b and y?', 'b - 19 = \\frac{x}{y}',
            'x = by - 19y', ['x = \\frac{b - 19}{y}', 'x = \\frac{by - 19}{y}', 'x = by - 19'],
            'x = y(b − 19) = by − 19y.'),
          mc('sm_exp_15', 'The length of a rectangle is 35 centimeters greater than its width. Which equation gives the area A, in square centimeters, in terms of the width w, in centimeters?', null,
            'A = w(w + 35)', ['A = w(35w)', 'A = w\\left(\\frac{w}{35}\\right)', 'A = w(w - 35)'],
            'Uzunlik = w + 35, yuza = w(w + 35).'),
          mc('sm_exp_16', 'Which expression represents the product of (x⁻⁹y⁶z⁵) and (x⁴z⁵ + y⁸z⁻⁷)?', '(x^{-9}y^{6}z^{5})(x^{4}z^{5} + y^{8}z^{-7})',
            'x^{-5}y^{6}z^{10} + x^{-9}y^{14}z^{-2}',
            ['x^{-5}y^{6}z^{10} + y^{8}z^{-7}', 'x^{-5}z^{10} + x^{-9}z^{-2}', 'x^{-5}z^{10} + y^{14}z^{-2}'],
            'x⁻⁹·x⁴ = x⁻⁵, z⁵·z⁵ = z¹⁰; ikkinchi hadda y⁶·y⁸ = y¹⁴, z⁵·z⁻⁷ = z⁻².'),
          mc('sm_exp_18', 'If 5c = 15, what is the value of 5c − 8?', '5c = 15',
            '7', ['3', '67', '23'],
            '5c − 8 = 15 − 8 = 7.'),
          mc('sm_exp_19', 'A city has area x square miles and population density 1035 people per square mile. The adjacent suburb has area y square miles and density 535 people per square mile. The combined population is 13,165. Which equation represents this situation?', null,
            '1035x + 535y = 13165',
            ['1035x + 535 = 13165y', '1035x + 535 = 1570y', '1035x + 535y = 1570'],
            'Har bir aholi soni = zichlik × yuza, yig‘indi 13,165.'),
          mc('sm_exp_21', 'Which expression is equivalent to 4x(5xy)?', '4x(5xy)',
            '20x^2y', ['4x^2y', '20x^2y^2', '5x^2y^2'],
            '4 · 5 = 20, x · x = x², y o‘z holida.'),
          mc('sm_exp_22', 'Which expression is equivalent to 72t²s³ − 48t³s?', '72t^{2}s^{3} - 48t^{3}s',
            '4t^2s(18s^2 - 12t)',
            ['4t^2s(18ts - 12s)', '4ts(18s^2 - 12ts)', '4ts(18t^2s^2 - 12t)'],
            'Umumiy 4t²s ni chiqaramiz: 4t²s(18s² − 12t).'),
          mc('sm_exp_23', 'b² + 4c = 7d relates the real numbers b, c and d, where d > 4c/7. Which equation expresses b in terms of c and d?', 'b^{2} + 4c = 7d',
            'b = \\pm\\sqrt{7d - 4c}',
            ['b = \\frac{7d + 4c}{2}', 'b = \\frac{7d - 4c}{2}', 'b = \\pm\\sqrt{7d + 4c}'],
            'b² = 7d − 4c, shuning uchun b = ±√(7d − 4c).'),
          mc('sm_exp_24', 'f(x) = 2x + 3, g(x) = 7x − 2, h(x) = 5x + 6. If f(x)·g(x) − h(x) = ax² + bx + c, what is the value of b?', 'f(x) = 2x + 3,\\; g(x) = 7x - 2,\\; h(x) = 5x + 6',
            '12', ['-5', '20', '22'],
            'f·g = 14x² + 17x − 6; minus h: 14x² + 12x − 12. b = 12.')
        ]
      }
    ]
  }
];
