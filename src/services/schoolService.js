// Maktab rejimi uchun ma'lumot xizmati: baholar, uy ishlari, fanlar.
// Hammasi brauzerda (localStorage) saqlanadi: duomath:school:<userId>
import { DEFAULT_SCHOOL_SUBJECTS, makeSubjectId, normalizeSubjectName } from '../data/schoolSubjects.js';

const schoolKey = (userId) => `duomath:school:${userId}`;

function pad(n) {
  return String(n).padStart(2, '0');
}

export function toISODate(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function todayISO() {
  return toISODate(new Date());
}

function emptyState() {
  return { subjects: DEFAULT_SCHOOL_SUBJECTS.map((s) => ({ ...s })), grades: [], homework: [] };
}

export function loadSchool(userId) {
  if (!userId) return emptyState();
  try {
    const raw = localStorage.getItem(schoolKey(userId));
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    return {
      subjects:
        Array.isArray(parsed?.subjects) && parsed.subjects.length > 0
          ? parsed.subjects
          : DEFAULT_SCHOOL_SUBJECTS.map((s) => ({ ...s })),
      grades: Array.isArray(parsed?.grades) ? parsed.grades : [],
      homework: Array.isArray(parsed?.homework) ? parsed.homework : []
    };
  } catch (err) {
    console.error("School information not read:", err);
    return emptyState();
  }
}

export function saveSchool(userId, data) {
  if (!userId) return;
  try {
    localStorage.setItem(schoolKey(userId), JSON.stringify(data));
  } catch (err) {
    console.error("School information not saved:", err);
  }
}

export function average(list) {
  if (!Array.isArray(list) || list.length === 0) return 0;
  return list.reduce((sum, n) => sum + Number(n || 0), 0) / list.length;
}

// Bir kunda bir fandan bitta baho: eski baho almashtiriladi.
export function setGrade(data, { date, subjectId, grade }) {
  const day = date || todayISO();
  const value = Math.max(2, Math.min(5, Number(grade)));
  const rest = data.grades.filter((g) => !(g.date === day && g.subjectId === subjectId));
  return {
    ...data,
    grades: [...rest, { id: `${day}_${subjectId}`, date: day, subjectId, grade: value }]
  };
}

export function removeGrade(data, id) {
  return { ...data, grades: data.grades.filter((g) => g.id !== id) };
}

export function addHomework(data, { subjectId, title, due }) {
  const text = String(title || '').trim();
  if (!text) return data;
  return {
    ...data,
    homework: [
      ...data.homework,
      {
        id: `hw-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        subjectId,
        title: text,
        due: due || todayISO(),
        done: false,
        createdAt: todayISO()
      }
    ]
  };
}

export function toggleHomework(data, id) {
  return {
    ...data,
    homework: data.homework.map((h) => (h.id === id ? { ...h, done: !h.done } : h))
  };
}

export function removeHomework(data, id) {
  return { ...data, homework: data.homework.filter((h) => h.id !== id) };
}

export function addSubject(data, name) {
  const name2 = String(name || '').trim();
  if (!name2) return data;
  const same = data.subjects.some((s) => normalizeSubjectName(s.name) === normalizeSubjectName(name2));
  if (same) return data;
  let id = makeSubjectId(name2);
  if (data.subjects.some((s) => s.id === id)) id = `${id}-${Date.now()}`;
  return { ...data, subjects: [...data.subjects, { id, name: name2 }] };
}

// Fan o'chiriladi; eski baholar va uy ishlari ro'yxatda qoladi.
export function removeSubject(data, id) {
  return { ...data, subjects: data.subjects.filter((s) => s.id !== id) };
}

export function monthRange(date = new Date()) {
  const from = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-01`;
  const to = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-31`;
  return { from, to };
}

// O'quv choragi: sent–noy, dek–fev, mar–may, iyun–avg.
export function quarterRange(date = new Date()) {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  if (m >= 9 && m <= 11) return { from: `${y}-09-01`, to: `${y}-11-30` };
  if (m === 12) return { from: `${y}-12-01`, to: `${y + 1}-02-28` };
  if (m <= 2) return { from: `${y - 1}-12-01`, to: `${y}-02-28` };
  if (m <= 5) return { from: `${y}-03-01`, to: `${y}-05-31` };
  return { from: `${y}-06-01`, to: `${y}-08-31` };
}

function gradesInRange(grades, range) {
  return grades.filter((g) => (!range?.from || g.date >= range.from) && (!range?.to || g.date <= range.to));
}

export function gpaForRange(data, range) {
  return average(gradesInRange(data.grades, range).map((g) => g.grade));
}

// Har fan bo'yicha o'rtacha baho. Sust fan birinchi turadi.
export function subjectStats(data, range = null) {
  const rows = data.subjects.map((subject) => {
    const list = gradesInRange(data.grades, range).filter((g) => g.subjectId === subject.id);
    return {
      id: subject.id,
      name: subject.name,
      avg: average(list.map((g) => g.grade)),
      count: list.length
    };
  });
  return rows
    .filter((row) => row.count > 0)
    .sort((a, b) => a.avg - b.avg || b.count - a.count);
}

export const SchoolService = {
  loadSchool,
  saveSchool,
  setGrade,
  removeGrade,
  addHomework,
  toggleHomework,
  removeHomework,
  addSubject,
  removeSubject,
  subjectStats,
  gpaForRange,
  monthRange,
  quarterRange,
  todayISO,
  average
};
