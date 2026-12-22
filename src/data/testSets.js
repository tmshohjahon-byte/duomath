import { EXERCISE_TYPES } from '../types.js';
import { buildBankLesson, getBankTopic, bankTopicIds, makeRng } from './testBank.js';
import { buildGrade9TestLesson } from './grade9Tests.js';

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
  note: "Ready 50 questions. Each question has one correct answer (A–D)."
};

// Algebra va geometriya — alohida sahifa va alohida test.
export const WEEKLY_TEST_SECTIONS = [
  {
    section: 'algebra',
    title: "Algebra test",
    subtitle: "50 questions • algebra only"
  },
  {
    section: 'geometry',
    title: "Geometry test",
    subtitle: "50 questions • geometry only"
  }
];

export const QUARTER_TEST_INFO = {
  title: "Quarter test",
  subtitle: "Unit 1–6 • 50 mixed questions",
  note: "Preparation for the quarterly exam. Questions are updated on each attempt."
};

export const OPTIONAL_TEST_SETS = [
  { id: 'alg-1', title: "Additional set A1", section: 'algebra', count: 50 },
  { id: 'alg-2', title: "Additional set A2", section: 'algebra', count: 50 },
  { id: 'alg-3', title: "Additional set A3", section: 'algebra', count: 50 },
  { id: 'geo-1', title: "Additional set G1", section: 'geometry', count: 50 },
  { id: 'geo-2', title: "Additional set G2", section: 'geometry', count: 50 },
  { id: 'geo-3', title: "Add-on kit G3", section: 'geometry', count: 50 }
];

export const PREP_TEST_SETS = [
  { id: 'alg-1', title: "Algebra preparation 1", section: 'algebra', count: 50 },
  { id: 'alg-2', title: "Algebra preparation 2", section: 'algebra', count: 50 },
  { id: 'alg-3', title: "Algebra preparation 3", section: 'algebra', count: 50 },
  { id: 'alg-4', title: "Algebra preparation 4", section: 'algebra', count: 50 },
  { id: 'alg-5', title: "Algebra preparation 5", section: 'algebra', count: 50 },
  { id: 'geo-1', title: "Preparation of geometry 1", section: 'geometry', count: 50 },
  { id: 'geo-2', title: "Preparation of geometry 2", section: 'geometry', count: 50 },
  { id: 'geo-3', title: "Preparation of geometry 3", section: 'geometry', count: 50 },
  { id: 'geo-4', title: "Preparation of geometry 4", section: 'geometry', count: 50 },
  { id: 'geo-5', title: "Preparation of geometry 5", section: 'geometry', count: 50 }
];

// Algebra va geometriya testlari — tayyor 50 savollik varaqdan (grade9Tests.js).
export function buildWeeklyTestLesson(section = 'algebra') {
  return buildGrade9TestLesson(section);
}

export function buildOptionalTestLesson(setId, seed = Date.now()) {
  const set = OPTIONAL_TEST_SETS.find((s) => s.id === setId);
  if (!set) return null;
  return buildBankLesson({
    id: `extra_${set.id}`,
    title: set.title,
    subtitle: `${set.count} question • optional`,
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
    subtitle: `${set.count} question • preparation`,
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
    subtitle: `${count} question • on the topic of error`,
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
    title: "A test from my finished lessons",
    subtitle: `${picked.length} question • from the lessons you have solved`,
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
    title: `${unit.unitLabel || unit.title} test`,
    subtitle: `${picked.length} question • test`,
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

// Chorak test: Unit 1–6 kitob misollaridan 50 ta aralash savol.
export function buildQuarterTestLesson(units = [], seed = Date.now(), count = 50) {
  const pool = [];
  const seen = new Set();
  (units || []).forEach((unit) => {
    (unit?.lessons || []).forEach((lesson) => {
      if (lesson.kind === 'theory') return;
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
  const picked = shuffled.slice(0, Math.min(count, shuffled.length));

  return {
    id: 'quarter_test',
    title: "Quarter test",
    subtitle: `${picked.length} question • Unit 1–6 mixed`,
    kind: 'chest',
    isTest: true,
    forgiving: true,
    sessionSize: picked.length,
    xp: 100,
    questions: picked
  };
}

// Chorak test hovuzida nechta savol bor (Unit 1–6).
export function countQuarterTestPool(units = []) {
  const seen = new Set();
  (units || []).forEach((unit) => {
    (unit?.lessons || []).forEach((lesson) => {
      if (lesson.kind === 'theory') return;
      (lesson.questions || []).forEach((q) => {
        if (q.type === EXERCISE_TYPES.SAT_MC) seen.add(q.id);
      });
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
