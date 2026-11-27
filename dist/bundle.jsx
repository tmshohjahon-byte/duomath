// ==========================================
// DuoMath Application Standalone Bundle
// Generated automatically by build.py
// ==========================================
const { useState, useEffect, useRef, Component, useMemo, useCallback } = React;

// ==========================================
// Module: src/types.js
// ==========================================
// Exercise Types and UI Constants
const EXERCISE_TYPES = {
  SAT_MC: 'sat_mc',
  GLOSSARY_MATCH: 'glossary_match',
  FORMULA_BUILDER: 'formula_builder'
};

const COLORS = {
  GREEN: '#58cc02',
  GREEN_DARK: '#46a302',
  BLUE: '#1cb0f6',
  BLUE_DARK: '#1899d6',
  RED: '#ff4b4b',
  RED_DARK: '#ea2b2b',
  YELLOW: '#ffc800',
  YELLOW_DARK: '#e6a800',
  PURPLE: '#ce82ff',
  PURPLE_DARK: '#a559d9',
  GRAY: '#e5e5e5',
  GRAY_DARK: '#afafaf'
};


// ==========================================
// Module: src/services/audioService.js
// ==========================================
// Web Audio API Synthesizer - Zero External Audio Dependencies
class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.ctx = new AudioContext();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Duolingo positive chord chime: C5 -> E5 -> G5 -> C6
  playCorrect() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.18, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.4);
    });
  }

  // Soft thud / error buzz
  playIncorrect() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.3);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  }

  // Button pop / card selection
  playPop() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.06);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  // Lesson victory fanfare
  playFanfare() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const chords = [
      [523.25, 659.25, 783.99],
      [587.33, 739.99, 880.00],
      [659.25, 830.61, 987.77],
      [1046.5, 1318.5, 1567.98]
    ];
    chords.forEach((chord, cIdx) => {
      chord.forEach(freq => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + cIdx * 0.15);
        gain.gain.setValueAtTime(0.15, now + cIdx * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, now + cIdx * 0.15 + 0.45);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + cIdx * 0.15);
        osc.stop(now + cIdx * 0.15 + 0.5);
      });
    });
  }
}

const sound = new SoundFX();


// ==========================================
// Module: src/services/backendService.js
// ==========================================
// Cloud (Supabase Auth + PostgreSQL) & Secure Local Demo Backend Service

const LOCAL_ACCOUNTS_KEY = 'duomath_auth_accounts_v1';
const LOCAL_PROFILES_KEY = 'duomath_auth_profiles_v1';
const LOCAL_SESSION_KEY = 'duomath_auth_session_v1';

let supabaseClientCache = null;

function getEnvConfig() {
  const env = (typeof window !== 'undefined' && window.__ENV__) || {};
  const url = String(env.SUPABASE_URL || '').trim();
  const anonKey = String(env.SUPABASE_ANON_KEY || '').trim();
  const isValid =
    Boolean(url && anonKey) &&
    !url.includes('your-project-id') &&
    !anonKey.includes('your-supabase-anon');
  return { url, anonKey, isValid };
}

function getTodayISODate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayISODate() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function computeClientStreak(lastActiveDate, currentStreak) {
  const today = getTodayISODate();
  const yesterday = getYesterdayISODate();
  if (!lastActiveDate) return Math.max(1, Number(currentStreak || 1));
  if (lastActiveDate === today) return Math.max(1, Number(currentStreak || 1));
  if (lastActiveDate === yesterday) return Math.max(1, Number(currentStreak || 0)) + 1;
  return 1;
}

function normalizeProfile(raw, emailFallback = '') {
  if (!raw) return null;
  return {
    id: raw.id,
    name: raw.name || "O'quvchi",
    email: emailFallback || raw.email || '',
    avatar: raw.avatar || '🦊',
    xp: Number(raw.xp ?? 0),
    gems: Number(raw.gems ?? 50),
    hearts: Number(raw.hearts ?? 5),
    streak: Number(raw.streak ?? 1),
    lastActiveDate: raw.last_active_date || raw.lastActiveDate || getTodayISODate(),
    unlockedLessons: Array.isArray(raw.unlocked_lessons)
      ? raw.unlocked_lessons
      : Array.isArray(raw.unlockedLessons)
      ? raw.unlockedLessons
      : ['1-1'],
    completedLessons: Array.isArray(raw.completed_lessons)
      ? raw.completed_lessons
      : Array.isArray(raw.completedLessons)
      ? raw.completedLessons
      : [],
    recentQuestions: raw.recent_questions || raw.recentQuestions || {},
    mistakesBank: Array.isArray(raw.mistakes_bank)
      ? raw.mistakes_bank
      : Array.isArray(raw.mistakesBank)
      ? raw.mistakesBank
      : []
  };
}

function toDbFields(patch) {
  const db = {};
  if (patch.name !== undefined) db.name = patch.name;
  if (patch.avatar !== undefined) db.avatar = patch.avatar;
  if (patch.xp !== undefined) db.xp = Math.max(0, Number(patch.xp));
  if (patch.gems !== undefined) db.gems = Math.max(0, Number(patch.gems));
  if (patch.hearts !== undefined) db.hearts = Math.min(5, Math.max(0, Number(patch.hearts)));
  if (patch.streak !== undefined) db.streak = Math.max(0, Number(patch.streak));
  if (patch.lastActiveDate !== undefined) db.last_active_date = patch.lastActiveDate;
  if (patch.unlockedLessons !== undefined) db.unlocked_lessons = patch.unlockedLessons;
  if (patch.completedLessons !== undefined) db.completed_lessons = patch.completedLessons;
  if (patch.recentQuestions !== undefined) db.recent_questions = patch.recentQuestions;
  if (patch.mistakesBank !== undefined) db.mistakes_bank = patch.mistakesBank;
  return db;
}

function randomSalt() {
  const arr = new Uint8Array(16);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password, salt) {
  const input = `${salt}:${password}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const bytes = new TextEncoder().encode(input);
    const digest = await window.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback salted hash when crypto.subtle is unavailable on non-HTTPS LAN origins
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function translateAuthError(err) {
  const msg = String(err?.message || err || '');
  const lower = msg.toLowerCase();
  if (lower.includes('invalid login credentials')) return "Gmail yoki parol noto‘g‘ri.";
  if (lower.includes('email not confirmed')) return "Gmail manzilingiz hali tasdiqlanmagan. Pochtani tekshiring.";
  if (lower.includes('already registered') || lower.includes('user already exists')) {
    return "Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan.";
  }
  if (lower.includes('password should be at least')) {
    return "Parol kamida 6 ta belgidan iborat bo‘lishi kerak.";
  }
  if (lower.includes('unable to validate email')) {
    return "To‘g‘ri Gmail/email manzilini kiriting.";
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return "Juda ko‘p urinish. Biroz kutib qayta urining.";
  }
  return msg || "Kutilmagan xatolik yuz berdi.";
}

function getSupabaseClient() {
  const { url, anonKey, isValid } = getEnvConfig();
  if (!isValid || typeof window === 'undefined' || !window.supabase?.createClient) {
    return null;
  }
  if (!supabaseClientCache) {
    supabaseClientCache = window.supabase.createClient(url, anonKey);
  }
  return supabaseClientCache;
}

async function ensureSupabaseProfileRow(client, user, fallbackMeta = {}) {
  const { data: existing, error: selErr } = await client
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (existing && !selErr) {
    return existing;
  }

  const name =
    fallbackMeta.name ||
    user.user_metadata?.name ||
    (user.email ? user.email.split('@')[0] : "O'quvchi");
  const avatar = fallbackMeta.avatar || user.user_metadata?.avatar || '🦊';

  const { data: inserted, error: insErr } = await client
    .from('profiles')
    .upsert(
      {
        id: user.id,
        name,
        avatar,
        xp: 0,
        gems: 50,
        hearts: 5,
        streak: 1,
        last_active_date: getTodayISODate(),
        unlocked_lessons: ['1-1'],
        completed_lessons: [],
        recent_questions: {},
        mistakes_bank: []
      },
      { onConflict: 'id' }
    )
    .select('*')
    .single();

  if (insErr) throw insErr;
  return inserted;
}

async function syncSupabaseDailyStreak(client, user) {
  await ensureSupabaseProfileRow(client, user);
  const { data: rpcRow, error: rpcErr } = await client.rpc('touch_daily_streak');
  if (!rpcErr && rpcRow) {
    return normalizeProfile(rpcRow, user.email || '');
  }
  // Fallback if SQL RPC hasn't been deployed yet
  const row = await ensureSupabaseProfileRow(client, user);
  const nextStreak = computeClientStreak(row.last_active_date, row.streak);
  const today = getTodayISODate();
  if (row.last_active_date !== today || row.streak !== nextStreak) {
    const { data: upd } = await client
      .from('profiles')
      .update({ streak: nextStreak, last_active_date: today })
      .eq('id', user.id)
      .select('*')
      .single();
    if (upd) return normalizeProfile(upd, user.email || '');
  }
  return normalizeProfile(row, user.email || '');
}

const BackendService = {
  isCloudConfigured() {
    return Boolean(getSupabaseClient());
  },

  async getCurrentSessionProfile() {
    const client = getSupabaseClient();
    if (client) {
      const { data: { session }, error } = await client.auth.getSession();
      if (error || !session?.user) return null;
      return await syncSupabaseDailyStreak(client, session.user);
    }

    // Secure Local Demo Mode fallback (only when .env keys are not provided)
    const sess = readJsonStorage(LOCAL_SESSION_KEY, null);
    if (!sess?.userId) return null;
    const profiles = readJsonStorage(LOCAL_PROFILES_KEY, {});
    const row = profiles[sess.userId];
    if (!row) return null;

    const today = getTodayISODate();
    const nextStreak = computeClientStreak(row.last_active_date, row.streak);
    if (row.last_active_date !== today || row.streak !== nextStreak) {
      row.streak = nextStreak;
      row.last_active_date = today;
      profiles[sess.userId] = row;
      writeJsonStorage(LOCAL_PROFILES_KEY, profiles);
    }
    return normalizeProfile(row, sess.email || '');
  },

  async register({ name, email, password, avatar = '🦊' }) {
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (cleanName.length < 2) {
      throw new Error("Ism kamida 2 ta harfdan iborat bo‘lishi kerak.");
    }
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      throw new Error("To‘g‘ri Gmail/email manzilini kiriting.");
    }
    if (!password || password.length < 6) {
      throw new Error("Parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
    }

    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { name: cleanName, avatar }
        }
      });
      if (error) throw new Error(translateAuthError(error));
      if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        throw new Error("Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan.");
      }
      if (!data?.session || !data?.user) {
        return { needsEmailConfirmation: true, email: cleanEmail, profile: null };
      }
      await ensureSupabaseProfileRow(client, data.user, { name: cleanName, avatar });
      const profile = await syncSupabaseDailyStreak(client, data.user);
      return { needsEmailConfirmation: false, profile };
    }

    // Local Demo Fallback
    const accounts = readJsonStorage(LOCAL_ACCOUNTS_KEY, {});
    if (accounts[cleanEmail]) {
      throw new Error("Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan.");
    }

    const userId = `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const salt = randomSalt();
    const passwordHash = await hashPassword(password, salt);

    accounts[cleanEmail] = {
      id: userId,
      email: cleanEmail,
      name: cleanName,
      avatar,
      salt,
      passwordHash
    };
    writeJsonStorage(LOCAL_ACCOUNTS_KEY, accounts);

    const profiles = readJsonStorage(LOCAL_PROFILES_KEY, {});
    profiles[userId] = {
      id: userId,
      name: cleanName,
      avatar,
      xp: 0,
      gems: 50,
      hearts: 5,
      streak: 1,
      last_active_date: getTodayISODate(),
      unlocked_lessons: ['1-1'],
      completed_lessons: [],
      recent_questions: {},
      mistakes_bank: []
    };
    writeJsonStorage(LOCAL_PROFILES_KEY, profiles);
    writeJsonStorage(LOCAL_SESSION_KEY, { userId, email: cleanEmail });

    return {
      needsEmailConfirmation: false,
      profile: normalizeProfile(profiles[userId], cleanEmail)
    };
  },

  async login({ email, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new Error("Gmail manzilini kiriting.");
    }
    if (!password) {
      throw new Error("Parolni kiriting.");
    }

    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client.auth.signInWithPassword({
        email: cleanEmail,
        password
      });
      if (error) throw new Error(translateAuthError(error));
      if (!data?.user) throw new Error("Kirishda xatolik yuz berdi.");
      return await syncSupabaseDailyStreak(client, data.user);
    }

    // Local Demo Fallback
    const accounts = readJsonStorage(LOCAL_ACCOUNTS_KEY, {});
    const account = accounts[cleanEmail];
    if (!account) {
      throw new Error("Gmail yoki parol noto‘g‘ri.");
    }
    const checkHash = await hashPassword(password, account.salt);
    if (checkHash !== account.passwordHash) {
      throw new Error("Gmail yoki parol noto‘g‘ri.");
    }

    writeJsonStorage(LOCAL_SESSION_KEY, { userId: account.id, email: cleanEmail });
    return await this.getCurrentSessionProfile();
  },

  async logout() {
    const client = getSupabaseClient();
    if (client) {
      await client.auth.signOut();
    } else {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    }
  },

  async updateProfile(profileId, patch) {
    if (!profileId) return null;
    const dbPatch = toDbFields(patch);
    const client = getSupabaseClient();

    if (client) {
      const { data, error } = await client
        .from('profiles')
        .update(dbPatch)
        .eq('id', profileId)
        .select('*')
        .single();
      if (error) {
        console.error('Supabase profile update failed:', error);
        return null;
      }
      return normalizeProfile(data);
    }

    const profiles = readJsonStorage(LOCAL_PROFILES_KEY, {});
    const existing = profiles[profileId];
    if (!existing) return null;
    const updated = { ...existing, ...dbPatch };
    profiles[profileId] = updated;
    writeJsonStorage(LOCAL_PROFILES_KEY, profiles);
    const sess = readJsonStorage(LOCAL_SESSION_KEY, null);
    return normalizeProfile(updated, sess?.email || '');
  },

  async recordMistake(currentProfile, question, lessonId) {
    if (!currentProfile?.id || !question?.id) return currentProfile?.mistakesBank || [];
    const currentList = Array.isArray(currentProfile.mistakesBank) ? currentProfile.mistakesBank : [];
    const existing = currentList.find(item => item.questionId === question.id);
    const filtered = currentList.filter(item => item.questionId !== question.id);

    const updatedItem = {
      questionId: question.id,
      lessonId,
      type: question.type,
      question: question.question || question.prompt || '',
      count: (existing?.count || 0) + 1,
      lastWrongAt: new Date().toISOString()
    };

    const nextBank = [updatedItem, ...filtered].slice(0, 100);
    await this.updateProfile(currentProfile.id, { mistakesBank: nextBank });
    return nextBank;
  },

  computeNextRecentQuestions(currentProfile, lessonId, selectedIds, poolSize) {
    const recentMap = { ...(currentProfile?.recentQuestions || {}) };
    const existing = Array.isArray(recentMap[lessonId]) ? recentMap[lessonId] : [];
    const combined = [...new Set([...existing, ...selectedIds])];
    recentMap[lessonId] = combined.length >= poolSize ? selectedIds : combined;
    return recentMap;
  },

  async getLeaderboard() {
    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client
        .from('profiles')
        .select('id, name, avatar, xp, streak, completed_lessons')
        .order('xp', { ascending: false })
        .limit(100);
      if (error) throw new Error("Reytingni yuklashda xatolik: " + error.message);
      return (data || []).map(row => ({
        id: row.id,
        name: row.name || "O'quvchi",
        avatar: row.avatar || '🦊',
        xp: Number(row.xp ?? 0),
        streak: Number(row.streak ?? 1),
        completedCount: Array.isArray(row.completed_lessons) ? row.completed_lessons.length : 0
      }));
    }

    const profiles = readJsonStorage(LOCAL_PROFILES_KEY, {});
    return Object.values(profiles)
      .map(row => ({
        id: row.id,
        name: row.name || "O'quvchi",
        avatar: row.avatar || '🦊',
        xp: Number(row.xp ?? 0),
        streak: Number(row.streak ?? 1),
        completedCount: Array.isArray(row.completed_lessons) ? row.completed_lessons.length : 0
      }))
      .sort((a, b) => b.xp - a.xp);
  }
};


// ==========================================
// Module: src/services/lessonService.js
// ==========================================

// Unbiased Fisher-Yates shuffle
function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const OPTION_LABELS = ["A", "B", "C", "D"];

const LessonService = {
  // Build a randomized 6-8 question session from the topic pool while avoiding recently seen questions
  buildRandomLessonSession(lesson, recentIds = [], sessionSize) {
    const pool = Array.isArray(lesson?.questions) ? lesson.questions : [];
    const desiredSize = sessionSize || lesson?.sessionSize || 7;
    const targetCount = Math.min(desiredSize, pool.length);

    const recentSet = new Set(recentIds);
    const unseen = shuffleArray(pool.filter(q => !recentSet.has(q.id)));
    const seen = shuffleArray(pool.filter(q => recentSet.has(q.id)));

    const picked = [...unseen.slice(0, targetCount)];
    if (picked.length < targetCount) {
      picked.push(...seen.slice(0, targetCount - picked.length));
    }

    // Shuffle final 8 questions and randomize their internal options / tokens
    return shuffleArray(picked).map(q => {
      if (q.type === EXERCISE_TYPES.SAT_MC && Array.isArray(q.options)) {
        const shuffledOpts = shuffleArray(q.options).map((opt, idx) => ({
          ...opt,
          label: OPTION_LABELS[idx] || String(idx + 1)
        }));
        return { ...q, options: shuffledOpts };
      }
      if (q.type === EXERCISE_TYPES.FORMULA_BUILDER && Array.isArray(q.tokens)) {
        return { ...q, tokens: shuffleArray(q.tokens) };
      }
      if (q.type === EXERCISE_TYPES.GLOSSARY_MATCH && Array.isArray(q.pairs)) {
        return { ...q, pairs: shuffleArray(q.pairs) };
      }
      return { ...q };
    });
  },

  // Validate question answer (Pure logic, identical to what backend will run)
  validateAnswer(question, userResponse) {
    if (!question) return { isCorrect: false, explanation: "" };

    let isCorrect = false;

    if (question.type === EXERCISE_TYPES.SAT_MC) {
      const selectedOpt = question.options[userResponse];
      isCorrect = !!selectedOpt?.correct;
    } else if (question.type === EXERCISE_TYPES.FORMULA_BUILDER) {
      isCorrect = userResponse === question.formulaSlotCorrect;
    } else if (question.type === EXERCISE_TYPES.GLOSSARY_MATCH) {
      isCorrect = Array.isArray(userResponse) && userResponse.length === question.pairs.length;
    }

    return {
      isCorrect,
      explanation: question.explanation || ""
    };
  },

  // Calculate next unlocked lesson
  getNextLessonId(allUnits, currentLessonId, unlockedList) {
    let foundCurrent = false;
    for (const unit of allUnits) {
      for (const lesson of unit.lessons) {
        if (foundCurrent && !unlockedList.includes(lesson.id) && !lesson.locked) {
          return lesson.id;
        }
        if (lesson.id === currentLessonId) {
          foundCurrent = true;
        }
      }
    }
    return null;
  }
};


// ==========================================
// Module: src/data/questionHelpers.js
// ==========================================

// Concise factory for SAT Multiple Choice questions (options auto-shuffled per session)
const mc = (id, question, math, correctText, distractors, explanation) => ({
  id,
  type: EXERCISE_TYPES.SAT_MC,
  question,
  math,
  options: [
    { id: 'opt_a', label: 'A', text: correctText, correct: true },
    { id: 'opt_b', label: 'B', text: distractors[0] },
    { id: 'opt_c', label: 'C', text: distractors[1] },
    { id: 'opt_d', label: 'D', text: distractors[2] },
  ],
  explanation,
});

// Concise factory for Formula Builder / Fill-in-the-blank exercises
const fb = (
  id,
  question,
  formulaPrefix,
  formulaSlotCorrect,
  formulaSuffix,
  tokens,
  explanation
) => ({
  id,
  type: EXERCISE_TYPES.FORMULA_BUILDER,
  question,
  formulaPrefix,
  formulaSlotCorrect,
  formulaSuffix,
  tokens,
  explanation,
});

// Concise factory for Glossary Matching exercises
const gl = (id, question, pairs, explanation) => ({
  id,
  type: EXERCISE_TYPES.GLOSSARY_MATCH,
  question,
  pairs,
  explanation,
});


// ==========================================
// Module: src/data/unit1.js
// ==========================================

const unit1Data = {
  id: 1,
  title: "Unit 1: Transformation of Algebraic Expressions",
  titleUz: "Algebraik Ifodalarni Almashtirish",
  desc: "Qavslarni ochish, o‘xshash hadlarni ixchamlash, GCF va SAT testlari (Kitob 8–11 betlar)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#58cc02] to-[#23ac00]",
  lessons: [
    {
      id: "1-1",
      title: "Qavslarni ochish (+ / - qavslar)",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        fb("u1_n1_q1", "Qavs oldidagi minus ishorasi qoidasini to‘ldiring (p. 8):", "-(2x - 3y + 4) = -2x ", "+", " 3y - 4", ["+", "-", "\\times", "\\div"], "Qavs oldida minus bo‘lsa, ichidagi har bir had teskari ishoraga o‘zgaradi: -(-3y) = +3y."),
        fb("u1_n1_q2", "Qavs ochish qoidasini to‘ldiring (p. 8):", "-(x - 4y + 2) = -x + ", "4y", " - 2", ["4y", "-4y", "2y", "y"], "-(-4y) = +4y."),
        mc("u1_n1_q3", "Qavslarni oching (p. 8, ex 2c):", "x + y - (b + c - m)", "x + y - b - c + m", ["x + y - b + c - m", "x + y - b - c - m", "x + y + b + c - m"], "Qavs oldida minus: b -> -b, +c -> -c, -m -> +m."),
        mc("u1_n1_q4", "Qavslarni oching (p. 8, ex 2b):", "a - (b - c - d)", "a - b + c + d", ["a - b - c - d", "a - b + c - d", "a + b - c - d"], "Minus ishora qavs ichidagi har bir had ishorasini almashtiradi: a - b + c + d."),
        mc("u1_n1_q5", "Qavsni oching (p. 8, ex 2j):", "-(m - n + 5)", "-m + n - 5", ["-m - n + 5", "-m + n + 5", "m - n - 5"], "Har bir had qarama-qarshi ishoraga o‘tadi: -m + n - 5."),
        mc("u1_n1_q6", "Qavslarni oching (p. 8, ex 2l):", "-(2a - b) + (m - 1)", "-2a + b + m - 1", ["-2a - b + m - 1", "-2a + b - m + 1", "2a - b + m - 1"], "Birinchi qavs ishoralari o‘zgaradi, ikkinchi qavs oldida + bo‘lgani uchun o‘zgarishsiz ochiladi."),
        mc("u1_n1_q7", "Ichki qavslarni oching (p. 8, ex 2m):", "a + (b - (c - d))", "a + b - c + d", ["a + b - c - d", "a + b + c - d", "a - b + c - d"], "Avval ichki qavs: b - c + d, so‘ng a + b - c + d."),
        mc("u1_n1_q8", "Ichki qavslarni oching (p. 8, ex 2n):", "x - (y - (p + k))", "x - y + p + k", ["x - y - p - k", "x - y + p - k", "x + y - p - k"], "y - p - k qavs oldidagi minus bilan: x - y + p + k."),
        mc("u1_n1_q9", "Qavslarni ochib soddalashtiring (p. 11, ex 11):", "(3a - 1) + (2a + 4)", "5a + 3", ["5a + 5", "6a + 3", "6a + 5"], "(3a + 2a) + (-1 + 4) = 5a + 3."),
        mc("u1_n1_q10", "Ayirmani hisoblang (p. 11, ex 12):", "(8y + 6) - (3y + 2)", "5y + 4", ["5y + 8", "11y + 4", "11y + 8"], "8y + 6 - 3y - 2 = 5y + 4.")
      ]
    },
    {
      id: "1-2",
      title: "O‘xshash hadlarni ixchamlash",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u1_n2_q1", "O‘xshash hadlarni qo‘shing (p. 11, ex 10):", "2x + 3x + 4x", "9x", ["7x", "8x", "10x"], "(2 + 3 + 4)x = 9x."),
        mc("u1_n2_q2", "Soddalashtiring (p. 10, ex 1):", "5x + 12x - 3x", "14x", ["15x", "16x", "17x"], "(5 + 12 - 3)x = 14x."),
        mc("u1_n2_q3", "Ixchamlang (p. 10, ex 2):", "9a - 4a + 7a", "12a", ["10a", "11a", "13a"], "(9 - 4 + 7)a = 12a."),
        mc("u1_n2_q4", "O‘xshash hadlarni ixchamlang (p. 10, ex 3):", "3y + 8 - 5y + 2", "-2y + 10", ["8y + 10", "-2y + 6", "2y + 10"], "(3y - 5y) + (8 + 2) = -2y + 10."),
        mc("u1_n2_q5", "Ixchamlang (p. 8, ex 1a):", "5a + 27a - a", "31a", ["32a", "33a", "30a"], "5 + 27 - 1 = 31 => 31a."),
        mc("u1_n2_q6", "O‘xshash hadlarni ixchamlang (p. 8, ex 1b):", "12b - 17b - b", "-6b", ["-5b", "6b", "-4b"], "(12 - 17 - 1)b = -6b."),
        mc("u1_n2_q7", "Soddalashtiring (p. 8, ex 1c):", "6x - 14 - 13x + 26", "-7x + 12", ["7x + 12", "-7x - 12", "19x + 12"], "(6x - 13x) + (-14 + 26) = -7x + 12."),
        mc("u1_n2_q8", "Soddalashtiring (p. 8, ex 1d):", "-8 - y + 17 - 10y", "9 - 11y", ["9 - 9y", "-25 - 11y", "9 + 11y"], "(-8 + 17) + (-y - 10y) = 9 - 11y."),
        mc("u1_n2_q9", "Ixchamlang (p. 8, ex 1e):", "13a + 2b - 2a - b", "11a + b", ["11a - b", "15a + b", "11a + 3b"], "(13a - 2a) + (2b - b) = 11a + b."),
        fb("u1_n2_q10", "O‘xshash hadlar yig‘indisini yozing (p. 8):", "7x + 2x = ", "9x", "", ["9x", "14x", "5x", "9x^2"], "7x + 2x = (7 + 2)x = 9x.")
      ]
    },
    {
      id: "1-3",
      title: "Taqsimot qonuni & O‘nlik hadlar",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u1_n3_q1", "Taqsimot qonuni formulasini to‘ldiring (p. 8):", "a(b + c) = ab + ", "ac", "", ["ac", "bc", "a^2", "c"], "Qavs tashqarisidagi ko‘paytuvchi har bir hadga ko‘paytiriladi: ab + ac."),
        mc("u1_n3_q2", "Ifodani yoying (p. 10, ex 6):", "3(2x + 5)", "6x + 15", ["6x + 5", "5x + 15", "6x + 10"], "3·2x + 3·5 = 6x + 15."),
        mc("u1_n3_q3", "Soddalashtiring (p. 10, ex 7):", "4(3a - 2) + a", "13a - 8", ["12a - 8", "12a - 2", "13a - 2"], "12a - 8 + a = 13a - 8."),
        mc("u1_n3_q4", "Soddalashtiring (p. 10, ex 8):", "5(2y + 3) - 3y", "7y + 15", ["10y + 15", "7y + 3", "13y + 15"], "10y + 15 - 3y = 7y + 15."),
        mc("u1_n3_q5", "Soddalashtiring (p. 11, ex 13):", "6(2x - 1) + x", "13x - 6", ["12x - 6", "13x - 1", "12x - 1"], "12x - 6 + x = 13x - 6."),
        mc("u1_n3_q6", "Soddalashtiring (p. 11, ex 14):", "4(3y + 2) - 5y", "7y + 8", ["12y + 8", "7y + 2", "12y + 2"], "12y + 8 - 5y = 7y + 8."),
        mc("u1_n3_q7", "O‘nlik koeffitsiyentli qavslarni oching (p. 9, ex 3a):", "(x - 1) + (12 - 7.5x)", "-6.5x + 11", ["8.5x + 11", "-6.5x + 13", "-8.5x + 11"], "(x - 7.5x) + (-1 + 12) = -6.5x + 11."),
        mc("u1_n3_q8", "O‘nlik hadlarni soddalashtiring (p. 9, ex 3b):", "(2p + 1.9) - (7 - p)", "3p - 5.1", ["p - 5.1", "3p + 8.9", "p + 5.1"], "2p + 1.9 - 7 + p = 3p - 5.1."),
        mc("u1_n3_q9", "Qavsni oching (p. 9, ex 5a):", "3(6 - 5x) + 17x - 10", "2x + 8", ["-2x + 8", "2x + 28", "32x + 8"], "18 - 15x + 17x - 10 = 2x + 8."),
        mc("u1_n3_q10", "Soddalashtiring (p. 9, ex 5b):", "2(7.3 - 1.6a) + 3.2a - 9.6", "5", ["6.4a + 5", "14.6", "5 - 3.2a"], "14.6 - 3.2a + 3.2a - 9.6 = 5 (-3.2a va +3.2a qisqaradi!).")
      ]
    },
    {
      id: "1-4",
      title: "Lug‘at va GCF qoidalari",
      subtitle: "4-bosqich • Lug‘at",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u1_n4_q1", "Atamalarni o‘zbekcha tarjimasi bilan juftlang (p. 10):", [
          { en: "distributive property", uz: "taqsimot qonuni" },
          { en: "combine like terms", uz: "o‘xshash hadlarni ixchamlash" },
          { en: "remove parentheses", uz: "qavslarni ochish" },
          { en: "constant", uz: "o‘zgarmas son" }
        ], "Distributive property — a(b+c) = ab + ac."),
        gl("u1_n4_q2", "Algebraik atamalarni juftlang (p. 10):", [
          { en: "common factor", uz: "umumiy ko‘paytuvchi" },
          { en: "coefficient", uz: "koeffitsiyent" },
          { en: "expression", uz: "ifoda" },
          { en: "evaluate", uz: "qiymatini topmoq" }
        ], "Common factor — umumiy ko‘paytuvchi, Evaluate — qiymat hisoblamoq."),
        gl("u1_n4_q3", "Tushunchalarni juftlang (p. 10):", [
          { en: "term", uz: "had" },
          { en: "like terms", uz: "o‘xshash hadlar" },
          { en: "variable", uz: "o‘zgaruvchi" },
          { en: "simplified form", uz: "soddalashtirilgan ko‘rinish" }
        ], "Like terms — bir xil harfli qismga ega hadlar."),
        gl("u1_n4_q4", "Amallarni tarjimasi bilan juftlang (p. 10):", [
          { en: "simplify", uz: "soddalashtirish" },
          { en: "expand", uz: "qavsni ochmoq" },
          { en: "subtract", uz: "ayirmoq" },
          { en: "factor", uz: "ko‘paytuvchiga ajratmoq" }
        ], "Expand — qavslarni ochish, Factor — ko‘paytuvchilarga ajratish."),
        fb("u1_n4_q5", "Umumiy ko‘paytuvchini (GCF) chiqaring (p. 8):", "6x + 9 = 3 \\cdot (2x + ", "3", ")", ["2", "3", "6", "9"], "6x va 9 ning EKUBi 3."),
        fb("u1_n4_q6", "Umumiy ko‘paytuvchini toping (p. 8):", "12a^2b + 8ab^2 = ", "4ab", "(3a + 2b)", ["2ab", "4ab", "4a", "8ab"], "12 va 8 ning EKUBi 4, umumiy harflar ab."),
        fb("u1_n4_q7", "GCF bilan ajrating (p. 8):", "15x + 20 = 5(", "3x", " + 4)", ["3x", "5x", "10x", "x"], "15x / 5 = 3x."),
        mc("u1_n4_q8", "O‘nlik hadlarni ixchamlang (p. 8, ex 1f):", "-5.1a - 4b - 4.9a + b", "-10a - 3b", ["-10a - 5b", "-0.2a - 3b", "10a - 3b"], "(-5.1 - 4.9)a + (-4 + 1)b = -10a - 3b."),
        mc("u1_n4_q9", "O‘xshash hadlarni ixchamlang (p. 8, ex 1h):", "7.5x + y - 8.5x - 3.5y", "-x - 2.5y", ["-x + 2.5y", "x - 2.5y", "-16x - 2.5y"], "(7.5 - 8.5)x + (1 - 3.5)y = -x - 2.5y."),
        mc("u1_n4_q10", "Soddalashtiring (p. 8, ex 1l):", "1.6a + 4x - 2.8a - 7.5x", "-1.2a - 3.5x", ["1.2a - 3.5x", "-1.2a + 3.5x", "-4.4a - 3.5x"], "(1.6 - 2.8)a + (4 - 7.5)x = -1.2a - 3.5x.")
      ]
    },
    {
      id: "1-5",
      title: "SAT Sprint: Qavs & Ixchamlash",
      subtitle: "5-bosqich • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u1_n5_q1", "SAT Practice (p. 10, ex 4):", "(x + 5) + (3x - 2)", "4x + 3", ["3x + 3", "4x - 3", "5x + 3"], "x + 3x + 5 - 2 = 4x + 3."),
        mc("u1_n5_q2", "SAT Practice (p. 10, ex 5):", "(6x - 4) - (2x - 1)", "4x - 3", ["4x - 5", "8x - 3", "8x - 5"], "6x - 4 - 2x + 1 = 4x - 3."),
        mc("u1_n5_q3", "SAT Practice (p. 10, ex 9):", "(7x + 2) - (3x + 5)", "4x - 3", ["4x + 3", "10x - 3", "4x + 7"], "7x - 3x + 2 - 5 = 4x - 3."),
        mc("u1_n5_q4", "SAT Practice (p. 11, ex 15):", "(5x - 3) + (2x + 6)", "7x + 3", ["7x + 9", "3x + 3", "3x + 9"], "5x + 2x - 3 + 6 = 7x + 3."),
        mc("u1_n5_q5", "SAT Practice (p. 11, ex 16):", "(9a + 4) - (4a + 1)", "5a + 3", ["5a + 5", "13a + 3", "13a + 5"], "9a - 4a + 4 - 1 = 5a + 3."),
        mc("u1_n5_q6", "SAT Practice (p. 11, ex 17):", "3(4x + 2) - 2x", "10x + 6", ["12x + 6", "10x + 2", "12x + 2"], "12x + 6 - 2x = 10x + 6."),
        mc("u1_n5_q7", "SAT Practice (p. 11, ex 18):", "7(2y + 1) - 3y", "11y + 7", ["14y + 7", "11y + 1", "14y + 1"], "14y + 7 - 3y = 11y + 7."),
        mc("u1_n5_q8", "SAT Practice (p. 11, ex 19):", "(6x + 5) - (2x + 3)", "4x + 2", ["4x + 8", "8x + 2", "8x + 8"], "6x - 2x + 5 - 3 = 4x + 2."),
        mc("u1_n5_q9", "SAT Practice (p. 11, ex 21):", "5(2x - 3) + 4x", "14x - 15", ["10x - 15", "14x - 3", "9x - 15"], "10x - 15 + 4x = 14x - 15."),
        mc("u1_n5_q10", "SAT Practice (p. 11, ex 25):", "7(2p + 3) - 4(p - 1)", "10p + 25", ["18p + 17", "10p + 17", "14p + 25"], "14p + 21 - 4p + 4 = 10p + 25.")
      ]
    },
    {
      id: "1-6",
      title: "Unit 1 Yakuniy Sinov",
      subtitle: "6-bosqich • Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u1_n6_q1", "SAT Practice (p. 11, ex 22):", "3(4a + 1) - 2(a - 5)", "10a + 13", ["14a - 7", "10a - 7", "12a + 13"], "12a + 3 - 2a + 10 = 10a + 13."),
        mc("u1_n6_q2", "SAT Practice (p. 11, ex 23):", "6(2m - 1) - 3(m + 4)", "9m - 18", ["9m + 6", "15m - 18", "9m - 12"], "12m - 6 - 3m - 12 = 9m - 18."),
        mc("u1_n6_q3", "SAT Practice (p. 11, ex 29):", "6(3p + 2) - 4(2p - 1) - 5", "10p + 11", ["10p + 9", "26p + 1", "14p + 9"], "18p + 12 - 8p + 4 - 5 = 10p + 11."),
        mc("u1_n6_q4", "SAT Practice (p. 11, ex 34):", "5(2b + 1) - 7 + (3 - 4b)", "6b + 1", ["6b - 3", "14b - 3", "6b + 11"], "10b + 5 - 7 + 3 - 4b = 6b + 1."),
        mc("u1_n6_q5", "SAT Practice (p. 11, ex 36):", "3(4n - 5) - 2(3n - 1) + 8", "6n - 5", ["18n - 20", "6n - 4", "12n + 4"], "12n - 15 - 6n + 2 + 8 = 6n - 5."),
        mc("u1_n6_q6", "Ichma-ich qavslar (p. 11, ex 42):", "4(3t + 1) - 2[5 - (t - 2)]", "14t - 10", ["14t - 6", "10t + 6", "12t - 6"], "12t + 4 - 2(7 - t) = 12t + 4 - 14 + 2t = 14t - 10."),
        mc("u1_n6_q7", "Ichma-ich qavslar (p. 11, ex 43):", "3(2x - 5) - 2[4 - (x - 3)] + 7", "8x - 22", ["8x - 5", "4x - 8", "6x - 5"], "6x - 15 - 2(7 - x) + 7 = 6x - 15 - 14 + 2x + 7 = 8x - 22."),
        mc("u1_n6_q8", "Ichma-ich qavslar (p. 11, ex 44):", "5(3a - 2) - 4[a - (2a - 1)]", "19a - 14", ["11a - 6", "19a - 6", "15a - 14"], "15a - 10 - 4(-a + 1) = 15a - 10 + 4a - 4 = 19a - 14."),
        mc("u1_n6_q9", "Ichma-ich qavslar (p. 11, ex 47):", "6m - [3(2m - 5) - 2(m + 4)]", "2m + 23", ["2m + 7", "4m + 7", "2m - 7"], "6m - [6m - 15 - 2m - 8] = 6m - 4m + 23 = 2m + 23."),
        mc("u1_n6_q10", "Ichma-ich qavslar (p. 11, ex 49):", "2(4k - 1) + 5[3 - (k - 2)]", "3k + 23", ["13k + 13", "3k + 13", "8k + 23"], "8k - 2 + 5(5 - k) = 8k - 2 + 25 - 5k = 3k + 23.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/unit2.js
// ==========================================

const unit2Data = {
  id: 2,
  title: "Unit 2: Linear Equations with One Variable",
  titleUz: "Bir O‘zgaruvchili Chiziqli Tenglamalar",
  desc: "Tenglashtirish usuli, o‘nlik kasrli va qavsli tenglamalar hamda SAT masalalari (Kitob 12–22 betlar)",
  color: "blue",
  bannerBg: "bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]",
  lessons: [
    {
      id: "2-1",
      title: "Tenglama asoslari & Balance Method",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u2_n1_q1", "Tenglamani yeching (p. 12, ex 1):", "5x = -60 \\implies x = ?", "-12", ["12", "-15", "-10"], "Ikkala tomonni 5 ga bo‘lamiz: x = -60 / 5 = -12."),
        fb("u2_n1_q2", "Balance method qadamini to‘ldiring:", "12x - 1 = 35 \\implies 12x = 35 ", "+", " 1", ["+", "-", "\\times", "\\div"], "Har ikki tomonga 1 qo‘shiladi: 12x = 36 => x = 3."),
        mc("u2_n1_q3", "Tenglamani yeching (p. 12):", "3x + 2x = 25 \\implies x = ?", "5", ["4", "6", "25"], "5x = 25 => x = 5."),
        mc("u2_n1_q4", "Qavsli tenglamani yeching (p. 12):", "2(x + 5) = 14 \\implies x = ?", "2", ["4.5", "7", "9"], "x + 5 = 7 => x = 2."),
        mc("u2_n1_q5", "SAT Practice (p. 15, ex 1): n dan 18 ko‘p son 125 ga teng:", "n + 18 = 125 \\implies n = ?", "107", ["117", "143", "125"], "n = 125 - 18 = 107."),
        mc("u2_n1_q6", "Tenglamani yeching (p. 13, ex a):", "2x + 9 = 13 - x", "\\frac{4}{3}", ["4", "\\frac{3}{4}", "2"], "2x + x = 13 - 9 => 3x = 4 => x = 4/3."),
        mc("u2_n1_q7", "Katta sonli tenglama (p. 13, ex c):", "100000 - x = 25609", "74391", ["75391", "74491", "125609"], "x = 100000 - 25609 = 74391."),
        mc("u2_n1_q8", "Tenglamani yeching (p. 13, ex d):", "15036 - x = 7204", "7832", ["7822", "8832", "22240"], "x = 15036 - 7204 = 7832."),
        fb("u2_n1_q9", "Chiziqli tenglamaning umumiy yechimi (p. 12):", "ax + b = 0 \\implies x = ", "-\\frac{b}{a}", "\\; (a \\neq 0)", ["-\\frac{b}{a}", "\\frac{b}{a}", "-\\frac{a}{b}", "a - b"], "ax = -b => x = -b/a."),
        mc("u2_n1_q10", "Tenglamani yeching (p. 13, ex f):", "7000 - (3000 + x) = 909", "3091", ["4091", "3909", "2091"], "4000 - x = 909 => x = 4000 - 909 = 3091.")
      ]
    },
    {
      id: "2-2",
      title: "O‘nlik kasrli tenglamalar",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        fb("u2_n2_q1", "O‘nlik tenglamani yeching (p. 12):", "0.5x + 3 = 8 \\implies 0.5x = 5 \\implies x = ", "10", "", ["2.5", "5", "10", "16"], "x = 5 / 0.5 = 10."),
        mc("u2_n2_q2", "Tenglamani yeching (p. 13, ex b):", "1.7 - 0.3m = 2 + 1.7m", "-0.15", ["0.15", "-0.3", "1.5"], "-0.3m - 1.7m = 2 - 1.7 => -2m = 0.3 => m = -0.15."),
        mc("u2_n2_q3", "Tenglamani yeching (p. 13, ex d):", "14 - y = 19 - 11y", "0.5", ["2", "-0.5", "5"], "10y = 5 => y = 0.5."),
        mc("u2_n2_q4", "Tenglamani yeching (p. 13, ex e):", "0.8x + 14 = 2 - 1.6x", "-5", ["5", "-12", "-6"], "2.4x = -12 => x = -12 / 2.4 = -5."),
        mc("u2_n2_q5", "Tenglamani yeching (p. 13, ex g):", "0.5a + 11 = 4 - 3a", "-2", ["2", "-3.5", "4"], "3.5a = -7 => a = -2."),
        mc("u2_n2_q6", "Tenglamani yeching (p. 13, ex j):", "1.2n + 1 = 1 - n", "0", ["1", "-1", "2.2"], "2.2n = 0 => n = 0."),
        mc("u2_n2_q7", "O‘nlik tenglamani yeching (p. 13, ex 6a):", "x + 12.4 = 15.83", "3.43", ["2.43", "3.83", "28.23"], "x = 15.83 - 12.4 = 3.43."),
        mc("u2_n2_q8", "Tenglamani yeching (p. 13, ex 6g):", "14.2 - (x + 3.4) = 10.8", "0", ["3.4", "1.4", "2"], "10.8 - x = 10.8 => x = 0."),
        mc("u2_n2_q9", "Qavsli o‘nlik tenglama (p. 14, ex 11b):", "3(2.5 - 2x) = 13.5 - 14x", "0.75", ["1.5", "-0.75", "2.25"], "7.5 - 6x = 13.5 - 14x => 8x = 6 => x = 0.75."),
        mc("u2_n2_q10", "Tenglamani yeching (p. 14, ex 11d):", "0.6y - 1.5 = 0.3(y - 4)", "1", ["0.1", "3", "-1"], "0.6y - 1.5 = 0.3y - 1.2 => 0.3y = 0.3 => y = 1.")
      ]
    },
    {
      id: "2-3",
      title: "Qavsli va ko‘p bosqichli tenglamalar",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u2_n3_q1", "Tenglamani yeching (p. 14, ex 9b):", "(x - 7) - (2x + 9) = -13", "-3", ["3", "-29", "11"], "x - 7 - 2x - 9 = -13 => -x - 16 = -13 => x = -3."),
        mc("u2_n3_q2", "Tenglamani yeching (p. 14, ex 9c):", "3a - (10 + 5a) = 54", "-32", ["32", "-22", "22"], "-2a - 10 = 54 => -2a = 64 => a = -32."),
        mc("u2_n3_q3", "Tenglamani yeching (p. 14, ex 9a):", "5x + (3x - 3) = 6x + 11", "7", ["4", "-7", "14"], "8x - 3 = 6x + 11 => 2x = 14 => x = 7."),
        mc("u2_n3_q4", "Tenglamani yeching (p. 14, ex 9e):", "15(x + 2) - 30 = 12x", "0", ["2", "-2", "10"], "15x + 30 - 30 = 12x => 3x = 0 => x = 0."),
        mc("u2_n3_q5", "SAT Practice (p. 16, ex 12):", "x - (3 - 2x) + (4 - 5x) = -7", "4", ["2", "-2", "-4"], "x - 3 + 2x + 4 - 5x = -7 => -2x + 1 = -7 => x = 4."),
        mc("u2_n3_q6", "SAT Practice (p. 18, ex 56):", "2(5x - 20) - (15 + 8x) = 7", "31", ["-61", "-31", "61"], "10x - 40 - 15 - 8x = 7 => 2x = 62 => x = 31."),
        mc("u2_n3_q7", "SAT Practice (p. 16, ex 9):", "-11 + x = 9 \\implies 20 - (11 - x) = ?", "29", ["38", "18", "9"], "x = 20 => 20 - (11 - 20) = 20 + 9 = 29."),
        mc("u2_n3_q8", "SAT Practice (p. 16, ex 10):", "33 - a = a + 27 - 5a \\implies 33 + 3a = ?", "27", ["36", "30", "24"], "33 - a = 27 - 4a => 3a = -6 => a = -2 => 33 + 3(-2) = 27."),
        mc("u2_n3_q9", "SAT Practice (p. 18, ex 50):", "2(3x - 6) + 5(2x - 3) = 5 \\implies x = ?", "2", ["-2", "1", "8"], "6x - 12 + 10x - 15 = 5 => 16x = 32 => x = 2."),
        mc("u2_n3_q10", "SAT Practice (p. 22, ex 118):", "6x - 4x + 9 = 6x + 4 - 9 \\implies x = ?", "3.5", ["-3.5", "1", "-9"], "2x + 9 = 6x - 5 => 4x = 14 => x = 3.5.")
      ]
    },
    {
      id: "2-4",
      title: "Tenglama atamalari & Xossalari",
      subtitle: "4-bosqich • Lug‘at",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u2_n4_q1", "Tenglama atamalarini juftlang (p. 15):", [
          { en: "linear equation", uz: "chiziqli tenglama" },
          { en: "opposite operation", uz: "teskari amal" },
          { en: "root of equation", uz: "tenglama ildizi" },
          { en: "check the solution", uz: "yechimni tekshirish" }
        ], "Root of equation — tenglamani qanoatlantiruvchi noma'lum qiymat."),
        gl("u2_n4_q2", "Tenglama xossalarini juftlang (p. 15):", [
          { en: "properties of equality", uz: "tenglik xossalari" },
          { en: "equivalent equations", uz: "teng kuchli tenglamalar" },
          { en: "solution set", uz: "yechimlar to‘plami" },
          { en: "left-hand side (LHS)", uz: "chap tomon" }
        ], "Equivalent equations — aynan bir xil yechimga ega tenglamalar."),
        gl("u2_n4_q3", "Atamalarni bog‘lang (p. 15):", [
          { en: "equality", uz: "tenglik" },
          { en: "right-hand side (RHS)", uz: "o‘ng tomon" },
          { en: "one-variable equation", uz: "bir noma'lumli tenglama" },
          { en: "solve an equation", uz: "tenglamani yechmoq" }
        ], "RHS — tenglamaning o‘ng tarafi."),
        gl("u2_n4_q4", "Maxsus holat terminlarini juftlang (p. 15–21):", [
          { en: "identity equation", uz: "aynan tenglama" },
          { en: "no solution", uz: "yechimi yo‘q" },
          { en: "infinitely many solutions", uz: "cheksiz ko‘p yechim" },
          { en: "balance method", uz: "tenglashtirish usuli" }
        ], "0x = 0 holatida cheksiz ko‘p yechim mavjud."),
        mc("u2_n4_q5", "Tenglama yechimlar sonini aniqlang (p. 14, ex 8g):", "5(2y - 4) = 2(5y - 10)", "\\text{Cheksiz ko‘p yechim}", ["\\text{Yechimi yo‘q}", "y = 0", "y = 2"], "10y - 20 = 10y - 20 ayniyat bo‘lgani uchun barcha y larda o‘rinli."),
        mc("u2_n4_q6", "Tenglamani tekshiring (p. 14, ex 9h):", "6x = 1 - (4 - 6x)", "\\text{Yechimi yo‘q}", ["\\text{Cheksiz ko‘p yechim}", "x = 3", "x = -3"], "6x = -3 + 6x => 0 = -3 (noto‘g‘ri tenglik), demak yechimi yo‘q."),
        mc("u2_n4_q7", "Yechimlar sonini toping (p. 14, ex 9f):", "3y - (y - 19) = 2y", "\\text{Yechimi yo‘q}", ["y = 19", "y = 0", "\\text{Cheksiz ko‘p yechim}"], "2y + 19 = 2y => 19 = 0, demak yechim yo‘q."),
        mc("u2_n4_q8", "Teng kuchli tenglamani toping (p. 14, ex 8h):", "6(1 + 5x) = 5(1 + 6x)", "\\text{Yechimi yo‘q}", ["x = 1", "x = 0", "\\text{Cheksiz ko‘p yechim}"], "6 + 30x = 5 + 30x => 6 = 5, demak yechimi yo‘q."),
        fb("u2_n4_q9", "Tenglik xossasini to‘ldiring (p. 12):", "x - a = b \\implies x = b ", "+", " a", ["+", "-", "\\times", "\\div"], "Ikkala tomonga a qo‘shiladi."),
        mc("u2_n4_q10", "Tenglama yechimlar soni (p. 14, ex 8j):", "3y + (y - 2) = 2(2y - 1)", "\\text{Cheksiz ko‘p yechim}", ["\\text{Yechimi yo‘q}", "y = 1", "y = 2"], "4y - 2 = 4y - 2 — aynan tenglama.")
      ]
    },
    {
      id: "2-5",
      title: "O‘zgaruvchini ajratish & Kasr tenglamalar",
      subtitle: "5-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u2_n5_q1", "SAT Practice (p. 21, ex 100):", "\\frac{1}{2}x = 13 \\implies x - 1 = ?", "25", ["5", "10", "26"], "x = 26 => x - 1 = 25."),
        mc("u2_n5_q2", "SAT Practice (p. 16, ex 13):", "\\frac{3}{4}n - 20 = n - 25 \\implies n = ?", "20", ["15", "16", "24"], "5 = (1/4)n => n = 20."),
        fb("u2_n5_q3", "O‘zgaruvchini ajrating (p. 17, ex 36): ab - 1 = c tenglamadan b ni toping:", "b = \\frac{", "c + 1", "}{a}", ["c + 1", "c - 1", "ac + 1", "1 - c"], "ab = c + 1 => b = (c + 1)/a."),
        mc("u2_n5_q4", "SAT Practice (p. 17, ex 37): g ni f va h orqali toping:", "gh - f = g - h \\implies g = ?", "\\frac{f - h}{h - 1}", ["\\frac{f + h}{h - 1}", "\\frac{f - h}{h + 1}", "\\frac{h - f}{h + 1}"], "g(h - 1) = f - h => g = (f - h)/(h - 1)."),
        mc("u2_n5_q5", "SAT Practice (p. 18, ex 44): Berilgan tenglamadan b ni toping:", "a = \\frac{1}{2}c - b \\implies b = ?", "\\frac{1}{2}c - a", ["a - \\frac{1}{2}c", "2a - c", "c - 2a"], "b = (1/2)c - a."),
        mc("u2_n5_q6", "SAT Practice (p. 18, ex 53): c + d ni toping:", "3(c + d) = 5 \\implies c + d = ?", "\\frac{5}{3}", ["\\frac{3}{5}", "2", "15"], "Ikkala tomonni 3 ga bo‘lsak: c + d = 5/3."),
        mc("u2_n5_q7", "SAT Practice (p. 18, ex 62): ax - 0.5 qiymatini toping:", "12ax - 6 = 36 \\implies ax - 0.5 = ?", "3", ["6", "12", "24"], "Ikkala tomonni 12 ga bo‘lamiz: ax - 0.5 = 36/12 = 3."),
        mc("u2_n5_q8", "SAT Practice (p. 18, ex 57):", "2x + 8 = 16 \\implies x + 4 = ?", "8", ["4", "12", "16"], "Ikkala tomonni 2 ga bo‘lsak: x + 4 = 8."),
        mc("u2_n5_q9", "SAT Practice (p. 21, ex 99):", "5k + 15 = 35 \\implies 10k = ?", "40", ["4", "10", "100"], "5k = 20 => 10k = 40."),
        mc("u2_n5_q10", "SAT Practice (p. 30, ex 52): Agar 3x + 1 = a bo‘lsa, 6x + 5 nimaga teng?", "6x + 5 = ?", "2a + 3", ["a + 3", "a - 3", "2a"], "6x + 5 = 2(3x + 1) + 3 = 2a + 3.")
      ]
    },
    {
      id: "2-6",
      title: "SAT Matnli Masalalar Sprint",
      subtitle: "6-bosqich • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u2_n6_q1", "SAT Practice (p. 15, ex 2): 20 soni w ning ikkilanganidan 7 ga kam:", "2w - 7 = 20 \\implies w = ?", "13.5", ["6.5", "5", "10"], "2w = 27 => w = 13.5."),
        mc("u2_n6_q2", "SAT Practice (p. 16, ex 22): 2n + 11 = 6n - 9 tenglamadan n = ?", "2n + 11 = 6n - 9", "5", ["3", "4", "6"], "20 = 4n => n = 5."),
        fb("u2_n6_q3", "Jumladan tenglama tuzing: \"2n ga 11 qo‘shilsa, 6n dan 9 kam bo‘ladi\":", "2n + 11 = 6n ", "-", " 9", ["+", "-", "\\times", "="], "\"9 kam\" ayirish amalini bildiradi."),
        mc("u2_n6_q4", "SAT Masala (p. 16, ex 21): $48 ko‘ylak shim narxining yarmidan $22 qimmat. Shim necha dollar?", "48 = \\frac{1}{2}p + 22", "\\$52", ["\\$40", "\\$60", "\\$80"], "0.5p = 26 => p = $52."),
        mc("u2_n6_q5", "SAT Masala (p. 18, ex 46): Sonning 5 ga bo‘linmasi uning yarmidan 9 ga kam:", "\\frac{x}{5} = \\frac{x}{2} - 9", "30", ["-20", "-10", "20"], "3x/10 = 9 => x = 30."),
        mc("u2_n6_q6", "SAT Bak masalasi (p. 22, ex 108): Bo‘sh 1200 galonlik bak 6 gal/min da to‘lyapti, to‘la 1200 galonlik bak 9 gal/min da bo‘shayapti. Necha daqiqada tenglashadi?", "6t = 1200 - 9t \\implies t = ?", "80", ["60", "100", "120"], "15t = 1200 => t = 80 daqiqa."),
        mc("u2_n6_q7", "SAT Xarid masalasi (p. 22, ex 111): Dastlabki 6 ta bulochka 55 sentdan, qolganlari c sentdan. Jami 12 ta uchun $5.70 to‘landi. c = ?", "6(55) + 6c = 570 \\implies c = ?", "40", ["25", "30", "35"], "330 + 6c = 570 => 6c = 240 => c = 40 sent."),
        mc("u2_n6_q8", "SAT Yugurish masalasi (p. 22, ex 109): Finishgacha masofa: Jeyson = -8t + 200, Meri = -7.5t + 200. Jeyson finishga yetganda Meri necha metr orqada?", "t = 25 \\implies -7.5(25) + 200 = ?", "12.5", ["10.5", "11.5", "13.5"], "200 - 187.5 = 12.5 metr."),
        mc("u2_n6_q9", "Ketma-ket toq sonlar (p. 22, ex 119): To‘rtta ketma-ket toq son yig‘indisi 48 ga teng. Eng kattasini toping:", "x + (x+2) + (x+4) + (x+6) = 48", "15", ["9", "11", "13"], "4x + 12 = 48 => x = 9. Sonlar: 9, 11, 13, 15. Eng kattasi 15."),
        mc("u2_n6_q10", "SAT Klub a'zoligi (p. 21, ex 104): Bir martalik to‘lov d, oylik w, birinchi oy bepul. x oylik jami to‘lov y:", "y(x) = ?", "w(x - 1) + d", ["wx - 1 + d", "d(x - 1) + w", "dx - 1 + w"], "1-oy bepul bo‘lgani uchun w to‘lov (x - 1) oyga hisoblanadi: w(x - 1) + d.")
      ]
    },
    {
      id: "2-7",
      title: "Unit 2 Yakuniy Sinov",
      subtitle: "7-bosqich • Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 40,
      questions: [
        mc("u2_n7_q1", "SAT Practice (p. 21, ex 97): Agar tenglama yechimsiz bo‘lsa, r = ?", "4x + 2 = rx + 8", "4", ["2", "6", "8"], "x koeffitsiyentlari teng (r = 4), ozod hadlar har xil (2 ≠ 8)."),
        mc("u2_n7_q2", "SAT Practice (p. 21, ex 98): Cheksiz ko‘p yechim bo‘lsa, a va b ni toping:", "a(3 - x) - b = -1 - 2x", "a = 2,\\; b = 7", ["a = 2,\\; b = 1", "a = -2,\\; b = 5", "a = -2,\\; b = -5"], "-a = -2 => a = 2; 3(2) - b = -1 => b = 7."),
        mc("u2_n7_q3", "SAT Practice (p. 20, ex 82): Hech bir x qanoatlantirmasa, a = ?", "2ax - 15 = 3(x + 5) + 5(x - 1)", "4", ["2", "8", "-4"], "2ax - 15 = 8x + 10 => 2a = 8 => a = 4."),
        mc("u2_n7_q4", "SAT Practice (p. 19, ex 65): 1 - ax ning qiymatini toping:", "2(10ax - 5) = 2ax + 26 \\implies 1 - ax = ?", "-1", ["-3", "-2", "0"], "20ax - 10 = 2ax + 26 => 18ax = 36 => ax = 2 => 1 - 2 = -1."),
        mc("u2_n7_q5", "SAT Practice (p. 20, ex 90): 4ax qiymatini toping:", "2(2ax - 4) = 12 \\implies 4ax = ?", "20", ["6", "12", "16"], "4ax - 8 = 12 => 4ax = 20."),
        mc("u2_n7_q6", "SAT Sistema (p. 18, ex 45): x ni toping:", "x = 1 - y,\\; 3x = 8 - 5y \\implies x = ?", "-\\frac{3}{2}", ["\\frac{3}{2}", "-2", "\\frac{5}{2}"], "3x = 8 - 5(1 - x) = 3 + 5x => -2x = 3 => x = -3/2."),
        mc("u2_n7_q7", "SAT Cheklov masalasi (p. 19, ex 71): C = 10x + 4y, C ≤ 2000 va y = 150 bo‘lsa, x ning eng katta qiymati:", "10x + 4(150) \\le 2000", "140", ["125", "500", "1400"], "10x + 600 ≤ 2000 => 10x ≤ 1400 => x ≤ 140."),
        mc("u2_n7_q8", "SAT Parametr (p. 20, ex 89): Ayniyat o‘rinli bo‘lsa a = ?", "(3x + a) - 4(ax - 3) = 7x + 11", "-1", ["6", "4", "1"], "3 - 4a = 7 => -4a = 4 => a = -1 (va -1 + 12 = 11!)."),
        mc("u2_n7_q9", "SAT Maksimum (p. 18, ex 52): a = 0.8c, b = 0.4c - 3 va -100 ≤ c ≤ 200. a + b ning eng katta qiymati:", "a + b = 1.2c - 3", "237", ["117", "120", "177"], "c = 200 da eng katta: 1.2(200) - 3 = 237."),
        mc("u2_n7_q10", "SAT Yechimsiz tenglama (p. 17, ex 28): Yechimi bo‘lmasligi uchun b = ?", "4x + 13 = 7(x - 2) + bx", "-3", ["3", "4", "-7"], "4x + 13 = (7 + b)x - 14 => 7 + b = 4 => b = -3.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/unit3.js
// ==========================================

const unit3Data = {
  id: 3,
  title: "Unit 3: Properties of Exponents",
  titleUz: "Daraja Xossalari",
  desc: "Darajalar ko‘paytmasi, bo‘linmasi, daraja darajasi va eksponensial tenglamalar (Kitob 23–30 betlar)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#ce82ff] to-[#993aff]",
  lessons: [
    {
      id: "3-1",
      title: "Darajalar ko‘paytmasi va bo‘linmasi",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u3_n1_q1", "Darajalar ko‘paytmasini hisoblang (p. 23):", "2^3 \\cdot 2^4 = ?", "2^7", ["2^{12}", "4^7", "4^{12}"], "Asoslar bir xil bo‘lganda daraja ko‘rsatkichlari qo‘shiladi: 2^(3+4) = 2^7."),
        fb("u3_n1_q2", "Darajalarni ko‘paytirish qoidasini to‘ldiring (p. 23):", "a^m \\cdot a^n = a^{", "m+n", "}", ["m+n", "m-n", "m \\cdot n", "\\frac{m}{n}"], "Asos o‘zgarishsiz qoladi, darajalar qo‘shiladi."),
        fb("u3_n1_q3", "Darajalar bo‘linmasi formulasini to‘ldiring (p. 23):", "\\frac{a^m}{a^n} = a^{", "m-n", "}\\; (a \\neq 0)", ["m-n", "m+n", "m \\cdot n", "n-m"], "Bo‘lishda surat darajasidan maxraj darajasi ayiriladi."),
        mc("u3_n1_q4", "Darajalar bo‘linmasini hisoblang (p. 23):", "5^6 \\div 5^2 = ?", "5^4", ["5^3", "5^8", "1^4"], "5^(6-2) = 5^4 = 625."),
        mc("u3_n1_q5", "SAT Practice (p. 27, ex 1): Ko‘paytmani soddalashtiring:", "(2x^4)(9x^9)", "18x^{13}", ["11x^{14}", "11x^{36}", "18x^{36}"], "2 · 9 = 18 va x^(4+9) = x^13."),
        mc("u3_n1_q6", "4 asosli daraja shaklida yozing (p. 25, ex 11a):", "4^6 \\cdot 16 = ?", "4^8", ["4^{12}", "4^7", "16^7"], "16 = 4^2 bo‘lgani uchun 4^6 · 4^2 = 4^8."),
        mc("u3_n1_q7", "3 asosli daraja shaklida yozing (p. 25, ex 11b):", "3^7 \\cdot 27 = ?", "3^{10}", ["3^{21}", "3^9", "9^{10}"], "27 = 3^3 => 3^7 · 3^3 = 3^10."),
        mc("u3_n1_q8", "5 asosli daraja shaklida yozing (p. 25, ex 11d):", "5^4 \\cdot 125 = ?", "5^7", ["5^{12}", "5^6", "25^4"], "125 = 5^3 => 5^4 · 5^3 = 5^7."),
        mc("u3_n1_q9", "Bo‘linmani daraja shaklida yozing (p. 25, ex 12b):", "a^{18} : a^6 = ?", "a^{12}", ["a^3", "a^{24}", "a^{-12}"], "a^(18-6) = a^12."),
        mc("u3_n1_q10", "Qiymatini hisoblang (p. 25, ex 13a):", "4^7 : 4^3 = ?", "256", ["16", "64", "1024"], "4^(7-3) = 4^4 = 256.")
      ]
    },
    {
      id: "3-2",
      title: "Darajani darajaga ko‘tarish",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u3_n2_q1", "Darajani darajaga ko‘taring (p. 23):", "(3^2)^4 = ?", "3^8", ["3^6", "3^{16}", "6^4"], "Ko‘rsatkichlar ko‘paytiriladi: 3^(2·4) = 3^8."),
        mc("u3_n2_q2", "Ko‘paytmaning darajasini hisoblang (p. 23):", "(2 \\cdot 3)^4 = ?", "1296", ["216", "24", "64"], "2^4 · 3^4 = 16 · 81 = 1296."),
        fb("u3_n2_q3", "Ko‘paytmaning darajasi qoidasini to‘ldiring (p. 23):", "(ab)^n = a^n \\cdot ", "b^n", "", ["b^n", "b", "n", "ab"], "Har bir ko‘paytuvchi n-darajaga ko‘tariladi."),
        mc("u3_n2_q4", "Darajani darajaga ko‘taring (p. 26, ex 19a):", "(x^4)^3 = ?", "x^{12}", ["x^7", "x^{64}", "3x^4"], "x^(4·3) = x^12."),
        mc("u3_n2_q5", "Darajaga ko‘taring (p. 26, ex 17):", "(-3x^2)^2 = ?", "9x^4", ["-9x^4", "6x^4", "-6x^4"], "(-3)^2 = 9, (x^2)^2 = x^4."),
        mc("u3_n2_q6", "Amalni bajaring (p. 26, ex 20a):", "x^4 \\cdot (x^3)^2 = ?", "x^{10}", ["x^9", "x^{24}", "x^{11}"], "x^4 · x^6 = x^10."),
        mc("u3_n2_q7", "Amalni bajaring (p. 26, ex 20b):", "(a^2)^5 \\cdot (a^3)^2 = ?", "a^{16}", ["a^{12}", "a^{30}", "a^{60}"], "a^10 · a^6 = a^16."),
        mc("u3_n2_q8", "Amalni bajaring (p. 26, ex 20d):", "(b^4)^2 \\cdot b^3 = ?", "b^{11}", ["b^9", "b^{24}", "b^{14}"], "b^8 · b^3 = b^11."),
        mc("u3_n2_q9", "Darajaga ko‘taring (p. 26, ex 20c):", "(m^3n^2)^2 = ?", "m^6n^4", ["m^5n^4", "m^9n^4", "2m^3n^2"], "m^(3·2) n^(2·2) = m^6 n^4."),
        mc("u3_n2_q10", "SAT Practice (p. 28, ex 22): Ifodani yagona daraja shaklida yozing:", "a^3 b^6 = ?", "(ab^2)^3", ["(ab)^9", "(a^2b)^3", "(a^2b^2)^3"], "(ab^2)^3 = a^3 · (b^2)^3 = a^3 b^6.")
      ]
    },
    {
      id: "3-3",
      title: "Nolinchi, manfiy va kasr darajalar",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u3_n3_q1", "Nolinchi daraja xossasini to‘ldiring (p. 23):", "a^0 = ", "1", "\\; (a \\neq 0)", ["0", "1", "a", "-1"], "Noldan farqli har qanday sonning 0-darajasi 1 ga teng."),
        fb("u3_n3_q2", "Manfiy daraja formulasini to‘ldiring (p. 23):", "a^{-n} = ", "\\frac{1}{a^n}", "\\; (a \\neq 0)", ["\\frac{1}{a^n}", "-a^n", "a^n", "-\\frac{1}{a^n}"], "a^(-n) = 1 / a^n."),
        fb("u3_n3_q3", "Kasrning manfiy darajasi qoidasini to‘ldiring (p. 23):", "\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^{", "n", "}", ["n", "-n", "\\frac{1}{n}", "0"], "Surat va maxraj o‘rin almashadi, daraja musbatga o‘tadi."),
        mc("u3_n3_q4", "Hisoblang (p. 29, ex 37):", "0^3 + (-3)^0 - 2^{-2} = ?", "\\frac{3}{4}", ["-\\frac{1}{4}", "\\frac{5}{4}", "-3"], "0 + 1 - 1/4 = 3/4."),
        mc("u3_n3_q5", "Ishoraga e'tibor berib hisoblang (p. 24, ex 5a):", "-2^4 + (-3)^2 = ?", "-7", ["25", "-25", "7"], "-16 + 9 = -7."),
        mc("u3_n3_q6", "SAT Practice (p. 28, ex 10): Kasr darajani soddalashtiring:", "(27x^3)^{2/3}", "9x^2", ["18x^2", "9x^3", "3x^2"], "(3^3 · x^3)^(2/3) = 3^2 x^2 = 9x^2."),
        mc("u3_n3_q7", "SAT Practice (p. 27, ex 4): Kasrni soddalashtiring:", "\\frac{3a^7b^2c^5}{6a^2b^5c}", "\\frac{a^5c^4}{2b^3}", ["\\frac{a^5b^3}{2c^4}", "\\frac{2a^5c^4}{b^3}", "\\frac{a^9c^6}{2b^7}"], "3/6 = 1/2, a^5, b^(-3), c^4 => a^5c^4 / (2b^3)."),
        mc("u3_n3_q8", "SAT Practice (p. 28, ex 9): Soddalashtiring:", "\\frac{(4a^{-3}b^2)^3}{16ab^{-4}}", "\\frac{4b^{10}}{a^{10}}", ["\\frac{4a^{10}}{b^{10}}", "\\frac{64b^2}{16a^8}", "\\frac{4b^2}{a^{10}}"], "64a^(-9)b^6 / (16ab^(-4)) = 4 · a^(-10) · b^10."),
        mc("u3_n3_q9", "Hisoblang (p. 24, ex 5d):", "-7^2 - (-2)^4 = ?", "-65", ["33", "-33", "65"], "-49 - 16 = -65."),
        mc("u3_n3_q10", "Hisoblang (p. 24, ex 4m+n):", "(8 - 5)^3 + (7 - 10)^4 = ?", "108", ["0", "54", "-54"], "3^3 + (-3)^4 = 27 + 81 = 108.")
      ]
    },
    {
      id: "3-4",
      title: "Daraja qonunlari & Lug‘at",
      subtitle: "4-bosqich • Lug‘at",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u3_n4_q1", "Daraja asosiy atamalarini juftlang (p. 27):", [
          { en: "base", uz: "asos" },
          { en: "exponent", uz: "daraja ko‘rsatkichi" },
          { en: "product of powers", uz: "darajalar ko‘paytmasi" },
          { en: "quotient of powers", uz: "darajalar bo‘linmasi" }
        ], "Base — daraja ostidagi son yoki harf."),
        gl("u3_n4_q2", "Qoidalarni mos tarjimasi bilan juftlang (p. 27):", [
          { en: "power of a power", uz: "darajaning darajasi" },
          { en: "power of a product", uz: "ko‘paytmaning darajasi" },
          { en: "power of a quotient", uz: "kasrning darajasi" },
          { en: "law of exponents", uz: "darajalar qonunlari" }
        ], "Power of a quotient — kasrning surat va maxrajini darajaga ko‘tarish."),
        gl("u3_n4_q3", "Maxsus daraja atamalarini juftlang (p. 27):", [
          { en: "negative exponent", uz: "manfiy daraja" },
          { en: "nonzero base", uz: "nolga teng bo‘lmagan asos" },
          { en: "reciprocal power", uz: "teskari daraja" },
          { en: "fractional exponent", uz: "kasr daraja" }
        ], "Nonzero base — asos 0 dan farqli bo‘lishi sharti."),
        gl("u3_n4_q4", "Ildiz va daraja terminlarini juftlang (p. 27):", [
          { en: "square root", uz: "kvadrat ildiz" },
          { en: "cube root", uz: "kub ildiz" },
          { en: "exponential form", uz: "darajali ko‘rinish" },
          { en: "nth root", uz: "n-darajali ildiz" }
        ], "Cube root — uchinchi darajali ildiz."),
        fb("u3_n4_q5", "Kasr daraja va ildiz bog‘lanishi (p. 27):", "a^{m/n} = \\sqrt[n]{a^{", "m", "}}", ["m", "n", "-m", "m+n"], "Maxraj n ildiz darajasi, surat m esa ichki darajadir."),
        fb("u3_n4_q6", "Darajani darajaga ko‘tarish qoidasi (p. 23):", "(a^m)^n = a^{", "mn", "}", ["mn", "m+n", "m-n", "m^n"], "Ko‘rsatkichlar ko‘paytiriladi."),
        fb("u3_n4_q7", "Kasrning darajasi formulasini to‘ldiring (p. 23):", "\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{", "b^n", "}\\; (b \\neq 0)", ["b^n", "b", "nb", "a^n"], "Surat va maxraj alohida n-darajaga ko‘tariladi."),
        mc("u3_n4_q8", "Taqqoslang (p. 27, ex 23c): Qaysi son katta?", "6^{12} \\quad \\text{va} \\quad 2^{13} \\cdot 3^{11}", "6^{12} > 2^{13} \\cdot 3^{11}", ["6^{12} < 2^{13} \\cdot 3^{11}", "6^{12} = 2^{13} \\cdot 3^{11}", "\\text{Aniqlab bo‘lmaydi}"], "6^12 = 3 · (2^12 · 3^11), ikkinchisi esa 2 · (2^12 · 3^11)."),
        mc("u3_n4_q9", "Hisoblang (p. 23):", "(-0.7)^0 + 5^0 = ?", "2", ["0", "1", "-0.7"], "Har ikkalasi 1 ga teng: 1 + 1 = 2."),
        mc("u3_n4_q10", "Kasr darajani hisoblang (p. 27):", "16^{1/4} = ?", "2", ["4", "8", "1"], "2^4 = 16 bo‘lgani uchun 16^(1/4) = 2.")
      ]
    },
    {
      id: "3-5",
      title: "Eksponensial tenglamalar & SAT Sprint",
      subtitle: "5-bosqich • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u3_n5_q1", "SAT Practice (p. 28, ex 12): Agar x > 0 bo‘lsa, qiymatni toping:", "x^4 = 4 \\implies x^8 = ?", "16", ["2", "8", "64"], "x^8 = (x^4)^2 = 4^2 = 16."),
        mc("u3_n5_q2", "SAT Practice (p. 28, ex 11): g(x) funksiya uchun g(5) = 9·g(4) (c > 1) bo‘lsa, c = ?", "c^5 = 9 \\cdot c^4", "9", ["3", "4", "5"], "c^5 / c^4 = 9 => c = 9."),
        mc("u3_n5_q3", "SAT Practice (p. 28, ex 21): Shartga ko‘ra ko‘paytma qiymatini toping:", "3x + 4y = 16 \\implies 8^x \\cdot 16^y = ?", "2^{16}", ["2^8", "2^{12}", "2^{20}"], "(2^3)^x · (2^4)^y = 2^(3x+4y) = 2^16."),
        mc("u3_n5_q4", "SAT Practice (p. 29, ex 28): x ni toping:", "9^{x+1} = 27^{x-1}", "5", ["-4", "-2", "1"], "3^(2x+2) = 3^(3x-3) => 2x + 2 = 3x - 3 => x = 5."),
        mc("u3_n5_q5", "x ni toping (p. 29, ex 29):", "4^2 \\cdot 8^2 = 2^x \\implies x = ?", "10", ["8", "6", "12"], "(2^2)^2 · (2^3)^2 = 2^4 · 2^6 = 2^10."),
        mc("u3_n5_q6", "Tenglamani yeching (p. 29, ex 33):", "5^{x+1} + 2 \\cdot 5^x = 35", "1", ["2", "3", "4"], "5^x(5 + 2) = 35 => 7 · 5^x = 35 => 5^x = 5 => x = 1."),
        mc("u3_n5_q7", "Kasrni soddalashtiring (p. 29, ex 34):", "\\frac{3^{x+3}}{3^{x+2}} = ?", "3", ["9", "27", "3^x"], "3^(x+3 - x - 2) = 3^1 = 3."),
        mc("u3_n5_q8", "SAT Practice (p. 28, ex 18): Berilgan shart asosida kasr qiymatini toping:", "2x - 3y = 7 \\implies \\frac{9^x}{27^y} = ?", "3^7", ["3^3", "9^7", "27^7"], "3^(2x) / 3^(3y) = 3^(2x-3y) = 3^7."),
        mc("u3_n5_q9", "Harfli darajalar ko‘paytmasi (p. 26, ex 21c):", "a^{2m} \\cdot a^{m-3} = ?", "a^{3m-3}", ["a^{2m-3}", "a^{m+3}", "a^{3m+3}"], "a^(2m + m - 3) = a^(3m - 3)."),
        mc("u3_n5_q10", "Harfli darajalar bo‘linmasi (p. 26, ex 21h):", "x^{m+5} : x^{m-2} = ?", "x^7", ["x^3", "x^{2m+3}", "x^{-7}"], "x^((m+5)-(m-2)) = x^7.")
      ]
    },
    {
      id: "3-6",
      title: "Unit 3 Yakuniy Sinov",
      subtitle: "6-bosqich • Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u3_n6_q1", "SAT Practice (p. 35, ex 27): x ni toping:", "2^x \\cdot 4^{x+1} = 32^2", "\\frac{8}{3}", ["2", "\\frac{10}{3}", "4"], "2^x · 2^(2x+2) = 2^10 => 3x + 2 = 10 => x = 8/3."),
        mc("u3_n6_q2", "SAT Practice (p. 30, ex 41): Tenglamani yeching:", "(x - 2)^3 = (3x + 4)^3", "-3", ["-2", "-1", "1"], "x - 2 = 3x + 4 => -2x = 6 => x = -3."),
        mc("u3_n6_q3", "SAT Practice (p. 30, ex 45): Juft darajali tenglama ildizlari:", "x^6 = (2x - 1)^6", "1 \\text{ va } \\frac{1}{3}", ["\\text{Faqat } 1", "-1 \\text{ va } 2", "1 \\text{ va } -\\frac{1}{3}"], "x = 2x - 1 => x = 1; yoki x = -(2x - 1) => 3x = 1 => x = 1/3."),
        mc("u3_n6_q4", "SAT Practice (p. 30, ex 46): x ni toping:", "x^3 = (9 - 2x)^3", "3", ["9", "-3", "4.5"], "x = 9 - 2x => 3x = 9 => x = 3."),
        mc("u3_n6_q5", "SAT Practice (p. 30, ex 47): x ni toping:", "27x^3 = (x - 12)^3", "-6", ["3", "9", "12"], "(3x)^3 = (x - 12)^3 => 3x = x - 12 => x = -6."),
        mc("u3_n6_q6", "SAT Practice (p. 28, ex 13): Berilgan tenglikka ko‘ra qiymatni toping:", "x^5y = 10 \\implies x^{10}y^2 = ?", "100", ["20", "50", "80"], "10^2 = 100."),
        mc("u3_n6_q7", "SAT Sistema (p. 28, ex 14): Tenglamalar sistemasidan b ni toping:", "3^{a+1} = 27,\\; 4^{a+b} = 64 \\implies b = ?", "1", ["2", "3", "0"], "a + 1 = 3 => a = 2. Keyin 2 + b = 3 => b = 1."),
        mc("u3_n6_q8", "Tenglamadan musbat ildizni toping (p. 30, ex 48):", "(x^2 + 2)^2 = (x + 8)^2 \\; (x > 0)", "3", ["2", "4", "6"], "x^2 + 2 = x + 8 => x^2 - x - 6 = 0 => (x - 3)(x + 2) = 0 => x = 3."),
        mc("u3_n6_q9", "Tenglamani yeching (p. 30, ex 42):", "(2x)^5 = 32^2 \\implies x = ?", "2", ["1", "4", "8"], "2^5 x^5 = 2^10 => x^5 = 32 => x = 2."),
        mc("u3_n6_q10", "Tenglamani yeching (p. 30, ex 49): x > 1 bo‘lsa x = ?", "(x + 1)^2 = (3x - 3)^2 \\; (x > 1)", "2", ["3", "4", "1.5"], "x + 1 = 3x - 3 => 2x = 4 => x = 2.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/unit4.js
// ==========================================

const unit4Data = {
  id: 4,
  title: "Unit 4: Monomials",
  titleUz: "Birhadlar va Standart Shakl",
  desc: "Birhad darajasi, bosh koeffitsiyent, ko‘paytirish va darajaga ko‘tarish (Kitob 31–34 betlar)",
  color: "yellow",
  bannerBg: "bg-gradient-to-r from-[#ffc800] to-[#e6a800]",
  lessons: [
    {
      id: "4-1",
      title: "Birhad tushunchasi, koeffitsiyent va daraja",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u4_n1_q1", "Bosh koeffitsiyent (LC) va darajani toping (p. 31):", "-7x^2y^3", "\\text{LC} = -7,\\; \\text{daraja} = 5", ["\\text{LC} = 7,\\; \\text{daraja} = 5", "\\text{LC} = -7,\\; \\text{daraja} = 6", "\\text{LC} = 5,\\; \\text{daraja} = -7"], "Bosh koeffitsiyent -7, daraja esa o‘zgaruvchilar darajalari yig‘indisi: 2 + 3 = 5."),
        fb("u4_n1_q2", "Birhadning darajasini aniqlang (p. 31):", "\\text{deg}(5x^3y^2z) = 3 + 2 + 1 = ", "6", "", ["5", "6", "11", "3"], "z ning darajasi 1 ga teng, jami: 3 + 2 + 1 = 6."),
        fb("u4_n1_q3", "O‘xshash birhadlarni qo‘shing (p. 31):", "4x^2y + 7x^2y = ", "11", "x^2y", ["11", "28", "3", "11x"], "4 + 7 = 11."),
        mc("u4_n1_q4", "O‘xshash birhadlar juftini toping (p. 31):", "\\text{Qaysi hadlar } 3x^2y \\text{ ga o‘xshash?}", "-5x^2y", ["3xy^2", "3x^2", "-5xy"], "O‘zgaruvchilar va ularning darajalari (x^2y) bir xil bo‘lishi kerak."),
        mc("u4_n1_q5", "Birhad darajasini hisoblang (p. 31):", "3x^2y^3z", "6", ["5", "3", "7"], "2 + 3 + 1 = 6."),
        mc("u4_n1_q6", "Qaysi ifoda BIRHAD emas? (p. 31):", "\\text{Ta'rif bo‘yicha toping:}", "x^2 + 3y", ["-7x^3y", "0.5a^4", "12"], "Qo‘shish (+) belgisi orqali ikki hadga ajralgani uchun x^2 + 3y ko‘phaddir."),
        mc("u4_n1_q7", "Koeffitsiyentni toping:", "-abc", "-1", ["0", "1", "-3"], "Harf oldida son yozilmasa, u 1 yoki -1 ga teng bo‘ladi."),
        mc("u4_n1_q8", "Birhadlar ayirmasini toping (p. 31):", "9m^3n - 14m^3n", "-5m^3n", ["5m^3n", "-5m^6n^2", "23m^3n"], "9 - 14 = -5."),
        mc("u4_n1_q9", "Ozod son birhadning darajasi nechaga teng?", "25 \\; (= 25x^0)", "0", ["1", "25", "2"], "O‘zgaruvchi qatnashmagan sonning darajasi 0 ga teng."),
        mc("u4_n1_q10", "Uchta o‘xshash birhadni ixchamlang:", "2a^2b - 7a^2b + 9a^2b", "4a^2b", ["18a^2b", "-4a^2b", "4a^6b^3"], "(2 - 7 + 9)a^2b = 4a^2b.")
      ]
    },
    {
      id: "4-2",
      title: "Birhadlarni ko‘paytirish",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u4_n2_q1", "Birhadlarni ko‘paytiring (p. 31, ex 1a):", "-6x^2y^3 \\cdot 0.5xy^2", "-3x^3y^5", ["3x^3y^5", "-3x^2y^6", "-12x^3y^5"], "-6 · 0.5 = -3, x^3, y^5."),
        mc("u4_n2_q2", "Birhadlarni ko‘paytiring (p. 31, ex 2b):", "3a^4b \\cdot (-2ab^2)", "-6a^5b^3", ["-6a^4b^2", "6a^5b^3", "-5a^5b^3"], "3 · (-2) = -6, a^(4+1)=a^5, b^(1+2)=b^3."),
        mc("u4_n2_q3", "Birhadlarni ko‘paytiring (p. 31, ex 1c):", "-1.2a^3b \\cdot 4ab^2", "-4.8a^4b^3", ["4.8a^4b^3", "-4.8a^3b^2", "-3.6a^4b^3"], "-1.2 · 4 = -4.8, a^4b^3."),
        mc("u4_n2_q4", "Birhadlarni ko‘paytiring (p. 31, ex 1d):", "0.8x^2z \\cdot (-5xz^3)", "-4x^3z^4", ["4x^3z^4", "-40x^3z^4", "-4x^2z^3"], "0.8 · (-5) = -4, x^3z^4."),
        mc("u4_n2_q5", "Birhadlarni ko‘paytiring (p. 31, ex 1f):", "2.5p^3q^2 \\cdot (-4pq)", "-10p^4q^3", ["10p^4q^3", "-10p^3q^2", "-1.5p^4q^3"], "2.5 · (-4) = -10, p^4q^3."),
        fb("u4_n2_q6", "Standart shaklga keltiring (p. 32, ex 4b):", "0.6x^3y \\cdot (-0.5xy^3) = ", "-0.3", "x^4y^4", ["-0.3", "0.3", "-3", "0.1"], "0.6 · (-0.5) = -0.3."),
        mc("u4_n2_q7", "Birhadlarni ko‘paytiring (p. 31, ex 2f):", "-9x^3y^2 \\cdot (-0.2xy)", "1.8x^4y^3", ["-1.8x^4y^3", "18x^4y^3", "1.8x^3y^2"], "(-9) · (-0.2) = +1.8."),
        mc("u4_n2_q8", "Birhadlarni ko‘paytiring (p. 31, ex 2h):", "-3m^5 \\cdot 6m^2n", "-18m^7n", ["18m^7n", "-18m^{10}n", "3m^7n"], "-18m^7n."),
        mc("u4_n2_q9", "Standart shaklga keltiring (p. 32, ex 4a):", "5ab \\cdot 0.7bc \\cdot 40ac", "140a^2b^2c^2", ["14a^2b^2c^2", "140abc", "280a^2b^2c^2"], "5 · 40 · 0.7 = 140, har bir harf 2-darajada."),
        mc("u4_n2_q10", "Birhadlarni ko‘paytiring (p. 32, ex 4d):", "-a^3b \\cdot 3a^2b^4", "-3a^5b^5", ["3a^5b^5", "-3a^6b^4", "-3ab"], "-3a^5b^5.")
      ]
    },
    {
      id: "4-3",
      title: "Birhadni darajaga ko‘tarish",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u4_n3_q1", "Kubga ko‘taring (p. 33, ex a):", "(-4a^2b)^3", "-64a^6b^3", ["64a^6b^3", "-12a^6b^3", "-64a^5b^4"], "(-4)^3 = -64, a^6b^3."),
        mc("u4_n3_q2", "Kvadratga ko‘taring (p. 33, ex c):", "(-3m^4n)^2", "9m^8n^2", ["-9m^8n^2", "9m^6n^2", "-6m^8n^2"], "Juft darajada minus yo‘qoladi: 9m^8n^2."),
        fb("u4_n3_q3", "Koeffitsiyentni toping (p. 33, ex f):", "(-6x^2y^4)^2 = ", "36", "x^4y^8", ["36", "-36", "12", "-12"], "(-6)^2 = 36."),
        mc("u4_n3_q4", "4-darajaga ko‘taring (p. 33, ex d):", "(5ab^3)^4", "625a^4b^{12}", ["20a^4b^{12}", "625a^4b^7", "125a^4b^{12}"], "5^4 = 625, b^(3·4) = b^12."),
        mc("u4_n3_q5", "5-darajaga ko‘taring (p. 33, ex g):", "(2p^3q)^5", "32p^{15}q^5", ["10p^{15}q^5", "32p^8q^5", "16p^{15}q^5"], "2^5 = 32, p^(3·5) = p^15, q^5."),
        mc("u4_n3_q6", "Kubga ko‘taring (p. 33, ex k):", "(-2cd)^3", "-8c^3d^3", ["8c^3d^3", "-6c^3d^3", "-8cd^3"], "(-2)^3 = -8, c^3d^3."),
        fb("u4_n3_q7", "s ning darajasini toping (p. 33, ex l):", "(9rs^2)^2 = 81r^2s^{", "4", "}", ["2", "4", "6", "8"], "(s^2)^2 = s^4."),
        mc("u4_n3_q8", "Kubga ko‘taring (p. 33, ex n):", "(-8x^2y^3)^3", "-512x^6y^9", ["512x^6y^9", "-24x^6y^9", "-512x^5y^6"], "(-8)^3 = -512, x^6y^9."),
        mc("u4_n3_q9", "Soddalashtiring (p. 32, ex 5a):", "(-0.2y)^3 \\cdot 50y^2", "-0.4y^5", ["0.4y^5", "-4y^5", "-0.04y^6"], "-0.008y^3 · 50y^2 = -0.4y^5."),
        mc("u4_n3_q10", "Soddalashtiring (p. 32, ex 5c):", "(-0.6x^3)^2 \\cdot (-5x^4)", "-1.8x^{10}", ["1.8x^{10}", "-3x^{10}", "-1.8x^{24}"], "0.36x^6 · (-5x^4) = -1.8x^10.")
      ]
    },
    {
      id: "4-4",
      title: "Birhad atamalari & Standart shakl",
      subtitle: "4-bosqich • Lug‘at",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u4_n4_q1", "Birhad atamalarini juftlang (p. 33):", [
          { en: "monomial", uz: "birhad" },
          { en: "degree of a term", uz: "had darajasi" },
          { en: "numerical factor", uz: "sonli ko‘paytuvchi" },
          { en: "literal factor", uz: "harfli ko‘paytuvchi" }
        ], "Numerical factor — koeffitsiyent."),
        gl("u4_n4_q2", "Birhad xossalarini juftlang (p. 33):", [
          { en: "standard form of a monomial", uz: "birhadning standart ko‘rinishi" },
          { en: "like monomials", uz: "o‘xshash birhadlar" },
          { en: "leading coefficient", uz: "bosh koeffitsiyent" },
          { en: "power of variable", uz: "o‘zgaruvchining darajasi" }
        ], "Like monomials — bir xil darajali va bir xil harfli hadlar."),
        gl("u4_n4_q3", "Birhad turlarini juftlang (p. 33):", [
          { en: "simplest term", uz: "eng sodda had" },
          { en: "negative term", uz: "manfiy had" },
          { en: "positive term", uz: "musbat had" },
          { en: "product form", uz: "ko‘paytma ko‘rinishi" }
        ], "Product form — ko‘paytma holidagi yozuv."),
        gl("u4_n4_q4", "Atamalarni bog‘lang (p. 33):", [
          { en: "coefficient sign", uz: "koeffitsiyent ishorasi" },
          { en: "algebraic term", uz: "algebraik had" },
          { en: "term with variables", uz: "o‘zgaruvchili had" },
          { en: "degree of monomial", uz: "birhad darajasi" }
        ], "Algebraic term — bitta had."),
        fb("u4_n4_q5", "Birhadlarni ko‘paytirish qoidasi (p. 31):", "(ax^m)(bx^n) = (ab)x^{", "m+n", "}", ["m+n", "mn", "m-n", "2m"], "Sonlar ko‘paytiriladi, darajalar qo‘shiladi."),
        mc("u4_n4_q6", "Standart shaklga keltiring (p. 32, ex 7a):", "(2ab)^2 \\cdot (-3ab)^3", "-108a^5b^5", ["108a^5b^5", "-36a^5b^5", "-108a^6b^6"], "4a^2b^2 · (-27a^3b^3) = -108a^5b^5."),
        mc("u4_n4_q7", "Standart shaklga keltiring (p. 33, ex w):", "(a^{n+2})^2 = ?", "a^{2n+4}", ["a^{n+4}", "a^{2n+2}", "a^{n^2+4}"], "2(n + 2) = 2n + 4."),
        mc("u4_n4_q8", "Standart shaklga keltiring (p. 33, ex z):", "(-3x^4y)^3 = ?", "-27x^{12}y^3", ["27x^{12}y^3", "-9x^{12}y^3", "-27x^7y^3"], "(-3)^3 = -27, (x^4)^3 = x^12."),
        fb("u4_n4_q9", "Daraja yig‘indisi (p. 33, ex x):", "(c^{3n})^3 = c^{", "9n", "}", ["9n", "6n", "3n", "27n"], "3n · 3 = 9n."),
        mc("u4_n4_q10", "Soddalashtiring (p. 31, ex 2i):", "-8p^2q \\cdot 0.25pq^3", "-2p^3q^4", ["2p^3q^4", "-4p^3q^4", "-2p^2q^3"], "-8 · 0.25 = -2, p^3q^4.")
      ]
    },
    {
      id: "4-5",
      title: "Birhadli kasrlar & SAT Amaliyot",
      subtitle: "5-bosqich • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u4_n5_q1", "SAT Practice (p. 33, ex 2): Soddalashtiring:", "\\frac{(2a^3b^{-2})^2}{8a^4b^{-1}}", "\\frac{a^2}{2b^3}", ["\\frac{2a^2}{b^3}", "\\frac{a^2b^3}{2}", "\\frac{a^{10}}{2b^5}"], "4a^6b^(-4) / (8a^4b^(-1)) = a^2 / (2b^3)."),
        mc("u4_n5_q2", "SAT Practice (p. 34, ex 5): Soddalashtiring:", "\\frac{12x^3y}{(3x^{-1}y)^2}", "\\frac{4x^5}{3y}", ["\\frac{4x}{3y}", "\\frac{4x^5y}{3}", "\\frac{3x^5}{4y}"], "12x^3y / (9x^(-2)y^2) = 4x^5 / (3y)."),
        fb("u4_n5_q3", "Daraja ko‘rsatkichini aniqlang (p. 34, ex 8):", "(x^4)^3 \\cdot x^5 = x^{", "17", "}", ["12", "15", "17", "20"], "x^12 · x^5 = x^17."),
        mc("u4_n5_q4", "SAT Practice (p. 34, ex 11): Kasrni soddalashtiring:", "\\frac{(9x^2y^3)^2}{3xy^4}", "27x^3y^2", ["27x^3y^6", "81x^3y^2", "27x^4y^2"], "81x^4y^6 / (3xy^4) = 27x^3y^2."),
        mc("u4_n5_q5", "SAT Practice (p. 34, ex 3): x > 0 uchun k ni toping:", "(x^k)^2 \\cdot (x^5)^3 = x^{21} \\implies k = ?", "3", ["2", "4", "5"], "2k + 15 = 21 => k = 3."),
        mc("u4_n5_q6", "SAT Practice (p. 34, ex 4): Ko‘paytiring:", "(mn^{-3})^{-2} \\cdot (mn^2)^3", "mn^{12}", ["m^{-1}n^{12}", "m^{-1}n^6", "m^5n^6"], "m^(-2)n^6 · m^3n^6 = mn^12."),
        mc("u4_n5_q7", "SAT Practice (p. 34, ex 6): x > 0 uchun soddalashtiring:", "(x^7 \\cdot x^3)^{1/2}", "x^5", ["x^2", "x^{10}", "x^{21}"], "(x^10)^(1/2) = x^5."),
        mc("u4_n5_q8", "SAT Practice (p. 34, ex 16): Agar x > 0 bo‘lsa, x kubining qiymatini toping:", "x^4 = 81,\\; x > 0 \\implies x^3 = ?", "27", ["9", "81", "243"], "x = 3 => 3^3 = 27."),
        mc("u4_n5_q9", "SAT Practice (p. 34, ex 9): t va s qiymatlarini toping:", "a^2b^{-1} \\cdot a^{-5}b^3 = a^tb^s", "t = -3,\\; s = 2", ["t = 3,\\; s = 2", "t = -7,\\; s = 2", "t = -3,\\; s = -2"], "2 + (-5) = -3, -1 + 3 = 2."),
        mc("u4_n5_q10", "SAT Practice (p. 34, ex 7): x > 0 va x ≠ 1 bo‘lsa, a = ?", "\\frac{x^{a-6}}{x^2} = x^{11} \\implies a = ?", "19", ["15", "17", "13"], "a - 6 - 2 = 11 => a = 19.")
      ]
    },
    {
      id: "4-6",
      title: "Unit 4 Yakuniy Sinov",
      subtitle: "6-bosqich • Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u4_n6_q1", "Kitob masalasi (p. 32, ex 6): Ko‘lda 80x⁵ ta muz kubi bor. Har kuni (0.4x³)² ta erisa, necha kunda tugaydi?", "\\frac{80x^5}{(0.4x^3)^2} = ?", "\\frac{500}{x}", ["500x", "\\frac{200}{x}", "320x"], "(0.4x^3)^2 = 0.16x^6 => 80x^5 / 0.16x^6 = 500/x."),
        mc("u4_n6_q2", "Murakkab ko‘paytma (p. 32, ex 5f):", "(-0.4x^5y^6)^3 \\cdot (-1000x^5y^{10})", "64x^{20}y^{28}", ["-64x^{20}y^{28}", "64x^{15}y^{28}", "40x^{20}y^{28}"], "(-0.4)^3 = -0.064; -0.064 · (-1000) = 64. x^(15+5)=x^20, y^(18+10)=y^28."),
        mc("u4_n6_q3", "Soddalashtiring (p. 32, ex 7b):", "(-0.2xy)^3 \\cdot (-5xy)^2", "-0.2x^5y^5", ["0.2x^5y^5", "-2x^5y^5", "-0.04x^5y^5"], "-0.008x^3y^3 · 25x^2y^2 = -0.2x^5y^5."),
        mc("u4_n6_q4", "Soddalashtiring (p. 32, ex 7c):", "-(3xy)^2 \\cdot (-3x)^3", "243x^5y^2", ["-243x^5y^2", "81x^5y^2", "-81x^5y^2"], "-(9x^2y^2) · (-27x^3) = +243x^5y^2."),
        mc("u4_n6_q5", "Soddalashtiring (p. 32, ex 7d):", "(-0.5ac^2)^2 \\cdot (-2a^2c)^4", "4a^{10}c^8", ["-4a^{10}c^8", "2a^{10}c^8", "4a^8c^8"], "0.25a^2c^4 · 16a^8c^4 = 4a^10c^8."),
        mc("u4_n6_q6", "SAT Practice (p. 34, ex 18): x > 0 uchun t ni toping:", "\\frac{x^{2t} \\cdot x^5}{x^3} = x^{17} \\implies t = ?", "7.5", ["6", "7", "8"], "2t + 5 - 3 = 17 => 2t = 15 => t = 7.5."),
        mc("u4_n6_q7", "Ko‘paytiring (p. 33, ex 10g):", "12p^2q^3 \\cdot (0.1pq^2)^3", "0.012p^5q^9", ["0.12p^5q^9", "1.2p^5q^9", "0.012p^3q^6"], "12p^2q^3 · 0.001p^3q^6 = 0.012p^5q^9."),
        mc("u4_n6_q8", "Soddalashtiring (p. 33, ex 10f):", "-0.5x^3y^2 \\cdot (0.2xy^3)^2", "-0.02x^5y^8", ["0.02x^5y^8", "-0.2x^5y^8", "-0.02x^4y^6"], "-0.5x^3y^2 · 0.04x^2y^6 = -0.02x^5y^8."),
        mc("u4_n6_q9", "Bo‘linmani soddalashtiring (p. 34):", "\\frac{36m^5n^4}{-9m^2n}", "-4m^3n^3", ["4m^3n^3", "-4m^7n^5", "-27m^3n^3"], "36/(-9) = -4, m^(5-2)=m^3, n^(4-1)=n^3."),
        mc("u4_n6_q10", "Soddalashtiring (p. 32, ex 7e):", "(-3mn^2)^4 \\cdot (-mn)^3", "-81m^7n^{11}", ["81m^7n^{11}", "-27m^7n^{11}", "-81m^7n^9"], "81m^4n^8 · (-m^3n^3) = -81m^7n^11.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/unit5.js
// ==========================================

const unit5Data = {
  id: 5,
  title: "Unit 5: Adding and Subtracting Polynomials",
  titleUz: "Ko‘phadlarni Qo‘shish va Ayirish",
  desc: "O‘xshash hadlarni jamlash, ko‘phadlarni standart shaklda qo‘shish, ayirish va tenglamalar (Kitob 35–38 betlar)",
  color: "green",
  bannerBg: "bg-gradient-to-r from-[#58cc02] to-[#23ac00]",
  lessons: [
    {
      id: "5-1",
      title: "Ko‘phad va o‘xshash hadlarni jamlash",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u5_n1_q1", "SAT Practice (p. 37, ex 1): O‘xshash hadlarni qo‘shing:", "7x + 5x - 3xy + 9xy", "12x + 6xy", ["12x + 12xy", "2x + 6xy", "12x + xy"], "7x + 5x = 12x va -3xy + 9xy = +6xy."),
        mc("u5_n1_q2", "SAT Practice (p. 37, ex 2): Soddalashtiring:", "4a^2 + 3a - 2a^2 - 5a", "2a^2 - 2a", ["6a^2 - 2a", "2a^2 + 2a", "-2a"], "(4a^2 - 2a^2) + (3a - 5a) = 2a^2 - 2a."),
        mc("u5_n1_q3", "SAT Practice (p. 37, ex 3): Soddalashtiring:", "6x^2 - 4x + 3x^2 + 7x", "9x^2 + 3x", ["3x^2 + 3x", "9x^2 - 3x", "6x^2 + 3x"], "9x^2 + 3x."),
        mc("u5_n1_q4", "SAT Practice (p. 37, ex 5): Soddalashtiring:", "5a^2 - 3a + 2a^2 + 7a", "7a^2 + 4a", ["3a^2 + 4a", "7a^2 - 4a", "5a^2 + 4a"], "7a^2 + 4a."),
        mc("u5_n1_q5", "SAT Practice (p. 37, ex 9): Soddalashtiring:", "7x^3 - 5x^2 + 2x^3 + 3x^2", "9x^3 - 2x^2", ["5x^3 - 2x^2", "9x^3 + 2x^2", "5x^3 + 2x^2"], "9x^3 - 2x^2."),
        mc("u5_n1_q6", "O‘xshash hadlarni ixchamlang (p. 36, ex 1d):", "5x^2 - 3x^2 + 6x - 4x + 7", "2x^2 + 2x + 7", ["8x^2 + 2x + 7", "2x^2 + 10x + 7", "2x^2 - 2x + 7"], "(5-3)x^2 + (6-4)x + 7 = 2x^2 + 2x + 7."),
        mc("u5_n1_q7", "Ixchamlang (p. 36, ex 1e):", "4a^3 + 2a^2 - a^3 + 5a^2 - a", "3a^3 + 7a^2 - a", ["5a^3 + 7a^2 - a", "3a^3 + 3a^2 - a", "3a^3 + 7a^2 + a"], "3a^3 + 7a^2 - a."),
        mc("u5_n1_q8", "Soddalashtiring (p. 36, ex 1g):", "6a^2b - 3ab^2 + 2a^2b - 5ab^2 + 4", "8a^2b - 8ab^2 + 4", ["8a^2b + 2ab^2 + 4", "4a^2b - 8ab^2 + 4", "4"], "8a^2b - 8ab^2 + 4."),
        mc("u5_n1_q9", "SAT Practice (p. 37, ex 10):", "4ab - 3a^2 + 6ab - 2a^2", "10ab - 5a^2", ["2ab - 5a^2", "10ab + 5a^2", "2ab + 5a^2"], "10ab - 5a^2."),
        mc("u5_n1_q10", "SAT Practice (p. 38, ex 19):", "6x^3y - 2x^2y^2 + 4x^3y + 3x^2y^2 - 5x^3y", "5x^3y + x^2y^2", ["5x^3y - x^2y^2", "5x^3y + 5x^2y^2", "5x^3y - 5x^2y^2"], "(6+4-5)x^3y + (-2+3)x^2y^2 = 5x^3y + x^2y^2.")
      ]
    },
    {
      id: "5-2",
      title: "Ko‘phadlarni qo‘shish va standart shakl",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        fb("u5_n2_q1", "Ko‘phadlar yig‘indisida ishorani qo‘ying (p. 35):", "(3x^3 + 2x^2) + (x^3 - 4x^2) = 4x^3 ", "-", " 2x^2", ["+", "-", "\\times", "\\div"], "2x^2 - 4x^2 = -2x^2."),
        fb("u5_n2_q2", "Standart shaklga keltiring (p. 36, ex 3a):", "(1 + 3a) + (a^2 - 2a) = a^2 + ", "a", " + 1", ["a", "5a", "-a", "3a"], "Darajasi kamayish tartibida: a^2 + a + 1."),
        fb("u5_n2_q3", "O‘nlik koeffitsiyentli yig‘indi (p. 36, ex 4b):", "(-0.8b^2 + 7.4b) + (5.6b - 0.2b^2) = ", "-b^2", " + 13b", ["-b^2", "b^2", "-0.6b^2", "-b"], "-0.8b^2 - 0.2b^2 = -b^2."),
        mc("u5_n2_q4", "Qo‘shishni bajaring (p. 36, ex 5e):", "9a^2b + (-4a^2b + 3b^2) + (2a^2b - 6b^2 + 1)", "7a^2b - 3b^2 + 1", ["7a^2b + 3b^2 + 1", "15a^2b - 3b^2 + 1", "7a^2b - 9b^2 + 1"], "(9 - 4 + 2)a^2b + (3 - 6)b^2 + 1 = 7a^2b - 3b^2 + 1."),
        fb("u5_n2_q5", "Ko‘phadlar yig‘indisini yakunlang (p. 35):", "(3x^2 - 5x + 1) + (2x^2 + 5x - 4) = 5x^2 ", "-", " 3", ["+", "-", "\\times", "="], "-5x + 5x = 0, 1 - 4 = -3."),
        mc("u5_n2_q6", "Standart shaklda yozing (p. 36, ex 4c):", "8x^2 + (4.5 - x^2) - (5.4x^2 - 1)", "1.6x^2 + 5.5", ["1.6x^2 + 3.5", "3.6x^2 + 5.5", "12.4x^2 + 5.5"], "(8 - 1 - 5.4)x^2 + (4.5 + 1) = 1.6x^2 + 5.5."),
        mc("u5_n2_q7", "Standart shaklga keltiring (p. 36, ex 4d):", "(7.3y - y^2 + 4) + 0.5y^2 - (8.7y - 2.4y^2)", "1.9y^2 - 1.4y + 4", ["-2.9y^2 - 1.4y + 4", "1.9y^2 + 16y + 4", "2.9y^2 - 1.4y + 4"], "(-1 + 0.5 + 2.4)y^2 + (7.3 - 8.7)y + 4 = 1.9y^2 - 1.4y + 4."),
        mc("u5_n2_q8", "Qo‘shing (p. 35 misol):", "(3x^3 + 2x^2 - 5x + 4) + (x^3 - 4x^2 + 3x - 7)", "4x^3 - 2x^2 - 2x - 3", ["4x^3 + 6x^2 - 2x - 3", "2x^3 - 2x^2 - 2x - 3", "4x^3 - 2x^2 + 8x - 3"], "(3+1)x^3 + (2-4)x^2 + (-5+3)x + (4-7) = 4x^3 - 2x^2 - 2x - 3."),
        mc("u5_n2_q9", "Soddalashtiring (p. 36, ex 5a):", "(a^2 - 0.6a + 1.5) + (0.9a^2 - 1.4a) - (1.8a^2 - 2a)", "0.1a^2 + 1.5", ["-0.1a^2 + 1.5", "0.1a^2 - 4a + 1.5", "3.7a^2 + 1.5"], "(1 + 0.9 - 1.8)a^2 + (-0.6 - 1.4 + 2)a + 1.5 = 0.1a^2 + 1.5."),
        mc("u5_n2_q10", "Soddalashtiring (p. 37, ex 7):", "(3a^2 + 5a - 2) + (2a^2 - 3a + 4)", "5a^2 + 2a + 2", ["a^2 + 2a + 2", "5a^2 - 2a + 2", "5a^2 + 8a + 2"], "5a^2 + 2a + 2.")
      ]
    },
    {
      id: "5-3",
      title: "Ko‘phadlarni ayirish amali",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u5_n3_q1", "SAT Practice (p. 37, ex 4): Ayirmani bajaring:", "(2x^2 + 3x) - (x^2 - 5x)", "x^2 + 8x", ["3x^2 - 2x", "x^2 - 2x", "3x^2 + 8x"], "2x^2 + 3x - x^2 + 5x = x^2 + 8x."),
        fb("u5_n3_q2", "Ayirmada koeffitsiyentni toping (p. 35):", "(5x^3 - 3x^2) - (2x^3 + x^2) = 3x^3 - ", "4", "x^2", ["2", "3", "4", "6"], "-3x^2 - x^2 = -4x^2."),
        mc("u5_n3_q3", "SAT Practice (p. 37, ex 8):", "(x^2 - 3x + 4) - (2x^2 - x - 1)", "-x^2 - 2x + 5", ["x^2 - 2x + 5", "-x^2 + 2x + 5", "x^2 + 2x + 5"], "-x^2 - 2x + 5."),
        mc("u5_n3_q4", "Ayirmani yozing (p. 36, ex 3c):", "(b^2 - b + 7) - (6b^2 + b + 8)", "-5b^2 - 2b - 1", ["-5b^2 - 1", "7b^2 - 2b - 1", "-5b^2 + 2b - 1"], "-5b^2 - 2b - 1."),
        mc("u5_n3_q5", "Ayirmani hisoblang (p. 36, ex 3d):", "(8n^3 - 3n^2) - (7 + 8n^3 - 2n^2)", "-n^2 - 7", ["-5n^2 - 7", "-n^2 + 7", "16n^3 - n^2 - 7"], "8n^3 - 8n^3 = 0; -3n^2 + 2n^2 = -n^2; -7."),
        mc("u5_n3_q6", "SAT Practice (p. 37, ex 11):", "(3x^2 - 2x + 5) - (5x^2 - 7x + 3) + (2x^2 - x)", "4x + 2", ["4x - 2", "10x^2 + 4x + 2", "-4x + 2"], "(3-5+2)x^2 + (-2+7-1)x + (5-3) = 4x + 2."),
        fb("u5_n3_q7", "Soddalashtiring (p. 36, ex 5f):", "(xy + x^2 + y^2) - (x^2 + y^2 - 3xy) - 2xy = ", "2xy", "", ["2xy", "0", "-2xy", "4xy"], "x^2 va y^2 qisqaradi, xy + 3xy - 2xy = 2xy."),
        mc("u5_n3_q8", "SAT Practice (p. 38, ex 13):", "(2x^3 + x^2 - 3) - (x^3 - 4x^2 + 2) + (3x^3 - x^2 + 1)", "4x^3 + 4x^2 - 4", ["6x^3 - 2x^2 - 4", "4x^3 - 4x^2 - 4", "6x^3 + 4x^2 - 4"], "4x^3 + 4x^2 - 4."),
        mc("u5_n3_q9", "SAT Practice (p. 38, ex 16):", "3x^4 - 2x^3 + 5x^2 - (x^4 - 4x^3 + 2x^2) + (2x^4 - x^2)", "4x^4 + 2x^3 + 2x^2", ["6x^4 + 2x^3 + 4x^2", "4x^4 - 2x^3 + 2x^2", "6x^4 - 2x^3 + 4x^2"], "(3-1+2)x^4 + (-2+4)x^3 + (5-2-1)x^2 = 4x^4 + 2x^3 + 2x^2."),
        mc("u5_n3_q10", "SAT Practice (p. 38, ex 18):", "(x^2 + y^2) - (2xy + x^2 + y^2) + (3xy - x^2)", "xy - x^2", ["0", "-2xy", "x^2"], "x^2+y^2 - 2xy - x^2 - y^2 + 3xy - x^2 = xy - x^2.")
      ]
    },
    {
      id: "5-4",
      title: "Ko‘phad atamalari & Qiymat topish",
      subtitle: "4-bosqich • Lug‘at",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u5_n4_q1", "Ko‘phad atamalarini juftlang (p. 37):", [
          { en: "polynomial", uz: "ko‘phad" },
          { en: "leading term", uz: "bosh had" },
          { en: "polynomial sum", uz: "ko‘phadlar yig‘indisi" },
          { en: "reorder terms", uz: "hadlarni qayta tartiblash" }
        ], "Leading term — eng yuqori darajali had."),
        gl("u5_n4_q2", "Amallarni tarjimasi bilan juftlang (p. 37):", [
          { en: "subtract polynomials", uz: "ko‘phadlarni ayirish" },
          { en: "reduce expression", uz: "ifodani qisqartirish" },
          { en: "standard form", uz: "standart ko‘rinish" },
          { en: "trinomial", uz: "uchhad" }
        ], "Trinomial — 3 ta haddan iborat ko‘phad."),
        gl("u5_n4_q3", "Tushunchalarni juftlang (p. 35–37):", [
          { en: "degree of polynomial", uz: "ko‘phad darajasi" },
          { en: "descending order", uz: "kamayish tartibi" },
          { en: "opposite polynomial", uz: "qarama-qarshi ko‘phad" },
          { en: "collect like terms", uz: "o‘xshash hadlarni jamlash" }
        ], "Descending order — eng katta darajadan boshlab tartiblash."),
        mc("u5_n4_q4", "Avval soddalashtiring, so‘ng a = -3 dagi qiymatini toping (p. 36, ex 2c):", "6a^3 - a^3 + 4a^3 + a^4 - 8a^3", "54", ["108", "-54", "27"], "a^4 + a^3 = (-3)^4 + (-3)^3 = 81 - 27 = 54."),
        mc("u5_n4_q5", "Avval soddalashtiring, so‘ng x = -10 dagi qiymatini toping (p. 36, ex 2a):", "5x^6 - 3x^2 + 7 - 2x^6 - 3x^6 + 4x^2", "107", ["-93", "93", "1007"], "x^6 qisqaradi: x^2 + 7 => (-10)^2 + 7 = 107."),
        mc("u5_n4_q6", "Soddalashtiring (p. 36, ex 2b):", "4a^2b - ab^2 - 3a^2b + ab^2 - ab + 6", "a^2b - ab + 6", ["a^2b - 2ab^2 - ab + 6", "7a^2b - ab + 6", "a^2b + ab + 6"], "a^2b - ab + 6."),
        mc("u5_n4_q7", "a = -3, b = 2 bo‘lsa qiymatini toping (p. 36, ex 2b davomi):", "a^2b - ab + 6", "30", ["18", "24", "12"], "(-3)^2·(2) - (-3)(2) + 6 = 18 + 6 + 6 = 30."),
        mc("u5_n4_q8", "x = -2, y = -1 da qiymatini toping (p. 36, ex 2d soddalashgan):", "2x^2y^2 - x^2y + y", "11", ["5", "3", "13"], "2(4)(1) - (4)(-1) + (-1) = 8 + 4 - 1 = 11."),
        fb("u5_n4_q9", "Ko‘phad darajasini toping:", "\\text{deg}(4x^5 - 2x^3y^4 + 9) = ", "7", "", ["5", "7", "12", "4"], "Ikkinchi had darajasi 3 + 4 = 7 eng kattasidir."),
        mc("u5_n4_q10", "Soddalashtiring (p. 36, ex 4a):", "5.2a - (4.5a + 4.8a^2)", "-4.8a^2 + 0.7a", ["4.8a^2 + 0.7a", "-4.8a^2 + 9.7a", "-4.1a^2"], "-4.8a^2 + 0.7a.")
      ]
    },
    {
      id: "5-5",
      title: "Ko‘phadli tenglamalar & SAT Sprint",
      subtitle: "5-bosqich • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u5_n5_q1", "SAT Practice (p. 38, ex 21): Tenglamani yeching:", "(18 + 4x) + (7x - 29) = 33", "x = 4", ["x = 2", "x = 5", "x = 6"], "11x - 11 = 33 => x = 4."),
        mc("u5_n5_q2", "SAT Practice (p. 38, ex 22): Tenglamani yeching:", "(25 + 3x) - (2x - 9) = 41", "x = 7", ["x = 5", "x = 6", "x = 8"], "x + 34 = 41 => x = 7."),
        mc("u5_n5_q3", "Tenglamani yeching (p. 36, ex 6a):", "(23 + 3x) + (8x - 41) = 15", "x = 3", ["x = 2", "x = 5", "x = -3"], "11x - 18 = 15 => 11x = 33 => x = 3."),
        mc("u5_n5_q4", "Tenglamani yeching (p. 36, ex 6b):", "(19 + 2x) - (5x - 11) = 25", "x = \\frac{5}{3}", ["x = 5", "x = -\\frac{5}{3}", "x = 3"], "30 - 3x = 25 => 3x = 5 => x = 5/3."),
        mc("u5_n5_q5", "Tenglamani yeching (p. 36, ex 6c):", "(3.2y - 1.8) - (5.2y + 3.4) = -5.8", "y = 0.3", ["y = 3", "y = -0.3", "y = 0.6"], "-2y - 5.2 = -5.8 => -2y = -0.6 => y = 0.3."),
        mc("u5_n5_q6", "Tenglamani yeching (p. 36, ex 6d):", "1 - (0.5x - 15.8) = 12.8 - 0.7x", "x = -20", ["x = 20", "x = -4", "x = 15"], "16.8 - 0.5x = 12.8 - 0.7x => 0.2x = -4 => x = -20."),
        mc("u5_n5_q7", "SAT Practice (p. 39, ex 29):", "-7x + (5 + 2x) = 15 - x", "x = -2.5", ["x = -2", "x = -3.5", "x = -2.4"], "-5x + 5 = 15 - x => -4x = 10 => x = -2.5."),
        mc("u5_n5_q8", "SAT Practice (p. 39, ex 30):", "1.4x - 3 - (2.6x + 4) = 1.8x - 5", "x = -\\frac{2}{3}", ["x = -1", "x = \\frac{2}{3}", "x = -1.5"], "-1.2x - 7 = 1.8x - 5 => -3x = 2 => x = -2/3."),
        mc("u5_n5_q9", "SAT Practice (p. 38, ex 27):", "9y - 4 - (6 - 3y) = 8", "y = 1.5", ["y = 2", "y = 3", "y = 0.5"], "12y - 10 = 8 => 12y = 18 => y = 1.5."),
        mc("u5_n5_q10", "SAT Practice (p. 38, ex 28):", "0.8y - 2 - (1.2y + 3) = y - 7", "y = \\frac{10}{7}", ["y = 2", "y = 1", "y = \\frac{7}{10}"], "-0.4y - 5 = y - 7 => 1.4y = 2 => y = 2 / 1.4 = 10/7.")
      ]
    },
    {
      id: "5-6",
      title: "Unit 5 Yakuniy Sinov",
      subtitle: "6-bosqich • Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u5_n6_q1", "SAT Practice (p. 38, ex 14):", "7x^2y - 5xy^2 + 3x^2y - 2xy^2 - 4x^2y", "6x^2y - 7xy^2", ["6x^2y - 3xy^2", "10x^2y - 7xy^2", "6x^2y + 7xy^2"], "(7+3-4)x^2y + (-5-2)xy^2 = 6x^2y - 7xy^2."),
        mc("u5_n6_q2", "SAT Practice (p. 38, ex 17):", "(4a^2b - 3ab^2 + 2) - (2a^2b - 5ab^2 + 1) + (a^2b + ab^2)", "3a^2b + 3ab^2 + 1", ["3a^2b - 3ab^2 + 1", "7a^2b + 3ab^2 + 1", "3a^2b + 3ab^2 + 3"], "(4-2+1)a^2b + (-3+5+1)ab^2 + (2-1) = 3a^2b + 3ab^2 + 1."),
        mc("u5_n6_q3", "SAT Practice (p. 38, ex 20): Soddalashtiring:", "(2x^2 - 3x + 1) - (x^2 - 5x + 2) - (x^2 + 2x - 3)", "2", ["0", "2x", "-2x"], "x^2: 2-1-1=0; x: -3+5-2=0; ozod had: 1-2+3 = 2!"),
        mc("u5_n6_q4", "SAT Practice (p. 38, ex 24): y yoki x ni toping:", "2 - (0.4x - 12.6) = 10.8 - 0.6x", "x = -19", ["x = 19", "x = -2", "x = -1.9"], "14.6 - 0.4x = 10.8 - 0.6x => 0.2x = -3.8 => x = -19."),
        mc("u5_n6_q5", "SAT Practice (p. 38, ex 26):", "3.6y + 1.2 = 5.4y - (0.9y + 0.6) + 0.9", "y = 1", ["y = 2.5", "y = 3", "y = 3.5"], "3.6y + 1.2 = 4.5y + 0.3 => 0.9y = 0.9 => y = 1."),
        mc("u5_n6_q6", "SAT Practice (p. 38, ex 25):", "5.4 - 1.2y + (3.8y - 1.4) = 2.1y + 0.8", "y = -6.4", ["y = 6.4", "y = -3.2", "y = 3.2"], "4 + 2.6y = 2.1y + 0.8 => 0.5y = -3.2 => y = -6.4."),
        mc("u5_n6_q7", "Noma'lum P ko‘phadni toping (p. 36):", "P + (x^2 - 3x) = 4x^2 + 2x - 5 \\implies P = ?", "3x^2 + 5x - 5", ["3x^2 - x - 5", "5x^2 - x - 5", "3x^2 + 5x + 5"], "4x^2 - x^2 = 3x^2; 2x - (-3x) = 5x; -5."),
        mc("u5_n6_q8", "Tenglamani yeching (p. 36, ex 6e):", "3.8 - 1.5y + (4.5y - 0.8) = 2.4y + 3", "y = 0", ["y = 1", "y = 3", "\\text{Yechimi yo‘q}"], "3 + 3y = 2.4y + 3 => 0.6y = 0 => y = 0."),
        mc("u5_n6_q9", "Tenglamani yeching (p. 36, ex 6f):", "4.2y + 0.8 = 6.2y - (1.1y + 0.8) + 1.2", "y = \\frac{4}{9}", ["y = \\frac{9}{4}", "y = 0.4", "y = 2"], "4.2y + 0.8 = 5.1y + 0.4 => 0.9y = 0.4 => y = 4/9."),
        mc("u5_n6_q10", "Soddalashtiring (p. 36, ex 5c):", "7xy - 3x^2 - (4xy + 5x^2 + 2) - (xy - 3x^2 - 2)", "2xy - 5x^2", ["2xy - 11x^2", "10xy - 5x^2", "2xy - 5x^2 - 4"], "xy: 7-4-1 = 2xy; x^2: -3-5+3 = -5x^2; -2+2 = 0.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/unit6.js
// ==========================================

const unit6Data = {
  id: 6,
  title: "Unit 6: Multiplication of Polynomials",
  titleUz: "Ko‘phadlarni Ko‘paytirish",
  desc: "Birhadni ko‘phadga, manfiy ishoralarni taqsimlash va ko‘phadni ko‘phadga ko‘paytirish (Kitob 39–52 betlar)",
  color: "blue",
  bannerBg: "bg-gradient-to-r from-[#1cb0f6] to-[#0b8ad4]",
  lessons: [
    {
      id: "6-1",
      title: "Birhadni ko‘phadga ko‘paytirish",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u6_n1_q1", "SAT Practice (p. 41, ex 1): Qavsni oching:", "3x(2x^2 - 5x + 4)", "6x^3 - 15x^2 + 12x", ["6x^3 - 15x + 12x", "6x^3 - 5x^2 + 12x", "6x^3 - 15x^2 + 4x"], "3x ni har bir hadga ko‘paytiramiz."),
        fb("u6_n1_q2", "Ishorani to‘g‘ri qo‘ying (p. 39):", "3(2x^3 - 4x^2 + 5x) = 6x^3 ", "-", " 12x^2 + 15x", ["+", "-", "\\times", "\\div"], "3 · (-4x^2) = -12x^2."),
        mc("u6_n1_q3", "SAT Practice (p. 41, ex 3): Ko‘paytmani bajaring:", "5y(3y^2 - 2y + 7)", "15y^3 - 10y^2 + 35y", ["15y^3 - 10y + 35y", "15y^3 - 2y^2 + 35y", "15y^2 - 10y^2 + 35y"], "15y^3 - 10y^2 + 35y."),
        mc("u6_n1_q4", "SAT Practice (p. 42, ex 5): Ko‘paytmani bajaring:", "6m(m^2 - 4m + 2)", "6m^3 - 24m^2 + 12m", ["6m^3 - 4m^2 + 12m", "6m^3 - 24m + 12m", "12m^3 - 24m^2 + 12m"], "6m^3 - 24m^2 + 12m."),
        fb("u6_n1_q5", "Tushirib qoldirilgan hadni toping (p. 42, ex 7):", "2x^2(3x - 4) = 6x^3 - ", "8x^2", "", ["8x^2", "8x", "4x^2", "6x^2"], "2x^2 · 4 = 8x^2."),
        mc("u6_n1_q6", "SAT Practice (p. 42, ex 9):", "4a^2(3a - 5)", "12a^3 - 20a^2", ["12a^2 - 20a^2", "12a^3 - 5a^2", "12a^3 - 20a"], "12a^3 - 20a^2."),
        mc("u6_n1_q7", "SAT Practice (p. 42, ex 10):", "7x(2x^2 - x + 3)", "14x^3 - 7x^2 + 21x", ["14x^3 - x^2 + 21x", "9x^3 - 7x^2 + 10x", "14x^3 - 7x + 21"], "14x^3 - 7x^2 + 21x."),
        mc("u6_n1_q8", "SAT Practice (p. 42, ex 13):", "3m^2(2m - 7)", "6m^3 - 21m^2", ["6m^2 - 21m^2", "6m^3 - 7m^2", "6m^3 - 21m"], "6m^3 - 21m^2."),
        mc("u6_n1_q9", "SAT Practice (p. 42, ex 15):", "9x(x^2 - 2x + 5)", "9x^3 - 18x^2 + 45x", ["9x^3 - 2x^2 + 45x", "9x^3 - 18x + 45x", "18x^3 - 18x^2 + 45x"], "9x^3 - 18x^2 + 45x."),
        mc("u6_n1_q10", "Ko‘paytiring (p. 39, ex 1a):", "2x(x^2 - 7x - 3)", "2x^3 - 14x^2 - 6x", ["2x^3 - 7x^2 - 3", "2x^3 + 14x^2 - 6x", "2x^2 - 14x - 6"], "2x · x^2 - 2x · 7x - 2x · 3 = 2x^3 - 14x^2 - 6x.")
      ]
    },
    {
      id: "6-2",
      title: "Manfiy birhad va qavslarni ochish",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u6_n2_q1", "SAT Practice (p. 41, ex 2): Qavsni oching:", "-2a(4a^2 - 3a + 5)", "-8a^3 + 6a^2 - 10a", ["-8a^3 - 6a^2 + 10a", "8a^3 - 6a^2 + 10a", "-8a^3 + 6a - 10a"], "Manfiy ko‘paytuvchi barcha ishoralarni teskarisiga almashtiradi."),
        mc("u6_n2_q2", "SAT Practice (p. 41, ex 4):", "-4x(2x^2 + 3x - 1)", "-8x^3 - 12x^2 + 4x", ["-8x^3 + 12x^2 + 4x", "8x^3 - 12x^2 + 4x", "-8x^3 - 12x + 4x"], "-8x^3 - 12x^2 + 4x."),
        mc("u6_n2_q3", "SAT Practice (p. 42, ex 6):", "-3b(5b^2 - 2b + 4)", "-15b^3 + 6b^2 - 12b", ["-15b^3 - 6b^2 + 12b", "15b^3 + 6b^2 - 12b", "-15b^3 + 6b - 12b"], "-15b^3 + 6b^2 - 12b."),
        fb("u6_n2_q4", "Bo‘sh joyni to‘ldiring (p. 42, ex 8):", "-5y^2(2y + 3) = -10y^3 - ", "15y^2", "", ["15y^2", "15y", "3y^2", "8y^2"], "-5y^2 · 3 = -15y^2."),
        mc("u6_n2_q5", "SAT Practice (p. 42, ex 14):", "-4y(5y^2 + y - 2)", "-20y^3 - 4y^2 + 8y", ["-20y^3 + 4y^2 + 8y", "20y^3 - 4y^2 + 8y", "-20y^3 - 4y^2 - 8y"], "-20y^3 - 4y^2 + 8y."),
        mc("u6_n2_q6", "SAT Practice (p. 42, ex 16):", "-2b(7b^2 - 4b + 1)", "-14b^3 + 8b^2 - 2b", ["-14b^3 - 8b^2 - 2b", "14b^3 + 8b^2 - 2b", "-14b^3 + 8b - 2b"], "-14b^3 + 8b^2 - 2b."),
        mc("u6_n2_q7", "SAT Practice (p. 43, ex 21):", "-5x^2(2x^2 - 3x + 4)", "-10x^4 + 15x^3 - 20x^2", ["-10x^4 - 15x^3 - 20x^2", "10x^4 + 15x^3 - 20x^2", "-10x^4 + 15x^2 - 20x"], "-10x^4 + 15x^3 - 20x^2."),
        mc("u6_n2_q8", "O‘nlik koeffitsiyentli ko‘paytma (p. 39, ex 1c):", "-0.5x^2(-2x^2 - 3x + 4)", "x^4 + 1.5x^3 - 2x^2", ["-x^4 + 1.5x^3 - 2x^2", "x^4 - 1.5x^3 + 2x^2", "x^4 + 3x^3 - 2x^2"], "(-0.5)(-2)=1, (-0.5)(-3)=+1.5, (-0.5)(4)=-2."),
        mc("u6_n2_q9", "Ko‘paytiring (p. 40, ex 3a):", "-3x^2(-x^3 + x - 5)", "3x^5 - 3x^3 + 15x^2", ["-3x^5 - 3x^3 + 15x^2", "3x^5 + 3x^3 - 15x^2", "3x^6 - 3x^3 + 15x^2"], "3x^5 - 3x^3 + 15x^2."),
        mc("u6_n2_q10", "Soddalashtiring (p. 40, ex 5a):", "14b + 1 - 6(2 - 11b)", "80b - 11", ["-52b - 11", "80b + 13", "80b - 12"], "14b + 1 - 12 + 66b = 80b - 11.")
      ]
    },
    {
      id: "6-3",
      title: "Ko‘phadni ko‘phadga ko‘paytirish (FOIL)",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u6_n3_q1", "Ikki ikkihadni ko‘paytiring:", "(x + 3)(x + 5)", "x^2 + 8x + 15", ["x^2 + 15x + 8", "x^2 + 8x + 8", "x^2 + 2x + 15"], "x^2 + 5x + 3x + 15 = x^2 + 8x + 15."),
        fb("u6_n3_q2", "FOIL qoidasini to‘ldiring (p. 49):", "(a + b)(c + d) = ac + ad + ", "bc", " + bd", ["bc", "ab", "cd", "bd"], "ac + ad + bc + bd."),
        mc("u6_n3_q3", "Uchhad shaklida yozing (p. 50, ex 9a):", "(x - 2)(5 + x)", "x^2 + 3x - 10", ["x^2 - 3x - 10", "x^2 + 7x - 10", "x^2 + 3x + 10"], "x^2 + 5x - 2x - 10 = x^2 + 3x - 10."),
        mc("u6_n3_q4", "Ko‘paytmani oching (p. 50, ex 9d):", "(5c + 2)(2c - 1)", "10c^2 - c - 2", ["10c^2 + c - 2", "10c^2 - 9c - 2", "10c^2 - c + 2"], "10c^2 - 5c + 4c - 2 = 10c^2 - c - 2."),
        mc("u6_n3_q5", "Standart shaklda yozing (p. 50, ex 9f):", "(3n - 2)(1 - 4n)", "-12n^2 + 11n - 2", ["-12n^2 - 5n - 2", "12n^2 + 11n - 2", "-12n^2 + 5n - 2"], "3n - 12n^2 - 2 + 8n = -12n^2 + 11n - 2."),
        mc("u6_n3_q6", "Ko‘paytiring (p. 50, ex 9c):", "(10 - z)(z - 4)", "-z^2 + 14z - 40", ["z^2 - 14z - 40", "-z^2 + 6z - 40", "-z^2 - 14z + 40"], "10z - 40 - z^2 + 4z = -z^2 + 14z - 40."),
        mc("u6_n3_q7", "Ko‘paytiring (p. 50, ex 9e):", "(3a + 4)(8 - a)", "-3a^2 + 20a + 32", ["-3a^2 + 28a + 32", "3a^2 - 20a + 32", "-3a^2 - 20a + 32"], "24a - 3a^2 + 32 - 4a = -3a^2 + 20a + 32."),
        mc("u6_n3_q8", "SAT Practice (p. 51, ex 1): Qaysi ifoda berilganiga teng kuchli?", "(x + 3)(x - 5)", "(x - 1)^2 - 16", ["(x + 1)^2 - 14", "(x - 1)^2 - 12", "(x - 2)^2 - 12"], "x^2 - 2x - 15 = (x^2 - 2x + 1) - 16 = (x - 1)^2 - 16."),
        mc("u6_n3_q9", "SAT Practice (p. 51, ex 2): Ko‘paytmani toping:", "(2 - 5x)(5x + 2)", "-25x^2 + 4", ["25x^2 - 4", "25x^2 - 10x + 4", "-25x^2 + 10x + 4"], "(2 - 5x)(2 + 5x) = 4 - 25x^2 = -25x^2 + 4."),
        mc("u6_n3_q10", "Ko‘paytiring (p. 50, ex 9b):", "(y + 7)(y - 11)", "y^2 - 4y - 77", ["y^2 + 4y - 77", "y^2 - 18y - 77", "y^2 - 4y + 77"], "y^2 - 11y + 7y - 77 = y^2 - 4y - 77.")
      ]
    },
    {
      id: "6-4",
      title: "Ko‘paytirish atamalari & Maxsus shakllar",
      subtitle: "4-bosqich • Lug‘at",
      kind: "glossary",
      sessionSize: 6,
      xp: 20,
      questions: [
        gl("u6_n4_q1", "Ko‘paytirish atamalarini juftlang (p. 41):", [
          { en: "multiplier", uz: "ko‘paytiruvchi" },
          { en: "partial product", uz: "bo‘lakli ko‘paytma" },
          { en: "sign distribution", uz: "ishorani taqsimlash" },
          { en: "term-by-term multiplication", uz: "hadma-had ko‘paytirish" }
        ], "Multiplier — ko‘phadga ko‘paytirilayotgan had."),
        gl("u6_n4_q2", "Ikkihad atamalarini juftlang (p. 49–51):", [
          { en: "expand the brackets", uz: "qavslarni ochish" },
          { en: "binomial", uz: "ikkihad" },
          { en: "standard order", uz: "standart tartib" },
          { en: "equivalent form", uz: "teng kuchli ko‘rinish" }
        ], "Expand the brackets — qavslarni hadma-had yoyib chiqish."),
        gl("u6_n4_q3", "FOIL terminlarini juftlang (p. 51):", [
          { en: "outer terms", uz: "tashqi hadlar" },
          { en: "inner terms", uz: "ichki hadlar" },
          { en: "double distribution", uz: "ikki martalik taqsimlash" },
          { en: "quadratic expansion", uz: "kvadrat ko‘phadni yoyish" }
        ], "Outer & Inner terms — (a+b)(c+d) dagi ad va bc hadlar."),
        gl("u6_n4_q4", "Terminlarni bog‘lang (p. 41 & 51):", [
          { en: "single-term multiplier", uz: "birhadli ko‘paytuvchi" },
          { en: "special products", uz: "maxsus ko‘paytmalar" },
          { en: "resulting polynomial", uz: "hosil bo‘lgan ko‘phad" },
          { en: "middle term", uz: "o‘rta had" }
        ], "Special products — qisqa ko‘paytirish qoidalari."),
        fb("u6_n4_q5", "Ko‘paytmani yakunlang (p. 50, ex 10a):", "(x + y)(x^2 - xy + y^2) = x^3 + ", "y^3", "", ["y^3", "-y^3", "x^2y", "xy^2"], "x^3 - x^2y + xy^2 + x^2y - xy^2 + y^3 = x^3 + y^3."),
        fb("u6_n4_q6", "Natijani to‘ldiring (p. 49, ex 5c):", "(5x - 2y)(25x^2 + 10xy + 4y^2) = 125x^3 - ", "8y^3", "", ["8y^3", "4y^3", "2y^3", "16y^3"], "(5x)^3 - (2y)^3 = 125x^3 - 8y^3."),
        mc("u6_n4_q7", "Qavsni oching (p. 49, ex 5i):", "(x - 1)(x^2 + x + 1)", "x^3 - 1", ["x^3 + 1", "x^3 + 2x^2 - 1", "x^3 - 2x - 1"], "x^3 - 1."),
        mc("u6_n4_q8", "Qavsni oching (p. 49, ex 5j):", "(a - 1)(a^2 + a + 1)", "a^3 - 1", ["a^3 + 1", "a^3 + 2a^2 - 1", "a^3 - a^2 - 1"], "a^3 - 1."),
        mc("u6_n4_q9", "Isbot (p. 41): Ifoda qiymatini toping:", "a(b + c - bc) - b(c + a - ac) + c(b - a)", "0", ["2ab", "abc", "-2ac"], "ab+ac-abc - bc-ab+abc + bc-ac = 0 (hamma had qisqaradi!)."),
        mc("u6_n4_q10", "Soddalashtiring (p. 40, ex 5c):", "14(7x - 1) - 7(14x + 1)", "-21", ["-7", "0", "196x - 21"], "98x - 14 - 98x - 7 = -21.")
      ]
    },
    {
      id: "6-5",
      title: "Murakkab qavslar & SAT Sprint",
      subtitle: "5-bosqich • Sprint",
      kind: "sprint",
      sessionSize: 8,
      xp: 25,
      questions: [
        mc("u6_n5_q1", "SAT Practice (p. 43, ex 23):", "-4y(3y^2 - 2y + 5) + 6y^2(y - 1)", "-6y^3 + 2y^2 - 20y", ["-18y^3 + 2y^2 - 20y", "-6y^3 - 2y^2 - 20y", "6y^3 + 2y^2 - 20y"], "-12y^3 + 8y^2 - 20y + 6y^3 - 6y^2 = -6y^3 + 2y^2 - 20y."),
        mc("u6_n5_q2", "SAT Practice (p. 43, ex 24):", "7m^2(2m - 5) - 3m(4m^2 - m + 6)", "2m^3 - 32m^2 - 18m", ["2m^3 - 38m^2 - 18m", "14m^3 - 35m^2 - 18m", "2m^3 - 32m - 18m"], "14m^3 - 35m^2 - 12m^3 + 3m^2 - 18m = 2m^3 - 32m^2 - 18m."),
        mc("u6_n5_q3", "Soddalashtiring (p. 49, ex 6a):", "(3b - 2)(5 - 2b) + 6b^2", "19b - 10", ["11b - 10", "-12b^2 + 19b - 10", "19b + 10"], "15b - 6b^2 - 10 + 4b + 6b^2 = 19b - 10."),
        mc("u6_n5_q4", "Soddalashtiring (p. 49, ex 6b):", "(7y - 4)(2y + 3) - 13y", "14y^2 - 12", ["14y^2 + 13y - 12", "14y^2 - 26y - 12", "14y^2 + 12"], "14y^2 + 21y - 8y - 12 - 13y = 14y^2 - 12."),
        mc("u6_n5_q5", "Qavslarni oching (p. 49, ex 5g):", "(x + y)^2(x - y)", "x^3 + x^2y - xy^2 - y^3", ["x^3 - y^3", "x^3 - x^2y + xy^2 - y^3", "x^3 + 3x^2y + y^3"], "(x + y)(x^2 - y^2) = x^3 + x^2y - xy^2 - y^3."),
        mc("u6_n5_q6", "Soddalashtiring (p. 50, ex 12c):", "2x^2 - (x - 2y)(2x + y)", "3xy + 2y^2", ["-3xy - 2y^2", "4x^2 + 3xy + 2y^2", "-5xy + 2y^2"], "2x^2 - (2x^2 - 3xy - 2y^2) = 3xy + 2y^2."),
        mc("u6_n5_q7", "Soddalashtiring (p. 50, ex 12d):", "(m - 3n)(m + 2n) - m(m - n)", "-6n^2", ["-2mn - 6n^2", "6n^2", "2m^2 - 6n^2"], "(m^2 - mn - 6n^2) - (m^2 - mn) = -6n^2."),
        mc("u6_n5_q8", "Soddalashtiring (p. 49, ex 6e):", "(a - b)(a + 2) - (a + b)(a - 2)", "4a - 2ab", ["4a + 2ab", "2ab - 4b", "4a - 4b"], "(a^2 + 2a - ab - 2b) - (a^2 - 2a + ab - 2b) = 4a - 2ab."),
        mc("u6_n5_q9", "SAT Practice (p. 43, ex 22):", "3a(4a^2 - 5a + 7) - 2a^2(a - 6)", "10a^3 - 3a^2 + 21a", ["10a^3 - 27a^2 + 21a", "14a^3 - 3a^2 + 21a", "10a^3 + 3a^2 + 21a"], "12a^3 - 15a^2 + 21a - 2a^3 + 12a^2 = 10a^3 - 3a^2 + 21a."),
        mc("u6_n5_q10", "SAT Practice (p. 43, ex 25):", "2p(3p^2 - 4p + 1) - 5p(p - 2)", "6p^3 - 13p^2 + 12p", ["6p^3 - 3p^2 - 8p", "6p^3 - 13p^2 - 8p", "6p^3 + 3p^2 + 12p"], "6p^3 - 8p^2 + 2p - 5p^2 + 10p = 6p^3 - 13p^2 + 12p.")
      ]
    },
    {
      id: "6-6",
      title: "Unit 6 Yakuniy Sinov",
      subtitle: "6-bosqich • Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 35,
      questions: [
        mc("u6_n6_q1", "Standart shaklga keltiring (p. 49, ex d):", "(x + 1)(x + 2)(x + 3)", "x^3 + 6x^2 + 11x + 6", ["x^3 + 6x^2 + 5x + 6", "x^3 + 3x^2 + 6x + 6", "x^3 + 5x^2 + 11x + 6"], "(x^2 + 3x + 2)(x + 3) = x^3 + 6x^2 + 11x + 6."),
        mc("u6_n6_q2", "Ko‘paytiring (p. 50, ex 11a):", "(x^2 - x - 4)(x - 5)", "x^3 - 6x^2 + x + 20", ["x^3 - 4x^2 + x + 20", "x^3 - 6x^2 - 9x + 20", "x^3 - 6x^2 + x - 20"], "x^3 - 5x^2 - x^2 + 5x - 4x + 20 = x^3 - 6x^2 + x + 20."),
        mc("u6_n6_q3", "Standart shaklga keltiring (p. 49, ex f):", "(a - 1)(a - 4)(a + 5)", "a^3 - 21a + 20", ["a^3 + 10a^2 - 21a + 20", "a^3 - 21a - 20", "a^3 - 29a + 20"], "(a^2 - 5a + 4)(a + 5) = a^3 - 21a + 20."),
        mc("u6_n6_q4", "Soddalashtiring (p. 40, ex 6c):", "4x(x - 1) - 2(2x^2 - 1)", "-4x + 2", ["8x^2 - 4x + 2", "-4x - 2", "4x + 2"], "4x^2 - 4x - 4x^2 + 2 = -4x + 2."),
        mc("u6_n6_q5", "Soddalashtiring (p. 40, ex 6d):", "5a(a^2 - 3a) - 3a(a^2 - 5a)", "2a^3", ["2a^3 - 30a^2", "8a^3 - 30a^2", "2a^3 + 15a^2"], "5a^3 - 15a^2 - 3a^3 + 15a^2 = 2a^3."),
        mc("u6_n6_q6", "Soddalashtiring (p. 40, ex 6e):", "7b(4c - b) + 4c(c - 7b)", "4c^2 - 7b^2", ["56bc + 4c^2 - 7b^2", "7b^2 - 4c^2", "28bc - 7b^2"], "28bc - 7b^2 + 4c^2 - 28bc = 4c^2 - 7b^2."),
        mc("u6_n6_q7", "Avval soddalashtiring, so‘ng x = 3 dagi qiymatini toping (p. 40, ex 7a):", "-2x(x^2 - x + 3) + x(2x^2 + x - 5)", "-6", ["6", "0", "-12"], "-2x^3 + 2x^2 - 6x + 2x^3 + x^2 - 5x = 3x^2 - 11x. x = 3 da: 27 - 33 = -6."),
        mc("u6_n6_q8", "x = -1.5 bo‘lsa ifoda qiymatini toping (p. 40, ex 4a):", "3(2x - 1) + 5(3 - x)", "10.5", ["13.5", "9", "12"], "6x - 3 + 15 - 5x = x + 12 => -1.5 + 12 = 10.5."),
        mc("u6_n6_q9", "p = 2 bo‘lsa ifoda qiymatini toping (p. 40, ex 4d):", "12(2 - 3p) + 35p - 9(p + 1)", "-5", ["5", "15", "-15"], "24 - 36p + 35p - 9p - 9 = 15 - 10p. p = 2 da: 15 - 20 = -5."),
        mc("u6_n6_q10", "Ko‘paytmani soddalashtiring (p. 51, ex f):", "(c^4 - c^2 + 1)(c^4 + c^2 + 1)", "c^8 + c^4 + 1", ["c^8 - c^4 + 1", "c^8 + 2c^4 + 1", "c^8 - 1"], "(c^4 + 1)^2 - (c^2)^2 = c^8 + 2c^4 + 1 - c^4 = c^8 + c^4 + 1.")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/unit7.js
// ==========================================

const unit7Data = {
  id: 7,
  title: "Unit 7: Factorization & Special Products",
  titleUz: "Ko‘paytuvchilarga Ajratish & Qisqa Ko‘paytirish",
  desc: "Umumiy ko‘paytuvchi, guruhlash, kvadrat va kub formulalari, kvadratlar ayirmasi va algebraik kasrlar (Kitob 43–81 betlar)",
  color: "purple",
  bannerBg: "bg-gradient-to-r from-[#ce82ff] to-[#993aff]",
  lessons: [
    {
      id: "7-1",
      title: "Umumiy ko‘paytuvchini chiqarish (GCF)",
      subtitle: "1-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 15,
      questions: [
        mc("u7_n1_q1", "Umumiy ko‘paytuvchini qavsdan chiqaring (p. 43):", "-6x + 12y", "-6(x - 2y)", ["-6(x + 2y)", "6(x - 2y)", "-6(x - 12y)"], "-6 ni chiqarganda qavs ichidagi +12y had -2y bo‘ladi."),
        fb("u7_n1_q2", "Umumiy qavsni chiqaring (p. 45):", "8m(a - 3) + n(a - 3) = (a - 3)(", "8m + n", ")", ["8m + n", "8m - n", "8mn", "m + n"], "Ikkala hadda ham (a - 3) umumiy ko‘paytuvchi bor."),
        mc("u7_n1_q3", "Ifodani ko‘paytuvchilarga ajrating (p. 45, ex g):", "a(b - c) + d(c - b)", "(b - c)(a - d)", ["(b - c)(a + d)", "(c - b)(a + d)", "(b + c)(a - d)"], "(c - b) = -(b - c) => (b - c)(a - d)."),
        mc("u7_n1_q4", "Isbot masalasi (p. 45, ex 9a): Quyidagi yig‘indi qaysi songa qoldiqsiz bo‘linadi?", "16^5 + 16^4 = 16^4(16 + 1)", "17", ["15", "19", "21"], "16^4 · 17 bo‘lgani uchun 17 ga qoldiqsiz bo‘linadi."),
        mc("u7_n1_q5", "SAT Practice (p. 71, ex 35): To‘liq ajrating:", "15a^2b - 20ab^2", "5ab(3a - 4b)", ["5a(3ab - 4b^2)", "15ab(a - 4b)", "5ab(3a + 4b)"], "EKUB(15, 20) = 5, umumiy harflar ab."),
        mc("u7_n1_q6", "SAT Practice (p. 46, ex 1): (x - 3)(x + 3) = a bo‘lsa, (2x - 6)(x + 3) = ?", "(2x - 6)(x + 3) = ?", "2a", ["3a", "4a", "6a"], "2x - 6 = 2(x - 3) => 2(x - 3)(x + 3) = 2a."),
        mc("u7_n1_q7", "SAT Practice (p. 46, ex 2): Ko‘paytuvchilarga ajrating:", "42xy^2 + 63xy^3", "21xy^2(2 + 3y)", ["21xy(2y + 3y)", "7xy^2(6 + 9y)", "21x^2y^2(2 + 3y)"], "21xy^2 umumiy ko‘paytuvchi."),
        mc("u7_n1_q8", "SAT Practice (p. 46, ex 4): Ko‘paytuvchilarga ajrating:", "12x^2y - 18xy^2z", "6xy(2x - 3yz)", ["6x^2y(2x - 3yz)", "6xy^2(2x - 3yz)", "3xy(4x - 6yz)"], "6xy umumiy ko‘paytuvchini chiqaramiz: 6xy(2x - 3yz)."),
        mc("u7_n1_q9", "Isbot masalasi (p. 45, ex 9b): Quyidagi ayirma qaysi songa bo‘linadi?", "38^9 - 38^8 = 38^8(38 - 1)", "37", ["39", "35", "41"], "38^8 · 37 soni 37 ga bo‘linadi."),
        mc("u7_n1_q10", "Isbot masalasi (p. 45, ex 10a): Quyidagi ifoda qaysi songa bo‘linadi?", "7^8 - 7^7 + 7^6 = 7^6(7^2 - 7 + 1)", "43", ["41", "49", "55"], "49 - 7 + 1 = 43.")
      ]
    },
    {
      id: "7-2",
      title: "Guruhlash usuli (Grouping Method)",
      subtitle: "2-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        mc("u7_n2_q1", "Guruhlash usuli bilan ajrating (p. 77, ex 5):", "4xy + 12y - 4x - 12", "4(x + 3)(y - 1)", ["4(x - 3)(y + 1)", "(x + 3)(4y + 4)", "4(x + 3)(y + 1)"], "4y(x + 3) - 4(x + 3) = 4(x + 3)(y - 1)."),
        mc("u7_n2_q2", "SAT Practice (p. 70, ex 32): Uchhadni ajrating:", "6x^2 + 17x + 12", "(3x + 4)(2x + 3)", ["(6x + 3)(x + 4)", "(3x - 4)(2x - 3)", "(x + 3)(6x + 4)"], "6x^2 + 9x + 8x + 12 = (3x + 4)(2x + 3)."),
        mc("u7_n2_q3", "SAT Practice (p. 46, ex 6): To‘liq ajrating:", "5a^2b - 10abc + 5bc^2", "5b(a - c)^2", ["5b(a - b)^2", "5c(a - b)^2", "5a(b - c)^2"], "5b(a^2 - 2ac + c^2) = 5b(a - c)^2."),
        fb("u7_n2_q4", "Tenglamani ajratib yeching (p. 45):", "x^2 + 12x = 0 \\implies x(", "x + 12", ") = 0", ["x + 12", "x - 12", "12x", "x + 6"], "x(x + 12) = 0."),
        mc("u7_n2_q5", "Guruhlang (p. 77, ex 13):", "x^2 - 2xc + c^2 - d^2", "(x - c - d)(x - c + d)", ["(x + c - d)(x + c + d)", "(x - c - d)^2", "(x - d)(x + d) - 2xc"], "(x - c)^2 - d^2 = (x - c - d)(x - c + d)."),
        mc("u7_n2_q6", "Guruhlang (p. 77, ex 14):", "c^2 + 2c + 1 - a^2", "(c + 1 - a)(c + 1 + a)", ["(c - 1 - a)(c - 1 + a)", "(c + 1)^2 + a^2", "(c + a)(c - a) + 2c"], "(c + 1)^2 - a^2 = (c + 1 - a)(c + 1 + a)."),
        mc("u7_n2_q7", "Guruhlang (p. 77, ex 19):", "b^2 - c^2 - 8b + 16", "(b - 4 - c)(b - 4 + c)", ["(b + 4 - c)(b + 4 + c)", "(b - c - 4)^2", "(b - 8)(b + 2) - c^2"], "(b - 4)^2 - c^2 = (b - 4 - c)(b - 4 + c)."),
        mc("u7_n2_q8", "SAT Practice (p. 46, ex 8): Ajrating:", "1 + 2x - x(1 + 2x)", "(1 + 2x)(1 - x)", ["(1 - 2x)^2", "-x(1 + 2x)", "x(1 - 2x)"], "(1 + 2x) ni qavsdan chiqaramiz: (1 + 2x)(1 - x)."),
        mc("u7_n2_q9", "SAT Practice (p. 46, ex 9): Guruhlash orqali ajrating:", "mn - 5n - m + 5", "(m - 5)(n - 1)", ["(m + 5)(n - 1)", "(m - 5)(n + 1)", "(m + 5)(n + 1)"], "n(m - 5) - 1(m - 5) = (m - 5)(n - 1)."),
        mc("u7_n2_q10", "Tenglamaning barcha ildizlarini toping (p. 77, eq a):", "x^3 - x = 0", "-1,\\; 0,\\; 1", ["0,\\; 1", "-1,\\; 1", "\\text{Faqat } 0"], "x(x - 1)(x + 1) = 0.")
      ]
    },
    {
      id: "7-3",
      title: "Ikkihadning kvadrati: (a ± b)²",
      subtitle: "3-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u7_n3_q1", "Ayirma kvadrati formulasini to‘ldiring (p. 53):", "(a - b)^2 = a^2 ", "-", " 2ab + b^2", ["+", "-", "\\times", "\\div"], "(a - b)^2 = a^2 - 2ab + b^2."),
        mc("u7_n3_q2", "Ko‘phad shaklida yozing (p. 53):", "(3x - 5)^2", "9x^2 - 30x + 25", ["9x^2 - 15x + 25", "9x^2 + 30x + 25", "9x^2 - 25"], "(3x)^2 - 2(3x)(5) + 25 = 9x^2 - 30x + 25."),
        mc("u7_n3_q3", "Yoying (p. 53, ex 1a):", "(a + 13)^2", "a^2 + 26a + 169", ["a^2 + 13a + 169", "a^2 + 26a + 26", "a^2 + 169"], "a^2 + 26a + 169."),
        mc("u7_n3_q4", "Ko‘phad shaklida yozing (p. 53):", "(2x + 3)^2", "4x^2 + 12x + 9", ["4x^2 + 6x + 9", "2x^2 + 12x + 9", "4x^2 + 9"], "(2x)^2 + 2(2x)(3) + 9 = 4x^2 + 12x + 9."),
        mc("u7_n3_q5", "Yoying (p. 53, ex 1b):", "(x + 9)^2", "x^2 + 18x + 81", ["x^2 + 9x + 81", "x^2 + 18x + 18", "x^2 + 81"], "x^2 + 18x + 81."),
        mc("u7_n3_q6", "Ko‘phadga aylantiring (p. 54, ex a):", "(-x + 5)^2", "x^2 - 10x + 25", ["-x^2 - 10x + 25", "x^2 + 10x + 25", "-x^2 + 25"], "(5 - x)^2 = x^2 - 10x + 25."),
        fb("u7_n3_q7", "To‘liq kvadrat bo‘lishi uchun bo‘sh hadni toping (p. 57, ex 24e):", "b^2 + 20b + ", "100", " = (b + 10)^2", ["10", "20", "100", "400"], "10^2 = 100."),
        fb("u7_n3_q8", "Bo‘sh joyni to‘ldiring (p. 57, ex 23a):", "(", "a", " + 2b)^2 = a^2 + 4ab + 4b^2", ["a", "2a", "a^2", "4a"], "Birinchi had a bo‘ladi."),
        mc("u7_n3_q9", "Soddalashtiring (p. 54, ex 7b):", "(2a + 6b)^2 - 24ab", "4a^2 + 36b^2", ["4a^2 - 24ab + 36b^2", "4a^2 + 6b^2", "(2a + 6b)^2"], "(4a^2 + 24ab + 36b^2) - 24ab = 4a^2 + 36b^2."),
        mc("u7_n3_q10", "SAT Practice (p. 70, ex 28): To‘liq kvadratga ajrating:", "4m^2 + 20mn + 25n^2", "(2m + 5n)^2", ["(4m + 5n)^2", "(2m - 5n)^2", "(m + 5n)^2"], "(2m + 5n)^2.")
      ]
    },
    {
      id: "7-4",
      title: "Kvadratlar ayirmasi: a² - b²",
      subtitle: "4-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 20,
      questions: [
        fb("u7_n4_q1", "Kvadratlar ayirmasi formulasini to‘ldiring (p. 63):", "a^2 - b^2 = (a - b)(", "a + b", ")", ["a + b", "a - b", "a^2 + b^2", "2ab"], "(a - b)(a + b)."),
        mc("u7_n4_q2", "Ajrating (p. 63):", "9x^2 - 16", "(3x - 4)(3x + 4)", ["(3x - 4)^2", "(9x - 4)(x + 4)", "(3x - 8)(3x + 2)"], "(3x)^2 - 4^2 = (3x - 4)(3x + 4)."),
        mc("u7_n4_q3", "Formula bilan hisoblang (p. 68, ex 27):", "53^2 - 27^2 = ?", "2080", ["1040", "2600", "2000"], "(53 - 27)(53 + 27) = 26 · 80 = 2080."),
        mc("u7_n4_q4", "SAT Practice (p. 69, ex 1):", "(x + y)(x - y)(x^2 + y^2)", "x^4 - y^4", ["x^4 - 2x^2y^2 + y^4", "x^4 + 2x^2y^2 + y^4", "x^4 + y^4"], "(x^2 - y^2)(x^2 + y^2) = x^4 - y^4."),
        mc("u7_n4_q5", "SAT Practice (p. 71, ex 34): To‘liq ajrating:", "2x^2 - 18", "2(x - 3)(x + 3)", ["(2x - 18)(x + 1)", "(x - 9)(2x + 2)", "2(x - 9)(x + 9)"], "2(x^2 - 9) = 2(x - 3)(x + 3)."),
        mc("u7_n4_q6", "Ajrating (p. 63):", "25m^2 - 9n^2", "(5m - 3n)(5m + 3n)", ["(5m - 3n)^2", "(25m - 9n)(m + n)", "(5m + 9n)(5m - n)"], "(5m - 3n)(5m + 3n)."),
        mc("u7_n4_q7", "Ajrating (p. 63):", "16a^2 - 49", "(4a - 7)(4a + 7)", ["(4a - 7)^2", "(16a - 7)(a + 7)", "(8a - 7)(2a + 7)"], "(4a - 7)(4a + 7)."),
        mc("u7_n4_q8", "Ko‘phad shaklida yozing (p. 64, ex a):", "(x^2 - 5)(x^2 + 5)", "x^4 - 25", ["x^4 + 25", "x^2 - 25", "x^4 - 10x^2 + 25"], "(x^2)^2 - 5^2 = x^4 - 25."),
        fb("u7_n4_q9", "Bo‘sh birhadni qo‘ying (p. 65, ex e):", "(", "11a^5", " - b^4)(11a^5 + b^4) = 121a^{10} - b^8", ["11a^5", "11a^2", "121a^5", "11a^{10}"], "(11a^5)^2 = 121a^10."),
        mc("u7_n4_q10", "SAT Practice (p. 70, ex 14): To‘liq ajrating:", "18x^2 - 2", "2(3x - 1)(3x + 1)", ["2(9x^2 - 1)", "2(3x - 1)^2", "6(3x^2 - 1)"], "2(9x^2 - 1) = 2(3x - 1)(3x + 1).")
      ]
    },
    {
      id: "7-5",
      title: "Yig‘indi va ayirmaning kubi: (a ± b)³",
      subtitle: "5-bosqich",
      kind: "lesson",
      sessionSize: 6,
      xp: 20,
      questions: [
        fb("u7_n5_q1", "Yig‘indining kubi formulasini to‘ldiring (p. 59):", "(a + b)^3 = a^3 + ", "3a^2b", " + 3ab^2 + b^3", ["3a^2b", "2ab", "a^2b", "3ab"], "(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3."),
        fb("u7_n5_q2", "Ayirmaning kubi formulasini to‘ldiring (p. 59):", "(a - b)^3 = a^3 - 3a^2b + ", "3ab^2", " - b^3", ["3ab^2", "-3ab^2", "ab^2", "3a^2b"], "Uchinchi had +3ab^2."),
        mc("u7_n5_q3", "Ayirmaning kubini yoying (p. 59):", "(2x - 3)^3", "8x^3 - 36x^2 + 54x - 27", ["8x^3 - 12x^2 + 18x - 27", "8x^3 + 36x^2 + 54x + 27", "8x^3 - 27"], "8x^3 - 36x^2 + 54x - 27."),
        mc("u7_n5_q4", "Yig‘indining kubini yoying (p. 59):", "(2x + 3)^3", "8x^3 + 36x^2 + 54x + 27", ["8x^3 + 12x^2 + 18x + 27", "8x^3 + 27", "8x^3 + 18x^2 + 54x + 27"], "8x^3 + 36x^2 + 54x + 27."),
        mc("u7_n5_q5", "Ikkihad kubi ko‘rinishida yozing (p. 60, ex b):", "a^3 - 12a^2 + 48a - 64", "(a - 4)^3", ["(a + 4)^3", "(a - 8)^3", "(a - 4)^2(a + 4)"], "a^3 - 3·a^2·4 + 3·a·16 - 64 = (a - 4)^3."),
        mc("u7_n5_q6", "SAT Practice (p. 61, ex 1): a - b ni toping:", "a^3 - 3a^2b + 3ab^2 - b^3 = 8 \\implies a - b = ?", "2", ["1", "3", "4"], "(a - b)^3 = 8 => a - b = 2."),
        mc("u7_n5_q7", "SAT Practice (p. 61, ex 2): x ni toping:", "x^3 - 6x^2 + 12x - 8 = 27 \\implies x = ?", "5", ["3", "4", "6"], "(x - 2)^3 = 27 => x - 2 = 3 => x = 5."),
        mc("u7_n5_q8", "SAT Practice (p. 61, ex 3): x ni toping:", "8x^3 + 12x^2 + 6x + 1 = 125 \\implies x = ?", "2", ["3", "4", "5"], "(2x + 1)^3 = 125 => 2x + 1 = 5 => x = 2."),
        mc("u7_n5_q9", "SAT Practice (p. 61, ex 7): x - 3y ni toping:", "x^3 - 9x^2y + 27xy^2 - 27y^3 = 8", "2", ["1", "3", "4"], "(x - 3y)^3 = 8 => x - 3y = 2."),
        mc("u7_n5_q10", "SAT Practice (p. 62, ex 13): Yig‘indining kubini hisoblang:", "a + b = -2 \\implies (a + b)^3 = ?", "-8", ["4", "0", "-4"], "(-2)^3 = -8.")
      ]
    },
    {
      id: "7-6",
      title: "Kublar yig‘indisi va ayirmasi: a³ ± b³",
      subtitle: "6-bosqich",
      kind: "lesson",
      sessionSize: 7,
      xp: 25,
      questions: [
        fb("u7_n6_q1", "Kublar yig‘indisi formulasidagi ishorani qo‘ying (p. 73):", "a^3 + b^3 = (a + b)(a^2 ", "-", " ab + b^2)", ["+", "-", "\\times", "\\div"], "O‘rta hadda minus (-ab) keladi."),
        mc("u7_n6_q2", "SAT Practice (p. 73, ex 1): Kublar ayirmasini ajrating:", "a^3 - (2b)^3", "(a - 2b)(a^2 + 2ab + 4b^2)", ["(a + 2b)(a^2 - 2ab + 4b^2)", "(a - 2b)(a^2 - 2ab + 4b^2)", "(a + 2b)(a^2 + 2ab + 4b^2)"], "(a - 2b)(a^2 + 2ab + 4b^2)."),
        mc("u7_n6_q3", "SAT Practice (p. 73, ex 2): Ajrating:", "27x^3 + y^3", "(3x + y)(9x^2 - 3xy + y^2)", ["(3x - y)(9x^2 + 3xy + y^2)", "(3x + y)(9x^2 + 3xy + y^2)", "(x + y)(27x^2 - 3xy + y^2)"], "(3x + y)(9x^2 - 3xy + y^2)."),
        mc("u7_n6_q4", "SAT Practice (p. 78, ex 8): Ajrating:", "a^3 + 27", "(a + 3)(a^2 - 3a + 9)", ["(a + 3)(a^2 + 3a + 9)", "(a - 3)(a^2 + 3a + 9)", "(a - 3)(a^2 - 3a + 9)"], "(a + 3)(a^2 - 3a + 9)."),
        mc("u7_n6_q5", "SAT Practice (p. 73, ex 6): y ni toping:", "(x - 2y)(x^2 + 2xy + 4y^2) = 152,\\; x = 6", "2", ["1", "3", "4"], "6^3 - 8y^3 = 152 => 216 - 8y^3 = 152 => 8y^3 = 64 => y = 2."),
        mc("u7_n6_q6", "SAT Practice (p. 78, ex 11):", "a^3 + b^3 = 35,\\; a + b = 5 \\implies a^2 - ab + b^2 = ?", "7", ["5", "9", "11"], "35 / 5 = 7."),
        mc("u7_n6_q7", "SAT Practice (p. 79, ex 23):", "u + v = 4,\\; u^2 - uv + v^2 = 7 \\implies u^3 + v^3 = ?", "28", ["16", "20", "36"], "4 · 7 = 28."),
        mc("u7_n6_q8", "SAT Practice (p. 79, ex 26): Kublar yig‘indisini toping:", "a + b = 8,\\; ab = 7 \\implies a^3 + b^3 = ?", "344", ["400", "456", "512"], "8^3 - 3·7·8 = 512 - 168 = 344."),
        mc("u7_n6_q9", "SAT Practice (p. 79, ex 29): Kublar ayirmasini toping:", "p - q = 4,\\; p^2 + pq + q^2 = 21 \\implies p^3 - q^3 = ?", "84", ["64", "72", "96"], "4 · 21 = 84."),
        mc("u7_n6_q10", "SAT Practice (p. 70, ex 30): Ajrating:", "8a^3 + 27b^3", "(2a + 3b)(4a^2 - 6ab + 9b^2)", ["(2a - 3b)(4a^2 + 6ab + 9b^2)", "(2a + 3b)^3", "(8a + 27b)(a^2 + b^2)"], "(2a + 3b)(4a^2 - 6ab + 9b^2).")
      ]
    },
    {
      id: "7-7",
      title: "Algebraik kasrlar & Unit 7 Lug‘ati",
      subtitle: "7-bosqich • Kasr & Lug‘at",
      kind: "glossary",
      sessionSize: 7,
      xp: 25,
      questions: [
        gl("u7_n7_q1", "Ajratish va kasr atamalarini juftlang (p. 73 & 77):", [
          { en: "factorization", uz: "ko‘paytuvchilarga ajratish" },
          { en: "grouping", uz: "guruhlash" },
          { en: "cancel", uz: "qisqartirish" },
          { en: "lowest terms", uz: "eng sodda ko‘rinish" }
        ], "Cancel — kasr surat va maxrajidagi bir xil ko‘paytuvchini qisqartirish."),
        gl("u7_n7_q2", "Kvadrat ayniyat atamalarini juftlang (p. 57):", [
          { en: "algebraic identity", uz: "algebraik ayniyat" },
          { en: "square of sum", uz: "yig‘indining kvadrati" },
          { en: "square of difference", uz: "ayirmaning kvadrati" },
          { en: "double product term", uz: "ikkilangan ko‘paytma hadi" }
        ], "Algebraic identity — aynan tenglik."),
        gl("u7_n7_q3", "Kvadratlar ayirmasi terminlarini juftlang (p. 69):", [
          { en: "conjugate binomials", uz: "qo‘shma ikkihadlar" },
          { en: "difference identity", uz: "ayirma ayniyati" },
          { en: "perfect square term", uz: "to‘liq kvadrat had" },
          { en: "two-square difference", uz: "ikki kvadrat ayirmasi" }
        ], "Conjugate binomials — (a - b) va (a + b)."),
        gl("u7_n7_q4", "Kub formulalari terminlarini juftlang (p. 61 & 73):", [
          { en: "binomial cube", uz: "ikkihad kubi" },
          { en: "cube expansion", uz: "kubni yoyish" },
          { en: "alternating signs", uz: "almashib keluvchi ishoralar" },
          { en: "sum of cubes", uz: "kublar yig‘indisi" }
        ], "Alternating signs — (a-b)^3 dagi +, -, +, - ishoralar."),
        mc("u7_n7_q5", "Algebraik kasrni qisqartiring (p. 81):", "\\frac{12x^2 - 30xy}{30x^2 - 12xy}", "\\frac{2x - 5y}{5x - 2y}", ["\\frac{5x - 2y}{2x - 5y}", "1", "-1"], "Surat va maxrajdan 6x chiqib qisqaradi."),
        mc("u7_n7_q6", "SAT Practice (p. 69, ex 6): Kasrni qisqartiring (x ≠ ±2):", "\\frac{x^2 + 5x + 6}{x^2 - 4}", "\\frac{x + 3}{x - 2}", ["\\frac{x + 3}{x + 2}", "\\frac{x - 3}{x - 2}", "\\frac{x + 2}{x - 2}"], "((x+2)(x+3)) / ((x-2)(x+2)) = (x+3)/(x-2)."),
        mc("u7_n7_q7", "SAT Practice (p. 78, ex 10): Kasrni qisqartiring:", "\\frac{27a^3 + b^3}{3a + b}", "9a^2 - 3ab + b^2", ["9a^2 + 3ab + b^2", "9a^2 + b^2", "9a^2 - 6ab + b^2"], "Kublar yig‘indisidan 3a + b qisqaradi."),
        mc("u7_n7_q8", "SAT Practice (p. 61, ex 6): Kasrni soddalashtiring:", "\\frac{x^3 + 9x^2 + 27x + 27}{x^2 + 6x + 9}", "x + 3", ["x + 1", "x + 2", "x + 4"], "(x + 3)^3 / (x + 3)^2 = x + 3."),
        mc("u7_n7_q9", "SAT Practice (p. 61, ex 4): Kasrni soddalashtiring:", "\\frac{x^3 + 3x^2 + 3x + 1}{x^2 + 2x + 1}", "x + 1", ["x", "x + 2", "x^2 + 1"], "(x + 1)^3 / (x + 1)^2 = x + 1."),
        mc("u7_n7_q10", "Kasrni qisqartiring (p. 81, ex 6):", "\\frac{a^3 - 27}{a - 3}", "a^2 + 3a + 9", ["a^2 - 3a + 9", "a^2 + 6a + 9", "a + 3"], "(a - 3)(a^2 + 3a + 9) / (a - 3) = a^2 + 3a + 9.")
      ]
    },
    {
      id: "7-8",
      title: "Unit 7 Katta Yakuniy Sinov",
      subtitle: "8-bosqich • Katta Sinov",
      kind: "chest",
      sessionSize: 8,
      xp: 50,
      questions: [
        mc("u7_n8_q1", "SAT Practice (p. 69, ex 8): x, y musbat butun sonlar bo‘lsa x = ?", "x^2 - y^2 = 19,\\; x,y \\in \\mathbb{Z}^+ \\implies x = ?", "10", ["9", "11", "19"], "(x-y)(x+y) = 1 · 19 => x + y = 19, x - y = 1 => x = 10."),
        mc("u7_n8_q2", "SAT Practice (p. 58, ex 25): ab ni toping:", "(a + b)^2 = 25,\\; a^2 + b^2 = 13 \\implies ab = ?", "6", ["3", "12", "18"], "13 + 2ab = 25 => 2ab = 12 => ab = 6."),
        mc("u7_n8_q3", "SAT Practice (p. 58, ex 4): Yagona yechimli tenglama:", "\\text{Qaysi tenglama yagona haqiqiy yechimga ega?}", "x^2 - 6x + 9 = 0", ["x^2 - 5x + 6 = 0", "x^2 + 2x - 1 = 0", "x^2 + 3x - 9 = 0"], "(x - 3)^2 = 0 => yagona ildiz x = 3."),
        mc("u7_n8_q4", "SAT Practice (p. 70, ex 17): To‘liq ajrating:", "4x^3 - 49x", "x(2x - 7)(2x + 7)", ["x(4x^2 - 49)", "x(2x - 7)^2", "(4x - 7)(x^2 + 7)"], "x(4x^2 - 49) = x(2x - 7)(2x + 7)."),
        mc("u7_n8_q5", "SAT Practice (p. 70, ex 18): To‘liq ajrating:", "5x^3 - 80x", "5x(x - 4)(x + 4)", ["5x(x^2 - 16)", "5x(x - 4)^2", "x(5x^2 - 80)"], "5x(x^2 - 16) = 5x(x - 4)(x + 4)."),
        mc("u7_n8_q6", "SAT Practice (p. 70, ex 31): Kublar ayirmasini ajrating:", "27x^3 - 125y^3", "(3x - 5y)(9x^2 + 15xy + 25y^2)", ["(3x + 5y)(9x^2 - 15xy + 25y^2)", "(27x - 125y)(x^2 + y^2)", "(3x - 5y)^3"], "(3x)^3 - (5y)^3 = (3x - 5y)(9x^2 + 15xy + 25y^2)."),
        mc("u7_n8_q7", "SAT Practice (p. 69, ex 2): Soddalashtiring:", "2(a + b)^2 - 2(a - b)^2", "8ab", ["8(a + b)", "16(a + b)", "16ab"], "2(4ab) = 8ab."),
        mc("u7_n8_q8", "SAT Masala (p. 58, ex 19): xy ni toping:", "(x + y)^2 = 49,\\; (x - y)^2 = 9 \\implies xy = ?", "10", ["20", "40", "5"], "4xy = 49 - 9 = 40 => xy = 10."),
        mc("u7_n8_q9", "SAT Practice (p. 74, ex 11): Berilgan shartlarga ko‘ra kublar ayirmasini toping:", "a > b,\\; a^2 + b^2 = 8,\\; ab = 2 \\implies a^3 - b^3 = ?", "20", ["12", "16", "24"], "(a - b)^2 = 8 - 2(2) = 4 => a - b = 2. Shunda a^3 - b^3 = 2(8 + 2) = 20."),
        mc("u7_n8_q10", "SAT Practice (p. 69, ex 7): Qaysi ifodaga teng?", "(2a + 1)^2 - (a - 1)^2", "3a(a + 2)", ["a^2 + 2a", "3a(a - 2)", "2a^2 + 3a"], "(a + 2)(3a) = 3a(a + 2).")
      ]
    }
  ]
};


// ==========================================
// Module: src/data/unitsRegistry.js
// ==========================================

const allUnitsRegistry = [
  unit1Data,
  unit2Data,
  unit3Data,
  unit4Data,
  unit5Data,
  unit6Data,
  unit7Data
];


// ==========================================
// Module: src/components/SafeMath.js
// ==========================================

// KaTeX ErrorBoundary to prevent any LaTeX syntax error from crashing React
class MathErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.warn("KaTeX render error caught gracefully:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return <span className="font-mono text-amber-600 bg-amber-50 px-1 rounded text-sm">{this.props.fallbackText}</span>;
    }
    return this.props.children;
  }
}

// Safe Math Formula Renderer Component (never mixes React text children with KaTeX DOM mutations)
function MathFormulaInner({ tex, inline = true, className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!tex) {
      el.textContent = "";
      return;
    }
    if (window.katex) {
      try {
        window.katex.render(String(tex), el, {
          displayMode: !inline,
          throwOnError: false,
        });
      } catch (e) {
        el.textContent = tex;
      }
    } else {
      el.textContent = tex;
    }
  }, [tex, inline]);

  return <span ref={containerRef} className={`font-semibold inline-block ${className}`} />;
}

function SafeMath({ tex, inline = true, className = "" }) {
  return (
    <MathErrorBoundary fallbackText={tex}>
      <MathFormulaInner tex={tex} inline={inline} className={className} />
    </MathErrorBoundary>
  );
}


// ==========================================
// Module: src/components/UI.js
// ==========================================

function Button3D({
  children,
  onClick,
  variant = 'green',
  disabled = false,
  className = '',
  size = 'md',
  type = 'button'
}) {
  const variantStyles = {
    green: 'bg-[#58cc02] shadow-[0_4px_0_#46a302] hover:bg-[#61e002] text-white',
    blue: 'bg-[#1cb0f6] shadow-[0_4px_0_#1899d6] hover:bg-[#2bd0ff] text-white',
    white: 'bg-white border-2 border-gray-200 shadow-[0_4px_0_#e5e5e5] hover:bg-gray-50 text-gray-700',
    outline: 'bg-white border-2 border-gray-200 shadow-[0_4px_0_#e5e5e5] hover:bg-gray-50 text-gray-600',
    red: 'bg-[#ff4b4b] shadow-[0_4px_0_#ea2b2b] hover:bg-[#ff6161] text-white',
    gray: 'bg-gray-200 shadow-[0_4px_0_#cfcfcf] text-gray-400 cursor-not-allowed'
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs font-black rounded-xl',
    md: 'px-6 py-3.5 text-sm font-black rounded-2xl tracking-wider uppercase',
    lg: 'px-8 py-4 text-base font-black rounded-2xl tracking-wider uppercase w-full'
  };

  const appliedVariant = disabled ? 'gray' : (variantStyles[variant] ? variant : 'green');

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={(e) => {
        if (!disabled && onClick) {
          sound.playPop();
          onClick(e);
        }
      }}
      className={`transition-all duration-75 select-none active:translate-y-1 active:shadow-none ${sizeStyles[size]} ${variantStyles[appliedVariant]} ${className}`}
    >
      {children}
    </button>
  );
}

function ProgressBar({ percent = 0 }) {
  return (
    <div className="flex-1 bg-gray-200 h-4 rounded-full overflow-hidden p-0.5 shadow-inner">
      <div
        className="bg-[#58cc02] h-full rounded-full transition-all duration-300 relative shadow-sm"
        style={{ width: `${Math.min(100, Math.max(4, percent))}%` }}
      >
        <div className="absolute top-1 left-2 right-2 h-1 bg-white/30 rounded-full"></div>
      </div>
    </div>
  );
}

function HeartCounter({ hearts = 5, onRefill }) {
  return (
    <div
      onClick={onRefill}
      className={`flex items-center gap-1.5 font-black text-red-500 cursor-pointer px-2 py-1 rounded-xl transition ${
        hearts < 5 ? 'bg-red-50 hover:bg-red-100' : ''
      }`}
      title={hearts < 5 ? "Jon to'ldirish uchun bosing!" : "Jonlar to'liq"}
    >
      <span className="text-2xl">❤️</span>
      <span className="text-base font-extrabold">{hearts}</span>
      {hearts < 5 && (
        <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded-full font-bold ml-1 animate-pulse">
          +
        </span>
      )}
    </div>
  );
}

function StreakFlame({ streak = 1 }) {
  return (
    <div className="flex items-center gap-1.5 font-black text-orange-500" title="Kunlik streak">
      <span className="text-2xl animate-bounce">🔥</span>
      <span className="text-base font-extrabold">{streak}</span>
    </div>
  );
}

// Classmate auth is handled by AuthScreen.js and BackendService.js.


// ==========================================
// Module: src/components/AuthScreen.js
// ==========================================

const AVATARS = ['🦊', '🦁', '🦉', '🐼', '🐨', '🐯', '🚀', '⭐'];

function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatar, setAvatar] = useState('🦊');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const isCloud = BackendService.isCloudConfigured();

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrorMsg('');
    setInfoMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setErrorMsg("Ism kamida 2 ta harfdan iborat bo‘lishi kerak.");
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg("To‘g‘ri Gmail/email manzilini kiriting.");
        return;
      }
      if (password.length < 6) {
        setErrorMsg("Parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg("Parollar mos kelmadi! Ikkala maydonga bir xil parol kiriting.");
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'register') {
        const res = await BackendService.register({
          name,
          email,
          password,
          avatar
        });
        if (res.needsEmailConfirmation) {
          setInfoMsg(
            `Ro‘yxatdan o‘tish muvaffaqiyatli! ${res.email} pochtangizdagi tasdiqlash havolasini bosing va tizimga kiring.`
          );
          setMode('login');
          setPassword('');
          setConfirmPassword('');
          return;
        }
        onAuthenticated(res.profile);
      } else {
        const profile = await BackendService.login({ email, password });
        onAuthenticated(profile);
      }
    } catch (err) {
      setErrorMsg(err?.message || "Tizimga kirishda xatolik yuz berdi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0fdf4] via-white to-[#f0f9ff] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-gray-200 shadow-lg p-6 sm:p-8 animate-fade-in">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#58cc02] flex items-center justify-center text-white font-black text-3xl shadow-[0_4px_0_#46a302] mb-3">
            ∑
          </div>
          <h1 className="text-3xl font-black tracking-tight text-gray-800">DuoMath SAT</h1>
          <p className="text-xs font-bold text-gray-400 mt-1">
            Matematika Part 1 • 7 Unit • 45 Dars • Umumiy Reyting
          </p>

          <span
            className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black border ${
              isCloud
                ? 'bg-green-50 text-green-700 border-green-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}
          >
            <span>{isCloud ? '☁️' : '🧪'}</span>
            <span>
              {isCloud ? 'Bulutli baza ulangan (24/7 sinxron)' : 'Mahalliy Demo rejim (.env ulanmagan)'}
            </span>
          </span>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-gray-100 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`py-2.5 rounded-xl font-black text-sm transition ${
              mode === 'login'
                ? 'bg-white text-[#1cb0f6] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Kirish
          </button>
          <button
            type="button"
            onClick={() => switchMode('register')}
            className={`py-2.5 rounded-xl font-black text-sm transition ${
              mode === 'register'
                ? 'bg-white text-[#58cc02] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Ro‘yxatdan o‘tish
          </button>
        </div>

        {/* Status Messages */}
        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-[#ffdfe0] border-2 border-[#ffb8b8] text-[#cc2929] text-sm font-bold flex items-start gap-2">
            <span>⚠️</span>
            <span>{errorMsg}</span>
          </div>
        )}

        {infoMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-[#ddf4ff] border-2 border-[#84d8ff] text-[#1876a8] text-sm font-bold flex items-start gap-2">
            <span>📩</span>
            <span>{infoMsg}</span>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                  Ismingiz
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masalan: Shohjahon"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-bold text-sm focus:border-[#58cc02] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                  Avatar tanlang
                </label>
                <div className="grid grid-cols-8 gap-1.5">
                  {AVATARS.map((av) => (
                    <button
                      type="button"
                      key={av}
                      onClick={() => setAvatar(av)}
                      className={`text-xl py-1.5 rounded-xl border-2 transition ${
                        avatar === av
                          ? 'border-[#ffc800] bg-amber-50 scale-105'
                          : 'border-gray-100 hover:bg-gray-50'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-black uppercase text-gray-500 mb-1.5 tracking-wider">
              Gmail manzil
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-bold text-sm focus:border-[#1cb0f6] outline-none transition"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-black uppercase text-gray-500 tracking-wider">
                Parol
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(s => !s)}
                className="text-xs font-black text-[#1cb0f6] hover:underline"
              >
                {showPassword ? "Yashirish" : "Ko‘rsatish"}
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Kamida 6 ta belgi"
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-bold text-sm focus:border-[#1cb0f6] outline-none transition"
            />
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                Parolni qayta kiriting
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Parolni takrorlang"
                className={`w-full px-4 py-3 rounded-2xl border-2 font-bold text-sm outline-none transition ${
                  confirmPassword && confirmPassword !== password
                    ? 'border-[#ff4b4b] bg-red-50/40'
                    : 'border-gray-200 focus:border-[#58cc02]'
                }`}
              />
            </div>
          )}

          <div className="pt-2">
            <Button3D
              type="submit"
              variant={mode === 'register' ? 'green' : 'blue'}
              size="lg"
              disabled={submitting}
            >
              {submitting
                ? 'Yuklanmoqda...'
                : mode === 'register'
                ? 'Akkaunt yaratish va boshlash'
                : 'Tizimga kirish'}
            </Button3D>
          </div>
        </form>
      </div>
    </div>
  );
}


// ==========================================
// Module: src/components/Exercises.js
// ==========================================

// Exercise 1: SAT Multiple Choice
function MultipleChoiceExercise({
  question,
  selectedOption,
  onSelectOption,
  answerStatus
}) {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-widest font-black text-[#1cb0f6]">
          SAT Multiple Choice
        </span>
        <h3 className="text-2xl font-black text-gray-800 mt-1">
          {question.question}
        </h3>
        {question.math && (
          <div className="mt-4 p-5 bg-gray-50 rounded-2xl border-2 border-gray-100 flex items-center justify-center">
            <SafeMath tex={question.math} inline={false} className="text-2xl text-blue-700 font-extrabold" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          let cardStyle = "bg-white border-2 border-gray-200 shadow-[0_4px_0_#e5e5e5] hover:bg-gray-50 text-gray-700";

          if (answerStatus !== null) {
            if (opt.correct) {
              cardStyle = "bg-[#d7ffb8] border-2 border-[#58cc02] shadow-[0_4px_0_#46a302] text-[#46a302]";
            } else if (isSelected && !opt.correct) {
              cardStyle = "bg-[#ffdfe0] border-2 border-[#ff4b4b] shadow-[0_4px_0_#ea2b2b] text-[#ea2b2b]";
            }
          } else if (isSelected) {
            cardStyle = "bg-[#ddf4ff] border-2 border-[#84d8ff] shadow-[0_4px_0_#84d8ff] text-[#1899d6]";
          }

          return (
            <button
              key={idx}
              disabled={answerStatus !== null}
              onClick={() => onSelectOption(idx)}
              className={`p-4 rounded-2xl text-left font-bold text-lg flex items-center gap-4 transition-all active:translate-y-1 active:shadow-none ${cardStyle}`}
            >
              <span className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center justify-center text-xs font-black shrink-0">
                {opt.label || idx + 1}
              </span>
              <span className="flex-1">
                <SafeMath tex={opt.text} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Exercise 2: Formula Builder / Fill in the blank (renders unified formula in one SafeMath with \square)
function FormulaBuilderExercise({
  question,
  selectedOption,
  onSelectOption,
  answerStatus
}) {
  const slotColor =
    answerStatus === "correct"
      ? "#58cc02"
      : answerStatus === "wrong"
      ? "#ff4b4b"
      : "#1cb0f6";

  const slotTex = selectedOption
    ? `\\color{${slotColor}}{\\boxed{${selectedOption}}}`
    : `\\color{#9ca3af}{\\square}`;

  const combinedFormula = `${question.formulaPrefix || ""}${slotTex}${question.formulaSuffix || ""}`;

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-widest font-black text-[#58cc02]">
          Formulani To‘ldiring
        </span>
        <h3 className="text-2xl font-black text-gray-800 mt-1">
          {question.question}
        </h3>
      </div>

      {/* Unified Formula with Interactive Blank Slot (\square) */}
      <div
        onClick={() => {
          if (answerStatus === null && selectedOption) onSelectOption(null);
        }}
        className={`p-6 bg-gray-50 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition ${
          selectedOption && answerStatus === null
            ? "border-[#84d8ff] bg-[#f7fcff] cursor-pointer"
            : "border-gray-200"
        }`}
        title={selectedOption && answerStatus === null ? "Tozalash uchun bosing" : ""}
      >
        <SafeMath
          tex={combinedFormula}
          inline={false}
          className="text-2xl text-gray-800 font-extrabold"
        />
        {answerStatus === null && (
          <span className="text-[11px] font-bold text-gray-400">
            {selectedOption
              ? "Boshqa variant tanlash yoki bo‘shatish uchun formula ustiga bosing"
              : "Pastdagi tugmalardan □ o‘rniga mos ifodani tanlang"}
          </span>
        )}
      </div>

      {/* Token Choices */}
      <div className="flex justify-center gap-3 pt-2 flex-wrap">
        {question.tokens.map((token, idx) => (
          <button
            key={idx}
            disabled={answerStatus !== null}
            onClick={() => onSelectOption(token)}
            className={`min-w-[4.25rem] px-4 h-14 rounded-2xl font-black text-xl border-2 transition active:translate-y-1 active:shadow-none ${
              selectedOption === token
                ? "bg-[#ddf4ff] border-[#84d8ff] shadow-[0_4px_0_#84d8ff] text-[#1899d6]"
                : "bg-white border-gray-200 shadow-[0_4px_0_#e5e5e5] text-gray-700 hover:bg-gray-50"
            }`}
          >
            <SafeMath tex={token} />
          </button>
        ))}
      </div>
    </div>
  );
}

// Exercise 3: Glossary Matching Pairs
function GlossaryMatchExercise({
  question,
  matchedPairs,
  onPairMatched,
  answerStatus
}) {
  const [chips] = useState(() => {
    const enChips = question.pairs.map(p => ({ id: `en_${p.en}`, text: p.en, pairId: p.en, lang: 'en' }));
    const uzChips = question.pairs.map(p => ({ id: `uz_${p.en}`, text: p.uz, pairId: p.en, lang: 'uz' }));
    const arr = [...enChips, ...uzChips];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  });

  const [selectedChip, setSelectedChip] = useState(null);

  const handleChipClick = (chip) => {
    if (matchedPairs.includes(chip.pairId) || answerStatus !== null) return;
    sound.playPop();

    if (!selectedChip) {
      setSelectedChip(chip);
      return;
    }

    if (selectedChip.id === chip.id) {
      setSelectedChip(null);
      return;
    }

    // Match validation
    if (selectedChip.pairId === chip.pairId && selectedChip.lang !== chip.lang) {
      sound.playCorrect();
      onPairMatched(chip.pairId);
      setSelectedChip(null);
    } else {
      sound.playIncorrect();
      setSelectedChip(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-widest font-black text-[#ce82ff]">
          Glossary Matching
        </span>
        <h3 className="text-2xl font-black text-gray-800 mt-1">
          {question.question || "Atamalarni o‘zbekcha tarjimasi bilan juftlang:"}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        {chips.map(chip => {
          const isMatched = matchedPairs.includes(chip.pairId);
          const isSelected = selectedChip?.id === chip.id;

          return (
            <button
              key={chip.id}
              disabled={isMatched || answerStatus !== null}
              onClick={() => handleChipClick(chip)}
              className={`p-4 rounded-2xl font-bold text-sm sm:text-base text-center transition-all border-2 active:translate-y-1 active:shadow-none ${
                isMatched
                  ? "opacity-30 border-gray-200 bg-gray-100 text-gray-400 cursor-default shadow-none"
                  : isSelected
                  ? "bg-[#ddf4ff] border-[#84d8ff] shadow-[0_4px_0_#84d8ff] text-[#1899d6]"
                  : "bg-white border-gray-200 shadow-[0_4px_0_#e5e5e5] text-gray-700 hover:bg-gray-50"
              }`}
            >
              {chip.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}


// ==========================================
// Module: src/components/LessonModal.js
// ==========================================

function LessonModal({
  lesson,
  sessionQuestions,
  poolSize,
  hearts,
  gems = 0,
  onClose,
  onComplete,
  onLoseHeart,
  onRefillHearts,
  onRecordMistake,
  onPlayAnotherRound
}) {
  // True FIFO Queue for Error Review (Xatolar ustida ishlash)
  const [queue, setQueue] = useState(() => [...(sessionQuestions || lesson.questions)]);
  const [stepCount, setStepCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [answerStatus, setAnswerStatus] = useState(null); // null, 'correct', 'wrong'
  const [finished, setFinished] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0 });

  const currentQ = queue[0];
  const initialTotal = (sessionQuestions || lesson.questions).length;
  const solvedCount = initialTotal - queue.length;
  const progressPercent = Math.min(
    100,
    Math.round(((solvedCount + (answerStatus === 'correct' ? 1 : 0)) / initialTotal) * 100)
  );

  const isCheckDisabled =
    !currentQ ||
    (currentQ.type === EXERCISE_TYPES.SAT_MC && selectedOption === null) ||
    (currentQ.type === EXERCISE_TYPES.FORMULA_BUILDER && selectedOption === null) ||
    (currentQ.type === EXERCISE_TYPES.GLOSSARY_MATCH && matchedPairs.length !== currentQ.pairs.length);

  // Check current answer
  const handleCheck = () => {
    if (!currentQ || answerStatus !== null || isCheckDisabled) return;

    let userResponse = selectedOption;
    if (currentQ.type === EXERCISE_TYPES.GLOSSARY_MATCH) {
      userResponse = matchedPairs;
    }

    const { isCorrect } = LessonService.validateAnswer(currentQ, userResponse);

    setStats(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));

    if (isCorrect) {
      sound.playCorrect();
      setAnswerStatus("correct");
    } else {
      sound.playIncorrect();
      setAnswerStatus("wrong");
      onRecordMistake?.(currentQ, lesson.id);
      onLoseHeart();
    }
  };

  // Recover lesson flow cleanly after refilling 0 hearts mid-lesson
  const handleRefillAndContinue = async () => {
    await onRefillHearts?.();
    if (answerStatus === "wrong" && queue.length > 0) {
      setQueue(prev => [...prev.slice(1), { ...prev[0], isRetry: true }]);
    }
    setSelectedOption(null);
    setMatchedPairs([]);
    setAnswerStatus(null);
  };

  // Continue to next question or complete
  const handleContinue = () => {
    if (answerStatus === "correct") {
      const nextQueue = queue.slice(1);
      setQueue(nextQueue);

      if (nextQueue.length === 0) {
        setFinished(true);
        sound.playFanfare();
        if (window.confetti) {
          window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        }
        onComplete(lesson.id, lesson.xp);
        return;
      }
    } else {
      // Xatolar ustida ishlash: Move failed question to the end of the FIFO queue
      setQueue(prev => [...prev.slice(1), { ...prev[0], isRetry: true }]);
    }

    setStepCount(s => s + 1);
    setSelectedOption(null);
    setMatchedPairs([]);
    setAnswerStatus(null);
  };

  // Keyboard navigation: 1, 2, 3, 4 for options, Enter for Check/Continue
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (finished || hearts <= 0) return;
      if (answerStatus !== null) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleContinue();
        }
        return;
      }
      if (e.key === "Enter" && !isCheckDisabled) {
        e.preventDefault();
        handleCheck();
        return;
      }
      if (currentQ?.type === EXERCISE_TYPES.SAT_MC && ["1", "2", "3", "4"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (currentQ.options[idx]) {
          sound.playPop();
          setSelectedOption(idx);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [answerStatus, currentQ, selectedOption, matchedPairs, queue, finished, hearts, isCheckDisabled]);

  // Immediate stop when hearts reach 0 mid-lesson
  if (!finished && hearts <= 0) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffdfe0] border-4 border-[#ffb8b8] text-5xl flex items-center justify-center mb-5 shadow-sm">
          💔
        </div>
        <h2 className="text-3xl font-black text-[#ff4b4b] mb-2">Jonlaringiz tugadi!</h2>
        <p className="text-gray-600 font-bold max-w-md mb-5">
          Darsni davom ettirish uchun jonlarni tiklang yoki o‘quv xaritasiga qaytib qoidalar bilan tanishing.
        </p>

        {answerStatus === "wrong" && currentQ?.explanation && (
          <div className="max-w-md w-full bg-[#fff5f5] border-2 border-[#ffc9c9] rounded-2xl p-4 mb-6 text-left">
            <p className="text-xs font-black uppercase tracking-wider text-[#e03131] mb-1">
              So‘nggi xato izohi:
            </p>
            <p className="text-sm font-bold text-gray-700">{currentQ.explanation}</p>
          </div>
        )}

        <div className="w-full max-w-sm space-y-3">
          {onRefillHearts && (
            <Button3D variant="green" size="lg" onClick={handleRefillAndContinue}>
              {gems >= 20 ? "❤️ Jonlarni to‘ldirish (-20 💎)" : "❤️ Bepul jonlarni tiklash (5 ❤️)"}
            </Button3D>
          )}
          <Button3D variant="outline" size="lg" onClick={onClose}>
            🗺️ Darsdan chiqish
          </Button3D>
        </div>
      </div>
    );
  }

  // Victory Complete Screen
  if (finished) {
    const accuracy = Math.round((stats.correct / Math.max(1, stats.total)) * 100);
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-[#ffc800] text-white text-5xl flex items-center justify-center mb-6 shadow-[0_6px_0_#e6a800]">
          🏆
        </div>
        <h2 className="text-3xl font-black text-[#58cc02] mb-2">Dars Yakunlandi!</h2>
        <p className="text-gray-500 font-bold mb-2">Siz {lesson.title} darsidagi {initialTotal} ta mashqni bajardingiz!</p>
        {poolSize > initialTotal && (
          <p className="text-xs font-extrabold text-[#1cb0f6] bg-blue-50 px-3 py-1 rounded-full mb-6">
            Mavzu hovuzida {poolSize} ta savol bor — keyingisida yangilari tushadi!
          </p>
        )}

        {/* Stats Summary */}
        <div className="flex gap-4 mb-8 w-full max-w-sm justify-center">
          <div className="flex-1 bg-amber-50 border-2 border-amber-200 p-4 rounded-2xl">
            <span className="text-xs uppercase font-black text-amber-500">Mukofot</span>
            <p className="text-2xl font-black text-amber-600">+{lesson.xp} XP</p>
          </div>
          <div className="flex-1 bg-green-50 border-2 border-green-200 p-4 rounded-2xl">
            <span className="text-xs uppercase font-black text-green-500">Aniqlik</span>
            <p className="text-2xl font-black text-green-600">{accuracy}%</p>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3">
          {onPlayAnotherRound && (
            <Button3D variant="blue" size="lg" onClick={onPlayAnotherRound}>
              🔄 Yana {initialTotal} ta yangi savol
            </Button3D>
          )}
          <Button3D variant="green" size="lg" onClick={onClose}>
            Davom Etish
          </Button3D>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col justify-between">
      {/* Top Bar with Progress & Hearts */}
      <div className="max-w-3xl w-full mx-auto px-4 py-4 flex items-center gap-4">
        <button
          onClick={() => {
            if (confirm("Darsdan chiqmoqchimisiz? Joriy natijalar saqlanmaydi.")) {
              onClose();
            }
          }}
          className="text-gray-400 hover:text-gray-600 font-black text-2xl p-1"
        >
          ✕
        </button>

        <ProgressBar percent={progressPercent} />

        <span className="text-xs font-black text-gray-400 whitespace-nowrap">
          {Math.min(initialTotal, solvedCount + 1)} / {initialTotal}
        </span>

        <div className="flex items-center gap-1 font-black text-red-500 text-lg">
          <span>❤️</span>
          <span>{hearts}</span>
        </div>
      </div>

      {/* Main Exercise Viewport */}
      <div className="max-w-2xl w-full mx-auto px-4 py-6 flex-1 flex flex-col justify-center overflow-y-auto">
        {currentQ?.isRetry && (
          <div className="mb-4 inline-flex items-center gap-2 self-start bg-amber-50 border-2 border-amber-200 text-amber-700 px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider">
            <span>🔁</span>
            <span>Xatolar ustida ishlash — qayta mashq</span>
          </div>
        )}

        {currentQ?.type === EXERCISE_TYPES.SAT_MC && (
          <MultipleChoiceExercise
            key={`${currentQ.id}-${stepCount}`}
            question={currentQ}
            selectedOption={selectedOption}
            onSelectOption={(idx) => {
              sound.playPop();
              setSelectedOption(idx);
            }}
            answerStatus={answerStatus}
          />
        )}

        {currentQ?.type === EXERCISE_TYPES.FORMULA_BUILDER && (
          <FormulaBuilderExercise
            key={`${currentQ.id}-${stepCount}`}
            question={currentQ}
            selectedOption={selectedOption}
            onSelectOption={(token) => {
              sound.playPop();
              setSelectedOption(token);
            }}
            answerStatus={answerStatus}
          />
        )}

        {currentQ?.type === EXERCISE_TYPES.GLOSSARY_MATCH && (
          <GlossaryMatchExercise
            key={`${currentQ.id}-${stepCount}`}
            question={currentQ}
            matchedPairs={matchedPairs}
            onPairMatched={(pairId) => setMatchedPairs(prev => [...prev, pairId])}
            answerStatus={answerStatus}
          />
        )}
      </div>

      {/* Duolingo Signature Bottom Feedback Bar */}
      <div
        className={`border-t-2 py-4 px-6 transition-colors duration-200 ${
          answerStatus === "correct"
            ? "bg-[#d7ffb8] border-[#b8f28b]"
            : answerStatus === "wrong"
            ? "bg-[#ffdfe0] border-[#ffb8b8]"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            {answerStatus === "correct" && (
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-white text-[#58cc02] flex items-center justify-center text-2xl font-black shadow-sm shrink-0">
                  ✓
                </span>
                <div>
                  <p className="font-black text-xl text-[#58cc02]">Ajoyib! To‘g‘ri javob!</p>
                  {currentQ?.explanation && (
                    <p className="text-xs font-bold text-gray-600 mt-0.5">{currentQ.explanation}</p>
                  )}
                </div>
              </div>
            )}

            {answerStatus === "wrong" && (
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-white text-[#ff4b4b] flex items-center justify-center text-2xl font-black shadow-sm shrink-0">
                  ✕
                </span>
                <div>
                  <p className="font-black text-xl text-[#ff4b4b]">Xato javob! Dars oxirida qayta chiqadi.</p>
                  {currentQ?.explanation && (
                    <p className="text-xs font-bold text-gray-700 mt-0.5">{currentQ.explanation}</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {answerStatus === null ? (
            <Button3D
              variant="green"
              size="md"
              disabled={isCheckDisabled}
              onClick={handleCheck}
              className="ml-auto shrink-0"
            >
              Tekshirish
            </Button3D>
          ) : (
            <Button3D
              variant={answerStatus === "correct" ? "green" : "red"}
              size="md"
              onClick={handleContinue}
              className="ml-auto shrink-0"
            >
              Davom Etish
            </Button3D>
          )}
        </div>
      </div>
    </div>
  );
}


// ==========================================
// Module: src/components/Views.js
// ==========================================

const UNIT_NODE_THEMES = {
  green: {
    active: "bg-[#58cc02] shadow-[0_6px_0_#46a302] hover:bg-[#61e002] text-white",
    completed: "bg-[#58cc02] shadow-[0_6px_0_#46a302] hover:bg-[#61e002] text-white ring-4 ring-[#d7ffb8]",
    badgeText: "text-[#58cc02]"
  },
  blue: {
    active: "bg-[#1cb0f6] shadow-[0_6px_0_#1899d6] hover:bg-[#2bd0ff] text-white",
    completed: "bg-[#1cb0f6] shadow-[0_6px_0_#1899d6] hover:bg-[#2bd0ff] text-white ring-4 ring-[#ddf4ff]",
    badgeText: "text-[#1cb0f6]"
  },
  purple: {
    active: "bg-[#ce82ff] shadow-[0_6px_0_#a559d9] hover:bg-[#d89bff] text-white",
    completed: "bg-[#ce82ff] shadow-[0_6px_0_#a559d9] hover:bg-[#d89bff] text-white ring-4 ring-[#f3e4ff]",
    badgeText: "text-[#a559d9]"
  },
  yellow: {
    active: "bg-[#ffc800] shadow-[0_6px_0_#e6a800] hover:bg-[#ffd433] text-white",
    completed: "bg-[#ffc800] shadow-[0_6px_0_#e6a800] hover:bg-[#ffd433] text-white ring-4 ring-[#fff3c4]",
    badgeText: "text-[#e6a800]"
  }
};

// 1. Learning Path View with Dense Duolingo Zigzag Nodes
function LearningPathView({
  units,
  unlockedLessons = [],
  completedLessons = [],
  onStartLesson
}) {
  const totalNodes = units.reduce((acc, u) => acc + (u.lessons?.length || 0), 0);
  const doneCount = completedLessons.length;

  return (
    <div className="space-y-10 pb-16">
      {/* Top Path Progress Bar */}
      <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🧭</span>
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-gray-500">
              Umumiy Yo‘lak: {doneCount} / {totalNodes} dars tugallandi
            </p>
            <p className="text-[11px] font-bold text-gray-400">
              Darslar bosqichma-bosqich ochiladi • Har tugmada mavzudan random savollar tushadi
            </p>
          </div>
        </div>
      </div>

      {units.map((unit, uIdx) => {
        const theme = UNIT_NODE_THEMES[unit.color] || UNIT_NODE_THEMES.green;
        const unitCompletedCount = unit.lessons.filter(l => completedLessons.includes(l.id)).length;
        // Find the active "BOSHLASH" node index
        const firstIncompleteUnlockedIdx = unit.lessons.findIndex(
          l => unlockedLessons.includes(l.id) && !completedLessons.includes(l.id)
        );

        return (
          <div key={unit.id} className="relative">
            {/* Unit Header Card */}
            <div className={`${unit.bannerBg} text-white p-5 sm:p-6 rounded-3xl shadow-md mb-8 relative overflow-hidden`}>
              <div className="relative z-10 flex justify-between items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="uppercase text-xs font-black tracking-widest opacity-85">
                      {unit.title}
                    </span>
                    <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-[11px] font-black">
                      {unitCompletedCount} / {unit.lessons.length} bosqich
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black mt-1">{unit.titleUz}</h2>
                  <p className="text-xs sm:text-sm font-semibold opacity-90 mt-1 max-w-lg">{unit.desc}</p>
                </div>
                <div className="hidden sm:block text-5xl opacity-40 shrink-0">
                  {uIdx === 0 ? "📐" : uIdx === 1 ? "⚖️" : uIdx === 2 ? "⚡" : uIdx === 3 ? "🧊" : uIdx === 4 ? "➕" : uIdx === 5 ? "✖️" : "🏆"}
                </div>
              </div>
            </div>

            {/* Smooth Duolingo Sine-Wave Zigzag Lesson Nodes Path */}
            <div className="flex flex-col items-center space-y-5">
              {unit.lessons.map((lesson, lIdx) => {
                const isCompleted = completedLessons.includes(lesson.id);
                const isUnlocked = unlockedLessons.includes(lesson.id) && !lesson.locked;
                const isCurrent = lIdx === firstIncompleteUnlockedIdx;
                const isChest = lesson.kind === "chest";
                const sessionCount = lesson.sessionSize || 7;

                // Smooth 8-step zigzag sine wave offsets
                const offsetClasses = [
                  "translate-x-0",
                  "translate-x-10 sm:translate-x-14",
                  "translate-x-16 sm:translate-x-24",
                  "translate-x-10 sm:translate-x-14",
                  "translate-x-0",
                  "-translate-x-10 sm:-translate-x-14",
                  "-translate-x-16 sm:-translate-x-24",
                  "-translate-x-10 sm:-translate-x-14"
                ][lIdx % 8];

                const nodeStyle = !isUnlocked
                  ? "bg-gray-200 shadow-[0_6px_0_#cfcfcf] text-gray-400 cursor-not-allowed"
                  : isChest
                  ? "bg-[#ffc800] shadow-[0_6px_0_#e6a800] hover:bg-[#ffd433] text-white" + (isCompleted ? " ring-4 ring-[#fff3c4]" : "")
                  : isCompleted
                  ? theme.completed
                  : theme.active;

                const icon = !isUnlocked
                  ? "🔒"
                  : isChest
                  ? (isCompleted ? "👑" : "🏆")
                  : isCompleted
                  ? "✓"
                  : lesson.kind === "glossary"
                  ? "📖"
                  : lesson.kind === "sprint"
                  ? "⚡"
                  : "⭐";

                return (
                  <div key={lesson.id} className={`flex flex-col items-center relative ${offsetClasses}`}>
                    {isCurrent && (
                      <div className={`absolute -top-9 bg-white border-2 border-gray-200 px-3 py-1 rounded-xl shadow-md text-[11px] font-black uppercase tracking-wider animate-bounce z-10 ${isChest ? "text-[#e6a800]" : theme.badgeText}`}>
                        BOSHLASH
                      </div>
                    )}

                    <button
                      disabled={!isUnlocked}
                      onClick={() => onStartLesson(lesson)}
                      className={`w-[74px] h-[74px] sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center font-black transition-transform active:translate-y-1.5 active:shadow-none ${nodeStyle} ${isCurrent ? "pulse-node" : ""}`}
                    >
                      <span className="text-2xl leading-none">{icon}</span>
                      <span className="text-[10px] uppercase tracking-wider font-extrabold mt-1">
                        {isUnlocked ? `+${lesson.xp} XP` : lesson.id}
                      </span>
                    </button>

                    <span className="text-xs font-extrabold text-gray-700 mt-2 text-center max-w-[175px] leading-snug">
                      {lesson.title}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 mt-0.5">
                      {lesson.subtitle} • {sessionCount} / {lesson.questions?.length || 0} savol
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// 2. Math Glossary & Reference View (dynamically gathers all glossary pairs across Units 1-7)
function GlossaryView({ units = [] }) {
  const [search, setSearch] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("ALL");

  const glossaryItems = React.useMemo(() => {
    const items = [];
    const seen = new Set();
    units.forEach((u) => {
      u.lessons?.forEach((l) => {
        l.questions?.forEach((q) => {
          if (q.pairs) {
            q.pairs.forEach((p) => {
              const key = p.en.toLowerCase();
              if (!seen.has(key)) {
                seen.add(key);
                items.push({ en: p.en, uz: p.uz, unit: `Unit ${u.id}` });
              }
            });
          }
        });
      });
    });
    return items;
  }, [units]);

  const filtered = glossaryItems.filter(item => {
    const matchesUnit = selectedUnit === "ALL" || item.unit === selectedUnit;
    const matchesSearch =
      item.en.toLowerCase().includes(search.toLowerCase()) ||
      item.uz.toLowerCase().includes(search.toLowerCase());
    return matchesUnit && matchesSearch;
  });

  const unitTabs = ["ALL", "Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5", "Unit 6", "Unit 7"];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-3xl font-black text-gray-800">Matematik Lug‘at</h2>
          <p className="text-gray-500 font-semibold">Kitobdagi barcha 7 bo‘lim bo‘yicha {glossaryItems.length} ta termin</p>
        </div>
        <span className="text-4xl">📖</span>
      </div>

      <input
        type="text"
        placeholder="Atama qidirish (masalan: balance method, monomial)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-5 py-3 rounded-2xl border-2 border-gray-200 font-bold text-sm focus:border-[#1cb0f6] outline-none shadow-sm"
      />

      <div className="flex gap-2 flex-wrap">
        {unitTabs.map(tab => (
          <button
            key={tab}
            onClick={() => setSelectedUnit(tab)}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition border-2 ${
              selectedUnit === tab
                ? "bg-[#ddf4ff] border-[#84d8ff] text-[#1899d6]"
                : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            {tab === "ALL" ? "Barchasi" : tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {filtered.map((item, idx) => (
          <div key={idx} className="p-4 bg-white rounded-2xl border-2 border-gray-100 hover:border-gray-300 transition shadow-sm">
            <span className="text-[10px] font-black uppercase text-[#1cb0f6] tracking-wider">{item.unit}</span>
            <h4 className="font-black text-lg text-gray-800 mt-0.5">{item.en}</h4>
            <p className="text-sm font-bold text-gray-500 mt-1">{item.uz}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 3. Classmates Leaderboard View (Live from Backend)
function LeaderboardView({
  entries = [],
  currentUserId,
  loading = false,
  error = "",
  isCloud = false,
  onRefresh
}) {
  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <div className="text-center mb-4">
        <span className="text-5xl">🏆</span>
        <h2 className="text-3xl font-black text-gray-800 mt-2">Sinfdoshlar Reytingi</h2>
        <p className="text-gray-500 font-semibold text-sm mt-1">
          {isCloud
            ? "Barcha sinfdoshlar natijasi umumiy bazadan jonli yangilanadi"
            : "Mahalliy demo rejim — ro‘yxatdan o‘tgan akkauntlar reytingi"}
        </p>
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="mt-3 px-4 py-1.5 rounded-xl bg-white border-2 border-gray-200 hover:bg-gray-50 text-xs font-black text-[#1cb0f6] shadow-sm transition disabled:opacity-50"
          >
            {loading ? "Yangilanmoqda..." : "🔄 Reytingni yangilash"}
          </button>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-[#ffdfe0] border-2 border-[#ffb8b8] text-[#cc2929] text-sm font-bold text-center">
          {error}
        </div>
      )}

      {loading && entries.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 text-center text-gray-400 font-bold">
          Sinfdoshlar ro‘yxati yuklanmoqda...
        </div>
      ) : entries.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 text-center text-gray-400 font-bold">
          Hozircha reytingda o‘quvchilar yo‘q. Dars ishlab birinchi o‘rinni egallang!
        </div>
      ) : (
        <div className="bg-white rounded-3xl border-2 border-gray-100 overflow-hidden divide-y-2 divide-gray-100 shadow-sm">
          {entries.map((user, idx) => {
            const isMe = user.id === currentUserId;
            return (
              <div
                key={user.id || `${user.name}-${idx}`}
                className={`flex items-center gap-4 px-5 py-4 transition ${
                  isMe ? "bg-[#ddf4ff]" : "hover:bg-gray-50"
                }`}
              >
                <span className={`w-8 text-center font-black text-lg ${idx < 3 ? "text-amber-500" : "text-gray-400"}`}>
                  {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx + 1}
                </span>
                <span className="text-3xl shrink-0">{user.avatar || "🦊"}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-black text-gray-800 truncate">{user.name}</p>
                    {isMe && (
                      <span className="text-[10px] font-black uppercase bg-[#1cb0f6] text-white px-2 py-0.5 rounded-full">
                        Siz
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-gray-400">
                    {user.streak || 1} kunlik streak 🔥 • {user.completedCount || 0} dars
                  </p>
                </div>
                <span className="font-black text-[#1cb0f6] whitespace-nowrap">{user.xp} XP</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


// ==========================================
// Module: src/app.js
// ==========================================

function App() {
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [leaderboard, setLeaderboard] = useState([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [leaderboardError, setLeaderboardError] = useState('');

  const [activeTab, setActiveTab] = useState("learn"); // learn, glossary, ranking
  const [activeSession, setActiveSession] = useState(null); // { lesson, questions, sessionKey }
  const [soundOn, setSoundOn] = useState(true);

  const profileRef = useRef(profile);
  profileRef.current = profile;

  const isCloud = BackendService.isCloudConfigured();

  useEffect(() => {
    sound.enabled = soundOn;
  }, [soundOn]);

  // Restore session & auto-sync daily streak on load
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const restored = await BackendService.getCurrentSessionProfile();
        if (active && restored) {
          setProfile(restored);
        }
      } catch (err) {
        console.error('Session restore failed:', err);
      } finally {
        if (active) setAuthLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const refreshLeaderboard = useCallback(async () => {
    setLeaderboardLoading(true);
    setLeaderboardError('');
    try {
      const entries = await BackendService.getLeaderboard();
      setLeaderboard(entries);
    } catch (err) {
      setLeaderboardError(err?.message || "Reytingni yuklab bo‘lmadi.");
    } finally {
      setLeaderboardLoading(false);
    }
  }, []);

  useEffect(() => {
    if (profile && activeTab === "ranking") {
      refreshLeaderboard();
    }
  }, [profile?.id, activeTab, refreshLeaderboard]);

  const handleLessonComplete = async (lessonId, xpEarned) => {
    const latest = profileRef.current;
    if (!latest) return;

    const nextLessonId = LessonService.getNextLessonId(
      allUnitsRegistry,
      lessonId,
      latest.unlockedLessons
    );

    const newUnlocked = nextLessonId
      ? [...new Set([...latest.unlockedLessons, nextLessonId])]
      : latest.unlockedLessons;
    const newCompleted = [...new Set([...(latest.completedLessons || []), lessonId])];

    const patch = {
      xp: latest.xp + xpEarned,
      gems: latest.gems + 10,
      unlockedLessons: newUnlocked,
      completedLessons: newCompleted
    };

    setProfile(prev => (prev ? { ...prev, ...patch } : prev));
    await BackendService.updateProfile(latest.id, patch);
    if (activeTab === "ranking") {
      refreshLeaderboard();
    }
  };

  const handleLoseHeart = async () => {
    const latest = profileRef.current;
    if (!latest) return;
    const nextHearts = Math.max(0, latest.hearts - 1);
    setProfile(prev => (prev ? { ...prev, hearts: nextHearts } : prev));
    await BackendService.updateProfile(latest.id, { hearts: nextHearts });
  };

  const handleRecordMistake = async (question, lessonId) => {
    const latest = profileRef.current;
    if (!latest) return;
    const nextBank = await BackendService.recordMistake(latest, question, lessonId);
    setProfile(prev => (prev ? { ...prev, mistakesBank: nextBank } : prev));
  };

  const handleRefillHearts = async () => {
    const latest = profileRef.current;
    if (!latest || latest.hearts >= 5) return;

    const gemCost = latest.gems >= 20 ? 20 : 0;
    const patch = {
      hearts: 5,
      gems: Math.max(0, latest.gems - gemCost)
    };
    setProfile(prev => (prev ? { ...prev, ...patch } : prev));
    sound.playCorrect();
    await BackendService.updateProfile(latest.id, patch);
  };

  const startLessonSession = async (lesson) => {
    const latest = profileRef.current;
    if (!latest) return;

    if ((latest.hearts ?? 5) <= 0) {
      if (confirm("Jonlaringiz tugagan! Jonlarni 5 ❤️ ga tiklab darsni boshlaymizmi?")) {
        await handleRefillHearts();
      } else {
        return;
      }
    }

    const recentIds = (latest.recentQuestions && latest.recentQuestions[lesson.id]) || [];
    const sessionQuestions = LessonService.buildRandomLessonSession(
      lesson,
      recentIds,
      lesson.sessionSize || 7
    );
    const nextRecent = BackendService.computeNextRecentQuestions(
      latest,
      lesson.id,
      sessionQuestions.map(q => q.id),
      lesson.questions.length
    );

    setProfile(prev => (prev ? { ...prev, recentQuestions: nextRecent } : prev));
    BackendService.updateProfile(latest.id, { recentQuestions: nextRecent });

    setActiveSession({
      lesson,
      questions: sessionQuestions,
      sessionKey: `${lesson.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    });
  };

  const handleLogout = async () => {
    await BackendService.logout();
    setActiveSession(null);
    setLeaderboard([]);
    setProfile(null);
    setActiveTab("learn");
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-500 p-6">
        <div className="w-14 h-14 rounded-2xl bg-[#58cc02] text-white font-black text-3xl flex items-center justify-center shadow-[0_4px_0_#46a302] animate-bounce mb-4">
          ∑
        </div>
        <p className="font-black text-lg text-gray-700">DuoMath yuklanmoqda...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <AuthScreen
        onAuthenticated={(authenticatedProfile) => {
          setProfile(authenticatedProfile);
          setActiveTab("learn");
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#ffffff] text-[#4b4b4b]">
      {/* Active Lesson Modal */}
      {activeSession && (
        <LessonModal
          key={activeSession.sessionKey}
          lesson={activeSession.lesson}
          sessionQuestions={activeSession.questions}
          poolSize={activeSession.lesson.questions.length}
          hearts={profile.hearts}
          gems={profile.gems}
          onClose={() => setActiveSession(null)}
          onComplete={handleLessonComplete}
          onLoseHeart={handleLoseHeart}
          onRefillHearts={handleRefillHearts}
          onRecordMistake={handleRecordMistake}
          onPlayAnotherRound={() => startLessonSession(activeSession.lesson)}
        />
      )}

      {/* Left Navigation Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 border-r-2 border-[#e5e5e5] px-4 py-6 justify-between shrink-0 h-screen sticky top-0 bg-white">
        <div>
          {/* Brand */}
          <div className="flex items-center gap-3 px-3 mb-8 cursor-pointer" onClick={() => setActiveTab("learn")}>
            <div className="w-10 h-10 rounded-2xl bg-[#58cc02] flex items-center justify-center text-white font-black text-2xl shadow-[0_3px_0_#46a302]">
              ∑
            </div>
            <div>
              <h1 className="font-black text-2xl tracking-wider text-[#58cc02]">DuoMath</h1>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                {isCloud ? 'Cloud Live' : 'Demo Rejim'}
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab("learn")}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-colors ${
                activeTab === "learn"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">🗺️</span>
              <span>O‘quv Xaritasi</span>
            </button>

            <button
              onClick={() => setActiveTab("glossary")}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-colors ${
                activeTab === "glossary"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">📖</span>
              <span>Lug‘at & Qoidalar</span>
            </button>

            <button
              onClick={() => setActiveTab("ranking")}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-colors ${
                activeTab === "ranking"
                  ? "bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#84d8ff]"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">🏆</span>
              <span>Sinfdoshlar</span>
            </button>
          </nav>
        </div>

        {/* Account Summary & Logout Card in Sidebar */}
        <div className="p-3.5 bg-gray-50 rounded-2xl border-2 border-gray-200 space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl shrink-0">{profile.avatar || "🦊"}</span>
            <div className="min-w-0">
              <p className="font-extrabold text-sm text-gray-800 truncate">{profile.name}</p>
              <p className="text-[11px] font-bold text-gray-400 truncate">
                {profile.xp} XP • {(profile.mistakesBank || []).length} xato yozilgan
              </p>
            </div>
          </div>
          <Button3D
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="w-full text-red-500 border-red-200 hover:bg-red-50"
          >
            🚪 Akkauntdan chiqish
          </Button3D>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 flex flex-col pb-20 md:pb-8">
        {/* Top Header Bar */}
        <header className="sticky top-0 bg-white/95 backdrop-blur z-20 border-b-2 border-gray-100 px-4 md:px-8 py-3 flex items-center justify-between gap-2">
          {/* Mobile Brand & Profile */}
          <div className="flex md:hidden items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#58cc02] text-white font-black flex items-center justify-center text-lg shrink-0">∑</span>
            <span className="font-extrabold text-sm text-gray-800 truncate">
              {profile.avatar || "🦊"} {profile.name}
            </span>
          </div>

          {/* Gamification Stats */}
          <div className="flex items-center gap-3 sm:gap-5 ml-auto">
            <StreakFlame streak={profile.streak || 1} />

            <div className="flex items-center gap-1 font-black text-[#ffc800]" title="Jami XP">
              <span className="text-xl">⚡</span>
              <span className="text-sm sm:text-base font-extrabold text-amber-600">{profile.xp}</span>
            </div>

            <div className="flex items-center gap-1.5 font-black text-[#1cb0f6]" title="Gems">
              <span className="text-2xl">💎</span>
              <span className="text-base font-extrabold">{profile.gems}</span>
            </div>

            <HeartCounter
              hearts={profile.hearts !== undefined ? profile.hearts : 5}
              onRefill={handleRefillHearts}
            />

            <button
              onClick={() => setSoundOn(!soundOn)}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
              title={soundOn ? "Ovozni o‘chirish" : "Ovozni yoqish"}
            >
              {soundOn ? "🔊" : "🔇"}
            </button>

            <button
              onClick={handleLogout}
              className="md:hidden px-2.5 py-1.5 rounded-xl text-xs font-black text-red-500 bg-red-50 border border-red-200"
              title="Chiqish"
            >
              Chiqish
            </button>
          </div>
        </header>

        {/* Dynamic Views */}
        <div className="flex-1 px-4 md:px-8 py-6 max-w-4xl mx-auto w-full">
          {activeTab === "learn" && (
            <LearningPathView
              units={allUnitsRegistry}
              unlockedLessons={profile.unlockedLessons || ["1-1"]}
              completedLessons={profile.completedLessons || []}
              onStartLesson={startLessonSession}
            />
          )}

          {activeTab === "glossary" && <GlossaryView units={allUnitsRegistry} />}

          {activeTab === "ranking" && (
            <LeaderboardView
              entries={leaderboard}
              currentUserId={profile.id}
              loading={leaderboardLoading}
              error={leaderboardError}
              isCloud={isCloud}
              onRefresh={refreshLeaderboard}
            />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 px-6 py-2 flex justify-around z-20">
        <button
          onClick={() => setActiveTab("learn")}
          className={`flex flex-col items-center py-1 font-black text-xs ${activeTab === "learn" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-xl">🗺️</span>
          <span>Xarita</span>
        </button>
        <button
          onClick={() => setActiveTab("glossary")}
          className={`flex flex-col items-center py-1 font-black text-xs ${activeTab === "glossary" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-xl">📖</span>
          <span>Lug‘at</span>
        </button>
        <button
          onClick={() => setActiveTab("ranking")}
          className={`flex flex-col items-center py-1 font-black text-xs ${activeTab === "ranking" ? "text-[#1cb0f6]" : "text-gray-400"}`}
        >
          <span className="text-xl">🏆</span>
          <span>Reyting</span>
        </button>
      </nav>
    </div>
  );
}


// Mount React Root
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
