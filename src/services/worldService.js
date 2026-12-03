// Multi-World Progression, Gate/Jump Exam Builder & Lazy Bundle Loader
import { EXERCISE_TYPES } from '../types.js';
import { getTashkentDateParts } from '../data/trophyCatalog.js';
import { shuffleArray } from './lessonService.js';

let world2LoadPromise = null;
let pro30LoadPromise = null;
const WEEKLY_EXAM_STORAGE_KEY = 'duomath_weekly_exam_attempts_v1';
const WEEKLY_EXAM_DURATION_MS = 5 * 60 * 60 * 1000; // 5 soat ochiq oyna

function formatExamCountdownMs(ms) {
  const safe = Math.max(0, ms);
  const totalMinutes = Math.floor(safe / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;
  if (days > 0) return `${days} kun ${hours} soat ${mins} daqiqa`;
  if (hours > 0) return `${hours} soat ${mins} daqiqa`;
  return `${Math.max(1, mins)} daqiqa`;
}

export const WORLD1_INFO = {
  id: 1,
  badge: 'ASOSIY BO‘LIM',
  title: 'Algebra Asoslari',
  subtitle: 'Qavslar, tenglamalar, darajalar va ko‘phadlar',
  totalLessons: 45
};

export const WORLD2_INFO = {
  id: 2,
  badge: 'ILG‘OR BO‘LIM',
  title: 'Chuqur Algebra & SAT Pro',
  subtitle: 'Kublar, kvadratlar ayirmasi, guruhlash va kasrlar',
  totalLessons: 30,
  firstLessonId: '8-1',
  unitsPreview: [
    'Unit 8: Ikkihadning Kubi (a ± b)³',
    'Unit 9: Kvadratlar Ayirmasi a² - b²',
    'Unit 10: Kublar Yig‘indisi & Ayirmasi a³ ± b³',
    'Unit 11: Murakkab Soddalashtirish & Guruhlash',
    'Unit 12: Algebraik Kasrlar Bilan Amallar'
  ]
};

export const PRO30_INFO = {
  id: 3,
  badge: 'HAFTALIK • 5 SOAT',
  title: '9 AB Pro Haftalik Imtihon',
  subtitle: 'Har yakshanba 19:00–00:00 (5 soat) • Anti-Cheat faol',
  totalLessons: 4
};

const EXAM_OPTION_LABELS = ['A', 'B', 'C', 'D'];

export const WorldService = {
  isWorld2Unlocked(profile) {
    if (!profile) return false;
    const unlocked = Array.isArray(profile.unlockedLessons) ? profile.unlockedLessons : [];
    const completed = Array.isArray(profile.completedLessons) ? profile.completedLessons : [];
    return (
      unlocked.includes('w2-unlock') ||
      unlocked.includes('8-1') ||
      completed.includes('w1-gate') ||
      completed.includes('w1-jump')
    );
  },

  hasWorld2Mistakes(profile) {
    const bank = Array.isArray(profile?.mistakesBank) ? profile.mistakesBank : [];
    return bank.some(item => /^(8|9|10|11|12)-/.test(String(item?.lessonId || '')));
  },

  hasPro30Mistakes(profile) {
    const bank = Array.isArray(profile?.mistakesBank) ? profile.mistakesBank : [];
    return bank.some(item => /^pro-/.test(String(item?.lessonId || '')));
  },

  getPro30Stats(pro30Units = [], profile = null) {
    const lessonIds = pro30Units.flatMap(u => (u.lessons || []).map(l => l.id));
    const lessonSet = new Set(lessonIds);
    const completed = Array.isArray(profile?.completedLessons) ? profile.completedLessons : [];
    const doneCount = completed.filter(id => lessonSet.has(id)).length;
    return {
      totalCount: lessonIds.length || PRO30_INFO.totalLessons,
      doneCount
    };
  },

  // Haftalik 5 soatlik imtihon oynasi (Toshkent vaqti bilan har yakshanba 19:00 dan 00:00 gacha)
  getWeeklyExamWindowStatus(nowMs = Date.now()) {
    const { year, month, date, isoDay, weekKey, uzMs } = getTashkentDateParts(nowMs);
    const daysUntilNextMonday = 8 - isoDay;
    const nextMondayUzMs = Date.UTC(year, month, date + daysUntilNextMonday, 0, 0, 0);
    const windowStartUzMs = nextMondayUzMs - WEEKLY_EXAM_DURATION_MS; // Sunday 19:00 UTC+5

    const isOpen = uzMs >= windowStartUzMs && uzMs < nextMondayUzMs;
    const opensInMs = Math.max(0, windowStartUzMs - uzMs);
    const closesInMs = Math.max(0, nextMondayUzMs - uzMs);

    return {
      isOpen,
      weekKey,
      windowLabel: 'Har yakshanba 19:00 – 00:00 (Toshkent vaqti • 5 soat)',
      opensInMs,
      opensInText: formatExamCountdownMs(opensInMs),
      closesInMs,
      closesInText: formatExamCountdownMs(closesInMs)
    };
  },

  loadWeeklyExamAttempts() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return {};
      const raw = window.localStorage.getItem(WEEKLY_EXAM_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  },

  getWeeklyExamMarkerId(weekKey, lessonId, status = 'kicked') {
    return `wexam_${status}_${weekKey}_${lessonId}`;
  },

  getWeeklyExamLessonLock(profile, weekKey, lessonId) {
    const completed = Array.isArray(profile?.completedLessons) ? profile.completedLessons : [];
    if (completed.includes(this.getWeeklyExamMarkerId(weekKey, lessonId, 'kicked'))) {
      return { status: 'kicked', reason: 'Sayt/tabdan chiqqani uchun chetlatilgan' };
    }
    if (completed.includes(this.getWeeklyExamMarkerId(weekKey, lessonId, 'done'))) {
      return { status: 'completed', reason: 'Ushbu haftada topshirilgan' };
    }
    const attempts = this.loadWeeklyExamAttempts();
    const userKey = `${profile?.id || 'local'}:${weekKey}:${lessonId}`;
    return attempts[userKey] || null;
  },

  recordWeeklyExamAttempt(profileId, weekKey, lessonId, payload = {}) {
    const attempts = this.loadWeeklyExamAttempts();
    const userKey = `${profileId || 'local'}:${weekKey}:${lessonId}`;
    attempts[userKey] = {
      ...payload,
      weekKey,
      lessonId,
      recordedAt: new Date().toISOString()
    };
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(WEEKLY_EXAM_STORAGE_KEY, JSON.stringify(attempts));
      }
    } catch {
      // Ignore quota errors
    }
    return attempts;
  },

  getLoadedPro30Units() {
    if (typeof window !== 'undefined' && Array.isArray(window.__DUOMATH_PRO30_UNITS__)) {
      return window.__DUOMATH_PRO30_UNITS__;
    }
    return null;
  },

  async loadPro30Units() {
    const cached = this.getLoadedPro30Units();
    if (cached) return cached;
    if (typeof document === 'undefined') return [];

    if (!pro30LoadPromise) {
      pro30LoadPromise = new Promise((resolve, reject) => {
        const existing = document.querySelector('script[data-duomath-world="pro30"]');
        if (existing && window.__DUOMATH_PRO30_UNITS__) {
          resolve(window.__DUOMATH_PRO30_UNITS__);
          return;
        }

        const script = document.createElement('script');
        script.src = 'dist/pro30.js';
        script.async = true;
        script.dataset.duomathWorld = 'pro30';

        const timer = setTimeout(() => {
          pro30LoadPromise = null;
          reject(new Error("Pro test faylini yuklash vaqti tugadi. Qayta urining."));
        }, 15000);

        script.onload = () => {
          clearTimeout(timer);
          if (Array.isArray(window.__DUOMATH_PRO30_UNITS__)) {
            resolve(window.__DUOMATH_PRO30_UNITS__);
          } else {
            pro30LoadPromise = null;
            reject(new Error("Pro test ma’lumotlari topilmadi."));
          }
        };

        script.onerror = () => {
          clearTimeout(timer);
          pro30LoadPromise = null;
          script.remove();
          reject(new Error("Pro test fayli (dist/pro30.js) yuklanmadi."));
        };

        document.body.appendChild(script);
      });
    }

    return pro30LoadPromise;
  },

  getWorld1Stats(world1Units = [], profile = null) {
    const lessonIds = world1Units.flatMap(u => (u.lessons || []).map(l => l.id));
    const lessonSet = new Set(lessonIds);
    const completed = Array.isArray(profile?.completedLessons) ? profile.completedLessons : [];
    const doneCount = completed.filter(id => lessonSet.has(id)).length;
    const totalCount = lessonIds.length;
    return {
      totalCount,
      doneCount,
      remainingCount: Math.max(0, totalCount - doneCount),
      allLessonsDone: totalCount > 0 && doneCount >= totalCount
    };
  },

  getWorld2Stats(world2Units = [], profile = null) {
    const lessonIds = world2Units.flatMap(u => (u.lessons || []).map(l => l.id));
    const lessonSet = new Set(lessonIds);
    const completed = Array.isArray(profile?.completedLessons) ? profile.completedLessons : [];
    const doneCount = completed.filter(id => lessonSet.has(id)).length;
    return {
      totalCount: lessonIds.length || WORLD2_INFO.totalLessons,
      doneCount
    };
  },

  getLoadedWorld2Units() {
    if (typeof window !== 'undefined' && Array.isArray(window.__DUOMATH_WORLD2_UNITS__)) {
      return window.__DUOMATH_WORLD2_UNITS__;
    }
    return null;
  },

  async loadWorld2Units() {
    const cached = this.getLoadedWorld2Units();
    if (cached) return cached;
    if (typeof document === 'undefined') return [];

    if (!world2LoadPromise) {
      world2LoadPromise = new Promise((resolve, reject) => {
        const existing = document.querySelector('script[data-duomath-world="2"]');
        if (existing && window.__DUOMATH_WORLD2_UNITS__) {
          resolve(window.__DUOMATH_WORLD2_UNITS__);
          return;
        }

        const script = document.createElement('script');
        script.src = 'dist/world2.js';
        script.async = true;
        script.dataset.duomathWorld = '2';

        const timer = setTimeout(() => {
          world2LoadPromise = null;
          reject(new Error("Bo‘lim faylini yuklash vaqti tugadi. Internetni tekshirib qayta urining."));
        }, 15000);

        script.onload = () => {
          clearTimeout(timer);
          if (Array.isArray(window.__DUOMATH_WORLD2_UNITS__)) {
            resolve(window.__DUOMATH_WORLD2_UNITS__);
          } else {
            world2LoadPromise = null;
            reject(new Error("Bo‘lim ma’lumotlari topilmadi."));
          }
        };

        script.onerror = () => {
          clearTimeout(timer);
          world2LoadPromise = null;
          script.remove();
          reject(new Error("Bo‘lim fayli (dist/world2.js) yuklanmadi. Qayta urinib ko‘ring."));
        };

        document.body.appendChild(script);
      });
    }

    return world2LoadPromise;
  },

  prepareExamQuestions(rawList) {
    return shuffleArray(rawList).map(q => {
      if (q.type === EXERCISE_TYPES.SAT_MC && Array.isArray(q.options)) {
        const shuffledOpts = shuffleArray(q.options).map((opt, idx) => ({
          ...opt,
          label: EXAM_OPTION_LABELS[idx] || String(idx + 1)
        }));
        return { ...q, options: shuffledOpts };
      }
      if (q.type === EXERCISE_TYPES.FORMULA_BUILDER && Array.isArray(q.tokens)) {
        return { ...q, tokens: shuffleArray(q.tokens) };
      }
      return { ...q };
    });
  },

  buildWorld1ExamSession(world1Units = [], mode = 'jump') {
    const picked = [];
    const seenIds = new Set();

    // Pick at least 1 strong non-glossary question from each of Units 1–7
    world1Units.forEach(unit => {
      const pool = (unit.lessons || [])
        .flatMap(l => l.questions || [])
        .filter(q => q.type === EXERCISE_TYPES.SAT_MC || q.type === EXERCISE_TYPES.FORMULA_BUILDER);
      if (pool.length > 0) {
        const chosen = shuffleArray(pool)[0];
        picked.push(chosen);
        seenIds.add(chosen.id);
      }
    });

    // Top up to 10 questions cleanly across all of World 1 (favoring harder Units 4–7)
    const remainingPool = shuffleArray(
      world1Units
        .flatMap((u, idx) =>
          (u.lessons || []).flatMap(l =>
            (l.questions || []).map(q => ({ q, weight: idx }))
          )
        )
        .filter(item =>
          !seenIds.has(item.q.id) &&
          (item.q.type === EXERCISE_TYPES.SAT_MC || item.q.type === EXERCISE_TYPES.FORMULA_BUILDER)
        )
    );

    for (const item of remainingPool) {
      if (picked.length >= 10) break;
      seenIds.add(item.q.id);
      picked.push(item.q);
    }

    const questions = this.prepareExamQuestions(picked);
    const isJump = mode === 'jump';

    const lesson = {
      id: isJump ? 'w1-jump' : 'w1-gate',
      title: isJump
        ? 'Tezkor Sakrash Testi (10/10)'
        : 'Algebra Asoslari Yakuniy Sinovi',
      kind: 'chest',
      xp: isJump ? 80 : 100,
      gemsReward: isJump ? 50 : 60,
      examMode: mode,
      passRequired: isJump ? questions.length : Math.min(questions.length, 8),
      questions
    };

    return {
      lesson,
      questions,
      examMode: mode
    };
  }
};
