import { mc } from './questionHelpers.js';

// Question bank for the tests, written from the topics of the 9th grade book.
// Algebra topics and geometry topics are kept in separate sections.
// Every topic works with a seed: each attempt gets new numbers and new questions,
// so opening the weekly test again gives a different variant.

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

// Builds three wrong options, different from the correct answer.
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

const INVALID_TRIANGLES = [
  [2, 3, 5], [4, 5, 10], [1, 2, 4], [3, 5, 9], [2, 6, 9], [1, 5, 7]
];

const RIGHT_TRIANGLES = [
  [3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15],
  [12, 16, 20], [7, 24, 25], [9, 40, 41], [20, 21, 29], [12, 35, 37],
  [28, 45, 53], [11, 60, 61], [15, 20, 25], [10, 24, 26]
];

const OTHER_TRIANGLES = [
  [2, 3, 4, 'Obtuse triangle'],
  [4, 5, 6, 'Acute triangle'],
  [3, 5, 7, 'Obtuse triangle'],
  [6, 7, 8, 'Acute triangle'],
  [2, 2, 3, 'Obtuse triangle'],
  [5, 6, 7, 'Acute triangle']
];

export const BANK_TOPICS = [
  {
    id: 'square-sum',
    label: 'Square of a sum',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 9);
      const correct = `${v}^{2} + ${2 * b}${v} + ${b * b}`;
      return mc(uid, 'Expand:', `(${v} + ${b})^{2}`, correct, options(correct, [
        `${v}^{2} + ${b * b}`,
        `${v}^{2} + ${b}${v} + ${b * b}`,
        `${v}^{2} - ${2 * b}${v} + ${b * b}`,
        `${v}^{2} + ${2 * b}${v} - ${b * b}`
      ]), `(a + b)² = a² + 2ab + b², so ${v}² + 2·${b}·${v} + ${b}².`);
    }
  },
  {
    id: 'square-diff',
    label: 'Square of a difference',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 9);
      const correct = `${v}^{2} - ${2 * b}${v} + ${b * b}`;
      return mc(uid, 'Expand:', `(${v} - ${b})^{2}`, correct, options(correct, [
        `${v}^{2} - ${b * b}`,
        `${v}^{2} - ${b}${v} + ${b * b}`,
        `${v}^{2} + ${2 * b}${v} + ${b * b}`,
        `${v}^{2} - ${2 * b}${v} - ${b * b}`
      ]), `(a - b)² = a² - 2ab + b², so ${v}² - 2·${b}·${v} + ${b}².`);
    }
  },
  {
    id: 'diff-squares',
    label: 'Difference of squares',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 9);
      const correct = `${v}^{2} - ${b * b}`;
      return mc(uid, 'Simplify:', `(${v} - ${b})(${v} + ${b})`, correct, options(correct, [
        `${v}^{2} + ${b * b}`,
        `${v}^{2} - ${2 * b}${v} + ${b * b}`,
        `${v}^{2} - ${2 * b}`,
        `${v}^{2} - ${b}`
      ]), `(a - b)(a + b) = a² - b², so ${v}² - ${b * b}.`);
    }
  },
  {
    id: 'numeric-square',
    label: 'Square with a formula',
    section: 'algebra',
    make(rng, uid) {
      const base = pick(rng, [100, 60, 40]);
      const k = int(rng, 1, 9);
      const sign = rng() < 0.5 ? 1 : -1;
      const n = base + sign * k;
      const value = n * n;
      const correct = String(value);
      return mc(uid, 'Use the formula to find the value:', `${n}^{2}`, correct, options(correct, [
        String(value + 100),
        String(value + 10),
        String(value - 100),
        String(value - 10)
      ]), `(${base} ${sign > 0 ? '+' : '-'} ${k})² = ${base * base} ${sign > 0 ? '+' : '-'} ${2 * base * k} + ${k * k} = ${value}.`);
    }
  },
  {
    id: 'sum-squares',
    label: 'Find a² + b²',
    section: 'algebra',
    make(rng, uid) {
      const a = int(rng, 2, 15);
      let b = int(rng, 2, 15);
      if (b === a) b = a === 15 ? 14 : a + 1;
      const s = a + b;
      const p = a * b;
      const correct = String(s * s - 2 * p);
      return mc(uid, `If a + b = ${s} and ab = ${p}, find a² + b².`, null, correct, options(correct, [
        String(s * s),
        String(s * s + 2 * p),
        String(s * s - p)
      ]), `a² + b² = (a + b)² - 2ab = ${s * s} - ${2 * p} = ${correct}.`);
    }
  },
  {
    id: 'linear-equation',
    label: 'Linear equation',
    section: 'algebra',
    make(rng, uid) {
      const x = int(rng, 2, 12);
      const a = int(rng, 2, 9);
      const b = int(rng, -9, 9);
      const c = a * x + b;
      const math = `${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${c}`;
      return mc(uid, 'Solve the equation:', math, `x = ${x}`, options(`x = ${x}`, [
        `x = ${x + 1}`,
        `x = ${x - 1}`,
        `x = ${x + 2}`
      ]), `${a}x = ${c - b}, so x = ${x}.`);
    }
  },
  {
    id: 'bracket-equation',
    label: 'Equation with brackets',
    section: 'algebra',
    make(rng, uid) {
      const x = int(rng, 2, 9);
      const a = int(rng, 2, 6);
      const b = int(rng, 1, 9);
      const d = a * x + a * b - x;
      return mc(uid, 'Solve the equation:', `${a}(x + ${b}) = x + ${d}`, `x = ${x}`, options(`x = ${x}`, [
        `x = ${x + 1}`,
        `x = ${x - 1}`,
        `x = ${x + a}`
      ]), `${a}x + ${a * b} = x + ${d}, so ${a - 1}x = ${(a - 1) * x} and x = ${x}.`);
    }
  },
  {
    id: 'fraction-equation',
    label: 'Equation with fractions',
    section: 'algebra',
    make(rng, uid) {
      const f = pick(rng, EQUATION_FORMS);
      const k = int(rng, 2, 12);
      const x = f.mult * k;
      const r = f.rate * k;
      const math = `\\frac{x}{${f.left}} ${f.op} \\frac{x}{${f.right}} = ${r}`;
      const correct = `x = ${x}`;
      return mc(uid, 'Solve the equation:', math, correct, options(correct, [
        `x = ${x / 2}`,
        `x = ${x * 2}`,
        `x = ${x + 6}`
      ]), `Use the common denominator ${f.lcm}. The solution is x = ${x}.`);
    }
  },
  {
    id: 'factor-diff',
    label: 'Factor: difference of squares',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const b = int(rng, 2, 9);
      const correct = `(${v} - ${b})(${v} + ${b})`;
      return mc(uid, 'Factor completely:', `${v}^{2} - ${b * b}`, correct, options(correct, [
        `(${v} - ${b})^{2}`,
        `(${v} + ${b})^{2}`,
        `(${v} - ${b * b})(${v} + 1)`
      ]), `Difference of squares: ${v}² - ${b}² = (${v} - ${b})(${v} + ${b}).`);
    }
  },
  {
    id: 'factor-quadratic',
    label: 'Factor: quadratic trinomial',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const r1 = int(rng, 2, 9);
      let r2 = int(rng, 2, 9);
      if (r2 === r1) r2 = r1 === 9 ? 8 : r1 + 1;
      const sum = r1 + r2;
      const prod = r1 * r2;
      const correct = `(${v} - ${r1})(${v} - ${r2})`;
      return mc(uid, 'Factor completely:', `${v}^{2} - ${sum}${v} + ${prod}`, correct, options(correct, [
        `(${v} + ${r1})(${v} + ${r2})`,
        `(${v} - ${r1})(${v} + ${r2})`,
        `(${v} - 1)(${v} - ${prod})`
      ]), `${r1} + ${r2} = ${sum} and ${r1} · ${r2} = ${prod}, so (${v} - ${r1})(${v} - ${r2}).`);
    }
  },
  {
    id: 'factor-common',
    label: 'Factor out the common term',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const k = int(rng, 2, 6);
      const a = int(rng, 2, 5);
      const b = int(rng, 1, 5);
      const correct = `${k}${v}(${a}${v} + ${b})`;
      return mc(uid, 'Factor out the common term:', `${k * a}${v}^{2} + ${k * b}${v}`, correct, options(correct, [
        `${k}(${a}${v}^{2} + ${b}${v})`,
        `${k}${v}(${a}${v} + ${b}${v})`,
        `${k * a}${v}(${v} + ${b})`
      ]), `Take out ${k}${v}: ${k * a}${v}² + ${k * b}${v} = ${k}${v}(${a}${v} + ${b}).`);
    }
  },
  {
    id: 'factor-group',
    label: 'Factor by grouping',
    section: 'algebra',
    make(rng, uid) {
      const letter = pick(rng, ['b', 'k', 'm', 'a', 'c']);
      const n = int(rng, 2, 6);
      const correct = `(${letter} + ${n})(x + y)`;
      return mc(uid, 'Factor by grouping:', `${letter}x + ${letter}y + ${n}x + ${n}y`, correct, options(correct, [
        `(${letter} + x)(${n} + y)`,
        `(${letter} - ${n})(x - y)`,
        `${letter}(x + y) + ${n}`
      ]), `${letter}x + ${letter}y + ${n}x + ${n}y = ${letter}(x + y) + ${n}(x + y) = (${letter} + ${n})(x + y).`);
    }
  },
  {
    id: 'perfect-trinomial',
    label: 'Perfect square trinomial',
    section: 'algebra',
    make(rng, uid) {
      const v = pick(rng, VARS);
      const a = int(rng, 2, 6);
      const b = int(rng, 1, 6);
      const correct = `(${a}${v} + ${b})^{2}`;
      return mc(uid, 'Write as a perfect square:', `${a * a}${v}^{2} + ${2 * a * b}${v} + ${b * b}`, correct, options(correct, [
        `(${a}${v} - ${b})^{2}`,
        `(${a * a}${v} + ${b})^{2}`,
        `(${a}${v} + ${b * b})^{2}`
      ]), `(${a}${v})² + 2·${a}${v}·${b} + ${b}² = (${a}${v} + ${b})².`);
    }
  },
  {
    id: 'supplementary',
    label: 'Adjacent angles',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 25, 150);
      const correct = deg(180 - a);
      return mc(uid, `Two angles are adjacent. One of them is ${a}°. Find the other angle.`, null, correct, options(correct, [
        deg(a),
        deg(360 - a),
        deg(180 - a + 10),
        deg(Math.abs(180 - 2 * a))
      ]), `Adjacent angles add up to 180°: 180° - ${a}° = ${180 - a}°.`);
    }
  },
  {
    id: 'complementary',
    label: 'Complementary angles',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 15, 80);
      const correct = deg(90 - a);
      return mc(uid, `Two angles are complementary. One of them is ${a}°. Find the other angle.`, null, correct, options(correct, [
        deg(a),
        deg(180 - a),
        deg(90 - a + 10),
        deg(90 + a)
      ]), `Complementary angles add up to 90°: 90° - ${a}° = ${90 - a}°.`);
    }
  },
  {
    id: 'triangle-third',
    label: 'Third angle of a triangle',
    section: 'geometry',
    make(rng, uid) {
      const a = 5 * int(rng, 5, 13);
      const b = 5 * int(rng, 6, 13);
      const third = 180 - a - b;
      if (third < 15 || third > 130) {
        return BANK_TOPICS.find((t) => t.id === 'triangle-third').make(rng, uid);
      }
      const correct = deg(third);
      return mc(uid, `Two angles of a triangle are ${a}° and ${b}°. Find the third angle.`, null, correct, options(correct, [
        deg(180 - a),
        deg(a + b),
        deg(third + 10),
        deg(180 - b)
      ]), `180° - ${a}° - ${b}° = ${third}°.`);
    }
  },
  {
    id: 'exterior-angle',
    label: 'Exterior angle',
    section: 'geometry',
    make(rng, uid) {
      const ext = 5 * int(rng, 20, 30);
      const one = 5 * int(rng, 6, 12);
      const other = ext - one;
      const correct = deg(other);
      return mc(uid, `An exterior angle of a triangle is ${ext}°. One of the two non-adjacent interior angles is ${one}°. Find the other one.`, null, correct, options(correct, [
        deg(180 - ext),
        deg(ext),
        deg(one),
        deg(other + 10)
      ]), `An exterior angle equals the sum of the two non-adjacent interior angles: ${ext}° - ${one}° = ${other}°.`);
    }
  },
  {
    id: 'ratio-angles',
    label: 'Angles in a ratio',
    section: 'geometry',
    make(rng, uid) {
      const triple = pick(rng, RATIO_TRIPLES);
      const sum = triple[0] + triple[1] + triple[2];
      const unit = 180 / sum;
      const values = triple.map((r) => r * unit).sort((x, y) => x - y);
      const askMode = int(rng, 0, 2);
      const answer = values[askMode];
      const askWord = askMode === 2 ? 'largest' : askMode === 0 ? 'smallest' : 'middle';
      const correct = deg(answer);
      const question = `The angles of a triangle are in the ratio ${triple[0]} : ${triple[1]} : ${triple[2]}. Find the ${askWord} angle.`;
      return mc(uid, question, null, correct, options(correct, [
        deg(values[0]),
        deg(values[1]),
        deg(values[2]),
        deg(answer + 10)
      ]), `${sum} parts in total. 180° / ${sum} = ${unit}°, so the answer is ${answer}°.`);
    }
  },
  {
    id: 'isosceles-apex',
    label: 'Isosceles triangle: apex angle',
    section: 'geometry',
    make(rng, uid) {
      const apex = 2 * int(rng, 10, 49);
      const base = (180 - apex) / 2;
      const correct = deg(base);
      return mc(uid, `The apex angle of an isosceles triangle is ${apex}°. Find each base angle.`, null, correct, options(correct, [
        deg(apex),
        deg(180 - apex),
        deg(base + 10)
      ]), `The base angles are equal: (180° - ${apex}°) / 2 = ${base}°.`);
    }
  },
  {
    id: 'isosceles-base',
    label: 'Isosceles triangle: base angle',
    section: 'geometry',
    make(rng, uid) {
      const base = int(rng, 18, 80);
      const apex = 180 - 2 * base;
      const correct = deg(apex);
      return mc(uid, `A base angle of an isosceles triangle is ${base}°. Find the apex angle.`, null, correct, options(correct, [
        deg(base),
        deg(90 - base),
        deg(180 - base)
      ]), `180° - 2·${base}° = ${apex}°.`);
    }
  },
  {
    id: 'triangle-inequality',
    label: 'Triangle inequality',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 3, 12);
      const b = int(rng, a, 15);
      const c = int(rng, b, a + b - 1);
      const good = [a, b, c];
      const correct = `${good[0]}, ${good[1]}, ${good[2]}`;
      const bad = [...INVALID_TRIANGLES].sort(() => rng() - 0.5).slice(0, 3)
        .map((t) => `${t[0]}, ${t[1]}, ${t[2]}`);
      return mc(uid, 'Which three lengths can be the sides of a triangle?', null, correct, options(correct, bad),
        `${good[0]} + ${good[1]} > ${good[2]}, so the triangle inequality holds.`);
    }
  },
  {
    id: 'third-side',
    label: 'Range of the third side',
    section: 'geometry',
    make(rng, uid) {
      const a = int(rng, 4, 9);
      const b = int(rng, 10, 16);
      const x = int(rng, b - a + 1, a + b - 1);
      const correct = `${x} cm`;
      return mc(uid, `Two sides of a triangle are ${a} cm and ${b} cm. Which value can the third side have?`, null, correct, options(correct, [
        `${b - a} cm`,
        `${a + b} cm`,
        `${a + b + 2} cm`
      ]), `${b} - ${a} < x < ${a} + ${b}, so ${b - a} < x < ${a + b}. Only ${x} cm is inside this range.`);
    }
  },
  {
    id: 'isosceles-perimeter',
    label: 'Perimeter of an isosceles triangle',
    section: 'geometry',
    make(rng, uid) {
      const p = int(rng, 3, 8);
      const q = int(rng, 2 * p + 1, 2 * p + 5);
      const perimeter = 2 * q + p;
      const correct = `${perimeter} cm`;
      return mc(uid, `Two sides of an isosceles triangle are ${p} cm and ${q} cm. Find its perimeter.`, null, correct, options(correct, [
        `${2 * p + q} cm`,
        `${p + q} cm`,
        `${perimeter + 2} cm`
      ]), `${p}, ${p}, ${q} is not possible because ${p} + ${p} < ${q}. So the sides are ${q}, ${q}, ${p} and P = ${perimeter} cm.`);
    }
  },
  {
    id: 'pythagorean',
    label: 'Pythagorean theorem',
    section: 'geometry',
    make(rng, uid) {
      const form = rng();
      if (form < 0.4) {
        const t = pick(rng, RIGHT_TRIANGLES);
        const correct = 'Right triangle';
        return mc(uid, `A triangle has sides ${t[0]} cm, ${t[1]} cm and ${t[2]} cm. What kind of triangle is it?`, null, correct, options(correct, [
          'Equilateral triangle', 'Obtuse triangle', 'Acute triangle'
        ]), `${t[0]}² + ${t[1]}² = ${t[0] * t[0] + t[1] * t[1]} = ${t[2]}², so the Pythagorean theorem holds.`);
      }
      if (form < 0.7) {
        const t = pick(rng, RIGHT_TRIANGLES);
        const correct = `${t[2]} cm`;
        return mc(uid, `The legs of a right triangle are ${t[0]} cm and ${t[1]} cm. Find the hypotenuse.`, null, correct, options(correct, [
          `${t[0] + t[1]} cm`,
          `${t[2] + 1} cm`,
          `${Math.abs(t[1] - t[0])} cm`
        ]), `c² = ${t[0]}² + ${t[1]}² = ${t[0] * t[0] + t[1] * t[1]}, so c = ${t[2]} cm.`);
      }
      const t = pick(rng, OTHER_TRIANGLES);
      const correct = t[3];
      return mc(uid, `A triangle has sides ${t[0]} cm, ${t[1]} cm and ${t[2]} cm. What kind of triangle is it?`, null, correct, options(correct, [
        'Right triangle', 'Equilateral triangle', correct === 'Obtuse triangle' ? 'Acute triangle' : 'Obtuse triangle'
      ]), `${t[0]}² + ${t[1]}² = ${t[0] * t[0] + t[1] * t[1]} and ${t[2]}² = ${t[2] * t[2]}. The answer is: ${correct}.`);
    }
  },
  {
    id: 'adjacent-ratio',
    label: 'Adjacent angles in a ratio',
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
      return mc(uid, `Two adjacent angles are in the ratio ${a} : ${b}. Find the ${askSmall ? 'smaller' : 'larger'} angle.`, null, correct, options(correct, [
        deg(small),
        deg(large),
        deg(answer + 10),
        deg(180 - answer)
      ]), `${a} + ${b} = ${a + b} parts. 180° / ${a + b} = ${unit}°, so the answer is ${answer}°.`);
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

// Builds `count` different questions from the given topics.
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

// Test lesson made from the question bank.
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
