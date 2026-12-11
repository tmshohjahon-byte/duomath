import { mc } from './questionHelpers.js';

// 9-sinf test mavzulari (rasmdagi algebra + geometriya misollari) bo‘yicha savol banki.
// Har bir mavzu seed bilan ishlaydi: har urinishda savollar va sonlar yangi bo‘ladi,
// shu sabab haftalik testni qayta ochganda boshqa variant tushadi.

export function makeRng(seed) {
  let s = (Number(seed) || 1) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const int = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
const pick = (rng, list) => list[Math.floor(rng() * list.length)];
const deg = (n) => `${n}^\\circ`;

// To‘g‘ri javobdan farqli 3 ta variantni tanlaydi (takror variant chiqmaydi).
function options(correct, candidates) {
  const seen = new Set([String(correct)]);
  const out = [];
  for (const c of candidates) {
    const key = String(c);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(c);
    if (out.length === 3) break;
  }
  while (out.length < 3) out.push(`${String(correct).replace(/\^\\circ$/, '')}${out.length + 1}^\\circ`);
  return out;
}

const VARS = ['x', 'a', 'y', 'm'];

const EQUATION_FORMS = [
  { left: 2, right: 3, op: '+', mult: 6, rate: 5, lcm: 6 },
  { left: 3, right: 6, op: '-', mult: 6, rate: 1, lcm: 6 },
  { left: 4, right: 2, op: '+', mult: 4, rate: 3, lcm: 4 }
];

const RATIO_TRIPLES = [
  [2, 3, 4], [3, 4, 5], [2, 3, 5], [4, 5, 6], [5, 6, 7],
  [3, 5, 7], [1, 3, 5], [5, 7, 8], [1, 4, 5], [2, 5, 8]
];

const VALID_TRIANGLES = [
  [3, 4, 5], [5, 6, 10], [6, 8, 10], [4, 7, 9], [5, 12, 13], [7, 9, 14]
];

const INVALID_TRIANGLES = [
  [2, 3, 5], [4, 5, 10], [1, 2, 4], [3, 5, 9], [2, 6, 9], [1, 5, 7]
];

const RIGHT_TRIANGLES = [
  [3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15],
  [12, 16, 20], [7, 24, 25], [9, 40, 41], [20, 21, 29], [12, 35, 37],
  [28, 45, 53], [11, 60, 61], [15, 20, 25], [10, 24, 26]
];

const OTHER_TRIANGLES = [
  [2, 3, 4, 'O‘tmas burchakli'],
  [4, 5, 6, 'O‘tkir burchakli'],
  [3, 5, 7, 'O‘tmas burchakli'],
  [6, 7, 8, 'O‘tkir burchakli'],
  [2, 2, 3, 'O‘tmas burchakli'],
  [5, 6, 7, 'O‘tkir burchakli']
];

export const BANK_TOPICS = [
  {
    id: 'square-sum',
    label: 'Yig‘indi kvadrati',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 9);
      const correct = `${v}^{2} + ${2 * b}${v} + ${b * b}`;
      return mc(uid, 'Qavsni oching:', `(${v} + ${b})^{2}`, correct, options(correct, [
        `${v}^{2} + ${b * b}`,
        `${v}^{2} + ${b}${v} + ${b * b}`,
        `${v}^{2} - ${2 * b}${v} + ${b * b}`,
        `${v}^{2} + ${2 * b}${v} - ${b * b}`
      ]), `(a + b)² = a² + 2ab + b²: ${v}² + 2·${b}·${v} + ${b}².`);
    }
  },
  {
    id: 'square-diff',
    label: 'Ayirma kvadrati',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 9);
      const correct = `${v}^{2} - ${2 * b}${v} + ${b * b}`;
      return mc(uid, 'Qavsni oching:', `(${v} - ${b})^{2}`, correct, options(correct, [
        `${v}^{2} - ${b * b}`,
        `${v}^{2} - ${b}${v} + ${b * b}`,
        `${v}^{2} + ${2 * b}${v} + ${b * b}`,
        `${v}^{2} - ${2 * b}${v} - ${b * b}`
      ]), `(a - b)² = a² - 2ab + b²: ${v}² - 2·${b}·${v} + ${b}².`);
    }
  },
  {
    id: 'diff-squares',
    label: 'Kvadratlar ayirmasi',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 9);
      const correct = `${v}^{2} - ${b * b}`;
      return mc(uid, 'Soddalashtiring:', `(${v} - ${b})(${v} + ${b})`, correct, options(correct, [
        `${v}^{2} + ${b * b}`,
        `${v}^{2} - ${2 * b}${v} + ${b * b}`,
        `${v}^{2} - ${2 * b}`,
        `${v}^{2} - ${b}`
      ]), `(a - b)(a + b) = a² - b²: ${v}² - ${b}² = ${b * b}.`);
    }
  },
  {
    id: 'numeric-square',
    label: 'Formula bilan hisoblash',
    section: 'algebra',
    make(rng, uid) {
      const base = pick(rng, [100, 60, 40]);
      const k = int(rng, 1, 9);
      const sign = rng() < 0.5 ? 1 : -1;
      const n = base + sign * k;
      const value = n * n;
      const correct = String(value);
      return mc(uid, 'Formuladan foydalanib hisoblang:', `${n}^{2}`, correct, options(correct, [
        String(value + 100),
        String(value + 10),
        String(value - 100),
        String(value - 10)
      ]), `(${base} ${sign > 0 ? '+' : '-'} ${k})² = ${base * base} ${sign > 0 ? '+' : '-'} ${2 * base * k} + ${k * k} = ${value}.`);
    }
  },
  {
    id: 'sum-squares',
    label: 'a² + b² ni topish',
    section: 'algebra',
    make(rng, uid) {
      const a = int(rng, 2, 15);
      let b = int(rng, 2, 15);
      if (b === a) b = a === 15 ? 14 : a + 1;
      const s = a + b;
      const p = a * b;
      const correct = String(s * s - 2 * p);
      return mc(uid, `a + b = ${s} va ab = ${p} bo‘lsa, a² + b² ni toping.`, null, correct, options(correct, [
        String(s * s),
        String(s * s + 2 * p),
        String(s * s - p)
      ]), `a² + b² = (a + b)² - 2ab = ${s * s} - ${2 * p} = ${correct}.`);
    }
  },
  {
    id: 'linear-equation',
    label: 'Chiziqli tenglama',
    section: 'algebra',
    make(rng, uid) {
      const x = int(rng, 2, 12);
      const a = int(rng, 2, 9);
      const b = int(rng, -9, 9);
      const c = a * x + b;
      const math = `${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${c}`;
      return mc(uid, 'Tenglamani yeching:', math, `x = ${x}`, options(`x = ${x}`, [
        `x = ${x + 1}`,
        `x = ${x - 1}`,
        `x = ${x + 2}`
      ]), `${a}x = ${c - b}, shuning uchun x = ${x}.`);
    }
  },
  {
    id: 'bracket-equation',
    label: 'Qavsli tenglama',
    section: 'algebra',
    make(rng, uid) {
      const x = int(rng, 2, 9);
      const a = int(rng, 2, 6);
      const b = int(rng, 1, 9);
      const d = a * x + a * b - x;
      return mc(uid, 'Tenglamani yeching:', `${a}(x + ${b}) = x + ${d}`, `x = ${x}`, options(`x = ${x}`, [
        `x = ${x + 1}`,
        `x = ${x - 1}`,
        `x = ${x + a}`
      ]), `${a}x + ${a * b} = x + ${d} → ${a - 1}x = ${(a - 1) * x} → x = ${x}.`);
    }
  },
  {
    id: 'fraction-equation',
    label: 'Kasrli tenglama',
    section: 'algebra',
    make(rng, uid) {
      const f = pick(rng, EQUATION_FORMS);
      const k = int(rng, 2, 12);
      const x = f.mult * k;
      const r = f.rate * k;
      const math = `\\frac{x}{${f.left}} ${f.op} \\frac{x}{${f.right}} = ${r}`;
      const correct = `x = ${x}`;
      return mc(uid, 'Tenglamani yeching:', math, correct, options(correct, [
        `x = ${x / 2}`,
        `x = ${x * 2}`,
        `x = ${x + 6}`
      ]), `Umumiy maxraj ${f.lcm}: tenglama yechilsa x = ${x} bo‘ladi.`);
    }
  },
  {
    id: 'factor-diff',
    label: 'Kvadratlar ayirmasini ajratish',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 9);
      const correct = `(${v} - ${b})(${v} + ${b})`;
      return mc(uid, 'Ko‘paytuvchilarga ajrating:', `${v}^{2} - ${b * b}`, correct, options(correct, [
        `(${v} - ${b})^{2}`,
        `(${v} + ${b})^{2}`,
        `(${v} - ${b * b})(${v} + 1)`
      ]), `Kvadratlar ayirmasi: ${v}² - ${b}² = (${v} - ${b})(${v} + ${b}).`);
    }
  },
  {
    id: 'factor-quadratic',
    label: 'Kvadrat uchhadni ajratish',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const r1 = int(rng, 2, 9);
      let r2 = int(rng, 2, 9);
      if (r2 === r1) r2 = r1 === 9 ? 8 : r1 + 1;
      const sum = r1 + r2;
      const prod = r1 * r2;
      const correct = `(${v} - ${r1})(${v} - ${r2})`;
      return mc(uid, 'Ko‘paytuvchilarga ajrating:', `${v}^{2} - ${sum}${v} + ${prod}`, correct, options(correct, [
        `(${v} + ${r1})(${v} + ${r2})`,
        `(${v} - ${r1})(${v} + ${r2})`,
        `(${v} - 1)(${v} - ${prod})`
      ]), `${r1} + ${r2} = ${sum} va ${r1} · ${r2} = ${prod}, shuning uchun (${v} - ${r1})(${v} - ${r2}).`);
    }
  },
  {
    id: 'factor-common',
    label: 'Umumiy ko‘paytuvchi',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const k = int(rng, 2, 6);
      const a = int(rng, 2, 5);
      const b = int(rng, 1, 5);
      const correct = `${k}${v}(${a}${v} + ${b})`;
      return mc(uid, 'Umumiy ko‘paytuvchini chiqaring:', `${k * a}${v}^{2} + ${k * b}${v}`, correct, options(correct, [
        `${k}(${a}${v}^{2} + ${b}${v})`,
        `${k}${v}(${a}${v} + ${b}${v})`,
        `${k * a}${v}(${v} + ${b})`
      ]), `Umumiy ${k}${v} ni chiqaramiz: ${k * a}${v}² + ${k * b}${v} = ${k}${v}(${a}${v} + ${b}).`);
    }
  },
  {
    id: 'factor-group',
    label: 'Guruhlab ajratish',
    section: 'algebra',
    make(rng, uid) {
      const letter = pick(rng, ['b', 'k', 'm', 'a', 'c']);
      const n = int(rng, 2, 6);
      const correct = `(${letter} + ${n})(x + y)`;
      return mc(uid, 'Guruhlab ko‘paytuvchilarga ajrating:', `${letter}x + ${letter}y + ${n}x + ${n}y`, correct, options(correct, [
        `(${letter} + x)(${n} + y)`,
        `(${letter} - ${n})(x - y)`,
        `${letter}(x + y) + ${n}`
      ]), `${letter}x + ${letter}y + ${n}x + ${n}y = ${letter}(x + y) + ${n}(x + y) = (${letter} + ${n})(x + y).`);
    }
  },
  {
    id: 'perfect-trinomial',
    label: 'To‘liq kvadrat',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const a = int(rng, 2, 6);
      const b = int(rng, 1, 6);
      const correct = `(${a}${v} + ${b})^{2}`;
      return mc(uid, 'To‘liq ko‘paytuvchilarga ajrating:', `${a * a}${v}^{2} + ${2 * a * b}${v} + ${b * b}`, correct, options(correct, [
        `(${a}${v} - ${b})^{2}`,
        `(${a * a}${v} + ${b})^{2}`,
        `(${a}${v} + ${b * b})^{2}`
      ]), `To‘liq kvadrat: (${a}${v})² + 2·${a}${v}·${b} + ${b}² = (${a}${v} + ${b})².`);
    }
  },
  {
    id: 'supplementary',
    label: 'Qo‘shni burchaklar',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 25, 150);
      const correct = deg(180 - a);
      return mc(uid, `Ikki burchak qo‘shni. Biri ${a}° bo‘lsa, ikkinchisi necha gradus?`, null, correct, options(correct, [
        deg(a),
        deg(360 - a),
        deg(180 - a + 10),
        deg(Math.abs(180 - 2 * a))
      ]), `Qo‘shni burchaklar yig‘indisi 180°: 180° - ${a}° = ${180 - a}°.`);
    }
  },
  {
    id: 'complementary',
    label: 'To‘ldiruvchi burchaklar',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 15, 80);
      const correct = deg(90 - a);
      return mc(uid, `Ikki burchak to‘ldiruvchi. Biri ${a}° bo‘lsa, ikkinchisi necha gradus?`, null, correct, options(correct, [
        deg(a),
        deg(180 - a),
        deg(90 - a + 10),
        deg(90 + a)
      ]), `To‘ldiruvchi burchaklar yig‘indisi 90°: 90° - ${a}° = ${90 - a}°.`);
    }
  },
  {
    id: 'triangle-third',
    label: 'Uchburchak uchinchi burchagi',
    section: 'geometry',
    make(rng, uid) {
      const a = 5 * int(rng, 5, 13);
      const b = 5 * int(rng, 6, 13);
      const third = 180 - a - b;
      if (third < 15 || third > 130) {
        return BANK_TOPICS.find((t) => t.id === 'triangle-third').make(rng, uid);
      }
      const correct = deg(third);
      return mc(uid, `Uchburchakning ikki burchagi ${a}° va ${b}°. Uchinchi burchak necha gradus?`, null, correct, options(correct, [
        deg(180 - a),
        deg(a + b),
        deg(third + 10),
        deg(180 - b)
      ]), `180° - ${a}° - ${b}° = ${third}°.`);
    }
  },
  {
    id: 'exterior-angle',
    label: 'Tashqi burchak',
    section: 'geometry',
    make(rng, uid) {
      const ext = 5 * int(rng, 20, 30);
      const one = 5 * int(rng, 6, 12);
      const other = ext - one;
      const correct = deg(other);
      return mc(uid, `Uchburchakning tashqi burchagi ${ext}°. Unga qo‘shni bo‘lmagan ichki burchaklardan biri ${one}°. Ikkinchisi necha gradus?`, null, correct, options(correct, [
        deg(180 - ext),
        deg(ext),
        deg(one),
        deg(other + 10)
      ]), `Tashqi burchak qo‘shni bo‘lmagan ikki ichki burchak yig‘indisiga teng: ${ext}° - ${one}° = ${other}°.`);
    }
  },
  {
    id: 'ratio-angles',
    label: 'Burchaklar nisbati',
    section: 'geometry',
    make(rng, uid) {
      const triple = pick(rng, RATIO_TRIPLES);
      const sum = triple[0] + triple[1] + triple[2];
      const unit = 180 / sum;
      const values = triple.map((r) => r * unit).sort((x, y) => x - y);
      const askMode = int(rng, 0, 2);
      const answer = values[askMode];
      const askWord = askMode === 2 ? 'katta' : askMode === 0 ? 'kichik' : 'o‘rta';
      const correct = deg(answer);
      const question = `Uchburchak burchaklari ${triple[0]} : ${triple[1]} : ${triple[2]} nisbatda. Eng ${askWord} burchak necha gradus?`;
      return mc(uid, question, null, correct, options(correct, [
        deg(values[0]),
        deg(values[1]),
        deg(values[2]),
        deg(answer + 10)
      ]), `${sum} qism: 180° / ${sum} = ${unit}°, javob ${answer}°.`);
    }
  },
  {
    id: 'isosceles-apex',
    label: 'Teng yonli (uchi)',
    section: 'geometry',
    make(rng, uid) {
      const apex = 2 * int(rng, 10, 49);
      const base = (180 - apex) / 2;
      const correct = deg(base);
      return mc(uid, `Teng yonli uchburchakning uchidagi burchagi ${apex}°. Har bir asosidagi burchak necha gradus?`, null, correct, options(correct, [
        deg(apex),
        deg(180 - apex),
        deg(base + 10)
      ]), `Asosidagi burchaklar teng: (180° - ${apex}°) / 2 = ${base}°.`);
    }
  },
  {
    id: 'isosceles-base',
    label: 'Teng yonli (asosi)',
    section: 'geometry',
    make(rng, uid) {
      const base = int(rng, 18, 80);
      const apex = 180 - 2 * base;
      const correct = deg(apex);
      return mc(uid, `Teng yonli uchburchakning asosidagi burchagi ${base}°. Uchidagi burchak necha gradus?`, null, correct, options(correct, [
        deg(base),
        deg(90 - base),
        deg(180 - base)
      ]), `180° - 2·${base}° = ${apex}°.`);
    }
  },
  {
    id: 'triangle-inequality',
    label: 'Uchburchak tengsizligi',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 3, 12);
      const b = int(rng, a, 15);
      const c = int(rng, b, a + b - 1);
      const good = [a, b, c];
      const correct = `${good[0]}, ${good[1]}, ${good[2]}`;
      const bad = [...INVALID_TRIANGLES].sort(() => rng() - 0.5).slice(0, 3)
        .map((t) => `${t[0]}, ${t[1]}, ${t[2]}`);
      return mc(uid, 'Qaysi uchta uzunlik uchburchak tomonlari bo‘la oladi?', null, correct, options(correct, bad),
        `${good[0]} + ${good[1]} > ${good[2]} — uchburchak tengsizligi bajariladi.`);
    }
  },
  {
    id: 'third-side',
    label: 'Uchinchi tomon oralig‘i',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 4, 9);
      const b = int(rng, 10, 16);
      const x = int(rng, b - a + 1, a + b - 1);
      const correct = `${x} cm`;
      return mc(uid, `Uchburchakning ikki tomoni ${a} cm va ${b} cm. Uchinchi tomon qaysi qiymatga ega bo‘lishi mumkin?`, null, correct, options(correct, [
        `${b - a} cm`,
        `${a + b} cm`,
        `${a + b + 2} cm`
      ]), `${b} - ${a} < x < ${a} + ${b}, ya’ni ${b - a} < x < ${a + b}. ${x} sm shu oraliqda.`);
    }
  },
  {
    id: 'isosceles-perimeter',
    label: 'Teng yonli perimetri',
    section: 'geometry',
    make(rng, uid) {
      const p = int(rng, 3, 8);
      const q = int(rng, 2 * p + 1, 2 * p + 5);
      const perimeter = 2 * q + p;
      const correct = `${perimeter} cm`;
      return mc(uid, `Teng yonli uchburchakning tomonlari ${p} cm va ${q} cm. Perimetri necha sm?`, null, correct, options(correct, [
        `${2 * p + q} cm`,
        `${p + q} cm`,
        `${perimeter + 2} cm`
      ]), `${p}, ${p}, ${q} bo‘la olmaydi (${p} + ${p} < ${q}). Demak ${q}, ${q}, ${p}: P = ${perimeter} sm.`);
    }
  },
  {
    id: 'pythagorean',
    label: 'Pifagor teoremasi',
    section: 'geometry',
    make(rng, uid) {
      const form = rng();
      if (form < 0.4) {
        const t = pick(rng, RIGHT_TRIANGLES);
        const correct = 'To‘g‘ri burchakli';
        return mc(uid, `Tomonlari ${t[0]} cm, ${t[1]} cm va ${t[2]} cm bo‘lgan uchburchak qanday uchburchak?`, null, correct, options(correct, [
          'Teng tomonli', 'O‘tmas burchakli', 'O‘tkir burchakli'
        ]), `${t[0]}² + ${t[1]}² = ${t[0] * t[0] + t[1] * t[1]} = ${t[2]}² — Pifagor teoremasi bajariladi.`);
      }
      if (form < 0.7) {
        const t = pick(rng, RIGHT_TRIANGLES);
        const correct = `${t[2]} cm`;
        return mc(uid, `Tomonlari ${t[0]} cm va ${t[1]} cm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasi necha sm?`, null, correct, options(correct, [
          `${t[0] + t[1]} cm`,
          `${t[2] + 1} cm`,
          `${Math.abs(t[1] - t[0])} cm`
        ]), `c² = ${t[0]}² + ${t[1]}² = ${t[0] * t[0] + t[1] * t[1]}, shuning uchun c = ${t[2]} sm.`);
      }
      const t = pick(rng, OTHER_TRIANGLES);
      const correct = t[3];
      return mc(uid, `Tomonlari ${t[0]} cm, ${t[1]} cm va ${t[2]} cm bo‘lgan uchburchak qanday uchburchak?`, null, correct, options(correct, [
        'To‘g‘ri burchakli', 'Teng tomonli', correct === 'O‘tmas burchakli' ? 'O‘tkir burchakli' : 'O‘tmas burchakli'
      ]), `${t[0]}² + ${t[1]}² = ${t[0] * t[0] + t[1] * t[1]}, ${t[2]}² = ${t[2] * t[2]}. Javob: ${correct}.`);
    }
  },
  {
    id: 'adjacent-ratio',
    label: 'Qo‘shni burchak nisbati',
    section: 'geometry',
    make(rng, uid) {
      let a = int(rng, 1, 9);
      let b = int(rng, 1, 9);
      let tries = 0;
      while ((a === b || 180 % (a + b) !== 0) && tries < 200) {
        a = int(rng, 1, 9);
        b = int(rng, 1, 9);
        tries += 1;
      }
      if (a === b) b = a === 9 ? 8 : a + 1;
      const unit = 180 / (a + b);
      const small = Math.min(a, b) * unit;
      const large = Math.max(a, b) * unit;
      const askSmall = rng() < 0.5;
      const answer = askSmall ? small : large;
      const correct = deg(answer);
      return mc(uid, `Qo‘shni burchaklar ${a} : ${b} nisbatda. ${askSmall ? 'Kichik' : 'Katta'} burchak necha gradus?`, null, correct, options(correct, [
        deg(small),
        deg(large),
        deg(answer + 10),
        deg(180 - answer)
      ]), `${a} + ${b} = ${a + b} qism. 180° / ${a + b} = ${unit}°, javob ${answer}°.`);
    }
  }
];

const TOPIC_MAP = new Map(BANK_TOPICS.map((t) => [t.id, t]));

export function getBankTopic(topicId) {
  return TOPIC_MAP.get(topicId) || null;
}

export function listBankTopics() {
  return BANK_TOPICS.map((t) => ({ id: t.id, label: t.label, section: t.section }));
}

export function bankTopicIds(section) {
  return BANK_TOPICS.filter((t) => !section || t.section === section).map((t) => t.id);
}

// Berilgan mavzular bo‘yicha `count` ta takrorlanmas savol yasaydi.
export function buildBankQuestions({ topicIds = [], count = 25, seed = 1, tag = 'bank' } = {}) {
  const topics = (topicIds.length ? topicIds : bankTopicIds()).map(getBankTopic).filter(Boolean);
  if (!topics.length || count <= 0) return [];

  const rng = makeRng(seed);
  const out = [];
  const seen = new Set();
  const maxAttempts = Math.max(400, count * 80);

  for (let attempt = 0; attempt < maxAttempts && out.length < count; attempt += 1) {
    const topic = topics[out.length % topics.length];
    const q = topic.make(rng, `${tag}_${seed}_${out.length + 1}`);
    const key = `${q.question}|${q.math || ''}|${q.options[0].text}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      ...q,
      id: `${tag}_${seed}_${out.length + 1}`,
      topicId: topic.id,
      topicLabel: topic.label,
      topicSection: topic.section
    });
  }
  return out;
}

// Savol banki bo‘yicha test darsi.
export function buildBankLesson({
  id,
  title,
  subtitle,
  sections = [],
  seed = 1,
  xp,
  tag = 'bank'
} = {}) {
  const questions = [];
  sections.forEach((section, index) => {
    const part = buildBankQuestions({
      topicIds: section.topics,
      count: section.count,
      seed: seed + index * 7919,
      tag: `${tag}_${index + 1}`
    });
    questions.push(...part);
  });

  if (!questions.length) return null;

  return {
    id,
    title,
    subtitle: subtitle || `${questions.length} savol`,
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: questions.length,
    xp: xp ?? Math.max(30, questions.length * 2),
    questions
  };
}
