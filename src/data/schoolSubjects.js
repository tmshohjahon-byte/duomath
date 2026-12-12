// Maktab rejimi: standart fanlar ro'yxati va fan -> ilova mavzusi bog'lanishi.
// O'quvchi o'zi fan qo'shishi va o'chirishi mumkin (SchoolService).

export const DEFAULT_SCHOOL_SUBJECTS = [
  { id: 'tarix', name: 'Tarix' },
  { id: 'tarbiya', name: 'Tarbiya' },
  { id: 'rus-tili', name: 'Rus tili' },
  { id: 'ona-tili', name: 'Ona tili' },
  { id: 'matematika', name: 'Matematika' },
  { id: 'kimyo', name: 'Kimyo' },
  { id: 'kamondan-oq-otish', name: "Kamondan o'q otish" },
  { id: 'it', name: 'IT' },
  { id: 'ingliz-tili', name: 'Ingliz tili' },
  { id: 'fizika', name: 'Fizika' },
  { id: 'biologiya', name: 'Biologiya' },
  { id: 'arab-tili', name: 'Arab tili' }
];

// Fan nomi -> ilovadagi mavzu (topic) va darslik bor-yo'qligi.
const LINKS = {
  matematika: { topicId: 'math-algebra', hasLessons: true },
  algebra: { topicId: 'math-algebra', hasLessons: true },
  geometriya: { topicId: 'math-geometry', hasLessons: false },
  'ingliz tili': { topicId: 'en-a2-registon', hasLessons: true },
  english: { topicId: 'en-a2-registon', hasLessons: true },
  biologiya: { topicId: 'bio-9-sinf', hasLessons: true }
};

export function normalizeSubjectName(name) {
  return String(name || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

// Fan uchun ilovadagi mavzuni topadi. Topilmasa null.
export function getSubjectLink(name) {
  return LINKS[normalizeSubjectName(name)] || null;
}

export function makeSubjectId(name) {
  const base = normalizeSubjectName(name)
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
  return base || `fan-${Date.now()}`;
}
