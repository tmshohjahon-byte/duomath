import { EXERCISE_TYPES } from '../types.js';
import { buildBankLesson, getBankTopic, bankTopicIds, makeRng } from './testBank.js';

// Test markazi uchun to‘plamlar:
// - haftalik test: algebra va geometriya alohida (har biri 50 savol),
// - 300 savollik qo‘shimcha (majburiy emas) to‘plamlar (6 × 50),
// - «Testga tayyorgarlik» to‘plamlari (10 × 50),
// - xato qilingan mavzu bo‘yicha 25 savollik mashq,
// - tugatilgan darslar savollaridan test.
// Savollar ingliz tilida (testBank.js).

const ALGEBRA_TOPICS = bankTopicIds('algebra');
const GEOMETRY_TOPICS = bankTopicIds('geometry');

export const WEEKLY_TEST_INFO = {
  note: 'Har kirda yangi variant. Tugatib qayta kirsangiz — boshqa savollar.'
};

// Algebra va geometriya — alohida bo‘lim va alohida test.
export const WEEKLY_TEST_SECTIONS = [
  {
    section: 'algebra',
    title: 'Haftalik test — Algebra',
    subtitle: '50 savol • faqat algebra'
  },
  {
    section: 'geometry',
    title: 'Haftalik test — Geometriya',
    subtitle: '50 savol • faqat geometriya'
  }
];

export const QUARTER_TEST_INFO = {
  title: 'Chorak test',
  subtitle: 'Har oy • maktab chorak testi',
  note: '7 ta o‘rin — stipendiya. Tez orada ochiladi.'
};

export const OPTIONAL_TEST_SETS = [
  { id: 'alg-1', title: 'Qo‘shimcha to‘plam A1', section: 'algebra', count: 50 },
  { id: 'alg-2', title: 'Qo‘shimcha to‘plam A2', section: 'algebra', count: 50 },
  { id: 'alg-3', title: 'Qo‘shimcha to‘plam A3', section: 'algebra', count: 50 },
  { id: 'geo-1', title: 'Qo‘shimcha to‘plam G1', section: 'geometry', count: 50 },
  { id: 'geo-2', title: 'Qo‘shimcha to‘plam G2', section: 'geometry', count: 50 },
  { id: 'geo-3', title: 'Qo‘shimcha to‘plam G3', section: 'geometry', count: 50 }
];

export const PREP_TEST_SETS = [
  { id: 'alg-1', title: 'Algebra tayyorgarlik 1', section: 'algebra', count: 50 },
  { id: 'alg-2', title: 'Algebra tayyorgarlik 2', section: 'algebra', count: 50 },
  { id: 'alg-3', title: 'Algebra tayyorgarlik 3', section: 'algebra', count: 50 },
  { id: 'alg-4', title: 'Algebra tayyorgarlik 4', section: 'algebra', count: 50 },
  { id: 'alg-5', title: 'Algebra tayyorgarlik 5', section: 'algebra', count: 50 },
  { id: 'geo-1', title: 'Geometriya tayyorgarlik 1', section: 'geometry', count: 50 },
  { id: 'geo-2', title: 'Geometriya tayyorgarlik 2', section: 'geometry', count: 50 },
  { id: 'geo-3', title: 'Geometriya tayyorgarlik 3', section: 'geometry', count: 50 },
  { id: 'geo-4', title: 'Geometriya tayyorgarlik 4', section: 'geometry', count: 50 },
  { id: 'geo-5', title: 'Geometriya tayyorgarlik 5', section: 'geometry', count: 50 }
];

export function buildWeeklyTestLesson(section = 'algebra', seed = Date.now()) {
  const isGeometry = section === 'geometry';
  const info = WEEKLY_TEST_SECTIONS.find((s) => s.section === section) || WEEKLY_TEST_SECTIONS[0];
  return buildBankLesson({
    id: isGeometry ? 'g9-weekly-geometry' : 'g9-weekly-algebra',
    title: info.title,
    subtitle: info.subtitle,
    sections: [{ topics: isGeometry ? GEOMETRY_TOPICS : ALGEBRA_TOPICS, count: 50 }],
    seed,
    xp: 100,
    tag: 'weekly'
  });
}

export function buildOptionalTestLesson(setId, seed = Date.now()) {
  const set = OPTIONAL_TEST_SETS.find((s) => s.id === setId);
  if (!set) return null;
  return buildBankLesson({
    id: `extra_${set.id}`,
    title: set.title,
    subtitle: `${set.count} savol • majburiy emas`,
    sections: [{ topics: set.section === 'algebra' ? ALGEBRA_TOPICS : GEOMETRY_TOPICS, count: set.count }],
    seed,
    xp: 50,
    tag: `extra_${set.id}`
  });
}

export function buildPrepTestLesson(setId, seed = Date.now()) {
  const set = PREP_TEST_SETS.find((s) => s.id === setId);
  if (!set) return null;
  return buildBankLesson({
    id: `prep_${set.id}`,
    title: set.title,
    subtitle: `${set.count} savol • tayyorgarlik`,
    sections: [{ topics: set.section === 'algebra' ? ALGEBRA_TOPICS : GEOMETRY_TOPICS, count: set.count }],
    seed,
    xp: 40,
    tag: `prep_${set.id}`
  });
}

// Xato qilingan mavzu bo‘yicha 25 ta yangi misol.
export function buildPracticeLesson(topicId, seed = Date.now(), count = 25) {
  const topic = getBankTopic(topicId);
  if (!topic) return null;
  return buildBankLesson({
    id: `practice_${topic.id}`,
    title: `Practice: ${topic.label}`,
    subtitle: `${count} savol • xato mavzusi bo‘yicha`,
    sections: [{ topics: [topic.id], count }],
    seed,
    xp: 40,
    tag: `practice_${topic.id}`
  });
}

// Tugatilgan darslar savollaridan test (eng ko‘pi 50 savol).
export function buildCompletedLessonsTest(units = [], completedLessons = [], seed = Date.now()) {
  const done = new Set(completedLessons || []);
  const pool = [];
  const seen = new Set();

  (units || []).forEach((unit) => {
    (unit.lessons || []).forEach((lesson) => {
      if (!done.has(lesson.id) || lesson.kind === 'theory') return;
      (lesson.questions || []).forEach((q) => {
        if (q.type !== EXERCISE_TYPES.SAT_MC) return;
        if (seen.has(q.id)) return;
        seen.add(q.id);
        pool.push(q);
      });
    });
  });

  if (!pool.length) return null;

  const rng = makeRng(seed);
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const picked = shuffled.slice(0, Math.min(50, shuffled.length));

  return {
    id: 'g9-completed',
    title: 'Tugatgan darslarimdan test',
    subtitle: `${picked.length} savol • siz yechgan darslardan`,
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: picked.length,
    xp: Math.max(20, picked.length * 2),
    questions: picked
  };
}

// Bitta bo‘lim (unit) savollaridan test: har fan uchun alohida.
export function buildUnitTestLesson(unit, seed = Date.now(), count = 10) {
  if (!unit) return null;
  const pool = [];
  const seen = new Set();
  (unit.lessons || []).forEach((lesson) => {
    if (lesson.kind === 'theory') return;
    (lesson.questions || []).forEach((q) => {
      if (q.type !== EXERCISE_TYPES.SAT_MC) return;
      if (seen.has(q.id)) return;
      seen.add(q.id);
      pool.push(q);
    });
  });
  if (!pool.length) return null;

  const rng = makeRng(seed);
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const picked = shuffled.slice(0, Math.min(count, shuffled.length));

  return {
    id: `unit_test_${unit.id}`,
    title: `${unit.unitLabel || unit.title} testi`,
    subtitle: `${picked.length} savol • test`,
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: picked.length,
    xp: Math.max(20, picked.length * 2),
    questions: picked
  };
}

// Bo‘limda nechta test savoli bor.
export function countUnitTestQuestions(unit) {
  const seen = new Set();
  (unit?.lessons || []).forEach((lesson) => {
    if (lesson.kind === 'theory') return;
    (lesson.questions || []).forEach((q) => {
      if (q.type === EXERCISE_TYPES.SAT_MC) seen.add(q.id);
    });
  });
  return seen.size;
}

export function countCompletedLessonQuestions(units = [], completedLessons = []) {
  const done = new Set(completedLessons || []);
  const seen = new Set();
  (units || []).forEach((unit) => {
    (unit.lessons || []).forEach((lesson) => {
      if (!done.has(lesson.id) || lesson.kind === 'theory') return;
      (lesson.questions || []).forEach((q) => {
        if (q.type === EXERCISE_TYPES.SAT_MC) seen.add(q.id);
      });
    });
  });
  return seen.size;
}
